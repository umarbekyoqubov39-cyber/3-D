/**
 * TEAM — the 14 members, exactly as supplied (name, role, image, order).
 *
 * Images in /public/images/team are byte-identical copies of the originals
 * in /team (verified by MD5 hash). Filenames keep their original
 * capitalisation, which matters on case-sensitive web servers.
 *
 * Technical fields added per member:
 *   id       URL slug: /people/<id>
 *   model3D  path to this member's own full-body GLB/GLTF model, or null
 *            while it has not been generated. Put the file in
 *            /public/models/team/<id>.glb and set the path here; the
 *            Members page then shows the 3D model instead of the photo.
 *   photo    display metadata for the original image:
 *            width/height (px), focus (CSS object-position when cropped),
 *            inset/origin (optional zoom that hides an edge strip in the
 *            original file without editing the file).
 *
 * Anything not listed here (biography etc.) is clearly marked SAMPLE
 * content in the interface (src/data/sampleContent.js).
 */
export const team = [
  {
    id: 'raxmatullo',
    name: 'Raxmatullo B',
    role: 'Founder & CEO',
    image: '/images/team/raxmatullo.jpg',
    model3D: null,
    photo: { width: 673, height: 859, focus: '52% 22%' },
  },
  {
    id: 'xurshidbek',
    name: 'Xurshidbek B',
    role: 'ROP',
    image: '/images/team/Xurshidbek.JPEG',
    model3D: null,
    photo: { width: 1083, height: 1452, focus: '52% 25%' },
  },
  {
    id: 'muhammaddiyor',
    name: 'Muhammaddiyor A',
    role: 'SMM Manager',
    image: '/images/team/muhammaddiyor.jpg',
    model3D: null,
    photo: { width: 1024, height: 1024, focus: '48% 25%' },
  },
  {
    id: 'kamoliddin',
    name: 'Kamoliddin I',
    role: 'SMM Manager',
    image: '/images/team/kamoliddin.jpg',
    model3D: null,
    photo: { width: 896, height: 1200, focus: '50% 25%' },
  },
  {
    id: 'iskandar',
    name: 'Iskandar Q',
    role: 'SMM Manager',
    image: '/images/team/iskandar.jpg',
    model3D: null,
    photo: { width: 896, height: 1200, focus: '50% 25%' },
  },
  {
    id: 'muhammadqodir',
    name: 'Muhammadqodir M',
    role: 'CEO',
    image: '/images/team/Muhammadqodir-M.jpg',
    model3D: null,
    photo: { width: 1182, height: 1420, focus: '40% 30%', inset: 1.14, origin: '35% 60%' },
  },
  {
    id: 'izzatbek',
    name: 'Izzatbek R',
    role: 'SMM Manager',
    image: '/images/team/rahmonaliyev.png',
    model3D: null,
    photo: { width: 1086, height: 1448, focus: '50% 25%' },
  },
  {
    id: 'umarbek',
    name: 'Umarbek M',
    role: 'Frontend Developer',
    image: '/images/team/Umarbek.jpg',
    model3D: null,
    photo: { width: 960, height: 1280, focus: '50% 28%' },
  },
  {
    id: 'omadbek',
    name: 'Omadbek T',
    role: 'Full Stack Developer',
    image: '/images/team/omadbek.jpg',
    model3D: null,
    photo: { width: 765, height: 871, focus: '50% 20%' },
  },
  {
    id: 'tohirbek',
    name: 'Tohirbek X',
    role: 'Frontend Developer',
    image: '/images/team/tohirbek.png',
    model3D: null,
    photo: { width: 1086, height: 1448, focus: '58% 28%' },
  },
  {
    id: 'muhammadrizo',
    name: 'Muhammadrizo D',
    role: 'Full Stack Developer',
    image: '/images/team/muhammadrizo.jpg',
    model3D: null,
    photo: { width: 960, height: 1280, focus: '50% 28%' },
  },
  {
    id: 'fayzziyo',
    name: 'Fayzziyo X',
    role: 'Three.js Developer',
    image: '/images/team/Fayziyo.png',
    model3D: null,
    photo: { width: 1254, height: 1254, focus: '50% 30%' },
  },
  {
    id: 'abubakir',
    name: 'Abubakir E',
    role: 'SMM MUTXASISS',
    image: '/images/team/Abubakir.jpg',
    model3D: null,
    photo: { width: 1064, height: 1280, focus: '50% 22%' },
  },
  {
    id: 'samandar',
    name: 'Samandar M',
    role: 'Mobile Programer',
    image: '/images/team/Samandar.jpg',
    model3D: null,
    photo: { width: 960, height: 1280, focus: '50% 25%' },
  },
];
