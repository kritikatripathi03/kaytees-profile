import { CodeIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../art/PixelIcons.tsx';
import { PixelButton } from '../ui/PixelButton.tsx';
import { PixelWindow } from '../ui/PixelWindow.tsx';
import { ContactForm } from './ContactForm.tsx';

export function HomeContactBlock() {
  return (
    <section aria-label="Contact" className="pt-2">
            <PixelWindow title="send_message.exe" bodyClassName="p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div className="space-y-4">
                  <h2 className="font-pixel text-lg sm:text-xl text-[var(--text-primary)]">
                    Let&apos;s connect
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    I&apos;m happy to chat about backend engineering, full-stack systems, or interesting
                    technical problems. Use the form or reach out directly via email and social links.
                  </p>
                  <p className="text-sm text-[var(--accent-highlight)] font-medium">
                    <a
                      href="mailto:kritika.tripathi03@gmail.com"
                      className="underline underline-offset-4 hover:text-[var(--accent-primary)] transition-colors"
                    >
                      kritika.tripathi03@gmail.com
                    </a>
                  </p>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <PixelButton href="mailto:kritika.tripathi03@gmail.com" variant="secondary">
                          <MailIcon className="w-4 h-4" />
                          <span>Email</span>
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
                  </div>

                <ContactForm />
              </div>
            </PixelWindow>
          </section>
          );
}
