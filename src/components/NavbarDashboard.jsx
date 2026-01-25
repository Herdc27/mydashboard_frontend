import React from 'react'
import { Link } from 'react-router-dom'



const NavbarDashboard = ({ addDevice, setAddDevice, selectedDevice, onSubmit, onCancel, isFormVisible }) => {

  const handleToggleAddDevice = () => {
    setAddDevice(!addDevice);
  };

  return (
    <navbar className="navbar w-full  flex-around items-center justify-between">
      {!isFormVisible ? (
        <button 
          onClick={handleToggleAddDevice}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-bold"
        >
          {addDevice ? 'Cancelar' : 'Agregar'}
        </button>
      ) : (
        <div className="flex flex-col gap-2">
          <button 
            type="submit" 
            onClick={onSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            {selectedDevice ? 'Actualizar' : 'Crear'}
          </button>
          <button 
            type="button" 
            onClick={onCancel}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Cancelar
          </button>
        </div>
      )}
    </navbar>
  );
}

export default NavbarDashboard
