import { Link } from 'react-router-dom';
import './ui.css';

/** Text link with an animated arrow; `variant="button"` renders an outlined button. */
export default function ArrowLink({ to, children, variant = 'link', direction = 'right', className = '', ...rest }) {
  return (
    <Link to={to} className={`arrow-link arrow-link--${variant} arrow-link--${direction} ${className}`} {...rest}>
      {direction === 'left' && <Arrow />}
      <span>{children}</span>
      {direction === 'right' && <Arrow />}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" width="22" height="10" viewBox="0 0 22 10" aria-hidden="true">
      <path d="M0 5h20M16 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
