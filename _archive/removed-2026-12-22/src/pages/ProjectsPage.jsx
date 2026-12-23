import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import Portrait from '../components/media/Portrait.jsx';
import MemberStack from '../components/people/MemberStack.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SampleBadge from '../components/ui/SampleBadge.jsx';
import './pages.css';

export default function ProjectsPage() {
  const { t } = useI18n();
  usePageTitle(t('nav.projects'));
  const { hash } = useLocation();
  const { projects, activities, getPeopleByIds } = useDirectory();

  // Scroll to a project linked from a profile (/projects#id)
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal><p className="eyebrow">{t('projects.eyebrow')} <SampleBadge /></p></Reveal>
          <Reveal as="h1" className="display page-hero__title" delay={80}><Rich text={t('projects.title')} /></Reveal>
          <Reveal as="p" className="lead" delay={160}>{t('projects.lead')}</Reveal>
        </div>
      </section>

      <section className="projects">
        <div className="container">
          {projects.map((p) => {
            const members = getPeopleByIds(p.members);
            return (
              <Reveal as="article" key={p.id} id={p.id} className={`project ${hash === `#${p.id}` ? 'is-target' : ''}`}>
                <div className="project__visual" aria-hidden="true">
                  {members.slice(0, 3).map((m) => (
                    <Portrait key={m.id} person={m} ratio="3 / 4" sizes="(max-width: 860px) 33vw, 15vw" showPending={false} />
                  ))}
                </div>
                <div className="project__body">
                  <div className="project__meta">
                    <span className="project__index">{p.index}</span>
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                    <span className={`project__status project__status--${p.status}`}>{p.statusLabel}</span>
                  </div>
                  <h2 className="display project__title">{p.title}</h2>
                  <p className="project__summary">{p.summary}</p>
                  <div className="project__team">
                    <span className="eyebrow">{t('projects.team')}</span>
                    <MemberStack people={members} max={6} />
                    <span className="project__names">{members.map((m) => m.name).join(', ')}</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHeader eyebrow={t('projects.activitiesEyebrow')} title={<Rich text={t('projects.activitiesTitle')} />} aside={<SampleBadge label={t('projects.sampleActivities')} />} />
          <ol className="activities">
            {activities.map((a, i) => (
              <Reveal as="li" key={a.id} delay={i * 70} className="activity">
                <span className="activity__date">{a.date}</span>
                <span className="activity__type">{a.typeLabel}</span>
                <h3 className="activity__title">{a.title}</h3>
                <p className="activity__detail">{a.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
