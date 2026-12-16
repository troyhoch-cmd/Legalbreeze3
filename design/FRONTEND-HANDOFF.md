# Public site and demo booking

## Run the redesign

From the repository root, use Node.js 22 or later.

```sh
npm ci
npm run dev:design
npm run build:design
```

The standalone build is in `design/dist`. Serve `index.html` for client-side routes, including `/contact`. The public redline and memo run on bundled sample data. [Word downloads and Astra 6 integration](https://github.com/troyhoch-cmd/Legalbreeze3/pull/1)

## Connect the scheduling link

1. Copy the public HTTPS booking page for the LegalBreeze demo event. Confirm that a signed-out visitor can see the available times and that the event goes to the intended Sales calendar.
2. In the frontend build environment, set `VITE_LEGALBREEZE_DEMO_BOOKING_URL` to that page. For local development, add the setting to `.env.local` in the repository root. Replace the example URL with the team's scheduling link.

   ```dotenv
   VITE_LEGALBREEZE_DEMO_BOOKING_URL=https://example.com/legalbreeze-demo
   ```

3. Restart Vite for local testing or rebuild and deploy the frontend for staging. Vite embeds the setting at build time. Use a public scheduling URL without credentials.
4. On desktop and mobile, click **Book a demo** from the homepage, navigation, and a solution page. Confirm that each opens the scheduling page directly. Place one team-approved test booking and confirm that it arrives in the owner's calendar, triggers the expected confirmation, and can be matched to the lead in the CRM.
5. Test the fallback with the setting unset. **Book a demo** opens `/contact?intent=demo` and directs visitors to the [existing LegalBreeze request form](https://dev.legalbreeze.com/contact-us/#wpforms-8). Confirm that Sales receives an approved test request. The footer **Contact** link should open the general contact page in either configuration.

## Check narrow screens

Review the homepage, Product, Pricing, Trust Center, Security, Integrations, and Onboarding at 320 and 390 CSS pixels. Open the mobile navigation and run the contract review through its results. The page should fit the viewport with readable text and reachable controls. Repeat the scheduling and fallback checks once the staging build is live.

Assign Sales, frontend analytics, and billing owners before sending pilot traffic. Use the [paid-conversion pilot](PAID-CONVERSION-PILOT.md) to verify the path to the first settled payment for each buyer segment.
