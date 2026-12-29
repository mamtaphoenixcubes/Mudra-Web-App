"use client";

import { Box } from "@mui/material";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  sx = {},
  ...props
}) {
  return (
    <Box
      className={`common-card ${className}`}
      sx={{
        width: "100%",
        boxSizing: "border-box",
        borderRadius: "24px",
        p: {
          xs: "24px",
          sm: "32px",
          md: "40px",
          lg: "48px",
        },
        backgroundColor: "#DDF4FF",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export function FeatureCard({
  children,
  bg = "#DDF4FF",
  href,
  width = "100%",
  maxWidth = { xs: 150, sm: 135, md: 160, lg: 180, xl: 197.56 },
  height = "100%",
  minHeight = { xs: 190, sm: 215, md: 235, lg: 255.78, xl: 275 },
  className = "",
  sx = {},
}) {
  const content = (
    <motion.div
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
      whileTap={{ scale: 0.98 }}
      style={{ height: "100%" }}
    >
      <Card
        className={className}
        sx={{
          height: "100%",
          minHeight,
          p: "22px 12px 24px",
          borderRadius: "10px",
          border: "1px solid rgba(0,0,0,0.05)",
          backgroundColor: bg,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          ...sx,
        }}
      >
        {children}
      </Card>
    </motion.div>
  );

  return (
    <Box sx={{ width, maxWidth, height, mx: "auto" }}>
      {href ? (
        <Link
          href={href}
          style={{ display: "block", height: "100%", textDecoration: "none" }}
        >
          {content}
        </Link>
      ) : (
        content
      )}
    </Box>
  );
}