"use client";

import * as React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
  Stack,
  IconButton,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";

// Dummy banner illustration (replace with your own)
const BannerIllustration = () => (
  <Box
    sx={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      p: 4,
    }}
  >
    <Box
      component="img"
      src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600"
      alt="Welcome"
      sx={{
        borderRadius: 4,
        boxShadow: 3,
        maxWidth: "90%",
        maxHeight: "80%",
        objectFit: "cover",
      }}
    />
  </Box>
);

// Login Form Component
const LoginForm = ({ onSwitch }: { onSwitch: () => void }) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login:", { email, password });
    // Add your login logic here
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      style={{ width: "100%" }}
    >
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Welcome Back
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Sign in to your account
      </Typography>

      <Stack spacing={2}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ py: 1.5, mt: 1 }}
        >
          Sign In
        </Button>
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Button
        onClick={onSwitch}
        startIcon={<ArrowBackIcon />}
        sx={{ textTransform: "none", color: "text.secondary" }}
      >
        Create new account
      </Button>
    </motion.form>
  );
};

// Register Form Component
const RegisterForm = ({ onSwitch }: { onSwitch: () => void }) => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Register:", { name, email, password });
    // Add your registration logic here
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      style={{ width: "100%" }}
    >
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Create Account
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Join us today
      </Typography>

      <Stack spacing={2}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ py: 1.5, mt: 1 }}
        >
          Create Account
        </Button>
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Button
        onClick={onSwitch}
        startIcon={<ArrowBackIcon />}
        sx={{ textTransform: "none", color: "text.secondary" }}
      >
        Back to Sign In
      </Button>
    </motion.form>
  );
};

export default function LoginPage() {
  const [isLogin, setIsLogin] = React.useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const toggleMode = () => setIsLogin(!isLogin);

  // On mobile, show full-screen form
  if (isMobile) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          p: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 4,
            width: "100%",
            maxWidth: 450,
            borderRadius: 3,
            bgcolor: "background.paper",
          }}
        >
          <AnimatePresence mode="wait">
            {isLogin ? (
              <LoginForm key="login" onSwitch={toggleMode} />
            ) : (
              <RegisterForm key="register" onSwitch={toggleMode} />
            )}
          </AnimatePresence>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "background.default",
      }}
    >
      {/* Banner Side */}
      <Box
        sx={{
          flex: 1,
          bgcolor: "primary.main",
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: "rgba(0,0,0,0.2)",
          }}
        />
        <BannerIllustration />
        <Typography
          variant="h4"
          sx={{
            position: "absolute",
            bottom: 30,
            left: 30,
            color: "common.white",
            fontWeight: 700,
            textShadow: "0 2px 4px rgba(0,0,0,0.5)",
          }}
        >
          Welcome to Our Platform
        </Typography>
      </Box>

      {/* Form Side */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 5,
            width: "100%",
            maxWidth: 450,
            borderRadius: 3,
            bgcolor: "background.paper",
          }}
        >
          <AnimatePresence mode="wait">
            {isLogin ? (
              <LoginForm key="login" onSwitch={toggleMode} />
            ) : (
              <RegisterForm key="register" onSwitch={toggleMode} />
            )}
          </AnimatePresence>
        </Paper>
      </Box>
    </Box>
  );
}