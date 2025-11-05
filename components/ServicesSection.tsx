"use client";

import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { Build, LocalShipping, Handshake } from "@mui/icons-material";
// import { url } from "inspector";
// import serviceBanner from '../image/our-serverce-banner01.jpg';

// Then use it like:


const services = [
  { title: 'Supply & Procurement', desc: 'Sourcing and supply-chain management for materials.', icon: <LocalShipping sx={{ fontSize: 36, color: 'primary.main' }} /> },
  { title: 'Custom Fabrication', desc: 'Tailored fabrication services to spec.', icon: <Build sx={{ fontSize: 36, color: 'primary.main' }} /> },
  { title: 'After Sales Support', desc: 'Dedicated support and replacement services.', icon: <Handshake sx={{ fontSize: 36, color: 'primary.main' }} /> },
];

export default function ServicesSection() {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        position: 'relative',
        py: { xs: 8, md: 12 },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        //   backgroundImage: url("../image/our-services-banner.jpg"),
        // backgroundImage: url("../images/banners/our-services-banner.jpg"),
        // backgroundImage: `url(${serviceBanner})`,
         backgroundImage: `url('/image/serviece01.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          zIndex: 0,
        }
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 800,
            mb: 4,
            // textAlign: 'center',
            color: '#fff',
            fontSize: { xs: '2rem', md: '2.5rem' }
          }}
        >
          Our Services
        </Typography>
        <Box 
          sx={{ 
            display: 'grid',
            gap: 3,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)'
            }
          }}
        >
          {services.map(s => (
            <Card 
              key={s.title} 
              sx={{ 
                borderRadius: 3,
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 8,
                },
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
              }} 
              elevation={2}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  {s.icon}
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {s.title}
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {s.desc}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
