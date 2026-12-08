// Role constants
export const ROLES = {
  ADMIN: "admin",
  STAFF: "staff",
  MEMBER: "member",
};

// API endpoints
export const API_BASE_URL = process.env.REACT_APP_API_URL || "/api";

// Loan status
export const LOAN_STATUS = {
  ISSUED: "issued",
  RETURNED: "returned",
  OVERDUE: "overdue",
  LOST: "lost",
};

// Membership types
export const MEMBERSHIP_TYPES = ["Standard", "Premium", "Student", "Senior"];

// Fine status
export const FINE_STATUS = {
  UNPAID: "unpaid",
  PAID: "paid",
  WAIVED: "waived",
};

// Date format
export const DATE_FORMAT = "yyyy-MM-dd";
export const DATETIME_FORMAT = "yyyy-MM-dd HH:mm:ss";
