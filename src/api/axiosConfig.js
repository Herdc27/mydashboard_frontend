import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://192.168.1.5:5005/mydashboard',
});

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})
export default apiClient;