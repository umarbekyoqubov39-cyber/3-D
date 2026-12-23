/**
 * SAMPLE CONTENT — placeholder only, generated per language.
 *
 * Nothing here describes the real people. Texts live in the `sample` block
 * of each locale file (src/i18n/locales/*.js). Every value produced here is
 * flagged as sample in the UI. Real values in people.js always win.
 */
import { translate, interpolate } from '../i18n/I18nProvider.jsx';

export const PRACTICES = ['strategy', 'technology', 'design', 'finance', 'operations', 'research', 'communications', 'legal'];
const POSITIONS = ['partner', 'principal', 'director', 'seniorAssociate', 'associate', 'lead'];

export function createSampleProfile(person, index, lang) {
  const s = (key, vars) => translate(lang, `sample.${key}`, vars);
  const practiceId = PRACTICES[index % PRACTICES.length];
  const practice = s(`practices.${practiceId}`);
  const position = s('positionFormat', { position: s(`positions.${POSITIONS[index % POSITIONS.length]}`), practice });
  const vars = { name: person.name, practice, position };

  return {
    practiceId,
    practice,
    position,
    occupation: s('occupation', vars),
    specialization: s(`specialisations.${practiceId}`),
    location: s('location'),
    memberSince: '20XX',
    summary: s('summary', vars),
    bio: s('bio').map((p) => interpolate(p, vars)),
    experience: s('experience').map((x) => ({ ...x, role: interpolate(x.role, vars) })),
    skills: s(`skills.${practiceId}`),
    achievements: s('achievements'),
    internal: {
      memberId: `3D-${String(index + 1).padStart(3, '0')}`,
      status: s('internalStatus'),
      team: s('internalTeam', vars),
      notes: s('internalNotes'),
    },
  };
}
