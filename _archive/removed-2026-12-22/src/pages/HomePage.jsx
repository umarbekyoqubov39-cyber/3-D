import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import Portrait from '../components/media/Portrait.jsx';
import PeopleGrid from '../components/people/PeopleGrid.jsx';
import NameIndex from '../components/people/NameIndex.jsx';
import MemberStack from '../components/people/MemberStack.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import ArrowLink, { Arrow } from '../components/ui/ArrowLink.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SampleBadge from '../components/ui/SampleBadge.jsx';
import './pages.css';

/** Splits portraits into N columns for the hero mosaic. */
function toColumns(list, n) {
  const cols = Array.from({ length: n }, () => []);
  list.forEach((item, i) => cols[i % n].push(item));
  return cols;
}

export default function HomePage() {
  usePageTitle();
  const { t } = useI18n();
  const { people, withPortraits, projects, practices, getPeopleByIds } = useDirectory();
  const columns = toColumns(withPortraits, 3);
  const featured = withPortraits.slice(0, 8);
  const vars = { name: site.name, count: people.length, descriptor: t('site.descriptor') };

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="home-hero">
        <div className="container home-hero__inner">
          <div className="home-hero__copy">
            <p className="eyebrow home-hero__eyebrow">{t('home.eyebrow', vars)}</p>
            <h1 className="display home-hero__title"><Rich text={t('home.title')} /></h1>
            <p className="lead">{t('home.lead', vars)}</p>
            <div className="home-hero__actions">
              <ArrowLink to="/people" variant="button">{t('home.ctaMembers')}</ArrowLink>
              <ArrowLink to="/about">{t('home.ctaAbout', vars)}</ArrowLink>
            </div>
          </div>

          <div className="home-hero__mosaic" aria-hidden="true">
            {columns.map((col, c) => (
              <div key={c} className={`mosaic-col mosaic-col--${c}`}>
                <div className="mosaic-col__track">
                  {[...col, ...col].map((p, i) => (
                    <div key={`${p.id}-${i}`} className="mosaic-col__item">
                      <Portrait person={p} priority={i < 2} sizes="(max-width: 860px) 33vw, 16vw" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="container home-hero__foot">
          <span>{t('home.scroll')}</span>
          <span className="home-hero__line" />
        </div>
      </section>

      {/* ---------- Figures ---------- */}
      <section className="figures">
        <div className="container figures__grid">
          <Reveal className="figure"><span className="figure__value">{people.length}</span><span className="figure__label">{t('home.figMembers')}</span></Reveal>
          <Reveal className="figure" delay={80}><span className="figure__value">{practices.length}</span><span className="figure__label">{t('home.figPractices')} <SampleBadge compact /></span></Reveal>
          <Reveal className="figure" delay={160}><span className="figure__value">{projects.length}</span><span className="figure__label">{t('home.figProjects')} <SampleBadge compact /></span></Reveal>
          <Reveal className="figure" delay={240}><span className="figure__value">{site.established}</span><span className="figure__label">{t('home.figEstablished')} <SampleBadge compact /></span></Reveal>
        </div>
      </section>

      {/* ---------- Statement ---------- */}
      <section className="section section--paper statement">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t('home.perspective')} <SampleBadge /></p>
          </Reveal>
          <Reveal as="p" className="display statement__text" delay={100}>
            <Rich text={t('home.statement')} />
          </Reveal>
          <Reveal className="statement__foot" delay={200}>
            <MemberStack people={withPortraits.slice(0, 6)} max={6} />
            <ArrowLink to="/about" variant="button">{t('home.ourStory')}</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* ---------- Featured members ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('home.membersEyebrow')}
            title={<Rich text={t('home.membersTitle', vars)} />}
            intro={t('home.membersIntro')}
            aside={<ArrowLink to="/people">{t('home.allMembers', vars)}</ArrowLink>}
          />
          <PeopleGrid people={featured} />
        </div>
      </section>

      {/* ---------- Name index ---------- */}
      <section className="section section--raised">
        <div className="container">
          <Reveal className="index-head">
            <p className="eyebrow">{t('home.indexEyebrow')}</p>
            <p className="index-head__hint">{t('home.indexHint')}</p>
          </Reveal>
          <Reveal delay={100}>
            <NameIndex people={people} />
          </Reveal>
        </div>
      </section>

      {/* ---------- Projects teaser ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('home.projectsEyebrow')}
            title={<Rich text={t('home.projectsTitle')} />}
            intro={t('home.projectsIntro')}
            aside={<SampleBadge label={t('home.sampleProjects')} />}
          />
          <ul className="project-teasers">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 80}>
                <Link to={`/projects#${p.id}`} className="project-teaser">
                  <span className="project-teaser__index">{p.index}</span>
                  <span className="project-teaser__title">{p.title}</span>
                  <span className="project-teaser__cat">{p.category}</span>
                  <MemberStack people={getPeopleByIds(p.members)} max={4} linked={false} />
                  <Arrow />
                </Link>
              </Reveal>
            ))}
          </ul>
          <Reveal className="center-action">
            <ArrowLink to="/projects" variant="button">{t('home.allProjects')}</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section className="closing">
        <div className="container closing__inner">
          <Reveal as="h2" className="display closing__title">
            <Rich text={t('home.closing')} />
          </Reveal>
          <Reveal delay={120}>
            <ArrowLink to="/people" variant="button">{t('home.browseAll')}</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
