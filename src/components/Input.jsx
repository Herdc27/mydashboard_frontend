import React from "react";

const Input = ({
  type,
  name,
  bond,
  register,
  validations,
  placeholder,
  error,
  icon,
  className = "gap-5",
}) => {
  return (
    <div className="flex flex-col gap-5 w-full group p-10 ">
      <div className="grid grid-cols-[1fr_5fr] gap-2 justify-between ">
        {icon && (
          <div className="col-span-1  text-xl opacity-40 group-focus-within:opacity-100 transition-all duration-300 pointer-events-none z-10">
            {icon}
          </div>
        )}
        <input
          className={` ${icon ? "pl-14" : "px-6"} py-4 bg-zinc-950/40 border border-white/5 group-focus-within:border-#028200-300/60 rounded-2xl text-zinc-100 text-base font-medium placeholder:text-zinc-600 outline-none transition-all duration-300 group-focus-within:bg-zinc-950 group-focus-within:shadow-[0_0_20px_rgba(70, 229, 70, 0.05)] ${className}`}
          type={type}
          placeholder={placeholder}
          name={name}
          id={bond}
          {...register(name, validations)}
        />
      </div>
      {error && (
        <p className="text-red-400 text-[11px] font-semibold tracking-wide flex items-center gap-2 ml-2 mt-1">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]"></span>
          {error.message}
        </p>
      )}
    </div>
  );
};
export default Input;

