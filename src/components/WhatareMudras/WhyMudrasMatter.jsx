
"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Typography } from "@mui/material";

import { IMAGES } from "../../assets/assets";
import { spacing, typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import SiteContainer from "../../common/SiteContainer";

const SF_PRO =
  '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", sans-serif';

const items = [
  {
    title: "Body",
    icon: IMAGES.Body,
    description:
      "Regulate the nervous system, improve health and support the natural healing process.",
    iconBg: "#D8EBC6",
  },
  {
    title: "Breath",
    icon: IMAGES.Breath,
    description: "Guide and deepen breath, increasing vitality and calm.",
    iconBg: "#EECAD9",
  },
  {
    title: "Mind",
    icon: IMAGES.Mind,
    description: "Calm thoughts, improve focus, and create mental clarity.",
    iconBg: "#BFDDF2",
  },
  {
    title: "Energy",
    icon: IMAGES.Energy,
    description: "Balance the elements and chakras, awakening inner energy.",
    iconBg: "#DCC2F2",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyMudrasMatter() {
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  const { dark, textColor } = useTheme();

  return (
    <motion.section
      ref={sectionRef}
      className={`
        w-full
        ${spacing.sectionPaddingX}
        pt-6 pb-2
        sm:pt-8 sm:pb-3
        md:pt-10 md:pb-4
        lg:pt-12 lg:pb-1
      `}
      style={{
        backgroundColor: dark ? "#111827" : "#ffffff",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <SiteContainer>
        {/* Section Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Section Label */}
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "Raleway, var(--font-redhat), sans-serif",
              fontWeight: 700,
              fontSize: {
                xs: "12px",
                sm: "13px",
                md: "18px",
              },
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              mb: 1,
              mt: {
                xs: -5,
                sm: -7,
                md: -10,
                lg: -12,
                xl: -12,
              },
              color: dark ? "#e5e7eb" : "#0F0F0F99",
            }}
          >
            WHY MUDRAS MATTER
          </Typography>

          {/* Main Heading */}
          <h2
            className={`${typography.solutionSectionHeading} mb-3`}
            style={{
              color: textColor,
              fontWeight: 500,
              fontStyle: "normal",
            }}
          >
            Small Gestures. Profound Impact.
          </h2>

          {/* Subtitle */}
          <p
            className={`${typography.sectionMb} max-w-2xl mx-auto`}
            style={{
              color: dark ? "#e5e7eb" : "#0F0F0FCC",
              fontFamily: SF_PRO,
              fontWeight: 500,
              fontStyle: "normal",
            }}
          >
            Mudras are simple yet powerful tools to restore balance, enhance
            well-being
            <br className="hidden sm:inline" />
            and support transformation at every level.
          </p>
        </motion.div>

        {/* Four Items */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0 relative"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              className="relative flex flex-col items-center text-center px-4 sm:px-6"
              variants={itemVariants}
              whileHover={{
                y: -6,
                transition: { duration: 0.2 },
              }}
            >
              {/* Circular Icon */}
              <motion.div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4 shrink-0"
                style={{
                  backgroundColor: item.iconBg,
                  border: dark ? "1px solid #4B5563" : "none",
                  boxShadow: dark
                    ? "0 4px 12px rgba(0,0,0,0.15)"
                    : "0 4px 12px rgba(0,0,0,0.05)",
                }}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                  transition: { duration: 0.3 },
                }}
              >
                <Image
                  src={item.icon}
                  alt={`${item.title} icon`}
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                  style={{
                    filter: dark ? "brightness(0.9)" : "none",
                  }}
                />
              </motion.div>

              {/* Title */}
              <h3
                className={`${typography.benefitTitle} mb-2`}
                style={{
                  color: dark ? "#F9FAFB" : "#0F0F0FCC",
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className={`${typography.benefitBody} max-w-[220px]`}
                style={{
                  color: dark ? "#D1D5DB" : "#0F0F0F80",
                }}
              >
                {item.description}
              </p>

              {/* Vertical Divider */}
              {index < items.length - 1 && (
                <div
                  className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-28"
                  style={{
                    backgroundColor: dark ? "#ffffff" : "#00000066",
                  }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </SiteContainer>
    </motion.section>
  );
}
