'use client';

import { useSyncExternalStore } from 'react';
import { reducedMotion, setReducedMotion, subscribeMotion } from './motion-preference';

export default function MotionToggle() {
  const reduce = useSyncExternalStore(subscribeMotion, reducedMotion, () => false);
  return (
    <button type="button" className="motion-toggle" aria-pressed={reduce} onClick={() => setReducedMotion(!reduce)}>
      Reduce motion <span aria-hidden="true">{reduce ? 'On' : 'Off'}</span>
    </button>
  );
}
