/** Lightweight capability checks — kept out of the three.js chunk. */
export function isWebGLAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export function prefersReducedMotion() {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Data-saver users start in photo mode (3D can still be opened manually). */
export function prefersSaveData() {
  return !!navigator.connection?.saveData;
}
