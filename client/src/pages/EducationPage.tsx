import educationJson from '../data/education.json';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import type { EducationData } from '../types/education.ts';
import { PixelFrame } from '../components/ui/PixelFrame.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const fallbackEducation: EducationData = educationJson;

export function EducationPage() {
  const educationData = usePortfolioData<EducationData>('/api/education', fallbackEducation);
  return (
    <div className="space-y-12">
      <SectionHeading
        kicker="level_up_log"
        title="Education & Milestones"
        subtitle="Academic foundation, peer-reviewed publications, and awards."
        as="h1"
      />

      {/* Education section */}
      <section aria-labelledby="education-heading" className="space-y-4">
        <h2
          id="education-heading"
          className="font-pixel text-sm uppercase tracking-wider text-[var(--accent-highlight)]"
        >
          &gt; Education
        </h2>

        {educationData.education.map((edu) => (
          <PixelWindow key={edu.institution} title="degree.dat" bodyClassName="p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-2">
                <h3 className="font-pixel text-base sm:text-lg leading-snug text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="text-base sm:text-lg font-medium text-[var(--accent-primary)]">
                  {edu.institution}
                </p>
                <p className="text-sm sm:text-base text-[var(--text-secondary)]">{edu.highlight}</p>
              </div>

              <div className="flex flex-row md:flex-col flex-wrap gap-2 md:items-end shrink-0">
                <PixelTag label={edu.period} />
                <PixelTag label={`CGPA ${edu.cgpa}`} accent />
              </div>
            </div>
          </PixelWindow>
        ))}
      </section>

      {/* Publications section */}
      <section aria-labelledby="publications-heading" className="space-y-4">
        <h2
          id="publications-heading"
          className="font-pixel text-sm uppercase tracking-wider text-[var(--accent-highlight)]"
        >
          &gt; Publications
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {educationData.publications.map((pub) => (
            <PixelFrame
              key={pub.id}
              tone="alt"
              className="p-5 sm:p-6 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <PixelTag label={pub.venueBadge} accent />
                  {pub.role ? <PixelTag label={pub.role} /> : null}
                </div>

                <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)]">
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
          ))}
        </div>
      </section>

      {/* Awards pixel level-up timeline */}
      <section aria-labelledby="awards-heading" className="space-y-6">
        <div className="space-y-1">
          <h2
            id="awards-heading"
            className="font-pixel text-sm uppercase tracking-wider text-[var(--accent-highlight)]"
          >
            &gt; Level-Up Timeline: Awards &amp; Honors
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Key milestones unlocked across work, hackathons, and scholarship programs.
          </p>
        </div>

        <ol className="relative pl-8 sm:pl-10 space-y-5">
          {/* Vertical pixel timeline rail */}
          <span
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[11px] top-3 bottom-3 w-1"
            style={{
              backgroundColor: 'var(--accent-primary)',
              boxShadow: '2px 0 0 0 var(--pixel-ink)',
            }}
          />

          {educationData.awards.map((award) => (
            <li key={award.id} className="relative">
              {/* Square pixel milestone node */}
              <span
                aria-hidden="true"
                className="absolute -left-8 sm:-left-10 top-5 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--accent-highlight)',
                  boxShadow:
                    '0 -2px 0 0 var(--pixel-ink), 0 2px 0 0 var(--pixel-ink), -2px 0 0 0 var(--pixel-ink), 2px 0 0 0 var(--pixel-ink)',
                }}
              >
                <span className="block w-2 h-2" style={{ backgroundColor: 'var(--pixel-ink)' }} />
              </span>

              <PixelFrame className="p-4 sm:p-5 transition-transform duration-150 hover:-translate-y-0.5">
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
                    className="font-pixel text-[0.6rem] uppercase shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  >
                    +1 Milestone
                  </span>
                </div>
              </PixelFrame>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
