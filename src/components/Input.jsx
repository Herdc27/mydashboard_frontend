import React from "react";

const Input = ({
  type,
  name,
  bond,
  label,
  register,
  validations,
  placeholder,
  error,
}) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <label
        htmlFor={bond}
        className="text-sm md:text-base lg:text-lg font-black text-white tracking-wider uppercase"
      >
        {label}
      </label>
      <input
        className=""
        type={type}
        placeholder={placeholder}
        name={name}
        id={bond}
        error={error}
        {...register(name, validations)}
      />
      {error && (
        <p className="text-red-600 text-xs md:text-sm font-bold flex items-center gap-2 mt-1">
          <span className="text-lg">⚠️</span> {error.message}
        </p>
      )}
    </div>
  );
};
export default Input;

