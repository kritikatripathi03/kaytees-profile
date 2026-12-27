import { PixelButton } from '../components/ui/PixelButton.tsx';
import { PixelFrame } from '../components/ui/PixelFrame.tsx';
import { PixelLaptop } from '../components/ui/PixelLaptop.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

interface StagePlaceholderProps {
  title: string;
  stageLabel: string;
  description: string;
  showShowcase?: boolean;
}

export function StagePlaceholder({
  title,
  stageLabel,
  description,
  showShowcase = false,
}: StagePlaceholderProps) {
  return (
    <div className="space-y-8">
      <SectionHeading kicker={stageLabel} title={title} subtitle={description} as="h1" />

      <PixelWindow title={`${title.toLowerCase().replaceAll(' ', '_')}.exe`}>
        <p className="text-[var(--text-secondary)]">
          This route is wired into the Stage 2 layout shell. Full content for{' '}
          <strong className="text-[var(--text-primary)]">{title}</strong> will be built in{' '}
          <span className="font-pixel text-xs text-[var(--accent-highlight)]">{stageLabel}</span>.
        </p>
      </PixelWindow>

      {showShowcase ? (
        <div className="space-y-6">
          <h2 className="font-pixel text-sm text-[var(--accent-highlight)]">
            &gt; Design System Preview
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <PixelFrame className="p-5 space-y-4">
              <p className="font-pixel text-xs text-[var(--accent-primary)]">PixelFrame + Tags</p>
              <p className="text-sm text-[var(--text-secondary)]">
                Stepped pixel borders and hard drop shadows made with pure CSS{' '}
                <code className="text-[var(--accent-highlight)]">box-shadow</code>.
              </p>
              <div className="flex flex-wrap gap-2">
                <PixelTag label="TypeScript" accent />
                <PixelTag label="React" />
                <PixelTag label="Node.js" />
                <PixelTag label="MongoDB" />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <PixelButton to="/projects" variant="primary">
                  Primary
                </PixelButton>
                <PixelButton to="/about" variant="secondary">
                  Secondary
                </PixelButton>
                <PixelButton to="/skills" variant="ghost">
                  Ghost
                </PixelButton>
              </div>
            </PixelFrame>

            <PixelLaptop title="PixelLaptop preview">
              <p className="font-pixel text-xs text-[var(--accent-highlight)] mb-2">
                pixel_laptop.tsx
              </p>
              <p className="text-sm text-[var(--text-secondary)] flex-1">
                Reusable frame ready to hold project cards in Stage 7.
              </p>
              <div className="pt-4 flex gap-2">
                <PixelTag label="Stage 7" accent />
                <PixelTag label="CSS Only" />
              </div>
            </PixelLaptop>
          </div>
        </div>
      ) : null}
    </div>
  );
}
