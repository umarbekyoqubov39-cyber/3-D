import { lazy, Suspense, useState } from 'react';
import StagePoster from './StagePoster.jsx';
import { isWebGLAvailable, prefersSaveData } from './webgl.js';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './stage.css';

// three.js and the viewer live in their own chunk, fetched only when a
// member has a 3D model.
const PersonViewer = lazy(() => import('./PersonViewer.jsx'));

/**
 * Stage for the selected member.
 * - With a full-body model (person.model, a GLB file): interactive 3D viewer
 *   rotating around the vertical axis, with a 3D / Photo switch.
 * - Without one: the original photograph, unaltered, and a note saying the
 *   3D model is not available yet. Nothing is faked as 3D.
 */
export default function ModelStage({ person }) {
  const { t } = useI18n();
  const [supported] = useState(isWebGLAvailable);
  const hasModel = Boolean(person.model);
  const [mode, setMode] = useState(() => (hasModel && supported && !prefersSaveData() ? '3d' : 'photo'));
  const [failed, setFailed] = useState(false);

  const show3d = hasModel && mode === '3d' && supported && !failed;
  const message = !hasModel ? null : !supported ? t('viewer.noWebgl') : failed ? t('viewer.error') : null;

  return (
    <figure className="stage">
      <div className="stage__viewport">
        {show3d ? (
          <Suspense fallback={<StagePoster person={person} loading message={t('viewer.loading')} />}>
            <PersonViewer key={person.id} person={person} onError={() => setFailed(true)} />
          </Suspense>
        ) : (
          <StagePoster person={person} message={message} />
        )}

        {hasModel && supported && !failed && (
          <div className="stage__mode" role="group" aria-label={t('viewer.mode')}>
            <button type="button" className={mode === '3d' ? 'is-active' : ''} aria-pressed={mode === '3d'} onClick={() => setMode('3d')}>{t('viewer.modeStage')}</button>
            <button type="button" className={mode === 'photo' ? 'is-active' : ''} aria-pressed={mode === 'photo'} onClick={() => setMode('photo')}>{t('viewer.modePhoto')}</button>
          </div>
        )}
      </div>
      {!hasModel && <figcaption className="stage__caption">{t('viewer.noModel')}</figcaption>}
    </figure>
  );
}
