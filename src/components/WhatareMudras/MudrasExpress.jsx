
"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import { IMAGES } from "../../assets/assets";
import { spacing, typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import useAuthStore from "../../store/useAuthStore";

const IMAGE_BASE_URL =
  process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://192.168.1.14:1337";

const SF_PRO =
  '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", sans-serif';

// ============================================
// FALLBACK MUDRAS
// ============================================

const FALLBACK_MUDRAS = [
  {
    title: "Hasta Mudras",
    icon: IMAGES.HastaMudras,
    description:
      "Hand gestures that direct energy flow and influence the mind and body.",
    cardBg: "#FEF9C3",
  },
  {
    title: "Kaya Mudras",
    icon: IMAGES.KayaMudras,
    description:
      "Body postures that create stability, focus and energetic alignment.",
    cardBg: "#F3E8FF",
  },
  {
    title: "Mana Mudras",
    icon: IMAGES.ManaMudras,
    description:
      "Mental or symbolic gestures that refine thoughts and elevate consciousness.",
    cardBg: "#E0F2FE",
  },
  {
    title: "Bandha Mudras",
    icon: IMAGES.BandhaMudras,
    description:
      "Energy locks that seals and directs prana for higher awakening.",
    cardBg: "#FCE7F3",
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

const getBgForMudraType = (title, index) => {
  const t = title?.toLowerCase?.() || "";

  if (t.includes("hasta")) return "#FEF9C3";
  if (t.includes("kaya")) return "#F3E8FF";
  if (t.includes("mana")) return "#E0F2FE";
  if (t.includes("bandha")) return "#FCE7F3";

  const bgs = ["#FEF9C3", "#F3E8FF", "#E0F2FE", "#FCE7F3"];

  return bgs[index % bgs.length];
};

const getLocalIconForMudraType = (title) => {
  const t = title?.toLowerCase?.() || "";

  if (t.includes("hasta")) return IMAGES.HastaMudras;
  if (t.includes("kaya")) return IMAGES.KayaMudras;
  if (t.includes("mana")) return IMAGES.ManaMudras;
  if (t.includes("bandha")) return IMAGES.BandhaMudras;

  return IMAGES.HastaMudras;
};

// ============================================
// ANIMATION VARIANTS
// ============================================

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function MudrasExpress({ mudraDetails = [] }) {
  const sectionRef = useRef(null);

  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  const { dark, textColor } = useTheme();

  // ==========================================
  // CARD CLICK
  // ==========================================

  const handleCardClick = (id) => {
    if (!id) return;

    if (!isLoggedIn) {
      router.push(`/Login?redirectTo=/MudraDetailTemplate?id=${id}`);
    } else {
      router.push(`/MudraDetailTemplate?id=${id}`);
    }
  };

  // ==========================================
  // MUDRA DATA
  // ==========================================

  const mudraTypes = useMemo(() => {
    if (!Array.isArray(mudraDetails) || mudraDetails.length === 0) {
      return FALLBACK_MUDRAS;
    }

    return mudraDetails.slice(0, 4).map((item, index) => {
      const title = item.title || item.name || "Mudra";

      const description =
        item.description ||
        item.web?.IntroCardWeb?.Description ||
        "Explore this mudra and its benefits.";

      const iconPath =
        item.icon?.url ||
        item.web?.IntroCardWeb?.IntrocardImage?.url ||
        item.thumbnail?.url ||
        item.image?.url ||
        (Array.isArray(item.image) ? item.image[0]?.url : null);

      return {
        id: item.documentId || item.id,
        title,
        description,
        cardBg: getBgForMudraType(title, index),
        iconUrl: iconPath
          ? `${IMAGE_BASE_URL}${iconPath}`
          : null,
        icon: getLocalIconForMudraType(title),
        isRemote: !!iconPath,
      };
    });
  }, [mudraDetails]);

  // ==========================================
  // JSX
  // ==========================================

  return (
    <motion.section
      ref={sectionRef}
      className={`
        w-full
        ${spacing.sectionPaddingX}
        ${spacing.sectionPaddingY}
      `}
      style={{
        backgroundColor: dark ? "#111827" : "#ffffff",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">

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
              mt: -4,
              color: dark ? "#e5e7eb" : "#0F0F0F99",
            }}
          >
            TYPE OF MUDRAS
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
            Mudras Express in Many Ways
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
            Mudras can be practiced through the hands, body, mind and energy locks.
          </p>
        </motion.div>

        {/* FOUR MUDRA CARDS */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {mudraTypes.map((item, i) => (
            <motion.div
              key={item.id || item.title || i}
              onClick={() => handleCardClick(item.id)}
              className="rounded-2xl p-6 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all cursor-pointer"
              style={{
                backgroundColor: item.cardBg,
                border: dark ? "1px solid transparent" : "none",
              }}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: {
                  duration: 0.3,
                },
              }}
              whileTap={{
                scale: 0.98,
              }}
            >
              {/* WHITE ICON CIRCLE */}
              <motion.div
                className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-4 shadow-xs shrink-0"
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                  transition: {
                    duration: 0.3,
                  },
                }}
              >
                {item.isRemote && item.iconUrl ? (
                  <Image
                    src={item.iconUrl}
                    alt={item.title}
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                    unoptimized
                  />
                ) : (
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                )}
              </motion.div>

              {/* TITLE */}
              <h3
                className={`${typography.benefitTitle} mb-2`}
                style={{
                  color: dark ? "#000000" : "#0F0F0F",
                }}
              >
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p
                className={`${typography.benefitBody} max-w-[200px]`}
                style={{
                  color: dark ? "#363636" : "#0F0F0F80",
                }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}
