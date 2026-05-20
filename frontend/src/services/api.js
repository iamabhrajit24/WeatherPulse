import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const weatherService = {
  getCurrent: () => api.get('/weather/current').then(res => res.data),
  getHistory: () => api.get('/telemetry/history').then(res => res.data)
};

export const deviceService = {
  getStates: () => api.get('/devices/states').then(res => res.data)
};

export const alertService = {
  getAlerts: () => api.get('/alerts').then(res => res.data),
  resolveAlert: (id) => api.patch(`/alerts/${id}/resolve`).then(res => res.data)
};

export const systemService = {
  getMetrics: () => api.get('/metrics').then(res => res.data),
  getHealth: () => axios.get('http://localhost:5000/health').then(res => res.data)
};
