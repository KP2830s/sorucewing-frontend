"use client";

import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";

// 🔹 Category Type
interface Category {
  _id?: string | number;
  id?: string | number;
  name?: string;
  title?: string;
  description?: string;
  image?: string;
}

// 🔹 API Base URL
const API_BASE = "http://localhost:5001";

export default function Categories() {
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  // 🔹 Fetch Categories from API
  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/api/category`, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch categories");

        const data = await res.json();
        const catList = data.allcategory || [];

        // Normalize and map data
        const normalized = catList.map((item: any, idx: number) => ({
          id: item._id ?? item.id ?? idx,
          name: item.name ?? item.title ?? "Untitled",
          description: item.description ?? "Explore more products in this category.",
          image: item.image ?? item.thumbnail ?? "/images/placeholder.jpg",
        }));

        setCategories(normalized);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error loading categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // 🔹 Render
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        background: "linear-gradient(180deg, #fff 0%, #f4f9ff 100%)",
      }}
      id="categories"
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: 700, mb: 3, textAlign: "center" }}
        >
          Explore Our Categories
        </Typography>

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Typography color="error" align="center" sx={{ py: 4 }}>
            {error}
          </Typography>
        )}

        {!loading && !error && categories.length > 0 && (
          <Box
            sx={{
              display: "grid",
              gap: 3,
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "repeat(4,1fr)",
              },
            }}
          >
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.name || "")}`}
                style={{ textDecoration: "none" }}
              >
                <Card
                  elevation={4}
                  sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                    transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <CardMedia
                    component="img"
                    height="180"
                    image={category.image}
                    alt={category.name}
                    sx={{ objectFit: "cover" }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, mb: 1, color: "primary.main" }}
                    >
                      {category.name}
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      {category.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}
