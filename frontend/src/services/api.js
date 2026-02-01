import axios from 'axios';


// Create axios instance
const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Task API endpoints
export const taskAPI = {
  getAll: () => API.get('/tasks'),
  
  getById: (id) => API.get(`/tasks/${id}`),
  
  create: (taskData) => API.post('/tasks', taskData),
  
  update: (id, taskData) => API.put(`/tasks/${id}`, taskData),
  
  delete: (id) => API.delete(`/tasks/${id}`)
};

export default API;