/**
 * Directory data access. Pages read people only through this module, so the
 * source can later move to an API without touching components.
 * Data is built per language and cached.
 */
import { useMemo } from 'react';
import { team } from '../data/people.js';

/** Team entry → the person shape used by components. */
function fromTeam(m) {
  return {
    id: m.id,
    name: m.name,
    portrait: { src: m.image, ...m.photo },
    profile: { position: m.role },
    model: m.model3D ? { src: m.model3D, height: 1.8 } : null,
  };
}
const rawPeople = team.map(fromTeam);
import { createSampleProfile } from '../data/sampleContent.js';
import { useI18n, localize } from '../i18n/I18nProvider.jsx';

const FIELDS = [
  'practiceId', 'practice', 'position', 'occupation', 'specialization', 'location', 'memberSince',
  'summary', 'bio', 'experience', 'skills', 'achievements', 'internal',
];

function initialsOf(name) {
  return name.replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

function buildPerson(person, index, lang) {
  const sample = createSampleProfile(person, index, lang);
  const real = person.profile || {};
  const profile = {};
  const sampleFields = new Set();
  for (const key of FIELDS) {
    const value = localize(real[key], lang);
    if (value !== undefined && value !== null) profile[key] = value;
    else { profile[key] = sample[key]; sampleFields.add(key); }
  }
  return {
    ...person,
    ...profile,
    name: localize(person.name, lang),
    model: person.model || null,
    initials: initialsOf(localize(person.name, lang)),
    number: String(index + 1).padStart(2, '0'),
    sampleFields,
    isSample: (field) => sampleFields.has(field),
  };
}

const cache = {};
function build(lang) {
  if (cache[lang]) return cache[lang];
  const people = rawPeople.map((p, i) => buildPerson(p, i, lang));
  const byId = new Map(people.map((p) => [p.id, p]));
  cache[lang] = { people, byId };
  return cache[lang];
}

/** Language-aware directory API for components. */
export function useDirectory() {
  const { lang } = useI18n();
  return useMemo(() => {
    const d = build(lang);
    const getPerson = (id) => d.byId.get(id) || null;
    return {
      people: d.people,
      withPortraits: d.people.filter((p) => p.portrait),
      getPerson,
    };
  }, [lang]);
}
