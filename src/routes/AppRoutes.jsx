import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import NotFound from '../pages/NotFound.jsx'
import PrivateRoute from './PrivateRoute.jsx'
import Devices from '../pages/Devices.jsx'


const AppRoutes = () => {
  return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />

              </PrivateRoute>}>
                <Route path="devices" element={<Devices />} />
              </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
  )
}

export default AppRoutes
