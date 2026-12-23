import { useMemo } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { site } from '../data/site.js';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import ModelStage from '../components/three/ModelStage.jsx';
import MemberCarousel from '../components/members/MemberCarousel.jsx';
import { ProfileSection, Biography } from '../components/people/ProfileDetails.jsx';
import SampleBadge from '../components/ui/SampleBadge.jsx';
import './members.css';

/**
 * Members: the selected member with the 3D stage as the central element,
 * name / role on one side and biography on the other; below, a carousel of
 * everyone else. /people opens the default member; /people/:id that member.
 * The carousel stays mounted when the member changes.
 */
export default function MembersPage() {
  const { id = site.defaultMemberId } = useParams();
  const { t } = useI18n();
  const { people, getPerson } = useDirectory();
  const person = getPerson(id);
  const others = useMemo(() => people.filter((p) => p.id !== id), [people, id]);
  usePageTitle(person?.name);
  if (!person) return <Navigate to="/people" replace />;

  return (
    <>
      <article className="member">
        <div className="container member__layout">
          <header className="member__head">
            <p className="member__number">{t('profile.people')} · {t('profile.number', { n: person.number })}</p>
            <h1 className="display member__name">{person.name}</h1>
            <p className="member__position">
              <span>{person.position}</span>
              {person.isSample('position') && <SampleBadge />}
            </p>
            <p className="member__summary">{person.summary}</p>
          </header>

          <div className="member__stage">
            <ModelStage key={person.id} person={person} />
          </div>

          <div className="member__sections">
            <ProfileSection index="01" id="biography" title={t('profile.biography')} sample={person.isSample('bio')}>
              <Biography paragraphs={person.bio} />
            </ProfileSection>
          </div>
        </div>
      </article>

      <section className="member-carousel" aria-labelledby="carousel-title">
        <div className="container">
          <h2 id="carousel-title" className="member-carousel__title">{t('profile.carousel')}</h2>
          <MemberCarousel people={others} label={t('profile.carousel')} />
        </div>
      </section>
    </>
  );
}
