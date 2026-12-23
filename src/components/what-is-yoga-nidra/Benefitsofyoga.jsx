
"use client";

import { useRef, useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { motion, useInView } from "framer-motion";

import { useTheme } from "../../context/ThemeContext";
import { mudraService } from "../../services/apiService";
import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";
import SectionHeader from "../../common/SectionHeader";
import { typography, spacing } from "../../theme";

// ==========================================
// FALLBACK BENEFITS
// ==========================================

const fallbackBenefits = [
  {
    title: "Deep Relaxation",
    description:
      "Activates the body's relaxation response and calms the nervous system.",
    cardBg: "#FFF6BF",
    icon: "🧘",
    color: "#ef4444",
  },
  {
    title: "Better Sleep",
    description: "Improves sleep quality and helps reduce insomnia.",
    cardBg: "#EBCFFF",
    icon: "😴",
    color: "#8b5cf6",
  },
  {
    title: "Stress Relief",
    description: "Reduces stress anxiety and emotional overwhelm.",
    cardBg: "#CBECFF",
    icon: "🌿",
    color: "#06b6d4",
  },
  {
    title: "Emotional Balance",
    description: "Supports emotional healing and inner stability.",
    cardBg: "#FFDBE7",
    icon: "⚖️",
    color: "#10b981",
  },
  {
    title: "Improved Focus",
    description: "Enhances clarity concentration and mental performance.",
    cardBg: "#E9FFDB",
    icon: "🎯",
    color: "#f59e0b",
  },
  {
    title: "Energy Restoration",
    description: "Replenishes energy and promotes overall well-being.",
    cardBg: "#FFF6BF",
    icon: "⚡",
    color: "#3b82f6",
  },
];

// ==========================================
// BENEFIT ICON METADATA
// ==========================================

const YOGA_BENEFIT_METADATA = {
  "deep relaxation": { icon: "🧘", color: "#ef4444" },
  "better sleep": { icon: "😴", color: "#8b5cf6" },
  "stress relief": { icon: "🌿", color: "#06b6d4" },
  "emotional balance": { icon: "⚖️", color: "#10b981" },
  "improved focus": { icon: "🎯", color: "#f59e0b" },
  "energy restoration": { icon: "⚡", color: "#3b82f6" },
};

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const titleCharVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const descWordVariants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function BenefitsOfYoga() {
  const { dark, textColor } = useTheme();

  const [benefitsList, setBenefitsList] = useState([]);
  const [loading, setLoading] = useState(true);

  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
    margin: "-50px",
  });

  // ==========================================
  // FETCH BENEFITS API
  // ==========================================

  useEffect(() => {
    let active = true;

    async function fetchYogaBenefits() {
      try {
        setLoading(true);

        const response =
          await mudraService.getYogaNidrasBenefits();

        let list = [];

        if (Array.isArray(response?.data)) {
          list = response.data;
        } else if (Array.isArray(response?.data?.data)) {
          list = response.data.data;
        } else if (Array.isArray(response)) {
          list = response;
        }

        if (!active) return;

        if (list.length > 0) {
          const mapped = list.map((item, index) => {
            const defaultCard =
              fallbackBenefits[index % fallbackBenefits.length];

            const title =
              item.Name || item.name || defaultCard.title;

            const titleKey = title.trim().toLowerCase();

            const meta =
              YOGA_BENEFIT_METADATA[titleKey] || {
                icon: defaultCard.icon,
                color: defaultCard.color,
              };

            return {
              id: item.id,
              documentId: item.documentId,
              title,
              description:
                item.Description ||
                item.description ||
                defaultCard.description,
              cardBg:
                item.CardBg ||
                item.cardBg ||
                defaultCard.cardBg,
              icon: meta.icon,
              color: meta.color,
            };
          });

          setBenefitsList(mapped);
        } else {
          setBenefitsList(fallbackBenefits);
        }
      } catch (error) {
        console.warn(
          "Failed to fetch Yoga Nidra benefits:",
          error
        );

        if (active) {
          setBenefitsList(fallbackBenefits);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchYogaBenefits();

    return () => {
      active = false;
    };
  }, []);

  const displayItems =
    benefitsList.length > 0
      ? benefitsList.slice(0, 6)
      : fallbackBenefits;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <Section
      sx={{
        backgroundColor: dark ? "#111827" : "#ffffff",
        py: {
          xs: 6,
          sm: 8,
          md: 10,
          lg: 12,
        },
        overflow: "hidden",
      }}
    >
      <Box ref={sectionRef}>
        <SiteContainer>
          {/* SECTION HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.6 }}
          >
            <Typography
              sx={{
                textAlign: "center",
                fontFamily:
                  "Raleway, var(--font-redhat), sans-serif",
                fontWeight: 700,
                fontSize: {
                  xs: "12px",
                  sm: "13px",
                  md: "18px",
                },
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                mb: 1,
                color: dark ? "#ffffff" : "#0F0F0F99",
              }}
            >
              Benefits of Yoga Nidra
            </Typography>

            <SectionHeader
              title="Deep Rest. Lasting Benefits."
              titleClassName={typography.sectionHeading}
              align="center"
              titleColor={textColor}
              subtitleColor={dark ? "#9ca3af" : "#0F0F0FCC"}
              sx={{
                mb: {
                  xs: 4,
                  sm: 5,
                  md: 6,
                },
                "& h2": {
                  color: `${textColor} !important`,
                  fontWeight: "500 !important",
                },
                "& p": {
                  color: `${
                    dark ? "#9ca3af" : "#0F0F0FCC"
                  } !important`,
                  fontFamily:
                    '"SF Pro Display", sans-serif !important',
                  fontWeight: "500 !important",
                },
              }}
            />
          </motion.div>

          {/* LOADING SKELETON */}

          {loading ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(6, minmax(0, 1fr))",
                },
                gap: {
                  xs: 1.5,
                  sm: 1.5,
                },
              }}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <Box
                  key={index}
                  className="yoga-benefit-skeleton"
                  sx={{
                    borderRadius: "9px",
                    backgroundColor: dark
                      ? "#1f2937"
                      : fallbackBenefits[index].cardBg,
                    p: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 62,
                      height: 62,
                      borderRadius: "50%",
                      backgroundColor: "#ffffff",
                    }}
                  />

                  <Box
                    sx={{
                      width: "75%",
                      height: 13,
                      borderRadius: 2,
                      backgroundColor: dark
                        ? "#374151"
                        : "#ffffff80",
                    }}
                  />

                  <Box
                    sx={{
                      width: "90%",
                      height: 9,
                      borderRadius: 2,
                      backgroundColor: dark
                        ? "#374151"
                        : "#ffffff80",
                    }}
                  />
                </Box>
              ))}
            </Box>
          ) : (
            /* BENEFITS CARDS */

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="yoga-benefits-grid"
            >
              {displayItems.map((item, index) => (
                <motion.div
                  key={item.documentId || item.id || index}
                  variants={cardVariants}
                  style={{
                    height: "100%",
                    minWidth: 0,
                  }}
                >
                  <BenefitCard
                    item={item}
                    dark={dark}
                    index={index}
                    isInView={isInView}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </SiteContainer>
      </Box>

      {/* RESPONSIVE GRID AND CARD HEIGHTS */}

      <style jsx global>{`
        .yoga-benefits-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: stretch;
          gap: 12px;
        }

        .yoga-benefit-card,
        .yoga-benefit-skeleton {
          min-height: 250px;
        }

        /* SM: 600px - 899px */

        @media (min-width: 600px) {
          .yoga-benefits-grid {
            grid-template-columns: repeat(6, minmax(0, 1fr));
            gap: 8px;
          }

          .yoga-benefit-card,
          .yoga-benefit-skeleton {
            min-height: 155px;
          }

          .yoga-benefit-card {
            padding: 14px 3px 10px !important;
          }

          .yoga-benefit-icon {
            width: 42px !important;
            height: 42px !important;
            min-width: 42px !important;
            min-height: 42px !important;
            margin-bottom: 8px !important;
          }

          .yoga-benefit-icon span {
            font-size: 13px !important;
          }
        }

        /* MD: 900px - 1199px */

        @media (min-width: 900px) {
          .yoga-benefit-card,
          .yoga-benefit-skeleton {
            min-height: 180px;
          }

          .yoga-benefit-card {
            padding: 16px 4px 10px !important;
          }

          .yoga-benefit-icon {
            width: 50px !important;
            height: 50px !important;
            min-width: 50px !important;
            min-height: 50px !important;
            margin-bottom: 8px !important;
          }

          .yoga-benefit-icon span {
            font-size: 15px !important;
          }
        }

        /* LG: 1200px - 1535px */

        @media (min-width: 1200px) {
          .yoga-benefit-card,
          .yoga-benefit-skeleton {
            min-height: 250px;
          }

          .yoga-benefit-icon {
            width: 62px !important;
            height: 62px !important;
            min-width: 62px !important;
            min-height: 62px !important;
          }
        }

        /* XL: 1536px and above */

        @media (min-width: 1536px) {
          .yoga-benefit-card,
          .yoga-benefit-skeleton {
            min-height: 300px;
          }

          .yoga-benefit-icon {
            width: 72.615px !important;
            height: 72.615px !important;
            min-width: 72.615px !important;
            min-height: 72.615px !important;
          }
        }
      `}</style>
    </Section>
  );
}

// ==========================================
// BENEFIT CARD COMPONENT
// ==========================================

function BenefitCard({ item, dark, index, isInView }) {
  const titleChars = (item.title || "").split("");
  const descWords = (item.description || "").split(" ");

  const cardBg = dark
    ? "#1f2937"
    : item.cardBg || "#FFF6BF";

  return (
    <motion.div
      className="yoga-benefit-card"
      whileHover={{
        y: -5,
        scale: 1.02,
        boxShadow: `0 10px 25px ${item.color}25`,
        transition: {
          duration: 0.3,
        },
      }}
      whileTap={{
        scale: 0.98,
      }}
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
        borderRadius: "9px",
        padding: "18px 6px 10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        textAlign: "center",
        backgroundColor: cardBg,
        color: dark ? "#ffffff" : "#0F0F0F",
      }}
    >
      {/* BACKGROUND GLOW */}

      <motion.div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-2xl opacity-10 pointer-events-none"
        style={{
          backgroundColor: item.color,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      />

      {/* ICON CIRCLE */}

      <motion.div
        className="yoga-benefit-icon"
        style={{
          width: "72.615px",
          height: "72.615px",
          minWidth: "72.615px",
          minHeight: "72.615px",
          borderRadius: "43.57px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "8px",
          marginBottom: "8px",
          backgroundColor: "#ffffff",
          flexShrink: 0,
          position: "relative",
        }}
        whileHover={{
          scale: 1.15,
          rotate: 5,
          boxShadow: `0 8px 30px ${item.color}40`,
          transition: {
            duration: 0.3,
          },
        }}
      >
        <span className="text-lg relative z-10 select-none">
          {item.icon}
        </span>

        {/* PULSING RING */}

        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            border: `2px solid ${item.color}30`,
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.15,
          }}
        />
      </motion.div>

      {/* CARD TITLE - CONNECTED TO THEME */}

      <motion.h3
        className={`${typography.benefitsCardTitle} ${spacing.cardTitleMb}`}
        style={{
          color: dark ? "#ffffff" : "#0F0F0F",
        }}
        whileHover={{
          color: item.color,
          scale: 1.05,
          transition: {
            duration: 0.2,
          },
        }}
      >
        {titleChars.map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={titleCharVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            style={{
              display: "inline-block",
            }}
            transition={{
              delay: i * 0.03 + index * 0.06 + 0.3,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h3>

      {/* CARD DESCRIPTION - CONNECTED TO THEME */}

      <motion.p
        className={typography.benefitsCardBody}
        style={{
          color: dark ? "#ffffff" : "#0F0F0F80",
        }}
      >
        {descWords.map((word, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={descWordVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            style={{
              display: "inline-block",
              marginRight: "0.25em",
            }}
            transition={{
              delay: i * 0.04 + index * 0.06 + 0.4,
            }}
          >
            {word}
          </motion.span>
        ))}
      </motion.p>

      {/* FLOATING PARTICLE */}

      <motion.div
        style={{
          position: "absolute",
          width: 4,
          height: 4,
          borderRadius: "50%",
          backgroundColor: item.color,
          right: "15%",
          top: "20%",
          opacity: 0.2,
          pointerEvents: "none",
        }}
        animate={{
          y: [0, -10, 0],
          x: [0, 5, 0],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 4 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      />
    </motion.div>
  );
}
