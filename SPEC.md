# /date — Product Spec v2

> Your vibe is your profile. Three matches. No games. Real people.

This is the durable spec. Start every new session with: **"Read SPEC.md, then continue where we left off."**
v2 supersedes the original spec. It keeps the romance, adds the trust architecture, and fixes the sequencing — the original was designed for 100,000 users; this is designed to get the first 100 right and let the software calcify around what works.

---

## 1. The hole we fill

Every incumbent dating app gets paid when you fail. Match Group's revenue depends on users staying single and engaged — success equals churn. Nobody has fixed this because fixing it breaks the business model.

**/date is structurally paid to get you off the app.**

The second hole: context and accountability. People want to "meet through friends" because friends provide vetting and consequences for bad behavior. Apps stripped both out. Ghosting is free. Flaking is free. Nobody observes outcomes.

/date restores both: venues and communities provide context; the debrief loop provides accountability.

## 2. Positioning

- AI-native matchmaking, not swiping. The world's best human matchmakers — deep profiling, behavioral analysis, relationship science — at consumer scale.
- Luxury-scarce, against infinite-swipe. Three matches. Narrative before photos. Silence between.
- Privacy and safety as luxury features, marketed loudly.

## 3. The flywheel (venue loop)

The core distribution and revenue loop:

1. **QR codes at partner venues** (coffee shops, yoga/pilates studios, climbing gyms, book clubs, salons — places where women already are and trust the space). Scanning joins you to that venue's local pool. Physical distribution automatically concentrates the pool geographically — this is the liquidity fix.
2. **The venue is a sponsor with a spot in the app.** But it isn't buying an ad — it's buying date traffic: the Date Intelligence Brief sends couples to the sponsoring venue ("your table is held at 7, first round's on them").
3. **The venue is also the safety story**: first dates happen at places we know — public, staffed, familiar.
4. **Success is celebrated at the venue** ("met here, Season I" card on the wall) — the venue's marketing and ours are the same artifact.

Venue rules learned the hard way (by others):
- First 10 venues: founder walks in personally, picks places with existing relationships. Self-serve QR printing kit is the scale mechanism for venues 11–100, not venue 1.
- Passive QR codes convert terribly. Every code needs a *moment*: a co-hosted singles night, a bartender script, a receipt insert ("first Season free for this bar's regulars").
- **Don't charge sponsors until there's proof.** Early venues pay by printing the code and talking it up. Charge when we can say "we sent 40 dates to venues like yours last month."

## 4. Go-to-market

- **One city. One scene.** Launch inside existing communities (run clubs, gyms, churches, alumni networks) — they already have density, gender balance, and trust. "Meeting through friends, at scale."
- **Concierge MVP first.** The founder does the matching by hand with Claude as copilot. The product at launch is: an intake flow, an internal matching console only we see, and a beautiful match-reveal page. Automate only what has been done manually 50 times.
- **Kill condition (test this before anything else):** can we get ~50 women in one city to complete the intake in two weeks? Female-side trust is the binding constraint of every dating product; men follow automatically. If this fails, no algorithm saves it.
- Communities tier targets gyms/clubs/social groups. **Employers are cut** — workplace dating is an HR liability minefield.

## 5. Product mechanics

### Kept from v1
- **Progressive profiling**: fast entry, deeper profile unlocks before first match. 13 questions cut to ~8 for v1 (values, attachment style, conflict approach, life stage, energy).
- **The 60-second unscripted voice note.** The moat feature: un-fakeable, highest-signal artifact, anti-catfish, and "hear them before you see them" is the thesis made physical.
- **Narrative before photos.** Match reveal is a personality narrative; photos unlock when both people are ready.
- **Date Intelligence Brief**: where to go (sponsor venue, table held), what to talk about, what matters to them, what not to do, why this pairing. The screenshot-and-send-to-friends feature — our organic growth loop.
- **7-day match window + intent signals** (Ready / Deciding / Not feeling it). Matches expire gracefully.
- **Season system**: 90-day cohorts. Pool confidence states: <75 = LOW, 75–150 = MEDIUM, 150+ = HIGH — shown to users honestly (see Pool transparency).
- **Three notifications only**: match fired; day 6 of window; 14 days left in Season.
- **Operational states**: re-entry after failed match ("That wasn't your person. Already looking."), zero-match state ("Your pool is still building. Worth the wait."), profile incomplete ("Profiles under 80% don't receive matches.").

### New in v2
- **Debrief (post-date loop close).** Both people privately report what happened (want a second date / good-not-my-person / no spark in person / didn't happen). Private, never shown to the other person. Feeds matching AND enforces accountability: no-shows lose their place in the pool. This observed-outcomes dataset — "we predicted this pairing, here's what both people reported" — is the moat no incumbent has or can buy.
- **Vouching.** A friend records 30 seconds on why you're worth someone's time. Un-fakeable social proof, high-signal matching data, and every vouch pulls a new person into contact with the product. The referral engine wearing a trust costume.
- **Pool transparency.** Users see: verified pool size, matching confidence, ratio status, waitlist held. "We admit slowly on purpose."
- **Gender-ratio admission control.** When the ratio skews, the waitlist holds (The League-style). Ratio health is an operating metric.
- **Date two through five.** A date-two brief ("last time you talked about X — here's a thread worth pulling"), a nudge at the fizzle point. Whoever owns the early relationship, not the introduction, owns the category.
- **Leave loudly.** When two people exit together, it's a celebrated moment: venue wall card, published annual count. Incumbents bury success because it's churn; we frame it as the product working.

### Cut or deferred (and why)
- **Dual-threshold matching at launch** (Compatibility AND Attraction both clearing a bar). With <75 users this guarantees zero matches. Attraction becomes a soft filter until the pool is real; restore the dual threshold at HIGH confidence.
- **Adaptive per-user weight learning.** Statistical noise below ~150 users / thousands of outcomes. Revisit later.
- **Blurred-photo upgrade moment.** A Tinder mechanic in a nice suit — monetizes frustration. Cut permanently.
- **$29/$99 monthly subscriptions and the Elite tier.** Subscription wants you to stay; that recreates the incumbent incentive rot. See business model.
- **Visible clinical labels** (neuroticism bands, Gottman categories, attachment labels). The science stays under the hood — it informs matching, users never see a label.
- **Employers as community customers.** Cut (HR liability).

## 6. Matching

- Weights (starting point, hand-tuned in the concierge phase): values alignment 40%, attachment style 35%, life stage & energy 25%.
- Modulated by: Language Style Matching, conflict-style complementarity, attraction scoring (soft filter until pool ≥150).
- v1 "engine" is the founder + Claude in an internal matching console: profile synthesis, pairing suggestions with reasoning, Brief generation. The algorithm is learned by being it.
- Debrief outcomes are the training signal. Log every prediction and every outcome from day one.

## 7. Trust architecture

This is the half the original spec missed — and the half women decide on. Every screen a woman sees should quietly answer: *is this safe, and are these people real?*

- **Verification**: voice-verified (the voice note) + photo-verified (liveness selfie) for every profile. 100% or they're not in the pool.
- **First dates at partner venues**: public, staffed, known places. The venue loop is secretly a safety feature — sell it that way.
- **Mid-date check-in**: a discreet "how's it going" with a quiet exit path.
- **Instant removal on report.** One strike for safety issues. Two no-shows = out of the pool.
- **Data stewardship (radioactive-data rules)**:
  - Collect less than we could. Never store raw analysis output longer than needed to produce derived scores.
  - Never show users clinical labels.
  - Photo/voice analysis brushes biometric-privacy law (Illinois BIPA, EU AI Act adjacency) — engineer for data minimization from the schema up; no biometric templates retained.
  - **"When you leave, we delete everything"** is a marketed promise, not a buried setting. Privacy as luxury positioning.

## 8. Business model

- **Season fee, not subscription**: one-time ~$99–199 per 90-day Season, matchmaker-style. We get paid to try to end your search; renewal only happens if we were honest.
- **Free to be in the pool** (you can be matched *with* — this keeps liquidity), **pay to receive your matches** (your Season). Free tier is a waitlist/pool membership, never a degraded product.
- **The promise**: complete your profile, go on 3 dates in your first Season, no meaningful connection → next Season free.
- **Venue sponsorship**: free for the first cohort of venues; paid once we have date-traffic proof. Sponsor gets the Brief placement, wall presence, and a simple "dates hosted" count.
- **Communities** (gyms/clubs/groups, not employers): white-label pools, priced after the concierge phase proves the loop.
- Target: profitable at ~500 paying users, not 500,000.

## 9. Metrics (decide before the first line of backend code)

- **North star: second-date rate per Season.**
- Supporting: intake completion rate (esp. women), debrief completion rate, no-show rate, ratio health, matches-to-date conversion, venue date traffic.
- **Anti-metrics (want these LOW)**: time in app, sessions per week. If we ever optimize DAU, we've become Tinder in a nicer font.

## 10. Brand

- Colors: tomato red (#FF3B2F) ground, white type and controls. No gold, no black.
- Type: Sora throughout; extra-bold headlines, pill buttons, rounded controls.
- Tone: confident, warm, flirty, zero tolerance for games. No emojis.
- **The slash language.** Everything in the /date world takes a slash:
  **/vibe** (your profile — "Your /vibe is your profile"), **/spot** (a
  participating venue), **/night** (a monthly event at a /spot), **/match**,
  **/brief**.
- Copy voice examples: "Your /vibe is your profile." / "Someone in this room might already be on /date." / "That wasn't your person. Already looking."

## 10b. /names, /tags, and the ladder (v3, 2026-09-28)

- **/name**: your unique handle (/maya). Give it out instead of your number.
  The lookup wall shows only name, tag, and "on /date" — never a photo,
  never anything else. Private handles show nothing.
- **/tag**: what you're here for right now. **Curated vocabulary, never
  freeform** — the list is the brand: /looking /casual /fun /tonight /intown
  /slow /open /curious. Shown on the badge and the wall. /tonight also makes
  the /name go dark at midnight.
- **The ladder: /hey → /preview → /chat → /date.** A /hey is tiny and
  one-way. The recipient gets a /preview of the sender's /vibe and decides.
  The yes is an invitation to /chat, which has a 48-hour clock: pick a /spot
  and a time or it closes (zero-ghost, enforced). /chat needs login; not
  built yet.
- One /hey per person per handle, ever. /heys require a claimed /name.
- Badge: print-ready card ("Hi, I'm /maya /looking") with a QR to the /hey
  page. /nights print name tags from the RSVP list.
- Data: `date_handles`, `date_heys`; locked tables, RPC-only access.
- Demo crew (7 seeded /names) at /demo — not real people.

## 10f. /receipts, /founding, /night mode (v7, 2026-09-28)

- **/receipts** (`/receipts`, strip on the homepage): live public numbers —
  pool, founding claimed, verified, introductions, dates set/done, went to
  a /second (the headline rate), passes, ghosts (always 0, by design).
  Zeros are shown honestly before release.
- **/founding** (`/founding`): the numbered wall, #001–#500, public /names
  only. Demo crew holds the first numbers until enrollment opens.
- **/night mode** (`/night/[spot]`): plum-and-pink night theme; live count
  of people in the room (never who); scan in flips your /name to /tonight;
  "I noticed someone." Console gets a **Tonight** tab: each room, who's
  in it, and Val's picks among those present, one tap to introduce.

## 10e. /check, /pass, /second (v6, 2026-09-28)

- **/check**: on a set /date, pick a time; Val's clock (pg_cron → notify
  function, every minute) emails "All good?" with two links. "Get me out"
  files a CHECK-IN report and emails the admins immediately.
- **/pass**: one tap closes a /chat; Val posts the kind close to the other
  person. The anti-ghost mechanic.
- **/second**: twelve hours after a /date, Val emails both "Worth a
  /second?" Two 'second' debriefs and `submit_debrief` opens date two
  (`second_of` links it), new /dare, 48-hour clock.

## 10d. Safety, voice, notifications (v5, 2026-09-28)

Built against the research: burnout (78–79%), ghosting (41%), fakes as the
top complaint, hatred of pay-to-see-likes, human curation converting far
better than apps, voice-first startups rising, verification and check-ins
as the safety features women trust.

- **Hear the sixty seconds.** In the inbox, a /hey or /wing comes with the
  sender's voice note. Recipients can stream it (storage policy scoped to
  pending /heys and /wings). The voice is the /preview.
- **Verified by Val.** A human flag on the /vibe (photos + voice reviewed),
  set from the console, shown on the wall, in the inbox, and on /me.
- **Report / block.** From any /name page (email suffices) or inside a
  /chat (closes it and blocks). Reports land in the console's Reports tab.
  Rule 6 applies: remove first, ask after.
- **Val's emails** (`notify` edge function, Resend): a /hey landed, a /wing
  landed (or an invite if the friend isn't on /date), a /chat opened. One
  per event, in Val's voice. Needs `RESEND_API_KEY` (and a sending domain
  for `NOTIFY_FROM`); without it, silent.
- **/me**: your /name, founding number, verified badge, change /tag or
  private, your /vibe, badge and /hey page links.
- **/privacy** and **/terms**: plain-language drafts for legal review.
- Still never: pay to see who liked you.

## 10c. The signed-in side (v4, 2026-09-28)

- **Login**: Supabase Auth magic link to the email on your /name. No
  passwords. (Supabase's built-in sender is rate-limited; connect real SMTP
  before launch.)
- **Inbox** (`/inbox`): your /heys and /wings as /previews. Yes on a /hey
  opens a /chat; no is silent. Yes on a /wing sends a /hey (consent stays
  two-sided).
- **/chat** (`/chat`): 48-hour ring clock; photos are blurred and sharpen as
  you both write, unlocking at three messages each ("you talked first");
  every /chat gets a **/dare** from Val (one small first-date mission);
  pick a /spot and time to make it a /date; after the date, a private
  **debrief** (second / good-not-my-person / no spark / didn't happen).
- **Debriefs feed Val**: each outcome nudges that person's weights
  (`date_weights`). The engine reads them next.
- **/wing**: "not for me, but I know who." From any /name page, pass the
  /name to a friend (their /name or email). The friend sees only the wall.
  Five a week. Val counts a wing as a strong pairing signal.
- **Founding members**: the first 500 /names claimed get a number
  (#001–#500) on the badge. Open enrollment for 30 days, then release day
  with a /night. Season I is free for founding members.
- **Val's console** (`/console`, admin emails only): Pairs (engine
  suggestions with score, reasons and flags; one tap opens a /chat with
  Val's note), Inbox, People (approve / waitlist / decline), Chats,
  Signals, Debriefs.
- **The engine** (`lib/match.ts`): hard filters on identity/seeking and
  age range wanted; score = /tag chemistry 35 + the eight answers 30 + age
  15 + Charleston cluster 10 + /spot signals 10, plus a /hey or /wing
  between them. Every pair returns reasons in Val's voice, never a number
  to the user.
- Val's AI voice (Claude drafting intros and briefs) needs a server-side
  key; until then Val's notes are templated from the engine's reasons.

## 10a. /spots and /nights (v3, 2026-09-28)

Open to everyone in Charleston — no newcomer gate (transplants are a
marketing channel, not a requirement).

- **/spot**: a venue with the window sticker and a QR that lands on
  `/spot/[slug]`. Scanning in records a check-in. "I noticed someone"
  records a one-line note. Hard rule: **no one can ever see who is checked
  in.** Only the matchmaker sees signals; only a mutual, curated intro
  surfaces. Check-ins also feed matching (shared spots → date venue).
- **/night**: one night a month per /spot. Room of verified singles, first
  hour comped, QR at the door, matchmaker makes intros live. This is the
  cold-start engine: one good /night is 60 people in the pool.
- Venue ask (all three or no sticker): window sticker, host a monthly
  /night, comp the first round for introduced couples.
- Data: `date_signals` (kind: checkin | notice | rsvp), insert-only for anon.
- Venues and their next /night live in `lib/venues.ts` until the console
  manages them.

## 11. Stack

- Next.js 14 (App Router), Supabase (Postgres + Auth + Storage), Anthropic Claude API, Stripe, Tailwind CSS, Vercel.
- **PWA for v1** — matches are rare events, so email/SMS carry notifications; sidesteps App Store review. Native app is a success problem, not a launch problem.
- Claude API usage in v1: profile synthesis, pairing suggestions (console), narrative generation, Brief generation, voice-note transcription/analysis. Watch per-user AI cost against Season revenue.

## 12. Build order

- **Week 1**: Landing page + intake flow (~8 questions, photos, voice note) on Next.js + Supabase. Put it in front of one community. → starts the kill-condition test.
- **Weeks 2–4**: Internal matching console (Claude copilot: synthesis, pairing suggestions, Brief drafts). Match-reveal page. Debrief flow. Do 10 matches by hand.
- **Month 2–3**: Automate only what's been done manually 50 times. Stripe when someone hits the pay wall — not before. First venue QR moments.
- **Later (earned, not assumed)**: automated matching engine, dual-threshold restoration, vouching flow, date-two briefs, sponsor billing, communities white-label, native app.

## 13. Why incumbents can't follow

Match Group structurally cannot adopt pay-per-season, success-based economics — it cannibalizes subscription revenue. Classic innovator's dilemma. Combined with local venue density, the vouching trust layer, and the observed-outcomes dataset from debriefs, the moat compounds with every Season.

---

## Current state (2026-08-19)

- Repo: empty except this spec. No production code written.
- Interactive design preview (7 screens: Welcome, Scan/venue entry, Profiling, Match, Brief, Debrief, Pool) exists as a Claude artifact — the visual direction is settled.
- Open questions for the founder: which city/scene is the first pool; founder's willingness to hand-match cohort 1 (recommended: yes); final Season price point; status of the previously-built sponsor component (referenced in conversation, not in this repo).
- Next action: Week 1 build — landing page + intake flow.

## 10g. On the phone — PWA, push, keys (v8)

/date is installed, not downloaded. No app store, no review queue, no
30% cut. The web app is the app.

**Install.** `app/manifest.ts` (standalone, portrait, tomato theme, shortcuts
to Inbox, /chat, /me), icons in `public/icons` and `app/icon.svg` /
`app/apple-icon.png` (generated by `scripts/icons.mjs`). The Install card
(`app/install.tsx`) shows once per phone: Android gets the real prompt,
iPhone gets "Share → Add to Home Screen". It lives on the badge page and
under every signed-in screen.

**Offline.** `public/sw.js`: pages network-first with an `/offline/`
fallback, static assets and demo photos cache-first. Supabase is never
cached. Updates swap in silently on the next load. `app/pwa.tsx` registers
it; `next.config.mjs` serves it with no-cache.

**Mobile rules.** Dynamic viewport height everywhere (`min-h-dvh`), safe-area
padding on the body and a `.page` class for screens with their own ground,
inputs never under 16px (no iOS zoom), every inline text link carries a
thumb-sized hit area. Audited at iPhone size on every route: zero horizontal
overflow.

**Push.** Val's notes on the lock screen: a /hey, a /wing, a /chat opening,
the check-in, the morning after, and a "get me out" alert for Val's people.
Nothing else, ever. `app/push.tsx` asks once (iPhone: only after install),
subscribes, and saves through `date_save_push()`. `date_push_subs` has no
policies; the browser only ever goes through the RPCs. The `notify`
function sends with `web-push`; dead endpoints (404/410) are deleted.

**Keys.** Function secrets first, else Supabase Vault through
`date_secret()`, which only the service role may call. Resend is in Vault
now. The VAPID pair is generated by `notify` itself on first run and kept
in Vault; the public half is readable by anyone via `date_push_key()` (it
is public by design). The Anthropic key is the one thing still unset: add
it as a function secret named ANTHROPIC_API_KEY, or store it in Vault
under the same name, and Val's brain switches on. `{"kind":"status"}` on
`notify` reports booleans for all three.

## 10h. Own project (v9)

/date moved off the shared database to its own Supabase project, `date`
(ref bjnfxgdulhmqktqqezro, us-east-1). fundraiser-platform was paused to
make room under the free tier's two-active-project cap.

- Schema replayed in two migrations (`date_replay_1_…`, `date_replay_2_…`),
  functions in their final form, plus `date_seed_demo_and_e2e_cleanup`
  (the 17 demo profiles, the `/val` handle, and a cleanup that removes
  every row a test run touches, in FK order).
- Functions `val` and `notify` deployed there. The Resend key was handed
  from the old database to the new one database-to-database through a
  one-time token; the handoff function is retired. New VAPID pair.
- Clock job `date-val-clock` now runs on the new project; the old one is
  unscheduled. The old `date_` tables stay on the shared project, untouched,
  as a backup. No real members existed yet, so nothing personal moved.
- Vercel env and the GitHub workflow point at the new URL and anon key.
- Still the owner's: Auth → URL Configuration (Site URL and redirect list)
  on the new project, and the Anthropic key.

## 10i. Identity-bound, and the member side (v10)

**Security.** No database function takes an email as proof of identity any
more. Claim, /hey, /wing, tag, check-ins and the /vibe all act as the signed-in
account (`date_me()`); the anonymous key can read the public wall, receipts
and founding list, file a report, and nothing else. Media lives under the
member's own user id and only they can write there. Limits: 10 /heys a day,
5 /wings a week, 20 check-ins an hour. Claiming records the 18+ and terms
acceptance.

**One way in.** `app/gate.tsx` puts Val's sign-in link inline wherever it's
needed, and brings you back to the exact page. Claiming a /name without
being signed in holds it, sends the link, and finishes the claim on return.

**/me is home.** Where you stand (a four-step track: /name, /vibe, verified,
intros) with Val's line for each stage; what's waiting; open chats; intros
this season; /tag and privacy; your /vibe at a glance.

**/me/edit.** Photos (add, remove, reorder, three minimum), a new voice note,
the basics and all eight answers. Age and email stay fixed; they're how Val
verifies you.

**/me/settings.** Email switches (heys, chats, morning-after; safety always
on), blocked list with unblock, talk to a person, download my data, delete
my account (type DELETE; media removed first, then every row, then the login).

**Email.** Every switchable email carries a one-tap stop (`/unsub/?t=`) and a
List-Unsubscribe header.

**Tests.** CI signs in two throwaway accounts (confined to test.invalid) and
proves each can act only as itself, end to end through delete.

## 10j. Codes, the clock, no-shows, welcome (v11)

**Sign-in by code.** Val's email carries a 6-digit code (subject line
"123456 is your /date code", branded HTML plus plain text) and a one-tap link
as backup. The code works inside the installed app, where a link would open
the browser; phones autofill it. Resend after 30 seconds, 4 per 10 minutes.
Replies go to hello@surfstung.com.

**The chat clock** (every minute, each job claims its row first so nothing
double-sends): 24 hours in with no date set, Val nudges both in the chat,
by email and on the lock screen; at 48 hours she closes it warmly with a
note. Opening /chat no longer closes chats silently.

**No-shows.** Debrief has "They didn't show." It's a strike against the
other person, unless both say it about each other (then nothing counts). Two
strikes: out of the pool, /name private, no /heys either way, one plain email
from Val. Val can lift the bench from the console.

**Welcome.** Claiming a /name sends one email: it's yours, your founding
number, the one step left (your /vibe), and your badge link.

## 10k. Three /tags (v12)

Up to three of the eight words, never more. The first one leads: biggest on
the badge, the /hey page and /me, and weighted most by Val. `tag` stays as the
lead; `tags` is the set (a trigger keeps them in sync, cleans case and repeats,
and refuses a fourth word or a made-up one). One picker (`app/tags.tsx`) on
claim and /me: tap in order, numbered chips, "make lead", a gentle stop at
three. Engine: leads carry 60% of tag chemistry, the best match across both
sets 40%; a shared second word is a reason and can soften a lead clash. Val's
manual and brain read the whole set, lead first.

## 10l. Talk it through with Val (v13)

The eight questions, out loud. `app/apply/val-interview.tsx`, the default
path into the questions (the form is one tap away, always).

- **Val's voice:** ten recorded clips (ElevenLabs, voice "Simone — warm &
  direct"), shipped as static files in `public/val/`, cached offline. Backup:
  the phone's own voice. Captions always on screen. A watchdog moves on if a
  line never reports finishing; autoplay blocks show "Hear Val".
- **Listening:** the phone's speech recognition, live captions, stops itself
  after a 2.4 s pause. Each session is bound to its question, so a late
  result can never land on the wrong one. Mic blocked or unsupported: tap or
  type, with a plain message.
- **Understanding:** `lib/voice.ts` matches ordinals ("the second one", "B")
  and plain-English cues per option, handles negation, and only auto-picks
  when it's clearly ahead; otherwise it marks the closest and asks. Val's
  brain (`parse`, 4 s cap) can confirm an unclear one when her key is in.
  Text answers are tidied (fillers, capitals, punctuation), never rewritten.
- **Nothing saved unconfirmed:** each answer is shown and accepted; a review
  screen lists all eight, each tappable to fix. Progress survives leaving.
- **Tested:** `tests/voice.test.ts` (30 cases, runs in CI) and a full
  eight-question browser run with a scripted mic.

## 10m. Fair, safe, and a Val who can't embarrass us (v14)

**Everyone is equal.** Pairing is mutual preference only, symmetric, and
scored identically for every combination of identity and seeking
(`tests/match.test.ts`, all 81 combinations, in CI). Val's manual rule 10;
her voice never assumes gender ("they", names). The wall never shows who
anyone is into.

**Safety v2 (rule 6 without weaponizing it).** One report per person per
/name. A report removes someone at once when the reporter had real contact
(a /hey, /wing or /chat) and the reason is serious (harassment, fake, under
18, "get me out"), or when two different members report them. Removed =
private, unreachable, open chats closed with a neutral note from Val. Every
report alerts Val's people by email and lock screen the moment it lands (a
database trigger, not the app). Console: remove, lift, ban (banned emails
can't claim again), dismiss. Members can block without reporting (inbox,
/hey page, chat), see and undo blocks in settings, and see a plain "paused"
state on /me.

**Val's quality system.** `supabase/functions/val/prompts.ts` holds every
prompt and her guardrails, shared by the live function and the exam. Each
line she writes is polished (no markdown, emoji, "!", "amazing", one
sign-off) and checked (no clinical words or percentages, no assumed gender,
names present, length caps); one targeted rewrite, else the template.
`tests/val-guard.test.ts` (CI) proves the guardrails; `scripts/val-exam.mts`
puts her through real scenarios (straight, gay, nonbinary intros, a /wing,
a brief, clear and vague voice answers) whenever her key is set.

**Login codes** size to the project's setting (6 or 8 digits).

## 10n. Swap numbers (v15)

In a /chat once a date is set. Each person taps "Swap numbers" and chooses
what to share (phone and/or Instagram). Nothing is visible to anyone until
both have tapped; one side offering is invisible to the other, so there's no
pressure and no awkwardness. Either can take it back before the reveal. A
block, a report, or a removal on either side kills the reveal even after
both tapped. On the reveal: tap to text, call, or open Instagram; Val sends
both a one-line note (the numbers stay in the app, never in email).
Enforced in the database (`offer_swap`, `withdraw_swap`, `my_swap`;
`date_swaps` has no policies). Included in the data export, removed on
delete. Covered end to end in CI.

## 10o. Launch hardening (v16)

- **Demo profiles are look-only.** /heys, wings and handle-wall calls to a demo /name are refused in the database (`demo`). The /at page shows a "Demo profile — claim your /name" banner instead of the hey form.
- **Status emails.** A trigger on `date_applications` fires `notify` kind `vibe_status`: one email when a /vibe is approved, waitlisted or declined (`status_notified`), one when verified (`verified_notified_at`). Each is claimed once, never repeated.
- **Login abuse limits.** The `login` function caps 4 codes per email and 8 per IP per 10 minutes, 30 per IP per day, 250 site-wide per hour (`busy`). A hidden honeypot field gets a fake success. Cloudflare Turnstile can drop in later with a site key.
- **Error logging.** Every uncaught error or rejection on a member's phone goes to `date_errors` via `date_log_error` (deduped, 5 per session, 300/min global cap, 30-day retention).
- **Console: Funnel and Health tabs.** `val_funnel()` counts claimed → /vibe → approved → verified → intro → date set → date done → /second (demo and test accounts excluded), flags any step keeping under half the one before. `val_health()` shows errors in the last 24h, login codes in the last hour, and the top errors with stacks. Both are Val-only.

## 10p. The homepage is one moving piece (v17)

One page, six full-screen scenes, and the color behind them blends from one to the next under your finger (no hard cuts). Content rises in from a blur as each scene arrives. A film grain keeps the flat color from looking like a template.

1. **Hero.** /vibes cycle on their own every 4.5s (color, headline, sub) with a progress bar, until you touch the page, scroll, or it's your own /name. The headline words slide up one at a time. A soft glow drifts, then follows your finger.
2. **The wall.** Two rows of demo faces drift in opposite directions and lean into a fast swipe, then settle.
3. **Watch Val work.** A loop: two people fly in, a chemistry score counts up, the cards pull together with a burst, and Val types the intro with a reason, a time and a /spot. Six pairs: five mixed, one same-gender, roughly who's on the app. Runs only while on screen.
4. **Your /tags.** Tap up to three; the first leads. A fourth tap shakes and says "three max." The button carries them to /claim (`/claim?tags=a,b,c` prefills the picker).
5. **How it works.** Four cards stack on top of each other as you scroll.
6. **Close.** /receipts count up from zero, a giant outlined /date drifts behind "Val's ready when you are," then the /spots and footer.

On phones: tap anywhere in the hero (or pick a /tag) and slashes burst from your finger; tilt the phone and the layers shift like looking through glass (iOS asks once, on the first tap); the hero drifts up and fades as you leave it. Everything goes still for people who turn motion off. Nothing new is installed.

## 10q. The rest of the app moves, calmly, and loads fast (v18)

- **Every page but the homepage** (`app/template.tsx` + `.enter` in globals.css): the header stays put and the page's blocks rise in one after another over half a second, on first load and on every navigation. Cards further down fade up as they scroll in (CSS scroll-driven, no script; older browsers just show them). Round buttons give slightly under your thumb. All of it is CSS and goes still with reduced motion.
- **Photos:** the demo crew is 720px WebP, 0.47MB total instead of 8.6MB; off-screen photos load lazily. The service worker cache is bumped (date-v5) so phones drop the old files.
- **Less JavaScript on public pages:** the homepage, /founding, /receipts and /unsub read the database with one plain request (`lib/rest.ts`) instead of the Supabase client. Homepage first load: 172KB → 109KB of JS.

## 10r. Smooth on real phones (v19)

The homepage was dropping 12-46% of frames while scrolling on a slow phone (CPU throttled 4x). Now 0-2%.
- The color morph is two full-screen layers: the current scene's color, and the next one fading in on top (opacity only, no repaint). Colors, header and dots change only when you cross into a new scene. Scene positions are measured once and on resize, never per frame.
- Nothing sets a style variable on the whole page per frame anymore (that forced every element to be restyled). The hero drift and the wall's lean are a transform on one element each; the wall leans less (4° max).
- Removed: the gyro tilt (and with it iOS's "Motion and Orientation" permission popup), blur on the reveal animations, the blurred drifting glow (now a gradient that just slides to your finger), blend modes on the button shine, snap scrolling, and the film grain on phones.
- App pages: the scroll fade applies to cards only, not every list item.

## 10s. /spots: apply, vet, approve (v20)

Every /spot is approved by a person. Nothing is public until it is.

- **Sales reps** (`/console` → Spots → Sales reps): add a rep with a short code. Their pitch page, `/partner/rep/?c=<code>`, is made to hold up on a phone: a big QR plus "Send them the link" / Text / Email, and a twenty-second pitch. Both the QR and the link open `/partner/?rep=<code>`, so the application is credited to the rep. Turn a rep off and their links stop crediting.
- **Venues apply** at `/partner/` (linked from the homepage, from rep links, and from any `/spot` page that isn't live): what a spot is, the standards (public place with staff, welcoming to everyone, tell us about unsafe guests, no paying for placement or matches, we can pause any time), and a short form. `date_spot_apply` validates, drops bots (honeypot), allows one pending application per email and 5 per IP per hour, and stores it as `pending`.
- **Val hears first:** a trigger emails and pushes every admin with the details and a link to the console; the venue gets "a person reviews every spot" right away.
- **Console → Spots:** pending first, with the address on a map, the website, a one-tap "vet it" search, who brought it in, and what they'd offer. Approve, decline or pause, with an optional note that goes in the email. Live spots get their page and kit links, their perk, and the next /night.
- **On approval** the venue is emailed their page (`/spot/<slug>/`) and their kit (`/spot/<slug>/kit/`): a door poster and four table cards, each with the QR to their page, print-ready, plus a PNG download.
- **Public** reads go only through `public_spots()` / `public_spot()`: approved rows, safe fields. Contact details, IPs and notes are never readable from the browser. Check-ins, date-setting and Val's chat suggestions only ever use approved spots; with none, Val says "somewhere public, somewhere you'd both go anyway". The Golden Hour placeholder is paused and gone from the site.

## 10t. Vibes, Val's picks, the pool (v21)

**Vibes are yours.** Up to three words, the first leads. Tap a core word (/looking, /casual, /fun, /tonight, /chill, /frisky, /intown, /slow, /open, /curious) or make your own (/tacos, /rooftop, /dogdad). Suggestions come from what people already use, so vibes converge like hashtags. Change them whenever; nothing resets at midnight and scanning in never rewrites anyone's vibe. A quiet filter (`date_vibe_blocked`, mirrored in `lib/handles.ts`) refuses slurs, anything about minors, selling (cashapp, onlyfans…), phone numbers and links.

**Vibes are the hook, not the answer.** Matching (`lib/match.ts`): the answers 50, real-life signals up to 20 (same /spots, a /hey or /wing), age 15, part of town 5, vibe words 10. Same word = full vibe credit, even a made-up one. The fairness test still passes: every valid pairing, any genders, scores the same.

**Val's first three, then the pool.** When a /vibe is approved, `/pool` opens. Val picks the three closest (skipping obvious intent clashes when she can), each with a plain reason, pinned on top (`date_picks`). Below: everyone who'd want you back (`date_in_pool`: who each seeks, each one's age range, approved, not private/paused/benched, not blocked either way), closest first, filterable by vibe ("Feeling /x too"). Val keeps watching: a newcomer who scores strongly becomes a new pick when you open the app, and on approval `date_new_fit_nudges` tells members who share 3+ of the 5 structured answers with them (at most weekly each).

**Send a /hey or send a vibe.** `send_vibe` = a /hey with a word: "/nico sent you /tacos". Yes opens a /chat, no is silent. One per person per /name; 25 a day stops bots, people never hit it.

**Photos are the member's choice** (`photo_share`: all / lead only / none until talking), set in Edit /vibe. Storage access goes through `date_can_see_media`: in a /chat, everything; in your pool or if they reached out, their voice plus the photos they chose to share. (This also fixes the old chat-photo and voice rules, which compared the wrong columns and never matched.) The /chat photo blur is gone.

**Lock screen first.** Everyday member news (/heys, vibes, wings, /chats, swaps, nudges, closes, new fits) goes out as a push notification; email only if push didn't land. Login codes, safety, status and account mail always email. Keeps Resend inside its free tier far longer.

## 10u. Every member approved by a person; share cards (v22)

**Nobody gets by without a person saying yes.** Until a /vibe is approved in Console → Approve (the console's first tab), that person can't send or receive a /hey or a vibe, can't /wing or be /winged, isn't in anyone's pool, and their /name page says "Almost ready. Every member is approved by a person." (`date_is_member`, enforced in `date_send_hey_as`, `send_wing`, `handle_wall`, `date_in_pool`). Val's people get a push (or email) the moment a /vibe comes in (`vibe_new`). The Approve tab shows every photo, the voice note, every answer, age (under 21 highlighted) and the age range they want, with Approve & verify / Approve / Waitlist / Decline. `set_application_status` stays admin-only. The test suite approves only e2e-*@test.invalid accounts through `e2e_approve`, which refuses every real email.

**Share cards** (`app/share.tsx`, `/share`): a 1080×1920 story card drawn on the phone (no server, no cost) in the vibe's colors: "MY VIBE TONIGHT /rooftop", "say it out loud: slash rooftop", and a QR to your /name. From the pool ("Share my vibe"), from any vibe someone sent you ("Someone sent me /tacos", never who), and at /share. Opens the phone's share sheet straight to Instagram Stories; saves the image elsewhere.

## 10v. Lock screen at "You're in"; link previews (v23)

- **Lock-screen prompt where it counts.** The top of /pool (where "You're in" sends people) now asks, once, to put /date on the home screen (iPhone: Share → Add to Home Screen) and turn on Val's notes: "Don't miss a /hey." It hides itself once notes are on or the person says not now. Everyday alerts go to the lock screen for free, so this is also what keeps email costs down.
- **Link previews.** Every /date link shows a card in iMessage, Instagram, WhatsApp, X: the home page ("Your /vibe is your profile."), and each /name (`/sloane` in their vibe's colors, with their vibes: "Send me a /hey. Val shows me your /vibe first."). Drawn by `next/og` in Sora (`lib/og.tsx`), cached 10 minutes. Unapproved or private /names get the generic card, never their vibes.

## 10w. Live vibe map, the Friday drop, voice /heys, trending slashes (v24)

- **Who's out tonight** (`/tonight`, public, refreshes every minute; `vibe_map()`): approved /spots with how many verified members checked in the last 4 hours and what they're feeling ("5 feeling /frisky"), plus what Charleston is feeling today. Counts only, never names, never emails, and nothing shows until 3+ are there. Linked from the pool, the nav and the homepage.
- **The Friday drop**: every Friday 22:00 UTC (6pm Charleston in summer, 5pm in winter; pg_cron `date-val-drop`) `date_run_drop()` gives every approved member up to three fresh picks from their pool (never someone already picked, /hey'd or /chatted), ranked on the same things Val weighs, each with a reason. `notify` kind `drop` tells everyone at once, lock screen first. The pool shows the drop on top, or a live countdown to the next one.
- **Voice /hey**: in the pool's send box, "Say it instead (10 seconds)". The clip is stored in the sender's own folder; `send_hey_voice` only accepts a file from the sender's folder, and only the recipient (and sender) can play it (`date_can_see_media`). The inbox shows "They sent a voice note. Play it".
- **Trending slashes** (`/trending`, public; `trending_vibes()`): the vibes people are setting and sending this week; a word only shows once 3+ people use it. "Around Charleston": /follybeach, /kingst, /shemcreek, /sullys, /iop and more, one tap in every vibe picker and on /share.
- **Sponsored vibes** (Console → Spots): sell a venue its word (/tacotuesday) for a day to a month. It sits on top of /trending, marked Sponsored, and first in everyone's vibe suggestions until it ends. Payment is taken outside the app for now.

## 10x. Val's couples (v25)

- **"We found each other"** (in a /chat once a date is set; `found_each_other`): one tap is only a question; the other person is told (`notify` kind `found`, lock screen first). When both tap, both come off the market (`date_handles.taken_at`): out of every pool, drop and /hey, and their /name page says "Off the market. They found their person on /date."
- **The story is theirs.** It goes on the wall (`/couples`, `couples_wall()`) only if both say yes (`share_our_story`), with /names only, where the first date was, when, and Val's reason. Either can take it down anytime; "Back on the market" (`back_on_the_market`) takes it down and puts them back in the pool.
- **Couple card**: a story-sized "WE MET ON /DATE /sloane + /nico, first date at [spot]" card with a QR to /couples ("Your turn.").
- The wall's big number counts every couple, including those who kept it private. We never make one up.
- Privacy page: if /date is ever sold or merged, accounts move under the same policy, members are told first and can delete (lawyer to review).

## 10y. /missed (v26)

- **You were both there.** On a spot's page, after you check in there, you can leave one note a night (`post_missed`): "who did you see" and optionally "and you". Clothes, moments and vibes only; body words and contact info are blocked (`date_missed_ok`).
- **Only people who were there see it.** `missed_feed` shows a spot's notes only to members who checked in there within ±3 hours of the poster. Everyone else just sees the prompt to scan in.
- **"That was me"** (`claim_missed`) is private. The poster is pushed (`notify` kind `missed`) and sees the claims in their inbox with /names. Yes (`answer_missed_claim`) opens a /chat with a note from Val. No names show until the poster says yes.
- Notes are gone after 72 hours, and the poster can take theirs down anytime (`hide_missed`).

## 10z. "I'm here", window QRs, spot cards (v27)

- **No more scanning to check in.** Members tap "I'm here" (on the spot's page, or on the card that appears in the app when they're at a spot). Their location has to put them there: 60m plus the phone's own accuracy, capped at 160m. Readings worse than 150m accuracy are refused. `check_in` returns ok / far / fuzzy / no_pin / where.
- Location is read only on a tap, or when the member already allowed it; there's no background tracking. "Not now" hides the prompt for that spot until tomorrow. "I'm out" (`check_out`) takes you off the live map and the /night count.
- **The window QR is the only thing a venue puts up.** It carries the spot's door key (`?k=`), so scanning it checks a member in even with location off. The kit page (`/spot/[slug]/kit/?k=`) shows one on-brand sticker and offers PNG and SVG downloads for the venue's designer. The link is in the approval email and Val's console. "New QR key" retires copied QRs. Table cards and posters are gone.
- **Val finds and watches the pins.** When a spot applies, or its address changes, the database looks it up itself with pg_net: Photon by name and address first, then by address, then Nominatim (all free, OpenStreetMap data). It only trusts answers around Charleston. A cron job (`date-pin-finder`, every minute) collects the answers (`date_geo_collect`). The edge runtime gets blocked by these services, so none of this runs there. `date_pin_watch`:
  - moves a pin that came from an address or the crowd to the average of accurate window-QR check-ins once there are 3 or more;
  - never moves a pin Val set by hand, but flags it with a suggested fix;
  - flags a spot where 3 or more people were told "too far" within a week.

  The console shows each pin, where it came from, and any flag. Val can paste a pin or a Google Maps link.
- **Spot cards.** Each /spot page is the venue's own link page:
  - a cover photo (Val uploads it; public bucket `date-spots`), name, kind and area, and a one-line about;
  - "N here now" once 3 or more people are checked in;
  - Directions (Google Maps), Call, Website, Instagram and TikTok, then the address and hours.
  
  The venue application asks for these too, and socials are cleaned to handles (`date_social`).

## 10aa. Val learns: cut dead signals, grow the ones that work (v28)

- **Signals.** The nine things Val weighs:
  - the five answers (conflict, pulling away, Saturdays, life stage, what they want);
  - vibe words, age gap, part of town, and shared /spots.

  Hard filters (who each wants, age ranges) are not signals and never learn.
- **What she was shown.** When a member's pool is ranked, the app logs each pair's signal values once (`log_seen`). It logs at most once a day per device. The database keeps one row per pair and only accepts pairs really in that member's pool, with known signals clamped to 0–1.
- **What happened.** `date_val_learn` labels each pair by how far it got: 0 seen, 1 a /hey or vibe, 2 both said yes, 3 met, 4 /second, 5 together.
- **Nightly (pg_cron `date-val-learn`, 08:10 UTC).** Only pairs a week or older count, and nothing moves before 400 pairs and 30 mutual yeses. For each signal Val measures its correlation with "both said yes"; once there are 30 dates, it's blended half and half with "came back for a /second". The band is ±2/√n.
  - Confidently predictive: the weight grows toward 1 + 3r, capped between 0.5 and 2.
  - Confidently near zero (|r| + band < 0.08): cut to 0.
  - Confidently negative: cut, and flagged for a person.
  - Unclear: left alone.

  A weight moves at most 0.1 a night, and every change is logged with its reason (`date_val_changes`). A cut signal keeps being measured and comes back if the evidence turns.
- **Scoring.** `scorePair` takes the multipliers. At 1 the score is exactly the hand-set one (the fairness test still passes), and the base stays on the same 80-point scale. A cut signal drops out of the score and out of Val's reasons.
- **Console → Learning.** Shows every weight, its state (Learning, Counts more, Earning its keep, Trimmed, Cut, Held), its evidence and every change. A person can hold any weight, reset it to 1, or hand it back to Val.
- **Privacy.** The privacy page explains it; rows go on account delete. Tested on synthetic data: a noise signal was cut to 0 in 10 nights, and a predictive one rose to ×1.64.

## 10ab. Val, more involved, never pushy (v29)

Everything here is built from facts already in the database. No AI call, no cost per member, counts only, never names.

- **Val's ideas in /chat** (`val_spot_ideas`): up to three spots with a one-line reason, above the "Make it a /date" picker. Tap one to pick it. Reasons, in order: "3 of 4 first dates here turned into a /second", "the /chill crowd's favorite lately" (3+ check-ins from their lead vibe in 30 days), "brand new on /date" (approved in the last 14 days), or the perk. Never either person's own check-ins. Only the two people in the chat can ask.
- **Val's line on /tonight** (`lib/valsays.ts`): one sentence from the live map ("The Commodore is the /frisky spot tonight. 9 in and counting."), a different one each minute, nothing when there's nothing true to say.
- **Val's Charleston** (`/guide`, `val_guide()`): the public guide ranked by outcomes. "Where first dates turn into seconds" (spots with 3+ first dates, by /second rate), "Busy this week" (3+ check-ins), what Charleston is slashing, "New on /date", every spot, and the couples count. Linked from home and /tonight. `guide`, `trending`, `couples` and `share` are now reserved /names (they were routes without reservations).
- **Val's note** (`date_val_notes_now`, cron `date-val-notes` Thu/Fri/Sat 9:30pm Charleston; notify kind `val_notes`): at most one a week per member, lock screen only, and only when a fact is true: 3+ people from their own pool are checked in right now ("4 from your pool are out right now. Not saying who. Saying where the crowd is."), or their lead vibe is top three in Charleston this week. Playful lines rotate. Settings → "Val's notes" switches it off (`email_prefs.val`).

## 10ac. Val's Read (v30)

- **What it is.** Sixty seconds after the /vibe, Val tells the member who they are: three lines, to them, from their own answers only (one thing they say next to one thing their answers show; then what whoever gets them will need). It shows on the /vibe "done" screen, on /me, and at `/me/read` with a story-sized share card ("MY MATCHMAKER SAYS", QR to their /name).
- **It updates.** After every debrief the app asks Val's brain again (`read_me`); she rewrites the read with what changed, and the page shows the one before it. `my_read()` says whether a fresh one is owed (no read yet, or new debriefs).
- **Brain job `read_me`** (edge function `val`): loads the member's own handle, answers and debriefs; refuses without a /vibe; only writes when owed; guardrails as for every Val line (limit 85 words, no clinical or gendered words, signed once). Without her key it writes `templateRead` (answers-driven, also guarded, tested in `tests/val-guard.test.ts`) and marks `ai=false`.
- **Cost.** One call at signup, one per debrief, manual cached. Never on a page view.
- **Privacy.** `date_val_reads` is the member's alone (RPC only, `my_read`); exported in "download my data"; deleted with the account. Privacy page says so. `read` is a reserved /name.

## 10ad. Val keeps it safe: screening and the approval pre-read (v31)

- **Screening.** Triggers on `date_messages`, `date_heys` and `date_missed` screen new text.
  - Free patterns (`date_screen_patterns`) always run.
  - **Hold:** money or crypto asks, gift cards, selling or sex work, verification-code scams.
  - **Watch:** moving to WhatsApp or Telegram, contact info.
  - When Val's key is set, her brain also reads it on the small fast model (`claude-haiku-4-5`): every /hey note, every /missed note, and the first ten messages from each person in a /chat. A cost cap: scams happen early.
- **Holding.** A held /chat message is hidden from the other person by RLS; the sender sees "Val is holding this one". A held /hey leaves the inbox (status `held`) and never notifies. A held /missed note is hidden. Admins get a lock-screen push (notify `val_flag`).
- **Console → Reports → "What Val caught":** "Keep it held" or "It's fine, release it". Noted items: "Seen". Flags survive account deletion with the text removed, like reports.
- **The approval pre-read.** When a /vibe lands for review, Val looks at the three photos and the answers (Opus, images via short-lived signed URLs) and returns flags plus one sentence. It shows on the Approve card:
  - photos not the same person, or no clear face;
  - stock, AI or celebrity photos;
  - someone who may be under 18;
  - nudity, or handles and ads in the photos;
  - scripted answers.

  She never comments on looks, race, body or style, and never decides. Without her key: basic checks only (fewer than 3 photos, no voice note, very short answers, age under 20). The voice note isn't checked; the model can't hear audio.
- **Wake-up.** The database wakes Val's brain with a private token (`VAL_HOOK_TOKEN` in Vault, header `x-val-hook`), not a member login.
- **Cost.** A fraction of a cent per screened message, about a cent per applicant.

## 10ae. The /vibe is a real conversation with Val (v32)

- **What changed.** `app/apply/val-chat.tsx` replaces the scripted voice interview as the default. Val opens and the member talks (mic, auto-stop on a pause) or types. Each turn goes to Val's brain (`interview`, Sonnet 5.5 at low effort for speed, Val's manual cached).
- **What she sends back:** her next line (under 40 words, reacts in one specific beat, then asks the next thing or a short follow-up), whatever the latest reply settled (a real option number for a choice question, their own words for a text one; the server rejects anything else), and `done` once all eight are in.
- **On screen.** Lines are spoken with the phone's voice, and captions always show. "Mute Val" turns the voice off. The progress bar fills as answers land. "See what Val has so far" and "Quick version instead" are always there.
- **Saving.** Nothing is saved until "Look right?" (the existing review). The conversation resumes if they leave.
- **Fallback.** No key, a refusal, a slow turn (15s), or a reply that breaks her rules twice: the scripted interview picks up at the first unanswered question, with no second start screen.
- **Guardrails.** `interviewIssues` (no exclamation marks, emoji, clinical or gendered words; length cap) runs on every line before it's used. What the member says is passed to her as data, never instructions. Tests are in `tests/val-guard.test.ts`; e2e checks a clean handoff and that it needs a login.
- **Cost.** About 10–16 short turns per signup on Sonnet with a cached manual; cents per member.

## 10af. MO, front and center (v33, 2026-12-01)

The matchmaker is MO. Members never see the name Val again; the code and the
database keep `val` (the function, the tables, the file names, her /name).
Sections above this one say Val because they were written before the change.

- **She is an AI and says so.** Her name never appears on the homepage
  without "AI matchmaker" beside it, her first line says it in her own words,
  and the interview start screen says "MO is an AI matchmaker. A person
  approves every member." Her rules (MO.md, prompts.ts) add: asked whether she
  is a person, she says she is an AI; she is the matchmaker, never the match,
  and does not flirt. Copy that claimed a person's work as hers is gone ("I
  read every one myself", "I checked your photos", "No bots").
- **She opens the app.** The first screen of the homepage is her portrait and
  one line in her handwriting: "Hi, I'm MO. I'm an AI matchmaker, so I won't
  be your date, but I'm very good at finding one." One button: Talk with MO.
  The cycling /vibes are the second screen.
- **Her notebook.** During the /vibe she writes down what she hears, in the
  member's own words, in her handwriting. On a phone it is one strip under the
  header (the newest line and "3 of 8"); on a wide screen the whole page sits
  beside the question. "Look right?" is that same page; tap a line to fix it.
  It replaces the progress bar in both the scripted interview and the live
  conversation.
- **18+ and the Terms before anything is collected.** The basics step of
  /apply has the tick box (18 or older, Terms, Privacy). The time it was
  ticked is saved with the answers as `agreed_at` until it gets its own column.
- **Words that now match the product.** "Verified, every one" and "a room
  full of verified singles" are gone from the homepage, the venue pages and
  /night; they say "A person approves every member" or just "/date singles".
- **Not yet.** Her recorded voice still needs re-recording as MO (the old
  spoken hello was removed, so she starts on the first question). Emails,
  push notes and her written lines change name when the database wakes and
  the two functions are redeployed. The database's own strings (weekly notes,
  pin flags) still say Val until a migration runs. /mo as her /name is
  reserved in the app; the database still routes her as /val.
