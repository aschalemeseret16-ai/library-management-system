// Server utility functions
module.exports = {
  // Response formatter
  sendSuccess: (res, data, message = "Success", statusCode = 200) => {
    res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  },

  // Error formatter
  sendError: (res, message = "Error", statusCode = 500, error = null) => {
    res.status(statusCode).json({
      success: false,
      message,
      ...(process.env.NODE_ENV === 'development' && { error }),
    });
  },

  // Pagination helper
  calculatePagination: (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    return { skip, limit: parseInt(limit) };
  },

  // Date utilities
  getDaysOverdue: (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    return Math.ceil((today - due) / (1000 * 60 * 60 * 24));
  },

  isOverdue: (dueDate) => {
    return new Date() > new Date(dueDate);
  },

  // Fine calculation
  calculateFine: (daysOverdue, dailyRate = 0.5) => {
    return Math.max(0, daysOverdue * dailyRate);
  },
};
