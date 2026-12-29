import educationJson from '../data/education.json';
import { SectionBand } from '../components/layout/SectionBand.tsx';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import type { EducationData } from '../types/education.ts';
import { PixelFrame } from '../components/ui/PixelFrame.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const fallbackEducation: EducationData = educationJson;

export function EducationPage() {
  const educationData = usePortfolioData<EducationData>('/api/education', fallbackEducation);

  return (
    <div>
      {/* Band 1: Sunset glow for degree */}
      <SectionBand variant="sunset-glow" ariaLabel="Education">
        <SectionHeading
          kicker="level_up_log"
          title="Education & Milestones"
          subtitle="Academic foundation, peer-reviewed publications, and awards."
          as="h1"
        />

        <div className="space-y-6">
          {educationData.education.map((edu, index) => (
            <PixelWindow
              key={edu.institution}
              title={index === 0 ? 'degree.dat' : 'school.dat'}
              bodyClassName="p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-2.5">
                  <h2 className="font-pixel text-base sm:text-xl leading-snug text-[var(--text-primary)]">
                    {edu.degree}
                  </h2>
                  <p className="text-base sm:text-lg font-medium text-[var(--accent-primary)]">
                    {edu.institution}
                    {edu.location ? ` · ${edu.location}` : ''}
                  </p>
                  {edu.highlight ? (
                    <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                      {edu.highlight}
                    </p>
                  ) : null}
                </div>

                <div className="lg:col-span-4 flex flex-row lg:flex-col flex-wrap gap-2.5 lg:items-end">
                  <PixelTag label={edu.period} />
                  <PixelTag label={edu.score} accent />
                </div>
              </div>
            </PixelWindow>
          ))}
        </div>
      </SectionBand>

      {/* Band 2: Night sky for Publications (2-column offset grid) */}
      <SectionBand variant="night-sky" ariaLabel="Publications">
        <ScrollReveal>
          <div className="space-y-6">
            <h2 className="heading-section text-[var(--text-primary)]">Publications</h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {educationData.publications.map((pub, index) => (
                <div key={pub.id} className={`md:col-span-6 ${index === 1 ? 'md:mt-8' : ''}`}>
                  <PixelFrame
                    tone="alt"
                    className="h-full p-6 sm:p-7 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-1"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <PixelTag label={pub.venueBadge} accent />
                        {pub.role ? <PixelTag label={pub.role} /> : null}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold leading-snug text-[var(--text-primary)]">
                        &ldquo;{pub.title}&rdquo;
                      </h3>

                      {pub.authors ? (
                        <p className="text-sm text-[var(--text-secondary)]">{pub.authors}</p>
                      ) : null}

                      <p className="text-sm text-[var(--text-muted)]">
                        {pub.venue} &middot; {pub.details}
                      </p>
                    </div>

                    <p className="font-pixel text-[0.62rem] text-[var(--status-warn)] pt-2">
                      {pub.linkPlaceholder}
                    </p>
                  </PixelFrame>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </SectionBand>

      {/* Band 3: Grass strip for Awards level-up timeline */}
      <SectionBand variant="grass" ariaLabel="Awards and honors">
        <ScrollReveal>
          <div className="space-y-8">
            <div className="space-y-2">
              <p className="font-pixel text-[0.68rem] uppercase tracking-widest text-[var(--accent-highlight)]">
                &gt; Level-Up Timeline
              </p>
              <h2 className="heading-section text-[var(--text-primary)]">Awards &amp; Honors</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Key milestones unlocked across work, hackathons, and scholarship programs.
              </p>
            </div>

            <ol className="relative pl-8 sm:pl-10 lg:pl-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-x-12">
              {/* Vertical pixel timeline rail */}
              <span
                aria-hidden="true"
                className="lg:hidden absolute left-[9px] sm:left-[11px] top-3 bottom-3 w-1"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  boxShadow: '2px 0 0 0 var(--pixel-ink)',
                }}
              />

              {educationData.awards.map((award, index) => (
                <li key={award.id} className={`relative ${index % 2 === 1 ? 'lg:mt-5' : ''}`}>
                  {/* Square pixel milestone node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 sm:-left-10 lg:-left-7 top-5 w-5 h-5 flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--accent-highlight)',
                      boxShadow:
                        '0 -2px 0 0 var(--pixel-ink), 0 2px 0 0 var(--pixel-ink), -2px 0 0 0 var(--pixel-ink), 2px 0 0 0 var(--pixel-ink)',
                    }}
                  >
                    <span
                      className="block w-2 h-2"
                      style={{ backgroundColor: 'var(--pixel-ink)' }}
                    />
                  </span>

                  <PixelFrame className="h-full p-5 transition-transform duration-150 hover:-translate-y-0.5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <PixelTag label={award.badge} accent />
                          {award.date ? (
                            <span className="font-pixel text-[0.62rem] text-[var(--text-muted)]">
                              {award.date}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                          {award.title}
                        </h3>

                        <p className="text-sm text-[var(--text-secondary)]">
                          {award.organization}
                          {award.note ? ` · ${award.note}` : ''}
                        </p>
                      </div>

                      <span
                        className="font-pixel text-[0.58rem] uppercase shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      >
                        +1 XP
                      </span>
                    </div>
                  </PixelFrame>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </SectionBand>
    </div>
  );
}
