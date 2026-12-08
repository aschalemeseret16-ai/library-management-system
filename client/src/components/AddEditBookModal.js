import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";

function AddEditBookModal({ open, onClose, onSubmit, book }) {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      author: "",
      isbn: "",
      category: "Fiction",
      quantity: 1,
      description: "",
    },
  });

  useEffect(() => {
    if (book) {
      reset(book);
    } else {
      reset({
        title: "",
        author: "",
        isbn: "",
        category: "Fiction",
        quantity: 1,
        description: "",
      });
    }
  }, [book, reset, open]);

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
        {book ? "Edit Book" : "Add New Book"}
      </DialogTitle>
      <DialogContent sx={{ marginTop: "10px" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextField
                {...field}
                label="Book Title"
                variant="outlined"
                fullWidth
                error={!!error}
                helperText={error?.message}
              />
            )}
          />

          <Controller
            name="author"
            control={control}
            rules={{ required: "Author is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextField
                {...field}
                label="Author"
                variant="outlined"
                fullWidth
                error={!!error}
                helperText={error?.message}
              />
            )}
          />

          <Controller
            name="isbn"
            control={control}
            rules={{ required: "ISBN is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextField
                {...field}
                label="ISBN"
                variant="outlined"
                fullWidth
                error={!!error}
                helperText={error?.message}
              />
            )}
          />

          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select {...field} label="Category">
                  <MenuItem value="Fiction">Fiction</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="History">History</MenuItem>
                  <MenuItem value="Technology">Technology</MenuItem>
                  <MenuItem value="Art & Design">Art & Design</MenuItem>
                </Select>
              </FormControl>
            )}
          />

          <Controller
            name="quantity"
            control={control}
            rules={{ required: "Quantity is required", min: 1 }}
            render={({ field, fieldState: { error } }) => (
              <TextField
                {...field}
                label="Quantity"
                type="number"
                variant="outlined"
                fullWidth
                error={!!error}
                helperText={error?.message}
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                variant="outlined"
                fullWidth
                multiline
                rows={4}
              />
            )}
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ padding: "16px" }}>
        <Button onClick={handleClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleSubmit(onSubmit)} variant="contained" sx={{ backgroundColor: "#3b82f6" }}>
          {book ? "Update" : "Add"} Book
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddEditBookModal;
