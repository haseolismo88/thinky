# Thinky2

Thinky2 is a TikTok affiliate viral 3D drama prompt factory. It turns product details, up to six product references, character choices, visual direction, story style and CTA into editable Malay dialogue plus image and Google Flow video prompt packs.

## Thinky2 Viral 3D DNA

The default prompt engine is tuned for the supplied reference-video language: expressive high-end 3D Malaysian mini-drama, instant visual hook, exaggerated emotional reactions, Malaysian home/kedai/kampung settings, quick three-beat scenes and a product reveal that functions as the story payoff. It keeps visible subtitles out of the generated video prompt so captions can be added cleanly in editing.

## Run locally

```bash
npm install
npm run dev -- --hostname 127.0.0.1
```

If the local environment blocks Next development host discovery, build and start it instead:

```bash
npm run build
npm run start -- --hostname 127.0.0.1 --port 3100
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Gemini setup (optional)

Copy `.env.example` to `.env.local` and set:

```env
GOOGLE_GENAI_API_KEY=your_key
GOOGLE_TEXT_MODEL=your_selected_text_model
GOOGLE_IMAGE_MODEL=your_selected_image_model
```

Without a key, Thinky clearly operates in **Template Mode**. Dialogue, storyboard plans and Google Flow prompt packs still work locally; it does not falsely claim that a generated image or video was created.

## Where to edit creative libraries

All reusable libraries live near the top of `app/page.tsx`:

- `visualNames` — exactly 100 visual styles
- `cameraNames` — 30 camera styles
- `storyNames` — 30 story styles
- `ctaNames` — 30 CTA styles
- `formulas` — 10 conversion formulas
- `archetypes` — 30 fictional adult Malaysian-Malay character presets

The project is intentionally self-contained for version 1. Split these arrays into `lib/` data files once the product team begins editing the catalogue frequently.
