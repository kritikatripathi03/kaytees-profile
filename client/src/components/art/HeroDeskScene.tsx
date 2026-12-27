import { useTheme } from '../../hooks/useTheme.ts';

/*
 * Large original pixel-art developer desk & laptop illustration for the right hero column.
 * Adapts window sky, lamp glow, and screen accent automatically to sunset/night mode.
 */
export function HeroDeskScene() {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const windowSkyTop = isNight ? '#060b1f' : '#32174a';
  const windowSkyBot = isNight ? '#1b2f61' : '#e0724c';
  const lampGlow = isNight ? '#7dd3fc' : '#ffe082';
  const accentA = isNight ? '#7dd3fc' : '#ff9e5e';
  const accentB = isNight ? '#a78bfa' : '#ff6fa3';
  const accentC = isNight ? '#ffd166' : '#ffe082';

  return (
    <div className="pixel-frame p-3 sm:p-4 relative" aria-hidden="true">
      <div
        className="flex items-center justify-between px-3 py-1.5 mb-2.5 border-b-2"
        style={{
          backgroundColor: 'var(--bg-topbar)',
          borderColor: 'var(--pixel-ink)',
        }}
      >
        <span className="font-pixel text-[0.6rem] text-[var(--accent-highlight)] uppercase">
          desk_setup.pix
        </span>
        <span className="font-pixel text-[0.58rem] text-[var(--status-live)]">
          {isNight ? 'NIGHT' : 'SUNSET'}
        </span>
      </div>

      <svg
        viewBox="0 0 160 128"
        className="w-full h-auto block"
        shapeRendering="crispEdges"
        style={{ backgroundColor: isNight ? '#121833' : '#2b1940' }}
      >
        {/* Cozy pixel wall window showing sunset or night sky */}
        <rect x="18" y="10" width="68" height="46" fill="#0d0618" />
        <rect x="21" y="13" width="62" height="20" fill={windowSkyTop} />
        <rect x="21" y="33" width="62" height="20" fill={windowSkyBot} />
        {isNight ? (
          <>
            <rect x="28" y="18" width="2" height="2" fill="#eef4ff" />
            <rect
              x="44"
              y="22"
              width="2"
              height="2"
              fill="#eef4ff"
              className="animate-pixel-blink"
            />
            <rect x="64" y="18" width="10" height="10" fill="#ffd166" />
            <rect x="68" y="18" width="6" height="6" fill={windowSkyTop} />
          </>
        ) : (
          <>
            <rect x="42" y="28" width="20" height="5" fill="#ffe082" />
            <rect x="38" y="33" width="28" height="5" fill="#ff9e5e" />
            <rect x="38" y="38" width="28" height="4" fill="#ff6fa3" />
          </>
        )}
        {/* Window crossbars & mountain silhouette */}
        <path fill={isNight ? '#0b122b' : '#2f1747'} d="M21 53V44h12v-4h12v4h14v-6h12v6h12v9H21z" />
        <rect x="51" y="13" width="2" height="40" fill="#0d0618" />
        <rect x="21" y="32" width="62" height="2" fill="#0d0618" />

        {/* Wall shelf with books & pixel trophy */}
        <rect x="98" y="28" width="46" height="4" fill="#0d0618" />
        <rect x="100" y="26" width="42" height="3" fill="#6b446e" />
        <rect x="104" y="16" width="5" height="10" fill={accentB} />
        <rect x="110" y="18" width="4" height="8" fill={accentA} />
        <rect x="115" y="14" width="5" height="12" fill={accentC} />
        {/* Tiny pixel trophy */}
        <rect x="130" y="16" width="8" height="6" fill="#ffd166" />
        <rect x="133" y="22" width="2" height="2" fill="#ffd166" />
        <rect x="131" y="24" width="6" height="2" fill="#ff9e5e" />

        {/* Subtle wall grid / poster */}
        <rect x="102" y="42" width="38" height="24" fill="#0d0618" />
        <rect x="104" y="44" width="34" height="20" fill={isNight ? '#1b2752' : '#422259'} />
        <rect x="108" y="48" width="12" height="2" fill={accentC} />
        <rect x="108" y="53" width="24" height="2" fill={accentA} />
        <rect x="108" y="58" width="18" height="2" fill={accentB} />

        {/* Floating pixel sparkles around laptop */}
        <rect x="30" y="64" width="3" height="3" fill={accentC} className="animate-pixel-float" />
        <rect
          x="126"
          y="72"
          width="3"
          height="3"
          fill={accentA}
          className="animate-pixel-float"
          style={{ animationDelay: '-1.5s' }}
        />

        {/* Desk lamp glow & stand */}
        <rect x="14" y="68" width="18" height="20" fill={lampGlow} opacity="0.1" />
        <rect x="20" y="62" width="10" height="6" fill={lampGlow} />
        <rect x="18" y="60" width="14" height="4" fill="#554275" />
        <rect x="16" y="64" width="2" height="28" fill="#0d0618" />
        <rect x="17" y="64" width="2" height="28" fill="#705994" />
        <rect x="12" y="90" width="12" height="4" fill="#0d0618" />

        {/* Wooden pixel desk */}
        <rect x="4" y="92" width="152" height="6" fill="#0d0618" />
        <rect x="6" y="94" width="148" height="8" fill="#6b444f" />
        <rect x="6" y="94" width="148" height="2" fill="#9c6368" />
        <rect x="10" y="102" width="10" height="26" fill="#3a2334" />
        <rect x="140" y="102" width="10" height="26" fill="#3a2334" />
        <rect x="20" y="102" width="120" height="6" fill="#211224" />

        {/* Large chunky pixel laptop on desk */}
        <rect x="42" y="48" width="76" height="44" fill="#0d0618" />
        <rect x="45" y="51" width="70" height="38" fill="#3a2b52" />
        <rect x="48" y="54" width="64" height="32" fill="#0d091f" />
        {/* Screen glow */}
        <rect x="48" y="54" width="64" height="32" fill={accentA} opacity="0.08" />
        {/* Webcam pixel */}
        <rect x="79" y="51.5" width="2" height="2" fill={accentC} />
        {/* Code lines inside laptop screen */}
        <rect x="53" y="59" width="16" height="2" fill={accentB} />
        <rect x="72" y="59" width="10" height="2" fill={accentC} />
        <rect x="57" y="64" width="26" height="2" fill={accentA} />
        <rect x="86" y="64" width="14" height="2" fill="#7ee787" />
        <rect x="57" y="69" width="18" height="2" fill={accentC} />
        <rect x="78" y="69" width="20" height="2" fill="#f0d7c4" />
        <rect x="57" y="74" width="12" height="2" fill={accentB} />
        <rect x="72" y="74" width="22" height="2" fill={accentA} />
        <rect x="53" y="79" width="8" height="2" fill="#7ee787" />
        <rect x="63" y="79" width="3" height="2" fill={accentC} className="animate-pixel-blink" />
        {/* Laptop keyboard base */}
        <rect x="34" y="88" width="92" height="6" fill="#0d0618" />
        <rect x="36" y="88" width="88" height="4" fill="#635087" />
        <rect x="72" y="89" width="16" height="2" fill="#2d1f47" />

        {/* Steaming pixel coffee mug */}
        <rect x="128" y="82" width="10" height="11" fill="#0d0618" />
        <rect x="129" y="83" width="8" height="9" fill="#fff6e8" />
        <rect x="137" y="85" width="3" height="5" fill="#fff6e8" />
        <rect x="138" y="86" width="1" height="3" fill="#2b1940" />
        <rect x="130" y="84" width="6" height="2" fill="#ff9e5e" />
        {/* Steam wisps */}
        <rect
          x="131"
          y="78"
          width="2"
          height="3"
          fill="#fff6e8"
          opacity="0.65"
          className="animate-pixel-float"
        />
        <rect
          x="134"
          y="74"
          width="2"
          height="3"
          fill="#fff6e8"
          opacity="0.45"
          className="animate-pixel-float"
          style={{ animationDelay: '-2s' }}
        />

        {/* Tiny potted pixel succulent on left */}
        <rect x="24" y="84" width="10" height="9" fill="#0d0618" />
        <rect x="25" y="85" width="8" height="7" fill="#c96b4b" />
        <rect x="24" y="83" width="10" height="2" fill="#e08862" />
        <rect x="27" y="77" width="4" height="6" fill="#4f9e6b" />
        <rect x="25" y="79" width="2" height="4" fill="#7ee787" />
        <rect x="31" y="79" width="2" height="4" fill="#7ee787" />
      </svg>
    </div>
  );
}
