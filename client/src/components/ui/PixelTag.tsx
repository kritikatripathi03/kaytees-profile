interface PixelTagProps {
  label: string;
  accent?: boolean;
  className?: string;
}

export function PixelTag({ label, accent = false, className = '' }: PixelTagProps) {
  return (
    <span className={`pixel-tag ${accent ? 'pixel-tag-accent' : ''} ${className}`}>{label}</span>
  );
}
