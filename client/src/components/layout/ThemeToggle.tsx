import { useTheme } from '../../hooks/useTheme.ts';
import { MoonIcon, SunIcon } from '../art/PixelIcons.tsx';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isSunset = theme === 'sunset';
  const nextThemeLabel = isSunset ? 'night' : 'sunset';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="pixel-btn pixel-btn-secondary !px-3 !py-2 !text-[0.65rem]"
      aria-label={`Switch to ${nextThemeLabel} theme`}
      title={`Switch to ${nextThemeLabel} theme`}
    >
      {isSunset ? (
        <>
          <MoonIcon className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
          <span className="hidden sm:inline">Night</span>
        </>
      ) : (
        <>
          <SunIcon className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
          <span className="hidden sm:inline">Sunset</span>
        </>
      )}
    </button>
  );
}
