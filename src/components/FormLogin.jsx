import Input from "./Input.jsx";
import { useForm } from "react-hook-form";
import { useAuth } from "../contexts/AuthContext.jsx";

const FormLogin = ({ className }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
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
    <div className={`w-full m-5 flex flex-col gap-5 ${className} `}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`flex flex-col gap-6 ${className}`}
      >
        <div className="space-y-5 flex flex-col gap-5 ">
          <div className="group flex flex-col gap-5 p-10">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-indigo-400">
              User Identity
            </label>
            <Input
              type="text"
              name="username"
              bond="user-login"
              placeholder="Username or email"
              register={register}
              validations={{ required: "Username required" }}
              error={errors.username}
              icon="👤"
            />
          </div>

          <div className="group flex flex-col gap-2 ">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-indigo-400">
              Access Key
            </label>
            <Input
              type="password"
              name="password"
              bond="password-login"
              placeholder="••••••••••••"
              register={register}
              validations={{
                required: "Password required",
              }}
              error={errors.password}
              icon="🔐"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-4 group relative flex items-center justify-center p-0.5 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(79,250,229,0.4)]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black-500 via-green-500 hover:text-black-500 to-black-500 animate-gradient-x" />
          <div className="relative w-full bg-zinc-900 group-hover:bg-transparent transition-colors duration-300 py-4 rounded-[14px] flex items-center justify-center gap-3">
            <span className="text-green-600 group-hover:text-black font-bold text-sm uppercase tracking-[0.2em]">
              Initialize Access
            </span>
            <span className="text-green-400  group-hover:text-black transition-colors transform group-hover:translate-x-1">
              →
            </span>
          </div>
        </button>

        <div className="flex flex-col gap-4 mt-2">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-zinc-800" />
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">Security Verified</span>
            <div className="h-[1px] flex-1 bg-zinc-800" />
          </div>
          
          <div className="flex justify-center gap-6">
             <button type="button" className="text-[10px] text-zinc-500 hover:text-indigo-400 transition-colors uppercase tracking-tight">Forgot Key?</button>
             <button type="button" className="text-[10px] text-zinc-500 hover:text-indigo-400 transition-colors uppercase tracking-tight">Request Access</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default FormLogin;
