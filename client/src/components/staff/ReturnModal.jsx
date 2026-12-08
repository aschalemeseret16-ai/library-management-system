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
  Chip,
} from "@mui/material";
import staffService from "../../services/staffService";

function ReturnModal({ open, onClose, onSuccess, loan }) {
  const [condition, setCondition] = useState("good");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReturn = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await staffService.returnLoan(loan?._id, {
        condition,
        notes,
      });

      onSuccess(response);
      setCondition("good");
      setNotes("");
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || "Error returning loan");
    } finally {
      setLoading(false);
    }
  };

  if (!loan) return null;

  const isOverdue = new Date() > new Date(loan.dueDate);
  const daysOverdue = isOverdue
    ? Math.ceil((new Date() - new Date(loan.dueDate)) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
        Return Book
      </DialogTitle>
      <DialogContent sx={{ paddingTop: "20px" }}>
        {error && <Alert severity="error">{error}</Alert>}

        {isOverdue && (
          <Alert severity="warning" sx={{ marginBottom: "20px" }}>
            ⚠️ This book is {daysOverdue} days overdue. A fine will be calculated.
          </Alert>
        )}

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", marginBottom: "5px" }}>
            Book
          </Typography>
          <Typography variant="body1">{loan.book?.title}</Typography>
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", marginBottom: "5px" }}>
            Due Date
          </Typography>
          <Typography variant="body1">
            {new Date(loan.dueDate).toLocaleDateString()}
            {isOverdue && <Chip label={`${daysOverdue} days overdue`} color="error" size="small" sx={{ marginLeft: "10px" }} />}
          </Typography>
        </Box>

        <TextField
          select
          label="Book Condition"
          fullWidth
          margin="normal"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          SelectProps={{ native: true }}
        >
          <option value="good">Good</option>
          <option value="damaged">Damaged</option>
          <option value="lost">Lost</option>
        </TextField>

        <TextField
          label="Return Notes"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any notes about the return..."
        />
      </DialogContent>
      <DialogActions sx={{ padding: "20px" }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleReturn} variant="contained" disabled={loading} sx={{ backgroundColor: "#16a34a" }}>
          {loading ? "Processing..." : "Process Return"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ReturnModal;
