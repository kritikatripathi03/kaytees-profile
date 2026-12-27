import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CloseIcon, MenuIcon } from '../art/PixelIcons.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Education & Milestones', to: '/education' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu when pressing Escape for good keyboard UX.
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm border-b-[3px]"
      style={{
        backgroundColor: 'var(--bg-nav)',
        borderColor: 'var(--pixel-ink)',
      }}
    >
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
        aria-label="Primary navigation"
      >
        {/* Brand monogram */}
        <Link
          to="/"
          onClick={closeMenu}
          className="font-pixel text-sm sm:text-base flex items-center gap-2 text-[var(--accent-highlight)] hover:text-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0"
        >
          <span
            className="inline-block w-3 h-3"
            style={{
              backgroundColor: 'var(--accent-primary)',
              boxShadow: '2px 2px 0 0 var(--pixel-ink)',
            }}
            aria-hidden="true"
          />
          <span>KT</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-pixel text-[0.65rem] px-3 py-2 transition-colors whitespace-nowrap block ${
                    isActive
                      ? 'text-[var(--btn-primary-text)] bg-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--accent-highlight)] hover:bg-[var(--bg-surface-alt)]'
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
                        boxShadow: '2px 2px 0 0 var(--pixel-ink)',
                      }
                    : undefined
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right controls: theme toggle + mobile hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />

          <button
            type="button"
            className="lg:hidden pixel-btn pixel-btn-secondary !p-2"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t-[3px] px-4 pb-5 pt-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--pixel-ink)',
          }}
        >
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `font-pixel text-xs px-3 py-2.5 block transition-colors ${
                      isActive
                        ? 'text-[var(--btn-primary-text)] bg-[var(--accent-primary)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]'
                    }`
                  }
                  style={({ isActive }) =>
                    isActive
                      ? {
                          boxShadow: '3px 3px 0 0 var(--pixel-ink)',
                        }
                      : undefined
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
