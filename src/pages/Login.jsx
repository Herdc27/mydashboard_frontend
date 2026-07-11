import React from "react";
import FormLogin from "../components/FormLogin";

const Login = () => {
  return (
    <div className="login min-h-screen w-full flex flex-col  items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-12">
      <div className=" items-center contents-center min-h-screen flex flex-col justify-center gap-20">
        {/* Logo/Brand Section */}

        <div className="text-center w-full mb-13 md:mb-10 my-3 mb-10 h-30 lg:h-50 flex flex-col justify-start gap-10">
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-black text-white mb-5 tracking-tighter flex items-center justify-center gap-4">
            MyDash <span className="text-4xl md:text-5xl lg:text-6xl">💻</span>
          </h1>
          <p className="my-10 text-blue-300 text-base md:text-lg lg:text-xl font-black uppercase tracking-widest">
            🚀 Gestión profesional integral
          </p>
        </div>

        {/* Form */}
        <FormLogin />

        {/* Footer */}
      </div>
    </div>
  );
};

export default Login;
