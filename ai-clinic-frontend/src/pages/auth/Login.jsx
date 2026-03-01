// src/pages/auth/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../services/authService";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const inputStyles = {
  input: { color: "#fff" },
  label: { color: "#94a3b8" },
  "& .MuiOutlinedInput-root": {
    "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
    "&:hover fieldset": { borderColor: "#3b82f6" },
    "&.Mui-focused fieldset": { borderColor: "#2563eb" },
  },
};

function Login() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.email) tempErrors.email = "Email is required";
    if (!formData.password) tempErrors.password = "Password is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setGeneralError("");

  if (validate()) {
    try {
      const data = await login(formData); // async login

      console.log("Login response:", data); // debug

      if (data.message === "login successfully") {
        const userRole = data.data.role;

        // Store token and role
        localStorage.setItem("userToken", data.data.token);
        localStorage.setItem("role", userRole);

        // Role-based redirect
        if (userRole === "admin") navigate("/admin/dashboard");
        else if (userRole === "doctor") navigate("/doctor/dashboard");
        else if (userRole === "receptionist") navigate("/reception/dashboard");
        else navigate("/patient/dashboard");
      } else {
        setGeneralError(data.message);
      }
    } catch (err) {
      console.error("Login error:", err);
      setGeneralError(err.message || "Login failed");
    }
  }
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "radial-gradient(circle at top, #1e293b, #020617)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          maxHeight: "90vh",
          overflow: "auto",
          p: 4,
          width: 400,
          borderRadius: 4,
          backdropFilter: "blur(12px)",
          background: "rgba(15,23,42,0.7)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#fff",
        }}
      >
        <Typography variant="h5" fontWeight={700} mb={2} align="center">
          Login
        </Typography>

        {generalError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {generalError}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlinedIcon sx={{ color: "#94a3b8" }} />
                </InputAdornment>
              ),
            }}
            sx={inputStyles}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPass ? "text" : "password"}
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon sx={{ color: "#94a3b8" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPass(!showPass)}
                    sx={{ color: "#94a3b8" }}
                  >
                    {showPass ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={inputStyles}
          />

          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 3,
              py: 1.4,
              color: "white",
              fontWeight: 600,
              borderRadius: 2,
              background: "linear-gradient(90deg,#2563eb,#3b82f6)",
              boxShadow: "0 6px 20px rgba(37,99,235,0.5)",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 8px 25px rgba(37,99,235,0.7)",
              },
            }}
          >
            Login
          </Button>
        </form>

        <Typography variant="body2" mt={2} align="center" sx={{ color: "#94a3b8" }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "#3b82f6", textDecoration: "none" }}>
            Sign Up
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;