import { Disc3, ExternalLink } from 'lucide-react';
import { onBentoPointerMove } from '../../utils/spotlight';

interface MusicSectionProps {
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

export function MusicSection({ playlistUrl }: MusicSectionProps) {
  const embedUrl = getSpotifyEmbedUrl(playlistUrl);
  if (!embedUrl) return null;

  return (
    <section id="music" className="section" aria-labelledby="music-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <Disc3 size={17} />
        </span>
        <h2 id="music-title" className="section__title">Playlist Spotify</h2>
      </header>

      <div className="bento-card music-card" onPointerMove={onBentoPointerMove}>
        <div className="music-card__head">
          <p className="music-card__desc">Danh sách nhạc nghe khi học bài, dựng video và cấu hình server.</p>
          <a
            className="quick-link music-card__btn"
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mở playlist trên Spotify (mở tab mới)"
          >
            <span>Mở Spotify</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <iframe
          className="music-card__iframe"
          title="Spotify Playlist của Đỗ Minh An"
          src={embedUrl}
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </section>
  );
}
