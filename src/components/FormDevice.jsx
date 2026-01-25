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
    <div class='overflow-auto hide-scrollbar space-y-2 bg-gray-800 p-4 gap-y-2 rounded-xl shadow-md  align-center flex flex-col items-center box-border'>
      <h2 className="text-white text-2xl font-bold">{selectedDevice ? 'Detalle del Dispositivo' : 'Agregar Dispositivo'}</h2>
      <form ref={formRef} onSubmit={onSubmitHandler} className={`flex flex-col gap-y-4 w-3/3 ${styles.formAddDevice}`}>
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


        
        <p class={"text-red-400 font-bold"}>{errors.username?.message}</p>
        <p class={"text-red-400 font-bold"}>{errors.password?.message}</p>
      </form>
    </div>
  )
}

export default FormDevice