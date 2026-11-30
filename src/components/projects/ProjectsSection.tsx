import { Code2, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../../types/profile';
import { safeUrl } from '../../utils/clipboard';
import { onBentoPointerMove } from '../../utils/spotlight';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  if (!projects.length) return null;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <Code2 size={17} />
        </span>
        <h2 id="projects-title" className="section__title">Dự án</h2>
      </header>

      <div className="projects-grid">
        {projects.map((item) => {
          const repo = safeUrl(item.repoUrl);
          const demo = safeUrl(item.demoUrl);
          const hasLinks = Boolean(repo || demo);

          return (
            <article key={item.title} className="bento-card project-card" onPointerMove={onBentoPointerMove}>
              <div className="project-card__top">
                <h3 className="project-card__title">{item.title}</h3>
                <p className="project-card__desc">{item.description}</p>
              </div>

              <div className="project-card__bottom">
                {item.tech.length > 0 && (
                  <div className="project-card__tech" aria-label="Công nghệ sử dụng">
                    {item.tech.map((t) => (
                      <span key={t} className="project-card__tag">{t}</span>
                    ))}
                  </div>
                )}

                {hasLinks && (
                  <div className="project-card__footer">
                    {repo && (
                      <a
                        className="project-card__link"
                        href={repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Xem mã nguồn dự án ${item.title} (mở tab mới)`}
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>Mã nguồn</span>
                      </a>
                    )}
                    {demo && (
                      <a
                        className="project-card__link project-card__link--demo"
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Xem bản chạy thử dự án ${item.title} (mở tab mới)`}
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
