import { useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import Devices from "./Devices.jsx";

const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen  bg-slate-950">
      {/* Header Sticky - Professional Dark Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b-3 border-blue-500 shadow-2xl">
        <div className="w-1/2 max-w-9xl  px-4 sm:px-6 lg:px-8 py-7 md:py-9 lg:py-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-10">
            <div className="flex-1">
              <div className="flex items-404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040center gap-6 mb-5">
                <div className="w-16 h-404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040 md:w-18 md:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-2xl lg:rounded-3xl flex items-center justify-center shadow-2xl border-3 border-blue-400">
                  <span className="text-4xl md:text-5xl lg:text-6xl">📊</span>
                </div>
                <div>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter">
                    DevHub
                  </h1>
                </div>
              </div>
              <p className="text-blue-300 text-sm md:text-base lg:text-lg font-black uppercase tracking-widest ml-24">
                🚀 Gestión profesional de dispositivos
              </p>
            </div>
            <button
              onClick={logout}
              className="whitespace-nowrap px-7 md:px-9 lg:px-10 py-4 md:py-4.5 lg:py-5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs md:text-sm lg:text-base uppercase tracking-wide border-2 border-red-500 flex items-center gap-3 whitespace-nowrap"
            >
              <span className="text-2xl">🚪</span>{" "}
              <span className="hidden md:inline">Cerrar Sesión</span>
              <span className="md:hidden">Salir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <section className="w-full">
          <Devices />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
