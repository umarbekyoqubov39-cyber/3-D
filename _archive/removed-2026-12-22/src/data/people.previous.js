/**
 * PEOPLE — verified facts only.
 *
 * Everything in this file comes directly from the supplied `team/` folder:
 * the person's name (taken from the photo filename) and their original
 * portrait. Nothing here is invented.
 *
 * Profile details (position, biography, experience …) are NOT known yet.
 * Add them to the `profile` object of a person when real information is
 * available; any field left out is filled with clearly-marked SAMPLE
 * content by `src/data/sampleContent.js` and flagged in the UI.
 *
 * Portrait files in /public/portraits are byte-identical copies of the
 * originals in /team (verified by MD5 hash). The originals are untouched.
 *
 * portrait.focus  — CSS object-position used when a frame crops the image.
 * portrait.inset  — optional zoom (1 = none) to hide edge artefacts in the
 *                   original file without editing the file itself.
 * portrait.tone   — 'mono' | 'colour' (as supplied).
 */

export const people = [
  {
    id: 'abubakir',
    name: 'Abubakir',
    source: 'team/Abubakir.jpg',
    portrait: { src: '/portraits/abubakir.jpg', width: 1064, height: 1280, focus: '50% 22%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'avazbek',
    name: 'Avazbek',
    source: 'team/avazbek.jpg',
    // The supplied `avazbek.jpg` is a saved web page (HTML), not an image,
    // and the folder it references is missing. No portrait is available.
    portrait: null,
    portraitIssue: 'Supplied file is not an image (saved HTML page). Original photograph required.',
    profile: {},
  },
  {
    id: 'fayziyo',
    name: 'Fayziyo',
    source: 'team/Fayziyo.png',
    portrait: { src: '/portraits/fayziyo.png', width: 1254, height: 1254, focus: '50% 30%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'iskandar',
    name: 'Iskandar',
    source: 'team/iskandar.jpg',
    portrait: { src: '/portraits/iskandar.jpg', width: 896, height: 1200, focus: '50% 25%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'kamoliddin',
    name: 'Kamoliddin',
    source: 'team/kamoliddin.jpg',
    portrait: { src: '/portraits/kamoliddin.jpg', width: 896, height: 1200, focus: '50% 25%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'muhammaddiyor',
    name: 'Muhammaddiyor',
    source: 'team/muhammaddiyor.jpg',
    portrait: { src: '/portraits/muhammaddiyor.jpg', width: 1024, height: 1024, focus: '48% 25%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'muhammadqodir',
    name: 'Muhammadqodir M.',
    source: 'team/Muhammadqodir-M.jpg',
    // Original has a light strip on the top and right edges (screenshot crop);
    // a small display zoom anchored left keeps it out of frame.
    portrait: { src: '/portraits/muhammadqodir.jpg', width: 1182, height: 1420, focus: '40% 30%', inset: 1.14, origin: '35% 60%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'muhammadrizo',
    name: 'Muhammadrizo',
    source: 'team/muhammadrizo.jpg',
    portrait: { src: '/portraits/muhammadrizo.jpg', width: 960, height: 1280, focus: '50% 28%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'muhammadumar',
    name: 'Muhammadumar',
    source: 'team/muhammadumar.jpg',
    portrait: { src: '/portraits/muhammadumar.jpg', width: 687, height: 958, focus: '50% 22%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'omadbek',
    name: 'Omadbek',
    source: 'team/omadbek.jpg',
    portrait: { src: '/portraits/omadbek.jpg', width: 765, height: 871, focus: '50% 20%', tone: 'colour' },
    profile: {},
  },
  {
    id: 'rahmonaliyev',
    name: 'Rahmonaliyev',
    source: 'team/rahmonaliyev.png',
    portrait: { src: '/portraits/rahmonaliyev.png', width: 1086, height: 1448, focus: '50% 25%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'raxmatullo',
    name: 'Raxmatullo',
    source: 'team/raxmatullo.jpg',
    portrait: { src: '/portraits/raxmatullo.jpg', width: 673, height: 859, focus: '52% 22%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'samandar',
    name: 'Samandar',
    source: 'team/Samandar.jpg',
    portrait: { src: '/portraits/samandar.jpg', width: 960, height: 1280, focus: '50% 25%', tone: 'colour' },
    profile: {},
  },
  {
    id: 'tohirbek',
    name: 'Tohirbek',
    source: 'team/tohirbek.png',
    portrait: { src: '/portraits/tohirbek.png', width: 1086, height: 1448, focus: '58% 28%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'ulugbek',
    name: 'Ulugbek',
    source: 'team/ulugbek.jpg',
    // Informal selfie (not a studio portrait); bottom-right has a small
    // watermark, which the focus point keeps out of cropped frames.
    portrait: { src: '/portraits/ulugbek.jpg', width: 662, height: 965, focus: '50% 30%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'umarbek',
    name: 'Umarbek',
    source: 'team/Umarbek.jpg',
    portrait: { src: '/portraits/umarbek.jpg', width: 960, height: 1280, focus: '50% 28%', tone: 'mono' },
    profile: {},
  },
  {
    id: 'xurshidbek',
    name: 'Xurshidbek',
    source: 'team/Xurshidbek.JPEG',
    portrait: { src: '/portraits/xurshidbek.jpg', width: 1083, height: 1452, focus: '52% 25%', tone: 'mono' },
    profile: {},
  },
];
