"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { IMAGES } from "../../assets/assets";
import { mudraService } from "../../services/apiService";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";
import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";
import SectionHeader from "../../common/SectionHeader";
import { FeatureCard } from "../../common/Card";
import { typography } from "../../theme/typography";

const FIGMA_CARDS = [
  {
    key: "stress",
    title: "Stress & Anxiety",
    description: "Constant stress drains your energy and peace of mind.",
    bg: "#FEF9C3",
    image: IMAGES.StressRelief || IMAGES.StressAnxiety,
  },
  {
    key: "mental",
    title: "Mental Overload",
    description: "Too much thinking, too little clarity and focus.",
    bg: "#F3E8FF",
    image: IMAGES.HealingRecovery || IMAGES.Meditation,
  },
  {
    key: "sleep",
    title: "Poor Sleep",
    description: "Restless nights lead to tired mornings and low energy.",
    bg: "#E0F2FE",
    image: IMAGES.SleepDeep || IMAGES.RestfulSleep,
  },
  {
    key: "emotional",
    title: "Emotional Imbalance",
    description: "Unmanaged emotions affect your well-being and relationships.",
    bg: "#FCE7F3",
    image: IMAGES.EmotionalBalance || IMAGES.Relaxation,
  },
  {
    key: "disconnected",
    title: "Disconnected Self",
    description: "You feel out of balance and far from your true self.",
    bg: "#E9FFDB",
    image: IMAGES.PeacefulSleep || IMAGES.MeditationBeach,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function ProblemSection() {
  const { dark, textColor } = useTheme();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        setLoading(true);
        const response = await mudraService.getCategories();
        let list = [];
        if (response && response.success && response.data) {
          if (Array.isArray(response.data)) {
            list = response.data;
          } else if (Array.isArray(response.data.data)) {
            list = response.data.data;
          }
        }

        if (list.length > 0) {
          const mapped = list.map((item, index) => {
            const defaultCard = FIGMA_CARDS[index % FIGMA_CARDS.length];
            let img = defaultCard.image;
            if (item.icon?.url) {
              const url = item.icon.url;
              const assetBase =
                process.env.NEXT_PUBLIC_IMAGE_BASE_URL ||
                "http://192.168.1.14:1331";
              if (url.includes("/uploads/")) {
                img = `${assetBase}${url.substring(url.indexOf("/uploads/"))}`;
              } else if (url.startsWith("http")) {
                img = url;
              } else {
                img = `${assetBase}${url}`;
              }
            }

            return {
              id: item.id,
              documentId: item.documentId,
              title: item.Name || defaultCard.title,
              description:
                item.cardText ||
                item.shortDescription ||
                defaultCard.description,
              bg: defaultCard.bg,
              image: img,
            };
          });
          setCards(mapped);
        } else {
          setCards(FIGMA_CARDS);
        }
      } catch (err) {
        console.warn("Using fallback cards due to API error:", err);
        setCards(FIGMA_CARDS);
      } finally {
        setLoading(false);
      }
    }
    loadCategories();
  }, []);

  return (
    <Section
      sx={{
        backgroundColor: dark ? "#111827" : "#ffffff",
        py: { xs: 6, sm: 8, md: 10, lg: 12 },
        overflow: "visible",
      }}
    >
      <SiteContainer>
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
        >
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "Raleway, var(--font-redhat), sans-serif",
              fontWeight: 700,
              fontSize: { xs: "12px", sm: "13px", md: "18px" },
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              mb: 1,
              mt: -5,
              color: "#0F0F0F99",
            }}
          >
            The Problem
          </Typography>
          <SectionHeader
            title="Life Feels Overwhelming"
            titleClassName={typography.sectionHeading}
            subtitle="Stress, anxiety, poor sleep, emotional imbalance and constant overload keep you away from your best self."
            align="center"
            titleColor={textColor}
            subtitleColor={dark ? "#9ca3af" : "#0F0F0FCC"}
            sx={{
              mb: { xs: 4, sm: 5, md: 6 },
              "& h2": {
                color: `${textColor} !important`,
                fontWeight: "500 !important",
              },
              "& p": {
                color: `${dark ? "#9ca3af" : "#0F0F0FCC"} !important`,
                fontFamily: '"SF Pro Display", sans-serif !important',
                fontWeight: "500 !important",
              },
            }}
          />
        </motion.div>

        {/* Cards */}
        {loading ? (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(5, 1fr)",
                lg: "repeat(5, 1fr)",
              },
              gap: { xs: 2, sm: 2.5, md: 3, lg: 8 },
              // Removed the large side paddings to let the grid fill the container width
            }}
          >
            {[1, 2, 3, 4, 5].map((idx) => (
              <Box
                key={idx}
                sx={{
                  p: 2,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 180,
                  borderRadius: "24px",
                  backgroundColor: dark ? "#1f2937" : "#f3f4f6",
                  border: "1px solid",
                  borderColor: dark ? "#374151" : "#e5e7eb",
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: "16px",
                    mb: 1.5,
                    backgroundColor: dark ? "#374151" : "#e5e7eb",
                  }}
                />
                <Box
                  sx={{
                    height: 16,
                    width: 96,
                    borderRadius: "6px",
                    mb: 1,
                    backgroundColor: dark ? "#374151" : "#e5e7eb",
                  }}
                />
                <Box
                  sx={{
                    height: 10,
                    width: "100%",
                    borderRadius: "4px",
                    mb: 0.5,
                    backgroundColor: dark ? "#374151" : "#e5e7eb",
                  }}
                />
                <Box
                  sx={{
                    height: 10,
                    width: "80%",
                    borderRadius: "4px",
                    backgroundColor: dark ? "#374151" : "#e5e7eb",
                  }}
                />
              </Box>
            ))}
          </Box>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "16px",
            }}
            className="problem-cards-grid"
          >
            {cards.map((card, i) => (
              <motion.div
                key={card.documentId || card.key || i}
                variants={cardVariants}
              >
                <FeatureCard
                  bg={card.bg}
                  width="100%"
                  href={
                    card.documentId
                      ? `/AilmentDetailTemplate?id=${card.documentId}`
                      : undefined
                  }
                >
                  {/* White image box */}
                  <Box
                    sx={{
                      width: 82,
                      height: 82,
                      borderRadius: "6px",
                      mb: "22px",
                      flexShrink: 0,
                      backgroundColor: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {typeof card.image === "string" ? (
                      <img
                        src={card.image}
                        alt={card.title}
                        style={{ width: 44, height: 44, objectFit: "contain" }}
                      />
                    ) : (
                      card.image && (
                        <Image
                          src={card.image}
                          alt={card.title}
                          width={44}
                          height={44}
                          style={{ objectFit: "contain" }}
                        />
                      )
                    )}
                  </Box>

                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: 500,
                      fontSize: { xs: "15px", sm: "17px", md: "18px" },
                      lineHeight: 1.3,
                      color: "#0F0F0F",
                      mb: 1.5,
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "12px", sm: "14px" },
                      color: "#0F0F0F80",
                      maxWidth: 170,
                      lineHeight: 1.55,
                    }}
                  >
                    {card.description}
                  </Typography>
                </FeatureCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </SiteContainer>

      {/* Responsive grid override: 5 columns on md+ */}
      <style jsx global>{`
        @media (min-width: 900px) {
          .problem-cards-grid {
            grid-template-columns: repeat(5, 1fr) !important;
          }
        }
      `}</style>
    </Section>
  );
}