import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
} from "@mui/material";
import staffService from "../../services/staffService";

function CheckoutModal({ open, onClose, onSuccess, member, book }) {
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!dueDate) {
      setError("Please select a due date");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await staffService.createLoan({
        bookId: book?._id,
        memberId: member?._id,
        dueDate,
      });

      onSuccess();
      setDueDate("");
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || "Error issuing loan");
    } finally {
      setLoading(false);
    }
  };

  const minDate = new Date().toISOString().split("T")[0];
  const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
        Issue Loan - Checkout Book
      </DialogTitle>
      <DialogContent sx={{ paddingTop: "20px" }}>
        {error && <Alert severity="error">{error}</Alert>}

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", marginBottom: "5px" }}>
            Member
          </Typography>
          <Typography variant="body1">{member?.name || member?.email}</Typography>
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", marginBottom: "5px" }}>
            Book
          </Typography>
          <Typography variant="body1">{book?.title}</Typography>
        </Box>

        <TextField
          label="Due Date"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          inputProps={{ min: minDate, max: maxDate }}
        />
      </DialogContent>
      <DialogActions sx={{ padding: "20px" }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleCheckout} variant="contained" disabled={loading} sx={{ backgroundColor: "#16a34a" }}>
          {loading ? "Processing..." : "Issue Loan"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CheckoutModal;
