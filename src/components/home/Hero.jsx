
"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useRouter } from "next/navigation";

import { IMAGES } from "../../assets/assets";
import { typography, spacing, btn } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";

export default function Hero() {
  const router = useRouter();
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  const { dark, textColor } = useTheme();

  // =========================================
  // ANIMATION VARIANTS
  // =========================================

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.2,
      },
    },
  };

  const checklistItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // =========================================
  // CHECKLIST DATA
  // =========================================

  const checklistItems = [
    ["Trusted by", "10K+ users", IMAGES.ShieldTick],
    ["Ancient wisdom", "Modern science", IMAGES.Ancient],
    ["Simple, Practical", "Powerful.", IMAGES.Simple],
  ];

  // =========================================
  // RESPONSIVE LOTUS PETAL DATA
  // XL VALUES PRESERVED FROM YOUR CODE
  // =========================================

  const lotusPetals = [
    // STAGE 2 — SECOND LEFT PETAL
    {
      image: IMAGES.Petalleftfirst2,

      width: {
        xs: "40%",
        sm: "38%",
        md: "37%",
        lg: "36%",
        xl: "36%",
      },

      left: {
        xs: "10%",
        sm: "14%",
        md: "16%",
        lg: "17%",
        xl: "17%",
      },

      top: {
        xs: "22%",
        sm: "22%",
        md: "22%",
        lg: "22%",
        xl: "22%",
      },

      rotate: -1,
      delay: 1.5,
      zIndex: 3,
      motionPath: "M 50% 78% C 45% 70%, 25% 45%, 17% 25%",
    },

    // STAGE 2 — SECOND RIGHT PETAL
    {
      image: IMAGES.Petalrightfirst2,

      width: {
        xs: "40%",
        sm: "38%",
        md: "37%",
        lg: "36%",
        xl: "36%",
      },

      left: {
        xs: "50%",
        sm: "49%",
        md: "48%",
        lg: "48%",
        xl: "48%",
      },

      top: {
        xs: "20%",
        sm: "20%",
        md: "20%",
        lg: "20%",
        xl: "20%",
      },

      rotate: 2,
      delay: 1.5,
      zIndex: 3,
      motionPath: "M 50% 78% C 55% 70%, 75% 45%, 48% 23%",
    },

    // STAGE 3 — FIRST LEFT PETAL
    {
      image: IMAGES.Petalleftfirst1,

      width: {
        xs: "41%",
        sm: "39%",
        md: "38%",
        lg: "37%",
        xl: "37%",
      },

      left: {
        xs: "10%",
        sm: "14%",
        md: "16%",
        lg: "17%",
        xl: "17%",
      },

      top: {
        xs: "23%",
        sm: "23%",
        md: "23%",
        lg: "23%",
        xl: "23%",
      },

      rotate: -20,
      delay: 2.8,
      zIndex: 2,
      motionPath: "M 50% 78% C 40% 55%, 10% 32%, 17% 27%",
    },

    // STAGE 3 — FIRST RIGHT PETAL
    {
      image: IMAGES.Petalrightfirst1,

      width: {
        xs: "41%",
        sm: "39%",
        md: "38%",
        lg: "37%",
        xl: "37%",
      },

      left: {
        xs: "40%",
        sm: "40%",
        md: "40%",
        lg: "40%",
        xl: "38%",
      },

      top: {
        xs: "11%",
        sm: "11%",
        md: "11%",
        lg: "11%",
        xl: "11%",
      },

      rotate: 50,
      delay: 2.8,
      zIndex: 2,
      motionPath: "M 50% 78% C 60% 55%, 90% 32%, 40% 15%",
    },

    // STAGE 4 — LOWER LEFT PETAL
    {
      image: IMAGES.Petalleftfirst3,

      width: {
        xs: "34%",
        sm: "32%",
        md: "31%",
        lg: "30%",
        xl: "30%",
      },

      left: {
        xs: "25%",
        sm: "26%",
        md: "28%",
        lg: "28%",
        xl: "28%",
      },

      top: {
        xs: "75%",
        sm: "69%",
        md: "70%",
        lg: "69%",
        xl: "69%",
      },

      rotate: -40,
      delay: 4.1,
      zIndex: 1,
      motionPath: "M 50% 78% C 42% 80%, 27% 80%, 27% 72%",
    },

    // STAGE 4 — LOWER RIGHT PETAL
    {
      image: IMAGES.Petalrightfirst3,

      width: {
        xs: "34%",
        sm: "32%",
        md: "31%",
        lg: "30%",
        xl: "30%",
      },

      left: {
        xs: "40%",
        sm: "43%",
        md: "41.5%",
        lg: "42.5%",
        xl: "42.5%",
      },

      top: {
        xs: "75%",
        sm: "69%",
        md: "70%",
        lg: "69%",
        xl: "69%",
      },

      rotate: 50,
      delay: 4.1,
      zIndex: 1,
      motionPath: "M 50% 78% C 58% 80%, 74% 80%, 42% 73%",
    },
  ];

  // =========================================
  // HAND ANIMATION TIMING
  // =========================================

  const handDelay = 6.3;

  // =========================================
  // RESPONSIVE CSS
  // =========================================

  const responsiveLotusStyles = `
    /* XS - Mobile */
    @media (max-width: 639px) {
      .lotus-petal {
        width: var(--petal-xs-width) !important;
        left: var(--petal-xs-left) !important;
        top: var(--petal-xs-top) !important;
      }

      .lotus-center {
        width: 43% !important;
        left: 28.5% !important;
      }

      .lotus-hand {
        width: 88% !important;
        left: 6% !important;
        top: 20% !important;
      }
    }

    /* SM - Small tablets / large phones */
    @media (min-width: 640px) and (max-width: 767px) {
      .lotus-petal {
        width: var(--petal-sm-width) !important;
        left: var(--petal-sm-left) !important;
        top: var(--petal-sm-top) !important;
      }

      .lotus-center {
        width: 41% !important;
        left: 29.5% !important;
      }

      .lotus-hand {
        width: 84% !important;
        left: 8% !important;
        top: 18% !important;
      }
    }

    /* MD - Tablet */
    @media (min-width: 768px) and (max-width: 1023px) {
      .lotus-petal {
        width: var(--petal-md-width) !important;
        left: var(--petal-md-left) !important;
        top: var(--petal-md-top) !important;
      }

      .lotus-center {
        width: 40% !important;
        left: 30% !important;
      }

      .lotus-hand {
        width: 81% !important;
        left: 10% !important;
        top: 18% !important;
      }
    }

    /* LG - Laptop */
    @media (min-width: 1024px) and (max-width: 1279px) {
      .lotus-petal {
        width: var(--petal-lg-width) !important;
        left: var(--petal-lg-left) !important;
        top: var(--petal-lg-top) !important;
      }

      .lotus-center {
        width: 39% !important;
        left: 30.5% !important;
      }

      .lotus-hand {
        width: 79% !important;
        left: 12% !important;
        top: 17% !important;
      }
    }
  `;

  // =========================================
  // RENDER
  // =========================================

  return (
    <Section
      className="hero-section"
      sx={{
        backgroundColor: dark ? "#111827" : "#ffffff",
        overflow: "hidden",
      }}
    >
      <style>{responsiveLotusStyles}</style>

      <motion.section
        ref={sectionRef}
        className={`relative ${spacing.sectionPaddingY} ${spacing.heroGap} ${spacing.heroSectionMinH}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <SiteContainer className="grid grid-cols-2 md:grid-cols-2 items-center">

          {/* ================================= */}
          {/* LEFT COLUMN */}
          {/* ================================= */}

          <motion.div
            className={`flex flex-col md:block ${spacing.heroLeftColWb} ${spacing.heroLeftColOffset} relative z-10`}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className={spacing.contentColumn}>

              {/* BADGE */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
                style={{
                  backgroundColor: dark ? "#374151" : "#f3f4f6",
                  border: `1px solid ${dark ? "#4b5563" : "#e5e7eb"}`,
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: textColor }}
                />

                <span
                  className="text-[10px] font-medium"
                  style={{ color: textColor }}
                >
                  ✨ New: Mudra Library v2.0
                </span>
              </motion.div>

              {/* MAIN TITLE */}
              <motion.h1
                className={typography.heroHeading}
                style={{
                  color: textColor,
                  fontFamily:
                    '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
                }}
                variants={itemVariants}
              >
                Balance Within.
                <br />
                Transform Life.
              </motion.h1>

              {/* SUBTITLE */}
              <motion.p
                className="mt-2 mb-2 sm:mt-6 text-[14px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px]"
                style={{
                  width: "100%",
                  maxWidth: "380px",
                  fontFamily:
                    '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
                  fontWeight: 500,
                  // fontSize removed — handled by Tailwind
                  lineHeight: "140%",
                  letterSpacing: "1%",
                  color: dark ? "#9ca3af" : "#0F0F0F",
                }}
                variants={itemVariants}
              >
                Ancient wisdom. Modern life.
                <br />
                Mudras, Yoga Nidra &amp; Elements for
                <br />
                deep balance and lasting well-being
              </motion.p>

              {/* ACTION BUTTONS */}
              <motion.div
                className="flex flex-nowrap items-center gap-2 sm:gap-4 mb-10"
                variants={itemVariants}
              >
                <motion.button
                  type="button"
                  onClick={() => router.push("/PricingMembership")}
                  className={`${btn.primary} relative overflow-hidden group flex-1 min-w-0 max-w-[220px] text-[5px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px]`}
                  style={{
                    height: "46px",
                    backgroundColor: "#9A85FE",
                    borderRadius: "6px",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 8px",
                    boxSizing: "border-box",
                    whiteSpace: "nowrap",
                  }}
                  variants={buttonVariants}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 8px 40px #9A85FE50",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative flex items-center gap-1 sm:gap-2">
                    Start Your Journey

                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      →
                    </motion.span>
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => router.push("/WhatareMudras")}
                  className={`${btn.outline} relative group flex-1 min-w-0 max-w-[220px] text-[5px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px]`}
                  style={{
                    height: "46px",
                    border: "1px solid #0F0F0F",
                    borderRadius: "6px",
                    backgroundColor: "#FFFFFF",
                    color: "#0F0F0F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 8px",
                    boxSizing: "border-box",
                    whiteSpace: "nowrap",
                  }}
                  variants={buttonVariants}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "#FFFFFF",
                    color: "#0F0F0F",
                    borderColor: "#0F0F0F",
                    boxShadow: "0 8px 40px rgba(15, 15, 15, 0.12)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative flex items-center justify-center">
                    Explore How It Works
                  </span>
                </motion.button>
              </motion.div>

              {/* CHECKLIST */}
              <motion.div
                className={`flex flex-row flex-nowrap items-start sm:items-center justify-between ${spacing.checklistGap} ${spacing.checklistMt}`}
                variants={containerVariants}
              >
                {checklistItems.map((item, index) => (
                  <motion.div
                    key={item[0]}
                    className={`flex flex-col sm:flex-row items-center text-center sm:text-left ${spacing.checklistItemGap} flex-1 min-w-0`}
                    variants={checklistItemVariants}
                    whileHover={{
                      scale: 1.05,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <motion.div
                      className="flex items-center justify-center rounded-sm overflow-hidden relative shrink-0 w-8 h-8 sm:w-12 sm:h-12 md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14"
                      style={{
                        backgroundColor: dark ? "#374151" : "#f3f4f6",
                      }}
                      whileHover={{
                        scale: 1.1,
                        rotate: 5,
                        transition: { duration: 0.2 },
                      }}
                    >
                      <motion.div
                        className="relative w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-10 lg:h-10 xl:w-10 xl:h-10"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.3,
                        }}
                      >
                        {item[2] && (
                          <Image
                            src={item[2]}
                            alt={`${item[0]} icon`}
                            fill
                            sizes="(max-width: 639px) 20px, (max-width: 1023px) 32px, 40px"
                            className="object-contain"
                            style={{
                              filter: dark ? "brightness(0) invert(1)" : "none",
                              opacity: 0.9,
                            }}
                          />
                        )}
                      </motion.div>
                    </motion.div>

                    <div className="min-w-0">
                      <motion.p
                        className={`${typography.checklistLabel} text-[6px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] leading-tight`}
                        style={{
                          color: dark ? "#9ca3af" : "#0F0F0FCC",
                        }}
                      >
                        {item[0]}
                      </motion.p>

                      <motion.p
                        className={`${typography.checklistSub} text-[5px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] leading-tight`}
                        style={{
                          color: dark ? "#e5e7eb" : "#0F0F0FCC",
                        }}
                      >
                        {item[1]}
                      </motion.p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* ================================= */}
          {/* RIGHT COLUMN — RESPONSIVE LOTUS */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-end items-center w-full"
          >
            <div
              className="
                relative flex justify-center items-center w-full
                max-w-[200px]
                sm:max-w-[200px]
                md:max-w-[500px]
                lg:max-w-[500px]
                xl:max-w-[700px]
              "
            >
              <div className="relative w-full aspect-[7/5]">

                {/* ================================= */}
                {/* CENTER LOTUS PETAL */}
                {/* ================================= */}

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.6,
                    left: "30.5%",
                    top: "0%",
                  }}
                  animate={
                    isInView
                      ? {
                        opacity: 1,
                        scale: 1,
                        left: "30.5%",
                        top: "-3%",
                      }
                      : {
                        opacity: 0,
                        scale: 0.6,
                        left: "30.5%",
                        top: "2%",
                      }
                  }
                  transition={{
                    duration: 1,
                    delay: 0.2,
                    ease: "easeOut",
                  }}
                  className="absolute lotus-center"
                  style={{
                    width: "39%",
                    zIndex: 10,
                    transformOrigin: "50% 100%",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <Image
                    src={IMAGES.Petal}
                    alt="Center lotus petal"
                    width={500}
                    height={600}
                    sizes="(max-width: 768px) 40vw, 270px"
                    className="w-full h-auto object-contain"
                    priority
                  />
                </motion.div>

                {/* ================================= */}
                {/* LOTUS SIDE AND LOWER PETALS */}
                {/* ================================= */}

                {lotusPetals.map((petal, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      offsetPath: `path("${petal.motionPath}")`,
                      offsetDistance: "0%",
                      offsetRotate: "0deg",
                      scale: 0.6,
                      rotate: 0,
                    }}
                    animate={
                      isInView
                        ? {
                          opacity: 1,
                          offsetDistance: "100%",
                          offsetRotate: "0deg",
                          scale: 1,
                          rotate: petal.rotate,
                        }
                        : {
                          opacity: 0,
                          offsetDistance: "0%",
                          scale: 0.6,
                          rotate: 0,
                        }
                    }
                    transition={{
                      duration: 2,
                      delay: petal.delay,
                      ease: "easeInOut",
                    }}
                    className="absolute lotus-petal"
                    style={{
                      "--petal-xs-width": petal.width.xs,
                      "--petal-xs-left": petal.left.xs,
                      "--petal-xs-top": petal.top.xs,

                      "--petal-sm-width": petal.width.sm,
                      "--petal-sm-left": petal.left.sm,
                      "--petal-sm-top": petal.top.sm,

                      "--petal-md-width": petal.width.md,
                      "--petal-md-left": petal.left.md,
                      "--petal-md-top": petal.top.md,

                      "--petal-lg-width": petal.width.lg,
                      "--petal-lg-left": petal.left.lg,
                      "--petal-lg-top": petal.top.lg,

                      width: petal.width.xl,
                      left: petal.left.xl,
                      top: petal.top.xl,

                      zIndex: petal.zIndex,
                      transformOrigin: "50% 100%",
                      willChange: "transform, offset-distance",
                    }}
                  >
                    <Image
                      src={petal.image}
                      alt={`Lotus petal ${index + 1}`}
                      width={500}
                      height={600}
                      sizes="(max-width: 639px) 40vw, (max-width: 1023px) 35vw, 250px"
                      className="w-full h-auto object-contain"
                    />
                  </motion.div>
                ))}

                {/* ================================= */}
                {/* HAND — APPEARS OVER COMPLETE LOTUS */}
                {/* ================================= */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 150,
                    scale: 0.85,
                  }}
                  animate={
                    isInView
                      ? {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }
                      : {
                        opacity: 0,
                        y: 150,
                        scale: 0.85,
                      }
                  }
                  transition={{
                    duration: 1.5,
                    delay: handDelay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute lotus-hand"
                  style={{
                    width: "79%",
                    left: "12%",
                    top: "17%",
                    zIndex: 20,
                    transformOrigin: "50% 100%",
                    willChange: "transform, opacity",
                    pointerEvents: "none",
                  }}
                >
                  <Image
                    src={IMAGES.Hand}
                    alt="Hand holding the bloomed lotus flower"
                    width={600}
                    height={600}
                    sizes="(max-width: 768px) 55vw, 380px"
                    className="w-full h-auto object-contain"
                  />
                </motion.div>

              </div>
            </div>
          </motion.div>

        </SiteContainer>
      </motion.section>
    </Section>
  );
}
