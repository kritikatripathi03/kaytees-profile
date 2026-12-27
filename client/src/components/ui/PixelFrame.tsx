import type { ReactNode } from 'react';

type FrameTone = 'surface' | 'alt' | 'accent';

interface PixelFrameProps {
  children: ReactNode;
  tone?: FrameTone;
  className?: string;
}

const TONE_CLASS: Record<FrameTone, string> = {
  surface: 'pixel-frame',
  alt: 'pixel-frame pixel-frame-alt',
  accent: 'pixel-frame-accent',
};

export function PixelFrame({ children, tone = 'surface', className = '' }: PixelFrameProps) {
  return <div className={`${TONE_CLASS[tone]} ${className}`}>{children}</div>;
}
