import { lazy, Suspense, useEffect, useState } from 'react';

const MinecraftCharacter = lazy(() =>
  import('./MinecraftCharacter').then((m) => ({ default: m.MinecraftCharacter }))
);

interface MinecraftGreeterProps {
  username: string;
  skinUrl: string;
  capeUrl: string;
}

interface SpawnSpot {
  side: 'left' | 'right';
  bottomPx: number;
}

function randomSpot(): SpawnSpot {
  const side = Math.random() < 0.5 ? 'left' : 'right';
  const bottomPx = 16 + Math.floor(Math.random() * 140);
  return { side, bottomPx };
}

export function MinecraftGreeter({ username, skinUrl, capeUrl }: MinecraftGreeterProps) {
  const [visible, setVisible] = useState(false);
  const [spot, setSpot] = useState<SpawnSpot>(() => randomSpot());

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let hideTimer = 0;
    const triggerAppearance = () => {
      setSpot(randomSpot());
      setVisible(true);
      hideTimer = window.setTimeout(() => setVisible(false), 5800);
    };

    const firstTimer = window.setTimeout(triggerAppearance, 1800);
    const interval = window.setInterval(triggerAppearance, 17000);

    return () => {
      window.clearTimeout(firstTimer);
      window.clearTimeout(hideTimer);
      window.clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <aside
      className={`mc-greeter mc-greeter--${spot.side}`}
      style={{ bottom: `${spot.bottomPx}px` }}
      aria-label={`${username} đang vẫy chào`}
    >
      <div className="mc-greeter__bubble">{username} · Hi!</div>
      <div className="mc-greeter__stage">
        <Suspense fallback={null}>
          <MinecraftCharacter skinUrl={skinUrl} capeUrl={capeUrl} side={spot.side} />
        </Suspense>
      </div>
    </aside>
  );
}
