import {useState, useEffect} from 'react';
import { getDevices } from '../api/devices.service.js';
import NavbarDashboard  from '../components/NavbarDashboard.jsx';


const Devices = ({ device }) => {
    const [devices, setDevices] = useState([]);
    const fetchDevices = async () => {
            try {
                const token = localStorage.getItem('token');
                const data = await getDevices(token);
                setDevices(data);
            } catch (error) {
                console.error('Error fetching devices:', error);
            }
        };

    useEffect(() => {
        
        fetchDevices();
    }, []);

  return (
    <div class="grid grid-rows-[40px_1fr]  box-border px-4">
      <NavbarDashboard />
      <ul class="space-y-2 bg-gray-800 p-4 gap-y-2 rounded-xl shadow-md w-full flex flex-col items-end box-border">
        {devices.map((device) => (
            <div class="w-full flex justify-between items-center box-border">
              <div class="font-bold text-red h-full w-1/3 flex justify-end items-center">
                <button class="h-6/8 w-1/3 m-1 font-bold hover:bg-red-500/50 rounded-md bg-black/30">Agregar</button>
                <button class="h-6/8 w-1/3 m-1 font-bold hover:bg-red-500/50 rounded-md bg-black/30">Agregar</button>
                <button class="h-6/8 w-1/3 m-1 font-bold hover:bg-red-500/50 rounded-md bg-black/30">Agregar</button>
              </div>


              <div class="w-2/3  box-border">
                <li class="hover:bg-gray-200
                 border
                 text-
                 box-border
                 border-black/40
                 bg-gray-600
                 rounded-lg 
                 shadow 
                 flex 
                 flex-col 
                 h-auto
                 justify-between
                 items-between
                 p-2 
                 transition 
                 cursor-pointer 
                 hover:text-black
                 "
                 key={device.id_device}
                > 
                  <div class="flex gap-x-2 w-full justify-around">
                    <p class="font-bold">Type:</p>
                    <p>{device.type_device}.</p>
                  </div> 
                  <div class="flex gap-x-4 w-full justify-around">
                    <p class="font-bold">Model: </p>
                    <p>{device.model_device}</p> 
                  </div>
                </li>
              </div>
    
            </div>
            ))}
      </ul>
    </div>
  )
}

export default Devices
