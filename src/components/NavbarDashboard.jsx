import React from 'react'
import { Link } from 'react-router-dom'

const NavbarDashboard = ({ addDevice, setAddDevice, selectedDevice, onSubmit, onCancel, isFormVisible }) => {

  const handleToggleAddDevice = () => {
    setAddDevice(!addDevice);
  };

  return (
    <nav className="w-full bg-gradient-to-br from-white to-slate-50 border-2 border-slate-300 rounded-2xl shadow-xl p-0 h-fit overflow-hidden">
      {/* Header */}
      <div className="px-8 md:px-10 lg:px-12 py-7 md:py-8 lg:py-9 border-b-2 border-slate-300 bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50">
        <div className="flex items-center gap-4">
          <span className="text-3xl lg:text-4xl">⚙️</span>
          <h3 className="text-sm md:text-base lg:text-lg font-black text-slate-900 uppercase tracking-widest">Opciones</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-10 lg:p-12 space-y-6 md:space-y-7 lg:space-y-8">
        {!isFormVisible ? (
          <button 
            onClick={handleToggleAddDevice}
            className="w-full px-7 md:px-8 lg:px-10 py-4 md:py-4.5 lg:py-5 bg-gradient-to-r from-blue-600 via-blue-600 to-cyan-600 hover:from-blue-700 hover:via-blue-700 hover:to-cyan-700 text-white font-black rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-xs md:text-sm lg:text-base active:scale-95 uppercase tracking-wide flex items-center justify-center gap-3 border-2 border-blue-500"
          >
            <span className="text-xl lg:text-2xl">➕</span> <span className="hidden sm:inline">Nuevo</span> Dispositivo
          </button>
        ) : (
          <div className="space-y-6 md:space-y-7 lg:space-y-8">
            <button 
              type="submit" 
              onClick={onSubmit}
              className="w-full px-7 md:px-8 lg:px-10 py-4 md:py-4.5 lg:py-5 bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600 hover:from-emerald-700 hover:via-emerald-700 hover:to-teal-700 text-white font-black rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-xs md:text-sm lg:text-base active:scale-95 uppercase tracking-wide flex items-center justify-center gap-3 border-2 border-emerald-500"
            >
              <span className="text-xl lg:text-2xl">✓</span> {selectedDevice ? 'Actualizar' : 'Guardar'}
            </button>
            <button 
              type="button" 
              onClick={onCancel}
              className="w-full px-7 md:px-8 lg:px-10 py-4 md:py-4.5 lg:py-5 bg-gradient-to-r from-slate-300 to-slate-200 hover:from-slate-400 hover:to-slate-300 text-slate-800 font-black rounded-xl transition-all duration-300 text-xs md:text-sm lg:text-base active:scale-95 transform hover:scale-105 uppercase tracking-wide flex items-center justify-center gap-3 shadow-md hover:shadow-lg border-2 border-slate-400"
            >
              <span className="text-xl lg:text-2xl">✕</span> Cancelar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavbarDashboard
