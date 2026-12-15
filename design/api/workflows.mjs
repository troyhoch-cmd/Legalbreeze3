const contract = '§ 9.1 Limitation of Liability. Vendor’s aggregate liability is limited to fees paid under this agreement. Customer’s liability is unlimited.';
const original = 'Vendor’s aggregate liability is limited to fees paid under this agreement. Customer’s liability is unlimited.';
const sampleQuestion = 'How much notice does the customer need to give to prevent renewal, and how should it deliver that notice?';
const sampleSources = [
  { id: 1, label: 'Sample vendor agreement · § 12.3', text: 'The agreement renews for successive one-year terms unless either party gives written notice at least 30 calendar days before the current term expires.' },
  { id: 2, label: 'Sample vendor agreement · § 15.2', text: 'Notices must be sent by certified mail, return receipt requested, to the address listed in the signature block. Notice is effective upon receipt.' },
];

const prompts = {
  redline: 'Review the supplied contract using the supplied review instructions. Return a JSON object with an edits array, maximum 12 entries. Each edit must have original (a unique verbatim excerpt from the contract), replacement (proposed wording, or an empty string for a deletion), and reason (why it matters). Propose only necessary, non-overlapping edits. Use an empty array when there is no supported edit.',
  memo: 'Draft a legal research memo using only the supplied authorities or documents. Return a JSON object with sections and openQuestions arrays. Provide one to eight sections, each with a heading, analysis, and sourceIds (one or more integer IDs from the supplied sources). Put missing information in openQuestions. Do not invent authorities, citations, links, or facts. Label inferences and distinguish source wording from analysis.',
};

export class WorkflowError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function requiredText(value, name, max) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) {
    throw new WorkflowError(400, `${name} must contain 1 to ${max} characters.`);
  }
  return value;
}

function inputFor(workflow, input) {
  if (workflow === 'redline') {
    return {
      text: requiredText(input.text, 'Contract text', 24_000),
      instructions: requiredText(input.instructions, 'Review instructions', 2_000),
    };
  }

  if (!Array.isArray(input.sources) || input.sources.length < 1 || input.sources.length > 8) {
    throw new WorkflowError(400, 'Supply one to eight source excerpts.');
  }

  return {
    question: requiredText(input.question, 'Question', 2_000),
    sources: input.sources.map((source, index) => ({
      id: index + 1,
      label: requiredText(source?.label, 'Source label', 180),
      text: requiredText(source?.text, 'Source excerpt', 4_000),
    })),
  };
}

function invalidOutput() {
  return new WorkflowError(502, 'The generated result could not be validated. Please try again.');
}

function outputText(value, max, allowEmpty = false) {
  if (typeof value !== 'string' || value.length > max || (!allowEmpty && !value.trim())) {
    throw invalidOutput();
  }
  return value;
}

function redlineResult(text, result) {
  if (!Array.isArray(result?.edits) || result.edits.length > 12) throw invalidOutput();

  const edits = result.edits.map((edit) => {
    const original = outputText(edit?.original, 4_000);
    const replacement = outputText(edit.replacement, 4_000, true);
    const start = text.indexOf(original);
    if (start < 0 || text.indexOf(original, start + 1) >= 0 || original === replacement) {
      throw invalidOutput();
    }
    return { original, replacement, reason: outputText(edit.reason, 1_200), start, end: start + original.length };
  }).sort((left, right) => left.start - right.start);

  let offset = 0;
  let revisedText = '';
  for (const edit of edits) {
    if (edit.start < offset) throw invalidOutput();
    revisedText += text.slice(offset, edit.start) + edit.replacement;
    offset = edit.end;
  }

  return { edits, revisedText: revisedText + text.slice(offset) };
}

function memoResult(input, result) {
  if (!Array.isArray(result?.sections) || !result.sections.length || result.sections.length > 8
    || !Array.isArray(result.openQuestions) || result.openQuestions.length > 8) throw invalidOutput();

  const sections = result.sections.map((section) => {
    if (!Array.isArray(section?.sourceIds) || !section.sourceIds.length
      || section.sourceIds.length > input.sources.length
      || section.sourceIds.some((id) => !Number.isInteger(id) || id < 1 || id > input.sources.length)) {
      throw invalidOutput();
    }

    return {
      heading: outputText(section.heading, 160),
      analysis: outputText(section.analysis, 4_000),
      sourceIds: [...new Set(section.sourceIds)],
    };
  });

  return {
    question: input.question,
    sections,
    sources: input.sources,
    openQuestions: result.openQuestions.map((question) => outputText(question, 1_000)),
  };
}

const samples = {
  redline: {
    input: { text: contract },
    result: {
      edits: [{
        original,
        replacement: 'Each party’s aggregate liability is limited to fees paid under this agreement in the 12 months preceding the event giving rise to the claim.',
        reason: 'Apply the cap to both parties and specify the period used to calculate it. Confirm separately whether any claims should fall outside the cap.',
      }],
    },
  },
  memo: {
    input: { question: sampleQuestion, sources: sampleSources },
    result: {
      sections: [
        { heading: 'Brief answer', analysis: 'Give written notice at least 30 calendar days before the current term expires. The agreement treats notice as effective on receipt, so account for delivery time.', sourceIds: [1, 2] },
        { heading: 'Delivery and timing', analysis: 'Send the notice by certified mail with return receipt requested to the address in the signature block. Work backward from the current term’s end date to schedule delivery and retain proof of receipt.', sourceIds: [1, 2] },
      ],
      openQuestions: ['What is the current term’s end date?', 'Has either party updated its notice address?'],
    },
  },
};

export async function runWorkflow(workflow, request, { generate } = {}) {
  if (workflow !== 'redline' && workflow !== 'memo') throw new WorkflowError(404, 'Workflow not found.');
  if (!request || !['sample', 'live'].includes(request.mode)) {
    throw new WorkflowError(400, 'Set mode to sample or live.');
  }

  const sample = samples[workflow];
  const input = request.mode === 'sample' ? sample.input : inputFor(workflow, request);
  if (request.mode === 'live' && !generate) throw new WorkflowError(503, 'The AI provider is not configured.');
  const result = request.mode === 'sample'
    ? sample.result
    : await generate({ instructions: prompts[workflow], input });
  const output = workflow === 'redline' ? redlineResult(input.text, result) : memoResult(input, result);
  return { workflow, mode: request.mode, ...output };
}
