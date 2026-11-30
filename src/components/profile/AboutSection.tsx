import { User } from 'lucide-react';
import type { ProfileData } from '../../types/profile';

export function AboutSection({ profile }: { profile: ProfileData }) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <User size={17} />
        </span>
        <h2 id="about-title" className="section__title">Giới thiệu</h2>
      </header>

      <div className="surface-card">
        <p className="about__bio">{profile.bio}</p>

        <div className="about__highlights" aria-label="Thông tin nhanh">
          <div className="highlight-tile">
            <span className="highlight-tile__label">Học vấn</span>
            <strong className="highlight-tile__value">CNTT — ĐH GTVT (UTC)</strong>
          </div>
          <div className="highlight-tile">
            <span className="highlight-tile__label">Trọng tâm</span>
            <strong className="highlight-tile__value">Web Full-stack &amp; Hệ thống</strong>
          </div>
          <div className="highlight-tile">
            <span className="highlight-tile__label">Khu vực</span>
            <strong className="highlight-tile__value">{profile.location}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
