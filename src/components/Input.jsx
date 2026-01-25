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
    <div class="y-1 p-0 m-0 flex justify-between items-center w-full text-center">
     <label htmlFor={bond} class="text-center w-10 font-bold text-gray-300">{label}</label>
     <input
        class={"border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"}
        type={type}
        placeholder={placeholder}
        name={name} 
        id={bond}
        error={error}
        {...register(name, validations)}
        />
    </div>
  )
}
export default Input