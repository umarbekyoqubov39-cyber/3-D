import { site } from '../data/site.js';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import Portrait from '../components/media/Portrait.jsx';
import PeopleGrid from '../components/people/PeopleGrid.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import ArrowLink from '../components/ui/ArrowLink.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SampleBadge from '../components/ui/SampleBadge.jsx';
import './pages.css';

export default function AboutPage() {
  const { t } = useI18n();
  usePageTitle(t('nav.about'));
  const { people, withPortraits } = useDirectory();
  const vars = { name: site.name, count: people.length };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal><p className="eyebrow">{t('about.eyebrow')} <SampleBadge /></p></Reveal>
          <Reveal as="h1" className="display page-hero__title" delay={80}><Rich text={t('about.title')} /></Reveal>
          <Reveal as="p" className="lead" delay={160}>{t('about.mission')}</Reveal>
        </div>
      </section>

      <section className="about-band" aria-hidden="true">
        {withPortraits.slice(0, 6).map((p, i) => (
          <Reveal key={p.id} className="about-band__item" delay={i * 70}>
            <Portrait person={p} ratio="3 / 4" sizes="17vw" />
          </Reveal>
        ))}
      </section>

      <section className="section">
        <div className="container about-intro">
          <Reveal className="about-intro__label"><p className="eyebrow">{t('about.whoWeAre')}</p></Reveal>
          <div className="about-intro__text">
            {t('about.intro').map((text, i) => (
              <Reveal as="p" key={i} delay={i * 100} className={i === 0 ? 'about-intro__first' : ''}>{text}</Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHeader eyebrow={t('about.principlesEyebrow')} title={<Rich text={t('about.principlesTitle')} />} aside={<SampleBadge label={t('about.samplePrinciples')} />} />
          <ol className="principles">
            {t('about.principles').map((p, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="principle">
                <span className="principle__num">0{i + 1}</span>
                <h3 className="principle__title">{p.title}</h3>
                <p className="principle__text">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow={t('about.historyEyebrow')} title={<Rich text={t('about.historyTitle')} />} aside={<SampleBadge label={t('about.sampleMilestones')} />} />
          <ol className="timeline">
            {t('about.milestones').map((text, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="timeline__item">
                <span className="timeline__year">20XX</span>
                <p>{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--raised">
        <div className="container">
          <SectionHeader eyebrow={t('about.allMembers', vars)} title={<Rich text={t('about.peopleTitle', vars)} />} intro={t('about.peopleIntro')} />
          <PeopleGrid people={people} />
          <Reveal className="center-action">
            <ArrowLink to="/people" variant="button">{t('about.openDirectory')}</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
