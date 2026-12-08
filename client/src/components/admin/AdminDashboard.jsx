import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Paper } from "@mui/material";
import StatCard from "../common/StatCard.jsx";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import adminService from "../../services/adminService";

import PeopleIcon from "@mui/icons-material/People";
import BookIcon from "@mui/icons-material/Book";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const data = await adminService.getStatistics();
      setStats(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching statistics:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        Admin Dashboard
      </Typography>

      {error && (
        <Paper sx={{ padding: "20px", backgroundColor: "#fee", marginBottom: "20px", color: "#c00" }}>
          {error}
        </Paper>
      )}

      {/* Statistics Grid */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Members"
            value={stats?.totalMembers || 0}
            icon={<PeopleIcon />}
            color="#2563eb"
            bgColor="#dbeafe"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Books"
            value={stats?.totalBooks || 0}
            icon={<BookIcon />}
            color="#16a34a"
            bgColor="#dcfce7"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Loans"
            value={stats?.activeLoans || 0}
            icon={<AssignmentIcon />}
            color="#ea580c"
            bgColor="#fed7aa"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending Fines"
            value={`$${stats?.pendingFines || 0}`}
            icon={<AttachMoneyIcon />}
            color="#dc2626"
            bgColor="#fee2e2"
          />
        </Grid>
      </Grid>

      {/* Quick Actions or Recent Activity */}
      <Box sx={{ marginTop: "40px" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "20px" }}>
          System Overview
        </Typography>
        <Paper sx={{ padding: "20px" }}>
          <Typography variant="body2" color="textSecondary">
            {stats?.description || "Welcome to the admin dashboard. Use the menu to manage users, books, loans, and reports."}
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default AdminDashboard;
