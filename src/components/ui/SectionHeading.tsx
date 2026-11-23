interface SectionHeadingProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="text-center space-y-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-accent font-mono">{eyebrow}</span>
      <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">{title}</h2>
      {description && <p className="text-sm text-muted max-w-xl mx-auto">{description}</p>}
    </div>
  );
}
