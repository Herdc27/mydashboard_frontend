import React from "react";

const Input = ({
  type = "text",
  name,
  bond,
  register,
  validations,
  placeholder,
  error,
  icon,
  autoComplete,
  className = "",
}) => {
  const errorId = `${bond}-error`;

  return (
    <div className="group flex w-full flex-col gap-2">
      <div
        className={`flex h-12 w-full items-stretch overflow-hidden rounded-xl border bg-zinc-950/60 transition-all duration-200 ${
          error
            ? "border-red-500/60 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/20"
            : "border-white/10 focus-within:border-emerald-500/60 focus-within:bg-zinc-950 focus-within:shadow-[0_0_24px_-6px_rgba(16,185,129,0.35)] focus-within:ring-2 focus-within:ring-emerald-500/20"
        }`}
      >
        {icon && (
          <span className="flex w-11 shrink-0 items-center justify-center  text-base leading-none opacity-50 transition-opacity duration-200 group-focus-within:opacity-100">
            {icon}
          </span>
        )}

        <input
          type={type}
          name={name}
          id={bond}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`h-full min-w-0 w-full flex-1 bg-transparent px-4 text-sm font-medium text-zinc-100 outline-none placeholder:text-zinc-600 ${className}`}
          {...register(name, validations)}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="ml-1 flex items-center gap-2 text-[11px] font-semibold tracking-wide text-red-400"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
          {error.message}
        </p>
      )}
    </div>
  );
};

export default Input;
