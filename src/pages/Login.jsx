import React from 'react'
import FormLogin from '../components/FormLogin'

const Login = () => {
  return (
    <div class='login flex flex-col items-center  gap-y-10 pt-10 '>
        <h2 class='text-7xl font-bold'>Login</h2>
      <FormLogin />
    </div>
  )
}

export default Login
