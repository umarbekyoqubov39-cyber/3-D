/**
 * PROJECTS & ACTIVITIES — SAMPLE STRUCTURE ONLY.
 * Titles and texts come from `sample.projects` / `sample.activities` in the
 * locale files. `members` reference person ids and are assigned arbitrarily
 * for layout purposes; they do not describe real work.
 */
export const projects = [
  { id: 'platform', index: '01', practiceId: 'technology', year: '20XX', status: 'inprogress', members: ['fayziyo', 'iskandar', 'umarbek', 'muhammaddiyor'] },
  { id: 'programme', index: '02', practiceId: 'strategy', year: '20XX', status: 'completed', members: ['abubakir', 'xurshidbek', 'raxmatullo'] },
  { id: 'identity', index: '03', practiceId: 'design', year: '20XX', status: 'completed', members: ['muhammadqodir', 'samandar', 'tohirbek'] },
  { id: 'research', index: '04', practiceId: 'research', year: '20XX', status: 'inprogress', members: ['kamoliddin', 'muhammadrizo', 'rahmonaliyev', 'omadbek'] },
  { id: 'operations', index: '05', practiceId: 'operations', year: '20XX', status: 'planned', members: ['muhammadumar', 'ulugbek', 'avazbek'] },
];

export const activities = [
  { id: 'event', type: 'event' },
  { id: 'workshop', type: 'workshop' },
  { id: 'publication', type: 'publication' },
  { id: 'partnership', type: 'partnership' },
];
