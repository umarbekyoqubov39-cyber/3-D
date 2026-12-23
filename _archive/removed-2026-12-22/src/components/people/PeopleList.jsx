import { Link } from 'react-router-dom';
import Portrait from '../media/Portrait.jsx';
import { Arrow } from '../ui/ArrowLink.jsx';
import './people.css';

/** Compact, table-like list view of members. */
export default function PeopleList({ people }) {
  return (
    <ul className="people-list">
      {people.map((person) => (
        <li key={person.id}>
          <Link to={`/people/${person.id}`} className="people-list__row has-portrait-hover">
            <span className="people-list__num">{person.number}</span>
            <Portrait person={person} ratio="1 / 1" className="people-list__thumb" sizes="64px" showPending={false} />
            <span className="people-list__name">{person.name}</span>
            <span className="people-list__position">{person.position}</span>
            <span className="people-list__practice">{person.practice}</span>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}
