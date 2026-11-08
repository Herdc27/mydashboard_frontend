import { useState } from "react";
import FormLogin from "../components/FormLogin";
import NavbarDash from "../components/NavbarDash/NavbarDash";

const TabPanel = ({ badge, title, subtitle, children }) => (
  <div className="flex w-full flex-col items-center gap-7 text-center">
    <header className="flex flex-col items-center gap-3">
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
        {badge}
      </span>

      <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
        {title}
      </h2>

      <div className="h-px w-16 bg-gradient-to-r from-transparent via-indigo-500/70 to-transparent" />

      <p className="max-w-[260px] text-sm leading-relaxed text-zinc-500">
        {subtitle}
      </p>
    </header>

    <div className="mx-auto w-full max-w-sm">{children}</div>
  </div>
);

const HomePanel = () => (
  <div className="flex flex-col items-center gap-4 py-2 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-3xl">
      🏠
    </div>
    <h3 className="text-lg font-semibold text-zinc-100">Dashboard Overview</h3>
    <p className="max-w-[220px] text-sm leading-relaxed text-zinc-500">
      System ready for secure authentication.
    </p>
  </div>
);

const Login = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="login relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050505] px-4 py-10">
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute left-[-10%] top-[-10%] h-[40%] w-[40%] rounded-full bg-indigo-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8">
        {/* Marca + Tabs */}
        <div className="flex w-full flex-col items-center gap-6 text-center">
          <div className="space-y-2">
            <h1 className="flex items-center justify-center gap-2 text-5xl font-black tracking-tighter text-white sm:text-6xl">
              MyDash <span className="text-indigo-500">.</span>
            </h1>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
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

        {/* Tarjeta contenedora única */}
        <div className="w-full rounded-[2rem] border border-white/10 bg-zinc-900/40 p-6 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/5 backdrop-blur-2xl transition-colors duration-500 hover:border-indigo-500/20 sm:p-8 md:p-10">
          {activeTab === "home" && <HomePanel />}

          {activeTab === "user" && (
            <TabPanel
              title="Device"
              subtitle="Accede con tus credenciales para gestionar dispositivos."
            >
              <FormLogin />
            </TabPanel>
          )}

          {activeTab === "recipe" && (
            <TabPanel
              title="Recipe"
              subtitle="Inicia sesión para administrar tus recetas."
            >
              <FormLogin />
            </TabPanel>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
