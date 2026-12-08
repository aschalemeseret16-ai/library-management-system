import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Box,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";

function formatDate(d) {
  return d.toISOString().split("T")[0];
}

function IssueLoanModal({ open, onClose, onSubmit, members = [], books = [], defaultLoan = null }) {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      memberId: "",
      bookId: "",
      issueDate: formatDate(new Date()),
      dueDate: formatDate(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)),
    },
  });

  useEffect(() => {
    if (defaultLoan) {
      reset({
        memberId: defaultLoan.member?._id || defaultLoan.member || "",
        bookId: defaultLoan.book?._id || defaultLoan.book || "",
        issueDate: formatDate(new Date(defaultLoan.issuedAt || Date.now())),
        dueDate: formatDate(new Date(defaultLoan.dueAt || Date.now() + 14 * 24 * 60 * 60 * 1000)),
      });
    } else {
      reset({
        memberId: members[0]?._id || "",
        bookId: books[0]?._id || "",
        issueDate: formatDate(new Date()),
        dueDate: formatDate(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)),
      });
    }
  }, [defaultLoan, open, members, books, reset]);

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Issue Book</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <Controller
            name="memberId"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Member</InputLabel>
                <Select {...field} label="Member">
                  {members.map((m) => (
                    <MenuItem key={m._id} value={m._id}>
                      {m.firstName || m.name} {m.lastName || ""} — {m.email}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />

          <Controller
            name="bookId"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Book</InputLabel>
                <Select {...field} label="Book">
                  {books.map((b) => (
                    <MenuItem key={b._id} value={b._id} disabled={(b.copiesAvailable ?? 0) <= 0}>
                      {b.title} — {b.authors?.join(", ") || b.author} {(b.copiesAvailable ?? 0) > 0 ? `` : "(Checked out)"}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />

          <Controller
            name="issueDate"
            control={control}
            render={({ field }) => (
              <TextField {...field} label="Issue Date" type="date" InputLabelProps={{ shrink: true }} />
            )}
          />

          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <TextField {...field} label="Due Date" type="date" InputLabelProps={{ shrink: true }} />
            )}
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleSubmit(onSubmit)} variant="contained" sx={{ backgroundColor: "#f59e0b" }}>
          Issue Book
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default IssueLoanModal;
