import React from "react";
import { Card, CardContent, Box, Typography } from "@mui/material";

function StatCard({ title, value, icon, color, bgColor }) {
  return (
    <Card
      sx={{
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        },
        backgroundColor: "#fff",
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography variant="body2" sx={{ color: "#666", marginBottom: "8px", fontSize: "13px" }}>
              {title}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold", color: color, fontSize: "28px" }}>
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: bgColor,
              padding: "12px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: color,
              fontSize: "24px",
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default StatCard;
