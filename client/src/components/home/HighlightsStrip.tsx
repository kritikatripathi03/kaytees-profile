import { PixelFrame } from '../ui/PixelFrame.tsx';

interface HighlightItem {
  badge: string;
  text: string;
}

const HIGHLIGHTS: HighlightItem[] = [
  { badge: 'EXP', text: 'Interned at Amazon and Bosch' },
  { badge: 'PUB', text: 'Published in Springer (LLMs)' },
  { badge: 'AWD', text: 'Pinnacle and SPOT awards' },
  { badge: 'DSA', text: '500+ LeetCode problems' },
];

export function HighlightsStrip() {
  return (
    <section aria-label="Career highlights" className="space-y-4">
      <h2 className="font-pixel text-xs sm:text-sm uppercase tracking-wider text-[var(--accent-highlight)]">
        &gt; Highlights
      </h2>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((item) => (
          <li key={item.text}>
            <PixelFrame
              tone="alt"
              className="h-full p-4 flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-1"
            >
              <span className="font-pixel text-[0.65rem] text-[var(--accent-primary)]">
                [{item.badge}]
              </span>
              <p className="text-sm sm:text-base font-medium leading-snug text-[var(--text-primary)]">
                {item.text}
              </p>
            </PixelFrame>
          </li>
        ))}
      </ul>
    </section>
  );
}
