import React from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'

const Dashboard = () => {
  const { logout } = useAuth();
  return (
    <div class="flex flex-col items-center gap-y-6 pt-10 ">
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard!</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Dashboard
