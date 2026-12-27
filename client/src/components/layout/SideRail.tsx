import { NavLink } from 'react-router-dom';
import { GitHubIcon, LinkedInIcon } from '../art/PixelIcons.tsx';

interface RailItem {
  label: string;
  to: string;
}

const RAIL_ITEMS: RailItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Education & Milestones', to: '/education' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
];

/*
 * Slim fixed left rail shown only on screens wider than 1280px.
 * Provides vertical route indicators and quick GitHub / LinkedIn links.
 */
export function SideRail() {
  return (
    <aside
      aria-label="Quick section navigation and social links"
      className="hidden min-[1281px]:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4 px-2 py-4 pixel-frame"
    >
      <nav aria-label="Section indicators">
        <ul className="flex flex-col items-center gap-3">
          {RAIL_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                aria-label={item.label}
                title={item.label}
                className="group relative flex items-center justify-center w-6 h-6"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`block transition-all duration-150 ${
                        isActive ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5 opacity-60 group-hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: isActive
                          ? 'var(--accent-highlight)'
                          : 'var(--text-secondary)',
                        boxShadow: '2px 2px 0 0 var(--pixel-ink)',
                      }}
                    />
                    <span
                      className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 absolute left-9 px-2 py-1 font-pixel text-[0.58rem] whitespace-nowrap transition-opacity"
                      style={{
                        backgroundColor: 'var(--bg-topbar)',
                        color: 'var(--accent-highlight)',
                        boxShadow: '2px 2px 0 0 var(--pixel-ink)',
                      }}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <span
        className="block w-5 h-[3px]"
        style={{ backgroundColor: 'var(--pixel-ink)' }}
        aria-hidden="true"
      />

      <div className="flex flex-col items-center gap-2.5">
        <a
          href="https://github.com/kritikatripathi03"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile (opens in a new tab)"
          title="GitHub"
          className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-highlight)] transition-colors"
        >
          <GitHubIcon className="w-4 h-4" />
        </a>

        <a
          href="https://www.linkedin.com/in/kritika-tripathi-b5052a186/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          title="LinkedIn"
          className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-highlight)] transition-colors"
        >
          <LinkedInIcon className="w-4 h-4" />
        </a>
      </div>
    </aside>
  );
}
