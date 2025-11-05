"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Link from "next/link";
import Image from "next/image";

export default function LoginForm() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isRegistering, setIsRegistering] = React.useState(false);
  const [name, setName] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
      alert(`Register: ${name} (${email})`);
    } else {
      alert(`Login: ${email}`);
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 4, maxWidth: 960, mx: 'auto' }}>
      {/* <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }}>
        <Box sx={{ position: 'relative', width: '100%', height: 400 }}>
          <img
            src={'../image/Login.gif'}
            alt="Login animation"
            // fill

            style={{ objectFit: 'contain', }}
            // priority
          />
        </Box>
      </Box> */}
      
      <Paper elevation={2} sx={{ flex: 1, p: 4, borderRadius: 2 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
            {isRegistering ? 'Create Account' : 'Sign in'}
          </Typography>
          
          {isRegistering && (
            <TextField
              label="Full Name"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{ mb: 2 }}
            />
          )}
          
          <TextField
            label="Email"
            type="email"
            required
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />
          
          <TextField
            label="Password"
            type="password"
            required
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 3 }}
          />
          
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            sx={{ mb: 2 }}
          >
            {isRegistering ? 'Create Account' : 'Sign in'}
          </Button>
          
          <Divider sx={{ my: 2 }}>or</Divider>
          
          <Box sx={{ textAlign: 'center' }}>
            <Button
              onClick={() => setIsRegistering(!isRegistering)}
              color="inherit"
            >
              {isRegistering
                ? 'Already have an account? Sign in'
                : "Don't have an account? Register"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
