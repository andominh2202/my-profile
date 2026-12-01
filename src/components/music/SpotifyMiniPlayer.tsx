import { useEffect, useRef, useState } from 'react';
import { Disc3, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { SPOTIFY_TRACKS } from '../../data/spotifyTracks';

interface SpotifyController {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  addListener: (event: string, cb: (ev: { data?: { isPaused?: boolean; position?: number; duration?: number } }) => void) => void;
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

function formatTime(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

export function SpotifyMiniPlayer() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(180000);
  const [expanded, setExpanded] = useState(false);
  const [seeking, setSeeking] = useState(false);

  const embedHostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const pendingAutoplayRef = useRef(true);
  const trackIndexRef = useRef(0);
  const tracks = SPOTIFY_TRACKS;
  const current = tracks[trackIndex] ?? tracks[0];

  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  useEffect(() => {
    if (!tracks.length) return;
    let mounted = true;

    const initController = (api: NonNullable<Window['__spotifyIframeApi']>) => {
      if (!mounted || !embedHostRef.current || controllerRef.current) return;
      api.createController(
        embedHostRef.current,
        { uri: tracks[0].uri, width: 250, height: 80 },
        (controller) => {
          if (!mounted) {
            controller.destroy?.();
            return;
          }
          controllerRef.current = controller;
          controller.addListener('playback_update', (ev) => {
            const d = ev.data;
            if (!d) return;
            if (typeof d.isPaused === 'boolean') setIsPlaying(!d.isPaused);
            if (typeof d.duration === 'number' && d.duration > 0) setDurationMs(d.duration);
            if (typeof d.position === 'number' && !seeking) setPositionMs(d.position);
          });
          // Attempt immediate autoplay on open
          try {
            controller.play();
          } catch {
            // Browser may require a first user gesture
          }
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
      if (!pendingAutoplayRef.current) return;
      pendingAutoplayRef.current = false;
      try {
        controllerRef.current?.play();
      } catch {
        // Ignore
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { once: true, passive: true });

    return () => {
      mounted = false;
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      controllerRef.current?.destroy?.();
      controllerRef.current = null;
    };
  }, [tracks]);

  if (!current) return null;

  const switchTrack = (nextIdx: number) => {
    const wrapped = (nextIdx + tracks.length) % tracks.length;
    setTrackIndex(wrapped);
    setPositionMs(0);
    pendingAutoplayRef.current = false;
    const ctrl = controllerRef.current;
    if (ctrl) {
      ctrl.loadUri(tracks[wrapped].uri);
      window.setTimeout(() => ctrl.play(), 120);
    }
  };

  const togglePlay = () => {
    pendingAutoplayRef.current = false;
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    if (isPlaying) {
      ctrl.pause();
    } else {
      ctrl.play();
    }
  };

  const handleSeekCommit = (valMs: number) => {
    setSeeking(false);
    setPositionMs(valMs);
    controllerRef.current?.seek(Math.floor(valMs / 1000));
  };

  return (
    <aside
      className={`vinyl-player${expanded ? ' is-expanded' : ''}`}
      aria-label="Trình phát nhạc Spotify"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="vinyl-embed-hidden" aria-hidden="true">
        <div ref={embedHostRef} />
      </div>

      <button
        type="button"
        className={`vinyl-disc${isPlaying ? ' is-spinning' : ''}`}
        onClick={() => setExpanded((v) => !v)}
        aria-label={`${current.title} — ${current.artist} (${isPlaying ? 'Đang phát' : 'Tạm dừng'})`}
        aria-expanded={expanded}
      >
        <span className="vinyl-disc__grooves" aria-hidden="true" />
        <span className="vinyl-disc__center" aria-hidden="true">
          <Disc3 size={18} />
        </span>
      </button>

      <div className="vinyl-panel">
        <div className="vinyl-panel__meta">
          <strong className="vinyl-panel__title">{current.title}</strong>
          <span className="vinyl-panel__artist">{current.artist}</span>
        </div>

        <div className="vinyl-panel__seek">
          <span className="vinyl-panel__time">{formatTime(positionMs)}</span>
          <input
            type="range"
            className="vinyl-panel__slider"
            min={0}
            max={Math.max(durationMs, 1000)}
            value={Math.min(positionMs, durationMs)}
            aria-label="Tua nhạc"
            onChange={(e) => {
              setSeeking(true);
              setPositionMs(Number(e.target.value));
            }}
            onMouseUp={(e) => handleSeekCommit(Number((e.target as HTMLInputElement).value))}
            onTouchEnd={(e) => handleSeekCommit(Number((e.target as HTMLInputElement).value))}
          />
          <span className="vinyl-panel__time">{formatTime(durationMs)}</span>
        </div>

        <div className="vinyl-panel__controls">
          <button
            type="button"
            className="vinyl-btn"
            onClick={() => switchTrack(trackIndex - 1)}
            aria-label="Bài trước"
          >
            <SkipBack size={15} />
          </button>
          <button
            type="button"
            className="vinyl-btn vinyl-btn--primary"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button
            type="button"
            className="vinyl-btn"
            onClick={() => switchTrack(trackIndex + 1)}
            aria-label="Bài tiếp theo"
          >
            <SkipForward size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
