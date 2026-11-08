import Input from "./Input.jsx";
import { useForm } from "react-hook-form";
import { useAuth } from "../contexts/AuthContext.jsx";

const Field = ({ label, children }) => (
  <div className="group flex flex-col gap-2">
    <span className="ml-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 transition-colors duration-200 group-focus-within:text-emerald-400">
      {label}
    </span>
    {children}
  </div>
);

const FormLogin = ({ className = "" }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onBlur" });
  const { login } = useAuth();

  const onSubmit = async (data) => {
    try {
      await login(data);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className={`mx-auto w-full max-w-sm ${className}`}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-7"
      >
        <div className="flex flex-col gap-5">
          <Field label="User Identity">
            <Input
              type="text"
              name="username"
              bond="user-login"
              placeholder="Username or email"
              autoComplete="username"
              register={register}
              validations={{ required: "Username required" }}
              error={errors.username}
              icon="👤"
            />
          </Field>

          <Field label="Access Key">
            <Input
              type="password"
              name="password"
              bond="password-login"
              placeholder="••••••••••••"
              autoComplete="current-password"
              register={register}
              validations={{ required: "Password required" }}
              error={errors.password}
              icon="🔐"
            />
          </Field>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative mt-1 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-emerald-950 shadow-[0_12px_32px_-12px_rgba(16,185,129,0.85)] ring-1 ring-inset ring-white/25 transition-all duration-300 hover:brightness-110 hover:shadow-[0_16px_44px_-12px_rgba(16,185,129,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative">
            {isSubmitting ? "Verificando…" : "Initialize Access"}
          </span>
          <span className="relative transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-zinc-800" />
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-600">
              Security Verified
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-zinc-800" />
          </div>

          <div className="flex justify-center gap-6">
            <button
              type="button"
              className="text-[10px] uppercase tracking-tight text-zinc-500 transition-colors duration-200 hover:text-emerald-400"
            >
              Forgot Key?
            </button>
            <button
              type="button"
              className="text-[10px] uppercase tracking-tight text-zinc-500 transition-colors duration-200 hover:text-emerald-400"
            >
              Request Access
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default FormLogin;

