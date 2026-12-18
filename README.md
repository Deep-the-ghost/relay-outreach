# Relay · Gmail outreach with Gemini

[Open Relay](https://deep-the-ghost.github.io/relay-outreach/)

## 1. Verify Gemini

Choose **Set up Gemini**. Enter your own [Google AI Studio key](https://aistudio.google.com/apikey) in the masked field. Use a separate key restricted to the Gemini API, with suitable quotas. Verification generates one short test subject. Never send a key in chat or commit it. This browser version sends it directly to Google and keeps it in tab memory until reload. Browser extensions and scripts running on the same origin can access browser data. Use only on a trusted device. For a shared deployment keep keys server-side.

## 2. Write the offer

Paste up to 20 addresses separated by newlines, commas or spaces. Write one offer and review the signature. Gemini generates one subject and body for the whole list, excluding recipient addresses. The browser adds a greeting and signature per email. Names estimated from addresses can be wrong. Check each message before sending. Keep private information out of the offer. [Gemini pricing and data terms](https://ai.google.dev/gemini-api/docs/pricing) apply.

## 3. Enable Gmail after drafting

In [Google Cloud](https://console.cloud.google.com/), enable Gmail API. Configure Google Auth Platform branding, audience and your test user if in testing. Add the gmail.send scope in Data Access. Create a Web application OAuth client with authorized JavaScript origin `https://deep-the-ghost.github.io` (no path). Use a dedicated trusted origin for production. No client secret belongs in Relay.

On Review choose **Connect Gmail**, enter the client ID ending in .apps.googleusercontent.com, and authorize the intended account. Review the recipient list and confirm. Test with your own address first. Use permitted contacts and honor opt-outs. Each send uses a separate Gmail API request. A failure stops the queue. Check Sent before resending. Keep the tab open. Reloading clears drafts, credentials and campaign state. No background jobs or tracking.

## Optional private Apps Script deployment

Create a standalone Apps Script project, copy Code.gs and create an HTML file named index from index.html. Set GEMINI_API_KEY in Script properties. Deploy as a web app executing as yourself and accessible only to yourself. This version uses server-side Gemini and MailApp with a per-campaign duplicate guard. Keep editor access private. Run `node test.cjs` for mocked Apps Script tests.