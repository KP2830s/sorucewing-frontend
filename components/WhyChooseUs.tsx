"use client";

import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { motion } from "framer-motion";

// Icons
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import PaymentIcon from "@mui/icons-material/Payment";
import PublicIcon from "@mui/icons-material/Public";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

// Slats data
const buyerSlats = [
  { icon: <LocalOfferIcon />, title: "Get Lowest Price", desc: "Competitive pricing aggregated across suppliers." },
  { icon: <PaymentIcon />, title: "Get Credit", desc: "Flexible credit options to help manage cash flow." },
  { icon: <PublicIcon />, title: "PAN-India & Global", desc: "Wide reach across India and international markets." },
  { icon: <Inventory2Icon />, title: "Multi-brand SKUs", desc: "Access to multiple brands and SKU variants." },
];

const supplierSlats = [
  { icon: <TrendingUpIcon />, title: "Grow Your Business", desc: "New channels and buyers to expand sales." },
  { icon: <PaymentIcon />, title: "Advance Payment", desc: "Options for faster payment cycles to improve liquidity." },
  { icon: <WorkspacePremiumIcon />, title: "High Order Volumes", desc: "Large bulk orders from verified buyers." },
  { icon: <LocalShippingIcon />, title: "Fulfillment Services", desc: "Logistics and warehousing support to streamline delivery." },
];

// Animated slat component
const FeatureSlat = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 3,
          background: "#fff",
          minHeight: 180,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          transition: "box-shadow 0.3s ease, transform 0.2s ease",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
          <Box
            sx={{
              mt: 0.5,
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #e3f2fd, #bbdefb)",
              color: "primary.main",
            }}
          >
            {icon}
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: "primary.dark", mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {desc}
            </Typography>
          </Box>
        </Box>
      </Paper>
    </motion.div>
  );
};

export default function WhyChooseUs() {
  const [role, setRole] = React.useState<"buyer" | "supplier">("buyer");

  const slats = role === "buyer" ? buyerSlats : supplierSlats;

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        background: "linear-gradient(180deg, #f0f9ff 0%, #ffffff 100%)",
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              mb: 3,
              color: "primary.dark",
              textAlign: { xs: "left", md: "center" },
            }}
          >
            Why Choose Us
          </Typography>

          {/* Role Toggle */}
          <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "center" }, mb: 5 }}>
            <Box sx={{ position: "relative", width: { xs: "100%", sm: 420 }, maxWidth: "100%" }}>
              <ToggleButtonGroup
                value={role}
                exclusive
                onChange={(_, v) => {
                  if (v) setRole(v);
                }}
                sx={{
                  backgroundColor: "#f5f9ff",
                  px: 0.5,
                  py: 0.5,
                  borderRadius: "100px",
                  border: "1px solid",
                  borderColor: "primary.light",
                  display: "flex",
                  position: "relative",
                  zIndex: 2,
                  overflow: "hidden",
                  width: "100%",
                }}
              >
                {/* Animated background indicator */}
                <Box
                  aria-hidden
                  sx={{
                    position: "absolute",
                    top: 4,
                    left: 4,
                    bottom: 4,
                    width: "calc(50% - 8px)",
                    borderRadius: "100px",
                    background: "linear-gradient(90deg, #1565c0, #1976d2)",
                    transform: role === "buyer" ? "translateX(0%)" : "translateX(100%)",
                    transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    zIndex: 1,
                  }}
                />

                <ToggleButton
                  value="buyer"
                  disableRipple
                  sx={{
                    flex: 1,
                    px: 2,
                    py: 1.25,
                    fontWeight: 800,
                    borderRadius: "100px",
                    border: "none",
                    color: role === "buyer" ? "#ffffff" : "primary.main",
                    zIndex: 3,
                    "&:hover": { backgroundColor: "transparent" },
                  }}
                >
                  Buyer
                </ToggleButton>
                <ToggleButton
                  value="supplier"
                  disableRipple
                  sx={{
                    flex: 1,
                    px: 2,
                    py: 1.25,
                    fontWeight: 800,
                    borderRadius: "100px",
                    border: "none",
                    color: role === "supplier" ? "#ffffff" : "primary.main",
                    zIndex: 3,
                    "&:hover": { backgroundColor: "transparent" },
                  }}
                >
                  Supplier
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>

          {/* Feature Slats Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4,1fr)" },
              gap: 3,
            }}
          >
            {slats.map((s, idx) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <FeatureSlat icon={s.icon} title={s.title} desc={s.desc} />
              </motion.div>
            ))}
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}