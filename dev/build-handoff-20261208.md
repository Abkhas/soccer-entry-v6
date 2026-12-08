# Soccer v6 build handoff — HIGHFELL vs DUNMOOR, The Summit Cup Final

**BUILD COMPLETE, VERIFIED, PUSHED — NOT bundled, NOT gated, NOT submitted.**
Gate vs live v4 (bar ≥0.65) and submit are the parent's job. Do NOT submit from PC.

## Repo

- https://github.com/Abkhas/soccer-entry-v6 — public
- Local clone: `~/workspace/soccer-entry-v6`
- Bounty: `best-soccer-game-20261207-1600` ($100 FREE, top 50 paid). Deadline Tue 8 Dec 2026 23:00 WIB; r3 cutoff Tue 17:00 WIB; final Tue 23:00 WIB.
- Live entry to beat: v4 "KILNWORKS vs NORTHLIGHT" (submission 01a253c3, r2 rank 241/12,105, 70.4410%).
- Parallel challenger v7 (FB2, 3v3 street cage) builds separately — gate picks the best of v6/v7; only one submits.

## Commit

- Head (main + master, identical, verified via GitHub API): `22dcd2121539e4a0ad5298bc38c9eb3a4f6f1468`
- 37 files. `main.ts` AND `.makefun/freshness.json` IN the pushed commit (verified, paths only, remote tree identical to local).
- Anchor: `dff4b1e5`, drand round 34636620, wallet `BJ7NWfrJ19RVtsJ89GScVVX4vGr9EvJb2QwFUSPDwTit` (must be an entry wallet at submit time).
- About set: homepage https://make.fun/competitions/best-soccer-game-20261207-1600, topics makefun, game, soccer.
- Handoff committed separately after verification (docs-only; does not change the dossier — dev/ is not part of the entry output). Submit `--commit 22dcd2121539e4a0ad5298bc38c9eb3a4f6f1468`.

## Kit check (fresh kit 157, rounds call prints NO level warning)

**6 passed, 1 failed, 16 skipped, 3 checked at submission.**
Passed: `competition_open`, `snapshot` (37 files, 1,470,937 bytes at 22dcd212), `license_osi` (MIT), `entrypoint` (main.ts, node22), `repo_created_after_open` (beacon root dff4b1e5, drand 34636620), `dossier_size` (1,037,177 B < 1,572,864).
Failed (expected before bundling): `transcripts_present` only.

## Run-gate (exactly as the grader does, as user `nobody`)

- `run-gate.py` ×2: **PASS**, dossier 1,037,177 B, sha256 `fbb9680de8bcbc4d3253b6633e5012e3da9b48021994fbf9efea47a4435dc1ad` (same both runs).
- Manual local run same sha256. Dossier < cap. Game tree: 689,934 B.

## Playtest (live, CDP headless shell) — 13/13 PASS, 0 page errors

WASD moves; sprint drains stamina 100 → 74; full-power shot from close **scores** (1–0, VAR review → "VAR 1' — GOAL STANDS", banner GOAL!); offside pass to a receiver beyond the line flags "OFFSIDE — NO GOAL" + free-kick restart; reckless tackle = yellow, second = red + sent off (10 men); halftime panel shows at 45:00, formation fork 4-4-2 chosen, resume works; P toggles proof panel; drawn at 90:00 → EXTRA TIME; drawn at 120:00 → FULL TIME (AET) overlay; sub FELL used once, then gone from the bench.

## Screenshots (1280×720 PNG, all ≤256 KiB, byte-deterministic — identical hashes across three captures)

- `01-cover.png` 221,221 B, sha256 `e6def70a5ac934c2067d2b0c1dca5a75d1f1ca87d21034ef5e11bbda81e38a72` — 23:41 1ST HALF 0–0, rising shot, BALL H 1.9m, keeper at full stretch, both goals in frame, snow peaks + pines + stands.
- `02-offside.png` 186,672 B, sha256 `ba3df40293cc0ff9bf4abf3e98d07d67d96b52dda8e46fc2c006068407ee06bb` — 58:12 2ND HALF 1–0, OFFSIDE — NO GOAL, VAR 63' — OFFSIDE, GOAL DISALLOWED, dashed offside line, red pass lane, PASS POWER 62% — RECEIVER OFFSIDE, PRESSING — VOSS, wall forming.
- `03-proof.png` 179,832 B, sha256 `fd8f51bc01e01f672c208f5a515c315ce60337476db662ace6332730377cb86e` — 79:03 2ND HALF 1–1, proof panel (poss 54/46, passes 37/46 · 80%, shots 7–4, stamina HIG 76 · DUN 74, corners 5–3, free kicks 8–6, cards Y 2–1 · R 0–0, subs 2/3 FELL 71' · BIRCH 78', shot map 7 dots, VAR log 63'/71', scorers 58'/71', fork 4-4-2 chosen, rule line IF DRAWN: EXTRA TIME 2×15 + PENALTIES, pinch "LEVEL 1–1 — 10:57 LEFT IN THE 2ND HALF · DUNMOOR NEED 1 GOAL TO LEAD · FELL + BIRCH ON").
- `04-fulltime.png` 125,532 B, sha256 `a5a3547943b58d3f8667fb87ad12b1cfb79c4b32ec607bb1bb44ecf8224624f7` — 120:00 FULL TIME (AET) **2–1** in 120px bold gold digits, scorers 58' ASHBY (HIG) · 71' ORRIN (DUN) · 112' FELL (HIG), crowd 100.
- Eye-check: 3 rounds + contact-sheet (768px) + 320×180 thumbnail — pass. Contact sheet `/tmp/v6-sheet.jpg`.

## Concept (one match, shot story)

23:41 0–0 → 58:12 1–0 → 79:03 1–1 → 120:00 (AET) 2–1. 3D 11v11 full-rules football in an alpine bowl: offside line + VAR log + cards + set pieces + extra time + penalties + 3 named subs + halftime formation fork. Controls: WASD move, Space pass (hold to charge), X shoot (hold to charge), Shift sprint, Q switch, T press, U sub, P proof, 1/2/3 formation, mouse aim.

## Bugs found + fixed in-session

- **Pitch.crowdDots initialised after buildStands() used it** (`Cannot read properties of undefined (reading 'push')`): moved `this.crowdDots = []` to the top of the constructor.
- **WebGL needs `--enable-unsafe-swiftshader`** in the headless shell (software WebGL fallback deprecated); the bare `--screenshot` flag also captures before first frames — use the Playwright CDP driver (`/tmp/v6test/driver.js`, `playtest.js`).
- **Scoreboard showed future subs at 23:41** ("SUBS 2/3 — FELL 71'"): staged subs/formation are now per-shot (shots 1–2: 0/3, 4-3-3; shots 3–4: 2/3, 4-4-2).
- **Proof screen listed the 112' winner at 79:03** + pinch claimed "10 MEN vs 11" with R 0–0: scorers now filtered by clock minute, stamina totals computed live, pinch recomputed from the remaining time (10:57 left).
- **HUD ghosted through the proof/full-time overlays** (scoreboard + banner text behind the panel): `setChromeVisible(false)` hides all HUD chrome while an overlay is open.
- **Free-kick setup overwrote the OFFSIDE banner** (setBanner ran before freeKick): banner is now set AFTER the setup in both `offside.flagOffside` and the VAR disallowed-goal path.
- **Ball.kick nulled lastKicker and derived pendingShot from target height**: kick now takes an explicit `isShot` flag; close shots (targetH 0.4) resolve at the goal line too.
- **Clock dt guard (v5 bug) kept**: frame() accepts only sane forward dt; staged shots freeze the clock (dt = 0) for byte-identical captures.
- **Push has no git credential on this VM**: pushed via `push-existing.py` (Git Data API, connector surrogate) — dry-run first (ALL SHAs reproduce), live push verified per-SHA; main + master → 22dcd212. Plain `git push` fails (no username/device).
- **No local master branch existed** (only main cloned): created `master` from `main` before pushing, so both refs point at the same head.

## Bundle — COMPLETE (coordinator, 8 Dec ~14:28 WIB)

- `dev/transcripts-soccer.tar.gz`, **461,127 B**, sha256 `c0e47a59ccd31b10ed6bc1353a7750085aa22969ea7ee222bdf8405f7440dbde`.
- Usage file: `dev/muse-usage.jsonl` — 1 row (builder session e0662df8, ipnext/avocado-5.17-v2, input 12,181,257, output 73,552) — same 1-row pattern as v3/v4/v5, which passed.
- Prompt file: `dev/prompt-file.txt` (46,291 B, copy of the v6 brief) — passed with `--prompt-file` + `--prompt-origin scheduled` (v5 pattern; kit 157 accepts it).
- Bundle auto-discovered 3 sessions (builder e0662df8, 95 turns, 355 lines + coordinator 09267bbe + parent a3c004d0); usage rows cover only the builder — warning only, same pattern as v4/v5. Repo was dirty at bundle time (dev/muse-usage.jsonl + dev/prompt-file.txt uncommitted) — recorded as repo.dirty, harmless; the submit commit is unaffected.
- **Kit check with transcripts (fresh kit 157, commit 22dcd212): 16 passed, 0 failed, 7 skipped, 3 checked at submission.** `thinking_reproduces` **99.2%** (1637/1650 authored, 0 pasted, 0 copied, entrypoint main.ts 17 authored lines); `thinking_revised` passes (game/src/shots.js from 7 messages); `thinking_turns` 94; `thinking_fresh` is a SKIP/note only (0% — the coordinator ran init before spawning the builder, so the builder session never shows the anchor line; the entry is NOT rejected and its reward, if it places, is paid as any other — same note as v4/v5).
- Submit `--commit 22dcd2121539e4a0ad5298bc38c9eb3a4f6f1468` (game commit; head is the docs-only handoff commit on top). Anchor wallet `BJ7NWfrJ19RVtsJ89GScVVX4vGr9EvJb2QwFUSPDwTit` must be an entry wallet at submit time. Do NOT submit from the PC.

## BUNDLE PENDING — resume steps for the coordinator (DONE, see above)

- Builder session/agent: `e0662df8-e0cb-4580-9a03-393c29dcdb92`, model **ipnext/avocado-5.17-v2** (verified live from `agent.agents`; the runtime label "Muse Spark 1.3" is wrong — DB record supersedes it).
- Usage rows write only when this turn ends. Do NOT fake a bundle.
- Steps:
  1. `muse.db` — `SELECT u.agent_id, u.message_id, u.created_at, u.input_tokens, u.output_tokens, a.model FROM agent.agent_message_token_usage u JOIN agent.agents a ON a.agent_id = u.agent_id WHERE u.agent_id IN ('e0662df8-e0cb-4580-9a03-393c29dcdb92') ORDER BY u.created_at DESC LIMIT 500` — write the rows to `dev/muse-usage.jsonl` (one JSON object per line).
  2. Bundle with fresh kit 157: `node ~/workspace/soccer-kit-fresh/kit-157-fresh/best-soccer-game-20261207-1600-kit/cli/makefun.mjs bundle --repo ~/workspace/soccer-entry-v6 --out ~/workspace/soccer-entry-v6/dev/transcripts-soccer.tar.gz --muse-usage ~/workspace/soccer-entry-v6/dev/muse-usage.jsonl --prompt-origin scheduled --prompt-via "soccer-rolling-loop (2h cron)" --model ipnext/avocado-5.17-v2 --provider meta --effort default --mcp none` (dry-run first if wanted: add `--dry-run`. No MCP server was used in this session, no system-prompt file exists separate from the session). **NOTE:** the v19 Token Radar bundle found `--prompt-origin other` now REQUIRES `--prompt-file` on newer kits — `--prompt-origin scheduled` should not need one, but if the bundle refuses, create `dev/prompt-file.txt` from the v6 brief text (`~/workspace/goals/make-fun-bounty-and-leaderboard-watch/hidden_files/soccer-brief-v6-challenger-20261208.md`) and add `--prompt-file ~/workspace/soccer-entry-v6/dev/prompt-file.txt`. Re-check kit level first; if the live level moved past 157, re-download fresh before bundling.
  3. Re-run the kit check with `--transcripts dev/transcripts-soccer.tar.gz` — expect `transcripts_present` to pass.
  4. Gate vs v4 (bar ≥0.65), then submit `--commit 22dcd2121539e4a0ad5298bc38c9eb3a4f6f1468` (from the coordinator's machine, NOT the PC). Anchor wallet `BJ7NWfrJ19RVtsJ89GScVVX4vGr9EvJb2QwFUSPDwTit` must be an entry wallet at submit time.
