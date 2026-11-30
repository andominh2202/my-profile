import { GraduationCap } from 'lucide-react';
import type { TimelineItem } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

export function TimelineSection({ items }: { items: TimelineItem[] }) {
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
          <li key={item.title} className="bento-card timeline-item" onPointerMove={onBentoPointerMove}>
            <div className="timeline-item__meta">
              <span className="timeline-badge">{item.type}</span>
              <span className="timeline-item__period">{item.period}</span>
            </div>
            <h3 className="timeline-item__title">{item.title}</h3>
            <p className="timeline-item__desc">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
