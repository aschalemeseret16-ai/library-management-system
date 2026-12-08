import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from "@mui/material";
import StatCard from "../common/StatCard.jsx";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import staffService from "../../services/staffService";

import PeopleIcon from "@mui/icons-material/People";
import BookIcon from "@mui/icons-material/Book";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AddIcon from "@mui/icons-material/Add";

function StaffDashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalBooks: 0,
    activeLoans: 0,
  });
  const [loading, setLoading] = useState(true);
  const [openMemberDialog, setOpenMemberDialog] = useState(false);
  const [openBookDialog, setOpenBookDialog] = useState(false);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const [members, books, loans] = await Promise.all([
        staffService.getAllMembers(),
        staffService.getAllBooks(),
        staffService.getAllLoans(),
      ]);

      setStats({
        totalMembers: members.length || 0,
        totalBooks: books.length || 0,
        activeLoans: loans.filter((l) => l.status === "issued").length || 0,
      });
    } catch (err) {
      console.error("Error fetching stats:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        Staff Dashboard
      </Typography>

      {/* Statistics Grid */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Members"
            value={stats.totalMembers}
            icon={<PeopleIcon />}
            color="#2563eb"
            bgColor="#dbeafe"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Books"
            value={stats.totalBooks}
            icon={<BookIcon />}
            color="#16a34a"
            bgColor="#dcfce7"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Loans"
            value={stats.activeLoans}
            icon={<AssignmentIcon />}
            color="#ea580c"
            bgColor="#fed7aa"
          />
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Box sx={{ marginTop: "40px" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "20px" }}>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<AddIcon />}
              onClick={() => setOpenMemberDialog(true)}
              sx={{ backgroundColor: "#2563eb" }}
            >
              Add Member
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<AddIcon />}
              onClick={() => setOpenBookDialog(true)}
              sx={{ backgroundColor: "#16a34a" }}
            >
              Add Book
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Member Dialog - placeholder for now */}
      <Dialog open={openMemberDialog} onClose={() => setOpenMemberDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Member</DialogTitle>
        <DialogContent>
          <TextField label="Name" fullWidth margin="normal" />
          <TextField label="Email" fullWidth margin="normal" type="email" />
          <TextField label="Phone" fullWidth margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenMemberDialog(false)}>Cancel</Button>
          <Button variant="contained">Add</Button>
        </DialogActions>
      </Dialog>

      {/* Book Dialog - placeholder for now */}
      <Dialog open={openBookDialog} onClose={() => setOpenBookDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Book</DialogTitle>
        <DialogContent>
          <TextField label="Title" fullWidth margin="normal" />
          <TextField label="Author" fullWidth margin="normal" />
          <TextField label="ISBN" fullWidth margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenBookDialog(false)}>Cancel</Button>
          <Button variant="contained">Add</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default StaffDashboard;
