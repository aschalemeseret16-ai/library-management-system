import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@mui/material";

import Sidebar from "./components/common/Sidebar.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";

// Admin Components
import AdminDashboard from "./components/admin/AdminDashboard.jsx";

// Staff Components
import StaffDashboard from "./components/staff/StaffDashboard.jsx";

// Member Components
import MemberDashboard from "./components/member/MemberDashboard.jsx";

// Shared Pages
import BooksPage from "./pages/BooksPage";
import MembersPage from "./pages/MembersPage";
import LoansPage from "./pages/LoansPage";
import ReportsPage from "./pages/ReportsPage";
import ProfilePage from "./pages/ProfilePage";

// Auth Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import RequireAuth from "./pages/RequireAuth";

import { isAuthenticated } from "./utils/auth";
import { getRole } from "./utils/user";
import { ROLES } from "./utils/constants";

import "./App.css";

function AppLayout() {
  const location = useLocation();
  const auth = isAuthenticated();
  const role = getRole();

  const publicAuthPaths = ["/login", "/register", "/forgot-password"];
  const isPublicAuthPage =
    publicAuthPaths.includes(location.pathname) ||
    location.pathname.startsWith("/reset-password");

  const showSidebar = auth && !isPublicAuthPage;

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {showSidebar && <Sidebar />}

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f5f5f5",
          overflow: "auto",
        }}
      >
        <Routes>
          {/* Role-Based Dashboards */}
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                {role === ROLES.ADMIN && <AdminDashboard />}
                {role === ROLES.STAFF && <StaffDashboard />}
                {role === ROLES.MEMBER && <MemberDashboard />}
              </RequireAuth>
            }
          />

          {/* Default redirect to dashboard */}
          <Route
            path="/"
            element={
              <RequireAuth>
                {role === ROLES.ADMIN && <AdminDashboard />}
                {role === ROLES.STAFF && <StaffDashboard />}
                {role === ROLES.MEMBER && <MemberDashboard />}
              </RequireAuth>
            }
          />

          {/* Books - Everyone */}
          <Route
            path="/books"
            element={
              <RequireAuth>
                <BooksPage />
              </RequireAuth>
            }
          />

          {/* Members - Admin + Staff */}
          <Route
            path="/members"
            element={
              <RequireAuth>
                <ProtectedRoute roles={[ROLES.ADMIN, ROLES.STAFF]}>
                  <MembersPage />
                </ProtectedRoute>
              </RequireAuth>
            }
          />

          {/* Loans - Admin + Staff */}
          <Route
            path="/loans"
            element={
              <RequireAuth>
                <ProtectedRoute roles={[ROLES.ADMIN, ROLES.STAFF]}>
                  <LoansPage />
                </ProtectedRoute>
              </RequireAuth>
            }
          />

          {/* Reports - Admin Only */}
          <Route
            path="/reports"
            element={
              <RequireAuth>
                <ProtectedRoute roles={[ROLES.ADMIN]}>
                  <ReportsPage />
                </ProtectedRoute>
              </RequireAuth>
            }
          />

          {/* Member Routes */}
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />

          <Route
            path="/my-loans"
            element={
              <RequireAuth>
                <ProtectedRoute roles={[ROLES.MEMBER]}>
                  <BooksPage />
                </ProtectedRoute>
              </RequireAuth>
            }
          />

          <Route
            path="/catalog"
            element={
              <RequireAuth>
                <ProtectedRoute roles={[ROLES.MEMBER]}>
                  <BooksPage />
                </ProtectedRoute>
              </RequireAuth>
            }
          />

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Routes>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
