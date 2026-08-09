import React, { useState } from "react";
import FormLogin from "../components/FormLogin";
import NavbarDash from "../components/NavbarDash/NavbarDash";

const Login = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div>
      <div className="login min-h-screen w-full flex flex-col items-center justify-center bg-[#050505] relative overflow-hidden px-4 py-12">
        <div className="w-full max-w-md h-[500px] relative  flex flex-col items-center justify-stretch gap-10">
          {activeTab === "home"}
          {/* Luces de fondo ambientales */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />

          <div className="text-center w-full flex flex-col items-center gap-8">
            <div className="space-y-2 p-5">
              <h1 className="text-6xl font-black text-white tracking-tighter flex items-center justify-center gap-4">
                MyDash <span className="text-indigo-500">.</span>
              </h1>
              <p className="text-zinc-500 font-medium tracking-widest uppercase text-xs">
                Control Panel System
              </p>
            </div>

            <div className="w-full max-w-[240px]">
              <NavbarDash
                activeTab={activeTab}
                onSelectHome={() => setActiveTab("home")}
                onSelectUser={() => setActiveTab("user")}
                onSelectRecipe={() => setActiveTab("recipe")}
              />
            </div>
          </div>
        </div>

        <div className="flex w-full w-min-[400px] text-center gap-2 justify-center  items-center  bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)]  md:p-12 lg:p-16 grid  transition-all duration-500 hover:border-#00821c-500/20">
          {activeTab === "user" ? (
            <div className="flex flex-col w-8/8 gap-2  box-border ">
              <div className="mb-10 flex flex-col gap-10 p-10 gap-5">
                <h2 className="text-3xl h-full p-10 font-black text-white tracking-tight m-5">
                  Device
                </h2>
              </div>
              <div className="p-10 m-100 ">
                <FormLogin />
              </div>
            </div>
          ) : (
            <div className="w-full p-5    p-12 text-center  transition-all duration-500 h-full flex flex-col items-center justify-center gap-4">
              <div className=" p-5 m-y-5 w-20 h-20 rounded-full bg-zinc-800/50 flex items-center justify-center text-3xl">
                🏠
              </div>
              <h3 className="text-xl font-semibold text-zinc-200">
                Dashboard Overview
              </h3>
              <p className="text-zinc-500 text-sm max-w-[200px]">
                System ready for secure authentication.
              </p>
            </div>
          )}
        </div>

        <div className="flex w-full w-min-[400px] text-center gap-2 justify-center  items-center  bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)]  md:p-12 lg:p-16 grid  transition-all duration-500 hover:border-#00821c-500/20">
          {activeTab === "recipe" ? (
            <div className="flex flex-col w-8/8 gap-2  box-border ">
              <div className="mb-10 flex flex-col gap-10 p-10 gap-5">
                <h2 className="text-3xl h-full p-10 font-black text-white tracking-tight m-5">
                  Recipe
                </h2>
              </div>
              <div className="p-10 m-100 ">
                <FormLogin />
              </div>
            </div>
          ) : (
            ""
          )}
        </div>

      </div>
    </div>
  );
};

export default Login;
