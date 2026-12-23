import Reveal from './Reveal.jsx';
import './ui.css';

/** Eyebrow + display heading + optional intro, with an optional aside (e.g. a link). */
export default function SectionHeader({ eyebrow, title, intro, aside, align = 'split' }) {
  return (
    <Reveal className={`section-header section-header--${align}`}>
      <div className="section-header__main">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="display section-header__title">{title}</h2>
      </div>
      {(intro || aside) && (
        <div className="section-header__aside">
          {intro && <p className="lead">{intro}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}
