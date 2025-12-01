// /client/src/utils/api.js
import axios from 'axios';
import toast from 'react-hot-toast';

const API = axios.create({
  baseURL: 'http://localhost:5001/api',
});

// Error interceptor
API.interceptors.response.use(
  response => response,
  error => {
    const msg = error.response?.data?.error || 'Something went wrong';
    toast.error(msg);
    return Promise.reject(error);
  }
);

export default API;