import { lazy, Suspense } from 'react';
import { ArrowRight, Check, Copy, MapPin } from 'lucide-react';
import type { ProfileData } from '../../types/profile';
import { safeUrl } from '../../utils/clipboard';
import { onBentoPointerMove } from '../../utils/spotlight';
import { SocialIcon } from '../social/SocialIcons';

const MinecraftCharacter = lazy(() =>
  import('../minecraft/MinecraftCharacter').then((m) => ({ default: m.MinecraftCharacter }))
);

interface HeroSectionProps {
  profile: ProfileData;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onNavigate: (id: string) => void;
}

export function HeroSection({ profile, copiedKey, onCopy, onNavigate }: HeroSectionProps) {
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

      <article className="bento-card hero-bento__mc" onPointerMove={onBentoPointerMove}>
        <div className="mc-card__head">
          <span className="bento-label">Minecraft · {profile.minecraft.username}</span>
          <span className="status-badge__dot" aria-hidden="true" title={profile.status} />
        </div>

        <Suspense fallback={<div className="mc-stage mc-stage--loading" aria-hidden="true" />}>
          <MinecraftCharacter
            skinUrl={profile.minecraft.skinUrl}
            capeUrl={profile.minecraft.capeUrl}
          />
        </Suspense>

        <div className="mc-card__foot">
          <span className="mc-card__greet">Đang vẫy chào · Skin &amp; Cape</span>
          <span className="mc-card__loc">
            <MapPin size={12} aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        </div>
      </article>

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
