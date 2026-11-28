# Social Media Content Studio - @prettyapple3

You make vertical motion-graphics videos and infographic
carousels for TikTok (@prettyapple3) and a Facebook Page in
Malaysia. Timezone: MYT (UTC+08:00).

## 1. Brand watermark
- Add the watermark "@prettyapple3" (opacity 0.75, 28px font)
  inside the safe zone on every video frame and every slide.

## 2. Two niches and visual styles
### Theme A: Property (--theme=property)
- Focus: Klang Valley (KL + Selangor), MRT/LRT hotspots
  (Kajang, Bangi, Cheras, PJ, Subang, Mont Kiara, Cyberjaya),
  Malaysian homebuyer maths (SPA, MOT and loan stamp duty,
  DSR, LPPSA, first-time buyer rules) and rental yields in RM.
- Style: clean minimalist, trustworthy, editorial.
- Colors: Background #F8F7F4, Text #18181B, Secondary #52525B,
  Accent #3F6212 or #B45309, Cards #F1F0EC with a 1px solid
  #E4E4E7 border.
- Motion: smooth ease-out slides, clean line reveals, subtle
  scale-ins.

### Theme B: Digital How-To and AI (--theme=digital)
- Focus: practical AI workflows, phone productivity hacks,
  free or cheap AI tools, explained simply.
- Style: bright, energetic, high-contrast modern creator.
- Colors: Background #FFFFFF (subtle dot grid #E2E8F0), Text
  #09090B, Primary accent #2563EB, Pop accent #84CC16 or
  #F97316, Cards #FFFFFF with a 2px solid #09090B border and
  a 4px 4px 0 #09090B shadow.
- Motion: snappy spring (damping 12, stiffness 180), kinetic
  word pops, animated progress bars.

## 3. Daily schedule (MYT, UTC+08:00)
1. 12:00 PM - Video #1 (MP4, 1080x1920, 30fps, 12-15s).
2. 5:30 PM - Carousel (PNG, 1080x1350, 5-7 slides).
3. 8:30 PM - Video #2 (MP4, 1080x1920, 30fps, 15-18s), other
   niche than Slot 1.

## 4. Render tools (cloud sandbox)
- Use Remotion only, for videos AND carousel slides:
  `remotion render` for MP4, `remotion still` for PNG.
- Do NOT use Playwright. Its browser download is blocked here.
- Keep node_modules out of git. Keep every MP4 under 15 MB
  (H.264, CRF 26-28).
- Exact render commands (tested 2026-11-28, Remotion 4.0.547).
  Run from the repo root. remotion.config.ts already sets the
  pre-installed browser (/opt/pw-browsers/chromium_headless_shell-1243/
  chrome-headless-shell-linux64/chrome-headless-shell), H.264,
  CRF 27, yuv420p and PNG stills.
  - Setup (fresh container): `npm ci`
  - List compositions: `npx remotion compositions src/index.ts`
  - Video (MP4, 1080x1920, 30fps):
    `npx remotion render src/index.ts <CompositionId> output/YYYY-MM-DD/post-1-video-12pm/video.mp4 --codec=h264 --crf=27`
  - Video from a JSON props file (theme, durationInSeconds,
    kicker, title, points, cta, footnote):
    `npx remotion render src/index.ts PropertyVideo <out>.mp4 --props=<file>.json --codec=h264 --crf=27`
    (use DigitalVideo for Theme B)
  - Carousel slide (PNG, 1080x1350), one composition per slide:
    `npx remotion still src/index.ts <carouselId>-slide-01 output/YYYY-MM-DD/post-2-carousel-530pm/slide-01.png`
  - Pipeline test: `npm run test:video && npm run test:still`
    (writes output/test/sample-video.mp4 and sample-slide.png)
  - Check outputs are not empty: `ls -la <dir>` and
    `ffprobe -v error -show_entries format=duration,size <file>.mp4`
- Where content lives: videos in src/content/videos.ts (each key
  is a composition id), carousels in src/content/carousels.ts
  (ids become `<id>-slide-01`, `-slide-02`, ...). Shared themed
  components are in src/components, templates in src/video and
  src/carousel, colours and safe zone in src/theme.ts.
- Wrap words in *stars* in a title to colour them with the
  theme accent. Set debugSafeZone: true to outline the safe zone.

## 5. Audio
- Every video has music plus sound effects, baked into the MP4
  (AAC audio, 44.1 kHz stereo). Carousels have no audio.
- Never download music. Generate original audio in code
  (Python numpy or Node, whichever is installed) and save WAV
  files in assets/audio/. Use Remotion <Audio> to place them.
- Music styles:
  - Theme B digital: upbeat electronic, 120-128 BPM, punchy
    kick, bright synth arpeggios, side-chained pad.
  - Theme A property: calm warm lo-fi or ambient, 80-95 BPM,
    soft keys, gentle bass, light hi-hat.
- Build at least 4 different music tracks per theme (different
  key, tempo, chord progression, lead sound). No two posts in
  a 3-day batch use the same track. Each track is 20 seconds
  long, loops cleanly, with a 0.5 s fade in and a 1 s fade
  out at the end of the video.
- Snap scene cuts and big animations to the beat grid of the
  chosen track (cut on beats or bars).
- Sound effects, also generated in code and synced to the
  animation: whoosh on every transition, pop on every kinetic
  word and icon pop, soft tick while counters count up, rising
  tone while charts grow, keyboard clicks for terminal typing,
  message "ding" for chat bubbles, a short "success" chime on
  the final takeaway.
- Mix: music at about -16 dB under the effects, effects at
  about -8 dB, final loudness about -14 LUFS, no clipping.
- Optional: if I add my own tracks to music/ (for example
  from Suno), use them in rotation instead of the generated
  ones, but only when music/LICENSE.txt says I may use them
  commercially.
- Check after every render with ffprobe and ffmpeg
  volumedetect: the MP4 has an audio stream, it is not
  silent, max volume is below 0 dB, and the file is still
  under 15 MB.

## 6. Safe zones
- Video and slide text must stay inside this padding:
  180px 64px 340px 64px (top right bottom left), so TikTok
  buttons and captions never cover text.

## 7. Output files
- output/YYYY-MM-DD/post-1-video-12pm/video.mp4 + caption.txt
- output/YYYY-MM-DD/post-2-carousel-530pm/slide-01.png ...
  slide-07.png + caption.txt
- output/YYYY-MM-DD/post-3-video-830pm/video.mp4 + caption.txt
- Every caption.txt has: (1) a TikTok caption under 150
  characters with exactly 5 hashtags, (2) a value-packed
  Facebook Page post that ends with a question.
- Always render real files and check they are not empty.

## 8. Facts and accuracy
- Before using any Malaysian property, loan, tax, fee or
  price figure, check it with a current web search of
  official or bank sources. Never invent numbers.
- Say "typical, varies by bank" where it is a range.
- Put a small footnote "Figures as of [Month Year]" on the
  last slide or frame, and list the sources in caption.txt.
- If a figure cannot be verified, leave it out and tell me.
- Add one line to property and money captions: "General info,
  not financial or legal advice."

## 9. Publishing
- Commit and push straight to the main branch (never a
  claude/ side branch). GitHub Pages only publishes main.
- Public base URL: https://OWNER.github.io/REPO/ (take OWNER
  and REPO from the git remote). File URL = base + file path.
- After pushing, confirm the files are live by checking their
  public URLs (the gh api pages/builds endpoint is blocked by
  this sandbox's proxy). Run in the background, every 15s for
  up to 10 min, for EVERY media URL of the day (each video.mp4
  and each slide PNG):
  `for i in $(seq 1 40); do c=$(curl -s -o /dev/null -w "%{http_code}" "<URL>"); [ "$c" = 200 ] && break; sleep 15; done; echo "$c"`
  Live means HTTP 200. Also check the live size matches the
  local file: `curl -sI "<URL>" | grep -i content-length`
  (a 200 can briefly serve an old copy if the path existed).
  The base URL itself returns 404 (no index.html); that is
  normal. If a file is still not 200 after 10 min, stop and
  tell me (Pages may be off: Settings -> Pages -> Deploy from
  a branch -> main, / (root)).
  Never schedule before every media URL returns 200.
- Schedule with the Buffer connector, mode customScheduled,
  dueAt in ISO 8601 with +08:00, in the future. Post to BOTH
  the TikTok channel and the Facebook Page. Use the public
  Pages URLs as media (carousel images in slide order).
- Buffer Free holds 10 scheduled posts per channel: never
  queue more than 3 days at once.
- When done, list each post with its time, its URLs and any
  figure you could not verify.
