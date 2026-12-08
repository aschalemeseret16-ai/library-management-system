import React, { useState, useEffect } from "react";
import { Box, Grid, Paper, Typography, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, MenuItem } from "@mui/material";
import LoadingBackdrop from "../common/LoadingBackdrop.jsx";
import adminService from "../../services/adminService";
import DownloadIcon from "@mui/icons-material/Download";

function Reports() {
  const [reportType, setReportType] = useState("loans");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    status: "",
  });

  useEffect(() => {
    fetchReport();
  }, [reportType]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      let result;

      if (reportType === "loans") {
        result = await adminService.getLoansReport(filters);
      } else if (reportType === "fines") {
        result = await adminService.getFinesReport(filters);
      } else if (reportType === "members") {
        result = await adminService.getMembersReport(filters);
      }

      setData(result);
    } catch (err) {
      console.error("Error fetching report:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const csv = convertToCSV(data);
    downloadCSV(csv, `${reportType}-report.csv`);
  };

  const convertToCSV = (arr) => {
    if (!arr.length) return "";
    const headers = Object.keys(arr[0]);
    const csv = [headers.join(","), ...arr.map((row) => headers.map((field) => JSON.stringify(row[field])).join(","))];
    return csv.join("\n");
  };

  const downloadCSV = (csv, filename) => {
    const link = document.createElement("a");
    const blob = new Blob([csv], { type: "text/csv" });
    link.href = window.URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  if (loading) return <LoadingBackdrop open={loading} />;

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: "30px", color: "#1e3a5f" }}>
        Reports & Analytics
      </Typography>

      {/* Filters */}
      <Paper sx={{ padding: "20px", marginBottom: "30px" }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              label="Report Type"
              fullWidth
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <MenuItem value="loans">Loans Report</MenuItem>
              <MenuItem value="fines">Fines Report</MenuItem>
              <MenuItem value="members">Members Report</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="Start Date"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="End Date"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Button variant="contained" fullWidth onClick={fetchReport} sx={{ height: "56px", backgroundColor: "#2563eb" }}>
              Apply Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Data Table */}
      <Paper>
        <Box sx={{ display: "flex", justifyContent: "space-between", padding: "20px", borderBottom: "1px solid #eee" }}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            Results: {data.length} records
          </Typography>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExport}
            disabled={data.length === 0}
          >
            Export CSV
          </Button>
        </Box>

        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                {data.length > 0 &&
                  Object.keys(data[0])
                    .slice(0, 5)
                    .map((key) => (
                      <TableCell key={key} sx={{ fontWeight: "bold" }}>
                        {key}
                      </TableCell>
                    ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row, idx) => (
                <TableRow key={idx} hover>
                  {Object.keys(row)
                    .slice(0, 5)
                    .map((key) => (
                      <TableCell key={key}>{JSON.stringify(row[key])}</TableCell>
                    ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}

export default Reports;
