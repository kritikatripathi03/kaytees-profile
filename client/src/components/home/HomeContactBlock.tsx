import { CodeIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../art/PixelIcons.tsx';
import { PixelButton } from '../ui/PixelButton.tsx';
import { PixelWindow } from '../ui/PixelWindow.tsx';

export function HomeContactBlock() {
  return (
    <section aria-label="Contact" className="pt-2">
      <PixelWindow title="contact.txt">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div className="space-y-3">
            <h2 className="font-pixel text-lg sm:text-xl text-[var(--text-primary)]">
              Let&apos;s connect
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              I&apos;m happy to chat about backend engineering, full-stack systems, or interesting
              technical problems. Drop me an email or find me on these profiles.
            </p>
            <p className="text-sm text-[var(--accent-highlight)] font-medium">
              <a
                href="mailto:kritika.tripathi03@gmail.com"
                className="underline underline-offset-4 hover:text-[var(--accent-primary)] transition-colors"
              >
                kritika.tripathi03@gmail.com
              </a>
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <PixelButton href="mailto:kritika.tripathi03@gmail.com" variant="primary">
                <MailIcon className="w-4 h-4" />
                <span>Send Email</span>
              </PixelButton>

              <PixelButton
                href="https://github.com/kritikatripathi03"
                target="_blank"
                variant="secondary"
                ariaLabel="GitHub profile (opens in a new tab)"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </PixelButton>

              <PixelButton
                href="https://www.linkedin.com/in/kritika-tripathi-b5052a186/"
                target="_blank"
                variant="secondary"
                ariaLabel="LinkedIn profile (opens in a new tab)"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </PixelButton>

              <span className="pixel-tag" title="LeetCode profile URL pending">
                <CodeIcon className="w-3.5 h-3.5 mr-1.5 text-[var(--accent-highlight)]" />
                LeetCode: [PLACEHOLDER]
              </span>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              Interactive contact form (validated with Zod and saved to MongoDB) will be added in{' '}
              <span className="font-pixel text-[0.65rem] text-[var(--accent-highlight)]">
                Stage 10
              </span>
              .
            </p>
          </div>
        </div>
      </PixelWindow>
    </section>
  );
}
