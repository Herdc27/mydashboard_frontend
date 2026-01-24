import React from 'react'
import { createContext, useState, useContext } from 'react'
import { loginRequest } from '../api/auth.service'
import { useNavigate } from 'react-router-dom'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(
        localStorage.getItem('access_token')
    );
    const navigate = useNavigate();

    const login = async (credentials) => {
        const newToken = await loginRequest(credentials);
        localStorage.setItem('access_token', newToken);
        setToken(newToken);
        navigate('/dashboard');
    }

    const logout = () => {
        localStorage.removeItem('access_token');
        setToken(null);
    }

    const value = {
        token,
        login,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
export const useAuth = () => {
    return useContext(AuthContext);
}
