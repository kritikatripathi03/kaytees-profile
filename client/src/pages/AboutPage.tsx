import { PixelButton } from '../components/ui/PixelButton.tsx';
import { PixelFrame } from '../components/ui/PixelFrame.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const NOW_ITEMS: string[] = [
  'Modernizing a legacy enterprise application',
  'Building side projects',
  'Sharpening data structures and system design',
];

const TOOLS: string[] = ['VS Code', 'Git', 'Docker', 'Postman', 'GitHub Copilot'];

export function AboutPage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        kicker="player_profile"
        title="About"
        subtitle="Backend & full-stack engineer working across enterprise systems, cloud, and AI."
        as="h1"
      />

      {/* Primary bio window */}
      <PixelWindow title="about_me.txt" bodyClassName="p-6 sm:p-8 space-y-5">
        <div className="space-y-4 text-base sm:text-lg leading-relaxed max-w-3xl text-[var(--text-secondary)]">
          <p>
            I&apos;m a backend and full-stack engineer working across enterprise systems, cloud and
            AI. Recognized with the{' '}
            <strong className="text-[var(--text-primary)]">Pinnacle and SPOT awards</strong> at
            Sopra Steria.
          </p>
          <p>
            First author of a published survey on 1-bit quantized LLMs (Springer), a{' '}
            <strong className="text-[var(--text-primary)]">Google Women Engineers scholar</strong>{' '}
            and batch topper in B.Tech Computer Science (AI &amp; ML). I like hard problems, clean
            code and teams that learn fast.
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

      {/* Secondary panels: Now & Tools */}
      <div className="grid gap-6 md:grid-cols-2">
        <PixelWindow title="now.log" bodyClassName="p-5 sm:p-6 space-y-4">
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
                <span className="text-sm sm:text-base text-[var(--text-secondary)]">{item}</span>
              </li>
            ))}
          </ul>
        </PixelWindow>

        <PixelWindow title="tools.cfg" bodyClassName="p-5 sm:p-6 space-y-4">
          <h2 className="font-pixel text-sm text-[var(--accent-highlight)]">Tools I use</h2>

          <p className="text-sm text-[var(--text-secondary)]">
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

      {/* Quick summary strip */}
      <PixelFrame tone="alt" className="p-5 sm:p-6">
        <dl className="grid gap-4 sm:grid-cols-3 text-center sm:text-left">
          <div>
            <dt className="font-pixel text-[0.65rem] uppercase text-[var(--accent-primary)]">
              Focus
            </dt>
            <dd className="text-sm sm:text-base font-medium mt-1 text-[var(--text-primary)]">
              Backend &amp; Full-Stack
            </dd>
          </div>
          <div>
            <dt className="font-pixel text-[0.65rem] uppercase text-[var(--accent-primary)]">
              Research
            </dt>
            <dd className="text-sm sm:text-base font-medium mt-1 text-[var(--text-primary)]">
              1-bit Quantized LLMs (Springer)
            </dd>
          </div>
          <div>
            <dt className="font-pixel text-[0.65rem] uppercase text-[var(--accent-primary)]">
              Honors
            </dt>
            <dd className="text-sm sm:text-base font-medium mt-1 text-[var(--text-primary)]">
              Google WE Scholar &amp; Batch Topper
            </dd>
          </div>
        </dl>
      </PixelFrame>
    </div>
  );
}
