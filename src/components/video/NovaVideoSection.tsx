import { ChevronLeft, ChevronRight, Film } from 'lucide-react';
import { useState } from 'react';
import type { VideoClip } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

interface NovaVideoSectionProps {
  videos: VideoClip[];
}

export function NovaVideoSection({ videos }: NovaVideoSectionProps) {
  const [index, setIndex] = useState(0);
  if (!videos.length) return null;

  const current = videos[index];
  const prev = () => setIndex((i) => (i - 1 + videos.length) % videos.length);
  const next = () => setIndex((i) => (i + 1) % videos.length);

  return (
    <section id="novachill-video" className="section" aria-labelledby="novachill-video-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <Film size={17} />
        </span>
        <h2 id="novachill-video-title" className="section__title">Video NovaChillMC</h2>
      </header>

      <div className="bento-card video-card" onPointerMove={onBentoPointerMove}>
        <div className="video-card__head">
          <div className="video-card__info">
            <h3 className="video-card__title">{current.title}</h3>
            <span className="video-card__meta">
              Đang phát lặp lại · Video {index + 1} / {videos.length}
            </span>
          </div>

          <div className="video-card__controls" aria-label="Điều khiển chuyển video">
            {videos.map((v, i) => (
              <button
                key={v.src}
                type="button"
                className={`video-pill${i === index ? ' is-active' : ''}`}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
              >
                Clip {i + 1}
              </button>
            ))}
            <button
              type="button"
              className="video-nav-btn"
              onClick={prev}
              aria-label="Video trước"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="video-nav-btn"
              onClick={next}
              aria-label="Chuyển video tiếp theo"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="video-card__frame">
          <video
            key={current.src}
            className="video-card__player"
            src={current.src}
            poster={current.poster}
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="metadata"
          />
        </div>
      </div>
    </section>
  );
}
