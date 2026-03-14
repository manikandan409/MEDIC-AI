import axios, { AxiosInstance } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;

// API Functions
export const authAPI = {
  register: (data: any) => apiClient.post('/auth/register', data),
  login: (data: any) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout', {}),
};

export const appointmentAPI = {
  getAll: () => apiClient.get('/appointments'),
  getById: (id: string) => apiClient.get(`/appointments/${id}`),
  create: (data: any) => apiClient.post('/appointments', data),
  update: (id: string, data: any) => apiClient.put(`/appointments/${id}`, data),
  cancel: (id: string) => apiClient.delete(`/appointments/${id}`),
};

export const doctorAPI = {
  getAll: () => apiClient.get('/doctors'),
  getById: (id: string) => apiClient.get(`/doctors/${id}`),
  searchBySpecialization: (spec: string) =>
    apiClient.get(`/doctors?specialization=${spec}`),
};

export const patientAPI = {
  getProfile: () => apiClient.get('/patients/me'),
  updateProfile: (data: any) => apiClient.put('/patients/me', data),
  getRecords: () => apiClient.get('/patients/me/records'),
  getMetrics: () => apiClient.get('/health-metrics'),
  recordMetric: (data: any) => apiClient.post('/health-metrics', data),
};

export const diseaseAPI = {
  predict: (disease: string, features: any) =>
    apiClient.post('/predict/disease', { disease, features }),
};

export const imageAPI = {
  analyze: (formData: FormData) =>
    apiClient.post('/image-analysis', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const recordAPI = {
  getAll: () => apiClient.get('/medical-records'),
  upload: (formData: FormData) =>
    apiClient.post('/medical-records/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};
