import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import test from 'node:test';
import { createWorkflowMiddleware } from './http.mjs';
import { createAstraGenerator } from './astra.mjs';
import { runWorkflow } from './workflows.mjs';

test('sample workflows return complete results without a provider', async () => {
  const generate = () => assert.fail('sample mode must not call the provider');
  const redline = await runWorkflow('redline', { mode: 'sample' }, { generate });
  assert.equal(redline.edits.length, 1);
  assert(redline.revisedText.includes(redline.edits[0].replacement));
  assert(!redline.revisedText.includes(redline.edits[0].original));

  const memo = await runWorkflow('memo', { mode: 'sample' }, { generate });
  assert.equal(memo.sources.length, 2);
  assert(memo.sections.every((section) => section.sourceIds.every((id) => memo.sources.some((source) => source.id === id))));
});

test('redlines reject missing, repeated, or overlapping excerpts', async () => {
  const request = { mode: 'live', text: 'Vendor pays. Vendor pays. Customer pays.', instructions: 'Review liability.' };
  for (const excerpts of [
    ['Missing wording'],
    ['Vendor pays.'],
    ['Customer pays.', 'pays. Customer'],
  ]) {
    const generate = async () => ({
      edits: excerpts.map((original) => ({ original, replacement: 'Mutual cap', reason: 'Balance liability' })),
    });
    await assert.rejects(runWorkflow('redline', request, { generate }), { status: 502 });
  }
});

test('memo rejects an unknown source ID', async () => {
  const request = { mode: 'live', question: 'When is notice due?', sources: [{ label: 'Agreement', text: '30 days.' }] };
  const generate = async () => ({ sections: [{ heading: 'Answer', analysis: '30 days.', sourceIds: [2] }], openQuestions: [] });
  await assert.rejects(runWorkflow('memo', request, { generate }), { status: 502 });
});

test('HTTP authorizes live requests before invoking the provider', async (context) => {
  let calls = 0;
  const generate = createAstraGenerator({
    endpoint: 'https://astra.example.invalid/v1/chat/completions',
    apiKey: 'test-key',
    model: 'test-model',
    fetchImpl: async (url, options) => {
      calls++;
      assert.equal(url, 'https://astra.example.invalid/v1/chat/completions');
      assert.equal(options.headers.Authorization, 'Bearer test-key');
      const body = JSON.parse(options.body);
      assert.equal(body.model, 'test-model');
      assert.equal(JSON.parse(body.messages[1].content).text, 'Vendor liability is capped.');
      return Response.json({
        choices: [{
          finish_reason: 'stop',
          message: {
            content: JSON.stringify({
              edits: [{
                original: 'Vendor liability is capped.',
                replacement: 'Both parties’ liability is capped.',
                reason: 'Apply the cap to both parties.',
              }],
            }),
          },
        }],
      });
    },
  });

  const middleware = createWorkflowMiddleware({
    generate,
    authorizeLive: (request) => request.headers.authorization === 'Bearer internal-test',
  });
  const server = createServer((request, response) => middleware(request, response, () => response.end()));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const endpoint = `http://127.0.0.1:${server.address().port}/api/workflows/redline`;
  const body = JSON.stringify({ mode: 'live', text: 'Vendor liability is capped.', instructions: 'Apply mutual caps.' });
  const request = (authorization = '') => fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: authorization },
    body,
  });

  assert.equal((await request()).status, 403);
  assert.equal(calls, 0);
  const response = await request('Bearer internal-test');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal((await response.json()).revisedText, 'Both parties’ liability is capped.');
  assert.equal(calls, 1);
});
