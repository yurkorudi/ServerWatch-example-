import type { ReactNode } from 'react';
import { Spinner } from './Spinner';

interface SubmitButtonProps {
  readonly isLoading: boolean;
  readonly disabled?: boolean;
  readonly children: ReactNode;
}

export function SubmitButton({ isLoading, disabled = false, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading || disabled}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isLoading && <Spinner className="h-4 w-4 border-black/30 border-t-black" />}
      {children}
    </button>
  );
}
