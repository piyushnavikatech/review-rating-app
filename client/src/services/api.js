import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const companyApi = {
  create: (payload) => api.post("/company", payload),
  getAll: (params) => api.get("/company", { params }),
  getById: (id) => api.get(`/company/${id}`),
};

export const reviewApi = {
  create: (payload) => api.post("/review", payload),
  getByCompany: (companyId, params) => api.get(`/review/${companyId}`, { params }),
  like: (id) => api.patch(`/review/like/${id}`),
};

export default api;
