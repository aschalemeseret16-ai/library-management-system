import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  LinearProgress,
} from "@mui/material";
import BookIcon from "@mui/icons-material/Book";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";
import WarningIcon from "@mui/icons-material/Warning";
import StatCard from "../components/StatCard";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    activeMembers: 0,
    activeLoans: 0,
    overdueBooks: 0,
  });

  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);

      const [booksRes, membersRes, loansRes] = await Promise.all([
        api.get("/books"),
        api.get("/members"),
        api.get("/loans"),
      ]);

      const books = booksRes.data || [];
      const members = membersRes.data || [];
      const loans = loansRes.data || [];

      const activeMembers = members.filter(
        (member) => member.isActive
      ).length;

      const overdueLoans = loans.filter(
        (loan) => loan.status === "overdue"
      ).length;

      setStats({
        totalBooks: books.length,
        activeMembers,
        activeLoans: loans.filter(
          (loan) => loan.status === "issued"
        ).length,
        overdueBooks: overdueLoans,
      });

      const categories = {};

      books.forEach((book) => {
        (book.categories || []).forEach((category) => {
          categories[category] = (categories[category] || 0) + 1;
        });
      });

      const colors = [
        "#8b5cf6",
        "#ec4899",
        "#06b6d4",
        "#14b8a6",
        "#f97316",
      ];

      const categoryArray = Object.entries(categories).map(
        ([name, count], index) => ({
          name,
          count,
          color: colors[index % colors.length],
        })
      );

      setCategoryData(categoryArray);
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCardsData = [
    {
      title: "Total Books",
      value: stats.totalBooks.toLocaleString(),
      icon: <BookIcon />,
      color: "#3b82f6",
      bgColor: "#dbeafe",
    },
    {
      title: "Active Members",
      value: stats.activeMembers.toLocaleString(),
      icon: <PeopleIcon />,
      color: "#10b981",
      bgColor: "#d1fae5",
    },
    {
      title: "Active Loans",
      value: stats.activeLoans.toLocaleString(),
      icon: <AssignmentIcon />,
      color: "#f59e0b",
      bgColor: "#fef3c7",
    },
    {
      title: "Overdue Books",
      value: stats.overdueBooks.toLocaleString(),
      icon: <WarningIcon />,
      color: "#ef4444",
      bgColor: "#fee2e2",
    },
  ];

  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Loading dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: "30px" }}>
      {/* Header */}
      <Box sx={{ marginBottom: "30px" }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "#1e3a5f" }}
        >
          Dashboard
        </Typography>

        <Typography
          variant="body2"
          sx={{ color: "#666", marginTop: "5px" }}
        >
          Welcome back! Here's your library management overview.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ marginBottom: "30px" }}>
        {statCardsData.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      {/* Main Content */}
      <Grid container spacing={2}>
        {/* Books by Category */}
        <Grid item xs={12} md={8}>
          <Paper
            sx={{
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                marginBottom: "15px",
                color: "#1e3a5f",
              }}
            >
              Books by Category
            </Typography>

            {categoryData.length > 0 ? (
              categoryData.map((category, index) => (
                <Box key={index} sx={{ marginBottom: "15px" }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "5px",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: "500", color: "#333" }}
                    >
                      {category.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: "600",
                        color: category.color,
                      }}
                    >
                      {category.count}
                    </Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={Math.min(
                      (category.count /
                        Math.max(
                          ...categoryData.map((c) => c.count)
                        )) *
                        100,
                      100
                    )}
                    sx={{
                      height: "8px",
                      borderRadius: "4px",
                      backgroundColor: "#e0e0e0",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: category.color,
                      },
                    }}
                  />
                </Box>
              ))
            ) : (
              <Typography variant="body2" sx={{ color: "#999" }}>
                No book categories found
              </Typography>
            )}
          </Paper>
        </Grid>

        {/* Summary Card */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  marginBottom: "15px",
                  color: "#1e3a5f",
                }}
              >
                Quick Summary
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="body2">
                    Total Collections:
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: "600" }}
                  >
                    {stats.totalBooks}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="body2">
                    Active Members:
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: "600" }}
                  >
                    {stats.activeMembers}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="body2">
                    Circulating Items:
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: "600" }}
                  >
                    {stats.activeLoans}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="body2">
                    Items Overdue:
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: "600",
                      color: "#ef4444",
                    }}
                  >
                    {stats.overdueBooks}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;