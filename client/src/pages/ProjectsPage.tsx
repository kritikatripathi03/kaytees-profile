import projectsJson from '../data/projects.json';
import { SectionBand } from '../components/layout/SectionBand.tsx';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import type { ProjectItem } from '../types/project.ts';
import { CodeIcon, ExternalLinkIcon } from '../components/art/PixelIcons.tsx';
import { PixelButton } from '../components/ui/PixelButton.tsx';
import { PixelLaptop } from '../components/ui/PixelLaptop.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const fallbackProjects: ProjectItem[] = projectsJson;

export function ProjectsPage() {
  const projects = usePortfolioData<ProjectItem[]>('/api/projects', fallbackProjects);

  return (
    <SectionBand variant="night-sky" ariaLabel="Projects">
      <SectionHeading
        kicker="shipped_builds"
        title="Projects"
        subtitle="Full-stack engineering and LLM quantization builds, displayed inside pixel laptops."
        as="h1"
      />

      {/* 1 col mobile -> 2 col tablet/laptop -> 3 col wide desktop with subtle center offset */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10 items-start">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={`transition-transform duration-150 hover:-translate-y-1 ${
              project.isPlaceholder ? 'opacity-85' : ''
            } ${index === 1 ? 'xl:mt-8' : ''}`}
          >
            <PixelLaptop title={project.title} className="h-full">
              <div className="flex flex-col h-full justify-between gap-5">
                <div className="space-y-3">
                  <div
                    className="flex items-center justify-between gap-2 pb-2 border-b-2"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.12)' }}
                  >
                    <span className="font-pixel text-[0.62rem] text-[var(--accent-highlight)] truncate">
                      $ {project.screenLabel}
                    </span>
                    <span
                      className="font-pixel text-[0.58rem] uppercase shrink-0"
                      style={{
                        color: project.isPlaceholder ? 'var(--status-warn)' : 'var(--status-live)',
                      }}
                    >
                      {project.isPlaceholder ? 'Empty Slot' : 'Featured'}
                    </span>
                  </div>

                  <h2 className="font-pixel text-base sm:text-lg leading-snug text-[var(--text-primary)]">
                    {project.title}
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  <ul
                    className="flex flex-wrap gap-2 pt-1"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <PixelTag label={tag} accent={!project.isPlaceholder} />
                      </li>
                    ))}
                  </ul>
                </div>

                {project.liveUrl ||
                project.livePlaceholder ||
                project.repoUrl ||
                project.repoPlaceholder ? (
                  <div
                    className="pt-4 border-t-2 flex flex-wrap items-center gap-3"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.12)' }}
                  >
                    {project.liveUrl ? (
                      <PixelButton href={project.liveUrl} target="_blank" variant="primary">
                        <ExternalLinkIcon className="w-3.5 h-3.5" />
                        <span>Live</span>
                      </PixelButton>
                    ) : project.livePlaceholder ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <PixelButton
                          type="button"
                          variant="primary"
                          disabled
                          ariaLabel={`${project.title} live link pending`}
                        >
                          <ExternalLinkIcon className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </PixelButton>
                        <span className="font-pixel text-[0.58rem] text-[var(--status-warn)]">
                          {project.livePlaceholder}
                        </span>
                      </div>
                    ) : null}

                    {project.repoUrl ? (
                      <PixelButton href={project.repoUrl} target="_blank" variant="secondary">
                        <CodeIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </PixelButton>
                    ) : project.repoPlaceholder ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <PixelButton
                          type="button"
                          variant="secondary"
                          disabled
                          ariaLabel={`${project.title} repository link pending`}
                        >
                          <CodeIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </PixelButton>
                        <span className="font-pixel text-[0.58rem] text-[var(--status-warn)]">
                          {project.repoPlaceholder}
                        </span>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </PixelLaptop>
          </div>
        ))}
      </div>
    </SectionBand>
  );
}
