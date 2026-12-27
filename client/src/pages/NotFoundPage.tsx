import { SectionBand } from '../components/layout/SectionBand.tsx';
import { PixelButton } from '../components/ui/PixelButton.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';

export function NotFoundPage() {
  return (
    <SectionBand variant="night-sky" ariaLabel="Page not found">
      <div className="py-10 max-w-2xl mx-auto">
        <PixelWindow title="error_404.rom" bodyClassName="p-6 sm:p-10 text-center space-y-6">
          <svg
            viewBox="0 0 64 40"
            className="w-32 h-20 mx-auto"
            aria-hidden="true"
            shapeRendering="crispEdges"
          >
            <rect x="6" y="4" width="52" height="32" fill="#3a2b52" />
            <rect x="10" y="8" width="44" height="22" fill="#140b24" />
            <rect x="4" y="6" width="2" height="28" fill="#0d0618" />
            <rect x="58" y="6" width="2" height="28" fill="#0d0618" />
            <rect x="6" y="2" width="52" height="2" fill="#0d0618" />
            <rect x="6" y="36" width="52" height="2" fill="#0d0618" />
            <rect x="20" y="13" width="4" height="4" fill="#ff9e5e" />
            <rect x="40" y="13" width="4" height="4" fill="#ff9e5e" />
            <rect x="24" y="23" width="16" height="2" fill="#ff6fa3" />
            <rect x="20" y="25" width="4" height="2" fill="#ff6fa3" />
            <rect x="40" y="25" width="4" height="2" fill="#ff6fa3" />
          </svg>

          <div className="space-y-2">
            <p className="heading-hero text-[var(--accent-highlight)]">404</p>
            <h1 className="font-pixel text-lg sm:text-xl text-[var(--text-primary)]">
              Stage Not Found
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto">
              Looks like this level doesn&apos;t exist (or moved to another route). Head back to the
              start screen or explore my projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <PixelButton to="/" variant="primary">
              Back to Home
            </PixelButton>
            <PixelButton to="/projects" variant="secondary">
              View Projects
            </PixelButton>
          </div>
        </PixelWindow>
      </div>
    </SectionBand>
  );
}
