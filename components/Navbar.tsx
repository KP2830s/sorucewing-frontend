"use client";

import * as React from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Button,
  Box,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  alpha,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Link from "next/link";
import {
  Search as SearchIcon,
  Close as CloseIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  Article as NewsIcon,
  Info as AboutIcon,
  ContactMail as ContactIcon,
  Login as LoginIcon,
  Inventory as ProductIcon,
} from "@mui/icons-material";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Mock search results
const mockSearchResults = [
  { id: "1", title: "Steel Beams", category: "Products", url: "/products/steel-beams" },
  { id: "2", title: "Concrete Mix", category: "Products", url: "/products/concrete-mix" },
  { id: "3", title: "Sustainability Report 2025", category: "News", url: "/news/sustainability-2025" },
  { id: "4", title: "New Warehouse Opening", category: "News", url: "/news/warehouse-opening" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = React.useState<null | HTMLElement>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isSearchExpanded, setIsSearchExpanded] = React.useState(false);
  const [searchResults, setSearchResults] = React.useState<typeof mockSearchResults>([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim()) {
      const filtered = mockSearchResults.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleResultClick = (url: string) => {
    setSearchQuery("");
    setSearchResults([]);
    setIsSearchExpanded(false);
    window.location.href = url;
  };

  // Close search on blur with slight delay
  const handleSearchBlur = () => {
    setTimeout(() => setIsSearchExpanded(false), 150);
  };

  return (
    <AppBar
      component="nav"
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#fff",
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ py: 1.2 }}>
          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            sx={{ display: { xs: "flex", md: "none" }, mr: 1.5, color: "primary.main" }}
            onClick={(e) => setMobileMenu(e.currentTarget)}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              minWidth: { xs: "100px", md: "180px" },
            }}
          >
            <Image
              src="/image/sourceswing.png"
              alt="brand"
              width={140}
              height={45}
              style={{ objectFit: "contain" }}
              priority
            />
          </Box>

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop Search - Icon expands to bar on hover/focus */}
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              position: "relative",
              ml: 2,
            }}
            onMouseEnter={() => !isSearchExpanded && setIsSearchExpanded(true)}
          >
            <Box
              component="form"
              onSubmit={handleSearchSubmit}
              sx={{ display: "flex", alignItems: "center" }}
            >
              <AnimatePresence mode="wait">
                {!isSearchExpanded ? (
                  <motion.div
                    key="icon"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 40, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: "hidden" }}
                  >
                    <IconButton
                      type="button"
                      onClick={() => setIsSearchExpanded(true)}
                      sx={{ color: "primary.main" }}
                    >
                      <SearchIcon />
                    </IconButton>
                  </motion.div>
                ) : (
                  <motion.div
                    key="input"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 300, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <InputBase
                      placeholder="Search products, news..."
                      value={searchQuery}
                      onChange={handleSearchChange}
                      onFocus={() => setIsSearchExpanded(true)}
                      onBlur={handleSearchBlur}
                      autoFocus
                      sx={{
                        flex: 1,
                        fontSize: "0.9rem",
                        ml: 1,
                        "&::placeholder": { color: "text.secondary", opacity: 0.7 },
                      }}
                    />
                    {searchQuery && (
                      <IconButton size="small" onClick={() => setSearchQuery("")} sx={{ p: 0.5 }}>
                        <CloseIcon sx={{ fontSize: "1rem", color: "text.secondary" }} />
                      </IconButton>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </Box>

            {/* Search Dropdown */}
            <AnimatePresence>
              {isSearchExpanded && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    zIndex: 1300,
                    backgroundColor: "#fff",
                    borderRadius: "12px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    overflow: "hidden",
                    marginTop: "8px",
                  }}
                >
                  {searchResults.map((result) => (
                    <MenuItem
                      key={result.id}
                      onClick={() => handleResultClick(result.url)}
                      sx={{
                        borderBottom: "1px solid #f0f0f0",
                        "&:last-child": { borderBottom: "none" },
                        py: 1.2,
                      }}
                    >
                      <Box>
                        <Box component="span" sx={{ fontWeight: 600, color: "primary.main", fontSize: "0.95rem" }}>
                          {result.title}
                        </Box>
                        <Box component="span" sx={{ display: "block", fontSize: "0.75rem", color: "text.secondary" }}>
                          {result.category}
                        </Box>
                      </Box>
                    </MenuItem>
                  ))}
                  <MenuItem
                    onClick={() => {
                      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
                    }}
                    sx={{ py: 1.2, bgcolor: "primary.light", color: "primary.contrastText" }}
                  >
                    View all results for "{searchQuery}"
                  </MenuItem>
                </motion.div>
              )}
            </AnimatePresence>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1, ml: 2, alignItems: "center" }}>
            {[
              { href: "/", label: "Home", icon: <HomeIcon /> },
              { href: "/products", label: "Products", icon: <ProductIcon /> },
              { href: "/news", label: "News", icon: <NewsIcon /> },
              { href: "/about", label: "About", icon: <AboutIcon /> },
              { href: "/contact", label: "Contact", icon: <ContactIcon /> },
            ].map((item) => (
              <Button
                key={item.href}
                component={Link as any}
                href={item.href}
                startIcon={item.icon}
                sx={{
                  color: "primary.main",
                  textTransform: "none",
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  borderRadius: "12px",
                  px: 1.5,
                  py: 0.7,
                  "&:hover": {
                    backgroundColor: alpha(theme.palette.primary.main, 0.06),
                    color: "primary.dark",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              variant="contained"
              color="primary"
              component={Link as any}
              href="/login"
              startIcon={<LoginIcon />}
              sx={{
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 600,
                px: 2,
                py: 0.8,
                boxShadow: "0 2px 8px rgba(25,118,210,0.2)",
                "&:hover": {
                  boxShadow: "0 4px 12px rgba(25,118,210,0.3)",
                },
              }}
            >
              Login
            </Button>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Menu */}
      <Menu
        anchorEl={mobileMenu}
        open={Boolean(mobileMenu)}
        onClose={() => setMobileMenu(null)}
        sx={{ display: { xs: "block", md: "none" } }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              borderRadius: "16px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
              width: "85vw",
            },
          },
        }}
      >
        {[  
          { href: "/", label: "Home", icon: <HomeIcon /> },
          { href: "/products", label: "Products", icon: <ProductIcon /> },
          { href: "/news", label: "News", icon: <NewsIcon /> },
          { href: "/about", label: "About", icon: <AboutIcon /> },
          { href: "/contact", label: "Contact", icon: <ContactIcon /> },
          { href: "/login", label: "Login", icon: <LoginIcon /> },
        ].map((item) => (
          <MenuItem
            key={item.href}
            component={Link as any}
            href={item.href}
            onClick={() => setMobileMenu(null)}
            sx={{ borderRadius: "10px", my: 0.5, mx: 1, color: "primary.main" }}
          >
            {item.icon}
            <Box component="span" sx={{ ml: 1.5, fontWeight: 500 }}>{item.label}</Box>
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  );
}