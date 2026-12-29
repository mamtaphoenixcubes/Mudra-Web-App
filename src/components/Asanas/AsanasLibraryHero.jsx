"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { IMAGES } from "../../assets/assets";
import { typography, spacing, maxW } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";
import LotusBloom from "../../common/LotusBloom";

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

// =========================================
// HERO COMPONENT
// =========================================

export default function AsanasLibraryHero() {
    const sectionRef = useRef(null);

    // Hydration-safe reduced-motion detection:
    // - On server and first client render: mounted = false
    // - After mount: mounted = true, then real reduced-motion value applies
    const [mounted, setMounted] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        setMounted(true);
    }, []);

    const reduceMotion = mounted && prefersReducedMotion;

    const isInView = useInView(sectionRef, {
        once: true,
        amount: 0.3,
    });

    const { dark } = useTheme();

    // Helper: returns a transition, zeroed out when reduced motion is active
    const t = (config) =>
        reduceMotion ? { duration: 0, delay: 0 } : config;

    // =========================================
    // TEXT ANIMATION VARIANTS
    // =========================================

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: t({
                staggerChildren: 0.12,
                delayChildren: 0.2,
            }),
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: t({
                duration: 0.7,
                ease: EASE,
            }),
        },
    };

    const buttonVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: t({
                duration: 0.6,
                ease: EASE,
                delay: 0.2,
            }),
        },
    };

    const checklistItemVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: t({
                duration: 0.6,
                ease: EASE,
            }),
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
            transition: t({
                duration: 0.6,
                ease: EASE,
            }),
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
            transition: t({
                duration: 0.5,
                delay: i * 0.15,
                ease: EASE,
            }),
        }),
    };

    // =========================================
    // INFO CARD CONTENT
    // =========================================

    const cardLines = [
        "This is a preview library",
        "For the full experience with complete asana guides,step-by-step alignment cues, and personalized sequences, try the Mudras App",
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
                transition={t({ duration: 0.6 })}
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
                        transition={t({ duration: 0.6 })}
                        className="col-span-1 flex flex-col items-start justify-center w-full min-w-0"
                    >
                        {/* MAIN TITLE */}

                        <motion.h2
                            className={`${typography.MainHeading} w-full mb-0`}
                            style={{
                                color: dark ? "#B5A5FF" : "#9A85FE",
                            }}
                        >
                            Yoga Asanas Library
                        </motion.h2>

                        {/* HEADING UNDERLINE */}

                        <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: "68px" } : { width: 0 }}
                            transition={t({ duration: 0.6, delay: 0.3 })}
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
                            Move with intention. Align with awareness. Explore a curated
                            library of yoga asanas for every posture, purpose, and level of
                            practice.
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
                            transition={t({ duration: 0.6, delay: 0.4 })}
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
                                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-20 lg:h-20 object-contain"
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

                    <div className="col-span-1 flex justify-center items-center w-full min-w-0">
                        <LotusBloom />
                    </div>

                </SiteContainer>
            </motion.section>
        </Section>
    );
}