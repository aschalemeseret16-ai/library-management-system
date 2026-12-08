import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import memberService from "../../services/memberService";
import RenewIcon from "@mui/icons-material/Refresh";

function MyLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    fetchMyLoans();
  }, []);

  const fetchMyLoans = async () => {
    try {
      setLoading(true);
      const data = await memberService.getMyLoans();
      setLoans(data);
    } catch (err) {
      console.error("Error fetching loans:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRenew = (loan) => {
    setSelectedLoan(loan);
    setOpenDialog(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      issued: "primary",
      returned: "success",
      overdue: "error",
      lost: "error",
    };
    return colors[status] || "default";
  };

  const isOverdue = (dueDate) => new Date() > new Date(dueDate);

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        My Loans
      </Typography>

      {loans.length === 0 ? (
        <Paper sx={{ padding: "40px", textAlign: "center", color: "#999" }}>
          <Typography variant="body1">You have no active loans</Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Book Title</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Author</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Issued Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Due Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loans.map((loan) => (
                <TableRow key={loan._id} hover>
                  <TableCell>{loan.book?.title}</TableCell>
                  <TableCell>{loan.book?.authors?.[0] || "-"}</TableCell>
                  <TableCell>{new Date(loan.issuedAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Box>
                      {new Date(loan.dueDate).toLocaleDateString()}
                      {isOverdue(loan.dueDate) && (
                        <Chip
                          label="Overdue"
                          color="error"
                          size="small"
                          sx={{ marginLeft: "10px" }}
                        />
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={loan.status}
                      color={getStatusColor(loan.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {loan.status === "issued" && (
                      <Button
                        size="small"
                        startIcon={<RenewIcon />}
                        onClick={() => handleRenew(loan)}
                        sx={{ color: "#2563eb" }}
                      >
                        Renew
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Renewal Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Renew Loan</DialogTitle>
        <DialogContent sx={{ paddingTop: "20px" }}>
          <Typography variant="body2" sx={{ marginBottom: "20px" }}>
            Book: <strong>{selectedLoan?.book?.title}</strong>
          </Typography>
          <Typography variant="body2">
            Current Due Date:{" "}
            <strong>{new Date(selectedLoan?.dueDate).toLocaleDateString()}</strong>
          </Typography>
          <Typography variant="body2" sx={{ marginTop: "10px", color: "#666" }}>
            Your loan will be extended by 14 days.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" sx={{ backgroundColor: "#16a34a" }}>
            Renew
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default MyLoans;
