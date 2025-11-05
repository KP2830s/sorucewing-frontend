"use client";

import * as React from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { blue } from "@mui/material/colors";

const theme = createTheme({
  palette: {
    primary: { main: blue[600] },
    secondary: { main: blue[300] },
    background: { default: "#f7fbff" },
  },
  typography: {
    fontFamily: `var(--font-geist-sans), Inter, Roboto, -apple-system, 'Segoe UI', sans-serif`,
  },
});

export default function MuiProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
