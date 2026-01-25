import apiClient from "./axiosConfig.js";


export const getDevices = async (token) => {
    try {
        const response = await apiClient.get('/api/v1/devices', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Error fetching devices';
        const err = new Error(errorMessage);
        throw err;
    }
}
export const addDevice = async (token, device) => {
    try {
        const response = await apiClient.post('/api/v1/devices', device, { 
            headers: {
                Authorization: `Bearer ${token}`
            }
            });
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Error fetching devices';
        const err = new Error(errorMessage);
        throw err;
    }
}
export const deleteDevice = async (token, deviceId) => {
    try {
        const response = await apiClient.delete(`/api/v1/devices/${deviceId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Error deleting device';
        const err = new Error(errorMessage);
        throw err;
    }
}