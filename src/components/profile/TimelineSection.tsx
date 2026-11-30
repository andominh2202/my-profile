import { ArrowUpRight, GraduationCap } from 'lucide-react';
import type { TimelineItem } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

interface TimelineSectionProps {
  items: TimelineItem[];
  onOpenGallery: (categoryId: string) => void;
}

export function TimelineSection({ items, onOpenGallery }: TimelineSectionProps) {
  if (!items.length) return null;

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
          <li key={item.id} className="bento-card timeline-item" onPointerMove={onBentoPointerMove}>
            <div className="timeline-item__meta">
              <span className="timeline-badge">{item.type}</span>
              <span className="timeline-item__period">{item.period}</span>
            </div>
            <h3 className="timeline-item__title">{item.title}</h3>
            <p className="timeline-item__desc">{item.description}</p>

            {item.photos.length > 0 && (
              <div className="timeline-preview" aria-label={`Ảnh ${item.title}`}>
                <div className="timeline-preview__grid">
                  {item.photos.slice(0, 2).map((photo) => (
                    <div key={photo.src} className="timeline-preview__thumb">
                      <img src={photo.src} alt={photo.alt} loading="lazy" width={400} height={225} />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  className="timeline-preview__more"
                  onClick={() => onOpenGallery(item.id)}
                >
                  <span>Xem album ảnh</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
