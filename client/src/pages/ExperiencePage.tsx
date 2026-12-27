import experienceJson from '../data/experience.json';
import { SectionBand } from '../components/layout/SectionBand.tsx';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import type { ExperienceItem } from '../types/experience.ts';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const fallbackExperience: ExperienceItem[] = experienceJson;

// Asymmetric 12-column spans with subtle offsets while preserving newest-first reading order.
function getCardPlacement(index: number): string {
  if (index === 0) return 'lg:col-span-7';
  if (index === 1) return 'lg:col-span-5 lg:mt-10';
  return 'lg:col-span-8 lg:col-start-3';
}

export function ExperiencePage() {
  const experienceItems = usePortfolioData<ExperienceItem[]>('/api/experience', fallbackExperience);

  return (
    <SectionBand variant="hills" ariaLabel="Work experience">
      <SectionHeading
        kicker="quest_history"
        title="Experience"
        subtitle="Roles ordered strictly newest-first, from enterprise modernization to automotive validation and cloud pricing pipelines."
        as="h1"
      />

      <ol className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {experienceItems.map((item, index) => (
          <li key={item.id} className={getCardPlacement(index)}>
            <ScrollReveal>
              <PixelWindow
                title={`${item.company.toLowerCase().replaceAll(' ', '_')}.log`}
                bodyClassName="p-6 sm:p-7 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-block w-3 h-3 shrink-0"
                        style={{
                          backgroundColor: item.isCurrent
                            ? 'var(--status-live)'
                            : 'var(--accent-highlight)',
                          boxShadow: '2px 2px 0 0 var(--pixel-ink)',
                        }}
                        aria-hidden="true"
                      />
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

                  <div className="flex flex-row sm:flex-col flex-wrap gap-2 sm:items-end shrink-0">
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
    </SectionBand>
  );
}
