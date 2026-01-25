import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import Devices from './Devices.jsx';

const Dashboard = () => {
  const { logout } = useAuth();


  return (
    <div class="flex flex-col items-center gap-y-6 pt-10">
      <h1 class="text-7xl font-bold">Dashboard</h1>
      <p>Welcome to your dashboard!</p>
      <section class="grid grid-rows-1 grid-cols-1 w-full gap-y-6 overflow-auto h-90 shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
        <Devices  />
      </section>
      <footer class="w-full flex justify-end items-end mt-5 shadow-2xl rounded-md">
        <button class='w-20 rounded-md h-10 bg-orange-500/20 mx-10 hover:bg-red-500 text-white' onClick={logout}>Logout</button>

      </footer>
    </div>
  )
}

export default Dashboard
