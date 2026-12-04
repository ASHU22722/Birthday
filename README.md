# 🎂 Birthday Surprise Website

A premium, animated, fully responsive birthday site — redesigned to match a dark burgundy + rose-gold reference with glowing hearts, polaroids, a video player, a typed letter and a candle cake.

Built with **React + Vite + Tailwind CSS + Framer Motion**. All interactions work; no dead buttons and no fake photos.

## Run locally

```bash
npm install
npm run dev
```

Open the printed URL (usually http://localhost:5173).

## ✏️ Customize everything in ONE file

Open **`src/config.js`**:

| What | Where |
| --- | --- |
| Friend's name / sender name | `friendName`, `senderName` |
| Lock screen fields & button | `lock` |
| Birthday heading, date, subtitle | `hero` |
| Polaroid titles | `photos` |
| Video source & labels | `video` |
| The letter text | `letter` |
| Cake / thank-you text & icon rail | `cake` |
| Finale text | `finale` |
| Song + title | `music` |

### Add real photos
1. Put images in `public/photos/` (e.g. `us-1.jpg`).
2. In `src/config.js`, set a photo's `src` to `'/photos/us-1.jpg'`.

Leave `src: null` and the polaroid shows a tasteful gradient placeholder. **No placeholder is ever generated as a fake picture.**

### Add your own video
Put an MP4 in `public/videos/` and set `video.src = '/videos/our-story.mp4'` (optionally `video.poster`). If `null`, the card shows a styled placeholder. The custom player has play/pause, mute, seek and fullscreen.

### Add your own song
Put an MP3 in `public/music/` and set `music.src = '/music/song.mp3'`. If `null`, a soft synthesized Happy Birthday melody plays instead. Music begins only after the visitor unlocks the surprise, with working Play/Pause/Mute.

## The six screens (from the reference)

1. **Access Our World** — lock screen with two inputs and an "Unlock Surprise" pill
2. **Happy Birthday Thraveen** — script typography, glowing heart, date, "Unlock Love"
3. **Our Precious Memories** — 4 taped polaroids + lightbox + "Play My Movie"
4. **Our Special Video** — functional custom video player + "Final Surprise"
5. **A Letter From Kamali** — glowing letter card, envelope & quill, typing animation
6. **Cake finale** — cake with flickering candles, fireworks, thank-you note, icon rail

## Deployment

- GitHub: https://github.com/ASHU22722/Birthday
- Vercel production: https://birthday-aswin.vercel.app

Every push to `main` auto-deploys on Vercel. To update the live site:

```bash
git add .
git commit -m "update birthday details"
git push
```
