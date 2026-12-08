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
import AddEditBookModal from "../components/AddEditBookModal";
import DeleteConfirmDialog from "../components/DeleteConfirmDialog";
import LoadingBackdrop from "../components/LoadingBackdrop";
import api from "../services/api";

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openModal, setOpenModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", type: "success" });

  // Fetch books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/books');
      setBooks(response.data);
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to fetch books', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(books.map((book) => book.categories || []).flat())];
    return ["All", ...uniqueCategories];
  }, [books]);

  // Filter and search logic
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const normalizedSearch = searchTerm.toLowerCase();
      const matchesSearch =
        book.title.toLowerCase().includes(normalizedSearch) ||
        (book.authors || []).some(a => a.toLowerCase().includes(normalizedSearch)) ||
        (book.isbn || "").toLowerCase().includes(normalizedSearch) ||
        (book.categories || []).some(c => c.toLowerCase().includes(normalizedSearch));

      const matchesCategory = categoryFilter === "All" || (book.categories || []).includes(categoryFilter);
      const matchesAvailability =
        availabilityFilter === "All" ||
        (availabilityFilter === "Available" && book.copiesAvailable > 0) ||
        (availabilityFilter === "Checked Out" && book.copiesAvailable === 0);

      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [books, searchTerm, categoryFilter, availabilityFilter]);

  const paginatedBooks = filteredBooks.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Handle Add Book
  const handleAddBook = async (data) => {
    try {
      setLoading(true);
      await api.post('/books', data);
      setOpenModal(false);
      setSnackbar({ open: true, message: "Book added successfully!", type: "success" });
      await fetchBooks();
    } catch (error) {
      setSnackbar({ open: true, message: error.response?.data?.error || 'Failed to add book', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Handle Edit Book
  const handleEditBook = (book) => {
    setSelectedBook(book);
    setOpenModal(true);
  };

  const handleUpdateBook = async (data) => {
    try {
      setLoading(true);
      await api.put(`/books/${selectedBook._id}`, data);
      setOpenModal(false);
      setSelectedBook(null);
      setSnackbar({ open: true, message: "Book updated successfully!", type: "success" });
      await fetchBooks();
    } catch (error) {
      setSnackbar({ open: true, message: error.response?.data?.error || 'Failed to update book', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Handle Delete Book
  const handleDeleteBook = (book) => {
    setBookToDelete(book);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      await api.delete(`/books/${bookToDelete._id}`);
      setOpenDeleteDialog(false);
      setBookToDelete(null);
      setSnackbar({ open: true, message: "Book deleted successfully!", type: "success" });
      await fetchBooks();
    } catch (error) {
      setSnackbar({ open: true, message: error.response?.data?.error || 'Failed to delete book', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Handle Modal Close
  const handleModalClose = () => {
    setOpenModal(false);
    setSelectedBook(null);
  };

  return (
    <Box sx={{ padding: "30px" }}>
      <LoadingBackdrop open={loading} />
      
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
          Books Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedBook(null);
            setOpenModal(true);
          }}
          sx={{ backgroundColor: "#3b82f6", textTransform: "none" }}
        >
          Add New Book
        </Button>
      </Box>

      {/* Search and Filter */}
      <Paper
        sx={{
          padding: "20px",
          marginBottom: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "15px" }}>
          <TextField
            label="Search by Title, Author, ISBN, or Category"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#999" }} />
                </InputAdornment>
              ),
            }}
          />

          <FormControl size="small">
            <InputLabel>Category</InputLabel>
            <Select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(0);
              }}
              label="Category"
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <InputLabel>Availability</InputLabel>
            <Select
              value={availabilityFilter}
              onChange={(e) => {
                setAvailabilityFilter(e.target.value);
                setPage(0);
              }}
              label="Availability"
            >
              <MenuItem value="All">All Books</MenuItem>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Checked Out">Checked Out</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Results Count */}
      <Typography variant="body2" sx={{ marginBottom: "15px", color: "#666" }}>
        Showing {filteredBooks.length} of {books.length} books
      </Typography>

      {/* Books Table */}
      <TableContainer component={Paper} sx={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f3f4f6" }}>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Title</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Author</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>ISBN</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Category</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Qty</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Status</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f", textAlign: "center" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedBooks.length > 0 ? (
              paginatedBooks.map((book) => (
                <TableRow key={book._id} sx={{ "&:hover": { backgroundColor: "#f9fafb" } }}>
                  <TableCell sx={{ fontWeight: "500" }}>{book.title}</TableCell>
                  <TableCell>{(book.authors || []).join(", ")}</TableCell>
                  <TableCell>{book.isbn}</TableCell>
                  <TableCell>{(book.categories || []).join(", ")}</TableCell>
                  <TableCell>{book.copiesTotal}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: "inline-block",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        backgroundColor: book.copiesAvailable > 0 ? "#d1fae5" : "#fee2e2",
                        color: book.copiesAvailable > 0 ? "#10b981" : "#ef4444",
                        fontWeight: "600",
                        fontSize: "12px",
                      }}
                    >
                      {book.copiesAvailable > 0 ? "Available" : "Checked Out"}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    <IconButton
                      size="small"
                      onClick={() => handleEditBook(book)}
                      sx={{ color: "#3b82f6", marginRight: "8px" }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteBook(book)}
                      sx={{ color: "#ef4444" }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: "center", padding: "40px", color: "#999" }}>
                  No books found. Try adjusting your search or filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredBooks.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Modals and Dialogs */}
      <AddEditBookModal
        open={openModal}
        onClose={handleModalClose}
        onSubmit={selectedBook ? handleUpdateBook : handleAddBook}
        book={selectedBook}
      />

      <DeleteConfirmDialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={confirmDelete}
        itemName={bookToDelete?.title}
      />

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.type} sx={{ borderRadius: "8px" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default BooksPage;