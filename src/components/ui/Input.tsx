import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const fieldBase =
  "w-full rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink placeholder:text-ink-muted/75 transition-colors duration-150 hover:border-border-strong focus:border-ink focus:outline-none focus:ring-2 focus:ring-olive/20 disabled:opacity-55";

interface BaseFieldProps {
  label: string;
  id: string;
  error?: string;
  hint?: string;
}

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id">,
    BaseFieldProps {}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, id, error, hint, className, required, ...props },
  ref
) {
  const describedBy = error
    ? `${id}-error`
    : hint
    ? `${id}-hint`
    : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
      >
        {label}
        {required ? (
          <span className="ml-1 text-bronze" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        ref={ref}
        id={id}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldBase,
          "h-12",
          error && "border-status-error focus:border-status-error focus:ring-status-error/20",
          className
        )}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[13px] text-status-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px] text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">,
    BaseFieldProps {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, id, error, hint, className, required, ...props }, ref) {
    const describedBy = error
      ? `${id}-error`
      : hint
      ? `${id}-hint`
      : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={id}
          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
        >
          {label}
          {required ? (
            <span className="ml-1 text-bronze" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        <textarea
          ref={ref}
          id={id}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={cn(
            fieldBase,
            "min-h-[120px] py-3 resize-y",
            error && "border-status-error focus:border-status-error focus:ring-status-error/20",
            className
          )}
          {...props}
        />
        {error ? (
          <p id={`${id}-error`} role="alert" className="text-[13px] text-status-error">
            {error}
          </p>
        ) : hint ? (
          <p id={`${id}-hint`} className="text-[12px] text-ink-muted">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id">,
    BaseFieldProps {}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, id, error, hint, className, required, children, ...props },
  ref
) {
  const describedBy = error
    ? `${id}-error`
    : hint
    ? `${id}-hint`
    : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
      >
        {label}
        {required ? (
          <span className="ml-1 text-bronze" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <select
        ref={ref}
        id={id}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldBase,
          "h-12 cursor-pointer",
          error && "border-status-error focus:border-status-error focus:ring-status-error/20",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[13px] text-status-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px] text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
