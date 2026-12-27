import type { ReactNode } from 'react';
import { PixelBackdrop } from '../art/PixelBackdrop.tsx';
import { Footer } from './Footer.tsx';
import { Navbar } from './Navbar.tsx';
import { PixelCursorTrail } from './PixelCursorTrail.tsx';
import { SideRail } from './SideRail.tsx';
import { ThemeSweepOverlay } from './ThemeSweepOverlay.tsx';
import { XpProgressBar } from './XpProgressBar.tsx';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <PixelBackdrop />
      <ThemeSweepOverlay />
      <PixelCursorTrail />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />
      <XpProgressBar />
      <SideRail />

      {/* No max-width cap on <main> so each page's SectionBand spans 100% browser width */}
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
}
