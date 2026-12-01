import { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, MapPin } from 'lucide-react';
import type { ProfileData } from '../../types/profile';
import { safeUrl } from '../../utils/clipboard';
import { onBentoPointerMove } from '../../utils/spotlight';
import { SocialIcon } from '../social/SocialIcons';

interface HeroSectionProps {
  profile: ProfileData;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onNavigate: (id: string) => void;
}

export function HeroSection({ profile, copiedKey, onCopy, onNavigate }: HeroSectionProps) {
  const [videoIdx, setVideoIdx] = useState(0);
  const videos = profile.novaVideos;
  const currentVideo = videos[videoIdx];

  const prevVideo = () => setVideoIdx((i) => (i - 1 + videos.length) % videos.length);
  const nextVideo = () => setVideoIdx((i) => (i + 1) % videos.length);

  return (
    <section id="top" className="hero-bento" aria-labelledby="hero-name" tabIndex={-1}>
      <article className="bento-card hero-bento__intro" onPointerMove={onBentoPointerMove}>
        <div className="hero-bento__top">
          <div className="hero__avatar-frame">
            <img
              className="hero__avatar"
              src={profile.avatar}
              alt={`Ảnh đại diện của ${profile.name}`}
              width={68}
              height={68}
            />
          </div>
          <div className="hero__title-wrap">
            <span className="hero__handle">@{profile.nickname}</span>
            <h1 id="hero-name" className="hero__name">{profile.name}</h1>
          </div>
        </div>

        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__meta-row">
          <span className="status-pill">
            <span className="status-badge__dot" aria-hidden="true" />
            <span>{profile.status}</span>
          </span>
          <span className="status-pill">
            <MapPin size={13} aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        </div>

        <div className="hero__actions">
          <a
            className="btn btn--primary"
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
          >
            <span>Xem dự án</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            className="btn btn--secondary"
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('connect');
            }}
          >
            <span>Liên hệ</span>
          </a>
        </div>
      </article>

      {currentVideo && (
        <article className="bento-card hero-bento__video" onPointerMove={onBentoPointerMove}>
          <div className="hero-video__head">
            <span className="bento-label">NovaChillMC · {videoIdx + 1}/{videos.length}</span>
            <div className="hero-video__controls">
              <button
                type="button"
                className="video-nav-btn"
                onClick={prevVideo}
                aria-label="Video trước"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="video-nav-btn"
                onClick={nextVideo}
                aria-label="Chuyển video tiếp theo"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <div className="hero-video__frame">
            <video
              key={currentVideo.src}
              className="hero-video__player"
              src={currentVideo.src}
              poster={currentVideo.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
          </div>

          <div className="hero-video__foot">
            {videos.map((v, i) => (
              <button
                key={v.src}
                type="button"
                className={`video-pill${i === videoIdx ? ' is-active' : ''}`}
                onClick={() => setVideoIdx(i)}
                aria-pressed={i === videoIdx}
              >
                Clip {i + 1}
              </button>
            ))}
          </div>
        </article>
      )}

      <article className="bento-card hero-bento__links" onPointerMove={onBentoPointerMove}>
        <span className="bento-label">Liên kết nhanh</span>

        <div className="quick-links">
          {profile.socials.map((s) => {
            const url = safeUrl(s.url);
            if (url) {
              return (
                <a
                  key={s.id}
                  className="quick-link"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label}: ${s.handle} (mở tab mới)`}
                >
                  <span className="quick-link__left">
                    <SocialIcon platform={s.id} />
                    <span>{s.label}</span>
                  </span>
                  <span className="quick-link__trail" aria-hidden="true">↗</span>
                </a>
              );
            }

            const key = `hero-${s.id}`;
            const isCopied = copiedKey === key;
            return (
              <button
                key={s.id}
                type="button"
                className="quick-link"
                onClick={() => onCopy(key, s.handle)}
                aria-label={`Sao chép ${s.label}: ${s.handle}`}
              >
                <span className="quick-link__left">
                  <SocialIcon platform={s.id} />
                  <span>{s.label}</span>
                </span>
                <span className="quick-link__trail" aria-hidden="true">
                  {isCopied ? <Check size={13} /> : <Copy size={13} />}
                </span>
              </button>
            );
          })}
        </div>
      </article>
    </section>
  );
}
