import { useState, useEffect, useRef } from 'react';
import { getDevices, deleteDevice } from '../api/devices.service.js';
import NavbarDashboard from '../components/NavbarDashboard.jsx';
import FormDevice from '../components/FormDevice.jsx';

const Devices = () => {
    const [devices, setDevices] = useState([]);
    const [addDevice, setAddDevice] = useState(false);
    const [selectedDevice, setSelectedDevice] = useState(null);
    const onSubmitRef = useRef(null);

    const fetchDevices = async () => {
        try {
            const token = localStorage.getItem('token');
            const data = await getDevices(token);
            setDevices(data);
        } catch (error) {
            console.error('Error fetching devices:', error);
        }
    };
    const delDevice = async (id_device) => {
      try {
        const token = localStorage.getItem('token')
        await deleteDevice(token, id_device);
        alert("Dispositivo eliminado exitosamente");
        fetchDevices();
      } catch (error) {
        console.error('Error deleting device:', error);
        alert("Error al eliminar el dispositivo");
      }

    }

    useEffect(() => {
        fetchDevices();
    }, []);

    const handleCancelForm = () => {
        setAddDevice(false);
        setSelectedDevice(null);
    }
    const handleSubmitForm = () => {
        if (onSubmitRef.current) {
            onSubmitRef.current();
        }
    }

    return (
        <div className="grid grid-rows-[1fr] grid-cols-[1fr_4fr] gap-x-4 box-border px-4 ">
            <NavbarDashboard 
                addDevice={addDevice} 
                setAddDevice={setAddDevice}
                selectedDevice={selectedDevice}
                isFormVisible={addDevice}
                onCancel={handleCancelForm}
                onSubmit={handleSubmitForm}
            />
            {
                (!addDevice) ? 
                <ul className="overflow-auto hide-scrollbar space-y-2 bg-gray-800 p-4 gap-y-2 rounded-xl shadow-md w-full flex flex-col items-end box-border">
                    {devices.map((device) => (
                        <div className="w-full flex justify-between items-center box-border" key={device.id_device}>
                            <div className="font-bold text-red h-full w-1/3 flex justify-end items-center">
                                <button className="h-6/8 w-1/3 m-1 font-bold hover:bg-red-500/50 rounded-md bg-black/30">Editar</button>
                                <button onClick={() => { setSelectedDevice(device); setAddDevice(true); }} className="h-6/8 w-1/3 m-1 font-bold hover:bg-red-500/50 rounded-md bg-black/30">Detalle</button>
                                <button onClick={() => delDevice(device.id_device)} className="h-6/8 w-1/3 m-1 font-bold hover:bg-red-500/50 rounded-md bg-black/30">Eliminar</button>
                            </div>
                            <div className="w-2/3 box-border">
                                <li className="hover:bg-gray-200 border text-box-border border-black/40 bg-gray-600 rounded-lg shadow flex flex-col h-auto justify-between items-between p-2 transition cursor-pointer hover:text-black">
                                    <div className="flex gap-x-2 w-full justify-around">
                                        <p className="font-bold">Type:</p>
                                        <p>{device.brand}</p>
                                    </div>
                                    <div className="flex gap-x-4 w-full justify-around">
                                        <p className="font-bold">Model: </p>
                                        <p>{device.model_device}</p>
                                    </div>
                                </li>
                            </div>
                        </div>
                    ))}
                </ul> : <FormDevice addDevice={addDevice} setAddDevice={setAddDevice} selectedDevice={selectedDevice} setSelectedDevice={setSelectedDevice} onSubmitRef={onSubmitRef} />
            }
        </div>
    );
}

export default Devices;