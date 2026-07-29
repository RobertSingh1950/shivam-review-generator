# Shivam Properties — Review Request Generator

Internal, single-page tool for asking closed-deal clients for a Google review.

**Live:** https://robertsingh1950.github.io/shivam-review-generator/

Deliberately not part of propertydealersinbhiwadi.com — it is a staff tool, not site content.

## What it does

After a real, completed deal you enter the locality, the property type, and what we actually
did best for that client. It writes three different draft reviews that already contain the
locality + property type + benefit wording Google lifts out as bolded "justifications" in the
Map Pack, then builds the WhatsApp message that sends them as copy-paste-or-edit options.

- English, Hinglish and Hindi
- Every draft is editable, with live checks: word count, locality named, property type named,
  overlap against the other two drafts, and overlap against every review already sent
- Duplicate guard + sent log (CSV export) so no client is asked twice and no two reviews read alike
- A "question version" of the message for clients who would rather write their own
- Runs entirely in the browser. No API key, no server, no data leaves the phone.

## Rules it is built around

Only for real, completed deals. The client stays free to edit, rewrite, or ignore. Never offer
anything in exchange for a review, never post on a client's behalf, never reuse wording.

## Editing

One file: `index.html`. The phrase bank (`BANK`), benefit list (`BENEFITS`), locality and
property-type suggestions are plain arrays near the top of the script — add to them freely.
Business constants (`BRAND`, `PLACE_ID`) mirror `src/config.ts` in the website repo.
