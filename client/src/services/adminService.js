import api from "./api";

// Admin Service - User management, reports, system config
export const adminService = {
  // User Management
  getAllUsers: async () => {
    const response = await api.get("/admin/users");
    return response.data;
  },

  getUserById: async (id) => {
    const response = await api.get(`/admin/users/${id}`);
    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await api.put(`/admin/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  deactivateUser: async (id) => {
    const response = await api.patch(`/admin/users/${id}/deactivate`);
    return response.data;
  },

  // Reports
  getStatistics: async () => {
    const response = await api.get("/admin/statistics");
    return response.data;
  },

  getLoansReport: async (filters) => {
    const response = await api.get("/admin/reports/loans", { params: filters });
    return response.data;
  },

  getFinesReport: async (filters) => {
    const response = await api.get("/admin/reports/fines", { params: filters });
    return response.data;
  },

  getMembersReport: async (filters) => {
    const response = await api.get("/admin/reports/members", { params: filters });
    return response.data;
  },

  // Fine Management
  getAllFines: async () => {
    const response = await api.get("/admin/fines");
    return response.data;
  },

  waiveFine: async (fineId) => {
    const response = await api.patch(`/admin/fines/${fineId}/waive`);
    return response.data;
  },
};

export default adminService;
