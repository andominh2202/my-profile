import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GraduationCap, Images, X } from 'lucide-react';
import type { TimelineItem } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

interface TimelineSectionProps {
  items: TimelineItem[];
  onOpenGallery: (categoryId: string) => void;
}

export function TimelineSection({ items, onOpenGallery }: TimelineSectionProps) {
  const [activeItem, setActiveItem] = useState<TimelineItem | null>(null);
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setActiveItem(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  if (!items.length) return null;

  const scheduleOpen = (item: TimelineItem) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => setActiveItem(item), 180);
  };

  const cancelSchedule = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <GraduationCap size={17} />
        </span>
        <h2 id="experience-title" className="section__title">Học vấn &amp; Hoạt động</h2>
      </header>

      <ol className="timeline-list">
        {items.map((item) => (
          <li
            key={item.id}
            className="bento-card timeline-item"
            onPointerMove={onBentoPointerMove}
            onMouseEnter={() => scheduleOpen(item)}
            onMouseLeave={cancelSchedule}
          >
            <div className="timeline-item__meta">
              <span className="timeline-badge">{item.type}</span>
              <span className="timeline-item__period">{item.period}</span>
            </div>
            <h3 className="timeline-item__title">{item.title}</h3>
            <p className="timeline-item__desc">{item.description}</p>

            {item.photos.length > 0 && (
              <div className="timeline-item__foot">
                <button
                  type="button"
                  className="timeline-preview__more"
                  onClick={() => setActiveItem(item)}
                >
                  <Images size={14} aria-hidden="true" />
                  <span>Di chuột hoặc bấm để bung {item.photos.length} ảnh</span>
                </button>
              </div>
            )}
          </li>
        ))}
      </ol>

      {activeItem && (
        <div
          className="timeline-burst-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="burst-title"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="timeline-burst-modal"
            onClick={(e) => e.stopPropagation()}
            onMouseLeave={() => setActiveItem(null)}
          >
            <header className="timeline-burst__head">
              <div>
                <span className="timeline-badge">{activeItem.type} · {activeItem.period}</span>
                <h3 id="burst-title" className="timeline-burst__title">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                className="timeline-burst__close"
                onClick={() => setActiveItem(null)}
                aria-label="Đóng khung ảnh"
              >
                <X size={18} />
              </button>
            </header>

            <div className={`timeline-burst__grid${activeItem.id === 'utc' ? ' timeline-burst__grid--utc' : ''}`}>
              {activeItem.photos.map((photo, idx) => (
                <figure
                  key={photo.src}
                  className="timeline-burst__item"
                  style={{ animationDelay: `${idx * 55}ms` }}
                >
                  <img src={photo.src} alt={photo.alt} width={800} height={450} />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>

            <footer className="timeline-burst__foot">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  const id = activeItem.id;
                  setActiveItem(null);
                  onOpenGallery(id);
                }}
              >
                <span>Mở trang Hình ảnh ({activeItem.type})</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </footer>
          </div>
        </div>
      )}
    </section>
  );
}
