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
        <div className="grid grid-cols-1 xl:grid-cols-[340px_1fr] gap-8 w-full auto-rows-max">
            {/* Sidebar */}
            <aside className="w-full xl:w-auto xl:sticky xl:top-8">
                <NavbarDashboard 
                    addDevice={addDevice} 
                    setAddDevice={setAddDevice}
                    selectedDevice={selectedDevice}
                    isFormVisible={addDevice}
                    onCancel={handleCancelForm}
                    onSubmit={handleSubmitForm}
                />
            </aside>

            {/* Main Content */}
            <main className="w-full">
                {
                    (!addDevice) ? 
                    <div className="w-full">
                        <div className="bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 rounded-2xl shadow-xl p-12 md:p-14 lg:p-16">
                            {/* Header Section */}
                            <div className="mb-14 pb-12 border-b-2 border-slate-300">
                                <div className="flex items-center gap-5 mb-5">
                                  <span className="text-5xl lg:text-6xl">💻</span>
                                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight">Mis Dispositivos</h2>
                                </div>
                                <p className="text-slate-700 text-base md:text-lg lg:text-xl font-bold ml-20">Gestiona y controla todos tus dispositivos en una única plataforma</p>
                            </div>

                            {devices.length === 0 ? (
                                <div className="text-center py-20">
                                    <div className="text-7xl mb-6">📱</div>
                                    <p className="text-slate-700 text-2xl font-bold mb-3">Sin dispositivos registrados</p>
                                    <p className="text-slate-500 text-base font-medium">Haz clic en "Nuevo Dispositivo" para comenzar</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {devices.map((device) => (
                                        <div key={device.id_device} className="bg-gradient-to-br from-white to-slate-50 border-2 border-slate-300 rounded-2xl p-9 md:p-11 lg:p-13 hover:shadow-2xl hover:border-blue-500 transition-all duration-300 flex flex-col h-full group hover:-translate-y-1">
                                            {/* Card Header */}
                                            <div className="mb-10 pb-8 border-b-2 border-slate-300 group-hover:border-blue-300">
                                                <div className="flex items-center justify-between mb-5">
                                                    <span className="text-5xl lg:text-6xl">🖥️</span>
                                                    <span className="text-xs md:text-sm font-black text-blue-700 bg-gradient-to-r from-blue-100 to-blue-50 px-5 py-2.5 rounded-lg uppercase tracking-widest border-2 border-blue-300">ID: {device.id_device}</span>
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="space-y-8 mb-12 flex-1">
                                                <div>
                                                    <label className="text-xs md:text-sm font-black text-slate-700 uppercase tracking-widest">Tipo de Dispositivo</label>
                                                    <p className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 mt-2.5">{device.type_device || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <label className="text-xs md:text-sm font-black text-slate-700 uppercase tracking-widest">Marca</label>
                                                    <p className="text-lg md:text-xl lg:text-2xl font-bold text-slate-800 mt-2">⭐ {device.brand}</p>
                                                </div>
                                                <div>
                                                    <label className="text-xs md:text-sm font-black text-slate-700 uppercase tracking-widest">Modelo</label>
                                                    <p className="text-lg md:text-xl lg:text-2xl font-bold text-slate-800 mt-2">{device.model_device}</p>
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-4 pt-6 border-t-2 border-slate-300">
                                                <button onClick={() => { setSelectedDevice(device); setAddDevice(true); }} className="flex-1 px-5 py-3.5 md:py-4 lg:py-4.5 bg-gradient-to-r from-indigo-100 to-indigo-50 hover:from-indigo-200 hover:to-indigo-100 text-indigo-700 font-black rounded-xl transition-all duration-200 text-xs md:text-sm font-bold border-2 border-indigo-300 hover:border-indigo-500 hover:shadow-lg uppercase tracking-wide transform hover:scale-105 active:scale-95">👁️ Detalle</button>
                                                <button onClick={() => delDevice(device.id_device)} className="flex-1 px-5 py-3.5 md:py-4 lg:py-4.5 bg-gradient-to-r from-red-100 to-red-50 hover:from-red-200 hover:to-red-100 text-red-700 font-black rounded-xl transition-all duration-200 text-xs md:text-sm font-bold border-2 border-red-300 hover:border-red-500 hover:shadow-lg uppercase tracking-wide transform hover:scale-105 active:scale-95">🗑️ Eliminar</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div> 
                    : <FormDevice addDevice={addDevice} setAddDevice={setAddDevice} selectedDevice={selectedDevice} setSelectedDevice={setSelectedDevice} onSubmitRef={onSubmitRef} />
                }
            </main>
        </div>
    );
}

export default Devices;