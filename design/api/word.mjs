import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { WorkflowError } from './workflows.mjs';

const worker = fileURLToPath(new URL('./word.py', import.meta.url));
const batchLength = 11_000;
const maxDocumentText = 240_000;
const reviewPrompt = 'Return a JSON object with an edits array (at most 8). Use the supplied review mandate and legal authorities. Each edit has paragraphId, original (unique verbatim single-line excerpt in that editable paragraph), replacement (single-line proposal, empty for deletion), and reason (owner-side rationale). Keep cross-references and numbering intact. Mark legal questions for counsel instead of assuming law, changing forum, or creating a waiver. Return an empty array when no supported edit is needed.';
const memoPrompt = 'Return a JSON object with title, sections, and openQuestions. Each of 1–12 sections has heading, analysis, and sourceIds (one or more exact IDs from the supplied sources). Explain material edits and owner trade-offs. Distinguish possible legal applicability from confirmed law and surface threshold law, forum, immunity, and funding decisions first when relevant. Use only supplied sources for citations and do not invent authorities. Put unresolved factual and legal decisions in openQuestions, including review of any paragraphs with Word markup that could not be edited.';

function wordOperation(operation, payload) {
  return new Promise((resolve, reject) => {
    const child = spawn('python3', [worker], { stdio: ['pipe', 'pipe', 'ignore'], env: { PATH: process.env.PATH } });
    const output = [];
    const timer = setTimeout(() => child.kill(), 20_000);
    child.stdout.on('data', (chunk) => output.push(chunk));
    child.stdin.on('error', () => child.kill());
    child.on('error', () => reject(new WorkflowError(503, 'The Word worker is unavailable.')));
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code === 2) {
        reject(new WorkflowError(operation === 'inspect' ? 422 : 502,
          operation === 'inspect' ? 'The Word document could not be read.' : 'The Word edits could not be applied safely.'));
      } else if (code === 0) {
        try {
          resolve(JSON.parse(Buffer.concat(output).toString('utf8')));
        } catch {
          reject(new WorkflowError(500, 'The Word worker returned an invalid result.'));
        }
      } else {
        reject(new WorkflowError(500, 'The Word worker could not complete.'));
      }
    });
    child.stdin.end(JSON.stringify({ operation, ...payload }));
  });
}

function bounded(value, max, status = 502, allowEmpty = false) {
  if (typeof value !== 'string' || value.length > max || (!allowEmpty && !value.trim())
    || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/u.test(value)) {
    throw new WorkflowError(status, status === 400 ? 'A Word review input is missing or invalid.' : 'An AI review result could not be validated.');
  }
  return value;
}

function documentSources(authorities) {
  if (!Array.isArray(authorities) || authorities.length > 10) throw new WorkflowError(400, 'Supply up to ten authority excerpts.');
  return authorities.map((authority, i) => {
    const source = {
      id: `A${i + 1}`,
      label: bounded(authority?.label, 200, 400),
      text: bounded(authority?.text, 2_000, 400),
    };
    if (authority.url !== undefined) {
      const url = bounded(authority.url, 1_000, 400);
      if (!URL.canParse(url) || new URL(url).protocol !== 'https:') throw new WorkflowError(400, 'Source URLs must use HTTPS.');
      source.url = url;
    }
    return source;
  });
}

function sectionBatches(paragraphs) {
  const batches = [];
  let batch = [];
  let size = 0;
  for (const paragraph of paragraphs) {
    if (batch.length && size + paragraph.text.length > batchLength) {
      batches.push(batch);
      batch = [];
      size = 0;
    }
    if (paragraph.text.length > batchLength) throw new WorkflowError(422, 'A Word paragraph exceeds the review limit.');
    batch.push(paragraph);
    size += paragraph.text.length;
  }
  if (batch.length) batches.push(batch);
  return batches;
}

function validateEdits(result, batch) {
  if (!Array.isArray(result?.edits) || result.edits.length > 8) throw new WorkflowError(502, 'The AI returned invalid redline edits.');
  return result.edits.map((edit) => {
    const paragraph = batch.find(({ id }) => id === edit?.paragraphId);
    const original = bounded(edit?.original, 1_650);
    const replacement = bounded(edit.replacement, 1_850, 502, true);
    const reason = bounded(edit.reason, 550);
    const start = paragraph?.text.indexOf(original) ?? -1;
    if (!paragraph?.editable || start < 0 || paragraph.text.indexOf(original, start + 1) >= 0
      || original === replacement || /[\r\n\t]/.test(original + replacement)) {
      throw new WorkflowError(502, 'An AI edit did not match editable text in the specified Word paragraph.');
    }
    return { paragraphId: paragraph.id, original, replacement, reason };
  });
}

function memoWithSources(result, sources) {
  if (!Array.isArray(result?.sections) || !result.sections.length || result.sections.length > 12
    || !Array.isArray(result.openQuestions) || result.openQuestions.length > 12) {
    throw new WorkflowError(502, 'The AI memo did not match the expected format.');
  }
  const cited = new Set();
  const sections = result.sections.map((section) => {
    if (!Array.isArray(section?.sourceIds) || !section.sourceIds.length || section.sourceIds.length > 12
      || section.sourceIds.some((id) => !sources.has(id))) throw new WorkflowError(502, 'The AI memo cited an unknown source.');
    const sourceIds = [...new Set(section.sourceIds)];
    sourceIds.forEach((id) => cited.add(id));
    return { heading: bounded(section.heading, 175), analysis: bounded(section.analysis, 3_200), sourceIds };
  });
  return {
    title: bounded(result.title, 175),
    sections,
    openQuestions: result.openQuestions.map((question) => bounded(question, 700)),
    sources: [...cited].map((id) => sources.get(id)),
  };
}

export async function reviewWordDocument(input, { generate } = {}) {
  if (!generate) throw new WorkflowError(503, 'The Astra 6 provider is not configured.');
  const instructions = bounded(input?.instructions, 4_000, 400);
  const documentBase64 = bounded(input.documentBase64, 11_200_000, 400);
  const authorities = documentSources(input.authorities ?? []);
  const { paragraphs } = await wordOperation('inspect', { documentBase64 });
  if (!paragraphs.length || paragraphs.reduce((total, p) => total + p.text.length, 0) > maxDocumentText) {
    throw new WorkflowError(422, 'The document has no readable text or exceeds the 240,000-character review limit.');
  }

  const context = paragraphs
    .filter((p) => /governing law|sovereign immunity|navajo nation|forum selection/i.test(p.text))
    .slice(-12).map((p) => ({ ...p, text: p.text.slice(0, 900) }));
  const batches = sectionBatches(paragraphs);
  const edits = [];
  for (let offset = 0; offset < batches.length; offset += 3) {
    const results = await Promise.all(batches.slice(offset, offset + 3).map(async (batch) => {
      const result = await generate({ instructions: reviewPrompt, input: { mandate: instructions, context, paragraphs: batch, authorities } });
      return validateEdits(result, batch);
    }));
    edits.push(...results.flat());
  }

  const sources = new Map(authorities.map((source) => [source.id, source]));
  for (const paragraph of [...context, ...paragraphs.slice(0, 1)]) {
    const id = `P${paragraph.id}`;
    sources.set(id, { id, label: `Original contract, body paragraph ${paragraph.id}`, text: paragraph.text.slice(0, 900) });
  }
  for (const [index, edit] of edits.entries()) {
    const id = `E${index + 1}`;
    sources.set(id, { id, label: `Original contract, body paragraph ${edit.paragraphId}, excerpt for edit ${index + 1}`, text: edit.original });
  }

  const memoResult = await generate({
    instructions: memoPrompt,
    input: {
      mandate: instructions,
      sources: [...sources.values()].map((source) => ({ ...source, text: source.text.slice(0, 850) })),
      coverage: { bodyParagraphs: paragraphs.length, editableParagraphs: paragraphs.filter((p) => p.editable).length },
      edits: edits.map(({ paragraphId, replacement, reason }, index) => ({
        paragraphId, sourceId: `E${index + 1}`, replacement: replacement.slice(0, 550), reason,
      })),
    },
  });
  const memo = memoWithSources(memoResult, sources);
  const result = await wordOperation('export', { documentBase64, edits, memo });
  return Buffer.from(result.zipBase64, 'base64');
}
