# Shivam Properties — Review Request Generator

Internal, single-page tool for asking closed-deal clients for a Google review.

**Live:** https://robertsingh1950.github.io/shivam-review-generator/

Deliberately not part of propertydealersinbhiwadi.com — it is a staff tool, not site content.

## What it does

After a real, completed deal you enter the locality, the property type, and what we actually
did best for that client. It writes up to three draft reviews that already carry the locality +
property type + benefit wording Google lifts out as bolded "justifications" in the Map Pack,
then sends them to the buyer on WhatsApp as copy-paste-or-edit options.

- English, Hinglish and Hindi
- One button: **Send on WhatsApp & log**. It opens WhatsApp with the message ready for that
  client's number and, in the same click, logs the deal and retires the wording.
- Every draft is editable, with live checks: word count, locality named, property type named,
  never-sent-before, overlap against the other options, overlap against everything already sent.
- A "question version" of the message for clients who would rather write their own.
- Runs entirely in the browser. No API key, no server, no data leaves the phone.

## The no-repeat guarantee

Reviews get filtered by Google, and spotted by readers, when they share phrasing. So:

- Every sentence in the bank has an id. The moment an option is actually sent, its ids are
  **retired permanently**.
- Generation draws from unused lines only. There is no fallback to spent lines.
- When the bank cannot supply a full set, it builds fewer options; when it cannot supply even
  one, **it refuses to generate** and tells you to add new lines. It never repeats to fill a gap.
- Reviews already sitting on the Google profile can be pasted in, and drafts are checked
  against those too.
- The memory can be exported and imported, so both phones share one ban list.

Verified end to end: 10 consecutive clients, 20 options sent, zero repeated sentences, then a
clean refusal at client 11.

## Capacity

Each option you send consumes one opening line, one closing line and one benefit line. The
meter on the page shows what is left. As shipped that is roughly **10 clients per language at
two options each** (about 30 across all three), and sending one option instead of two doubles
it. When a language runs low, add lines under "Add your own lines to the bank" — they are saved
with the memory and travel with the export.

## Rules it is built around

Only for real, completed deals. The client stays free to edit, rewrite, or ignore. Never offer
anything in exchange for a review, and never post on a client's behalf.

## Editing

- `bank.js` — all the wording, one file, plain arrays. The tone rules for adding lines are at
  the top: short sentences, no semicolons, no dashes, plain words. Polish is what makes a
  review look planted.
- `index.html` — the app. Business constants (`BRAND`, `PLACE_ID`) mirror `src/config.ts` in
  the website repo.
