import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  IconButton,
} from "@mui/material";
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

import api from "../services/api";
import { setToken } from "../utils/auth";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const onSubmit = async (data) => {
    try {
      const payload = {
        password: data.password,
      };

      if (data.identifier?.includes("@")) {
        payload.email = data.identifier;
      } else {
        payload.username = data.identifier;
      }

      const response = await api.post("/auth/login", payload);

      // Save JWT Token
      setToken(response.data.token);

      // Save User Information
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: response.data.id,
          username: response.data.username,
          email: response.data.email,
          role: response.data.role,
        })
      );

      navigate(from, { replace: true });

    } catch (error) {
      alert(
        error.response?.data?.error || "Login failed"
      );
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#DCE1EC", // Exact soft steel-blue canvas backdrop
        padding: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: 1024,
          width: "100%",
          minHeight: 600,
          backgroundColor: "#F2EDE4", // Replicated mockup cream color base
          borderRadius: "24px",
          padding: { xs: 4, md: "40px 60px 60px 60px" },
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* TOP NAVBAR AREA */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: { xs: 4, md: 5 },
            width: "100%",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#000000", letterSpacing: "-0.5px" }}
          >
            Libra<Box component="span" sx={{ fontWeight: 400, color: "#555555" }}>Byte</Box>
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" sx={{ color: "#555555", display: { xs: "none", sm: "block" }, fontSize: "0.85rem" }}>
              Don't have an account?
            </Typography>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              disableElevation
              sx={{
                backgroundColor: "#2E3A2F", // Target aesthetic dark green
                color: "#FFF",
                textTransform: "none",
                borderRadius: "8px",
                px: 3,
                py: 0.8,
                fontSize: "0.85rem",
                fontWeight: 500,
                "&:hover": { backgroundColor: "#202921" },
              }}
            >
              Sign Up
            </Button>
          </Box>
        </Box>

        {/* MAIN CONTAINER SPLIT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
            gap: 6,
            alignItems: "center",
            flex: 1,
          }}
        >
          {/* LEFT COLUMN: FORM */}
          <Box sx={{ maxWidth: 380, width: "100%", mx: { xs: "auto", md: 0 } }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 500,
                color: "#000000",
                mb: 4,
                textAlign: "left",
                fontSize: "2.2rem"
              }}
            >
              Log in
            </Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Typography variant="caption" sx={{ fontWeight: 600, color: "#000000", mb: 1, display: "block", fontSize: "0.75rem" }}>
                Username or Email
              </Typography>
              <TextField
                placeholder="Enter your username or email address"
                fullWidth
                variant="outlined"
                {...register("identifier", {
                  required: "Username or email is required",
                })}
                error={Boolean(errors.identifier)}
                helperText={errors.identifier?.message}
                InputProps={{
                  sx: {
                    backgroundColor: "#FFF",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    padding: "4px 6px",
                    "& fieldset": { border: "none" },
                  },
                }}
                sx={{ mb: 2 }}
              />

              <Typography variant="caption" sx={{ fontWeight: 600, color: "#000000", mb: 1, display: "block", fontSize: "0.75rem" }}>
                Password
              </Typography>
              <TextField
                placeholder="Enter your password"
                type="password"
                fullWidth
                variant="outlined"
                {...register("password", {
                  required: "Password is required",
                })}
                error={Boolean(errors.password)}
                helperText={errors.password?.message}
                InputProps={{
                  sx: {
                    backgroundColor: "#FFF",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    padding: "4px 6px",
                    "& fieldset": { border: "none" },
                  },
                }}
                sx={{ mb: 1 }}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disableElevation
                sx={{
                  mt: 2,
                  backgroundColor: "#2E3A2F", // Target aesthetic dark green
                  color: "#FFF",
                  py: 1.6,
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  "&:hover": { backgroundColor: "#202921" },
                }}
              >
                Log In
              </Button>
            </Box>

            <Box sx={{ mt: 2, textAlign: "center" }}>
              <Link to="/forgot-password" style={{ textDecoration: "none", color: "#555555", fontSize: "0.75rem" }}>
                Forgot Password?
              </Link>
            </Box>

            {/* SOCIAL SIGN IN ROW */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 5 }}>
              <Typography variant="caption" sx={{ color: "#000000", fontWeight: 500, fontSize: "0.8rem" }}>
                Log in with
              </Typography>
              <IconButton size="small" sx={{ color: "#000000", p: 0.5, "&:hover": { transform: "scale(1.1)" }, transition: "transform 0.2s" }}>
                <GoogleIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: "#000000", p: 0.5, "&:hover": { transform: "scale(1.1)" }, transition: "transform 0.2s" }}>
                <FacebookIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: "#000000", p: 0.5, "&:hover": { transform: "scale(1.1)" }, transition: "transform 0.2s" }}>
                <InstagramIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: "#000000", p: 0.5, "&:hover": { transform: "scale(1.1)" }, transition: "transform 0.2s" }}>
                <LinkedInIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>

          {/* RIGHT COLUMN: BOOK GRAPHIC */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              alignItems: "center",
              width: "100%"
            }}
          >
            <Box
              component="img"
              src="/assets/book-illustration.png"
              alt="Library Stack Graphic"
              sx={{
                width: "100%",
                maxWidth: 420,
                height: "auto",
                objectFit: "contain"
              }}
            />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default Login;
