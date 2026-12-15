import { randomUUID } from 'node:crypto';
import { runWorkflow, WorkflowError } from './workflows.mjs';
import { reviewWordDocument } from './word.mjs';

const prefix = '/api/workflows/';
const maxBodyBytes = 256 * 1024;

async function readBody(request, limit = maxBodyBytes) {
  if (request.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new WorkflowError(415, 'Send a JSON request body.');
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) {
      request.resume();
      throw new WorkflowError(413, 'Request body is too large.');
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new WorkflowError(400, 'Request body must be valid JSON.');
  }
}

export function createWorkflowMiddleware({ generate, authorizeLive = () => false } = {}) {
  return async (request, response, next) => {
    const path = request.url?.split('?')[0];
    if (!path?.startsWith(prefix)) return next();

    const requestId = randomUUID();
    const json = (status, body) => {
      response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Request-Id': requestId,
      });
      response.end(JSON.stringify(body));
    };

    try {
      if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST');
        throw new WorkflowError(405, 'Use POST for this endpoint.');
      }

      const workflow = path.slice(prefix.length);
      if (workflow === 'word') {
        if (!await authorizeLive(request, workflow)) throw new WorkflowError(403, 'Live workflow access is required.');
        const result = await reviewWordDocument(await readBody(request, 12 * 1024 * 1024), { generate });
        response.writeHead(200, {
          'Content-Type': 'application/zip',
          'Content-Disposition': 'attachment; filename="legalbreeze-word-review.zip"',
          'Cache-Control': 'no-store',
          'X-Request-Id': requestId,
        });
        response.end(result);
        return;
      }
      if (workflow !== 'redline' && workflow !== 'memo') throw new WorkflowError(404, 'Workflow not found.');
      const body = await readBody(request);
      if (body?.mode === 'live' && !await authorizeLive(request, workflow)) {
        throw new WorkflowError(403, 'Live workflow access is required.');
      }

      json(200, await runWorkflow(workflow, body, { generate }));
    } catch (error) {
      const known = error instanceof WorkflowError;
      json(known ? error.status : 500, {
        error: known ? error.message : 'The workflow could not complete.',
        requestId,
      });
    }
  };
}
