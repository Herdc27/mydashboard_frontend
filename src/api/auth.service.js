import apiClient from "./axiosConfig";

export const loginRequest = async (credentials) => {
    try {
        const { data } =  await apiClient.post('/auth/login', credentials);
        return data.access_token;
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Error en el login';
        const err = new Error(errorMessage);
        throw err;
    }

}