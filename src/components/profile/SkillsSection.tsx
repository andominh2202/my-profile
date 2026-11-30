import { Layers } from 'lucide-react';
import type { SkillGroup } from '../../types/profile';
import { onBentoPointerMove } from '../../utils/spotlight';

export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  if (!groups.length) return null;

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <Layers size={17} />
        </span>
        <h2 id="skills-title" className="section__title">Kỹ năng &amp; Công nghệ</h2>
      </header>

      <div className="skills-grid">
        {groups.map((group) => (
          <div key={group.title} className="bento-card skill-group" onPointerMove={onBentoPointerMove}>
            <h3 className="skill-group__title">{group.title}</h3>
            <ul className="skill-group__list">
              {group.items.map((item) => (
                <li key={item} className="skill-pill">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
