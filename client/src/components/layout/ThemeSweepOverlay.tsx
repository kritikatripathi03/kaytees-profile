import { useTheme } from '../../hooks/useTheme.ts';

/*
 * Plays a quick sunrise/sunset horizon sweep overlay when the user toggles the theme.
 * Using sweepCount as the React key replays the CSS keyframe cleanly without timers.
 */
export function ThemeSweepOverlay() {
  const { theme, sweepCount } = useTheme();

  if (sweepCount === 0) {
    return null;
  }

  return (
    <div
      key={sweepCount}
      aria-hidden="true"
      className={`theme-sweep ${theme === 'sunset' ? 'theme-sweep-sunset' : 'theme-sweep-night'}`}
    />
  );
}
