import './ui.css';

export default function Tag({ children, active = false, as: El = 'span', ...rest }) {
  return <El className={`tag ${active ? 'is-active' : ''}`} {...rest}>{children}</El>;
}
