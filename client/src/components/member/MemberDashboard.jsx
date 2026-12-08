import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Paper, Card, CardContent, Button } from "@mui/material";
import StatCard from "../common/StatCard.jsx";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import memberService from "../../services/memberService";

import AssignmentIcon from "@mui/icons-material/Assignment";
import WarningIcon from "@mui/icons-material/Warning";

function MemberDashboard() {
  const [data, setData] = useState({
    loans: [],
    fines: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMemberData();
  }, []);

  const fetchMemberData = async () => {
    try {
      setLoading(true);
      const [loans, fines] = await Promise.all([memberService.getMyLoans(), memberService.getMyFines()]);

      setData({
        loans: loans || [],
        fines: fines || [],
      });
      setError(null);
    } catch (err) {
      setError("Failed to load your data");
      console.error("Error fetching member data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingBackdrop open={loading} />;

  const activeLoanCount = data.loans.filter((l) => l.status === "issued").length;
  const totalFines = data.fines.reduce((sum, f) => sum + (f.amount || 0), 0);

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        My Dashboard
      </Typography>

      {error && (
        <Paper sx={{ padding: "20px", backgroundColor: "#fee", marginBottom: "20px", color: "#c00" }}>
          {error}
        </Paper>
      )}

      {/* Statistics Grid */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Loans"
            value={activeLoanCount}
            icon={<AssignmentIcon />}
            color="#2563eb"
            bgColor="#dbeafe"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Outstanding Fines"
            value={`$${totalFines.toFixed(2)}`}
            icon={<WarningIcon />}
            color="#dc2626"
            bgColor="#fee2e2"
          />
        </Grid>
      </Grid>

      {/* My Loans Section */}
      <Box sx={{ marginTop: "40px" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "20px" }}>
          My Active Loans
        </Typography>
        {data.loans.length > 0 ? (
          <Grid container spacing={2}>
            {data.loans.slice(0, 3).map((loan) => (
              <Grid item xs={12} key={loan._id}>
                <Card>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                          {loan.book?.title || "Unknown Book"}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          Due: {new Date(loan.dueDate).toLocaleDateString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6} sx={{ textAlign: "right" }}>
                        <Button variant="outlined" size="small">
                          Renew
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Paper sx={{ padding: "20px", textAlign: "center", color: "#666" }}>
            You have no active loans
          </Paper>
        )}
      </Box>

      {/* Outstanding Fines Section */}
      {data.fines.length > 0 && (
        <Box sx={{ marginTop: "30px" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "20px" }}>
            Outstanding Fines
          </Typography>
          <Grid container spacing={2}>
            {data.fines.map((fine) => (
              <Grid item xs={12} key={fine._id}>
                <Card>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                          Amount: ${fine.amount?.toFixed(2) || 0}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          Reason: {fine.reason || "Late return"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6} sx={{ textAlign: "right" }}>
                        <Button variant="contained" color="error" size="small">
                          Pay Now
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default MemberDashboard;
