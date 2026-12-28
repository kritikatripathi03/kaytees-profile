import { CodeIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../art/PixelIcons.tsx';

export function Footer() {
  return (
    <footer
      id="contact-footer"
      className="border-t-[3px] relative z-10"
      style={{
        backgroundColor: 'var(--bg-nav)',
        borderColor: 'var(--pixel-ink)',
      }}
    >
      <div className="site-container py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-pixel text-sm text-[var(--accent-highlight)]">
              &gt; Connect &amp; Contact
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-md">
              Want to talk engineering, systems, or collaborations? Reach out via email or any of
              the links here.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:kritika.tripathi03@gmail.com"
              className="pixel-btn pixel-btn-primary !text-[0.65rem]"
            >
              <MailIcon className="w-3.5 h-3.5" />
              <span>Email Me</span>
            </a>

            <a
              href="https://github.com/kritikatripathi03"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-secondary !text-[0.65rem]"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/kritika-tripathi-b5052a186/"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-secondary !text-[0.65rem]"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://leetcode.com/u/kritika_tripathi/"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-secondary !text-[0.65rem]"
              aria-label="LeetCode profile (opens in a new tab)"
            >
              <CodeIcon className="w-3.5 h-3.5" />
              <span>LeetCode</span>
            </a>
          </div>
        </div>

        <div
          className="pt-5 border-t-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[var(--text-muted)]"
          style={{ borderColor: 'rgba(255, 255, 255, 0.12)' }}
        >
          <p>
            <a
              href="mailto:kritika.tripathi03@gmail.com"
              className="hover:text-[var(--accent-highlight)] transition-colors underline underline-offset-4"
            >
              kritika.tripathi03@gmail.com
            </a>
          </p>
          <p className="font-pixel text-[0.6rem]">Kritika Tripathi — Built with MERN + TS</p>
        </div>
      </div>
    </footer>
  );
}
