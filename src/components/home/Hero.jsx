"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";

import { IMAGES } from "../../assets/assets";
import { typography, spacing, btn } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";

// =========================================
// BLOOM TIMING
// =========================================

const EASE = [0.33, 1, 0.68, 1];

const T = {
  glow: 0.1,        // background glow + petals start flying in
  open: 3.0,        // closed bud starts opening (outer petals first)
  flash: 7.0,       // light flash, petals dissolve into the final image
  bloom: 7.2,
  particles: 7.0,
  sparkles: 7.2,
  bubbles: 7.0,
  hand: 8.5,
};

// Petals fly in from every side, settle into a bud, then open outer-to-inner.
// Origin = where every petal meets (bottom centre of the lotus image).
const ORIGIN = "49.6% 74.7%";
const OPEN_EASE = [0.22, 0.9, 0.28, 1.08];
const FLY_EASE = [0.2, 0.8, 0.2, 1];

const LAYERS = [
  {
    key: "innerL",
    image: IMAGES.Petalleftfirst1,
    place: { left: 15.53, top: 17.60, width: 37.73, aspect: "380 / 463", rotate: 7.45, flip: false },
    from: { x: "-44%", y: "-35%", rotate: -140 },
    flyDelay: 0.38,
    closed: { rotate: 30, scale: 0.95 },
    openDelay: 0.62,
  },
  {
    key: "innerR",
    image: IMAGES.Petalrightfirst2,
    place: { left: 46.20, top: 15.70, width: 37.25, aspect: "376 / 481", rotate: -7.27, flip: false },
    from: { x: "44%", y: "-35%", rotate: 140 },
    flyDelay: 0.38,
    closed: { rotate: -30, scale: 0.95 },
    openDelay: 0.62,
  },
  {
    key: "center",
    image: IMAGES.Petal,
    place: { left: 31.04, top: 3.60, width: 37.33, aspect: "401 / 622", rotate: 1.74, flip: false },
    from: { x: "0%", y: "-49%", rotate: 60 },
    flyDelay: 0.56,
    closed: { rotate: 0, scale: 0.86 },
    openDelay: 0.96,
  },
  {
    key: "midL",
    image: IMAGES.Petalleftfirst3,
    place: { left: 2.47, top: 37.36, width: 50.20, aspect: "495 / 332", rotate: 8.63, flip: false },
    from: { x: "-60%", y: "10%", rotate: -160 },
    flyDelay: 0.16,
    closed: { rotate: 54, scale: 0.92 },
    openDelay: 0.31,
  },
  {
    key: "midR",
    image: IMAGES.Petalrightfirst3,
    place: { left: 47.24, top: 36.17, width: 50.15, aspect: "473 / 309", rotate: -5.28, flip: false },
    from: { x: "60%", y: "10%", rotate: 160 },
    flyDelay: 0.16,
    closed: { rotate: -54, scale: 0.92 },
    openDelay: 0.31,
  },
  {
    key: "botL",
    image: IMAGES.Petalrightfirst4,
    place: { left: 11.56, top: 60.62, width: 35.92, aspect: "672 / 371", rotate: -23.47, flip: true },
    from: { x: "-53%", y: "40%", rotate: -200 },
    flyDelay: 0,
    closed: { rotate: 78, scale: 0.9 },
    openDelay: 0,
  },
  {
    key: "botR",
    image: IMAGES.Petalrightfirst4,
    place: { left: 51.89, top: 60.40, width: 36.58, aspect: "672 / 371", rotate: 23.49, flip: false },
    from: { x: "53%", y: "40%", rotate: 200 },
    flyDelay: 0,
    closed: { rotate: -78, scale: 0.9 },
    openDelay: 0,
  },
];

// =========================================
// DECORATIVE PARTICLES
// =========================================

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: 18 + ((i * 37) % 64),
  top: 28 + ((i * 23) % 48),
  size: 3 + (i % 3) * 2,
  delay: T.particles + (i % 7) * 0.4,
  duration: 3 + (i % 4) * 0.7,
  drift: ((i % 5) - 2) * 10,
}));

const SPARKLES = [
  { left: "14%", top: "16%", size: 14, delay: T.sparkles, duration: 2.6 },
  { left: "80%", top: "12%", size: 18, delay: T.sparkles + 0.5, duration: 3.1 },
  { left: "88%", top: "52%", size: 12, delay: T.sparkles + 1.0, duration: 2.8 },
  { left: "8%", top: "58%", size: 12, delay: T.sparkles + 0.8, duration: 3.3 },
  { left: "52%", top: "4%", size: 16, delay: T.sparkles + 0.3, duration: 2.9 },
];

// =========================================
// FLOATING GLASS BUBBLES DATA
// =========================================

const BUBBLES = Array.from({ length: 22 }, (_, i) => ({
  left: 15 + ((i * 17) % 70),
  top: 35 + ((i * 13) % 55),
  size: 8 + (i % 4) * 5,
  drift: (i % 2 === 0 ? 1 : -1) * 25,
  delay: T.bubbles + i * 0.25,
  duration: 5 + (i % 4),
}));

export default function Hero() {
  const router = useRouter();
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  const { dark, textColor } = useTheme();

  // =========================================
  // TEXT ANIMATION VARIANTS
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
        ease: EASE,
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
        ease: EASE,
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
        ease: EASE,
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
                  animate={reduceMotion ? undefined : { scale: [1, 1.2, 1] }}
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
                className="flex flex-nowrap items-center gap-2 sm:gap-4 mb-6 mt-5"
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
                      animate={reduceMotion ? undefined : { x: [0, 5, 0] }}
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

              {/* ================================= */}
              {/* CHECKLIST SECTION - REDUCED HEIGHT */}

              <motion.div
                className="flex flex-row items-stretch justify-between w-full max-w-[600px] mt-2 gap-2 sm:gap-4"
                variants={containerVariants}
              >
                {checklistItems.map(([line1, line2, icon], index) => (
                  <motion.div
                    key={index}
                    variants={checklistItemVariants}
                    className="flex items-center gap-2 relative"
                  >
                    {/* Icon */}
                    <div
                      className="relative w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 xl:w-12 xl:h-12 flex-shrink-0"
                      style={{ color: "#000000" }}
                    >
                      <Image
                        src={icon}
                        alt={line1}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 24px, 32px"
                      />
                    </div>

                    {/* Text Container */}
                    <div
                      className="flex flex-col justify-center text-[8px] sm:text-[10px] md:text-[12px] lg:text-[16px] xl:text-[18px] leading-[120%] font-medium"
                      style={{ color: "#0F0F0FCC" }}
                    >
                      <span className="whitespace-nowrap">{line1}</span>
                      <span className="whitespace-nowrap">{line2}</span>
                    </div>

                    {/* Divider line (except for last item) */}
                    {index < checklistItems.length - 1 && (
                      <div
                        className="absolute right-[-4px] sm:right-[-8px] md:right-[-12px] h-[80%] top-1/2 -translate-y-1/2"
                        style={{ borderRight: "1px solid #00000066" }}
                      />
                    )}
                  </motion.div>
                ))}
              </motion.div>

            </div>
          </motion.div>

          {/* ================================= */}
          {/* RIGHT COLUMN - LOTUS BLOOM */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-end items-center w-full"
          >
            <div className="relative flex justify-center items-center w-full max-w-[200px] sm:max-w-[200px] md:max-w-[500px] lg:max-w-[500px] xl:max-w-[700px]">
              <div
                className="relative w-full aspect-[7/5]"
                style={{ perspective: "1000px" }}
              >

                {/* ================================= */}
                {/* PURPLE BACKGROUND GLOW */}
                {/* ================================= */}

                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={
                    isInView
                      ? { opacity: 0.85, scale: 1 }
                      : { opacity: 0, scale: 0.2 }
                  }
                  transition={{
                    duration: 2.4,
                    delay: T.glow,
                    ease: EASE,
                  }}
                  className="absolute pointer-events-none"
                  style={{
                    left: "14%",
                    top: "6%",
                    width: "72%",
                    height: "88%",
                    zIndex: 0,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(154,133,254,0.45) 0%, rgba(154,133,254,0.18) 45%, rgba(154,133,254,0) 70%)",
                    filter: "blur(18px)",
                  }}
                />

                {/* ================================= */}
                {/* FINAL BLOOM LIGHT */}
                {/* ================================= */}

                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={
                    isInView
                      ? reduceMotion
                        ? { opacity: 0.5 }
                        : { opacity: [0, 0.7, 0.45, 0.7] }
                      : { opacity: 0 }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0.2, delay: T.bloom }
                      : {
                        duration: 4,
                        delay: T.bloom,
                        times: [0, 0.3, 0.65, 1],
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "mirror",
                      }
                  }
                  className="absolute pointer-events-none"
                  style={{
                    left: "20%",
                    top: "10%",
                    width: "60%",
                    height: "80%",
                    zIndex: 0,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(130,100,255,0.55) 0%, rgba(130,100,255,0.2) 50%, rgba(130,100,255,0) 72%)",
                    filter: "blur(24px)",
                  }}
                />

                {/* ================================= */}
                {/* LIGHT RAYS BEHIND THE BLOOM */}
                {/* ================================= */}

                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, rotate: 0 }}
                    animate={
                      isInView
                        ? { opacity: 0.55, rotate: 360 }
                        : { opacity: 0, rotate: 0 }
                    }
                    transition={{
                      opacity: { duration: 3.2, delay: T.bloom },
                      rotate: { duration: 70, ease: "linear", repeat: Infinity },
                    }}
                    className="absolute pointer-events-none"
                    style={{
                      left: "50%",
                      top: "52%",
                      x: "-50%",
                      y: "-50%",
                      width: "95%",
                      aspectRatio: "1 / 1",
                      zIndex: 0,
                      borderRadius: "50%",
                      background:
                        "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.75) 0deg 2.5deg, transparent 2.5deg 15deg)",
                      WebkitMaskImage:
                        "radial-gradient(circle, #000 0%, transparent 60%)",
                      maskImage:
                        "radial-gradient(circle, #000 0%, transparent 60%)",
                    }}
                  />
                )}

                {/* ================================= */}
                {/* LOTUS BLOOM                       */}
                {/* petals fly in -> bud -> open ->   */}
                {/* flash -> final lotus image        */}
                {/* ================================= */}

                <motion.div
                  className="absolute"
                  initial={{ filter: "brightness(1)" }}
                  animate={
                    isInView && !reduceMotion
                      ? { filter: ["brightness(1)", "brightness(1.16)", "brightness(1)"] }
                      : { filter: "brightness(1)" }
                  }
                  transition={{
                    duration: 2.4,
                    delay: T.flash,
                    times: [0, 0.3, 1],
                    ease: "easeOut",
                  }}
                  style={{
                    left: "17%",
                    top: "11%",
                    width: "67%",
                    aspectRatio: "558 / 447",
                    zIndex: 10,
                  }}
                >
                  {LAYERS.map((layer) => (
                    // 1) FLY-IN: comes from off to the side, spinning, small
                    <motion.div
                      key={layer.key}
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ transformOrigin: ORIGIN, willChange: "transform, opacity" }}
                      initial={{
                        opacity: 0,
                        x: layer.from.x,
                        y: layer.from.y,
                        rotate: layer.from.rotate,
                        scale: 0.35,
                      }}
                      animate={
                        isInView
                          ? { opacity: [0, 1, 1], x: "0%", y: "0%", rotate: 0, scale: 1 }
                          : {
                            opacity: 0,
                            x: layer.from.x,
                            y: layer.from.y,
                            rotate: layer.from.rotate,
                            scale: 0.35,
                          }
                      }
                      transition={
                        reduceMotion
                          ? { duration: 0.2 }
                          : {
                            duration: 2.4,
                            delay: T.glow + layer.flyDelay,
                            ease: FLY_EASE,
                            opacity: {
                              duration: 2.4,
                              delay: T.glow + layer.flyDelay,
                              times: [0, 0.55, 1],
                            },
                          }
                      }
                    >
                      {/* 2) BUD -> OPEN, then dissolve into the final image */}
                      <motion.div
                        className="absolute inset-0"
                        style={{ transformOrigin: ORIGIN }}
                        initial={{
                          rotate: layer.closed.rotate,
                          scale: layer.closed.scale,
                          opacity: 1,
                        }}
                        animate={
                          isInView
                            ? { rotate: 0, scale: 1, opacity: 0 }
                            : {
                              rotate: layer.closed.rotate,
                              scale: layer.closed.scale,
                              opacity: 1,
                            }
                        }
                        transition={
                          reduceMotion
                            ? { duration: 0.2 }
                            : {
                              rotate: {
                                duration: 3.0,
                                delay: T.open + layer.openDelay,
                                ease: OPEN_EASE,
                              },
                              scale: {
                                duration: 3.0,
                                delay: T.open + layer.openDelay,
                                ease: OPEN_EASE,
                              },
                              opacity: {
                                duration: 1.2,
                                delay: T.flash + 0.3,
                                ease: "easeInOut",
                              },
                            }
                        }
                      >
                        {/* raw petal file, placed with % left/top/width + rotate */}
                        <div
                          className="absolute"
                          style={{
                            left: `${layer.place.left}%`,
                            top: `${layer.place.top}%`,
                            width: `${layer.place.width}%`,
                            aspectRatio: layer.place.aspect,
                            transform: `rotate(${layer.place.rotate}deg)${layer.place.flip ? " scaleX(-1)" : ""}`,
                          }}
                        >
                          <Image
                            src={layer.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 40vw, 300px"
                            className="object-contain"
                            priority
                          />
                        </div>
                      </motion.div>
                    </motion.div>
                  ))}

                  {/* 3) FINAL IMAGE - fades in during the flash */}
                  <motion.div
                    className="absolute"
                    style={{
                      left: "-23.7%",
                      top: "-14.6%",
                      width: "145.1%",
                      height: "131.4%",
                    }}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{
                      duration: reduceMotion ? 0.2 : 1.2,
                      delay: reduceMotion ? 0 : T.flash + 0.1,
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src={IMAGES.Luminous}
                      alt="Lotus flower in full bloom"
                      fill
                      sizes="(max-width: 768px) 75vw, 580px"
                      className="object-contain"
                      priority
                    />
                  </motion.div>

                </motion.div>

                {/* ================================= */}
                {/* LOTUS LIGHT FLASH */}
                {/* ================================= */}

                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={
                    isInView
                      ? { opacity: [0, 0.95, 0], scale: [0.2, 1.4, 1.9] }
                      : { opacity: 0, scale: 0.2 }
                  }
                  transition={{
                    duration: reduceMotion ? 0.2 : 1.4,
                    delay: reduceMotion ? 0 : T.flash,
                    ease: "easeOut",
                    times: [0, 0.35, 1],
                  }}
                  className="absolute pointer-events-none"
                  style={{
                    left: "34%",
                    top: "58%",
                    width: "32%",
                    aspectRatio: "1 / 1",
                    zIndex: 12,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(190,170,255,0.7) 35%, rgba(154,133,254,0) 70%)",
                    filter: "blur(6px)",
                  }}
                />

                {/* ================================= */}
                {/* FLOATING PARTICLES */}
                {/* ================================= */}

                {!reduceMotion &&
                  PARTICLES.map((p, i) => (
                    <motion.span
                      key={`particle-${i}`}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 0, x: 0 }}
                      animate={
                        isInView
                          ? {
                            opacity: [0, 0.9, 0],
                            y: [0, -70],
                            x: [0, p.drift],
                          }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: p.duration,
                        delay: p.delay,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 0.6,
                      }}
                      className="absolute pointer-events-none"
                      style={{
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        width: p.size,
                        height: p.size,
                        zIndex: 15,
                        borderRadius: "50%",
                        backgroundColor: "#d4c8ff",
                        boxShadow: "0 0 8px 2px rgba(154,133,254,0.8)",
                      }}
                    />
                  ))}

                {/* ================================= */}
                {/* FLOATING GLASS BUBBLES */}
                {/* ================================= */}

                {!reduceMotion &&
                  BUBBLES.map((b, i) => (
                    <motion.span
                      key={`bubble-${i}`}
                      aria-hidden="true"
                      initial={{
                        opacity: 0,
                        y: 30,
                        x: 0,
                        scale: 0.5,
                      }}
                      animate={
                        isInView
                          ? {
                            opacity: [0, 0.8, 0.5, 0],
                            y: [30, -100, -160],
                            x: [0, b.drift, 10],
                            scale: [0.5, 1, 0.8],
                          }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: b.duration,
                        delay: b.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute pointer-events-none"
                      style={{
                        left: `${b.left}%`,
                        top: `${b.top}%`,
                        width: `${b.size}px`,
                        height: `${b.size}px`,
                        borderRadius: "50%",
                        zIndex: 18,
                        background:
                          "radial-gradient(circle at 30% 25%, white, rgba(180,220,255,0.35) 30%, rgba(154,133,254,0.15) 65%, transparent)",
                        border: "1px solid rgba(255,255,255,0.75)",
                        boxShadow:
                          "inset -2px -2px 5px rgba(255,255,255,0.5), 0 0 8px rgba(170,190,255,0.6)",
                      }}
                    />
                  ))}

                {/* ================================= */}
                {/* STAR SPARKLES */}
                {/* ================================= */}

                {!reduceMotion &&
                  SPARKLES.map((s, i) => (
                    <motion.span
                      key={`sparkle-${i}`}
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0, rotate: 0 }}
                      animate={
                        isInView
                          ? {
                            opacity: [0, 1, 0],
                            scale: [0.4, 1.1, 0.4],
                            rotate: [0, 90, 180],
                          }
                          : { opacity: 0, scale: 0 }
                      }
                      transition={{
                        duration: s.duration,
                        delay: s.delay,
                        ease: "easeInOut",
                        repeat: Infinity,
                      }}
                      className="absolute pointer-events-none select-none"
                      style={{
                        left: s.left,
                        top: s.top,
                        fontSize: s.size,
                        lineHeight: 1,
                        zIndex: 15,
                        color: "#b9a8ff",
                        textShadow: "0 0 10px rgba(154,133,254,0.9)",
                      }}
                    >
                      ✦
                    </motion.span>
                  ))}

                {/* ================================= */}
                {/* HAND - APPEARS AFTER BLOOM */}
                {/* ================================= */}

                <motion.div
                  initial={{ opacity: 0, y: 150, scale: 0.85 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 150, scale: 0.85 }
                  }
                  transition={{
                    duration: reduceMotion ? 0.2 : 1.5,
                    delay: reduceMotion ? 0 : T.hand,
                    ease: EASE,
                  }}
                  className="absolute"
                  style={{
                    left: "17%",
                    top: "19%",
                    width: "71.9%",
                    zIndex: 20,
                    transformOrigin: "50% 100%",
                    willChange: "transform, opacity",
                    pointerEvents: "none",
                  }}
                >
                  <Image
                    src={IMAGES.Hand}
                    alt="Hand held in front of the bloomed lotus"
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