interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
}

export function SectionHeading({ kicker, title, subtitle, as = 'h2' }: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <header className="mb-8 space-y-2">
      {kicker ? (
        <p className="font-pixel text-[0.7rem] uppercase tracking-widest text-[var(--accent-highlight)]">
          &gt; {kicker}
        </p>
      ) : null}

      <HeadingTag className="font-pixel text-xl sm:text-2xl md:text-3xl leading-snug text-[var(--text-primary)]">
        {title}
      </HeadingTag>

      {subtitle ? (
        <p className="text-base sm:text-lg max-w-2xl text-[var(--text-secondary)]">{subtitle}</p>
      ) : null}
    </header>
  );
}
