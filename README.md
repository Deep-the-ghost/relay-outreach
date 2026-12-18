# Relay — Gmail outreach with Gemini

[Open the interactive demo](https://deep-the-ghost.github.io/relay-outreach/)

Paste a list, write a short brief, and review one editable email per recipient. Try the sample D2C campaign. GitHub Pages runs entirely in your browser with templates and simulated delivery. No analytics, credentials or external calls.

## Private live setup

1. Open [Google Apps Script](https://script.google.com/home/start), signed in as the Gmail sender. Create a standalone project. Paste the contents of [Code.gs](Code.gs) into Code.gs. Add an HTML file named **index** and paste [index.html](index.html) into it. Save.
2. Get a [Gemini API key](https://aistudio.google.com/apikey) for a project with available quota. Restrict it to the Gemini API. In Apps Script → Project Settings → Script properties add **GEMINI_API_KEY** and its value. Never commit a key or share editor access. Optional property GEMINI_MODEL overrides gemini-3.1-flash-lite.
3. Deploy → New deployment → Web app. Execute as **Me**. Access **Only myself**. Authorize sending mail and external requests. Open the resulting private URL. Keep this deployment private. Apps Script handles authorization through its default Cloud project. No separate Gmail OAuth client is needed.
4. Check the live indicator. Start with your own address and a fictional brief. Generate, review, then confirm. Check your inbox. For changes deploy a new version. Never use sample addresses for real sending.

## Input and safeguards

Use plain addresses separated by commas, spaces or new lines. For better personalization use one line per lead with optional fields like `maya@example.com | Maya | Cedar | New skincare collection`. Supply accurate context. An email address alone cannot tell you a prospect's business needs.

Live generation sends the brief, sender name and optional details to Google, excluding the address field. Keep sensitive data out of prompts. Check Google's [pricing and data terms](https://ai.google.dev/gemini-api/docs/pricing) before using real data. Use permitted contacts only, honor opt-outs and review every claim.

The tab holds the queue. Keep it open. Send requests run sequentially via MailApp. The server locks each send and records a campaign/recipient hash before submission for duplicate protection. A lost response means you should check Sent before starting another campaign. A fresh campaign or reload gets a new ID. Google's acceptance does not establish inbox delivery. Quotas apply. No tracking, mailbox reading, or background follow-ups.

## Development

Open index.html directly for a local demo. Run `node test.cjs` for mocked server checks. The public demo and private deployment share the same interface.