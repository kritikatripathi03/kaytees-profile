import type { ReactNode } from 'react';

interface PixelWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function PixelWindow({
  title,
  children,
  className = '',
  bodyClassName = 'p-5 sm:p-6',
}: PixelWindowProps) {
  return (
    <section className={`pixel-frame ${className}`} aria-label={title}>
      <div
        className="flex items-center justify-between gap-3 px-4 py-2.5 border-b-[3px]"
        style={{
          backgroundColor: 'var(--bg-topbar)',
          borderColor: 'var(--pixel-ink)',
        }}
      >
        <span className="font-pixel text-[0.7rem] tracking-wide uppercase truncate text-[var(--accent-highlight)]">
          {title}
        </span>

        {/* Decorative retro window control pixels */}
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span
            className="block w-3 h-3"
            style={{
              backgroundColor: 'var(--accent-highlight)',
              boxShadow: 'inset -2px -2px 0 0 rgba(0,0,0,0.3)',
            }}
          />
          <span
            className="block w-3 h-3"
            style={{
              backgroundColor: 'var(--accent-primary)',
              boxShadow: 'inset -2px -2px 0 0 rgba(0,0,0,0.3)',
            }}
          />
          <span
            className="block w-3 h-3"
            style={{
              backgroundColor: 'var(--accent-secondary)',
              boxShadow: 'inset -2px -2px 0 0 rgba(0,0,0,0.3)',
            }}
          />
        </div>
      </div>

      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
