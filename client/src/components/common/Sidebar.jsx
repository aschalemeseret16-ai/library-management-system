import React from "react";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Button,
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BookIcon from "@mui/icons-material/Book";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import { clearToken } from "../../utils/auth";
import { getRole } from "../../utils/user";
import { ROLES } from "../../utils/constants";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = getRole();

  let menuItems = [];

  // ADMIN
  if (role === ROLES.ADMIN) {
    menuItems = [
      { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
      { label: "Books", icon: <BookIcon />, path: "/books" },
      { label: "Members", icon: <PeopleIcon />, path: "/members" },
      { label: "Loans", icon: <AssignmentIcon />, path: "/loans" },
      { label: "Reports", icon: <AnalyticsIcon />, path: "/reports" },
    ];
  }

  // STAFF
  else if (role === ROLES.STAFF) {
    menuItems = [
      { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
      { label: "Books", icon: <BookIcon />, path: "/books" },
      { label: "Members", icon: <PeopleIcon />, path: "/members" },
      { label: "Loans", icon: <AssignmentIcon />, path: "/loans" },
    ];
  }

  // MEMBER
  else {
    menuItems = [
      { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
      { label: "My Books", icon: <BookIcon />, path: "/my-loans" },
      { label: "Catalog", icon: <BookIcon />, path: "/catalog" },
    ];
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    clearToken();
    navigate("/login", { replace: true });
  };

  return (
    <Box
      sx={{
        width: 280,
        backgroundColor: "#1e3a5f",
        color: "white",
        height: "100vh",
        overflowY: "auto",
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}

      <Box
        sx={{
          padding: "20px",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          📚 Library System
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 1,
            opacity: 0.8,
            textTransform: "capitalize",
          }}
        >
          {role}
        </Typography>
      </Box>

      {/* Menu */}

      <List sx={{ padding: 0, flex: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
              sx={{
                backgroundColor:
                  location.pathname === item.path
                    ? "rgba(255,255,255,0.2)"
                    : "transparent",

                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.15)",
                },

                margin: "8px 12px",
                borderRadius: "8px",
              }}
            >
              <ListItemIcon
                sx={{
                  color: "white",
                  minWidth: 40,
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Profile */}
      <Box
        sx={{
          padding: "12px",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <ListItemButton
          onClick={() => navigate("/profile")}
          sx={{
            borderRadius: "8px",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.1)",
            },
          }}
        >
          <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
            <AccountCircleIcon />
          </ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItemButton>
      </Box>

      {/* Logout */}

      <Box
        sx={{
          padding: "12px",
        }}
      >
        <Button
          onClick={handleLogout}
          variant="outlined"
          fullWidth
          startIcon={<LogoutIcon />}
          sx={{
            color: "white",
            borderColor: "rgba(255,255,255,0.5)",

            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.1)",
              borderColor: "white",
            },
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
}

export default Sidebar;
