import { ArrowRight, MapPin } from 'lucide-react';
import type { ProfileData } from '../../types/profile';

interface HeroSectionProps {
  profile: ProfileData;
  onNavigate: (id: string) => void;
}

export function HeroSection({ profile, onNavigate }: HeroSectionProps) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-name" tabIndex={-1}>
      <div className="hero__grid">
        <div className="hero__content">
          <ul className="hero__meta" aria-label="Trạng thái và khu vực">
            <li className="chip">
              <span className="chip__dot" aria-hidden="true" />
              <span>{profile.status}</span>
            </li>
            <li className="chip">
              <MapPin size={13} aria-hidden="true" />
              <span>{profile.location}</span>
            </li>
          </ul>

          <div className="hero__heading">
            <span className="hero__handle">@{profile.nickname}</span>
            <h1 id="hero-name" className="hero__name">{profile.name}</h1>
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
        </div>

        <div className="hero__avatar-frame">
          <img
            className="hero__avatar"
            src={profile.avatar}
            alt={`Ảnh đại diện của ${profile.name}`}
            width={148}
            height={148}
          />
        </div>
      </div>
    </section>
  );
}
