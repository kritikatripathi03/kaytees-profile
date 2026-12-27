import { DownloadIcon, GitHubIcon, LinkedInIcon } from '../components/art/PixelIcons.tsx';
import { SunsetHeroScene } from '../components/art/SunsetHeroScene.tsx';
import { HighlightsStrip } from '../components/home/HighlightsStrip.tsx';
import { HomeContactBlock } from '../components/home/HomeContactBlock.tsx';
import { PixelButton } from '../components/ui/PixelButton.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.tsx';

export function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero section: pixel sunset/night horizon + intro card */}
      <section aria-label="Introduction" className="space-y-6">
        <SunsetHeroScene />

        <PixelWindow title="kritika_tripathi.dev" bodyClassName="p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <p className="font-pixel text-[0.7rem] uppercase tracking-widest text-[var(--accent-highlight)]">
              &gt; Software Engineer | Backend &amp; Full-Stack
            </p>
            <h1 className="font-pixel text-2xl sm:text-4xl leading-tight text-[var(--text-primary)]">
              Kritika Tripathi
              <span
                className="inline-block ml-2 w-3 h-6 sm:h-8 align-middle animate-pixel-blink"
                style={{ backgroundColor: 'var(--accent-primary)' }}
                aria-hidden="true"
              />
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-[var(--accent-primary)]">
              &ldquo;I turn complex problems into clean, working products.&rdquo;
            </p>
          </div>

          <p className="text-base sm:text-lg leading-relaxed max-w-3xl text-[var(--text-secondary)]">
            I build backend and full-stack applications with React, TypeScript, Node.js and SQL,
            deploy them with Docker and CI/CD, and work daily with AI coding agents. I have interned
            at Amazon and Bosch and now modernize enterprise systems at Sopra Steria.
          </p>

          {/* Primary actions & social links */}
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

            <div className="flex items-center gap-2 sm:ml-auto">
              <PixelButton
                href="https://github.com/kritikatripathi03"
                target="_blank"
                variant="ghost"
                ariaLabel="GitHub profile (opens in a new tab)"
              >
                <GitHubIcon className="w-4 h-4" />
                <span className="sr-only">GitHub</span>
              </PixelButton>

              <PixelButton
                href="https://www.linkedin.com/in/kritika-tripathi-b5052a186/"
                target="_blank"
                variant="ghost"
                ariaLabel="LinkedIn profile (opens in a new tab)"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span className="sr-only">LinkedIn</span>
              </PixelButton>
            </div>
          </div>
        </PixelWindow>
      </section>

      <ScrollReveal>
        <HighlightsStrip />
      </ScrollReveal>

      <ScrollReveal>
        <HomeContactBlock />
      </ScrollReveal>
    </div>
  );
}
