# PLAN.md

Scratchpad for active and upcoming work, and the **projects list**. Completed
items collapse to one-liners once their durable signal lands in `MEMORY.md` or
`GLOSSARY.md`. This file is tracked in git on purpose: `HANDOFF.md` is
overwritten by every `/handoff`, and lists kept only in chat or in that file
have been lost before.

## Working state (2026-11-22)
- ModBods `main`: Cache Keeper 1.2.0, Brain Dump 0.3.0 and Help Desk 0.1.1 (PRs
  #5, #6, #8, #12, #14, #16, #17; docs PRs #7, #9, #11, #13, #15). Offline tests and
  `claude plugin validate --strict` pass for all three; CI was green on each PR.
  Live so far (owner, desktop app, 2026-11-22): Brain Dump `/triage`, `/triage ticket`
  and `/rewrite` (Haiku wrote a prompt) ran on 0.2.1. Brain Dump 0.3.0 was checked
  on 2026-11-23 (see Live checks): all steps ran as expected except two still
  unverified. Help Desk hooks fire in the desktop app (2026-11-22, see below). `/cache` showed the cache lifetime
  learned as 1h from warm replies (`www`).
- First live findings (2026-11-22, desktop app, cloud sessions):
  - A cloud session in the desktop app does attach a display surface (`/cache`
    printed `display surfaces: desktop`) and Brain Dump's band drew. The earlier
    "cloud sessions cannot draw" notes were wrong for that app.
  - In two sessions the band drew but `/triage`, `/answer` and `/rewrite` were "not
    a command here". Commands are registered per session, and 0.2.0 registered
    them only in `session.start`. 0.2.1 registers from `session.start`,
    `session.attach` and `prompt.submit` until all four are in, one at a time, and
    toasts the reason if one is refused. After 0.2.1 `/triage` and `/rewrite` ran,
    so it helped; whether late loading was the whole cause is not proven.
    `/cache` ran in the same sessions, so Cache Keeper's commands registered.
  - `/dump` had a different cause, shown by 0.2.1's toast: "could not register
    /dump (refused: it is the user's /anthropic-skills:dump)". The engine refuses a
    mod command whose name a user skill holds (a claude.ai skill named `dump`
    exists), so `/dump` ran the skill. 0.3.0 renames the command to `/braindump`
    (PR #17, merged); the live check is pending.
  - Help Desk 0.1.1 installed (its plugin page shows 0.1.1, "Added") but no row
    was seen in a new chat, and it is not listed in `/config`. The page has no
    enabled/disabled indicator, and whether `/config` lists any plugin's settings
    was not checked (Cache Keeper's and Brain Dump's were not looked for). An
    offline run of its own functions on the events a TaskCreate, TaskUpdate and
    subagent spawn raise produced rows, so the problem is not in that logic; it is
    in loading, hook wiring or drawing. 0.1.1 adds a debug row to find out which.
  - The build container held two Cache Keepers at once (an inline dev copy,
    1.1.0, and the marketplace copy, 1.2.0). The cold status line said "then
    /clear", wording only 1.1.0 has, and read "resumed, Σ 0" while `/cache`
    said warm with 7 turns. Likely two copies with separate state; not proven.
- ETL `main`: the Fantrax official-API client, loader and RLS draft merged
  (PRs #15, #16, #17; reviewed 2026-11-21, see project 6). Tests: 71 passed
  before the privacy PR, 73 after it.
- Name privacy (project 10): the going-forward fixes are merged (ModBods #10,
  ETL #18, both checked on GitHub 2026-11-21). `main` in both repos has no
  tracked account name or user path, and the ETL guard test keeps it that way.
  ETL `main` passes 73 tests. Old commits are unchanged.

## ➡ NEXT (in order)
1. Owner: set `FANTRAX_SOURCES_DIR` and `FANTRAX_BATCHES_DIR` on the Windows
   machine to the old folders. The old defaults are gone from `main`, so local
   runs need them (Actions already sets both).
2. Owner: the remaining live checks (below): the Cache Keeper
   cold-send guard and one-copy check and the Help Desk details; follow the Objectives checklist under Projects.
3. Done 2026-11-22: `FANTRAX_USER_AGENT` added, dry run passed, HoD loaded live
   (owner-approved). The user agent identifies the program only: no name, email
   or other personal contact (project 10). Remaining ETL steps are item 4 of the
   Objectives checklist (Projects, below).
4. Owner: branch protection. Done and checked over the API 2026-11-28, no linear
   history by the owner's choice. ModBods `protect-main` (`tests` and `validate`,
   approvals 0, no bypass) and ETL `main_protection_rule` (`pytest`, pinned to
   GitHub Actions, approvals 0, no bypass), plus a `protect-tags` ruleset on both
   (`*`: no deletes, no force pushes, no updates). Tag protection was read from the
   rule configuration only, not tried on a real tag. Still open: auto-delete of
   merged branches on the ETL repo (off; `fix/test-leagues-utf8` still exists),
   deleting `master` and the merged branches in the web UI, and pinning ModBods
   `validate` to GitHub Actions (it has no `integration_id`; `tests` does).
5. Then Help Desk follow-ups (project 3), once its live check says what is wrong
   or missing: flashing, the side pane, per-card dollars.

## Live checks (owner; Claude cannot run these)
- Planner and manager plugins (#51, 2026-12-08): loaded from the submodule in
  the terminal (`/skills` lists `session-rules`); not in the desktop app.
  `/owner` opens its pane in the terminal in the ETL clone (owner, 2026-12-08).
  The owner closed #51 after PR #54 (2026-12-09). Whether the ETL session
  started 2026-12-09 ran as planner or manager was not checked.
- Cache Keeper `/handoff`: run it here and confirm the `## Projects` section of
  `PLAN.md` lands at the bottom of `HANDOFF.md`.
- Brain Dump 0.3.0 (checked 2026-11-23, desktop app, two new chats; owner
  screenshots, plus the second chat's file pasted by the owner). Worked: `/braindump test entry` (no "could not
  register" toast, band count right); `/rewrite` (Haiku, for Opus 5.5, with open
  questions); `/answer` refused before a `/rewrite` and showed its usage with no
  text; `/answer <text>` accepted and `/rewrite redo` then used the answers;
  `/rewrite fable-4` refused by name; `/triage ticket` marked the entry, and the
  band row went away at zero ("All sorted"). File check (second chat): after
  `/triage ticket` the entry ends `-> ticket` and its rewrite block is still under
  it, followed by the open questions and a "Your answers:" section holding the
  three answers. Not confirmed: the raw `  > ` prefixes (the paste looked like
  rendered markdown; the source writes them, `dump.ts:115`). `/braindump` with no
  text checked later the same day (owner screenshots): in the test chat it printed
  "0 unsorted of 1 total. Last 1:" with the entry and its `[ticket]` mark, so the
  count and list work; only one entry existed, so the cap at five is untested. In a
  new chat it said "Brain dump is empty", most likely the file-location question
  (the file lives under the folder the chat opened in; which folder each chat used
  was not checked). The first chat's "3 unsorted" has a likely cause in the
  source (not run): the band count is read from the file once per chat
  (`register.tsx:38`) and changed afterwards only by that chat's own commands,
  while `/braindump` with no text re-reads the file. So another chat in the same
  folder, or a hand edit, would leave the band stale. Not verified for that chat;
  its file was not seen. Fix not started.
  Observed, not bugs by themselves: after answers, a capture-the-ideas entry was
  restated as a planning task (question 1 asked for a file name and the answer was
  a name, which may have read as the app's name); one instruction-phrased entry
  (2026-11-23) kept its capture meaning, against the 2026-11-22 case where Haiku
  read one as the task, so that note stays open; in the first chat the band said
  "3 unsorted" when only two entries were visible in the screenshots (see above).
- Cache lifetime: send a message, wait more than 5.5 minutes, send another, run
  `/cache`, read the learned evidence. Done 2026-11-23 (owner, desktop app, a chat
  kept open): about 6 minutes after a reply the status read "warm 53:59 · 100% hit ·
  1h✓"; after the next reply, sent after that pause, `/cache` read "warm 58:08 · 99%
  hit · 1h✓ learned (evidence ww)", 8 turns seen. `ww` is two replies, each at
  least 330s after the one before and each reading at least 80% from the cache
  (`lifetime.ts:6-24`), so the cache survived pauses over 5.5 minutes: 1h confirmed.
  Not seen: the raw token counts (this is the mod's own reading), and which pauses
  made up the `ww`.
- Cache Keeper says "resumed" after leaving a chat (owner screenshots, 2026-11-23).
  The braindump chat was warm when the owner left it; returning after about 11
  minutes away (owner's estimate) it read "resumed · cache probably cold, next msg re-caches ~83k" with Σ 0 and "0 turns
  seen"; a second chat showed the same at about 5.5 minutes. Cause in the source,
  not run: `register.tsx:75` shows "resumed" whenever Cache Keeper has seen no reply
  (`S.lastAt === 0`), the context is above zero and the session is over 60s old. It
  never looks at the time away, and its own comment says a resume within the
  lifetime can still be warm. Not verified: why the state is empty after a chat
  switch (guess: the app reloads the session), and whether that chat's cache was
  really cold (no message was sent there; with a 1h lifetime it should still have
  been warm after 11 minutes). Fix not started.
- Cache Keeper cold-send guard (reviewed 2026-11-22): after a pause longer than
  the learned lifetime, with context at or above `coldGuardMinPercent`, send a
  multi-line prompt. It should be held once with a note. Record whether the text
  stays in the prompt box, comes back with Up-arrow, or is lost (the engine docs
  do not say). Known gaps: a resumed chat never triggers the guard, and no
  offline test covers it.
- Before reading any Cache Keeper result, list the plugins and make sure only one
  Cache Keeper is loaded (see the two-copies finding above).
- Help Desk 0.1.1 (partly done 2026-11-22, desktop app: debug row drew; after a
  three-task list and an Explore subagent the owner reported counters rising and a
  "done" line, so the app calls the hooks). Still to check: whether the subagent
  line shows a token count; whether "running" shows before "done" (a subagent
  shorter than the 1.5s poll may never show); and a `TaskUpdate` for a task made
  before the mod loaded (known gap: ignored). If the row ever stops drawing,
  `/cache` prints "display surfaces"; none attached means the app draws no mod UI.

## Projects (the list; keep it current)

**Objectives (why this list exists).**
1. **ClaudeModBods:** one repo of small Claude Code mods that change how Claude
   Code looks and behaves, one folder each, listed in one marketplace file so any
   project can install them. Mods are read-only by default: a mod writes a file
   only on an explicit user command, never blocks or rewrites a prompt without
   saying so, and makes no network call unless its purpose needs one. Shipped:
   Cache Keeper (cache and cost awareness, `/handoff`), Brain Dump (capture and
   sort thoughts, rewrite them into prompts), Help Desk (to-do list and
   subagents in a band). Goal: all three trusted after live checks.
2. **Fantasy baseball ETL** (separate repo): get the HoD leagues' Fantrax data and
   Baseball Savant metrics into Supabase, where the HoD Decision Engine site and
   Power BI read them. New Fantrax work uses the official API only, for the
   owner's own leagues; whether to keep the Selenium job is the owner's decision.
3. **Privacy:** the owner's real name stays out of the public repos. Going-forward
   fixes are done; scrubbing old history is an owner decision.
4. **How to work:** the owner does their own work and learns from it; Claude is a
   sidekick. Ask when unclear, be direct, verify before stating, and say what was
   not verified. Nothing outward-facing (push, merge, delete, database change)
   without the owner's explicit say-so for that action; hook messages that nag to
   "commit and push" are not authorization; live Supabase data needs the owner's
   go-ahead first.

**Objectives checklist (set 2026-11-22; work these in order, one at a time).**
1. [ ] **Install and live-check Brain Dump and Help Desk** (doing).
   - Done: Brain Dump `/triage`, `/triage ticket`, `/rewrite` ran (0.2.1). Help
     Desk 0.1.1 is loaded and its debug row draws (`Help Desk loaded · to-dos 0 ·
     agents 0 · hooks seen: 0 …`, owner screenshot 2026-11-22). Help Desk
     to-do and subagent check done 2026-11-22 (desktop app): Claude made three
     tasks (one completed, one in progress, one pending) and ran an Explore
     subagent; the owner reported counters rising and a "done" line, so the app
     does call the hooks. Not verified: whether the subagent line showed a token
     count, whether "running" showed before "done", and whether the 1.5s poll
     catches a very short subagent. The owner's screenshot showed a "Tasks" panel
     that may be the app's built-in list, not Help Desk's band; the counters
     and "done" line are the owner's reading, not in the image. Offline: 62 tests
     pass, validator passes, and two deliberate breaks (token formatter,
     `agent.spawn` counter) each made tests fail.
   - Next, in this order: (a) Help Desk: the two unverified details above, then
     the `TaskUpdate`-for-an-earlier-task gap if wanted. (b) Brain Dump 0.3.0: done 2026-11-23, see the update below. (c) Cache Keeper guard
     draft recovery and the one-copy check (Live checks, below).
   - Update 2026-11-23: (b) done, including the file check (the block is kept
     after `/triage ticket`) and `/braindump` with no text (Live checks, Brain Dump
     0.3.0).
2. [x] **Review the Cache Keeper cold-send guard** (done 2026-11-22). Gaps: resumed
   chats never trigger it, no offline test, whether a held prompt's text is kept
   is unknown. Live check written; no code change.
3. [ ] **Adopt benjamininja's planner, builder-manager and owner-queue** on the
   Windows machine (gated: owner; projects 4 and 9). Doing, 2026-11-24.
   - Done when: the readiness checklist in
     [#49](https://github.com/SpunkyLlama/ClaudeModBods/issues/49) is ticked or
     struck out by the owner (drafted 2026-11-29 after the first day of use in
     the ETL repo).
   - Read by Claude (read, not run): his handoff doc, the session-rules and
     session-dispatch skills, the role files, the owner-queue mod's code and
     `dispatch.ps1` / `relink_live.ps1`, at `aefbc68`. Not read: the owner-queue
     README beyond its start, the plugins' tests, `project-memory-template`.
   - Owner's choices: full setup, ETL repo first; the manager merges a dispatched
     ticket's PR once the owner has invoked the dispatch skill (his "two-key
     merge"); install only the two plugin folders (`owner-queue`,
     `session-dispatch-managers-build-review`) from a clone pinned at `aefbc68`,
     and do not run `relink_live.ps1`. The owner trusts the author; the pin
     is about mistakes and blast radius, not intent.
   - Moving into this repo (2026-12-07, owner's decision,
     [#51](https://github.com/SpunkyLlama/ClaudeModBods/issues/51)): the upstream
     is a git submodule at `vendor/skills-plugins-hooks-agents`, pinned at
     `aefbc68`. Both plugins load from there, inside the mods checkout:
     `vendor/skills-plugins-hooks-agents/plugins/owner-queue` and
     `.../plugins/session-dispatch-managers-build-review`. Owner steps 5 to 9 of
     #51 done 2026-12-08: `CLAUDE_CODE_PLUGIN_DIRS` names both submodule
     folders; `dispatch-projects.json` needed no change (it lists only
     `C:/work/fantasy-baseball-etl`); the old clone is renamed
     `C:\claude-live\skills-plugins-hooks-agents.old`, not deleted.
     **Terminal yes, desktop app no** (2026-12-08): `claude plugin list` (CLI
     2.1.339) shows both plugins loaded from the submodule path, and `/skills`
     in the terminal lists `session-rules` (owner). The desktop app does not list
     it after a full quit and reopen (owner), with the same settings file.
     Why is unknown: not looked up in the docs; the author has not answered
     whether his setup runs from the desktop app. **Owner's decision
     (2026-12-08): run planner and manager sessions from the terminal**
     (`claude` in the ETL clone). Builders already run there (`dispatch.json`
     calls bare `claude`). `/owner` opens its pane in the terminal in the ETL
     clone (owner, 2026-12-08). #51 stays open until a real planner or manager
     session has run. To move the pin: `git -C
     vendor/skills-plugins-hooks-agents checkout <sha>`, then commit the changed
     gitlink on a branch with a PR (read what changed upstream first).
   - Drafts merged (ModBods PRs #34, #35): `docs/task3-etl-drafts/`. Not applied
     anywhere. The `CLAUDE.md` wording for a delegated merge is a proposal only.
     Open: the path rule (the manager must not merge a builder PR touching the
     workflows, `sql/`, the loaders or the scraper) is a written rule, not a
     technical fence.
   - Done 2026-11-24 (owner): the clone of his repo is at `aefbc68` in
     `C:\claude-live\skills-plugins-hooks-agents` (owner's screenshot). The first
     attempt, in Git Bash, dropped the backslashes and cloned into the wrong
     folder; it was found and moved. Lesson: use forward slashes or quotes in Git
     Bash, and run Windows commands in PowerShell.
   - Done 2026-11-24 (owner): the ModBods ruleset `protect-main` is active and now
     requires `validate` and `tests` (it first listed `pytest` and `modbods`, which
     never run there, so no PR could merge; read back by Claude). ETL PR 21 (the
     `.gitignore` lines) is merged.
   - Not done yet: the ETL ruleset (zero rulesets on 2026-11-24); the plugin
     folders named in `CLAUDE_CODE_PLUGIN_DIRS`; the drafts copied into the ETL
     checkout; `dispatch-projects.json`; a second ETL clone outside OneDrive
     (owner suggested a folder under Documents; Claude advised a path that
     OneDrive cannot redirect, such as `C:\work\fantasy-baseball-etl`, because
     `ls -ld` could not show whether Documents is synced).
   - Risk to check: the ETL checkout is inside OneDrive (path private), and each
     builder makes a worktree and a `.venv` under `.claude/worktrees/` there. Not
     tested; a second clone outside OneDrive for dispatch is the safer shape.
   - Claude Code on that machine (owner, 2026-11-24): the owner uses the desktop
     app, and runs their own Python scripts from a Windows prompt; no agent
     sessions or builders have been used. `claude` was not found in Git Bash. The
     native installer was then run in PowerShell (version 2.1.331, installed under
     the user profile's `.local\bin`), but that folder is not on PATH, so plain
     `claude` is still not found. Run by its full path in PowerShell it works
     (owner's screenshot): `--version` prints 2.1.331 and `agents --json` prints
     `[]`, valid and empty, so no background sessions are listed; whether sessions
     the desktop app starts would appear there is unknown. Not yet done: add the
     folder to the user PATH and open a new terminal (`dispatch.json` calls bare
     `claude`, and a full path would put the user name in a committed file). The
     manager's `claude agents --json` and `claude stop` need the CLI. Still open: whether his setup runs from the desktop app (the
     owner is asking its author). The plugin folders in `CLAUDE_CODE_PLUGIN_DIRS`
     live in `~/.claude/settings.json`, which every session on the machine reads,
     the desktop app's included, so hold that step until the CLI works.
4. [ ] **Hoops and API ETL** (ETL repo; gated, owner go-ahead for each database
   write). State: HoD loaded live and reconciled (28 of 28 roster groups match);
   read-path SQL (`sql/fantrax_api_read_views.sql`, ETL PR #20) merged but NOT
   applied. Order: players load (dry run first), apply the SQL, anon test, then
   hoops only after the owner confirms membership and checks its roster JSON for
   salary and contract values; then the HoD Engine league switcher (other repo).

Status words: **doing**, **next**, **gated** (needs a decision or something
else first), **parked**, **done**.

1. **ModBods housekeeping** (done, PR #3 merged 2026-11-15). `CLAUDE.md`,
   memory tier (standard, from `benjamininja/project-memory-template`), CI,
   README fixes. Owner steps still open: branch protection requiring `tests`,
   auto-delete of merged branches, and deleting `chore/housekeeping` and the
   four merged `mod/cache-keeper/*` branches in the web UI. (The full list of
   merged branches is under Known mess in `CLAUDE.md`.)
2. **Brain Dump mod** (done, 0.3.1, PRs #6, #8, #14, #17, #31 merged; 0.3.0 live-checked 2026-11-23. **Pending live check of 0.3.1** (the band count is re-read on every prompt, not once per chat): open two chats in one folder, run `/braindump test` in one, send any message in the other, and its band count should rise.)
   `/braindump <text>` (renamed from `/dump` in 0.3.0, because a user skill named
   `dump` blocks the name) appends a timestamped line to
   `.claude/memory/BRAIN-DUMP.md`. `/braindump` alone shows the count and last five. `/triage` marks the oldest
   unsorted entry ticket, note or discard and never deletes. A band shows the
   unsorted count. Differences from the first idea: `ticket` and `note` only
   mark the entry and tell the owner to ask Claude, which confirms before filing
   an issue or editing `MEMORY.md`, so the mod makes no network calls. Open:
   where the file lives outside a repo (today: under the folder the chat opened
   in). Follow-ups if wanted: act on a verdict itself, or a `/triage` list view.
   0.2.0 added `/rewrite [fable|opus|sonnet|haiku]` (Haiku writes a prompt for
   the target model via `$.model.complete`, saved under the entry as `  > `
   lines with an open-questions list; `all` caps at 5, `redo` replaces) and
   `/answer` (your answers to those questions, fed back on `/rewrite redo`).
   Guide notes in `hooks/guides.ts` were distilled by hand on 2026-11-16 from
   Anthropic's prompting pages for Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5
   only; refresh them as models change. Not covered: Opus 5 and 4.8, Sonnet 5,
   Fable 5 and 5.1 (refused by name).
3. **Help Desk mod** (done, 0.2.0, PRs #12, #16, #32, #33 merged; live check partly done: hooks fire, band details unverified. **Pending live checks:** (a) 0.1.2: make a to-do list, leave the chat for a minute, come back, and the list should still show; (b) 0.2.0: with a list and a subagent running, `/helpdesk` should draw the pane, or reply "not drawn" with a reason (the pane has never been seen drawing); (c) still unverified from 0.1.1: the subagent token count and a "running" row before "done").
   0.1.1 added an optional debug row (setting `debug`, off by default) that always
   draws and counts task tool calls, subagent spawns and subagent steps seen, to tell
   "not loaded" from "hooks never fire" from "events dropped". Known gap: a
   `TaskUpdate` for a task created before the mod loaded is ignored.
   Built 2026-11-22 from the findings below with option 1 for dollars (tokens
   processed per subagent, no per-card dollars; Cache Keeper still shows the
   session total). A read-only band above the prompt: the to-do list (both tool
   families, main chat only) and the running subagents with tokens. Start from
   `agent.spawn`, tokens from `turn.step` (it reads subagent turns), the end by
   polling `$.agent.list()` every 1.5s with a 15s grace for an agent never
   listed. Observer hooks fail open. 43 offline tests. Not in 0.1.0: flashing
   in-progress items and the side pane of cards. Unverified: the band has never
   seen drawing (the desktop app does attach a surface, so this can now be
   checked there); `TaskCreate`'s result carrying
   `task.id` as the types say; how fast the poll catches a short-lived subagent.
   Modeled on the "Helper Desk" in Stephen Smith's article (October 2026):
   Claude's to-do list above the prompt with in-progress items flashing, plus a
   side pane with a live card per subagent showing what it is doing, its tokens
   and its cost. Build our own; do not copy the Ben AI pack. Read-only: it
   displays, it never blocks or rewrites.
   Findings 2026-11-21, from the engine's type file for build 2.1.325 and
   Cache Keeper's source (no code written, nothing run):
   - To-do list: `tool.call` for `TodoWrite` (todos with pending, in_progress or
     completed, plus `activeForm`) and for `TaskCreate` / `TaskUpdate` (the
     newer incremental tools; status also `deleted`, with blocking links). This
     build has both, and which one a chat uses depends on the app, so the mod
     must handle both. `tool.call` carries `agentId`, so a subagent's list is
     told apart from the main one. Not read: the result shapes of `Task*`.
   - Subagent start: `agent.spawn` (description, subagentType, model,
     background, parentAgentId); `next(e)` unchanged resolves to `{ model,
     agentId }`.
   - Subagent tokens: `turn.step` carries `agentId` on a subagent's loop, and
     awaiting `next(e)` gives `usage` (four token counts and the model id) per
     request. Cache Keeper already filters these out with `e.agentId`.
   - Subagent finish: no plugin event found. `$.agent.list()` gives each agent's
     `status` (running, idle, completed, failed, killed) and drops entries
     seconds after they end, so the mod must poll (`$.clock.every`).
     `turn.complete` carries `agentId` but CLAUDE.md says it never fires in
     cloud sessions (not tested here). Classic SubagentStop is a settings hook;
     whether a plugin can subscribe to it is unchecked.
   - Blind spot: subagents a mod starts itself with `$.agent.spawn` step past
     plugin hooks. Subagents the model starts with the Agent tool are visible.
   - The old gating question about sharing "Cache Keeper's price table" rested
     on a wrong premise: Cache Keeper has no price table. It reads the session
     total from `$.session.usage().cost.usd`. The engine gives no per-subagent
     cost, so either show tokens per card plus the engine's session dollars
     (recommended for 0.1.0: no table to maintain, nothing that can be wrong
     about prices), or keep a small price table inside Help Desk alone to
     estimate dollars per card. No cross-mod sharing is needed either way.
   - Testing limit: in the session that wrote this, `/cache` reported "display
     surfaces: none attached", so a band or pane could not draw there. Corrected
     2026-11-22: a cloud session in the desktop app does attach one (`desktop`).
     Logic can be tested offline; the display needs an app that attaches a
     surface, so it adds to the owner's live checks.
   - Smallest first version: a read-only band above the prompt with the to-do
     list (in-progress item highlighted) and the count of running subagents
     with their tokens. The side pane of cards comes later.
   Since 0.1.0: the list and cards survive a chat switch, and a `TaskUpdate` for
   an unseen task shows as a placeholder (0.1.2, PR #32); the `/helpdesk` pane with
   the full list and a card per subagent (0.2.0, PR #33; cards cannot show what a
   subagent is doing now, since the engine's agent list has no such field). Open:
   the live checks above, flashing, and whether per-card dollars are worth a price
   table kept inside Help Desk alone.
4. **Project Planner and Manager** (gated, owner decision). Adopt
   benjamininja's planner / builder-manager / owner-queue setup on the owner's
   Windows machine (his handoff doc: `docs/handoff/baseball-session-dispatch.md`).
   Do not rebuild it. Later, optionally, a thin read-only mod showing open items
   from `MEMORY.md`, GitHub issue and PR state, and the queue file.
   **Readiness bar:** [#49](https://github.com/SpunkyLlama/ClaudeModBods/issues/49),
   the checklist this item closes against (2026-11-29). Not done yet: usable in
   the ETL repo under the owner's watch.
   Status 2026-12-09 (read by Claude, nothing changed; comment on #49): no box
   ticked. ETL work has been idle since 2026-11-29.
   - `claude agents --json`: three idle ETL sessions. Two processes share one
     session id (`f653e3ef`, started 2026-11-29 and 2026-12-07); the 11-29 one
     loaded the plugins from the old clone, now renamed. Owner to stop it.
   - ETL #33 (ruleset skill): its worktree `ticket-33-etl-ruleset` is clean at
     `b181ec4` with no commits and no session; `.claude/skills/` does not exist.
     ETL `PLANNER.md` says "in build". Owner decides: restart or remove.
   - Queue: the "paste the `v_player_projections` SQL" Action (2026-11-29) is
     in the ETL main checkout's working copy only, never committed (the #49
     "land on `main`" item, failing). That checkout is 2 commits behind
     `origin/main`; neither touches `NEEDS-OWNER.md`.
   - Full two-key loop: ETL #44 open, not dispatched. ModBods #47, #48 open.
   - The #49 desktop-app item: overtaken by the terminal decision; strike-through
     wording drafted on #49 for the owner.
   Next, in order: stop the 11-29 session; `git pull` in the ETL checkout and
   have the manager commit the queue entry by PR; decide #33; run ETL #44
   through the full two-key loop from the terminal.
   First full two-key loop, ETL #44, finished 2026-12-19: ETL PR #57 (one new
   test file) was dispatched, built, reviewed, re-proved and squash-merged by
   the manager as `e514fb9`; #44 is closed. The review, re-proof and merge
   notes are comments on that PR. What the loop taught:
   - The brief asked for each test to be seen failing on broken code, but the
     builder's settings refuse edits to `csv_to_batches.py`. The owner ran the
     breaks by hand: 34 one-line breaks, each noticed, all 50 tests seen
     failing, worktree clean after. A brief asked for what the fence forbids.
   - The builder's settings also refuse `gh pr edit` and `gh pr ready`, so the
     owner ran both from the queue.
   - The re-check reviewer ran `gh issue view`, which its packet does not
     allow (read-only, recorded on #44 and PR #57).
   - Code review: no blocking finding. Of three advisories the builder fixed
     one, disputed one (accepted) and left the PR body one to the owner.
   - The builder messaged its manager directly, after the owner told it to
     and named the manager session.
   ETL `MANAGER.md` also records the builder's refused `gh pr edit` and
   `gh pr ready` under its lessons.
   **Checklist state (checked 2026-12-20):** the #49 ticks for the full loop,
   the builder's report and queue entries on `main` are drafted for the owner;
   the desktop-app line is to be struck. Still open: the ruleset commit (the
   #33 draft passed re-proof 2026-12-19; the owner commits it from the queue),
   the early-merge guard, a dispatch on a pane answer, #47, #48, the brief
   check, the `owner-queue` type errors and the second repo (one planner and
   queue decided, ETL #58; `hod-decision-engine` not set up).
   Source (2026-12-07, #51): the plugins load from the submodule
   `vendor/skills-plugins-hooks-agents` in this repo, pinned at `aefbc68`, in
   place of the separate clone once the owner repoints `CLAUDE_CODE_PLUGIN_DIRS`
   (objective 3 has the owner's steps and how to move the pin).
   Progress 2026-11-28 (ETL repo first). Drafts are in `docs/task3-etl-drafts/`
   (`README.md` there lists every file and where it goes). Read at the pinned commit
   `aefbc68`, not run: the plugin works, but a real `-Apply` start has not been
   proven by his own tests. Decisions: only the `owner-queue` and
   `session-dispatch-managers-build-review` plugins, loaded through
   `CLAUDE_CODE_PLUGIN_DIRS` (his `relink_live.ps1` skipped); builders run
   `.venv/Scripts/python.exe -m pytest -q` in a per-worktree `.venv`, from a second
   ETL clone outside OneDrive; the manager merges a dispatched ticket's PR once the
   owner invokes dispatch, except PRs touching `.github/workflows/`, `sql/`, loaders
   or the scraper; no code review until the ETL has its own ruleset skill (so Green
   has no review item; revisit after a few builder PRs).
   Owner-side state: the second clone and a Python 3.11 environment are in place
   locally. The `.claude` files merged to ETL `main` on 2026-11-28 as PR #25
   (`8d39b76`, 11 files under `.claude/` only, `pytest` green; the owner merged it
   because it touches `.claude/**`). The first push attempts had failed because
   nothing was committed yet (the files were untracked); a search of the pushed
   files found no `C:\Users` or `OneDrive` path and no personal name or email, and
   `gh secret *` is in the deny list in both settings files. The merged remote
   branch `chore/dispatch-setup` still exists (ETL auto-delete is off): the owner
   deletes it in the web UI.
   Install state on the owner's Windows machine (2026-11-29, owner's screenshots):
   - The `CLAUDE_CODE_PLUGIN_DIRS` entry in `~/.claude/settings.json` already named
     both plugin folders in a live clone (semicolon-separated), and the clone is at
     the pinned `aefbc68` with both `plugin.json` files present.
   - Neither the `claude` CLI nor Node was on PATH in any terminal, so
     `claude plugin validate` could not run, and `dispatch.json`'s bare `claude`
     would have failed at the first dispatch. Fixed: the CLI was installed with the
     official PowerShell installer (2.1.332) and its folder added to the user PATH;
     Node v26.13.1 was installed from nodejs.org. Both print their version in a
     fresh Command Prompt. Not rechecked in the Anaconda prompt after the install.
   - `claude plugin validate` on both folders: "passed with warnings". The warnings
     were no author, no LICENSE or icon (directory-submission checks), and about
     250 TypeScript type errors in `owner-queue`'s test and source files, which look
     like its types being older than the 2.1.332 engine types. Whether the plugin
     runs correctly was not tested. `/plugin` may not list folder-loaded plugins
     (unverified).
   - Re-run 2026-12-20 with `--strict` (CLI 2.1.353, submodule still at
     `aefbc68`, run by Claude): **both plugins fail**, while Cache Keeper, Brain
     Dump and Help Desk pass. `--strict` makes warnings errors.
     `session-dispatch-managers-build-review` fails only on the missing `author`
     in `plugin.json`. `owner-queue` fails on `author` and 251 TypeScript errors,
     the same count as 2026-11-29: 189 in its `*.test.ts` files, 62 in shipped
     code (`register.tsx` 14, `parse.ts` 20, `queue-edit.ts` 24, `queue-cli.ts`
     4). Most are "possibly undefined" (TS2532, TS2345, TS18048). Others are engine
     type drift: `CommandRunInput` now needs `origin` and `presentation`, and
     `ProcessRunResult` needs `isStdoutTruncated` and `isStderrTruncated`.
     `queue-cli.ts` has no Node types (`process`, `node:fs`). Help Desk uses the
     same `tsconfig.json` (both extend the engine's) and passes, so the strictness
     is not ours. Directory-only, not part of the verdict: no LICENSE (both), no
     icon (all five). Not shown: that any of this breaks owner-queue at run time
     (the pane opens, 2026-12-08). The fix belongs upstream; this repo does not
     edit the submodule. The submodule's `git status` was clean after the run.
   Checked 2026-12-08 (#51): `/skills` lists
   `session-dispatch-managers-build-review:session-rules` in the terminal but not
   in the desktop app; planner and manager sessions run from the terminal.
   `/owner` opens its pane in the terminal in the ETL clone (owner, 2026-12-08).
   The pane shows only `NEEDS-OWNER.md` queues: the session's own project's,
   plus any listed in the plugin's `queues` setting (README at `aefbc68`; a
   second project not tried). Not yet verified: his
   answers on dispatch from the desktop app and on a manager with no ruleset
   (his docs are silent); whether the owner's login stays in the draft
   `PROJECT-RULES.md`; the first real dispatch (a tiny tests-only ticket, dry run
   read line by line first). `hod-decision-engine` rules not checked (not readable
   from the cloud session without attaching it).
   First dispatch ticket (low tier, tests only): ETL issue
   [#24](https://github.com/SpunkyLlama/fantasy-baseball-etl/issues/24), "Tests:
   cover the date helpers in `load_supabase_actions.py`" (posted 2026-11-28).
   Adds `tests/test_date_helpers.py` only; expected values are hand-worked
   literals, with no break-on-purpose step (owner's call). Not dispatched. Its
   layout is plain markdown, not checked against the `owner-queue` format.
   Later, ETL: Dependabot alerts, and the loaders' `read_text()` calls with no
   encoding (`fantrax_api.py:157`, `fantrax_api_load.py:147`; Windows-only risk, left
   alone as loader files). Done 2026-11-28 (owner): `etl.yml` run by hand with
   `dry_run=true` and `skip_scrape=true` after ETL PR 23 (run 46102447483, `main`
   at `d123c6e`). The job and every step passed (scrape and convert skipped), so
   read-only `contents: read` is verified. Nothing was truncated or inserted.
   Findings, not yet acted on (the loader is an "always parks" file, so any fix
   needs the owner's approval and merge):
   - The final "Row count verification" table reads live Supabase
     (`SELECT COUNT(*)`, `load_supabase_actions.py:589`), not the parsed batch
     files. It flagged four player tables: hitters 3119 vs `EXPECTED` 3302,
     pitchers 3566 vs 3692. The live counts equal the committed batch files
     (last changed 2026-11-09), so the hardcoded `EXPECTED` (lines 569-577) looks
     stale. Not proven: where 3302 and 3692 came from, or that no players were
     lost in an earlier load. Compare against the 2026-11-23 weekly run's log.
     Options: update the constants or use a tolerance.
   - The step still ended `success` with "ROW COUNT MISMATCHES" in the log:
     `main()` ends with `flush_log()` and no return, so the exit code is 0 either
     way. A real mismatch in the weekly job would not turn it red.
   - `skip_scrape=true` uses the batch files in the repo (2026-11-09), and the repo
     has no Standings batch files, so a real `skip_scrape` run would reload the
     player tables from that old data and leave the standings tables untouched.
     Do not read the mismatch flag as a pass or fail for dispatched tickets.
5. **Cache Keeper upkeep** (next, owner steps left). Now 1.2.3.
   - Live check that the cache lifetime is learned: done 2026-11-23, 1h (see Live
     checks above).
   - 1.2.1 (PR #30): each chat's last reply is saved per chat, so a chat you leave
     and return to shows a real countdown, not "resumed · cache probably cold".
     **Pending live check:** reply in a chat, switch away for a couple of minutes,
     come back, run `/cache`: it should show `warm` with your earlier turns and Σ,
     not `Σ 0` and "0 turns seen". Relies on `startedAt` staying stable across a
     resume and the plugin store persisting; neither is verified.
   - 1.2.2 (PR #60, merged 2026-12-22): the cold-send guard's "cache expired ... ago"
     showed minutes:seconds, so a chat idle for days read `6942:49` (about 4 days
     19 hours). It now reads in words, for example "4 days 19 hours". The warm
     countdown keeps mm:ss. 16 new offline tests (`tests/format.test.ts`), expected
     values worked out by hand. **Pending live check:** after the plugin updates to
     1.2.2 in the chat where it was seen, the guard message should show words. Not
     checked: how that chat loads Cache Keeper (marketplace or dev copy), so the
     update path is unknown.
   - 1.2.3 (PR #62, merged 2026-12-23): when `/handoff` writes nothing it says why
     and what to do, instead of always "Nothing to summarize yet?". The engine's
     type docs say `nothing-to-fork` means it holds no snapshot of the conversation:
     until a turn has run to its end, and again after `/clear` or some resumes. Seen
     live 2026-12-23 in a long chat; a reopened chat is the likely cause, not
     confirmed. 13 new offline checks. **Pending live check:** `/handoff` after a
     finished reply writes `HANDOFF.md`; if refused, the new wording shows.
   - Seen live 2026-12-22 (owner's screenshot, Claude app on iPhone, a chat idle for
     days): the guard fired twice, once at `6942:49` and once at `9589:52` (the
     second after "Where are we at?"), and the third send of the same text went
     through. So the guard does drop a message after a long idle and lets a resend
     pass. Open: why it fired twice on different days (when the `held` flag resets),
     which was not looked at; the guard is otherwise still not fully live-checked.
   - Paused by the owner (2026-11-24): the cold-send guard check and the one-copy
     check. A resumed chat now keeps its record, so the guard can fire on one; no
     offline test covers the guard.
   - `/handoff` pinning this `## Projects` section: not yet seen in a live chat
     (the first run is the next `/handoff`; check that the section lands at the
     bottom of `HANDOFF.md`).
   - Done, 1.2.0, PR #5: `/handoff` appends one section of a file verbatim
     (`pinnedFile` default `PLAN.md`, `pinnedHeading` default `## Projects`) so
     a list survives the under-400-word summary. Not yet seen in a live chat.
   - The in-chat status line is untested and off by default.
6. **Fantrax** (gated, owner decision). Fantrax's Terms ban automated scraping
   and non-published access, so the weekly Selenium job probably conflicts.
   Decide what to do with that job. Ask Fantrax in writing about the stat
   tables and transaction history the API does not document. Build any new
   league work on the official API only. The owner already updated the
   `fantrax-etl` skill.
   Progress, merged to ETL `main` 2026-11-16 to 2026-11-21 (PRs #15 to #17;
   reviewed 2026-11-21 against the rules above): `fantrax_api.py` uses only
   documented endpoints, requires an identifying `FANTRAX_USER_AGENT`, waits at
   least 1s between calls, retries with backoff, caches, and never touches
   `userSecretId`. `fantrax_api_load.py` is a dry run by default; a live load
   replaces one league per transaction, never truncates, and refuses empty,
   duplicate or orphaned data. The workflow is manual only, `dry_run` defaults
   to true, no schedule. Schema `fantrax_api.*` applied 2026-11-16 (7 tables,
   RLS on, no policies, empty). The Selenium job is untouched and still owns
   the stat tables and transactions.
   Still open: secrets, an Actions dry run, owner go-ahead for the first live
   load (the schema's loader path is only tested with a fake cursor), a read
   path for the Decision Engine and Power BI (nothing can read the new tables
   yet), and the keep-or-remove decision on the Selenium job. Confirm the owner
   is a member of the basketball league `p5pgetzsmqlu7ool` (it was added to
   `leagues.json`; I could not verify membership). The NFL league is correctly
   not added until membership is confirmed.
7. **hod-decision-engine** (gated, owner decision). Add owner sign-in to replace
   anonymous writes on `contract_decisions`, `team_cap_settings` and `teams`
   (the owner does not trust public access). Upgrade SheetJS from 0.18.5
   (versions before 0.19.3 have a known prototype-pollution issue; verify).
   First Green and memory tier. `main` versus `pybaseball`: done 2026-11-24.
   `main` was created at the same commit as `pybaseball` (`4b39a09`, both checked
   on GitHub), the owner reports Pages now reads `main` as its source (Claude
   cannot see Pages settings), and the owner then removed `pybaseball`: GitHub
   lists only `main` (checked by Claude the same day). A read-only check before
   that found that `index.html` (the whole repo) holds no reference to the branch
   name and no branch-specific URL; the owner expected the HTML to need updating,
   which that check does not confirm. NOT checked: that the live site loads from
   `main` (Claude's session cannot reach github.io); the owner should open it.
   Done 2026-11-15:
   dropped `anon_insert_dp` and `anon_update_dp` on `draft_picks`. To undo:
   `create policy anon_insert_dp on public.draft_picks for insert to anon with check (true);`
   and `create policy anon_update_dp on public.draft_picks for update to anon using (true) with check (true);`.
   `anon_insert_cap_settings` looks unused (the app only patches
   `team_cap_settings`); not dropped, ask first.
   Done 2026-11-16 (ETL PR #17): RLS on for 18 `fantrax` tables and 8 direct
   anon SELECT grants revoked; checked as `anon` that the public views and
   `public.contract_decisions` / `public.teams` still return rows. NOT checked:
   `index.html` in a browser, a Power BI refresh, the next `etl.yml` or Savant
   run. Still open, from that file's own notes: `anon` can still write through
   policies on `public.teams`, `public.team_cap_settings`,
   `public.contract_decisions` and `fantrax.owner_profiles`; dropping them breaks
   signed-out writes unless the site is tested signed in first.
8. **fantasy-baseball-etl upkeep** (next, owner steps). Delete `master` and the
   merged remote branches in the web UI (about 18 as of 2026-11-21, including the
   three Fantrax-API branches; `git ls-remote --heads origin` shows them). Branch protection requiring `pytest`.
   Auto-delete of merged branches. Decide on `batches/` (35 league-data SQL
   files tracked in a public repo). Decide on Pages. Check that Decision Engine
   and Power BI treat a null Savant percentile as "not qualified", not zero.
   The old database credentials were rotated (owner, 2026-11-24; Claude cannot
   verify it). Write a code-review ruleset. Test gaps: scraper, Supabase
   load step, standings parser, date helpers.
9. **benjamininja setup on the Windows machine** (gated, owner). His
   `setup-project-memory` skill, owner-queue mod, session-dispatch plugin,
   `PROJECT-RULES.md`. Install from a live clone of merged `main`, never a copy.
   Agents never start workflows; the owner presses Run.
10. **Name privacy** (going-forward fixes done; history decision open). The owner does not want their real
    name public. The public repos expose it in a few tracked files and in some
    commit metadata. Fix going forward: no hardcoded user paths (read them from
    environment variables), neutral author and licence fields, and a noreply
    git email. Old commits keep their metadata unless history is rewritten,
    which is outward-facing and needs the owner's explicit say-so; the GitHub
    handle and display name stay public either way. The owner is creating a
    safe local project folder. The specifics are in the owner's private handoff,
    not in this public file.
    Going-forward fixes done 2026-11-21, merged and checked on GitHub:
    ModBods #10 (public handle in the marketplace owner, plugin author and
    licence fields; licence reads "and ClaudeModBods contributors") and ETL #18
    (six hardcoded user paths replaced by env vars, `csv_downloads/` gitignored,
    a guard test that fails if one returns). Still open, all owner decisions or
    steps: set `FANTRAX_SOURCES_DIR` and `FANTRAX_BATCHES_DIR` on the Windows
    machine; set the git email to the noreply address on the owner's own
    machine; keep personal contact out of the
    `FANTRAX_USER_AGENT` secret; whether to rewrite history to scrub the old
    commits (a force-push of `main`, never done without explicit say-so). Known
    and accepted: league ids in `leagues.json` and the Supabase project ref and
    pooler host in `fantrax_api_load.py` are public in the repo (identifiers, not
    secrets). The AI-authorship point on the licence line has not been checked
    with a lawyer.

## [ ] Deferred
- [ ] Shared code between mods: decide duplicate versus generate.
- [ ] Marketplace owner field: check it is the name the owner wants public.
- [ ] A `docs/` folder and ADRs, once decisions need alternatives written down.

## Shipped
- 2026-12-23: Cache Keeper 1.2.3, PR #62: `/handoff` says why it wrote nothing and
  what to do next; 13 new offline checks.
- 2026-12-22: Cache Keeper 1.2.2, PR #60: the cold-send guard's elapsed time is shown
  in words (4 days 19 hours), not minutes:seconds; 16 new offline tests.
- 2026-11-28: ETL PR 23 merged: `permissions: contents: read` for `etl.yml`, the only
  workflow without a permissions block (the job only checks out the code and uploads
  logs; no token use found in the code or workflows). CI green, but that CI does not
  run `etl.yml`, so it is unproven until a manual run.
- 2026-11-28: ETL and ModBods rulesets verified over the API (see NEXT item 4). ETL
  PR 22 merged earlier: `leagues.json` read as UTF-8, the one test that failed on
  Windows only (72 passed, 1 failed there; 73 pass on Linux CI). ModBods PR 40 merged:
  four git allow rules (`git fetch origin`, `git merge origin/main`, `git rm *`,
  `git mv *`) in the builders settings draft.
- 2026-11-27: Help Desk 0.2.1, PR #39 merged, CI green: three
  fixes for the band staying blank while a subagent runs: "N starting…" from the spawn
  hook's entry, a card adopted from a subagent's own requests, and the agent list asked
  every tick so a running subagent the hook missed is added. 51 new offline tests, `tsc`
  and `validate --strict` clean. Not checked live: that the band now draws during a run.
  Reverses one pinned behavior on purpose (a request from an unknown agent id was
  ignored; it now adopts a card, so forks and workflow agents may show as cards).
- 2026-11-24: Help Desk 0.2.0, PR #33: the `/helpdesk` pane (full to-do list and a
  card per subagent); 48 new offline tests.
- 2026-11-24: Help Desk 0.1.2, PR #32: the list and cards survive a chat switch; a
  `TaskUpdate` for an unseen task shows as a placeholder; 45 new offline tests.
- 2026-11-24: Brain Dump 0.3.1, PR #31: the band count is re-read on every prompt;
  12 new offline tests.
- 2026-11-23: Cache Keeper 1.2.1, PR #30: a per-chat record so a returned-to chat
  shows real time away, not "resumed"; 25 new offline tests.
- 2026-11-22: Brain Dump 0.3.0, PR #17: `/dump` renamed `/braindump` (the engine
  refuses a name a user skill holds); tests changed first and failed on the old name.
- 2026-11-22: Help Desk 0.1.1, PR #16: optional debug row with hook counters; 19 new
  offline tests (62 in all).
- 2026-11-22: Brain Dump 0.2.1: commands register from `session.start`,
  `session.attach` and `prompt.submit` until all four are in, one at a time, with a
  toast naming any that is refused; 24 new offline tests (94 in all for the mod).
- 2026-11-22: Help Desk 0.1.0, PR #12: to-do list and subagent tokens in a band,
  43 offline tests.
- 2026-11-21: name privacy, going-forward fixes: ModBods PR #10 (author, owner
  and licence fields use the public handle) and ETL PR #18 (no hardcoded user
  paths, env vars, guard test).
- 2026-11-16 to 2026-11-21 (ETL, not ModBods): Fantrax API client, loader and
  workflow (PRs #15, #16), RLS on 18 `fantrax` tables (PR #17), `fantrax_api`
  schema applied. Reviewed, nothing run live except read-only API pulls.
- 2026-11-16: Brain Dump 0.2.0, PR #8: `/rewrite` and `/answer`, 70 offline
  tests in all.
- 2026-11-15: Brain Dump 0.1.0, PR #6: `/dump`, `/triage`, unsorted-count band,
  16 offline tests.
- 2026-11-15: Cache Keeper 1.2.0, PR #5: `/handoff` appends the pinned list, 11
  new offline tests.
- 2026-11-15: ModBods housekeeping, PR #3: standard memory tier, CI (tests and
  validator both green), README fixes.
- 2026-11-15: dropped anonymous write policies on `draft_picks` (project 7).
- 2026-11-14: Cache Keeper PR #2 merged: lifetime learning, subagent filter,
  validator fix, tests.
