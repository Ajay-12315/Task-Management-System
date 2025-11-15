import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api' });
let token = null;

const setToken = (t) => { token = t; if (t) API.defaults.headers.common['Authorization'] = `Bearer ${t}`; else delete API.defaults.headers.common['Authorization']; };

export default {
  setToken,
  auth: {
    register: (data) => API.post('/auth/register', data).then(r=>r.data),
    login: (data) => API.post('/auth/login', data).then(r=>r.data)
  },
  tasks: {
    list: (q) => API.get('/tasks', { params: q }).then(r=>r.data),
    create: (data) => API.post('/tasks', data).then(r=>r.data),
    update: (id, data) => API.put(`/tasks/${id}`, data).then(r=>r.data),
    del: (id) => API.delete(`/tasks/${id}`).then(r=>r.data),
    comment: (id, data) => API.post(`/tasks/${id}/comment`, data).then(r=>r.data)
  },
  users: {
    // For simplicity, this demo does not include a users list endpoint; in a fuller app you would implement one.
  }
}
