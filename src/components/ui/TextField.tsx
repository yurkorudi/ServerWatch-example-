import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  readonly label: string;
  readonly error?: string;
  readonly hint?: ReactNode;
}

/** Labelled input with an accessible error message. */
export function TextField({ label, error, hint, className = '', ...inputProps }: TextFieldProps) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-muted">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full rounded-lg border bg-surface px-3 py-2.5 text-sm text-ink placeholder-dim transition-colors focus:outline-none ${
          error ? 'border-red-500/70 focus:border-red-400' : 'border-line focus:border-accent'
        } ${className}`}
        {...inputProps}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-red-400">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-dim">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
