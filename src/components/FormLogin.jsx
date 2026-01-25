import Input from './Input.jsx'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext.jsx'


const FormLogin = () => {
    const { register, handleSubmit, formState: { errors} } = useForm({mode: 'onBlur'});
    const { login } = useAuth();


    const onSubmit = async (data) => {
        try {
            await login(data);
        } catch (error) {
            alert(error.message);
        }
    }

  return (
    <div className='w-full'>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-9 md:gap-10 lg:gap-11 bg-slate-900 rounded-2xl shadow-2xl p-10 md:p-12 lg:p-14">
        {/* Input Group with Icons */}
        <div>
          <div className="flex items-start gap-4 mb-1">
            <span className="text-blue-400 text-2xl mt-1">👤</span>
            <Input 
                type="text"
                name="username"
                bond="user-login"
                label="Usuario"
                placeholder="Ingresa tu usuario"
                register={register}
                validations={{required: "Usuario es requerido"}}
                error={errors.username}
            />
          </div>
        </div>

        {/* Password Input Group */}
        <div>
          <div className="flex items-start gap-4 mb-1">
            <span className="text-indigo-400 text-2xl mt-1">🔐</span>
            <Input 
                type="password"
                name="password"
                bond="password-login"
                label="Contraseña"
                placeholder="Ingresa tu contraseña"
                register={register}
                validations={{ 
                    required: "Contraseña es requerida",
                    }}
                error={errors.password}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="w-full mt-10 md:mt-12 px-8 py-5 md:py-5.5 lg:py-6 bg-gradient-to-r from-blue-600 via-blue-600 to-cyan-600 hover:from-blue-700 hover:via-blue-700 hover:to-cyan-700 text-white font-black text-base md:text-lg lg:text-xl rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 uppercase tracking-wide flex items-center justify-center gap-3">
          <span className="text-2xl">▶</span> Ingresar
        </button>

        {/* Divider */}
        <div className="relative py-3">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-slate-900 text-slate-400 font-bold text-xs uppercase tracking-wider">Seguridad</span>
          </div>
        </div>

        {/* Security Info */}
        <div className="bg-gradient-to-r from-emerald-900 via-green-900 to-emerald-900 rounded-xl p-6 md:p-7 lg:p-8 flex gap-4">
          <span className="text-3xl lg:text-4xl leading-none">🔒</span>
          <p className="text-sm md:text-base lg:text-lg text-emerald-200 font-black uppercase tracking-widest leading-relaxed">
            ✓ Encriptación Empresarial • ✓ Datos Seguros • ✓ Cumplimiento RGPD
          </p>
        </div>
      </form>
    </div>
  )
}

export default FormLogin