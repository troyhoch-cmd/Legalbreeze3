# Word export and Astra 6 integration

This backend provides tracked-changes redlines and separate owner memos for integration into `dev.legalbreeze.com`. Use the app’s existing sign-in and matter permissions, and route live model calls through the team’s Astra 6 gateway.

## Redline and memo API

| Endpoint | Live request JSON fields | Result |
| --- | --- | --- |
| `POST /api/workflows/redline` | `mode: "live"`, `text`, `instructions` | `edits` with original and replacement text, rationale and JavaScript string offsets, plus `revisedText` |
| `POST /api/workflows/memo` | `mode: "live"`, `question`, `sources: [{ label, text }]` | `question`, `sections` with source IDs, the supplied `sources`, and `openQuestions` |

Send `Content-Type: application/json`. Use `{"mode":"sample"}` for the fixture on either endpoint. Both responses include the workflow and mode. Failures return an HTTP error status, a short message, and a request ID. Results are drafts for attorney review. The memo API drafts from supplied material, so connect it to your approved search or document service if you need source retrieval.

For a standalone API process, use `npm run api:design` with Node.js 22 or later. The process binds to loopback, port `5175` by default. Set `LEGALBREEZE_API_PORT` to override it. Set `ASTRA_6_ENDPOINT`, `ASTRA_6_API_KEY`, `ASTRA_6_MODEL`, and a strong `LEGALBREEZE_WORKFLOW_TOKEN` in the server environment for live requests. Send that token as a Bearer credential from a trusted server.

For the existing LegalBreeze backend, use [createWorkflowMiddleware](./api/http.mjs) at the application root before the JSON parser so it can read the request body. Pass `authorizeLive(request, workflow)` and `generate({ instructions, input })`. Check session and firm permissions in `authorizeLive`, and load the contract or source excerpts from authorized records in your application before sending them to the workflow. Apply your host rate limits and any controls required for attorney work product. For another framework, call [runWorkflow](./api/workflows.mjs) after your own authentication, access checks, and request-size limits. Use the [Astra 6 adapter](./api/astra.mjs) or implement `generate` with your existing Astra 6 client. Keep credentials on the server. The adapters avoid logging or storing contract text, prompts, and results in this suite.

Run `npm run test:workflows` to exercise sample mode, live-route authorization, the provider adapter with a stubbed response, and rejection of invalid edits and source IDs.

## Tracked Word redline and owner memo

`POST /api/workflows/word` accepts authenticated live requests. Use `Content-Type: application/json` with the following fields.

| Field | Meaning |
| --- | --- |
| `documentBase64` | Standard, unsigned .docx file encoded as Base64 |
| `instructions` | Owner-side review mandate, up to 4,000 characters |
| `authorities` | Optional array of up to ten `{ label, text, url? }` objects with verified authority excerpts. The memo uses these excerpts and the contract for citations. The API does not fetch cited URLs. |

The response is an `application/zip` attachment containing `contract-redline.docx` and `owner-memo.docx`. The redline stores proposed deletions and insertions as native Word revisions. Accepting or rejecting them in Word updates the original draft. The memo lists source excerpts and links when supplied. Source IDs are validated against the input. Counsel must still verify that each cited source supports the associated analysis.

The Word worker needs Python 3.10+ and uses the standard library. The API processes up to 240,000 extracted body-text characters, with an approximately 8 MiB compressed upload limit and a 32 MiB expanded package limit. It sends batches of paragraphs to Astra 6 and a summary pass for the memo. Allow for multiple model requests when setting your server timeout. Edits must match unique text in plain runs within one body paragraph. Paragraphs with fields, hyperlinks, drawings, existing inline revisions, or other complex markup are included for context where readable and kept intact. Review those paragraphs and any material outside the main body manually. The export preserves other Word package parts and rejects unsupported or unsafe edits.

Set `ASTRA_6_ENDPOINT` to the fully qualified HTTPS inference URL provided by your team. The included adapter assumes a Chat Completions-compatible JSON request and response with Bearer authentication. If your Astra 6 gateway uses a different envelope or auth scheme, supply its adapter as `generate` when mounting the workflow middleware. Run the authenticated API process or mount the middleware in the dev application for Word downloads. Authorize the user's access to the source document and use only approved Astra 6 deployments for confidential matter data.

## Dev acceptance test

1. Mount the Word route on the existing dev backend. Add a download action to the chatbot that submits the DOCX from an authorized matter and returns the ZIP to the signed-in user.
2. Configure the approved Astra 6 endpoint, model deployment, and server-side credential. Confirm the gateway’s request and response shape before running a live review.
3. Run the full CMAR draft from the team’s approved test matter. Verify that both Word files open, rejecting all edits restores the original text, and the memo links to its supplied authorities. Check that the memo addresses Navajo Nation law and forum before proposing Arizona-law changes. Review the paragraphs the exporter preserved due to complex Word markup.

The CMAR export has been tested with seven representative edits and simulated Astra 6 responses. Use a test matter approved for the actual Astra 6 deployment to exercise the live path.

### Run the Word download smoke test after deployment

Load the dev Word endpoint’s bearer credential into `LEGALBREEZE_WORKFLOW_TOKEN` using your secrets manager. Run from the repo root with the **full, approved CMAR contract** and a new private output directory outside the checkout.

```sh
python3 design/scripts/test-word-downloads.py \
  "/secure/test-matter/LR.167.0526 CMAR draft contract.docx" \
  --authorities /secure/test-matter/approved-authorities.json \
  --out /secure/test-matter/word-smoke-results
```

The default endpoint is `https://dev.legalbreeze.com/api/workflows/word`. Supply `--endpoint` for a different deployed route and `--timeout` if the live review needs more time. The authorities file is optional and uses the endpoint’s JSON array of `{ "label": "...", "text": "...", "url": "https://..." }` objects. When supplied, the test expects at least one of those authorities to be cited. Without it, the test checks contract citations.

The script sends one live request and saves both validated Word files. It checks the Word packages, new tracked revisions, original paragraph text after rejecting those revisions, and memo citations against the input. It prints the request ID without logging the contract, credential, or model response. Use that ID to correlate the run with the dev backend and configured Astra 6 deployment. Open both files in Word for a final layout and counsel review.
