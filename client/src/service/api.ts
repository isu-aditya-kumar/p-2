import axios from "axios";
import { toast } from "react-toastify";
import { toastConfig } from "../utils/configs";

const api = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    //const message = error.response?.data?.message || "An error occurred";

    // if (error.response?.status === 401) {
    //   toast.error("Session expired. Please login again.", toastConfig);
    // } else if (error.response?.status === 500) {
    //   toast.error("Server error. Please try again later.", toastConfig);
    // } else 
    
    if (!error.response) {
      toast.error("Network error. Please check your connection.", toastConfig);
    }

    return Promise.reject(error);
  }
);

export default api;
