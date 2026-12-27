import { useTheme } from '../../hooks/useTheme.ts';

/*
 * Original retro pixel-art horizon scene built purely with inline SVG rectangles.
 * Marked aria-hidden="true" so screen readers skip purely decorative artwork.
 */
export function SunsetHeroScene() {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const skyTop = isNight ? '#060a1c' : '#261242';
  const skyMid = isNight ? '#111c45' : '#6e2c5c';
  const skyHorizon = isNight ? '#21366e' : '#e0724c';

  const mountainBack = isNight ? '#16224a' : '#4a1f4b';
  const mountainMid = isNight ? '#0f1838' : '#32153d';
  const mountainFront = isNight ? '#090f26' : '#1f0e2f';

  const cloudLight = isNight ? '#44598c' : '#ffcf9e';
  const cloudShade = isNight ? '#2c3d6b' : '#f08a6c';

  return (
    <div
      className="relative w-full h-56 sm:h-72 overflow-hidden pixel-frame"
      aria-hidden="true"
      style={{
        background: `linear-gradient(180deg, ${skyTop} 0%, ${skyMid} 58%, ${skyHorizon} 100%)`,
      }}
    >
      {/* Twinkling pixel stars (stronger in night mode, subtle dusk stars in sunset) */}
      <svg
        viewBox="0 0 320 120"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        <g fill={isNight ? '#eef4ff' : '#ffe9b8'} opacity={isNight ? 0.95 : 0.45}>
          <rect x="24" y="12" width="2" height="2" />
          <rect x="68" y="20" width="2" height="2" />
          <rect x="118" y="9" width="2" height="2" />
          <rect x="164" y="18" width="2" height="2" />
          <rect x="210" y="8" width="2" height="2" />
          <rect x="256" y="22" width="2" height="2" />
          <rect x="292" y="12" width="2" height="2" />
          <rect x="44" y="34" width="2" height="2" className="animate-pixel-blink" />
          <rect x="278" y="36" width="2" height="2" className="animate-pixel-blink" />
          {isNight ? (
            <>
              <rect x="88" y="38" width="2" height="2" />
              <rect x="142" y="28" width="2" height="2" />
              <rect x="234" y="30" width="2" height="2" />
              <rect x="190" y="42" width="2" height="2" className="animate-pixel-blink" />
              <rect x="14" y="46" width="2" height="2" />
              <rect x="304" y="44" width="2" height="2" />
            </>
          ) : null}
        </g>

        {/* Celestial body: stepped sunset sun OR pixel moon */}
        {isNight ? (
          <g className="animate-pixel-float">
            <rect x="234" y="22" width="24" height="24" fill="#ffd166" />
            <rect x="238" y="18" width="16" height="4" fill="#ffd166" />
            <rect x="238" y="46" width="16" height="4" fill="#ffd166" />
            <rect x="230" y="26" width="4" height="16" fill="#ffd166" />
            <rect x="258" y="26" width="4" height="16" fill="#ffd166" />
            {/* Craters / crescent cutout shadow */}
            <rect x="242" y="20" width="14" height="16" fill={skyTop} opacity="0.92" />
            <rect x="246" y="18" width="10" height="4" fill={skyTop} opacity="0.92" />
            <rect x="246" y="36" width="10" height="4" fill={skyTop} opacity="0.92" />
          </g>
        ) : (
          <g>
            {/* Outer warm pixel glow */}
            <rect x="132" y="38" width="56" height="44" fill="#ff9e5e" opacity="0.22" />
            <rect x="140" y="32" width="40" height="54" fill="#ffb37a" opacity="0.28" />
            {/* Stepped 8-bit sun disc with horizontal scanline stripes */}
            <rect x="146" y="38" width="28" height="4" fill="#fff1a8" />
            <rect x="140" y="42" width="40" height="6" fill="#ffe082" />
            <rect x="136" y="48" width="48" height="6" fill="#ffc266" />
            <rect x="136" y="54" width="48" height="4" fill="#ff9e5e" />
            <rect x="136" y="60" width="48" height="4" fill="#ff8469" />
            <rect x="136" y="66" width="48" height="4" fill="#ff6fa3" />
            <rect x="140" y="72" width="40" height="4" fill="#e85b86" />
          </g>
        )}

        {/* Gently drifting pixel cloud — left */}
        <g className="animate-pixel-drift">
          <rect x="36" y="38" width="18" height="4" fill={cloudLight} />
          <rect x="26" y="42" width="38" height="4" fill={cloudLight} />
          <rect x="18" y="46" width="54" height="4" fill={cloudLight} />
          <rect x="18" y="50" width="54" height="3" fill={cloudShade} />
        </g>

        {/* Gently drifting pixel cloud — right */}
        <g className="animate-pixel-drift" style={{ animationDelay: '-7s' }}>
          <rect x="218" y="52" width="16" height="4" fill={cloudLight} />
          <rect x="206" y="56" width="40" height="4" fill={cloudLight} />
          <rect x="200" y="60" width="52" height="3" fill={cloudShade} />
        </g>

        {/* Back mountain range (stepped pixel silhouettes) */}
        <path
          fill={mountainBack}
          d="M0 120V82h16v-8h16v-8h16v8h16v8h12v-6h12v-6h16v6h16v6h12v8h20v-4h16v4h24v-8h16v-10h16v-6h16v6h16v10h16v8h16v-6h16v-6h20v6h16v46H0z"
        />

        {/* Mid mountain range */}
        <path
          fill={mountainMid}
          d="M0 120V92h20v-8h16v-6h14v6h16v8h22v6h18v-8h16v-6h16v6h18v8h20v-6h18v-8h18v8h16v6h20v-8h16v-10h16v-6h16v6h14v10h10v30H0z"
        />

        {/* Foreground ridge */}
        <path
          fill={mountainFront}
          d="M0 120V104h24v-6h20v6h28v4h32v-4h20v-6h18v6h24v4h30v-6h22v6h26v4h24v-6h20v-4h32v20H0z"
        />

        {/* Subtle horizon highlight line on foreground ridge */}
        <g fill={isNight ? '#3d589c' : '#ff9e5e'} opacity="0.35">
          <rect x="24" y="98" width="20" height="2" />
          <rect x="124" y="98" width="18" height="2" />
          <rect x="196" y="102" width="22" height="2" />
          <rect x="268" y="102" width="20" height="2" />
        </g>
      </svg>

      {/* Small retro status label anchored bottom-left */}
      <div
        className="absolute bottom-3 left-3 px-2.5 py-1 font-pixel text-[0.6rem] uppercase"
        style={{
          backgroundColor: 'var(--bg-nav)',
          color: 'var(--accent-highlight)',
          boxShadow: '2px 2px 0 0 var(--pixel-ink)',
        }}
      >
        {isNight ? 'Mode: Night Shift' : 'Mode: Sunset Build'}
      </div>
    </div>
  );
}
