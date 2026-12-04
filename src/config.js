/* ==========================================================================
   ✏️  PERSONALIZE EVERYTHING HERE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to make this website yours.
   - Change the name, message, photos and song.
   - To add a photo: drop an image into `public/photos/` and set its `src`
     to `/photos/your-image.jpg`. Leave `src: null` to keep a pretty
     placeholder (no fake photos are ever generated).
   ========================================================================== */

export const CONFIG = {
  // 👇 Replace with your friend's real name
  friendName: 'Bestie',

  // Small label used in the welcome screen and navbar
  nickname: 'my favorite person',

  welcome: {
    line1: 'Hey Bestie!',
    line2: 'I Have a Surprise For You...',
    button: 'Open Your Surprise',
  },

  hero: {
    eyebrow: 'Today we celebrate',
    titlePrefix: 'Happy Birthday',
    subtitle: 'Make a wish, take a breath, and let the magic sink in. This day is all about you.',
    confettiButton: 'Pop the Confetti',
  },

  cake: {
    eyebrow: 'A little something sweet',
    title: 'Make a Wish',
    wishButton: 'Make a Wish',
    relightButton: 'Relight Candles',
    wishMessage: 'Your wishes deserve to come true!',
    hint: 'Tap a candle to blow it out, or blow them all out at once.',
  },

  letter: {
    eyebrow: 'A note from my heart',
    title: 'Just for you',
    // Each item is a paragraph. The typing animation types them in order.
    paragraphs: [
      'Happy Birthday to someone who makes life more beautiful! ❤️',
      'May your special day be filled with endless happiness, unforgettable memories, unlimited laughter, and all the love you deserve.',
      'Keep smiling, keep shining, and never stop being the amazing person you are.',
      'Wishing you the happiest birthday ever! 🎂✨',
    ],
    signature: 'With all my love, always ❤️',
  },

  finale: {
    eyebrow: 'One more thing...',
    title: 'Once Again, Happy Birthday!',
    subtitle: 'May this year bring you everything your heart wishes for.',
    button: 'Celebrate Again',
  },

  music: {
    // 👇 Put a song file in `public/music/` and set this to `/music/song.mp3`.
    // Leave null to enjoy the built-in soft birthday melody (no download needed).
    src: null,
    title: 'A Little Birthday Tune',
    artist: 'made with love',
  },

  /* ------------------------------------------------------------------------
     PHOTO GALLERY
     Each photo: { src, title, caption, gradient, icon }
     `gradient` and `icon` are only used when `src` is null (placeholder).
     ------------------------------------------------------------------------ */
  gallery: {
    memories: {
      eyebrow: 'The little things',
      title: 'Memory Gallery',
      description: 'The small, ordinary moments that somehow became my favorites.',
      photos: [
        { src: null, title: 'That one random day', caption: 'The best kind of ordinary', gradient: 'from-pink-400/70 to-fuchsia-500/60', icon: '📸' },
        { src: null, title: 'Laughter in the rain', caption: 'Wet hair, huge smiles', gradient: 'from-sky-400/70 to-indigo-500/60', icon: '☔' },
        { src: null, title: 'Midnight talks', caption: 'The conversations that never ended', gradient: 'from-violet-400/70 to-purple-600/60', icon: '🌙' },
        { src: null, title: 'Little adventures', caption: 'Nowhere important, everywhere fun', gradient: 'from-amber-300/70 to-rose-400/60', icon: '🧭' },
        { src: null, title: 'Coffee & chaos', caption: 'Our favorite ritual', gradient: 'from-rose-300/70 to-pink-500/60', icon: '☕' },
        { src: null, title: 'Golden hour', caption: 'You looked like the sunlight', gradient: 'from-orange-300/70 to-pink-400/60', icon: '🌅' },
      ],
    },
    moments: {
      eyebrow: 'The big ones',
      title: 'Best Moments Together',
      description: 'The days I still replay in my head, on purpose.',
      photos: [
        { src: null, title: 'The trip we still talk about', caption: 'A whole week of inside jokes', gradient: 'from-fuchsia-400/70 to-violet-600/60', icon: '✨' },
        { src: null, title: 'Your surprise party', caption: 'The look on your face! 😭', gradient: 'from-pink-400/70 to-red-400/60', icon: '🎉' },
        { src: null, title: 'Just us', caption: 'No plans, best memories', gradient: 'from-blue-400/70 to-violet-500/60', icon: '💫' },
      ],
    },
    unforgettable: {
      eyebrow: 'Forever keeper',
      title: 'Unforgettable Memories',
      description: 'Polaroids of the moments I never want to forget.',
      photos: [
        { src: null, title: 'First hello', caption: 'Little did we know...', gradient: 'from-rose-300/70 to-pink-500/60', icon: '👋' },
        { src: null, title: 'Dance floor chaos', caption: 'Zero rhythm, maximum joy', gradient: 'from-amber-300/70 to-orange-500/60', icon: '🕺' },
        { src: null, title: 'The long way home', caption: 'We took the scenic route', gradient: 'from-teal-300/70 to-blue-500/60', icon: '🌃' },
        { src: null, title: 'Us, again', caption: 'My favorite place is next to you', gradient: 'from-purple-400/70 to-fuchsia-500/60', icon: '💖' },
      ],
    },
  },
}
