import { CodeIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../art/PixelIcons.tsx';
import { PixelButton } from '../ui/PixelButton.tsx';
import { PixelWindow } from '../ui/PixelWindow.tsx';
import { ContactForm } from './ContactForm.tsx';

export function HomeContactBlock() {
  return (
    <PixelWindow title="send_message.exe" bodyClassName="p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 lg:items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="font-pixel text-[0.68rem] uppercase tracking-widest text-[var(--accent-highlight)]">
            &gt; Contact
          </p>
          <h2 className="heading-section text-[var(--text-primary)]">Let&apos;s connect</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            I&apos;m happy to chat about backend engineering, full-stack systems, or interesting
            technical problems. Use the form or reach out directly via email and social links.
          </p>
          <p className="text-sm sm:text-base text-[var(--accent-highlight)] font-medium">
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

            <PixelButton
              href="https://leetcode.com/u/kritika_tripathi/"
              target="_blank"
              variant="secondary"
              ariaLabel="LeetCode profile (opens in a new tab)"
            >
              <CodeIcon className="w-4 h-4" />
              <span>LeetCode</span>
            </PixelButton>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </PixelWindow>
  );
}
