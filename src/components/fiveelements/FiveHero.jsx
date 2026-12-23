
"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { IMAGES } from "../../assets/assets";
import { typography, spacing, maxW } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";

// =========================================
// BLOOM TIMING
// =========================================

const EASE = [0.33, 1, 0.68, 1];

const T = {
    glow: 0.1,
    open: 3.0,
    flash: 7.0,
    bloom: 7.2,
    particles: 7.0,
    sparkles: 7.2,
    bubbles: 7.0,
    hand: 8.5,
};

const ORIGIN = "49.6% 74.7%";
const OPEN_EASE = [0.22, 0.9, 0.28, 1.08];
const FLY_EASE = [0.2, 0.8, 0.2, 1];

// =========================================
// LOTUS PETAL LAYERS
// =========================================

const LAYERS = [
    {
        key: "innerL",
        image: IMAGES.Petalleftfirst1,
        place: {
            left: 15.53,
            top: 17.6,
            width: 37.73,
            aspect: "380 / 463",
            rotate: 7.45,
            flip: false,
        },
        from: { x: "-44%", y: "-35%", rotate: -140 },
        flyDelay: 0.38,
        closed: { rotate: 30, scale: 0.95 },
        openDelay: 0.62,
    },
    {
        key: "innerR",
        image: IMAGES.Petalrightfirst2,
        place: {
            left: 46.2,
            top: 15.7,
            width: 37.25,
            aspect: "376 / 481",
            rotate: -7.27,
            flip: false,
        },
        from: { x: "44%", y: "-35%", rotate: 140 },
        flyDelay: 0.38,
        closed: { rotate: -30, scale: 0.95 },
        openDelay: 0.62,
    },
    {
        key: "center",
        image: IMAGES.Petal,
        place: {
            left: 31.04,
            top: 3.6,
            width: 37.33,
            aspect: "401 / 622",
            rotate: 1.74,
            flip: false,
        },
        from: { x: "0%", y: "-49%", rotate: 60 },
        flyDelay: 0.56,
        closed: { rotate: 0, scale: 0.86 },
        openDelay: 0.96,
    },
    {
        key: "midL",
        image: IMAGES.Petalleftfirst3,
        place: {
            left: 2.47,
            top: 37.36,
            width: 50.2,
            aspect: "495 / 332",
            rotate: 8.63,
            flip: false,
        },
        from: { x: "-60%", y: "10%", rotate: -160 },
        flyDelay: 0.16,
        closed: { rotate: 54, scale: 0.92 },
        openDelay: 0.31,
    },
    {
        key: "midR",
        image: IMAGES.Petalrightfirst3,
        place: {
            left: 47.24,
            top: 36.17,
            width: 50.15,
            aspect: "473 / 309",
            rotate: -5.28,
            flip: false,
        },
        from: { x: "60%", y: "10%", rotate: 160 },
        flyDelay: 0.16,
        closed: { rotate: -54, scale: 0.92 },
        openDelay: 0.31,
    },
    {
        key: "botL",
        image: IMAGES.Petalrightfirst4,
        place: {
            left: 11.56,
            top: 60.62,
            width: 35.92,
            aspect: "672 / 371",
            rotate: -23.47,
            flip: true,
        },
        from: { x: "-53%", y: "40%", rotate: -200 },
        flyDelay: 0,
        closed: { rotate: 78, scale: 0.9 },
        openDelay: 0,
    },
    {
        key: "botR",
        image: IMAGES.Petalrightfirst4,
        place: {
            left: 51.89,
            top: 60.4,
            width: 36.58,
            aspect: "672 / 371",
            rotate: 23.49,
            flip: false,
        },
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

// =========================================
// STAR SPARKLES
// =========================================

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

// =========================================
// HERO COMPONENT
// =========================================

export default function Hero() {
    const sectionRef = useRef(null);
    const reduceMotion = useReducedMotion();

    const isInView = useInView(sectionRef, {
        once: true,
        amount: 0.3,
    });

    const { dark } = useTheme();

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
    // ICON ANIMATION
    // =========================================

    const iconVariants = {
        hidden: {
            opacity: 0,
            scale: 0.7,
            rotate: -15,
        },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: {
                duration: 0.6,
                ease: EASE,
            },
        },
    };

    // =========================================
    // CARD TEXT ANIMATION
    // =========================================

    const lineVariants = {
        hidden: {
            opacity: 0,
            y: 15,
        },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                delay: i * 0.15,
                ease: EASE,
            },
        }),
    };

    // =========================================
    // INFO CARD CONTENT
    // =========================================

    const cardLines = [
        "When an element is imbalanced",
        "it shows up es physical, emotional and",
        " mental challenges.",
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
                {/* TWO COLUMN LAYOUT */}

                <SiteContainer className="grid grid-cols-2 items-center gap-x-2 sm:gap-x-6 md:gap-x-10">

                    {/* ================================= */}
                    {/* LEFT COLUMN - TEXT + INFO CARD */}
                    {/* ================================= */}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 20 }
                        }
                        transition={{ duration: 0.6 }}
                        className="col-span-1 flex flex-col items-start justify-center w-full min-w-0"
                    >
                        {/* MAIN TITLE */}

                        <motion.h2
                            className={`${typography.MainHeading} w-full mb-0`}
                            style={{
                                color: dark ? "#B5A5FF" : "#9A85FE",
                            }}
                        >
                            The Five Elements
                        </motion.h2>

                        {/* HEADING UNDERLINE */}

                        <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: "68px" } : { width: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="h-[3px] rounded-full mt-2"
                            style={{
                                backgroundColor: "#9A85FE",
                            }}
                        />

                        {/* DESCRIPTION */}

                        <p
                            className={`${typography.heroBody} ${spacing.maxWHeroBody} mt-3 sm:mt-4 mb-0`}
                            style={{
                                color: dark ? "#EDEFF3" : "#0F0F0F",
                                lineHeight: 1.5,
                            }}
                        >
                            Everything in the universe is composed of five elements. In our body and mind, these elements must stay in balance for health, happiness and harmony.
                        </p>

                        {/* INFO CARD */}

                        <motion.div
                            className={`
                w-full
                ${maxW.yogaNidraCardW}
                mt-4 sm:mt-5
                flex flex-row items-center
                gap-3 sm:gap-5
                px-3 sm:px-5
                py-4
                rounded-md
                relative overflow-hidden
              `}
                            style={{
                                backgroundColor: dark ? "#374151" : "#E3DEFF",
                                minHeight: "108px",
                            }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={
                                isInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 20 }
                            }
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            {/* LOTUS ICON */}

                            <motion.div
                                className="shrink-0 flex items-center justify-center relative z-10"
                                variants={iconVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                            >
                                <Image
                                    src={IMAGES.Energy}
                                    alt="Lotus icon"
                                    width={56}
                                    height={48}
                                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-15 lg:h-15 object-contain"
                                    style={{
                                        filter: dark ? "brightness(0) invert(1)" : "none",
                                    }}
                                />
                            </motion.div>

                            {/* CARD TEXT */}

                            <div className="flex flex-col flex-1 min-w-0 gap-2 relative z-10">
                                {cardLines.map((line, i) => (
                                    <motion.p
                                        key={i}
                                        className={typography.yogaNidraCard}
                                        style={{
                                            color: dark ? "#EDEFF3" : "#0F0F0F",
                                        }}
                                        custom={i}
                                        variants={lineVariants}
                                        initial="hidden"
                                        animate={isInView ? "visible" : "hidden"}
                                    >
                                        {line}
                                    </motion.p>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* ================================= */}
                    {/* RIGHT COLUMN - LOTUS BLOOM */}
                    {/* ================================= */}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="col-span-1 flex justify-center items-center w-full min-w-0"
                    >
                        <div className="relative flex justify-center items-center w-full max-w-[200px] sm:max-w-[300px] md:max-w-[500px] lg:max-w-[500px] xl:max-w-[700px]">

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
                                            rotate: {
                                                duration: 70,
                                                ease: "linear",
                                                repeat: Infinity,
                                            },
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
                                {/* LOTUS BLOOM */}
                                {/* ================================= */}

                                <motion.div
                                    className="absolute"
                                    initial={{ filter: "brightness(1)" }}
                                    animate={
                                        isInView && !reduceMotion
                                            ? {
                                                filter: [
                                                    "brightness(1)",
                                                    "brightness(1.16)",
                                                    "brightness(1)",
                                                ],
                                            }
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
                                        <motion.div
                                            key={layer.key}
                                            aria-hidden="true"
                                            className="absolute inset-0"
                                            style={{
                                                transformOrigin: ORIGIN,
                                                willChange: "transform, opacity",
                                            }}
                                            initial={{
                                                opacity: 0,
                                                x: layer.from.x,
                                                y: layer.from.y,
                                                rotate: layer.from.rotate,
                                                scale: 0.35,
                                            }}
                                            animate={
                                                isInView
                                                    ? {
                                                        opacity: [0, 1, 1],
                                                        x: "0%",
                                                        y: "0%",
                                                        rotate: 0,
                                                        scale: 1,
                                                    }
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
                                            {/* BUD -> OPEN, THEN DISSOLVE */}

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
                                                {/* INDIVIDUAL PETAL IMAGE */}

                                                <div
                                                    className="absolute"
                                                    style={{
                                                        left: `${layer.place.left}%`,
                                                        top: `${layer.place.top}%`,
                                                        width: `${layer.place.width}%`,
                                                        aspectRatio: layer.place.aspect,
                                                        transform: `rotate(${layer.place.rotate}deg)${layer.place.flip ? " scaleX(-1)" : ""
                                                            }`,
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

                                    {/* FINAL LOTUS IMAGE */}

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
                                                boxShadow:
                                                    "0 0 8px 2px rgba(154,133,254,0.8)",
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
