import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  TextField,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import memberService from "../../services/memberService";
import SearchIcon from "@mui/icons-material/Search";
import BookIcon from "@mui/icons-material/Book";

function BookCatalog() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetchCatalog();
  }, []);

  const fetchCatalog = async () => {
    try {
      setLoading(true);
      const data = await memberService.getCatalog();
      setBooks(data.books || []);
    } catch (err) {
      console.error("Error fetching catalog:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value) => {
    setSearchTerm(value);

    if (!value.trim()) {
      fetchCatalog();
      return;
    }

    try {
      setSearching(true);
      const data = await memberService.searchBooks(value);
      setBooks(data);
    } catch (err) {
      console.error("Error searching books:", err);
    } finally {
      setSearching(false);
    }
  };

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        Book Catalog
      </Typography>

      {/* Search */}
      <TextField
        fullWidth
        label="Search Books"
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {searching ? <CircularProgress size={20} /> : <SearchIcon />}
            </InputAdornment>
          ),
        }}
        sx={{ marginBottom: "30px" }}
        placeholder="Search by title, author, or ISBN"
      />

      {/* Books Grid */}
      {books.length === 0 ? (
        <Box sx={{ textAlign: "center", padding: "60px 20px", color: "#999" }}>
          <BookIcon sx={{ fontSize: 60, marginBottom: "20px", opacity: 0.5 }} />
          <Typography variant="body1">No books found</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {books.map((book) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={book._id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": {
                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                    transform: "translateY(-4px)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "8px" }}>
                    {book.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ marginBottom: "10px" }}>
                    {book.authors?.[0] || "Unknown Author"}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" display="block" sx={{ marginBottom: "10px" }}>
                    ISBN: {book.isbn || "N/A"}
                  </Typography>
                  <Box sx={{ backgroundColor: "#f5f5f5", padding: "8px", borderRadius: "4px" }}>
                    <Typography variant="body2">
                      <strong>Available:</strong> {book.copiesAvailable || book.availableCopies || 0} /{" "}
                      {book.copiesTotal || book.totalCopies || 0}
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    fullWidth
                    variant="contained"
                    size="small"
                    disabled={(book.copiesAvailable || book.availableCopies || 0) === 0}
                    sx={{ backgroundColor: "#2563eb" }}
                  >
                    Borrow
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default BookCatalog;
