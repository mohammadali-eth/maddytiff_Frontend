import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Hardcoded for local dev as per simple requirements
});

API.interceptors.request.use((req) => {
    try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            if (user && user.token) {
                req.headers.Authorization = `Bearer ${user.token}`;
            }
        }
    } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
    }
    return req;
});

export default API;
