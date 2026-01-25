import Input from './Input.jsx'
import { set, useForm  } from 'react-hook-form'
import { addDevice } from '../api/devices.service.js';
import styles from './FormAddDevice.module.css'
import { useEffect, useRef } from 'react';



const FormDevice = ({ setAddDevice, selectedDevice, setSelectedDevice, onSubmitRef } ) => {
    const { register, reset, handleSubmit, formState: { errors} } = useForm({mode: 'onBlur'});
    const formRef = useRef(null);

    useEffect(() => {
        if (selectedDevice) {
            reset({
                type_device: selectedDevice.type_device,
                brand: selectedDevice.brand,
                model_device: selectedDevice.model_device,
                serie_imei: selectedDevice.serie_imei,
                purchase_date: selectedDevice.purchase_date,
                purchase_value: selectedDevice.purchase_value
            });
        }
    }, [selectedDevice, reset]);




    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem('token');
            const responseData = await addDevice(token, data);
            if (responseData && responseData.id_device){
                alert("Dispositivo creado exitosamente");
                reset()
                setAddDevice(false)
                setSelectedDevice(null)
            } else {
                alert("Error al crear el dispositivo");
            }

        } catch (error) {
            alert(error.message);
        }
    }

    // Guardar la función de submit manejada por react-hook-form
    const onSubmitHandler = handleSubmit(onSubmit);

    useEffect(() => {
        if (onSubmitRef) {
            onSubmitRef.current = onSubmitHandler;
        }
    }, [onSubmitHandler, onSubmitRef]);

    const handleCancel = () => {
        setAddDevice(false);
        setSelectedDevice(null);
        reset();
    }

  return (
    <div className='w-full bg-gradient-to-br from-white to-slate-50 border-2 border-slate-300 rounded-2xl shadow-xl p-12 md:p-14 lg:p-16'>
      <div className="mb-14 pb-12 border-b-2 border-slate-300">
        <div className="flex items-center gap-5 mb-4">
          <span className="text-5xl lg:text-6xl">{selectedDevice ? '📋' : '➕'}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight">{selectedDevice ? 'Actualizar Dispositivo' : 'Nuevo Dispositivo'}</h2>
        </div>
        <p className="text-slate-700 text-base md:text-lg lg:text-xl font-bold ml-20">{selectedDevice ? 'Actualiza los datos del dispositivo seleccionado' : 'Completa el formulario para registrar un nuevo dispositivo'}</p>
      </div>

      <form ref={formRef} onSubmit={onSubmitHandler} className={`flex flex-col gap-y-9 md:gap-y-11 lg:gap-y-13 ${styles.formAddDevice}`}>
        <Input 
            type="text"
            name="type_device"
            bond="type_device"
            label="Type Device: "
            placeholder="Enter the type of device"
            register={register}
            validations={{required: "type is required"}}
        />
        <Input 
            type="text"
            name="brand"
            bond="brand"
            label="Brand:"
            placeholder="Enter the brand of the device"
            register={register}
            validations={{ 
                required: "brand is required",
                }}
        />
        <Input 
            type="text"
            name="model_device"
            bond="model_device"
            label="Model Device:"
            placeholder="Enter the model of device"
            register={register}
            validations={{ 
                required: "model is required",
                }}
        />
         <Input 
            type="text"
            name="serie_imei"
            bond="serie_imei"
            label="Serie o imei:"
            placeholder="Enter the serie o imei of device"
            register={register}
            validations={{ 
                required: "serie o imei is required",
                }}
        />
        <Input 
            type="date"
            name="purchase_date"
            bond="purchase_date"
            label="Fecha de compra:"
            placeholder="Enter date of purchase"
            register={register}
            validations={{ 
                required: "date is required",
                }}
        />
        <Input 
            type="number"
            name="purchase_value"
            bond="purchase_value"
            label="Valor de compra:"
            placeholder="Enter value of purchase"
            register={register}
            validations={{ 
                required: "value is required",
                }}
        />


        
        <p className={"text-red-500 font-bold text-sm mt-2"}>{errors.type_device?.message}</p>
        <p className={"text-red-500 font-bold text-sm mt-2"}>{errors.brand?.message}</p>
        <p className={"text-red-500 font-bold text-sm mt-2"}>{errors.model_device?.message}</p>
        <p className={"text-red-500 font-bold text-sm mt-2"}>{errors.serie_imei?.message}</p>
        <p className={"text-red-500 font-bold text-sm mt-2"}>{errors.purchase_date?.message}</p>
        <p className={"text-red-500 font-bold text-sm mt-2"}>{errors.purchase_value?.message}</p>

        {/* Button Group */}
        <div className="flex gap-5 pt-10 mt-10 border-t-2 border-slate-200">
          <button 
            type="submit"
            className="flex-1 px-7 py-4 md:py-5 lg:py-5.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm md:text-base lg:text-lg active:scale-95 uppercase tracking-wide flex items-center justify-center gap-2"
          >
            ✓ {selectedDevice ? 'Actualizar' : 'Crear'} Dispositivo
          </button>
          <button 
            type="button"
            onClick={handleCancel}
            className="flex-1 px-7 py-4 md:py-5 lg:py-5.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-black rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm md:text-base lg:text-lg active:scale-95 uppercase tracking-wide flex items-center justify-center gap-2"
          >
            ✕ Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}

export default FormDevice