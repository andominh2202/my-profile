import type { PointerEvent } from 'react';

export function onBentoPointerMove(ev: PointerEvent<HTMLElement>) {
  const rect = ev.currentTarget.getBoundingClientRect();
  ev.currentTarget.style.setProperty('--mx', `${(ev.clientX - rect.left).toFixed(1)}px`);
  ev.currentTarget.style.setProperty('--my', `${(ev.clientY - rect.top).toFixed(1)}px`);
}
