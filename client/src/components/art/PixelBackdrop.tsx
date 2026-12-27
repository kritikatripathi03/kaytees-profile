import { useTheme } from '../../hooks/useTheme.ts';

interface StarPoint {
  left: string;
  top: string;
  size: number;
  blink?: boolean;
}

const STARS: StarPoint[] = [
  { left: '4%', top: '8%', size: 3 },
  { left: '11%', top: '18%', size: 4, blink: true },
  { left: '19%', top: '6%', size: 3 },
  { left: '28%', top: '22%', size: 3, blink: true },
  { left: '36%', top: '11%', size: 4 },
  { left: '47%', top: '15%', size: 3 },
  { left: '56%', top: '7%', size: 4, blink: true },
  { left: '66%', top: '19%', size: 3 },
  { left: '74%', top: '9%', size: 4 },
  { left: '83%', top: '24%', size: 3, blink: true },
  { left: '91%', top: '12%', size: 4 },
  { left: '96%', top: '26%', size: 3 },
  { left: '7%', top: '34%', size: 3 },
  { left: '22%', top: '38%', size: 3 },
  { left: '61%', top: '32%', size: 3, blink: true },
  { left: '88%', top: '37%', size: 3 },
];

/*
 * Full-bleed fixed background spanning 100vw x 100vh behind every page.
 * Renders the pixel sky, twinkling stars, sun/moon orb, drifting clouds, and horizon hills.
 */
export function PixelBackdrop() {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const cloudLight = isNight ? '#44598c' : '#ffcf9e';
  const cloudShade = isNight ? '#2c3d6b' : '#f08a6c';
  const hillBack = isNight ? '#111b3f' : '#4a1f4b';
  const hillFront = isNight ? '#090f26' : '#261136';

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{
        backgroundImage: 'radial-gradient(var(--bg-grid-dot) 1px, transparent 1px), var(--bg-sky)',
        backgroundSize: '18px 18px, 100% 100%',
      }}
    >
      {/* Twinkling pixel stars distributed across the full monitor width */}
      {STARS.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className={`absolute block ${star.blink ? 'animate-pixel-blink' : ''}`}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            backgroundColor: isNight ? '#eef4ff' : '#ffe9b8',
            opacity: isNight ? 0.9 : 0.45,
          }}
        />
      ))}

      {/* Celestial orb positioned in the upper-right sky */}
      <svg
        viewBox="0 0 64 64"
        className="absolute top-[11vh] right-[6vw] w-24 h-24 sm:w-32 sm:h-32 opacity-80"
        shapeRendering="crispEdges"
      >
        {isNight ? (
          <g className="animate-pixel-float">
            <rect x="16" y="8" width="28" height="4" fill="#ffd166" />
            <rect x="12" y="12" width="36" height="4" fill="#ffd166" />
            <rect x="8" y="16" width="44" height="28" fill="#ffd166" />
            <rect x="12" y="44" width="36" height="4" fill="#ffd166" />
            <rect x="16" y="48" width="28" height="4" fill="#ffd166" />
            {/* Crescent shadow cutout */}
            <rect x="28" y="8" width="24" height="28" fill="#0b122b" opacity="0.95" />
            <rect x="24" y="12" width="24" height="20" fill="#0b122b" opacity="0.95" />
          </g>
        ) : (
          <g>
            <rect x="12" y="10" width="40" height="6" fill="#fff1a8" opacity="0.28" />
            <rect x="6" y="16" width="52" height="32" fill="#ff9e5e" opacity="0.2" />
            <rect x="18" y="12" width="28" height="6" fill="#fff1a8" />
            <rect x="12" y="18" width="40" height="8" fill="#ffe082" />
            <rect x="8" y="26" width="48" height="6" fill="#ffc266" />
            <rect x="8" y="34" width="48" height="5" fill="#ff9e5e" />
            <rect x="10" y="41" width="44" height="4" fill="#ff6fa3" />
            <rect x="16" y="47" width="32" height="4" fill="#e85b86" />
          </g>
        )}
      </svg>

      {/* Drifting pixel clouds crossing the full viewport width */}
      <svg
        viewBox="0 0 80 20"
        className="absolute top-[16vh] left-0 w-36 sm:w-48 opacity-45 animate-cloud-slow"
        shapeRendering="crispEdges"
      >
        <rect x="20" y="2" width="28" height="4" fill={cloudLight} />
        <rect x="12" y="6" width="48" height="4" fill={cloudLight} />
        <rect x="4" y="10" width="68" height="4" fill={cloudLight} />
        <rect x="4" y="14" width="68" height="3" fill={cloudShade} />
      </svg>

      <svg
        viewBox="0 0 72 18"
        className="absolute top-[30vh] left-0 w-28 sm:w-40 opacity-35 animate-cloud-mid"
        style={{ animationDelay: '-22s' }}
        shapeRendering="crispEdges"
      >
        <rect x="18" y="2" width="24" height="4" fill={cloudLight} />
        <rect x="10" y="6" width="44" height="4" fill={cloudLight} />
        <rect x="2" y="10" width="64" height="4" fill={cloudLight} />
        <rect x="2" y="14" width="64" height="3" fill={cloudShade} />
      </svg>

      <svg
        viewBox="0 0 80 20"
        className="absolute top-[52vh] left-0 w-32 sm:w-44 opacity-25 animate-cloud-slow"
        style={{ animationDelay: '-40s' }}
        shapeRendering="crispEdges"
      >
        <rect x="22" y="2" width="22" height="4" fill={cloudLight} />
        <rect x="12" y="6" width="46" height="4" fill={cloudLight} />
        <rect x="4" y="10" width="64" height="4" fill={cloudLight} />
        <rect x="4" y="14" width="64" height="3" fill={cloudShade} />
      </svg>

      {/* Distant stepped pixel horizon hills spanning edge to edge */}
      <svg
        viewBox="0 0 400 80"
        className="absolute bottom-0 left-0 w-full h-36 sm:h-48 opacity-65"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        <path
          fill={hillBack}
          d="M0 80V44h24v-8h20v-8h20v8h20v8h16v-6h20v-10h22v10h20v12h24v-6h22v6h24v-10h22v-12h24v12h20v10h24v-8h22v-6h24v6h18v12h12v24H0z"
        />
        <path
          fill={hillFront}
          d="M0 80V58h28v-8h24v8h32v6h28v-8h26v-6h26v6h28v8h30v-8h26v-10h26v10h24v8h28v-6h24v-8h28v8h22v22H0z"
        />
      </svg>
    </div>
  );
}
