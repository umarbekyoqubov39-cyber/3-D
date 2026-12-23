import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Portrait from '../media/Portrait.jsx';
import './people.css';

/**
 * Editorial index of every member's name. On pointer devices, hovering a
 * name reveals that member's portrait following the cursor.
 */
export default function NameIndex({ people }) {
  const wrap = useRef(null);
  const preview = useRef(null);
  const [active, setActive] = useState(null);

  const onMove = (e) => {
    if (!wrap.current || !preview.current) return;
    const r = wrap.current.getBoundingClientRect();
    preview.current.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%)`;
  };

  return (
    <div className="name-index" ref={wrap} onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <ol className="name-index__list">
        {people.map((p) => (
          <li key={p.id}>
            <Link
              to={`/people/${p.id}`}
              className={`name-index__item ${active && active !== p.id ? 'is-dimmed' : ''}`}
              onPointerEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              onBlur={() => setActive(null)}
            >
              <sup className="name-index__num">{p.number}</sup>
              {p.name}
            </Link>
          </li>
        ))}
      </ol>
      <div className={`name-index__preview ${active ? 'is-active' : ''}`} ref={preview} aria-hidden="true">
        {people.map((p) => (
          <div key={p.id} className={`name-index__frame ${active === p.id ? 'is-current' : ''}`}>
            <Portrait person={p} sizes="260px" />
          </div>
        ))}
      </div>
    </div>
  );
}
