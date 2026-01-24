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
    <div class='flex flex-col items-start h-80 pt-7 justify-start gap-y-3 mt-8 w-75'>
      <form onSubmit={handleSubmit(onSubmit)} class="flex flex-col gap-y-4 w-full">
        <Input 
            type="text"
            name="username"
            bond="user-login"
            label="user:"
            placeholder="Enter your user"
            register={register}
            validations={{required: "User is required"}}
        />
        <Input 
            type="password"
            name="password"
            bond="password-login"
            label="Password:"
            placeholder="Enter your password"
            register={register}
            validations={{ 
                required: "Password is required",
                }}
        />
        <p class={"text-red-400 font-bold"}>{errors.username?.message}</p>
        <p class={"text-red-400 font-bold"}>{errors.password?.message}</p>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default FormLogin