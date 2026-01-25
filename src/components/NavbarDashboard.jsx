import React from 'react'
import { Link } from 'react-router-dom'



const NavbarDashboard = ({ addDevice, setAddDevice }) => {

  const handleToggleAddDevice = () => {
    setAddDevice(!addDevice);
  };

  return (
    <navbar className="navbar w-full  flex-around items-center justify-between">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
      </ol>
      <button 
        onClick={handleToggleAddDevice}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-bold"
      >
        {addDevice ? 'Cancelar' : 'Agregar Dispositivo'}
      </button>
    </navbar>
  );
}

export default NavbarDashboard
