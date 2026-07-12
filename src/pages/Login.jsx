import React, { useState } from "react";
import FormLogin from "../components/FormLogin";
import NavbarDash from "../components/NavbarDash/NavbarDash";

const Login = () => {
  const [activeTab, setActiveTab] = useState("user");

  return (
    <div className="login min-h-screen w-full flex flex-col items-center justify-center bg-[#050505] relative overflow-hidden px-4 py-12">
      {/* Luces de fondo ambientales */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md relative z-10 flex flex-col items-center gap-10">
        <div className="text-center w-full flex flex-col items-center gap-8">
          <div className="space-y-2">
            <h1 className="text-6xl font-black text-white tracking-tighter flex items-center justify-center gap-4">
              MyDash <span className="text-indigo-500">.</span>
            </h1>
            <p className="text-zinc-500 font-medium tracking-widest uppercase text-xs">Control Panel System</p>
          </div>
          
          <div className="w-full max-w-[240px]">
            <NavbarDash
              activeTab={activeTab}
              onSelectHome={() => setActiveTab("home")}
              onSelectUser={() => setActiveTab("user")}
            />
          </div>
        </div>

        <div className="grid grid-rows[1fr_5fr] min-h-[400px] p-10">
          {activeTab === "user" ? (
            <div className="box-border bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] p-30 md:p-20 grid grid-rows-[1fr_5fr] transition-all duration-500 hover:border-indigo-500/20">
              <div className="mb-10 flex flex-col gap-1 p-10 gap-5">
                <h2 className="text-3xl h-full p-10 font-black text-white tracking-tight m-5">Device</h2>
              </div>
              <FormLogin />
            </div>
          ) : (
            <div className="bg-zinc-900/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-12 text-center shadow-2xl transition-all duration-500 h-full flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-zinc-800/50 flex items-center justify-center text-3xl">
                🏠
              </div>
              <h3 className="text-xl font-semibold text-zinc-200">Dashboard Overview</h3>
              <p className="text-zinc-500 text-sm max-w-[200px]">System ready for secure authentication.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
