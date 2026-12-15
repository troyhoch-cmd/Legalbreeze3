import { createServer } from 'node:http';
import { timingSafeEqual } from 'node:crypto';
import { createWorkflowMiddleware } from './http.mjs';
import { createAstraGenerator } from './astra.mjs';

const { ASTRA_6_ENDPOINT, ASTRA_6_API_KEY, ASTRA_6_MODEL, LEGALBREEZE_WORKFLOW_TOKEN } = process.env;
const hasAstraConfig = ASTRA_6_ENDPOINT || ASTRA_6_API_KEY || ASTRA_6_MODEL;
if (hasAstraConfig && !(ASTRA_6_ENDPOINT && ASTRA_6_API_KEY && ASTRA_6_MODEL && LEGALBREEZE_WORKFLOW_TOKEN)) {
  throw new Error('Set ASTRA_6_ENDPOINT, ASTRA_6_API_KEY, ASTRA_6_MODEL and LEGALBREEZE_WORKFLOW_TOKEN for live workflows.');
}

const expected = LEGALBREEZE_WORKFLOW_TOKEN && Buffer.from(`Bearer ${LEGALBREEZE_WORKFLOW_TOKEN}`);
const middleware = createWorkflowMiddleware({
  generate: hasAstraConfig ? createAstraGenerator({ endpoint: ASTRA_6_ENDPOINT, apiKey: ASTRA_6_API_KEY, model: ASTRA_6_MODEL }) : undefined,
  authorizeLive(request) {
    const provided = Buffer.from(request.headers.authorization || '');
    return Boolean(expected && provided.length === expected.length && timingSafeEqual(provided, expected));
  },
});

const port = Number(process.env.LEGALBREEZE_API_PORT || 5175);
createServer((request, response) => {
  return middleware(request, response, () => {
    response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Endpoint not found.' }));
  });
}).listen(port, '127.0.0.1', () => console.log(`LegalBreeze workflow API listening on port ${port}.`));
