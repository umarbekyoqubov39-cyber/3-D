import Portrait from '../media/Portrait.jsx';
import './stage.css';

/** Shown while the 3D scene loads, and as the 2D fallback. */
export default function StagePoster({ person, message, loading = false }) {
  return (
    <div className={`stage-poster ${loading ? 'is-loading' : ''}`}>
      <div className="stage-poster__frame" style={{ '--ar': person.portrait ? person.portrait.width / person.portrait.height : 0.8 }}>
        <Portrait person={person} ratio="natural" priority sizes="(max-width: 960px) 90vw, 40vw" />
      </div>
      {message && (
        <p className="stage-poster__message" role={loading ? 'status' : 'note'}>
          {loading && <span className="stage-poster__bar" aria-hidden="true" />}
          {message}
        </p>
      )}
    </div>
  );
}
