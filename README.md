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
- Wording adapts to when they bought, including the purchase year (see below)
- 16 themes and a 50-phrase coverage tracker (see below)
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

## Buying and selling

A deal-type toggle switches the whole tool between buyer and seller reviews. A seller review
cannot open with "Bought a 2BHK", so selling has its own four pools per language (recent and
looking-back openers and closers) plus its own themes: price achieved, sold quickly, serious
buyers only, and seller-side paperwork and payment. The WhatsApp opening line changes too, and
the log records which side each client was on.

## Team guide

`TEAM-MESSAGE-HINGLISH.md` is a copy-paste WhatsApp message explaining the tool to the team.
The same guide is built into the page itself, at the top, so nobody has to hunt for it.

## Review themes

Sixteen themes, ticked per client, decide what the review actually talks about:

- **What we did** — registry/paperwork, price negotiation, title checks, fast closing,
  transparent pricing, home loan, honest options, after-sale support, area advice,
  responsiveness, and buying from outside Bhiwadi (video walkthroughs, WhatsApp-run deals).
- **What they got** — possession and handover, the locality itself (market, school, roads,
  park, security), family-friendly society, investment and rental returns, industrial plot
  and RIICO land, and how it turned out since (older deals only).

## Phrase coverage

The page tracks 50 target justification phrases — the ones Google bolds under a listing in
the Map Pack — grouped as trust/process, property types, location, lifestyle, and investment.
Coverage is measured across **everything sent plus any existing reviews pasted in**, never per
review: one review naming ten of these reads like an advert. When generating, the tool
quietly prefers wording that picks up phrases the profile is still missing, but only from
lines that genuinely fit the deal you ticked. Nothing is ever forced in.

Measured: 8 varied clients took coverage from 0 to 38 of 50, with each individual review
carrying only one or two phrases.

## When they bought

The month and year of the purchase drive the wording, because a client who bought in 2024
cannot honestly say "bought last month", and one who has lived somewhere two years can say
things a fresh buyer cannot.

- **Bought within about six months** — the normal pool: how the buying went.
- **Older than that** — a separate retrospective pool: "we have been living here since 2024",
  "time has proved they were straight with us", plus a benefit family that only time can
  confirm (rent matched what we were told, the area developed as promised, papers held up,
  the rate has since gone up).
- The message itself changes too, opening with "hope you are doing well, it has been a while"
  instead of "it was a pleasure helping you".
- **Year only by default.** A review saying "bought in 2024" reads normal; an exact date reads
  like someone looked it up. Month is optional. With no year set, no draft will mention timing
  at all rather than leave a hole in a sentence.

Because the two pools are separate, an old client and a new client can never be handed the
same line, and reviving old buyers roughly doubles how many reviews the bank supports.

## Capacity

Each option you send consumes one opening line, one closing line and one benefit line. The
meter on the page shows what is left in the pool being used. As shipped that is roughly
**10 recent-buyer plus 6 older-buyer clients per language at two options each** (about 35
across all three languages), and sending one option instead of two doubles it. When a pool
runs low, add lines under "Add your own lines to the bank" — the slot list separates
recent-buyer from older-buyer lines. They are saved with the memory and travel with the export.

## Rules it is built around

Only for real, completed deals. The client stays free to edit, rewrite, or ignore. Never offer
anything in exchange for a review, and never post on a client's behalf.

## Editing

- `bank.js` — all the wording, one file, plain arrays. The tone rules for adding lines are at
  the top: short sentences, no semicolons, no dashes, plain words. Polish is what makes a
  review look planted.
- `index.html` — the app. Business constants (`BRAND`, `PLACE_ID`) mirror `src/config.ts` in
  the website repo.
