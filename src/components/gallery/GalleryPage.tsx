import { ArrowLeft, Camera, ChevronLeft, ChevronRight, GraduationCap, HeartHandshake, Image as ImageIcon, Laptop, Maximize2, Server, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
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

function formatCaption(caption: string, index: number): string {
  return caption.replace(/#\d+$/, `#${index + 1}`);
}

function AlbumScrollCard({ sec, onExpand }: { sec: GallerySectionData; onExpand: () => void }) {
  return (
    <section
      id={`gallery-${sec.id}`}
      className="bento-card gallery-album"
      aria-labelledby={`gallery-title-${sec.id}`}
      onPointerMove={onBentoPointerMove}
    >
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
      </header>

      <div
        className="gallery-grid gallery-grid--scroll"
        role="region"
        aria-label={`Danh sách ảnh cuộn dọc: ${sec.title}`}
      >
        {sec.photos.map((photo, idx) => (
          <figure
            key={photo.src}
            className="gallery-card gallery-card--clickable"
            onClick={onExpand}
          >
            <div className="gallery-card__media">
              <img src={photo.src} alt={photo.alt} loading="lazy" width={800} height={450} />
            </div>
            <figcaption className="gallery-card__caption">{formatCaption(photo.caption, idx)}</figcaption>
          </figure>
        ))}
      </div>

      <footer className="gallery-album__foot">
        <span className="gallery-album__count">{sec.photos.length} ảnh · Cuộn chuột để xem</span>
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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visibleSections = filter === 'all' ? sections : sections.filter((s) => s.id === filter);
  const isSingle = visibleSections.length === 1;
  const activeSection = isSingle ? visibleSections[0] : null;
  const activePhotos = activeSection?.photos ?? [];

  useEffect(() => {
    setLightboxIndex(null);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null || !activePhotos.length) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        setLightboxIndex(null);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        setLightboxIndex((i) => (i === null ? null : (i + 1) % activePhotos.length));
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        setLightboxIndex((i) => (i === null ? null : (i - 1 + activePhotos.length) % activePhotos.length));
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, activePhotos.length]);

  const currentPhoto = lightboxIndex !== null ? activePhotos[lightboxIndex] : null;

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
        {isSingle && activeSection ? (
          <section
            key={activeSection.id}
            id={`gallery-${activeSection.id}`}
            className="bento-card gallery-album"
            aria-labelledby={`gallery-title-${activeSection.id}`}
            onPointerMove={onBentoPointerMove}
          >
            <header className="gallery-album__head">
              <div className="section__head">
                <span className="section__icon" aria-hidden="true">
                  {getSectionIcon(activeSection.id)}
                </span>
                <div>
                  <h2 id={`gallery-title-${activeSection.id}`} className="gallery-album__title">{activeSection.title}</h2>
                  <p className="gallery-section__sub">{activeSection.subtitle}</p>
                </div>
              </div>
              <button type="button" className="btn btn--secondary" onClick={() => setFilter('all')}>
                <span>Tất cả album</span>
              </button>
            </header>

            <div className="gallery-grid">
              {activeSection.photos.map((photo, idx) => (
                <figure
                  key={photo.src}
                  className="gallery-card gallery-card--clickable"
                  role="button"
                  tabIndex={0}
                  aria-label={`Phóng to ảnh: ${formatCaption(photo.caption, idx)}`}
                  onClick={() => setLightboxIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                >
                  <div className="gallery-card__media">
                    <img src={photo.src} alt={photo.alt} loading="lazy" width={800} height={450} />
                  </div>
                  <figcaption className="gallery-card__caption">{formatCaption(photo.caption, idx)}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : (
          visibleSections.map((sec) => (
            <AlbumScrollCard key={sec.id} sec={sec} onExpand={() => setFilter(sec.id)} />
          ))
        )}
      </div>

      {currentPhoto && lightboxIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={formatCaption(currentPhoto.caption, lightboxIndex)}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Đóng xem ảnh phóng to"
          >
            <X size={20} />
          </button>

          {activePhotos.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + activePhotos.length) % activePhotos.length);
              }}
              aria-label="Ảnh trước"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <figure className="gallery-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img
              className="gallery-lightbox__img"
              src={currentPhoto.src}
              alt={currentPhoto.alt}
            />
            <figcaption className="gallery-lightbox__caption">
              <span>{formatCaption(currentPhoto.caption, lightboxIndex)}</span>
              <span className="gallery-lightbox__counter">
                {lightboxIndex + 1} / {activePhotos.length}
              </span>
            </figcaption>
          </figure>

          {activePhotos.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % activePhotos.length);
              }}
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
