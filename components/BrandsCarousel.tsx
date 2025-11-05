"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

// You can add/remove logos here. Use optimized SVG/PNG in public/.
const logos = [
  "/file.svg",
  "/next.svg",
  "/vercel.svg",
  "/window.svg",
  "/image/sourceswing.png",
];

// Props for configurable speed and direction
type BrandsCarouselProps = {
  speed?: "slow" | "normal" | "fast"; // controls duration
  direction?: "left" | "right"; // scroll direction
  title?: string;
};

export default function BrandsCarousel({
  speed = "normal",
  direction = "left",
  title = "Our Brands",
}: BrandsCarouselProps) {
  // Map speed to duration (lower = faster)
  const duration = React.useMemo(() => {
    switch (speed) {
      case "slow":
        return 28;
      case "fast":
        return 14;
      default:
        return 20;
    }
  }, [speed]);

  // Duplicate the list twice for a seamless loop
  const track = React.useMemo(() => logos.concat(logos), []);

  // Direction multiplier
  const dir = direction === "right" ? 1 : -1;

  return (
    <Box component="section" sx={{ py: { xs: 4, md: 8 }, bgcolor: "#fff" }}>
      <Container maxWidth="lg">
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
          {title}
        </Typography>

        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            // center the marquee track vertically and visually
            display: 'flex',
            justifyContent: 'center',
            // gradient fades on edges
            "&:before, &:after": {
              content: '""',
              position: "absolute",
              top: 0,
              bottom: 0,
              width: 64,
              zIndex: 2,
              pointerEvents: "none",
            },
            "&:before": {
              left: 0,
              background:
                "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
            },
            "&:after": {
              right: 0,
              background:
                "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))",
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 4, sm: 6, md: 8 },
              // Use CSS variable to control animation direction and duration
              "--duration": `${duration}s`,
              "--dir": dir,
              animation: "marquee var(--duration) linear infinite",
              "&:hover": { animationPlayState: "paused" },
              // improve image look
              "& img": {
                height: { xs: 36, sm: 44, md: 52 },
                opacity: 0.95,
                filter: "grayscale(0.2)",
                transition: "transform .2s ease, opacity .2s ease, filter .2s ease",
              },
              "& img:hover": {
                opacity: 1,
                filter: "grayscale(0)",
                transform: "scale(1.04)",
              },
            }}
          >
            {track.map((src, i) => (
              <Box
                key={`${src}-${i}`}
                component="span"
                sx={{ display: "inline-flex", alignItems: "center", minWidth: 0 }}
              >
                <img src={src} alt={`brand-${i}`} loading="lazy" />
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(var(--dir) * -50%)); }
        }
      `}</style>
    </Box>
  );
}
