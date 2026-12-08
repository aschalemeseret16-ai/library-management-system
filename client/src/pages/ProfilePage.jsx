import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Alert,
  CircularProgress,
} from "@mui/material";
import LoadingBackdrop from "../components/common/LoadingBackdrop.jsx";
import memberService from "../services/memberService";
import SaveIcon from "@mui/icons-material/Save";

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await memberService.getProfile();
      setProfile(data);
      setEditData(data.member || {});
    } catch (err) {
      console.error("Error fetching profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await memberService.updateProfile(editData);
      setSuccessMessage("Profile updated successfully!");
      setTimeout(() => setSuccessMessage(""), 5000);
      fetchProfile();
      setEditing(false);
    } catch (err) {
      console.error("Error saving profile:", err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px", maxWidth: "800px" }}>
      <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        My Profile
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ marginBottom: "20px" }}>
          {successMessage}
        </Alert>
      )}

      {/* User Information (Read-only) */}
      <Paper sx={{ padding: "25px", marginBottom: "30px" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "20px" }}>
          Account Information
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Username"
              fullWidth
              value={profile?.user?.username || ""}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Email"
              fullWidth
              value={profile?.user?.email || ""}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Role"
              fullWidth
              value={profile?.user?.role || ""}
              disabled
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Member Information (Editable) */}
      <Paper sx={{ padding: "25px", marginBottom: "30px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Member Details
          </Typography>
          {!editing ? (
            <Button
              variant="outlined"
              onClick={() => setEditing(true)}
              sx={{ color: "#2563eb", borderColor: "#2563eb" }}
            >
              Edit
            </Button>
          ) : (
            <Box>
              <Button
                variant="outlined"
                onClick={() => {
                  setEditing(false);
                  setEditData(profile.member || {});
                }}
                sx={{ marginRight: "10px" }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
                onClick={handleSave}
                disabled={saving}
                sx={{ backgroundColor: "#16a34a" }}
              >
                Save
              </Button>
            </Box>
          )}
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Name"
              fullWidth
              value={editData.name || ""}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              disabled={!editing}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Phone"
              fullWidth
              value={editData.phone || ""}
              onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
              disabled={!editing}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Address"
              fullWidth
              multiline
              rows={3}
              value={editData.address || ""}
              onChange={(e) => setEditData({ ...editData, address: e.target.value })}
              disabled={!editing}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Membership Type"
              fullWidth
              value={editData.membershipType || ""}
              disabled
              helperText="Contact admin to change"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Outstanding Fines"
              fullWidth
              value={`$${editData.outstandingFines?.toFixed(2) || 0}`}
              disabled
            />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default ProfilePage;
