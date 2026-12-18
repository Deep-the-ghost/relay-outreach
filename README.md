# Relay · Gmail outreach with Gemini

[Open Relay](https://deep-the-ghost.github.io/relay-outreach/)

## Shared drafting

Relay sends the offer to a server endpoint that uses the site owner's Gemini quota. Visitors do not need an API key. The server accepts only a short offer and returns a subject and body. No recipient list or Gmail token is included in that request. The site owner controls availability and quotas. Do not include sensitive information in the offer.

## 1. Write the offer

Paste up to 20 addresses separated by newlines, commas or spaces. Write one offer and review the signature. Gemini generates one subject and body for the whole list, excluding recipient addresses. The browser adds a greeting and signature per email. Names estimated from addresses can be wrong. Check each message before sending. Keep private information out of the offer. [Gemini pricing and data terms](https://ai.google.dev/gemini-api/docs/pricing) apply.

## 2. Enable Gmail after drafting

In [Google Cloud](https://console.cloud.google.com/), enable Gmail API. Configure Google Auth Platform branding, audience and your test user if in testing. Add the gmail.send scope in Data Access. Create a Web application OAuth client with authorized JavaScript origin `https://deep-the-ghost.github.io` (no path). Use a dedicated trusted origin for production. No client secret belongs in Relay.

Choose **Connect Gmail** in the header or on Review and authorize the intended account. The shared web client ID is already configured. Disconnect clears the token in this tab. To revoke consent, remove Relay from your Google account connections. Review the recipient list and confirm. Test with your own address first. Use permitted contacts and honor opt-outs. Each send uses a separate Gmail API request. A failure stops the queue. Check Sent before resending. Keep the tab open. Reloading clears drafts, Gmail authorization from the tab and campaign state. No background jobs or tracking.

## Optional private Apps Script deployment

Create a standalone Apps Script project, copy Code.gs and create an HTML file named index from index.html. Set GEMINI_API_KEY in Script properties. Deploy as a web app executing as yourself and accessible only to yourself. This version uses server-side Gemini and MailApp with a per-campaign duplicate guard. Keep editor access private. Run `node test.cjs` for mocked Apps Script tests.