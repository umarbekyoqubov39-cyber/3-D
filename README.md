# Zamonaviy Digital — members site

A two-page members site: Home and Members. It has full-body 3D model support, dark/light
themes, and Uzbek (default), Russian and English. Built with Vite, React, React Router,
three.js and plain CSS. There is no backend.

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Pages
| Route | Page |
|---|---|
| `/` | Home: logo (header), portrait composition, heading, one button to Members |
| `/people` | Members: opens the default member (`site.defaultMemberId`, Raxmatullo) |
| `/people/:id` | Members with that member selected: 3D model or photo, profile, carousel of all other members |

Any other address redirects to `/`. An unknown member id redirects to `/people`.

## Structure
```
team/                     ORIGINAL photos (source of truth; never modified)
public/images/team/       the 14 member photos: byte-identical copies, original filenames
public/brand/             logo.png (cropped from logo-source.png, the original 849×400 file from
                          ZamonAgency-Front-main/public/images/logo.png) + favicon (the Z mark)
src/data/people.js        team: the 14 members (name, role, image, model3D) in display order
src/data/sampleContent.js placeholder profile text (always flagged "Sample" in the UI)
src/data/site.js          organisation name, logo files, nav, default member
src/lib/directory.js      data access layer (swap for an API later)
src/i18n/                 I18nProvider (t(), localize()), Rich (*em* markup), locales/uz|ru|en.js
src/theme/                ThemeProvider + palette.js (colours taken from the logo)
src/components/three/     ModelStage (model or photo), PersonViewer (lazy), studio.js,
                          modelLoader.js (GLB/GLTF), webgl.js
src/components/members/   MemberCarousel (auto-scroll, pause on hover/touch/focus, loops)
src/components/navigation Header, Logo, LanguageSwitcher, ThemeToggle
src/components/media      Portrait (single image handler, monogram fallback)
src/components/people     ProfileDetails (biography, skills, …)
src/pages                 HomePage, MembersPage
src/styles                tokens.css (design tokens), base.css
_archive/                 pages and components removed in the two-page simplification (not built)
```

## 3D models

Each member has a `model3D` field in `src/data/people.js`. It is `null` until that member's own
model exists. When it is null, the stage shows the original photograph, labelled as a photograph
(not as 3D). Nothing is faked as 3D: there are no textured planes and no photo objects.

To connect a model: save it as `public/models/team/<id>.glb` and set
`model3D: '/models/team/<id>.glb'` for that member. The Members page then shows the model,
standing on the floor and framed head to feet. Visitors can rotate it 360° around the vertical
axis by dragging, use auto-rotate with pause/resume, zoom, and reset the view. They can also
switch to the photo. Models are normalised to a height of 1.8 m.

**Generating the models.** Every photo is waist-up. A full-body model therefore needs two steps
per member:
1. An AI image edit that extends the member's own photo to a full-body, front or three-quarter
   view on a plain background. It keeps the face and clothing, and invents the legs and feet.
2. Image-to-3D on that image, which produces a textured GLB.

With Creative Claw (as of 2026-12-22), one member costs about 72 credits: 12 for the
`image/nano-banana-3` edit and 60 for the `3d/tripo-h3.1` model, or 120 for the `3d/meshy-7.5`
model instead. All 14 cost about 1,010 credits. Both steps upload the member's photo to a third
party, so each member's consent is required.

The hidden sides (back, legs, feet) are reconstructed, not known. The face is only as faithful
as one photo allows. For an exact likeness, use a photogrammetry capture or a body scan (40–80
photos around the person), compress the result with `gltfpack -cc -tc`, and aim for 10 MB or
less.

Performance: three.js loads only when the selected member has a model, in a separate chunk.
There is one WebGL context at a time, disposed on navigation. Rendering pauses when off-screen.

## Team and 3D model status
| # | Member | Role | Image (public/images/team) | 3D model |
|---|---|---|---|---|
| 1 | Raxmatullo B | Founder & CEO | raxmatullo.jpg | not generated |
| 2 | Xurshidbek B | ROP | Xurshidbek.JPEG | not generated |
| 3 | Muhammaddiyor A | SMM Manager | muhammaddiyor.jpg | not generated |
| 4 | Kamoliddin I | SMM Manager | kamoliddin.jpg | not generated |
| 5 | Iskandar Q | SMM Manager | iskandar.jpg | not generated |
| 6 | Muhammadqodir M | CEO | Muhammadqodir-M.jpg | not generated |
| 7 | Izzatbek R | SMM Manager | rahmonaliyev.png | not generated |
| 8 | Umarbek M | Frontend Developer | Umarbek.jpg | not generated |
| 9 | Omadbek T | Full Stack Developer | omadbek.jpg | not generated |
| 10 | Tohirbek X | Frontend Developer | tohirbek.png | not generated |
| 11 | Muhammadrizo D | Full Stack Developer | muhammadrizo.jpg | not generated |
| 12 | Fayzziyo X | Three.js Developer | Fayziyo.png | not generated |
| 13 | Abubakir E | SMM MUTXASISS | Abubakir.jpg | not generated |
| 14 | Samandar M | Mobile Programer | Samandar.jpg | not generated |

The images are byte-identical copies of the originals in `team/` (MD5-verified). Files not in
the list (avazbek.jpg, which is a saved HTML page, ulugbek.jpg, muhammadumar.jpg and the
rahmonaliyev duplicates) remain in `team/` and are not shown.

## Languages and themes

- Uzbek is the default; RU / EN via the header switch (also in the mobile menu). The choice
  persists (`localStorage` 'pd-lang') and switching keeps the current page.
- All interface text lives in `src/i18n/locales/*.js`; components call `t('key')`.
  `*word*` inside a string renders as the accent `<em>`.
- Real profile fields may be plain strings or per-language objects:
  `position: { uz: '…', ru: '…', en: '…' }`.
- Theme toggle in the header; persisted (`pd-theme`); applied before first paint.

## Adding real information
Each member's name, role and image come from `team` in `src/data/people.js`. All other profile
text (summary, biography) is sample content, marked as such on the page, until it is supplied.
