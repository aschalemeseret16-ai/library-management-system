import api from "./api";

// Auth Service - Handle login, register, forgot password
export const authService = {
  login: async (username, password) => {
    const response = await api.post("/auth/login", { username, password });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await api.post("/auth/forgot-password", { email });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  },
};

export default authService;
