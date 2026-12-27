interface IconProps {
  className?: string;
}

/* Original small pixel-grid inline SVG icons (crisp edges, zero external icon library). */

export function SunIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="13" width="2" height="2" />
      <rect x="1" y="7" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="5" y="5" width="6" height="6" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="6" y="2" width="4" height="2" />
      <rect x="4" y="4" width="4" height="2" />
      <rect x="3" y="6" width="4" height="4" />
      <rect x="4" y="10" width="6" height="2" />
      <rect x="6" y="12" width="6" height="2" />
      <rect x="10" y="10" width="3" height="2" />
      <rect x="11" y="3" width="2" height="2" />
    </svg>
  );
}

export function MenuIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="2" y="3" width="12" height="2" />
      <rect x="2" y="7" width="12" height="2" />
      <rect x="2" y="11" width="12" height="2" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="9" y="5" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="5" y="9" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path d="M4 1h2v2H4zM10 1h2v2h-2zM3 3h10v2H3zM2 5h12v4H2zM3 9h10v2H3zM5 11h2v4H5zM9 11h2v4H9zM1 7h1v2H1zM14 7h1v2h-1z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="2" y="2" width="3" height="3" />
      <rect x="2" y="6" width="3" height="8" />
      <rect x="7" y="6" width="3" height="8" />
      <rect x="10" y="6" width="3" height="2" />
      <rect x="11" y="8" width="3" height="6" />
    </svg>
  );
}

export function MailIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="1" y="3" width="14" height="2" />
      <rect x="1" y="5" width="2" height="8" />
      <rect x="13" y="5" width="2" height="8" />
      <rect x="1" y="11" width="14" height="2" />
      <rect x="3" y="5" width="2" height="2" />
      <rect x="11" y="5" width="2" height="2" />
      <rect x="5" y="7" width="2" height="2" />
      <rect x="9" y="7" width="2" height="2" />
      <rect x="7" y="8" width="2" height="2" />
    </svg>
  );
}

export function CodeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="4" y="4" width="2" height="2" />
      <rect x="2" y="6" width="2" height="4" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="10" y="4" width="2" height="2" />
      <rect x="12" y="6" width="2" height="4" />
      <rect x="10" y="10" width="2" height="2" />
      <rect x="7" y="4" width="2" height="8" />
    </svg>
  );
}

export function DownloadIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="7" y="2" width="2" height="7" />
      <rect x="4" y="7" width="2" height="2" />
      <rect x="10" y="7" width="2" height="2" />
      <rect x="6" y="9" width="4" height="2" />
      <rect x="2" y="12" width="12" height="2" />
    </svg>
  );
}

export function ExternalLinkIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="9" y="2" width="5" height="2" />
      <rect x="12" y="4" width="2" height="3" />
      <rect x="10" y="4" width="2" height="2" />
      <rect x="8" y="6" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
      <rect x="2" y="4" width="5" height="2" />
      <rect x="2" y="6" width="2" height="8" />
      <rect x="4" y="12" width="8" height="2" />
      <rect x="10" y="9" width="2" height="3" />
    </svg>
  );
}
