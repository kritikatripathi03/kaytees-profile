import { PixelFrame } from '../ui/PixelFrame.tsx';

interface HighlightItem {
  badge: string;
  text: string;
  offset?: boolean;
}

const HIGHLIGHTS: HighlightItem[] = [
  { badge: 'EXP', text: 'Interned at Amazon and Bosch' },
  { badge: 'PUB', text: 'Published in Springer (LLMs)', offset: true },
  { badge: 'AWD', text: 'Pinnacle and SPOT awards' },
  { badge: 'DSA', text: '500+ LeetCode problems', offset: true },
];

export function HighlightsStrip() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="heading-section text-[var(--text-primary)]">Highlights</h2>
        <span className="font-pixel text-[0.65rem] uppercase tracking-widest text-[var(--accent-highlight)]">
          &gt; Snapshot
        </span>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {HIGHLIGHTS.map((item) => (
          <li key={item.text} className={item.offset ? 'xl:mt-6' : ''}>
            <PixelFrame
              tone="alt"
              className="h-full p-5 sm:p-6 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-1"
            >
              <span className="font-pixel text-[0.7rem] text-[var(--accent-primary)]">
                [{item.badge}]
              </span>
              <p className="text-base sm:text-lg font-medium leading-snug text-[var(--text-primary)]">
                {item.text}
              </p>
            </PixelFrame>
          </li>
        ))}
      </ul>
    </div>
  );
}
