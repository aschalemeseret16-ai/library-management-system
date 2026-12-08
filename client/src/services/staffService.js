import api from "./api";

// Staff Service - Book management, loan processing, member management
export const staffService = {
  // Book Management
  getAllBooks: async () => {
    const response = await api.get("/books");
    return response.data;
  },

  getBookById: async (id) => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  createBook: async (bookData) => {
    const response = await api.post("/books", bookData);
    return response.data;
  },

  updateBook: async (id, bookData) => {
    const response = await api.put(`/books/${id}`, bookData);
    return response.data;
  },

  deleteBook: async (id) => {
    const response = await api.delete(`/books/${id}`);
    return response.data;
  },

  // Loan Processing
  createLoan: async (loanData) => {
    const response = await api.post("/loans", loanData);
    return response.data;
  },

  getAllLoans: async () => {
    const response = await api.get("/loans");
    return response.data;
  },

  getLoanById: async (id) => {
    const response = await api.get(`/loans/${id}`);
    return response.data;
  },

  returnLoan: async (loanId, returnData) => {
    const response = await api.patch(`/loans/${loanId}/return`, returnData);
    return response.data;
  },

  // Member Management
  getAllMembers: async () => {
    const response = await api.get("/members");
    return response.data;
  },

  getMemberById: async (id) => {
    const response = await api.get(`/members/${id}`);
    return response.data;
  },

  createMember: async (memberData) => {
    const response = await api.post("/members", memberData);
    return response.data;
  },

  updateMember: async (id, memberData) => {
    const response = await api.put(`/members/${id}`, memberData);
    return response.data;
  },

  searchMembers: async (query) => {
    const response = await api.get("/members/search", { params: { q: query } });
    return response.data;
  },
};

export default staffService;
