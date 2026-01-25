import React from 'react'
import FormLogin from '../components/FormLogin'

const Login = () => {
  return (
    <div className='login min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-12'>
      <div className='w-full max-w-sm md:max-w-md'>
        {/* Logo/Brand Section */}
        <div className="text-center mb-16 md:mb-20">
          <div className="mb-10 flex justify-center">
            <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-blue-400">
              <span className="text-5xl md:text-6xl lg:text-7xl">💻</span>
            </div>
          </div>
          <h1 className='text-7xl md:text-8xl lg:text-9xl font-black text-white mb-5 tracking-tighter flex items-center justify-center gap-4'>
            DevHub <span className="text-4xl md:text-5xl lg:text-6xl">💻</span>
          </h1>
          <p className='text-blue-300 text-base md:text-lg lg:text-xl font-black uppercase tracking-widest'>🚀 Gestión profesional integral</p>
          <div className="mt-8 h-2 w-24 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 rounded-full mx-auto shadow-lg"></div>
        </div>

        {/* Form */}
        <FormLogin />

        {/* Footer */}
        <p className="text-center text-slate-400 text-xs md:text-sm mt-10 md:mt-12 font-bold uppercase tracking-wide">
          Acceso Seguro • Sistema Protegido
        </p>
      </div>
    </div>
  )
}

export default Login
