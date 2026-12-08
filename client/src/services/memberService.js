import api from "./api";

// Member Service - Personal profile, loans, fines, book catalog
export const memberService = {
  // Profile
  getProfile: async () => {
    const response = await api.get("/member/profile");
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put("/member/profile", profileData);
    return response.data;
  },

  // Loans
  getMyLoans: async () => {
    const response = await api.get("/member/loans");
    return response.data;
  },

  getLoanDetails: async (loanId) => {
    const response = await api.get(`/member/loans/${loanId}`);
    return response.data;
  },

  // Fines
  getMyFines: async () => {
    const response = await api.get("/member/fines");
    return response.data;
  },

  payFine: async (fineId, paymentData) => {
    const response = await api.post(`/member/fines/${fineId}/pay`, paymentData);
    return response.data;
  },

  // Book Catalog
  searchBooks: async (query) => {
    const response = await api.get("/member/books/search", { params: { q: query } });
    return response.data;
  },

  getBookDetails: async (bookId) => {
    const response = await api.get(`/member/books/${bookId}`);
    return response.data;
  },

  getCatalog: async (filters) => {
    const response = await api.get("/member/catalog", { params: filters });
    return response.data;
  },

  // Holds/Reserves (if applicable)
  holdBook: async (bookId) => {
    const response = await api.post(`/member/books/${bookId}/hold`);
    return response.data;
  },

  removeHold: async (holdId) => {
    const response = await api.delete(`/member/holds/${holdId}`);
    return response.data;
  },
};

export default memberService;
