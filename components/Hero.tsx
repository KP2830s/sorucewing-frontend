"use client";

import * as React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { LocalShipping, Group, Public, Language } from "@mui/icons-material";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Sample images — replace with your own
const heroImages = [
  "/images/banners/oil_lable.png",
  "/images/banners/steel_lable.png",
  "/images/banners/chemical_lable.png",
];

export default function Hero() {
  const stats = [
    { id: 1, label: 'Orders Delivered', value: '24,567', icon: <LocalShipping sx={{ fontSize: 30, color: 'primary.main' }} /> },
    { id: 2, label: 'SMEs Empowered', value: '1,842', icon: <Group sx={{ fontSize: 30, color: 'primary.main' }} /> },
    { id: 3, label: 'PAN-India Reach', value: '29', icon: <Public sx={{ fontSize: 30, color: 'primary.main' }} /> },
    { id: 4, label: 'Countries Served', value: '12', icon: <Language sx={{ fontSize: 30, color: 'primary.main' }} /> },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 8, md: 12 },
        pb: { xs: 12, md: 18 },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url('/image/banner01.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }
      }}
    >
      {/* Dim overlay for background only (not affecting image panel) */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(3,37,76,0.65), rgba(3,37,76,0.45))',
          zIndex: 0
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
          {/* Text Content */}
          <Box sx={{ width: { xs: '100%', md: '55%' }, color: '#fff' }}>
            <Typography component="h1" variant="h3" gutterBottom sx={{ fontWeight: 800, lineHeight: 1.2 }}>
              Raw Material — Premium Material Solutions
            </Typography>
            <Typography variant="h6" color="inherit" paragraph sx={{ opacity: 0.95, mb: 3 }}>
              Professional-grade materials and consultation for industrial and creative projects. High-quality, sustainable, and delivered on time.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button variant="contained" color="secondary" size="large" href="#contact">
                Get a Quote
              </Button>
              <Button variant="outlined" color="inherit" size="large" href="#services">
                Our Services
              </Button>
            </Box>
          </Box>

          {/* Sliding Image Panel — Updated */}
          <Box sx={{ width: { xs: '100%', md: '40%' }, position: 'relative' }}>
            <Box
              sx={{
                width: '100%',
                height: { xs: 280, sm: 320 },
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
                position: 'relative',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{
                    type: "tween",
                    ease: "easeInOut",
                    duration: 0.6
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                  }}
                >
                  <Image
                    src={heroImages[currentIndex]}
                    alt={`Hero slide ${currentIndex + 1}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    priority={currentIndex === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Slide indicators */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  gap: 0.8,
                  zIndex: 10,
                }}
              >
                {heroImages.map((_, i) => (
                  <Box
                    key={i}
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: i === currentIndex ? 'white' : 'rgba(255,255,255,0.5)',
                      transition: 'background 0.3s ease',
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Stats strip */}
      <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: -36, display: 'flex', justifyContent: 'center', zIndex: 2 }}>
        <Box sx={{ width: 'calc(100% - 48px)', maxWidth: '1100px', background: '#fff', borderRadius: 3, boxShadow: 3, p: { xs: 1.5, md: 2 } }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, alignItems: 'center' }}>
            {stats.map((s) => (
              <Box key={s.id} sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 1 }}>
                <Box sx={{ width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 1.5, background: 'rgba(13,71,161,0.06)' }}>
                  {s.icon}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>{s.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{s.label}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}