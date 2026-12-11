export const motionStorageKey = 'portfolio-motion';
export const motionChangeEvent = 'portfolio-motion-change';

// Run before hydration so saved preferences also apply to the opening animation.
export const motionBootstrap = `(()=>{let p;try{p=localStorage.getItem('portfolio-motion')}catch{}const r=p==='reduce'||(p!=='full'&&matchMedia('(prefers-reduced-motion: reduce)').matches);document.documentElement.dataset.motion=r?'reduce':'full';document.documentElement.dataset.scrollBehavior=r?'auto':'smooth'})()`;

export function reducedMotion() {
  if (typeof window === 'undefined') return false;
  const preference = document.documentElement.dataset.motion;
  return preference ? preference === 'reduce' : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function applyPreference(preference) {
  const reduce = preference === 'reduce' || (preference !== 'full' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  document.documentElement.dataset.motion = reduce ? 'reduce' : 'full';
  document.documentElement.dataset.scrollBehavior = reduce ? 'auto' : 'smooth';
  window.dispatchEvent(new Event(motionChangeEvent));
}

export function setReducedMotion(reduce) {
  const preference = reduce ? 'reduce' : 'full';
  try { window.localStorage.setItem(motionStorageKey, preference); } catch { /* Session preference still works. */ }
  applyPreference(preference);
}

export function subscribeMotion(callback) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  function synchronize() {
    let preference;
    try { preference = window.localStorage.getItem(motionStorageKey); } catch { return; }
    applyPreference(preference);
  }
  function onStorage(event) {
    if (event.key === motionStorageKey || event.key === null) synchronize();
  }
  window.addEventListener(motionChangeEvent, callback);
  window.addEventListener('storage', onStorage);
  media.addEventListener('change', synchronize);
  return () => {
    window.removeEventListener(motionChangeEvent, callback);
    window.removeEventListener('storage', onStorage);
    media.removeEventListener('change', synchronize);
  };
}
