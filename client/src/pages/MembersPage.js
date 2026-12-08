import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Snackbar,
  Alert,
  InputAdornment,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";

import AddEditMemberModal from "../components/AddEditMemberModal";
import DeleteConfirmDialog from "../components/DeleteConfirmDialog";
import LoadingBackdrop from "../components/LoadingBackdrop";
import api from "../services/api";

function MembersPage() {
  const [members, setMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [membershipFilter, setMembershipFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [openModal, setOpenModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/members");
      setMembers(response.data);
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Failed to fetch members",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const fullName = `${member.firstName || ""} ${member.lastName || ""}`.toLowerCase();

      const matchesSearch =
        fullName.includes(searchTerm.toLowerCase()) ||
        (member.email || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.phone || "").includes(searchTerm);

      const matchesStatus =
        statusFilter === "All" ||
        (member.isActive ? "Active" : "Inactive") === statusFilter;

      const matchesMembership =
        membershipFilter === "All" ||
        member.membershipType === membershipFilter;

      return matchesSearch && matchesStatus && matchesMembership;
    });
  }, [members, searchTerm, statusFilter, membershipFilter]);

  const paginatedMembers = filteredMembers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAddMember = async (data) => {
    try {
      setLoading(true);
      await api.post("/members", data);
      setOpenModal(false);
      setSelectedMember(null);
      setSnackbar({
        open: true,
        message: "Member added successfully!",
        type: "success",
      });
      fetchMembers();
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || "Failed to add member",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditMember = (member) => {
    setSelectedMember(member);
    setOpenModal(true);
  };

  const handleUpdateMember = async (data) => {
    try {
      setLoading(true);
      await api.put(`/members/${selectedMember._id}`, data);
      setOpenModal(false);
      setSelectedMember(null);
      setSnackbar({
        open: true,
        message: "Member updated successfully!",
        type: "success",
      });
      fetchMembers();
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || "Failed to update member",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = (member) => {
    setMemberToDelete(member);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      await api.delete(`/members/${memberToDelete._id}`);
      setOpenDeleteDialog(false);
      setMemberToDelete(null);
      setSnackbar({
        open: true,
        message: "Member deleted successfully!",
        type: "success",
      });
      fetchMembers();
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || "Failed to delete member",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ padding: "30px" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "30px",
        }}
      >
        <Typography variant="h4">Members Management</Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedMember(null);
            setOpenModal(true);
          }}
        >
          Add Member
        </Button>
      </Box>

      {/* Filters */}
      <Paper sx={{ padding: 2, marginBottom: 3 }}>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <TextField
            label="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ minWidth: 250 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Membership</InputLabel>
            <Select
              value={membershipFilter}
              onChange={(e) => setMembershipFilter(e.target.value)}
              label="Membership"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Standard">Standard</MenuItem>
              <MenuItem value="Premium">Premium</MenuItem>
              <MenuItem value="Student">Student</MenuItem>
              <MenuItem value="Senior">Senior</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 140 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              label="Status"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Membership</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedMembers.map((member) => (
              <TableRow key={member._id}>
                <TableCell>{member.firstName} {member.lastName}</TableCell>
                <TableCell>{member.email}</TableCell>
                <TableCell>{member.phone}</TableCell>
                <TableCell>{member.membershipType}</TableCell>
                <TableCell>
                  {member.isActive ? "Active" : "Inactive"}
                </TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => handleEditMember(member)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDeleteMember(member)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {paginatedMembers.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No members found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredMembers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Modals & Dialogs - THIS WAS MISSING! */}
      <AddEditMemberModal
        open={openModal}
        member={selectedMember}
        onClose={() => {
          setOpenModal(false);
          setSelectedMember(null);
        }}
        onSubmit={selectedMember ? handleUpdateMember : handleAddMember}
      />

      <DeleteConfirmDialog
        open={openDeleteDialog}
        member={memberToDelete}
        onClose={() => {
          setOpenDeleteDialog(false);
          setMemberToDelete(null);
        }}
        onConfirm={confirmDelete}
      />

      <LoadingBackdrop open={loading} />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snackbar.type} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default MembersPage;