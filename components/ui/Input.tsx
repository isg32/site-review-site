import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string };

export function Input({ label, id, className = "", ...rest }: InputProps) {
  return (
    <label className="flex flex-col gap-1.5">
      {label && (
        <span className="text-[13px] font-medium text-charcoal">{label}</span>
      )}
      <input
        id={id}
        className={`bg-linen text-charcoal border-0 border-b border-charcoal/40 focus:border-signal-blue focus:outline-none px-3.5 py-3 text-[16px] placeholder:text-ash ${className}`}
        {...rest}
      />
    </label>
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export function Textarea({ label, id, className = "", ...rest }: TextareaProps) {
  return (
    <label className="flex flex-col gap-1.5">
      {label && (
        <span className="text-[13px] font-medium text-charcoal">{label}</span>
      )}
      <textarea
        id={id}
        className={`bg-linen text-charcoal border-0 border-b border-charcoal/40 focus:border-signal-blue focus:outline-none px-3.5 py-3 text-[16px] placeholder:text-ash resize-none ${className}`}
        {...rest}
      />
    </label>
  );
}
