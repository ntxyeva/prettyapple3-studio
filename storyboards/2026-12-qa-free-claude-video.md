# Storyboard: "Can FREE Claude make videos?" (digital Q&A, long-form)

**Inspiration:** a Malay Q&A TikTok by @topcasttiktok ("Menjawab soalan dari Forum"), uploaded by the owner for reference.
**What I take:** only the question and the general facts. No footage, voice, wording or visuals are reused.
**What changes:** the structure, script, visuals, music, the order of ideas, and the tips (rewritten and extended). It's built in our own kit and style, and every fact is re-checked against Anthropic's official pages.
**Phone-friendly:** everything shown works in the Claude app on a phone. The original's laptop-folder workflow (Cowork + desktop app) is left out on purpose.

- **Length:** about 38 s, 16 scenes (long-form "did you know / Q&A")
- **Template:** new `dv8-qa-explainer`: centred layout, gradient-blob background, lime accent, its own transition set (zoom, wipe, glitch, flip, mask iris, push, slide up, cube). Not used in this batch.
- **Track:** `d4-click-clack-long`, 128 BPM, original generated music. Not used in this batch.
- **Progress bar:** "Tip x of 4" at the top during the tips
- **Always on screen:** floating layer (robot, "AI" badges, film-strip and play icons, sparkles, `</>`), @prettyapple3 watermark

| # | Scene | On-screen text | Visual + motion | Sound |
|---|-------|----------------|-----------------|-------|
| 1 | **Hook** | Kicker: YOUR QUESTION. "Can **FREE** Claude make _videos_?" | Word pops, highlight swipe; play, robot and film badges | Whoosh, pops |
| 2 | **Big answer** | "**Yes.** With 2 catches." | Giant "YES" springs in, "2 catches" underline draws | Pop, rise |
| 3 | **Flow diagram** | "How Claude **makes** a video" | You describe it → Claude writes code → Code draws every frame → Rendered into an MP4 | Pop per node |
| 4 | **Counter** | "30 frames = **1 second**" | Counter 0 → 30 with a mini filmstrip filling up | Ticks |
| 5 | **Did you know?** | "It's **not** an AI video generator" | Card: "No video model, no realistic footage or people. It's all code-drawn graphics." | Pop |
| 6 | **Phone mockup** | "Check it's **on**" | Settings › Capabilities screen: row "Code execution and file creation" with toggle ON, label "On by default" | Pops |
| 7 | **Checklist** | "What **Free** gets you" | ✓ Run code · ✓ Create files · ✓ Skills · ✗ Claude Motion (Team and Enterprise, beta) | Pop per row |
| 8 | **Donut** (EXAMPLE) | "Catch 1: **usage limits**" | Ring: Write code · Render · Fix and re-render. Caption: "Free has limits every 5 hours and every week. Each round uses some." | Rise + ticks |
| 9 | **Chat mockup** | "Catch 2: **your materials**" | You: [3 photos] "Make a 10-second promo" → Claude: "Got your images ✓" → You: "Can I upload my voice clip?" → Claude: "Uploads take documents and images, not audio or video." | Dings |
| 10 | **Before / after** (EXAMPLE) | "Fix it in **fewer** rounds" | Bars: Fixes one by one, 6 renders vs All fixes in one message, 2 renders | Rises |
| 11 | **Terminal-style "Skill" card** | "Save your feedback as a **Skill**" | Types: `skill: my-video-style` · `- music quieter` · `- icons bigger` · `- no empty space` · ✓ read before every video | Key clicks, pop |
| 12 | **Tip 1 of 4** | "Say what you see, and when" | Detail: "e.g. 'At 0:07 the chart shakes'" | Pops |
| 13 | **Tip 2 of 4** | "Ask for 30 fps" | Detail: "Smoother motion, no jitter" | Pops |
| 14 | **Tip 3 of 4** | "Preview short, check on your phone" | Detail: "A few seconds first, not the full video" | Pops |
| 15 | **Tip 4 of 4** | "One message, all the fixes" | Detail: "Then ask for the full render" | Pops |
| 16 | **Takeaway** | "Free = short videos with **images + text**" + button "Follow for more" | Footnote: "Plan details: claude.com/pricing and Claude Help Center, Nov 2026. Limits can change. Not affiliated with Anthropic." | Success chime |

## Caption drafts
- **TikTok:** `Can FREE Claude make videos? Yes, with 2 catches. Save these 4 tips! #claude #aitips #videoediting #freeai #malaysia`
- **Facebook:** the yes + how it works (code draws every frame, rendered to MP4), what Free includes, the 2 catches (5-hour and weekly limits; uploads are documents and images only), Skills for saving feedback, the 4 tips, the "not affiliated" line, ending with "What would you make first with free Claude?"

## Facts used (official, checked 30 Nov 2026)
| Claim | Source |
|---|---|
| Free plan: search the web, create files, and run code; "Limited usage every 5 hours and every week" | claude.com/pricing |
| Settings › Capabilities › "Code execution and file creation" ("Create and edit files"), on by default for Free/Pro/Max/Ultra, also toggled on mobile | support.claude.com/en/articles/12111783 |
| Claude Motion: beta on Team and Enterprise only; doesn't use a video generation model, no realistic footage or people; exports MP4 | support.claude.com/en/articles/17454997, claude.com/pricing |
| Uploads: documents (PDF, DOCX, CSV, TXT, …) and images (JPEG, PNG, GIF, WebP); no audio or video listed | support.claude.com/en/articles/8241126 |
| Skills available on Free (needs code execution) | support.claude.com/en/articles/12512180 |

## Not verified, so worded carefully
- **Rendering on Free:** no official page says the Free plan's code sandbox can render an MP4 by itself. The video says Claude writes code that draws frames and renders them, which is how this method works. It tells viewers to start with a short test video rather than promising Free renders every time.
- **Example numbers:** the donut split and the "6 renders vs 2 renders" are labelled EXAMPLE.
