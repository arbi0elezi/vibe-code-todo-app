import axios from 'axios';
import { mockApi } from './mockApi';

const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true' || false;

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const errorMessage = error.response?.data?.error?.message || 'An error occurred';
    const errorCode = error.response?.data?.error?.code || 'UNKNOWN_ERROR';
    
    return Promise.reject({
      error: {
        message: errorMessage,
        code: errorCode,
        details: error.response?.data?.error?.details
      }
    });
  }
);

export const api = {
  todos: {
    getAll: async (params) => {
      if (USE_MOCK_API) {
        return await mockApi.getTodos(params);
      }
      return await apiClient.get('/todos', { params });
    },

    getById: async (id) => {
      if (USE_MOCK_API) {
        return await mockApi.getTodoById(id);
      }
      return await apiClient.get(`/todos/${id}`);
    },

    create: async (data) => {
      if (USE_MOCK_API) {
        return await mockApi.createTodo(data);
      }
      return await apiClient.post('/todos', data);
    },

    update: async (id, data) => {
      if (USE_MOCK_API) {
        return await mockApi.updateTodo(id, data);
      }
      return await apiClient.put(`/todos/${id}`, data);
    },

    delete: async (id) => {
      if (USE_MOCK_API) {
        return await mockApi.deleteTodo(id);
      }
      return await apiClient.delete(`/todos/${id}`);
    },

    getStats: async () => {
      if (USE_MOCK_API) {
        return await mockApi.getStats();
      }
      return await apiClient.get('/todos/stats');
    }
  }
};

export default api;
