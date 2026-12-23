import { Link } from 'react-router-dom';
import Portrait from '../media/Portrait.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './people.css';

/**
 * Overlapping circular portraits for a group of members.
 * Set `linked={false}` when the stack sits inside another link.
 */
export default function MemberStack({ people, max = 5, linked = true }) {
  const { t } = useI18n();
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <ul className="member-stack" aria-label={`${t('common.members')}: ${people.map((p) => p.name).join(', ')}`}>
      {shown.map((p) => {
        const inner = <Portrait person={p} ratio="1 / 1" sizes="48px" showPending={false} />;
        return (
          <li key={p.id}>
            {linked
              ? <Link to={`/people/${p.id}`} className="member-stack__item" title={p.name}>{inner}</Link>
              : <span className="member-stack__item" title={p.name}>{inner}</span>}
          </li>
        );
      })}
      {rest > 0 && <li className="member-stack__more">+{rest}</li>}
    </ul>
  );
}
