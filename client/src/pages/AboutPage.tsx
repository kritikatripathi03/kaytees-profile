import { SectionBand } from '../components/layout/SectionBand.tsx';
import { PixelButton } from '../components/ui/PixelButton.tsx';
import { PixelFrame } from '../components/ui/PixelFrame.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const NOW_ITEMS: string[] = [
  'Modernizing a legacy enterprise application',
  'Building side projects',
  'Sharpening data structures and system design',
];

const TOOLS: string[] = ['VS Code', 'Git', 'Docker', 'Postman', 'GitHub Copilot'];

export function AboutPage() {
  return (
    <div>
      {/* Band 1: Night sky bio + summary column */}
      <SectionBand variant="night-sky" ariaLabel="About summary">
        <SectionHeading
          kicker="player_profile"
          title="About"
          subtitle="Backend & full-stack engineer working across enterprise systems, cloud, and AI."
          as="h1"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <PixelWindow
            title="about_me.txt"
            className="lg:col-span-8"
            bodyClassName="p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              <p>
                I&apos;m a backend and full-stack engineer working across enterprise systems, cloud
                and AI. Recognized with the{' '}
                <strong className="text-[var(--text-primary)]">Pinnacle and SPOT awards</strong> at
                Sopra Steria.
              </p>
              <p>
                First author of a published survey on 1-bit quantized LLMs (Springer), a{' '}
                <strong className="text-[var(--text-primary)]">
                  Google Women Engineers scholar
                </strong>{' '}
                and batch topper in B.Tech Computer Science (AI &amp; ML). I like hard problems,
                clean code and teams that learn fast.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <PixelButton to="/experience" variant="primary">
                View Experience
              </PixelButton>
              <PixelButton to="/education" variant="secondary">
                Education &amp; Milestones
              </PixelButton>
            </div>
          </PixelWindow>

          <PixelFrame tone="alt" className="lg:col-span-4 lg:mt-8 p-6">
            <dl className="space-y-5">
              <div>
                <dt className="font-pixel text-[0.65rem] uppercase text-[var(--accent-primary)]">
                  Focus
                </dt>
                <dd className="text-base font-medium mt-1 text-[var(--text-primary)]">
                  Backend &amp; Full-Stack
                </dd>
              </div>
              <div>
                <dt className="font-pixel text-[0.65rem] uppercase text-[var(--accent-primary)]">
                  Research
                </dt>
                <dd className="text-base font-medium mt-1 text-[var(--text-primary)]">
                  1-bit Quantized LLMs (Springer)
                </dd>
              </div>
              <div>
                <dt className="font-pixel text-[0.65rem] uppercase text-[var(--accent-primary)]">
                  Honors
                </dt>
                <dd className="text-base font-medium mt-1 text-[var(--text-primary)]">
                  Google WE Scholar &amp; Batch Topper
                </dd>
              </div>
            </dl>
          </PixelFrame>
        </div>
      </SectionBand>

      {/* Band 2: Hills band for Now & Tools */}
      <SectionBand variant="hills" ariaLabel="Now and tools">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <PixelWindow
              title="now.log"
              className="md:col-span-6"
              bodyClassName="p-6 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-pixel text-sm text-[var(--accent-highlight)]">Now</h2>
                <span className="font-pixel text-[0.6rem] text-[var(--status-warn)]">
                  [PLACEHOLDER: confirm 3 items]
                </span>
              </div>

              <ul className="space-y-3">
                {NOW_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="inline-block w-2.5 h-2.5 mt-1.5 shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        boxShadow: '2px 2px 0 0 var(--pixel-ink)',
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base text-[var(--text-secondary)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </PixelWindow>

            <PixelWindow
              title="tools.cfg"
              className="md:col-span-6 md:mt-8"
              bodyClassName="p-6 sm:p-7 space-y-4"
            >
              <h2 className="font-pixel text-sm text-[var(--accent-highlight)]">Tools I use</h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Everyday setup for writing, testing, containerizing, and shipping code:
              </p>

              <ul className="flex flex-wrap gap-2.5" aria-label="Tools I use">
                {TOOLS.map((tool) => (
                  <li key={tool}>
                    <PixelTag label={tool} accent />
                  </li>
                ))}
              </ul>
            </PixelWindow>
          </div>
        </ScrollReveal>
      </SectionBand>
    </div>
  );
}
