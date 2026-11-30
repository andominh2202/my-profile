import { User } from 'lucide-react';
import type { ProfileData } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

export function AboutSection({ profile }: { profile: ProfileData }) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <User size={17} />
        </span>
        <h2 id="about-title" className="section__title">Giới thiệu</h2>
      </header>

      <div className="bento-card about-card" onPointerMove={onBentoPointerMove}>
        <p className="about__bio">{profile.bio}</p>

        <div className="about__highlights" aria-label="Thông tin nhanh">
          <div className="highlight-tile">
            <span className="highlight-tile__label">Học vấn</span>
            <strong className="highlight-tile__value">CNTT — ĐH GTVT (UTC)</strong>
          </div>
          <div className="highlight-tile">
            <span className="highlight-tile__label">Kỹ năng cá nhân</span>
            <strong className="highlight-tile__value">Truyền thông &amp; Vận hành</strong>
          </div>
          <div className="highlight-tile">
            <span className="highlight-tile__label">Xây dựng sản phẩm</span>
            <strong className="highlight-tile__value">Triển khai cùng AI</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
