import { DownloadIcon, GitHubIcon, LinkedInIcon } from '../components/art/PixelIcons.tsx';
import { HeroDeskScene } from '../components/art/HeroDeskScene.tsx';
import { HighlightsStrip } from '../components/home/HighlightsStrip.tsx';
import { HomeContactBlock } from '../components/home/HomeContactBlock.tsx';
import { SectionBand } from '../components/layout/SectionBand.tsx';
import { PixelButton } from '../components/ui/PixelButton.tsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.tsx';

export function HomePage() {
  return (
    <div>
      {/* Band 1: Full-width sunset-glow 2-column Hero (text left, pixel desk right) */}
      <SectionBand variant="sunset-glow" ariaLabel="Introduction">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:min-h-[calc(100vh-12rem)] py-4">
          {/* Left column: intro, tagline, buttons */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-pixel text-[0.72rem] uppercase tracking-widest text-[var(--accent-highlight)]">
              &gt; Software Engineer | Backend &amp; Full-Stack
            </p>

            <h1 className="heading-hero text-[var(--text-primary)]">
              Kritika Tripathi
              <span
                className="inline-block ml-2.5 w-3 h-7 sm:h-10 align-middle animate-pixel-blink"
                style={{ backgroundColor: 'var(--accent-primary)' }}
                aria-hidden="true"
              />
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-[var(--accent-primary)] max-w-2xl">
              &ldquo;I turn complex problems into clean, working products.&rdquo;
            </p>

            <p className="text-base sm:text-lg leading-relaxed max-w-2xl text-[var(--text-secondary)]">
              I build backend and full-stack applications with React, TypeScript, Node.js and SQL,
              deploy them with Docker and CI/CD, and work daily with AI coding agents. I have
              interned at Amazon and Bosch and now modernize enterprise systems at Sopra Steria.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <PixelButton to="/projects" variant="primary">
                View Projects
              </PixelButton>

              <div className="flex flex-wrap items-center gap-2">
                <PixelButton
                  type="button"
                  variant="secondary"
                  disabled
                  ariaLabel="Download Resume placeholder — PDF not uploaded yet"
                >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Download Resume</span>
                </PixelButton>
                <span className="font-pixel text-[0.6rem] text-[var(--status-warn)]">
                  [PLACEHOLDER: resume PDF]
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <PixelButton
                href="https://github.com/kritikatripathi03"
                target="_blank"
                variant="ghost"
                ariaLabel="GitHub profile (opens in a new tab)"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </PixelButton>

              <PixelButton
                href="https://www.linkedin.com/in/kritika-tripathi-b5052a186/"
                target="_blank"
                variant="ghost"
                ariaLabel="LinkedIn profile (opens in a new tab)"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </PixelButton>
            </div>
          </div>

          {/* Right column: large original pixel developer desk scene */}
          <div className="lg:col-span-5 w-full max-w-xl lg:max-w-none mx-auto">
            <HeroDeskScene />
          </div>
        </div>
      </SectionBand>

      {/* Band 2: Stepped hills band for Career Highlights */}
      <SectionBand variant="hills" ariaLabel="Career highlights">
        <ScrollReveal>
          <HighlightsStrip />
        </ScrollReveal>
      </SectionBand>

      {/* Band 3: Grass-strip band for Contact form */}
      <SectionBand variant="grass" ariaLabel="Contact">
        <ScrollReveal>
          <HomeContactBlock />
        </ScrollReveal>
      </SectionBand>
    </div>
  );
}
