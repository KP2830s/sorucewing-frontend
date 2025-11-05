"use client";

import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

export default function AboutSection() {
  const sectors = [
    {
      img: '/image/a1.jpg',
      title: 'Aggregator',
      desc: 'Connecting buyers and suppliers to streamline procurement and improve market access.',
    },
    {
      img: '/image/a2.jpg',
      title: 'Manufacturer',
      desc: 'Partnering with manufacturers to ensure quality, consistency and scalable supply.',
    },
    {
      img: '/image/a3.jpg',
      title: 'Importer & Exporter',
      desc: 'Managing cross-border logistics, compliance and global trade relationships.',
    },
    {
      img: '/image/a4.jpg',
      title: 'SaaS & AI',
      desc: 'Delivering data-driven tools and AI solutions to optimize sourcing and operations.',
    },
  ];

  // Use refs + state per card for a more reliable in-view animation (avoids relying on global class selectors)
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [visible, setVisible] = React.useState<boolean[]>(() => sectors.map(() => false));

  React.useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = cardRefs.current.findIndex((el) => el === entry.target);
          if (index === -1) return;
          if (entry.isIntersecting) {
            setVisible((v) => {
              if (v[index]) return v;
              const next = [...v];
              next[index] = true;
              return next;
            });
            obs.unobserve(entry.target); // only animate once
          }
        });
      },
      { threshold: 0.12 }
    );

    cardRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sectors.length]);

  return (
    <Box
      component="section"
      id="about"
      sx={{
        position: 'relative',
        py: { xs: 8, md: 12 },
        // Background image with overlay for readability
        backgroundImage: 'url(/image/about01.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: { xs: 'center', md: 'center center' },
        backgroundRepeat: 'no-repeat',
        // Parallax effect on larger screens, fallback on mobile for performance
        backgroundAttachment: { xs: 'scroll', md: 'fixed' },
      }}
    >
      {/* overlays to ensure text contrast and depth */}
      <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.45)' }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.55))' }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{
          p: { xs: 2, sm: 3, md: 4 },
          borderRadius: 3,
          backdropFilter: 'saturate(140%) blur(6px)',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
        }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5, color: '#fff' }}>About Us</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.85)' }} paragraph>
            Raw Metireyal is dedicated to supplying premium materials and tailored services to industrial and creative
            customers. With decades of combined experience our team focuses on quality, sustainability and reliability.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, mt: 2.5, flexDirection: { xs: 'column', md: 'row' } }}>
            <Box sx={{
              flex: 1,
              p: 3,
              borderRadius: 2,
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#fff',
              boxShadow: '0 6px 18px rgba(0,0,0,0.18)'
            }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#fff' }}>Mission</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.85)' }}>Deliver reliable, high-quality materials and excellent service.</Typography>
            </Box>
            <Box sx={{
              flex: 1,
              p: 3,
              borderRadius: 2,
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#fff',
              boxShadow: '0 6px 18px rgba(0,0,0,0.18)'
            }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#fff' }}>Vision</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.85)' }}>Be the preferred partner for material solutions across industries.</Typography>
            </Box>
          </Box>

          {/* Bottom sectors grid with images */}
          <Box sx={{ mt: 5 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                mb: 1,
                color: '#fff',
                textAlign: 'center',
              }}
            >
              Our Expertise
            </Typography>
            <Divider sx={{ width: 64, height: 4, mx: 'auto', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.85)', mb: 2 }} />
            <Typography variant="subtitle1" sx={{ color: 'rgba(255,255,255,0.85)', textAlign: 'center', mb: 3 }}>
              We serve multiple market roles — here are the main ways we add value.
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4,1fr)' }, gap: 3 }}>
              {sectors.map((s, idx) => (
                <Box
                  key={s.title}
                  ref={(el: HTMLDivElement | null) => { cardRefs.current[idx] = el; }}
                  sx={{
                    borderRadius: 2,
                    overflow: 'hidden',
                    background: 'rgba(255,255,255,0.10)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    boxShadow: 3,
                    transform: visible[idx] ? 'translateY(0)' : 'translateY(12px)',
                    opacity: visible[idx] ? 1 : 0,
                    transition: 'transform 500ms ease, opacity 500ms ease, box-shadow 250ms ease, background 200ms ease',
                    display: 'flex',
                    flexDirection: 'column',
                    ':hover': { boxShadow: '0 12px 30px rgba(2,12,27,0.35)', transform: 'translateY(-4px)', background: 'rgba(255,255,255,0.16)' },
                  }}
                >
                  <Box sx={{ position: 'relative', height: 160 }}>
                    <img src={s.img} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    <Box sx={{ position: 'absolute', left: 12, bottom: 12, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>{s.title}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ p: 2, flex: 1 }}>
                    <Typography sx={{ color: 'rgba(255,255,255,0.85)' }}>{s.desc}</Typography>
                  </Box>
                  <Box sx={{ p: 2, pt: 0 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)' }}>Learn more →</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>

      {/* styles handled via MUI sx on each card */}
    </Box>
  );
}
