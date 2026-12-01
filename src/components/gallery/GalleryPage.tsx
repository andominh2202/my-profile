import { ArrowLeft, Camera, ChevronLeft, ChevronRight, GraduationCap, HeartHandshake, Image as ImageIcon, Laptop, Maximize2, Server, User } from 'lucide-react';
import { useRef, useState } from 'react';
import type { GallerySectionData } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

interface GalleryPageProps {
  sections: GallerySectionData[];
  initialFilter?: string;
  onBack: () => void;
}

function getSectionIcon(id: string) {
  if (id === 'personal') return <User size={17} />;
  if (id === 'study-corner') return <Laptop size={17} />;
  if (id === 'utc') return <GraduationCap size={17} />;
  if (id === 'media-team') return <Camera size={17} />;
  if (id === 'volunteer-club') return <HeartHandshake size={17} />;
  if (id === 'novachillmc') return <Server size={17} />;
  return <ImageIcon size={17} />;
}

const TAB_LABELS: Record<string, string> = {
  personal: 'Ảnh bản thân',
  'study-corner': 'Góc học tập',
  utc: 'Ảnh trường UTC',
  'media-team': 'Đội Truyền thông',
  'volunteer-club': 'CLB SVTN UTC',
  novachillmc: 'NovaChillMC'
};

function AlbumCarousel({ sec, onExpand }: { sec: GallerySectionData; onExpand: () => void }) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.78, 220), behavior: 'smooth' });
  };

  return (
    <section id={`gallery-${sec.id}`} className="bento-card gallery-album" aria-labelledby={`gallery-title-${sec.id}`} onPointerMove={onBentoPointerMove}>
      <header className="gallery-album__head">
        <div className="section__head">
          <span className="section__icon" aria-hidden="true">
            {getSectionIcon(sec.id)}
          </span>
          <div>
            <h2 id={`gallery-title-${sec.id}`} className="gallery-album__title">{sec.title}</h2>
            <p className="gallery-section__sub">{sec.subtitle}</p>
          </div>
        </div>

        <div className="gallery-album__controls">
          <button
            type="button"
            className="gallery-nav-btn"
            onClick={() => scrollTrack(-1)}
            aria-label={`Lướt trái album ${sec.title}`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="gallery-nav-btn"
            onClick={() => scrollTrack(1)}
            aria-label={`Lướt phải album ${sec.title}`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </header>

      <div ref={trackRef} className="gallery-carousel" role="region" aria-label={`Danh sách ảnh lướt ngang: ${sec.title}`}>
        {sec.photos.map((photo) => (
          <figure
            key={photo.src}
            className="gallery-card gallery-card--slide"
            onClick={onExpand}
          >
            <div className="gallery-card__media">
              <img src={photo.src} alt={photo.alt} loading="lazy" width={800} height={450} />
            </div>
            <figcaption className="gallery-card__caption">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <footer className="gallery-album__foot">
        <span className="gallery-album__count">{sec.photos.length} ảnh · Lướt ngang để xem</span>
        <button type="button" className="timeline-preview__more" onClick={onExpand}>
          <Maximize2 size={13} aria-hidden="true" />
          <span>Xem tất cả ({sec.photos.length})</span>
        </button>
      </footer>
    </section>
  );
}

export function GalleryPage({ sections, initialFilter = 'all', onBack }: GalleryPageProps) {
  const [filter, setFilter] = useState(initialFilter);
  const visibleSections = filter === 'all' ? sections : sections.filter((s) => s.id === filter);
  const isSingle = visibleSections.length === 1;

  return (
    <div className="gallery-page">
      <div className="gallery-page__header">
        <button type="button" className="btn btn--secondary" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Quay lại hồ sơ</span>
        </button>

        <div className="gallery-page__titles">
          <h1 className="section__title">Thư viện hình ảnh</h1>
          <p className="gallery-page__sub">
            Lưu giữ riêng từng góc kỷ niệm: Ảnh bản thân, Góc học tập, Trường ĐH Giao thông Vận tải (UTC), Đội Truyền thông, CLB Sinh viên Tình nguyện UTC và Server NovaChillMC.
          </p>
        </div>

        <div className="gallery-tabs" role="tablist" aria-label="Lọc album ảnh">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`gallery-tab${filter === 'all' ? ' is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tất cả
          </button>
          {sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={filter === sec.id}
              className={`gallery-tab${filter === sec.id ? ' is-active' : ''}`}
              onClick={() => setFilter(sec.id)}
            >
              {TAB_LABELS[sec.id] ?? sec.title}
            </button>
          ))}
        </div>
      </div>

      <div className={`gallery-sections${isSingle ? ' gallery-sections--single' : ''}`}>
        {isSingle ? (
          visibleSections.map((sec) => (
            <section key={sec.id} id={`gallery-${sec.id}`} className="bento-card gallery-album" aria-labelledby={`gallery-title-${sec.id}`} onPointerMove={onBentoPointerMove}>
              <header className="gallery-album__head">
                <div className="section__head">
                  <span className="section__icon" aria-hidden="true">
                    {getSectionIcon(sec.id)}
                  </span>
                  <div>
                    <h2 id={`gallery-title-${sec.id}`} className="gallery-album__title">{sec.title}</h2>
                    <p className="gallery-section__sub">{sec.subtitle}</p>
                  </div>
                </div>
                <button type="button" className="btn btn--secondary" onClick={() => setFilter('all')}>
                  <span>Tất cả album</span>
                </button>
              </header>

              <div className="gallery-grid">
                {sec.photos.map((photo) => (
                  <figure key={photo.src} className="gallery-card">
                    <div className="gallery-card__media">
                      <img src={photo.src} alt={photo.alt} loading="lazy" width={800} height={450} />
                    </div>
                    <figcaption className="gallery-card__caption">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))
        ) : (
          visibleSections.map((sec) => (
            <AlbumCarousel key={sec.id} sec={sec} onExpand={() => setFilter(sec.id)} />
          ))
        )}
      </div>
    </div>
  );
}
