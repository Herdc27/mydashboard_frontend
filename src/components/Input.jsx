import React from 'react'

const Input = ({ 
  type, 
  name,
  bond,
  label, 
  register, 
  validations, 
  placeholder,
  error  }) => {
  return (
    <div className="flex flex-col gap-4 w-full">
     <label htmlFor={bond} className="text-sm md:text-base lg:text-lg font-black text-slate-900 tracking-wider uppercase">{label}</label>
     <input
        className="w-full bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-300 rounded-xl lg:rounded-2xl px-7 md:px-9 lg:px-11 py-4.5 md:py-5 lg:py-6 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-300 transition-all duration-200 hover:border-slate-400 font-semibold text-base md:text-base lg:text-lg placeholder-slate-500 shadow-sm hover:shadow-md"
        type={type}
        placeholder={placeholder}
        name={name} 
        id={bond}
        error={error}
        {...register(name, validations)}
        />
      {error && <p className="text-red-600 text-xs md:text-sm font-bold flex items-center gap-2 mt-1">
        <span className="text-lg">⚠️</span> {error.message}
      </p>}
    </div>
  )
}
export default Input