"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  appearance?: "dark" | "light";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, appearance = "dark", ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const light = appearance === "light";
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className={cn("text-sm font-medium", light ? "text-secondary-strong" : "text-slate-300")}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            light
              ? "w-full rounded-lg border border-control-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-secondary transition-colors hover:border-green-light focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              : "w-full rounded-xl border border-surface-700 bg-surface-800/50 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 transition-all focus:border-brand-500/60 focus:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 hover:border-surface-600",
            error && (light ? "border-[#9B4339] focus:ring-[#9B4339]/20" : "border-rose-500/60 focus:ring-rose-500/20"),
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className={cn("flex items-center gap-1 text-xs", light ? "text-danger-text" : "text-rose-400")}>
            <svg className="h-3 w-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  appearance?: "dark" | "light";
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, appearance = "dark", ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const light = appearance === "light";
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className={cn("text-sm font-medium", light ? "text-secondary-strong" : "text-slate-300")}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            light
              ? "w-full resize-y rounded-lg border border-control-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-secondary transition-colors hover:border-green-light focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              : "w-full resize-none rounded-xl border border-surface-700 bg-surface-800/50 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 transition-all focus:border-brand-500/60 focus:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 hover:border-surface-600",
            error && (light ? "border-[#9B4339] focus:ring-[#9B4339]/20" : "border-rose-500/60 focus:ring-rose-500/20"),
            className
          )}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p className={cn("text-xs", light ? "text-danger-text" : "text-rose-400")}>{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Input, Textarea };
