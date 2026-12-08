import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from "@mui/material";

function ReturnLoanDialog({ open, onClose, onConfirm, loan }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Return Book</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 1 }}>
          <Typography variant="body2">
            Mark <strong>{loan?.book?.title || loan?.book || "book"}</strong> borrowed by <strong>{loan?.member?.firstName ? `${loan?.member?.firstName} ${loan?.member?.lastName || ""}` : loan?.member || "member"}</strong> as returned?
          </Typography>
          {loan?.overdue && (
            <Typography variant="body2" sx={{ color: "#ef4444", mt: 1 }}>
              This loan is overdue (due {loan?.displayDueDate || loan?.dueDate || loan?.dueAt}).
            </Typography>
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" sx={{ backgroundColor: "#10b981" }}>
          Confirm Return
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ReturnLoanDialog;
