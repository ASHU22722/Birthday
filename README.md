# 🎂 Interactive Birthday Surprise Website

A premium, animated, fully responsive birthday website built with **React + Vite + Tailwind CSS + Framer Motion**. Everything works — no dead buttons, no fake photos, no external assets required.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints. For a production build:

```bash
npm run build
npm run preview
```

## ✏️ Customize everything in ONE file

Open **`src/config.js`**. It contains:

| What | Where |
| --- | --- |
| Friend's name | `friendName` |
| Welcome line & button text | `welcome` |
| Hero heading & subtitle | `hero` |
| Cake / wish text | `cake` |
| The full birthday letter | `letter.paragraphs` |
| Finale text | `finale` |
| Three photo galleries | `gallery` |
| Song + title | `music` |

### Add real photos

1. Put your images in `public/photos/` (e.g. `public/photos/us-1.jpg`).
2. In `src/config.js`, replace a photo's `src: null` with `src: '/photos/us-1.jpg'`.

Leave `src: null` and the card shows a tasteful gradient placeholder instead. **No placeholder is ever generated as a fake picture of your friend.**

For best performance, use JPG/WebP images under ~400 KB each and roughly square or 4:5 aspect ratios.

### Add your own birthday song

1. Put an MP3 in `public/music/` (e.g. `public/music/song.mp3`).
2. Set `music.src = '/music/song.mp3'` in `src/config.js`.

If `music.src` is `null`, a soft synthesized "Happy Birthday" melody plays instead — the player is always functional. Music only starts after the visitor clicks **Open Your Surprise**, and has working Play / Pause / Mute controls.

## What's inside

- Full-screen surprise welcome with an opening 3D-style gift box
- Animated hero with gradient headline, balloons, confetti, stars and hearts
- CSS-built birthday cake with flickering candles, click-to-blow interaction, smoke, `Make a Wish` and `Relight Candles`
- Three photo layouts (masonry, feature grid, polaroid strip) with a keyboard-accessible lightbox (← → Esc)
- Typewriter birthday letter with skip control
- Background music player (file or built-in melody)
- Fireworks (canvas), one-click confetti explosions, and a full-screen `Celebrate Again` finale
- Glassmorphism UI, pastel pink / lavender / blue / gold palette, responsive on mobile, tablet and desktop
- `prefers-reduced-motion` support and GPU-friendly CSS particle animations

## Project structure

```
src/
  config.js                 # 👈 all editable content
  App.jsx                   # composition + celebration state
  index.css                 # theme, glassmorphism, cake, particles, keyframes
  hooks/
    useBirthdayMusic.js     # file playback + Web Audio fallback melody
    useTypewriter.js        # typed letter
  components/
    WelcomeScreen.jsx  GiftBox.jsx  Navbar.jsx  Hero.jsx
    CakeSection.jsx  GallerySection.jsx  MessageSection.jsx
    FinalSection.jsx  MusicPlayer.jsx
    effects/                # Balloons, Confetti, Sparkles, Hearts, Fireworks, Burst
public/
  photos/                   # put your photos here
  music/                    # put your song here
```
