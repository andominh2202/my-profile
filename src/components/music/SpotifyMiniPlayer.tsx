import { useEffect, useRef, useState } from 'react';
import { Disc3 } from 'lucide-react';

interface SpotifyMiniPlayerProps {
  playlistUrl: string;
}

interface SavedPlaybackState {
  uri: string;
  positionSec: number;
}

interface SpotifyController {
  play: () => void;
  seek: (seconds: number) => void;
  addListener: (
    event: string,
    cb: (ev: { data?: { playingURI?: string; position?: number; isPaused?: boolean } }) => void
  ) => void;
  destroy?: () => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: {
      createController: (
        el: HTMLElement,
        opts: { uri: string; width: string | number; height: string | number },
        cb: (controller: SpotifyController) => void
      ) => void;
    }) => void;
    __spotifyIframeApi?: {
      createController: (
        el: HTMLElement,
        opts: { uri: string; width: string | number; height: string | number },
        cb: (controller: SpotifyController) => void
      ) => void;
    };
  }
}

const STORAGE_KEY = 'nope-spotify-playback-v1';

function getDefaultPlaylistUri(url: string): string | null {
  try {
    const u = new URL(url);
    const match = u.pathname.match(/\/(playlist|track|album)\/([A-Za-z0-9]+)/);
    return match ? `spotify:${match[1]}:${match[2]}` : null;
  } catch {
    return null;
  }
}

function readSavedState(fallbackUri: string): SavedPlaybackState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { uri: fallbackUri, positionSec: 0 };
    const parsed = JSON.parse(raw) as Partial<SavedPlaybackState>;
    if (typeof parsed.uri === 'string' && parsed.uri.startsWith('spotify:')) {
      const pos = typeof parsed.positionSec === 'number' && parsed.positionSec >= 0 ? parsed.positionSec : 0;
      return { uri: parsed.uri, positionSec: pos };
    }
  } catch {
    // Ignore storage errors
  }
  return { uri: fallbackUri, positionSec: 0 };
}

function writeSavedState(state: SavedPlaybackState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function SpotifyMiniPlayer({ playlistUrl }: SpotifyMiniPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const latestStateRef = useRef<SavedPlaybackState>({ uri: '', positionSec: 0 });
  const pendingResumeRef = useRef(true);

  const defaultUri = getDefaultPlaylistUri(playlistUrl);

  useEffect(() => {
    if (!defaultUri) return;
    const saved = readSavedState(defaultUri);
    latestStateRef.current = saved;
    let mounted = true;
    let soughtOnce = false;

    const tryAutoplayAndSeek = (ctrl: SpotifyController) => {
      try {
        ctrl.play();
        if (!soughtOnce && saved.positionSec > 2) {
          soughtOnce = true;
          window.setTimeout(() => {
            try {
              ctrl.seek(saved.positionSec);
            } catch {
              // Ignore
            }
          }, 450);
        }
      } catch {
        // Browser autoplay policy may require user interaction
      }
    };

    const initController = (api: NonNullable<Window['__spotifyIframeApi']>) => {
      if (!mounted || !hostRef.current || controllerRef.current) return;
      api.createController(
        hostRef.current,
        { uri: saved.uri, width: '100%', height: 352 },
        (ctrl) => {
          if (!mounted) {
            ctrl.destroy?.();
            return;
          }
          controllerRef.current = ctrl;

          ctrl.addListener('playback_update', (ev) => {
            const d = ev.data;
            if (!d) return;
            if (typeof d.isPaused === 'boolean') setIsPlaying(!d.isPaused);
            const nextUri = typeof d.playingURI === 'string' && d.playingURI.startsWith('spotify:')
              ? d.playingURI
              : latestStateRef.current.uri;
            const nextPos = typeof d.position === 'number'
              ? Math.floor(d.position / 1000)
              : latestStateRef.current.positionSec;
            latestStateRef.current = { uri: nextUri, positionSec: nextPos };
            writeSavedState(latestStateRef.current);
          });

          tryAutoplayAndSeek(ctrl);
        }
      );
    };

    if (window.__spotifyIframeApi) {
      initController(window.__spotifyIframeApi);
    } else {
      window.onSpotifyIframeApiReady = (api) => {
        window.__spotifyIframeApi = api;
        initController(api);
      };
      if (!document.querySelector('script[data-spotify-iframe-api]')) {
        const script = document.createElement('script');
        script.src = 'https://open.spotify.com/embed/iframe-api/v1';
        script.async = true;
        script.dataset.spotifyIframeApi = '1';
        document.body.appendChild(script);
      }
    }

    const onFirstGesture = () => {
      if (!pendingResumeRef.current) return;
      pendingResumeRef.current = false;
      if (controllerRef.current) tryAutoplayAndSeek(controllerRef.current);
    };

    const onBeforeUnload = () => {
      if (latestStateRef.current.uri) {
        writeSavedState(latestStateRef.current);
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('beforeunload', onBeforeUnload);

    return () => {
      mounted = false;
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('beforeunload', onBeforeUnload);
      controllerRef.current?.destroy?.();
      controllerRef.current = null;
    };
  }, [defaultUri]);

  if (!defaultUri) return null;

  return (
    <aside
      className={`vinyl-player${expanded ? ' is-expanded' : ''}`}
      aria-label="Trình phát nhạc Spotify"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        className={`vinyl-disc is-spinning${isPlaying ? ' is-playing' : ''}`}
        onClick={() => {
          setExpanded((v) => !v);
          pendingResumeRef.current = false;
          try {
            controllerRef.current?.play();
          } catch {
            // Ignore
          }
        }}
        aria-label="Mở trình phát nhạc Spotify"
        aria-expanded={expanded}
      >
        <span className="vinyl-disc__center" aria-hidden="true">
          <Disc3 size={20} />
        </span>
      </button>

      <div className="vinyl-spotify-panel">
        <div ref={hostRef} className="vinyl-spotify-host" />
      </div>
    </aside>
  );
}
