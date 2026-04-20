import axios from "axios";

const API_BASE_URL = "http://localhost:9090/api";

// ✅ Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ REQUEST INTERCEPTOR (JWT)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }

    console.error("API ERROR:", error);
    return Promise.reject(error);
  }
);

//
// 🔐 AUTH API
//
export const authAPI = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
};

//
// 🎬 MOVIES API
//
export const moviesAPI = {
  getAll: () => api.get("/movies"),
  getById: (id) => api.get(`/movies/${id}`),
  create: (data) => api.post("/movies", data),
  update: (id, data) => api.put(`/movies/${id}`, data),
  delete: (id) => api.delete(`/movies/${id}`),
};

//
// 🏢 THEATERS API
//
export const theatersAPI = {
  getAll: () => api.get("/theaters"),
  getById: (id) => api.get(`/theaters/${id}`),
  create: (data) => api.post("/theaters", data),
  delete: (id) => api.delete(`/theaters/${id}`),
};

//
// 🎥 SCREENS API
//
export const screensAPI = {
  getAll: () => api.get("/screens"),
  getById: (id) => api.get(`/screens/${id}`),
  create: (data) => api.post("/screens", data),
  delete: (id) => api.delete(`/screens/${id}`),
};

//
// 💺 SEATS API
//
export const seatsAPI = {
  getByScreen: (screenId) => api.get(`/seats/screen/${screenId}`),
  create: (data) => api.post("/seats", data),
  delete: (id) => api.delete(`/seats/${id}`),
};

//
// 🎟️ SHOWS API
//
export const showsAPI = {
  getAll: () => api.get("/shows"),
  getById: (id) => api.get(`/shows/${id}`),
  create: (data) => api.post("/shows", data),
  delete: (id) => api.delete(`/shows/${id}`),
};

//
// 🪑 BOOKED SEATS API (🔥 FIXED)
//
export const bookedSeatsAPI = {
  // ✅ get booked seats by show
  getByShow: (showId) => api.get(`/booked-seats/show/${showId}`),

  // ✅ LOCK seats
  lock: (data) => api.post("/booked-seats/lock", data),

  // ✅ CONFIRM seats
  confirm: (data) => api.post("/booked-seats/confirm", data),

  // ✅ RELEASE seats
  release: (data) => api.post("/booked-seats/release", data),
};

//
// 🌆 CITIES API
//
export const citiesAPI = {
  getAll: () => api.get("/cities"),
  getById: (id) => api.get(`/cities/${id}`),
  create: (data) => api.post("/cities", data),
  delete: (id) => api.delete(`/cities/${id}`),
};

//
// 🎫 BOOKINGS API
//
export const bookingsAPI = {
  getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
  cancel: (id) => api.put(`/bookings/cancel/${id}`),
};

export default api;