import { BRAND } from '../../config/brand';
import logoMarkUrl from '../../assets/brand/logo-mark.svg';

interface LogoProps {
  readonly size?: 'sm' | 'md';
}

/**
 * Product logo: mark + wordmark.
 * To change the mark, replace src/assets/brand/logo-mark.svg (and public/favicon.svg).
 */
export function Logo({ size = 'md' }: LogoProps) {
  const isSmall = size === 'sm';

  return (
    <span className="flex items-center gap-2.5">
      <img
        src={logoMarkUrl}
        alt=""
        aria-hidden
        className={`${isSmall ? 'h-6 w-6' : 'h-8 w-8'} transition-transform group-hover:scale-105`}
      />
      <span className={`${isSmall ? 'text-sm' : 'text-lg'} font-bold tracking-tight text-ink whitespace-nowrap`}>
        {BRAND.name}
      </span>
    </span>
  );
}
