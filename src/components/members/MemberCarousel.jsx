import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Portrait from '../media/Portrait.jsx';
import './MemberCarousel.css';

const SPEED = 36; // px per second
const TOUCH_RESUME_MS = 2500;

/** Distance between an item and its copy = one full loop. */
function loopWidth(el) {
  const items = el.querySelectorAll('.carousel__item');
  const n = items.length / 2;
  return n >= 1 ? items[n].offsetLeft - items[0].offsetLeft : 0;
}

/**
 * Pause state is read from the live DOM every frame, never kept in flags.
 * Flags set by focus/blur or pointerenter/leave get stuck: the link that was
 * clicked is removed from the carousel when its member becomes the selected
 * one, and a removed element never fires blur; the page also scrolls to the
 * top under a still pointer, so pointerleave never fires either.
 */
function isPaused(el, touchUntil, now) {
  if (document.hidden || now < touchUntil) return true;
  if (el.matches(':hover')) return true;
  const active = document.activeElement;
  return Boolean(active && active !== document.body && el.contains(active) && active.matches(':focus-visible'));
}

/**
 * Horizontal carousel of members. Scrolls continuously along X and pauses
 * while the mouse is over it, while a finger is on it (and briefly after)
 * and while it has keyboard focus. It is an ordinary scroll container, so
 * trackpads, Shift + wheel, the scrollbar and touch swipes all work. The list
 * is rendered twice for a seamless loop; the copy is hidden from assistive
 * technology and the tab order. The component stays mounted across member
 * changes, so the animation never restarts or stops on selection.
 */
export default function MemberCarousel({ people, label }) {
  const ref = useRef(null);
  const touchUntil = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const loop = loopWidth(el);
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // follow manual scrolling
      if (loop > 0 && !isPaused(el, touchUntil.current, now)) {
        pos += SPEED * dt;
        if (pos >= loop) pos -= loop;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Keep manual scrolling inside the loop in both directions.
  const onScroll = () => {
    const el = ref.current;
    const loop = loopWidth(el);
    if (!loop) return;
    if (el.scrollLeft >= loop) el.scrollLeft -= loop;
    else if (el.scrollLeft <= 0) el.scrollLeft += loop;
  };

  const holdForTouch = () => { touchUntil.current = performance.now() + TOUCH_RESUME_MS; };

  const items = (copy) => people.map((p) => (
    <li key={`${copy}-${p.id}`} className="carousel__item" aria-hidden={copy ? true : undefined}>
      <Link to={`/people/${p.id}`} className="carousel__link has-portrait-hover" tabIndex={copy ? -1 : undefined}>
        <Portrait person={p} ratio="3 / 4" sizes="(max-width: 700px) 42vw, 220px" showPending={false} />
        <span className="carousel__name">{p.name}</span>
        <span className="carousel__role">{p.position}</span>
      </Link>
    </li>
  ));

  return (
    <div
      ref={ref}
      className="carousel"
      role="region"
      aria-label={label}
      onScroll={onScroll}
      onTouchStart={holdForTouch}
      onTouchMove={holdForTouch}
      onTouchEnd={holdForTouch}
    >
      <ul className="carousel__track">
        {items(0)}
        {items(1)}
      </ul>
    </div>
  );
}
