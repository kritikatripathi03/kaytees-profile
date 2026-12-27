import type { ReactNode } from 'react';

interface PixelLaptopProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function PixelLaptop({ title, children, className = '' }: PixelLaptopProps) {
  return (
    <article className={`flex flex-col ${className}`} aria-label={title}>
      <div className="pixel-laptop-lid flex-1 flex flex-col">
        {/* Tiny webcam indicator pixel */}
        <div className="flex items-center justify-center mb-2" aria-hidden="true">
          <span
            className="block w-2 h-2"
            style={{ backgroundColor: 'var(--accent-highlight)', opacity: 0.75 }}
          />
        </div>

        <div className="pixel-laptop-screen p-4 sm:p-5 min-h-[220px] flex-1 flex flex-col">
          {children}
        </div>
      </div>

      {/* Stepped keyboard deck base */}
      <div className="pixel-laptop-base flex items-center justify-center" aria-hidden="true">
        <span
          className="block w-16 h-1.5"
          style={{ backgroundColor: 'var(--pixel-ink)', opacity: 0.45 }}
        />
      </div>
    </article>
  );
}
