import { Link } from 'react-router-dom';
import Portrait from '../media/Portrait.jsx';
import { Arrow } from '../ui/ArrowLink.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './people.css';

/** Portrait card linking to a member's profile. */
export default function ProfileCard({ person, priority = false, showMeta = true }) {
  const { t } = useI18n();
  return (
    <Link to={`/people/${person.id}`} className="profile-card has-portrait-hover">
      <div className="profile-card__media">
        <Portrait person={person} priority={priority} sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 25vw" />
        <span className="profile-card__number">{person.number}</span>
        <span className="profile-card__cta">{t('common.viewProfile')} <Arrow /></span>
      </div>
      <div className="profile-card__body">
        <h3 className="profile-card__name">{person.name}</h3>
        {showMeta && (
          <p className="profile-card__meta">
            <span>{person.position}</span>
            {person.isSample('position') && <span className="profile-card__sample" title={t('common.sampleTitle')}>{t('common.sampleShort')}</span>}
          </p>
        )}
      </div>
    </Link>
  );
}
