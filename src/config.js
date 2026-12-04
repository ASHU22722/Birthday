/* ==========================================================================
   ✏️  PERSONALIZE EVERYTHING HERE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to make this website yours.
   - Change the name, date, letter, photos and song.
   - To add a photo: drop an image into `public/photos/` and set its `src`
     to `/photos/your-image.jpg`. Leave `src: null` to keep a pretty
     placeholder (no fake photos are ever generated).
   ========================================================================== */

export const CONFIG = {
  // 👇 Replace with your friend's real name
  friendName: 'Thraveen',

  // Who the letter is from
  senderName: 'Kamali',

  // Small label used in the lock screen and footer
  nickname: 'my favorite person',

  lock: {
    eyebrow: 'Access Our World',
    subtitle: 'A special place, just for you ♥',
    username: 'Thraveen',
    usernameLabel: 'The birthday star',
    passwordLabel: 'A little secret between us',
    button: 'Unlock Surprise',
    footer: 'Made with Love by Kamali ♥',
  },

  hero: {
    eyebrow: 'Happy Birthday',
    scriptName: 'Thraveen',
    date: '22 August',
    subtitle: 'Today is all about you and all the happiness you bring into my life every single day.',
    button: 'Unlock Love',
  },

  memories: {
    eyebrow: 'Our Precious Memories',
    subtitle: 'Moments that made everything',
    button: 'Play My Movie',
  },

  video: {
    eyebrow: 'Our Special Video',
    title: 'A little movie, just for you',
    button: 'Final Surprise',
    src: null, // 👇 put a video at /videos/our-story.mp4 and set this to '/videos/our-story.mp4'
    poster: null, // optional poster image, e.g. '/photos/cover.jpg'
    duration: '00:45',
  },

  letter: {
    eyebrow: 'A Letter From Kamali',
    subtitle: 'Written with all my heart',
    opening: 'To the most amazing person in my life,',
    paragraphs: [
      'You make every day brighter just by being you. Thank you for your love, your light and for being my constant happiness.',
      'I am so grateful for every laugh, every late night talk and every little moment we have shared. You make my world feel like home.',
      'I hope this birthday brings you as much joy as you bring to mine. Happy birthday, my love! ❤️',
    ],
    closing: 'Forever yours,',
    signature: 'Kamali',
  },

  cake: {
    eyebrow: 'Make a wish',
    title: 'Happy Birthday,',
    scriptName: 'Thraveen',
    wishButton: 'Blow Out Candles',
    relightButton: 'Relight Candles',
    wishMessage: 'Thank you for being my happiness, my forever, my everything. ❤️',
    hint: 'Tap a candle, or blow them all out at once.',
    rail: [
      { label: 'Our Story', icon: 'heart' },
      { label: 'Our Love', icon: 'rose' },
      { label: 'Together 4th', icon: 'infinity' },
      { label: 'More', icon: 'sparkle' },
    ],
  },

  finale: {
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
     Each photo: { src, title, gradient, icon }
     `gradient` and `icon` are only used when `src` is null (placeholder).
     ------------------------------------------------------------------------ */
  photos: [
    { src: null, title: 'Our Smile', caption: 'That smile I know by heart', gradient: 'from-rose-900/80 to-black/70', icon: '📸' },
    { src: null, title: 'Our Fav Moment', caption: 'The one we keep replaying', gradient: 'from-fuchsia-900/80 to-black/70', icon: '💕' },
    { src: null, title: 'Together Forever', caption: 'Us, always', gradient: 'from-purple-900/80 to-black/70', icon: '💞' },
    { src: null, title: 'My Happy Place', caption: 'Right next to you', gradient: 'from-red-900/80 to-black/70', icon: '❤️' },
  ],
}
