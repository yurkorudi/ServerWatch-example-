import { Server } from 'lucide-react';
import { BRAND } from '../../config/brand';

interface LogoProps {
  readonly size?: 'sm' | 'md';
}

export function Logo({ size = 'md' }: LogoProps) {
  const isSmall = size === 'sm';

  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`${isSmall ? 'w-6 h-6 rounded' : 'w-8 h-8 rounded-lg'} bg-surface border border-line flex items-center justify-center text-accent group-hover:border-accent/50 transition-colors`}
      >
        <Server className={isSmall ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      </span>
      <span className={`${isSmall ? 'text-sm' : 'text-lg'} font-bold tracking-tight text-ink whitespace-nowrap`}>
        {BRAND.name}
      </span>
    </span>
  );
}
