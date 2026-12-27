import type { ReactNode } from 'react';

export type BandVariant = 'sunset-glow' | 'hills' | 'grass' | 'night-sky';

interface SectionBandProps {
  variant: BandVariant;
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
  id?: string;
}

const BAND_CLASS: Record<BandVariant, string> = {
  'sunset-glow': 'band band-sunset-glow',
  hills: 'band band-hills',
  grass: 'band band-grass',
  'night-sky': 'band band-night-sky',
};

/*
 * Full-bleed edge-to-edge section band with a distinct pixel setting per variant.
 * Inner content stays aligned to the fluid 1400px 12-column container.
 */
export function SectionBand({
  variant,
  children,
  ariaLabel,
  className = '',
  id,
}: SectionBandProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={`${BAND_CLASS[variant]} ${className}`}>
      {variant === 'grass' ? <div className="pixel-grass-strip" aria-hidden="true" /> : null}

      {variant === 'hills' ? (
        <svg
          viewBox="0 0 320 18"
          preserveAspectRatio="none"
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="absolute -top-[17px] left-0 w-full h-[18px] block pointer-events-none"
        >
          <path
            fill="var(--band-hill-accent)"
            d="M0 18V10h16V6h20v4h24v2h18V6h24V2h22v6h24v4h22V8h26V4h22v6h20v2h24V6h22v6h18v6H0z"
          />
          <path
            fill="var(--band-hill-color)"
            d="M0 18v-4h20v-4h24v4h28v-2h24v-4h22v4h26v2h24v-4h28v-4h22v4h28v2h24v-4h26v8H0z"
          />
        </svg>
      ) : null}

      <div className="site-container relative">{children}</div>
    </section>
  );
}
