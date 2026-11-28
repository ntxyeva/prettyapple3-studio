# Storyboard: Claude Code (digital niche), proposed for Mon 30 Nov 2026

Two posts, nothing rendered yet. Every Claude Code fact below was checked against the
official docs at code.claude.com on 28 Nov 2026 (pages listed at the bottom).
All time numbers are made up and carry an "Example" label, as CLAUDE.md requires.

---

## Post A: How-to video, "Your first AI agent in 3 steps"

- **Slot:** 12:00 PM, 14.0 s (fits the 12-15 s slot)
- **Template:** `dv2-terminal-run`: card layout, moving grid background, orange pop accent
- **Track:** `d3-bright-loop`, 124 BPM. Every cut lands on a beat (1 beat = 0.48 s).
- **Transitions, in order:** glitch, clock wipe, slide up, diagonal wipe, flip, fade, glitch, clock wipe
- **Always on screen:** floating layer (robot, chat bubbles, `</>` chips, sparkles, "AI" badges), "Step x of 3" bar at the top, @prettyapple3 watermark

| # | Time | Scene | On-screen text | Visual + motion | Sound |
|---|------|-------|----------------|-----------------|-------|
| 1 | 0.0-1.5 s | **Hook** | Kicker: CLAUDE CODE HOW-TO. Headline: "Your first **AI agent** in 3 steps" | Words pop in one by one; "AI agent" gets a highlight swipe; 3 icon badges pop (terminal, robot, check) | Whoosh, a pop per word, 3 badge pops |
| 2 | 1.5-3.9 s | **Terminal mockup** | "It lives in your **terminal**" | Terminal types: `curl -fsSL https://claude.ai/install.sh \| bash` → `cd my-project` → `claude` → `/init` → "✓ CLAUDE.md created" | Keyboard clicks while typing, pop on the ✓ line |
| 3 | 3.9-5.3 s | **Flow diagram** | "How the **agent** works" | 4 nodes pop in, lines draw themselves, dots travel along them: You ask in plain English → It plans → It edits files and runs commands → You approve each step | A pop per node |
| 4 | 5.3-6.8 s | **Step 1 of 3** | "Install it". Detail: "One command on Mac, Linux or Windows." | Big "1" + download icon badge pops; progress bar fills segment 1 | Pop, pop |
| 5 | 6.8-8.2 s | **Step 2 of 3** | "Open your project". Detail: "cd into the folder, then type claude." | Big "2" + folder icon | Pop, pop |
| 6 | 8.2-9.7 s | **Step 3 of 3** | "Run /init". Detail: "It writes CLAUDE.md, the memory it reads every session." | Big "3" + doc icon | Pop, pop |
| 7 | 9.7-11.1 s | **Before / after** (EXAMPLE label) | "Fix a small bug": By hand **45 min** vs With Claude Code **10 min** | Two comparison bars grow, one after the other | Two rising tones |
| 8 | 11.1-12.6 s | **Bar chart** (EXAMPLE label) | "Time saved per task" | 3 bars grow with count-up labels: Fix a bug 35 min · Write tests 25 min · Explain code 15 min | Rising tone + ticks while counting |
| 9 | 12.6-14.0 s | **Takeaway** | "Start every project with **/init**" + button "Follow for part 2" | Check badge pops, words pop, button springs in. Small footnote: "Needs a paid Claude plan (Pro, Max, Team, Enterprise) or a Console account. Info as of November 2026." | Success chime |

**Caption drafts**
- **TikTok (106 chars):** `Your first AI coding agent in 3 steps. Save this for later! #claudecode #aiagent #aitips #coding #malaysia`
- **Facebook:**
  > Want an AI agent that can actually work inside your project? Here's how to start with Claude Code in 3 steps 🤖
  >
  > 1️⃣ Install it: on Mac or Linux run `curl -fsSL https://claude.ai/install.sh | bash` (Windows has its own one-line installer).
  > 2️⃣ Open your project: `cd` into the folder and type `claude`.
  > 3️⃣ Run `/init`: it writes a CLAUDE.md file, the project memory it reads at the start of every session.
  >
  > Then just ask in plain English: "find the bug in the login page", "write tests for this file". It plans, edits files and runs commands, and by default it asks before each change.
  >
  > Note: Claude Code needs a paid Claude plan (Pro, Max, Team or Enterprise) or an Anthropic Console account. The free plan doesn't include it. Times in the video are examples.
  >
  > What would you ask an AI agent to do first in your project?

---

## Post B: "Did you know?" carousel, "7 Claude Code tricks most people miss"

- **Slot:** 5:30 PM, 7 slides, 1080x1350
- **Template:** `dc3-numbered`: big slide numbers in a side column, drifting particles, lime accent
- **Rules:** every slide uses a different layout; 2 slides have diagrams/charts (3 and 7); body text is at least 44px; floating icons stay inside the safe zone

| Slide | Layout | Title | Content |
|-------|--------|-------|---------|
| 1 | **Hook** | "Did you know Claude Code can do **this**?" | Kicker: DID YOU KNOW. Sub: "7 tricks most people miss. Swipe right." |
| 2 | **Big number** | "Plan before it edits" | Big **Shift+Tab**. Caption: "Cycles the modes until you reach Plan mode: it reads and plans, no edits until you approve." |
| 3 | **Flow diagram** | "Subagents = a mini team" | You give one task → Main agent hands off parts → Subagents work in their own context → Results come back to you |
| 4 | **Quote card** | "Point at any file with @" | Quote: `Explain the logic in @src/auth.js`. Caption: "Type @ to pick a file. You can paste screenshots too." |
| 5 | **Step list** | "Undo a wrong turn" | 1. Press Esc twice on an empty prompt · 2. Pick an earlier checkpoint · 3. Restore the code, the chat or both |
| 6 | **Checklist** | "Plug in your tools (MCP)" | ✓ Add one: `claude mcp add` · ✓ See them: `claude mcp list` · ✓ Manage in a session: `/mcp` |
| 7 | **Bar chart** (EXAMPLE) | "Ask it to explain the **codebase**" | Bars: Reading it yourself 120 min vs Asking Claude Code 20 min. Caption: "Example timing. Try: 'give me an overview of this codebase'". Footnote: "Info as of November 2026. Source: Claude Code docs, code.claude.com. Times are examples." |

**Caption drafts**
- **TikTok (110 chars):** `7 Claude Code tricks most people miss. Which one is new to you? #claudecode #aiagent #aitips #coding #techtips`
- **Facebook:** the 7 tricks written out (Shift+Tab plan mode, subagents, @ files and screenshots, Esc-Esc rewind and /rewind, MCP with claude mcp add, explaining the codebase, plus a bonus: `claude -p "prompt"` for scripts), the same note about paid plans, ending with "Which trick are you trying first?"

---

## Facts used (official docs, checked 28 Nov 2026)

| Claim | Doc page |
|---|---|
| Install: `curl -fsSL https://claude.ai/install.sh \| bash` (Mac/Linux/WSL); Windows PowerShell `irm https://claude.ai/install.ps1 \| iex`; npm still works (Node 22+) | code.claude.com/docs/en/setup |
| Start with `cd your-project` then `claude` | code.claude.com/docs/en/quickstart |
| Needs Pro, Max, Ultra, Team, Enterprise or Console account; the free plan doesn't include it | code.claude.com/docs/en/setup |
| `/init` creates CLAUDE.md; CLAUDE.md is loaded at the start of every session | code.claude.com/docs/en/memory |
| Shift+Tab cycles modes (default → accept edits → plan); plan mode reads and plans, edits blocked until approved; default mode asks before edits and commands | code.claude.com/docs/en/permission-modes |
| Subagents run in their own context window; defined in `.claude/agents/` | code.claude.com/docs/en/sub-agents |
| `@` file references; paste or drag in images | code.claude.com/docs/en/common-workflows |
| Esc twice on an empty prompt opens rewind; `/rewind` restores code and/or conversation | code.claude.com/docs/en/interactive-mode |
| `claude mcp add`, `claude mcp list`, `/mcp` | code.claude.com/docs/en/mcp |
| `claude -p "prompt"` runs headless | code.claude.com/docs/en/headless |

**Left out:** prices for Claude plans (not needed and change often), and any claim that plain Esc always stops Claude (the docs say Ctrl+C interrupts).
