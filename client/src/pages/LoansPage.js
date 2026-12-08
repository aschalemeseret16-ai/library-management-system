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
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ReplayIcon from "@mui/icons-material/Replay";
import UndoIcon from "@mui/icons-material/Undo";
import IssueLoanModal from "../components/IssueLoanModal";
import ReturnLoanDialog from "../components/ReturnLoanDialog";
import LoadingBackdrop from "../components/LoadingBackdrop";
import api from "../services/api";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return date.toLocaleDateString();
}

function isOverdue(loan) {
  if (loan.status === "overdue") return true;
  if (loan.status !== "issued") return false;
  const today = new Date();
  const due = new Date(loan.dueAt || loan.dueDate);
  return due < today;
}

function LoansPage() {
  const [loans, setLoans] = useState([]);
  const [members, setMembers] = useState([]);
  const [books, setBooks] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [openIssueModal, setOpenIssueModal] = useState(false);
  const [openReturnDialog, setOpenReturnDialog] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);

  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", type: "success" });

  // Fetch all data on component mount
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [loansRes, membersRes, booksRes] = await Promise.all([
        api.get("/loans"),
        api.get("/members"),
        api.get("/books"),
      ]);

      setLoans(loansRes.data);
      setMembers(membersRes.data);
      setBooks(booksRes.data);
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Failed to load data",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const enhancedLoans = loans.map((l) => {
    const statusLabel =
      l.status === "issued"
        ? "Active"
        : l.status === "returned"
        ? "Returned"
        : l.status === "overdue"
        ? "Overdue"
        : l.status;

    return {
      ...l,
      overdue: isOverdue(l),
      displayIssueDate: formatDate(l.issuedAt || l.issueDate),
      displayDueDate: formatDate(l.dueAt || l.dueDate),
      statusLabel,
    };
  });

  const filteredLoans = useMemo(() => {
    return enhancedLoans.filter((loan) => {
      const memberName = `${loan.member?.firstName || loan.member?.name || ""} ${loan.member?.lastName || ""}`.trim();
      const bookTitle = loan.book?.title || loan.book || "";

      const matchesSearch =
        memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bookTitle.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Overdue" && loan.overdue) ||
        loan.statusLabel === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enhancedLoans, searchTerm, statusFilter]);

  const paginatedLoans = filteredLoans.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Issue New Loan
  const handleIssue = async (data) => {
    try {
      setLoading(true);
      await api.post("/loans", {
        member: data.memberId,
        book: data.bookId,
        issuedAt: data.issueDate,
        dueAt: data.dueDate,
      });
      setOpenIssueModal(false);
      setSnackbar({
        open: true,
        message: "Book issued successfully!",
        type: "success",
      });
      fetchAllData(); // Refresh data
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || error.response?.data?.message || "Failed to issue book",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Return Book
  const handleReturn = (loan) => {
    setSelectedLoan(loan);
    setOpenReturnDialog(true);
  };

  const confirmReturn = async () => {
    if (!selectedLoan) return;
    try {
      setLoading(true);
      await api.put(`/loans/${selectedLoan._id || selectedLoan.id}/return`);
      setOpenReturnDialog(false);
      setSnackbar({
        open: true,
        message: "Book returned successfully!",
        type: "success",
      });
      fetchAllData();
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Failed to return book",
        type: "error",
      });
    } finally {
      setLoading(false);
      setSelectedLoan(null);
    }
  };

  // Renew Loan
  const handleRenew = async (loanId) => {
    try {
      setLoading(true);
      await api.put(`/loans/${loanId}/renew`);
      setSnackbar({
        open: true,
        message: "Loan renewed for 7 days.",
        type: "success",
      });
      fetchAllData();
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Failed to renew loan",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ padding: "30px" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
          Loans Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenIssueModal(true)}
          sx={{ backgroundColor: "#f59e0b", textTransform: "none" }}
        >
          Issue Book
        </Button>
      </Box>

      {/* Search & Filters */}
      <Paper sx={{ padding: 2, mb: 2, borderRadius: "12px" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2 }}>
          <TextField
            label="Search by member or book"
            size="small"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
          />
          <FormControl size="small">
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(0);
              }}
              label="Status"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Overdue">Overdue</MenuItem>
              <MenuItem value="Returned">Returned</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      <Typography variant="body2" sx={{ mb: 1, color: "#666" }}>
        Showing {filteredLoans.length} of {loans.length} loans
      </Typography>

      <TableContainer component={Paper} sx={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f3f4f6" }}>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Member</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Book</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Issue Date</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Due Date</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Status</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f", textAlign: "center" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedLoans.length > 0 ? (
              paginatedLoans.map((loan) => (
                <TableRow key={loan._id || loan.id} sx={{ "&:hover": { backgroundColor: "#f9fafb" } }}>
                      <TableCell sx={{ fontWeight: "500" }}>
                    {loan.member?.firstName || loan.member?.name || "Unknown"} {loan.member?.lastName || ""}
                  </TableCell>
                  <TableCell>{loan.book?.title || loan.book || "Unknown"}</TableCell>
                  <TableCell>{loan.displayIssueDate}</TableCell>
                  <TableCell>{loan.displayDueDate}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: "inline-block",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        backgroundColor: loan.overdue ? "#fee2e2" : loan.statusLabel === "Returned" ? "#f3f4f6" : "#dbeafe",
                        color: loan.overdue ? "#ef4444" : loan.statusLabel === "Returned" ? "#999" : "#3b82f6",
                        fontWeight: "600",
                        fontSize: "12px",
                      }}
                    >
                      {loan.overdue ? "Overdue" : loan.statusLabel}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    {(loan.status === "issued" || loan.overdue) && (
                      <>
                        <IconButton size="small" onClick={() => handleReturn(loan)} sx={{ color: "#10b981", mr: 1 }}>
                          <UndoIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleRenew(loan._id || loan.id)} sx={{ color: "#3b82f6" }}>
                          <ReplayIcon fontSize="small" />
                        </IconButton>
                      </>
                    )}
                    {loan.status === "returned" && <Typography variant="body2" sx={{ color: "#666" }}>—</Typography>}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: "center", padding: "40px", color: "#999" }}>
                  No loans found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredLoans.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Rows per page"
        />
      </TableContainer>

      {/* Modals */}
      <IssueLoanModal
        open={openIssueModal}
        onClose={() => setOpenIssueModal(false)}
        onSubmit={handleIssue}
        members={members}
        books={books}
      />

      <ReturnLoanDialog
        open={openReturnDialog}
        onClose={() => setOpenReturnDialog(false)}
        onConfirm={confirmReturn}
        loan={selectedLoan}
      />

      <LoadingBackdrop open={loading} />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert severity={snackbar.type}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}

export default LoansPage;