# FeedDrop

**FeedDrop** is a live YouTube Thumbnail & Title Feed Previewer with 0.5-second AI First-Glance Visual Diagnosis.

## Features

- **A/B/C Thumbnail Studio**: Drag-and-drop or pick up to 3 thumbnail variants (`Variant A`, `Variant B`, `Variant C`) with instant local `URL.createObjectURL` preview and active variant switching.
- **Pixel-Accurate YouTube Canvas**:
  - **Desktop Home Grid** (3-column responsive grid)
  - **Desktop Search List** (horizontal thumbnail + snippet layout)
  - **Mobile Feed** (centered `390px` phone frame)
  - Independent **YouTube Dark (`#0F0F0F`)** and **YouTube Light (`#FFFFFF`)** theme toggle
  - **Side-by-Side A/B Mode** inside the live feed
  - Toggleable **Highlight Mine** (`2px solid #EF4444`) ring vs pure organic blend
- **Competitor Feed Context**:
  - Live YouTube Data API v3 (`POST /api/youtube/search`) with 24-hour in-memory query caching
  - Seamless curated mock feed fallback when `YOUTUBE_API_KEY` is absent or quota-limited
  - Random position shuffler across slots `#1`–`#6`
- **0.5s AI Eye-Test (`POST /api/ai/diagnose`)**:
  - Multimodal visual diagnosis via Gemini (`@google/genai`) or OpenAI Vision, with deterministic structured fallback when no API key is set
  - Returns glance score (0–100), mobile readability rating, contrast alert, and 3 actionable packaging fixes
- **PNG Comparison Card Export**: One-click export using `html-to-image` with subtle `Tested on FeedDrop.app` footer watermark.
- **Freemium Quota & Paywall**: Client-side free tier tracking (`freeSearchesUsed` max 2, `freeDiagnosesUsed` max 1) with configurable Lemon Squeezy checkout links.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app works out of the box with no API keys required.

## Environment Variables

See [`.env.example`](./.env.example):

- `YOUTUBE_API_KEY` *(optional)* — Enables live YouTube Data API v3 search + duration/view hydration
- `GEMINI_API_KEY` or `OPENAI_API_KEY` *(optional)* — Enables live multimodal vision diagnosis
- `NEXT_PUBLIC_LEMONSQUEEZY_MONTHLY_URL` *(optional)* — Checkout URL for Creator Pro (`$9/mo`)
- `NEXT_PUBLIC_LEMONSQUEEZY_LIFETIME_URL` *(optional)* — Checkout URL for Early-Bird Lifetime (`$29`)
