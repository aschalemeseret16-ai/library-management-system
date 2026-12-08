import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import WarningIcon from "@mui/icons-material/Warning";
import { Box } from "@mui/material";

function DeleteConfirmDialog({ open, onClose, onConfirm, itemName }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
        Confirm Delete
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", gap: "10px", alignItems: "flex-start", marginTop: "10px" }}>
          <WarningIcon sx={{ color: "#ef4444", marginTop: "4px" }} />
          <Typography variant="body2">
            Are you sure you want to delete <strong>"{itemName}"</strong>? This action cannot be undone.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ padding: "16px" }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" sx={{ backgroundColor: "#ef4444" }}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteConfirmDialog;
