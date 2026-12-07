/**
 * Accepts only same-site paths for `?next=` redirects.
 * Blocks open redirects like `?next=https://evil.com` or `?next=//evil.com`.
 */
export function safeNextPath(value: string | null, fallback: string): string {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return fallback;
  return value;
}
