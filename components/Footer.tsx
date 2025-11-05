"use client";

import * as React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import AndroidIcon from '@mui/icons-material/Android';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';

export default function Footer() {
  const year = new Date().getFullYear();

  const companyLinks = ['About Us', 'Awards', 'Our Team', 'Investors', 'Partners', 'Careers'];
  const resources = ['Sourcewing in News', 'Blogs', 'CEO Speaks', 'Download Media Kit', 'Press Release'];
  const support = ['Privacy & Terms', 'Contact Us', 'General Enquiries', 'Supplier Enquiries', 'Partner Enquiries', 'Investor Relations'];

  return (
    <Box component="footer" sx={{ backgroundColor: '#1976d2', color: '#fff', pt: 8, pb: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(5, 1fr)' }, gap: 4, alignItems: 'start' }}>
          {/* Logo / Brand / Social / Apps column */}
          <Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'block', alignItems: 'center', gap: 2 }}>
                <Box component="img" src="/image/sourceswing.png" alt="Sourcewing" sx={{ width: 140, height: 'auto' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>Sourcewing Private Limited</Typography>
                  <Typography variant="subtitle1" sx={{ opacity: 0.95 }}>Smart Solutions for Modern Businesses</Typography>
                </Box>
              </Box>

              <Typography sx={{ mt: 1, opacity: 0.95 }}>Get the best value for your raw material and industrial requirements.</Typography>

              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                <Button variant="outlined" startIcon={<PhoneIphoneIcon />} sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.25)' }}>App Store</Button>
                <Button variant="outlined" startIcon={<AndroidIcon />} sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.25)' }}>Google Play</Button>
              </Box>

              <Box sx={{ mt: 2 }}>
                <Typography sx={{ fontWeight: 700 }}>Follow Us</Typography>
                <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                  <IconButton href="#" aria-label="LinkedIn" sx={{ color: '#fff' }}><LinkedInIcon /></IconButton>
                  <IconButton href="#" aria-label="Twitter" sx={{ color: '#fff' }}><TwitterIcon /></IconButton>
                  <IconButton href="#" aria-label="Facebook" sx={{ color: '#fff' }}><FacebookIcon /></IconButton>
                  <IconButton href="#" aria-label="Instagram" sx={{ color: '#fff' }}><InstagramIcon /></IconButton>
                  <IconButton href="#" aria-label="YouTube" sx={{ color: '#fff' }}><YouTubeIcon /></IconButton>
                </Box>
              </Box>
            </Box>
          </Box>
          {/* Registered Office column */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Registered Office</Typography>
            <Box>
              <Typography sx={{ opacity: 0.95 }}>Sourcewing Private Limited</Typography>
              <Typography sx={{ opacity: 0.95 }}>B-1102, Sankalp Iconic Tower, Opp. Vikramnagar,</Typography>
              <Typography sx={{ opacity: 0.95 }}>Bopal Ambli Road, Bodakdev, Ahmedabad - 380054, Gujarat, India</Typography>

              <Typography sx={{ mt: 1, opacity: 0.95 }}>CIN: U74140GJ2015PTC154393</Typography>
              <Typography sx={{ opacity: 0.95 }}>Telephone: +91 011 4105 4262</Typography>
              <Typography sx={{ opacity: 0.95 }}>Email: <Link href="mailto:info@sourcewing.in" sx={{ color: '#fff' }}>info@sourcewing.in</Link></Typography>
            </Box>
          </Box>

          {/* Company links column */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Company</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {companyLinks.map((l) => (
                <Link key={l} href="#" underline="hover" sx={{ color: '#fff', opacity: 0.95 }}>{l}</Link>
              ))}
            </Box>
          </Box>

          {/* Resources column */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Resources</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {resources.map((r) => (
                <Link key={r} href="#" underline="hover" sx={{ color: '#fff', opacity: 0.95 }}>{r}</Link>
              ))}
            </Box>
          </Box>

          {/* Support column */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Support</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {support.map((s) => (
                <Link key={s} href="#" underline="hover" sx={{ color: '#fff', opacity: 0.95 }}>{s}</Link>
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.12)' }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#fff', opacity: 0.95 }}>© {year} Sourcewing Private Limited — All rights reserved.</Typography>
          <Typography variant="body2" sx={{ color: '#fff', opacity: 0.95 }}>Designed and operated by Sourcewing</Typography>
        </Box>
      </Container>
    </Box>
  );
}

// ChipLink removed — categories section was removed per request
