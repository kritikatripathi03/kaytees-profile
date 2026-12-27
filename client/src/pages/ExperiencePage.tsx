import experienceJson from '../data/experience.json';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import type { ExperienceItem } from '../types/experience.ts';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const fallbackExperience: ExperienceItem[] = experienceJson;

export function ExperiencePage() {
  const experienceItems = usePortfolioData<ExperienceItem[]>('/api/experience', fallbackExperience);
  return (
    <div className="space-y-10">
      <SectionHeading
        kicker="quest_history"
        title="Experience"
        subtitle="Roles ordered strictly newest-first, from enterprise modernization to cloud pricing pipelines and automotive validation."
        as="h1"
      />

      <ol className="relative pl-8 sm:pl-12 space-y-8" aria-label="Work experience timeline">
        {/* Vertical pixel timeline rail */}
        <span
          aria-hidden="true"
          className="absolute left-[9px] sm:left-[13px] top-4 bottom-4 w-1"
          style={{
            backgroundColor: 'var(--accent-primary)',
            boxShadow: '2px 0 0 0 var(--pixel-ink)',
          }}
        />

        {experienceItems.map((item) => (
          <li key={item.id} className="relative">
            {/* Square pixel node — pulsing highlight for the current role */}
            <span
              aria-hidden="true"
              className={`absolute -left-8 sm:-left-12 top-6 w-5 h-5 sm:w-7 sm:h-7 flex items-center justify-center ${
                item.isCurrent ? 'animate-pixel-float' : ''
              }`}
              style={{
                backgroundColor: item.isCurrent ? 'var(--status-live)' : 'var(--accent-highlight)',
                boxShadow:
                  '0 -2px 0 0 var(--pixel-ink), 0 2px 0 0 var(--pixel-ink), -2px 0 0 0 var(--pixel-ink), 2px 0 0 0 var(--pixel-ink)',
              }}
            >
              <span className="block w-2 h-2" style={{ backgroundColor: 'var(--pixel-ink)' }} />
            </span>

            <ScrollReveal>
              <PixelWindow
                title={`${item.company.toLowerCase().replaceAll(' ', '_')}.log`}
                bodyClassName="p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-pixel text-base sm:text-lg leading-snug text-[var(--text-primary)]">
                        {item.role}
                      </h2>
                      {item.isCurrent ? (
                        <span
                          className="font-pixel text-[0.58rem] px-2 py-0.5 uppercase"
                          style={{
                            backgroundColor: 'var(--status-live)',
                            color: 'var(--pixel-ink)',
                            boxShadow: '2px 2px 0 0 var(--pixel-ink)',
                          }}
                        >
                          Current
                        </span>
                      ) : null}
                    </div>
                    <p className="text-base sm:text-lg font-medium text-[var(--accent-primary)]">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-row md:flex-col flex-wrap gap-2 md:items-end shrink-0">
                    <PixelTag label={item.period} accent={item.isCurrent} />
                    {item.location ? <PixelTag label={item.location} /> : null}
                  </div>
                </div>

                <ul className="space-y-3">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className="inline-block w-2 h-2 mt-2 shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-highlight)',
                          boxShadow: '1px 1px 0 0 var(--pixel-ink)',
                        }}
                        aria-hidden="true"
                      />
                      <span className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </PixelWindow>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
