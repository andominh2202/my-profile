import { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface SpotifyMiniPlayerProps {
  playlistUrl: string;
}

function getSpotifyEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const match = u.pathname.match(/\/(playlist|track|album)\/([A-Za-z0-9]+)/);
    if (!match) return null;
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

export function SpotifyMiniPlayer({ playlistUrl }: SpotifyMiniPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const embedUrl = getSpotifyEmbedUrl(playlistUrl);
  if (!embedUrl) return null;

  return (
    <aside
      className={`vinyl-player${expanded ? ' is-expanded' : ''}`}
      aria-label="Trình phát nhạc Spotify"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        className="vinyl-disc is-spinning"
        onClick={() => setExpanded((v) => !v)}
        aria-label="Mở trình phát nhạc Spotify"
        aria-expanded={expanded}
      >
        <span className="vinyl-disc__center" aria-hidden="true">
          <Disc3 size={20} />
        </span>
      </button>

      <div className="vinyl-spotify-panel">
        <iframe
          className="vinyl-spotify-iframe"
          title="Spotify Mini Player"
          src={embedUrl}
          width="340"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="eager"
        />
      </div>
    </aside>
  );
}
