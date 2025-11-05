"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const API_BASE = "http://localhost:5001";

// --------------------
// 🔹 Types
// --------------------
type Category = {
  _id: string;
  name: string;
  image?: string; // ✅ Added image field
};

type Product = {
  _id: string;
  ProductName: string;
  brand: string;
  category: { _id: string; name: string };
  city: { _id: string; city: string };
};

// --------------------
// 🔹 Component
// --------------------
export default function CategoryBar() {
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [open, setOpen] = React.useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = React.useState<number | null>(null);
  const [activeProductIndex, setActiveProductIndex] = React.useState<number | null>(null);
  const [activeLocation, setActiveLocation] = React.useState<boolean>(false);

  // --------------------
  // 🔹 Load categories and products
  // --------------------
  React.useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          fetch(`${API_BASE}/api/category`),
          fetch(`${API_BASE}/api/product`),
        ]);

        const catData = await catRes.json();
        const prodData = await prodRes.json();

        setCategories(catData.allcategory || []);
        setProducts(prodData.data || []);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // --------------------
  // 🔹 Helpers
  // --------------------
  const openPanel = () => setOpen(true);
  const closePanel = () => setOpen(false);

  const handleMouseLeave = () => {
    closePanel();
    setActiveCategoryIndex(null);
    setActiveProductIndex(null);
    setActiveLocation(false);
  };

  const handleProductHover = (index: number) => {
    setActiveProductIndex(index);
    setActiveLocation(false);
  };

  const handleCategoryHover = (index: number) => {
    setActiveCategoryIndex(index);
    const selectedCategory = categories[index];
    if (!selectedCategory) return;

    const categoryProducts = products.filter(
      (p) => p.category?.name === selectedCategory.name
    );

    if (categoryProducts.length > 0) {
      setActiveProductIndex(0);
      setActiveLocation(true);
    } else {
      setActiveProductIndex(null);
      setActiveLocation(false);
    }
  };

  const activeCategory =
    activeCategoryIndex !== null ? categories[activeCategoryIndex] : null;

  const productsForCategory = activeCategory
    ? products.filter((p) => p.category?.name === activeCategory.name)
    : [];

  const activeProduct =
    activeProductIndex !== null && productsForCategory[activeProductIndex]
      ? productsForCategory[activeProductIndex]
      : null;

  // --------------------
  // 🔹 Render Category Item with Icon
  // --------------------
  const renderCategoryItem = (category: Category, idx: number) => {
    const isSelected = idx === activeCategoryIndex;
    return (
      <Link
        key={category._id}
        href={`/products?category=${encodeURIComponent(category.name)}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <ListItemButton
          selected={isSelected}
          onMouseEnter={() => handleCategoryHover(idx)}
          sx={{ 
            display: "flex", 
            justifyContent: "space-between",
            px: 2,
            py: 1.2,
            borderRadius: 1.5,
            transition: "background 0.2s ease",
            "&:hover": {
              backgroundColor: "rgba(227, 242, 253, 0.6)",
            }
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {category.image ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                style={{ flexShrink: 0, position: 'relative', width: 28, height: 28,  }}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  style={{ objectFit: 'contain', }}
                />
              </motion.div>
            ) : (
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '6px',
                  bgcolor: 'grey.200',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  ?
                </Typography>
              </Box>
            )}
            <ListItemText
              primaryTypographyProps={{
                fontWeight: isSelected ? 700 : 500,
                fontSize: '0.925rem',
              }}
              primary={category.name}
            />
          </Box>
          <ArrowForwardIosIcon
            sx={{ 
              fontSize: 14, 
              opacity: isSelected ? 1 : 0.2,
              color: 'primary.main'
            }}
          />
        </ListItemButton>
      </Link>
    );
  };

  // --------------------
  // 🔹 Render
  // --------------------
  return (
    <Box
      component="section"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 25,
        backgroundColor: "#fff",
      }}
    >
      {/* 🔥 Combined Top Bar */}
      <Container
        maxWidth="lg"
        sx={{
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {/* Left: All Categories */}
        {loading ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CircularProgress size={20} />
            <Typography variant="body2">Loading Categories...</Typography>
          </Box>
        ) : (
          <Box
            onMouseEnter={() => {
              openPanel();
              if (categories.length > 0) {
                const firstCategory = categories[0];
                const categoryProducts = products.filter(
                  (p) => p.category?.name === firstCategory.name
                );
                setActiveCategoryIndex(0);
                if (categoryProducts.length > 0) {
                  setActiveProductIndex(0);
                  setActiveLocation(true);
                } else {
                  setActiveProductIndex(null);
                  setActiveLocation(false);
                }
              }
            }}
            tabIndex={0}
            aria-haspopup="true"
            aria-expanded={open}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
              All Categories
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Browse by category
            </Typography>
          </Box>
        )}

        {/* Right: Horizontal Category Nav */}
        {!loading && categories.length > 0 && (
          <Box
            sx={{
              display: "flex",
              gap: 2,
              overflowX: "auto",
              whiteSpace: "nowrap",
              flexGrow: 1,
            }}
          >
            {categories.map((c, idx) => (
              <Link
                key={c._id}
                href={`/products?category=${encodeURIComponent(c.name)}`}
                style={{ textDecoration: "none" }}
              >
                <Box
                  onMouseEnter={() => {
                    handleCategoryHover(idx);
                    openPanel();
                  }}
                  sx={{
                    px: 2,
                    py: 0.5,
                    borderRadius: 2,
                    cursor: "pointer",
                    fontWeight: activeCategoryIndex === idx ? 700 : 500,
                    color: activeCategoryIndex === idx ? "primary.main" : "text.primary",
                    backgroundColor: activeCategoryIndex === idx ? "#e3f2fd" : "transparent",
                    "&:hover": {
                      backgroundColor: "#e3f2fd",
                      color: "primary.main",
                    },
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  {c.image ? (
                    <Box sx={{ width: 20, height: 20, position: 'relative', flexShrink: 0 , borderRadius: "100px"}}>
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        style={{ objectFit: 'contain' }}
                      />
                    </Box>
                  ) : null}
                  {c.name}
                </Box>
              </Link>
            ))}
          </Box>
        )}
      </Container>

      {/* 🔽 Hover Panel */}
      <Box
        onMouseLeave={handleMouseLeave}
        role="dialog"
        aria-label="Categories panel"
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          backgroundColor: "#fff",
          borderTop: "1px solid #eee",
          boxShadow: open ? "0 12px 30px rgba(0,0,0,0.12)" : "none",
          transform: open ? "translateY(0)" : "translateY(-8px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity .2s ease, transform .2s ease",
          maxHeight: open ? "70vh" : 0,
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg" sx={{ py: 2 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 3,
              minHeight: { md: 360 },
            }}
          >
            {/* 🧱 Column 1: Categories */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, px: 2 }}>
                Categories
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <List dense disablePadding sx={{ maxHeight: "60vh", overflowY: "auto" }}>
                {categories.map((c, idx) => renderCategoryItem(c, idx))}
              </List>
            </Box>

            {/* 🧱 Column 2: Products */}
            <Box sx={{ opacity: activeCategory ? 1 : 0.3, transition: "opacity 0.3s" }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, px: 2 }}>
                Products
              </Typography>
              <Divider sx={{ mb: 1 }} />
              {activeCategory && (
                <List dense disablePadding>
                  {productsForCategory.map((p, idx) => (
                    <ListItemButton
                      key={p._id}
                      selected={idx === activeProductIndex}
                      onMouseEnter={() => handleProductHover(idx)}
                      sx={{ display: "flex", justifyContent: "space-between" }}
                    >
                      <ListItemText primary={p.ProductName} />
                      <ArrowForwardIosIcon
                        sx={{ fontSize: 14, opacity: idx === activeProductIndex ? 1 : 0.2 }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              )}
            </Box>

            {/* 🧱 Column 3: Location */}
            <Box sx={{ opacity: activeProduct ? 1 : 0.3, transition: "opacity 0.3s" }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, px: 2 }}>
                Location
              </Typography>
              <Divider sx={{ mb: 1 }} />
              {activeProduct && (
                <List dense disablePadding>
                  <ListItemButton onMouseEnter={() => setActiveLocation(true)}>
                    <ListItemText primary={activeProduct.city?.city || "Unknown"} />
                    <ArrowForwardIosIcon sx={{ fontSize: 14, opacity: 1 }} />
                  </ListItemButton>
                </List>
              )}
            </Box>

            {/* 🧱 Column 4: Brand + Link */}
            <Box sx={{ opacity: activeLocation ? 1 : 0.3, transition: "opacity 0.3s" }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, px: 2 }}>
                Brand
              </Typography>
              <Divider sx={{ mb: 1 }} />
              {activeProduct && activeLocation && (
                <List dense disablePadding>
                  <ListItemButton>
                    <ListItemText primary={activeProduct.brand} />
                  </ListItemButton>
                </List>
              )}

              {/* View All Link */}
              {activeCategory && (
                <Box sx={{ mt: 2, px: 2 }}>
                  <Link
                    href={`/products?category=${encodeURIComponent(activeCategory.name || "")}`}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography variant="body2" color="primary.main">
                      View all in {activeCategory.name} →
                    </Typography>
                  </Link>
                </Box>
              )}
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}