import { Link, useParams } from 'react-router-dom';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import ModelStage from '../components/three/ModelStage.jsx';
import Portrait from '../components/media/Portrait.jsx';
import PeopleGrid from '../components/people/PeopleGrid.jsx';
import ProfileCard from '../components/people/ProfileCard.jsx';
import {
  ProfileSection, Biography, ExperienceList, SkillList, ProjectLinks, AchievementList, InternalPanel,
} from '../components/people/ProfileDetails.jsx';
import ArrowLink, { Arrow } from '../components/ui/ArrowLink.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SampleBadge from '../components/ui/SampleBadge.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import './pages.css';
import './profile-exhibit.css';

const SECTIONS = ['biography', 'skills', 'experience', 'projects', 'achievements', 'internal'];

/**
 * Individual profile as a digital exhibition:
 * a sticky interactive 3D stage on the left, information on the right,
 * then related people and the rest of the directory below.
 */
export default function ProfilePage() {
  const { id } = useParams();
  const { t } = useI18n();
  const dir = useDirectory();
  const person = dir.getPerson(id);
  usePageTitle(person ? person.name : '404');
  if (!person) return <NotFoundPage />;

  const { prev, next } = dir.getNeighbours(person.id);
  const projects = dir.getProjectsForPerson(person.id);
  const related = dir.getRelated(person.id, 4);
  const relatedIds = new Set(related.map((p) => p.id));
  const others = dir.people.filter((p) => p.id !== person.id && !relatedIds.has(p.id));

  const facts = [
    ['occupation', person.occupation],
    ['specialization', person.specialization],
    ['practice', person.practice],
    ['memberSince', person.memberSince],
  ];

  return (
    <>
      <article className="exhibit" key={person.id}>
        <div className="container exhibit__layout">
          {/* ---------- 3D stage ---------- */}
          <div className="exhibit__stage">
            <ModelStage person={person} />
          </div>

          {/* ---------- Information ---------- */}
          <div className="exhibit__info">
            <header className="exhibit__head">
              <Reveal className="exhibit__topbar">
                <div className="exhibit__crumbs">
                  <Link to="/people">{t('profile.people')}</Link>
                  <span aria-hidden="true">/</span>
                  <span>{t('profile.number', { n: person.number })}</span>
                </div>
                <nav className="exhibit__step" aria-label={t('profile.others')}>
                  <Link to={`/people/${prev.id}`} title={prev.name}><span className="exhibit__step-back"><Arrow /></span>{t('profile.previous')}</Link>
                  <Link to={`/people/${next.id}`} title={next.name}>{t('profile.next')}<Arrow /></Link>
                </nav>
              </Reveal>
              <Reveal as="h1" className="display exhibit__name" delay={60}>{person.name}</Reveal>
              <Reveal className="exhibit__position" delay={120}>
                <span>{person.position}</span>
                {person.isSample('position') && <SampleBadge />}
              </Reveal>
              <Reveal as="p" className="exhibit__summary" delay={180}>{person.summary}</Reveal>
              {person.portraitIssue && <p className="exhibit__note">{t('profile.portraitToBeSupplied')}</p>}

              <Reveal as="dl" className="exhibit__facts" delay={240}>
                {facts.map(([key, value]) => (
                  <div key={key}>
                    <dt>{t(`profile.${key}`)}{person.isSample(key) && <SampleBadge compact />}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </Reveal>

              <Reveal as="nav" className="exhibit__toc" aria-label={t('profile.sectionsNav')} delay={300}>
                {SECTIONS.map((s, i) => (
                  <a key={s} href={`#${s}`}><span>0{i + 1}</span>{t(`profile.${s}`)}</a>
                ))}
              </Reveal>
            </header>

            <div className="exhibit__sections">
              <ProfileSection index="01" id="biography" title={t('profile.biography')} sample={person.isSample('bio')}>
                <Biography paragraphs={person.bio} />
              </ProfileSection>
              <ProfileSection index="02" id="skills" title={t('profile.skills')} sample={person.isSample('skills')}>
                <SkillList skills={person.skills} />
              </ProfileSection>
              <ProfileSection index="03" id="experience" title={t('profile.experience')} sample={person.isSample('experience')}>
                <ExperienceList items={person.experience} />
              </ProfileSection>
              <ProfileSection index="04" id="projects" title={t('profile.projects')} sample>
                <ProjectLinks projects={projects} />
              </ProfileSection>
              <ProfileSection index="05" id="achievements" title={t('profile.achievements')} sample={person.isSample('achievements')}>
                <AchievementList items={person.achievements} />
              </ProfileSection>
              <ProfileSection index="06" id="internal" title={t('profile.internal')} sample={person.isSample('internal')}>
                <InternalPanel data={person.internal} />
              </ProfileSection>
            </div>
          </div>
        </div>
      </article>

      {/* ---------- Previous / next ---------- */}
      <nav className="pager container" aria-label={t('profile.others')}>
        <Link to={`/people/${prev.id}`} className="pager__link pager__link--prev has-portrait-hover">
          <Portrait person={prev} ratio="1 / 1" sizes="80px" className="pager__thumb" showPending={false} />
          <span className="pager__text">
            <span className="pager__label">{t('profile.previous')}</span>
            <span className="pager__name">{prev.name}</span>
          </span>
        </Link>
        <Link to={`/people/${next.id}`} className="pager__link pager__link--next has-portrait-hover">
          <span className="pager__text">
            <span className="pager__label">{t('profile.next')} <Arrow /></span>
            <span className="pager__name">{next.name}</span>
          </span>
          <Portrait person={next} ratio="1 / 1" sizes="80px" className="pager__thumb" showPending={false} />
        </Link>
      </nav>

      {/* ---------- Related profiles ---------- */}
      <section className="section section--raised">
        <div className="container">
          <div className="related-head">
            <div>
              <h2 className="display related-head__title"><Rich text={t('profile.related')} /></h2>
              <p className="related-head__intro">{t('profile.relatedIntro')}</p>
            </div>
            <ArrowLink to="/people">{t('profile.fullDirectory')}</ArrowLink>
          </div>
          <PeopleGrid key={person.id} people={related} />
        </div>
      </section>

      {/* ---------- Everyone else (horizontal rail) ---------- */}
      <section className="section rail-section">
        <div className="container">
          <div className="related-head">
            <h2 className="display related-head__title"><Rich text={t('profile.more')} /></h2>
            <span className="rail-count">{others.length}</span>
          </div>
        </div>
        <ul className="rail" aria-label={t('profile.others')}>
          {others.map((p) => (
            <li key={p.id} className="rail__item"><ProfileCard person={p} /></li>
          ))}
        </ul>
      </section>
    </>
  );
}
