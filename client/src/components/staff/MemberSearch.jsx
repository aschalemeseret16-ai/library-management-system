import React, { useState } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import staffService from "../../services/staffService";

function MemberSearch({ onSelectMember }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (value) => {
    setSearchTerm(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      const data = await staffService.searchMembers(value);
      setResults(data);
    } catch (err) {
      console.error("Error searching members:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectMember = (member) => {
    onSelectMember(member);
    setSearchTerm("");
    setResults([]);
  };

  return (
    <Box sx={{ position: "relative" }}>
      <TextField
        fullWidth
        label="Search Members"
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: loading ? <CircularProgress size={20} /> : null,
        }}
        placeholder="Search by name, email, or ID"
      />

      {results.length > 0 && (
        <Paper
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 10,
            marginTop: "5px",
            maxHeight: "300px",
            overflow: "auto",
          }}
        >
          <List sx={{ padding: 0 }}>
            {results.map((member) => (
              <ListItemButton
                key={member._id}
                onClick={() => handleSelectMember(member)}
              >
                <ListItemText
                  primary={member.name || member.email}
                  secondary={`ID: ${member._id} | Type: ${member.membershipType}`}
                />
              </ListItemButton>
            ))}
          </List>
        </Paper>
      )}

      {searchTerm && results.length === 0 && !loading && (
        <Paper
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 10,
            marginTop: "5px",
            padding: "20px",
            textAlign: "center",
            color: "#999",
          }}
        >
          <Typography variant="body2">No members found</Typography>
        </Paper>
      )}
    </Box>
  );
}

export default MemberSearch;
