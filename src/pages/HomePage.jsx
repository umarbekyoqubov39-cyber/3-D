import { site } from '../data/site.js';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import Portrait from '../components/media/Portrait.jsx';
import ArrowLink from '../components/ui/ArrowLink.jsx';
import './home.css';

const VISIBLE = 7; // portraits in the composition (3 on phones, via CSS)

/** Picks VISIBLE portraits with the featured member in the centre. */
function composition(list, centreId) {
  const centre = list.find((p) => p.id === centreId) || list[0];
  const rest = list.filter((p) => p !== centre);
  const half = Math.floor(VISIBLE / 2);
  return [...rest.slice(0, half), centre, ...rest.slice(half, VISIBLE - 1)];
}

/** Home: one hero — logo (header), members visual, heading, one button. */
export default function HomePage() {
  usePageTitle();
  const { t } = useI18n();
  const { withPortraits } = useDirectory();
  const faces = composition(withPortraits, site.defaultMemberId);
  const mid = Math.floor(faces.length / 2);

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__faces" aria-hidden="true">
          {faces.map((p, i) => (
            <div key={p.id} className="hero__face" style={{ '--d': Math.abs(i - mid) }}>
              <Portrait person={p} ratio="3 / 4" priority={Math.abs(i - mid) < 2} sizes="(max-width: 700px) 22vw, 14vw" showPending={false} />
            </div>
          ))}
        </div>
        <h1 className="display hero__title"><Rich text={t('home.title')} /></h1>
        <ArrowLink to="/people" variant="button" className="hero__cta">{t('home.cta')}</ArrowLink>
      </div>
    </section>
  );
}
