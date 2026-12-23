import Reveal from '../ui/Reveal.jsx';
import SampleBadge from '../ui/SampleBadge.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './profile.css';

/** A titled block on the profile page; shows a sample marker when needed. */
export function ProfileSection({ index, title, sample, children, id }) {
  return (
    <Reveal as="section" className="profile-section" id={id} aria-labelledby={`${id}-title`}>
      <header className="profile-section__head">
        <span className="profile-section__index">{index}</span>
        <h2 className="profile-section__title" id={`${id}-title`}>{title}</h2>
        {sample && <SampleBadge />}
      </header>
      <div className="profile-section__body">{children}</div>
    </Reveal>
  );
}

export function Biography({ paragraphs }) {
  return (
    <div className="biography">
      {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    </div>
  );
}

export function ExperienceList({ items }) {
  return (
    <ol className="experience">
      {items.map((x, i) => (
        <li key={i} className="experience__item">
          <span className="experience__period">{x.period}</span>
          <div>
            <h3 className="experience__role">{x.role}</h3>
            <p className="experience__org">{x.org}</p>
            {x.summary && <p className="experience__summary">{x.summary}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SkillList({ skills }) {
  return (
    <ul className="skills">
      {skills.map((s, i) => (
        <li key={s}><span className="skills__num">{String(i + 1).padStart(2, '0')}</span>{s}</li>
      ))}
    </ul>
  );
}


export function AchievementList({ items }) {
  return (
    <ul className="achievements">
      {items.map((a, i) => (
        <li key={i} className="achievements__item">
          <span className="achievements__year">{a.year}</span>
          <div>
            <h3 className="achievements__title">{a.title}</h3>
            <p className="achievements__detail">{a.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

