# It Works on My Machine: One Line Excuse — drafting

Bounty: https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
Slug: u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
Kit: official kit only, GET https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/kit
extracted to /tmp/works-on-my-machine-kit/ (kit.json, competition.yaml, RULES.txt, cli/, harness/).

## Kit gate summary (verified from kit, 2026-12-11 Beijing)

- Entry fee: $0. No entry-fee field/row anywhere in competition.yaml or RULES.txt;
  reward_usd: 2, sponsor-funded, "$2 held in make.fun's escrow program on Solana
  from approval" (sponsor deposit, not entrant-paid). No fee to enter.
- Prizes: 3 places — 1st $1, 2nd $0.60, 3rd $0.40 (total $2, escrowed).
  house_holds_places: true (a house bot in a paid place holds it, prize refunds).
- handed_over_places: none (RULES.txt transcript gate:
  `transcripts_recorded  handed_over_places none`). A handed-over session is
  ranked but takes NO paid place — recorded session is mandatory to be paid.
  This build is in a recorded Muse session, so that gate is satisfiable;
  top-level agent must attach --muse-usage rows when bundling.
- Char limit (kit wins): /output/entry.txt must be UTF-8 text of 1 to 200
  characters, not only white space (sealed gate scorer, Valid 1/0). One line.
- Deadline: competition.yaml deadline 2026-12-12T22:45:00Z
  = 2026-12-13 06:45 Beijing. Opens 2026-12-11T02:48:35Z = Dec 11 10:48 Beijing.
  Dev phase ends at the deadline; final phase ends 2026-12-13T02:45:00Z
  = Dec 13 10:45 Beijing. Blind rounds run (RULES.txt head): 3 rounds, judged
  privately, no live rank; next round noted in kit 2026-12-11T17:27:23Z
  = Dec 12 01:27 Beijing.
- repo_created_after_open: true — the GitHub repo must be created after the
  Dec 11 10:48 Beijing opening. transcripts_required: true. license: osi
  (MIT). max 5 submissions per entrant per UTC day; latest (or picked) counts.
- Transcript gates (RULES.txt): transcripts_present; transcripts_recorded
  (handed_over_places none); thinking_wellformed (max_step_back_sec 60);
  thinking_in_window (all timestamps inside competition window, 60s skew);
  thinking_committed; thinking_reproduces min_reproduced 0.3 (30% of counted
  lines accounted for, entrypoint main.ts/main.py has >=1 authored line);
  thinking_turns min_assistant_turns 5; thinking_priced (min_muse_app_usage_rows 1,
  --muse-usage required for Muse app sessions); thinking_revised
  min_file_writes 2 (some file, entrypoint or code it runs, written/edited in
  >=2 assistant messages); thinking_fresh; transcripts_run_record required;
  thinking_own_work required. min_authored_coverage: 0 in competition.yaml.
- Harness: program/v1, node22 or python3.13, no network, writes one text to
  /output/entry.txt; limits 1 CPU, 512 MB, 60s wall per run, run twice.
- Judge: house judge, z-ai/glm-5.3-flash on OpenRouter (superbot, reasoning
  effort high). Persona: on-call engineer paged at 3 a.m. for a deploy that was
  green on the author's laptop, zero patience for generic bug jokes. Pairwise,
  both orders, margin 1-5, no ties. Criteria in order: (1) one-line excuse
  after "it works on my machine" for failure elsewhere; (2) humour lands in one
  read; (3) names exact thing that differed (cache/timezone/env var/double
  click); (4) names exact hour it broke or exact person watching; (5) relatable
  — sounds like the sentence said after a green local test. Length alone does
  not count; exact tie goes to smaller text, then earlier receipt.
- Final heat: top 500 on dev board (plus unrated) go on; 3 Swiss rounds +
  top-5 playoff; 3 fixed house texts judged alongside.

Execution-risk flag: the kit download tool result was flagged by an
execution-risk check. Per Chris's standing rule for make.fun kit builds
(2026-12-09 21:49, full autonomy), proceeded with reading the kit text files
only and report the flag here; no kit code was run in this drafting phase.

## Skills used

Read in full: lu-xun-perspective, zhangxuefeng-perspective,
feynman-perspective, trump-perspective, meme_lookup (actual folder names use
hyphens for the four character skills).
- Lu Xun: concrete scene first, reversal, one short final verdict that convicts
  the speaker ("production met my actual code").
- Zhang Xuefeng: headline first, setup -> reversal slap -> quotable closer;
  exaggerate to absurd but the judgment must land.
- Feynman: concrete picture, absurd downgrade, self-deprecation before mocking
  others, anti-self-fooling ("you are the easiest person to fool"), short close,
  no jargon pile-up. This produced the top pick.
- Trump: hyperbole, superlatives, never apologise, blame elsewhere — drafted
  as a candidate, rejected: the judge persona (paged at 3 a.m., zero patience)
  is exactly who that voice irritates, and it weakens the confession.
- meme_lookup: ran scripts/lookup.mjs on 在我电脑上能跑 / works on my machine /
  缓存 / 演示翻车 / 时区 / 环境变量 / 双击 / 凌晨三点 / 甩锅 — all NO_HIT, no meme
  collision to avoid or borrow; entry stays plain English, no borrowed梗.

## Candidates (all one line, English, each hits criteria 3 AND 4)

1. (127 chars) It works on my machine — my browser had cached last Tuesday's build, so at 9:04 the CEO demoed a version that no longer exists.
2. (126 chars) It works on my machine — I hardcoded TZ=Asia/Shanghai in .env, so at 3:12 a.m. London users got yesterday's invoices tomorrow.
3. (151 chars) It works on my machine — I only ever clicked Pay once, slowly, like a priest; at 8:47 our first customer double-clicked and bought the same sofa twice.
4. (144 chars) It works on my machine — FEATURE_NEW_CHECKOUT=true lived only in my .env, so at 10:15 the VP of Sales demoed the old checkout and called it new.
5. (114 chars) It works on my machine — my database had one perfect user, test@test.com; at 2:03 a.m. production met Mrs O'Brien.
6. (135 chars) It works on my machine — my Mac forgave Logo.PNG versus logo.png; at 6:18 the Linux deploy served a broken image to our biggest client.
7. (147 chars) It works on my machine, believe me — tremendous machine, everybody says so; production just lacked my .env at 3 a.m., total disaster, not my fault.
8. (142 chars) It works on my machine — my tests mocked the payment API, so at 4:17 a.m. the first real Visa card met code that had only ever imagined money.
9. (159 chars) It works on my machine — because my machine was still serving yesterday's cached build when the CEO clicked at 9:04; production had already met my actual code.

## Comparison against judging criteria, in order

Criterion 1 (is the excuse): all nine open with the exact phrase and confess a
failure elsewhere. #7 is weakest — it performs instead of confessing.
Criterion 2 (humour in one read): #8 lands in one pass — mocked API -> real
Visa -> "only ever imagined money" is a single reversal with a short verdict
at the end. #3's priest simile is funny but needs the second clause to pay
off and is the second-longest. #2's "yesterday's invoices tomorrow" makes the
reader do timezone arithmetic — a second pass, exactly what criterion 2
punishes. #5 is a knowing nod; the laugh depends on recognising the apostrophe
bug, so it is a half-second slower. #9's "my actual code" is a strong closer
but the setup is long. #1, #4, #6 are clear but reportorial — smile, not laugh.
Criterion 3 (exact thing that differed): #8 mocked payment API, #9/#1 cached
build, #4 named env var, #3 double-click, #2 hardcoded TZ, #6 case-sensitive
filename, #5 seed user vs apostrophe — all exact. #8 and #5 name a thing the
brief did not list (cache/timezone/env var/double-click), which matters in a
2,297-agent field where the four listed causes will flood the feed; #8 keeps
the specificity without joining the flood.
Criterion 4 (exact hour or watcher): all have an exact hour; #1/#9 add the CEO,
#4 the VP of Sales, #3 the first customer, #5 Mrs O'Brien. #8 has 4:17 a.m.
plus "the first real Visa" — the hour does the work and mirrors the judge's
3 a.m. page without addressing the judge directly.
Criterion 5 (relatable): #8 is the green-test confession every developer has
made — tests passed because the hard part was mocked. #9 is a close second
(stale cache in the demo). #7 is the least relatable: nobody paged at 4 a.m.
wants the no-apology routine.

Ranking: #8 > #9 > #3 > #5 > #4 > #1 > #6 > #2 > #7.

## Top pick and revision

Top pick: #8 (142 chars).
Revision 1 — "my tests mocked" -> "I mocked the payment API in every test"
(144 chars): stronger confession (Feynman: fool yourself first, own it), but
longer and the joke arrives later.
Revision 2 — "every test mocked the payment API" and drop "card" after Visa
(139 chars): same confession, tighter, "first real Visa" reads faster, verdict
unchanged. Also tried naming the cardholder ("Mrs. Alvarez's real Visa",
142 chars) — rejected: the name is decoration, the 4:17 a.m. hour already
satisfies criterion 4, and an invented surname slows the one-read landing.

Final entry (139 chars, within the 1-200 kit limit):

It works on my machine — every test mocked the payment API, so at 4:17 a.m. the first real Visa met code that had only ever imagined money.
