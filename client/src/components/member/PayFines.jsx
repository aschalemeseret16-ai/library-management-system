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
  Alert,
} from "@mui/material";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import memberService from "../../services/memberService";
import PaymentIcon from "@mui/icons-material/Payment";

function PayFines() {
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchMyFines();
  }, []);

  const fetchMyFines = async () => {
    try {
      setLoading(true);
      const data = await memberService.getMyFines();
      setFines(data);
    } catch (err) {
      console.error("Error fetching fines:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePayFine = async (fineId) => {
    try {
      await memberService.payFine(fineId);
      setSuccessMessage("Fine paid successfully!");
      setTimeout(() => setSuccessMessage(""), 5000);
      fetchMyFines();
    } catch (err) {
      console.error("Error paying fine:", err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      unpaid: "error",
      paid: "success",
      waived: "warning",
    };
    return colors[status] || "default";
  };

  const unpaidFines = fines.filter((f) => f.status === "unpaid");
  const totalAmount = unpaidFines.reduce((sum, f) => sum + (f.amount || 0), 0);

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        Outstanding Fines
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ marginBottom: "20px" }}>
          {successMessage}
        </Alert>
      )}

      {/* Summary */}
      {unpaidFines.length > 0 && (
        <Paper sx={{ padding: "20px", marginBottom: "30px", backgroundColor: "#fee2e2" }}>
          <Typography variant="body1" sx={{ fontWeight: "bold", color: "#991b1b" }}>
            Total Outstanding: ${totalAmount.toFixed(2)}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            You have {unpaidFines.length} unpaid fine(s)
          </Typography>
        </Paper>
      )}

      {fines.length === 0 ? (
        <Paper sx={{ padding: "40px", textAlign: "center", color: "#999" }}>
          <Typography variant="body1">✓ You have no outstanding fines</Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Book</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Reason</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {fines.map((fine) => (
                <TableRow key={fine._id} hover>
                  <TableCell>{fine.loan?.book?.title}</TableCell>
                  <TableCell>{fine.reason}</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>${fine.amount?.toFixed(2) || 0}</TableCell>
                  <TableCell>
                    <Chip
                      label={fine.status}
                      color={getStatusColor(fine.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {fine.status === "unpaid" && (
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<PaymentIcon />}
                        onClick={() => handlePayFine(fine._id)}
                        sx={{ backgroundColor: "#16a34a" }}
                      >
                        Pay
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

export default PayFines;
