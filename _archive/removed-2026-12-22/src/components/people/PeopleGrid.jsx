import ProfileCard from './ProfileCard.jsx';
import Reveal from '../ui/Reveal.jsx';
import './people.css';

export default function PeopleGrid({ people, columns = 'auto', priorityCount = 0 }) {
  return (
    <ul className={`people-grid people-grid--${columns}`}>
      {people.map((person, i) => (
        <Reveal as="li" key={person.id} delay={(i % 4) * 80}>
          <ProfileCard person={person} priority={i < priorityCount} />
        </Reveal>
      ))}
    </ul>
  );
}
