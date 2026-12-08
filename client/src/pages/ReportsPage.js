import React, { useMemo, useState, useEffect } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  Alert,
} from "@mui/material";
import BookIcon from "@mui/icons-material/Book";
import AssignmentIcon from "@mui/icons-material/Assignment";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import WarningIcon from "@mui/icons-material/Warning";
import StatCard from "../components/StatCard";
import LoadingBackdrop from "../components/LoadingBackdrop";
import api from "../services/api";

function ReportsPage() {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const [booksRes, membersRes, loansRes] = await Promise.all([
          api.get("/books"),
          api.get("/members"),
          api.get("/loans"),
        ]);

        setBooks(booksRes.data || []);
        setMembers(membersRes.data || []);
        setLoans(loansRes.data || []);
        setError("");
      } catch (err) {
        setError("Unable to load report data. Please refresh or check your backend connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const today = useMemo(() => new Date(), []);
  const thirtyDaysAgo = useMemo(() => {
    const date = new Date(today);
    date.setDate(today.getDate() - 30);
    return date;
  }, [today]);

  const activeLoans = loans.filter((loan) => loan.status === "issued").length;
  const overdueLoans = loans.filter((loan) => {
    if (loan.status === "overdue") return true;
    if (loan.status !== "issued") return false;
    return new Date(loan.dueAt || loan.dueDate) < today;
  }).length;

  const dueSoon = loans.filter((loan) => {
    if (loan.status !== "issued") return false;
    const due = new Date(loan.dueAt || loan.dueDate);
    const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 7;
  }).length;

  const availableBooks = books.filter((book) => book.copiesAvailable > 0).length;
  const checkedOutBooks = books.reduce((sum, book) => {
    const copiesTotal = book.copiesTotal ?? 1;
    const copiesAvailable = book.copiesAvailable ?? 0;
    return sum + Math.max(copiesTotal - copiesAvailable, 0);
  }, 0);

  const inactiveMembers = members.filter((member) => member.isActive === false).length;
  const newMembersThisMonth = members.filter((member) => {
    const joinedAt = new Date(member.joinedAt || member.createdAt || 0);
    return joinedAt >= thirtyDaysAgo && joinedAt <= today;
  }).length;

  const memberLoanMap = useMemo(() => {
    const map = {};

    loans.forEach((loan) => {
      const member = loan.member;
      if (!member) return;

      const id = member._id || member.id || `${member.firstName || ""}-${member.lastName || ""}`;
      const name = member.name || [member.firstName, member.lastName].filter(Boolean).join(" ") || "Unknown";
      const issueDate = new Date(loan.issuedAt || loan.issueDate || loan.createdAt || 0);

      map[id] = map[id] || { id, name, loansLast30Days: 0, membershipType: member.membershipType || member.role || "Member" };

      if (issueDate >= thirtyDaysAgo && issueDate <= today) {
        map[id].loansLast30Days += 1;
      }
    });

    return Object.values(map);
  }, [loans, thirtyDaysAgo, today]);

  const topMembers = useMemo(
    () => [...memberLoanMap].sort((a, b) => b.loansLast30Days - a.loansLast30Days).slice(0, 4),
    [memberLoanMap]
  );

  const categoryTotals = useMemo(() => {
    return books.reduce((acc, book) => {
      const categories = Array.isArray(book.categories)
        ? book.categories
        : book.category
        ? [book.category]
        : ["Uncategorized"];

      categories.forEach((category) => {
        acc[category] = (acc[category] || 0) + 1;
      });

      return acc;
    }, {});
  }, [books]);

  const categoryRows = Object.entries(categoryTotals).map(([category, count]) => ({ category, count }));

  if (loading) {
    return <LoadingBackdrop open={loading} />;
  }

  return (
    <Box sx={{ padding: "30px" }}>
      <Box sx={{ marginBottom: "30px" }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
          Reports
        </Typography>
        <Typography variant="body2" sx={{ color: "#666", marginTop: "5px" }}>
          Circulation, member activity, and inventory status summaries for faster decision-making.
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2} sx={{ marginBottom: "30px" }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Active Loans" value={activeLoans} icon={<AssignmentIcon />} color="#f59e0b" bgColor="#fef3c7" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Overdue Loans" value={overdueLoans} icon={<WarningIcon />} color="#ef4444" bgColor="#fee2e2" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Books Available" value={availableBooks} icon={<BookIcon />} color="#3b82f6" bgColor="#dbeafe" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Books Checked Out" value={checkedOutBooks} icon={<Inventory2Icon />} color="#10b981" bgColor="#d1fae5" />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "15px", color: "#1e3a5f" }}>
              Circulation Summary
            </Typography>
            <Stack spacing={2}>
              <Box>
                <Typography variant="subtitle2" sx={{ color: "#666" }}>
                  Active loans currently in circulation
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1e3a5f" }}>
                  {activeLoans}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ color: "#666" }}>
                  Loans overdue now
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", color: "#ef4444" }}>
                  {overdueLoans}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ color: "#666" }}>
                  Loans due within 7 days
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", color: "#f59e0b" }}>
                  {dueSoon}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "15px", color: "#1e3a5f" }}>
              Inventory Status
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Book Count</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categoryRows.map((row) => (
                    <TableRow key={row.category}>
                      <TableCell>{row.category}</TableCell>
                      <TableCell>{row.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ marginTop: "30px" }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "15px", color: "#1e3a5f" }}>
              Top Member Activity
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Member</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Membership</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1e3a5f" }}>Loans Last 30 Days</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell>{member.name}</TableCell>
                      <TableCell>{member.membershipType}</TableCell>
                      <TableCell>
                        <Chip
                          label={member.loansLast30Days}
                          color={member.loansLast30Days >= 6 ? "success" : "primary"}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "15px", color: "#1e3a5f" }}>
              Member Activity Quick Facts
            </Typography>
            <Stack spacing={2}>
              <Box>
                <Typography variant="subtitle2" sx={{ color: "#666" }}>
                  New active members this month
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", color: "#10b981" }}>
                  {newMembersThisMonth}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ color: "#666" }}>
                  Inactive members
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", color: "#3b82f6" }}>
                  {inactiveMembers}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ReportsPage;
