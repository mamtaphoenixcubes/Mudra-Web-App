
"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

import { IMAGES } from "../../assets/assets";
import { spacing, typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

const steps = [
    {
        number: "1.",
        title: "Preparation",
        description: "Get comfortable set your intention and relax.",
        icon: IMAGES.KayaMudras,
        bg: "bg-[#EFE3A8]",
    },
    {
        number: "2.",
        title: "Sankalpa",
        description: "Set a positive intention or solve.",
        icon: IMAGES.ImproveFocus,
        bg: "bg-[#DCC2F2]",
    },
    {
        number: "3.",
        title: "Body Scan",
        description: "Rotate awareness through different parts of the body.",
        icon: IMAGES.Mudras,
        bg: "bg-[#BFDDF2]",
    },
    {
        number: "4.",
        title: "Breath Awareness",
        description: "Observe the natural breath and allow the mind to settle.",
        icon: IMAGES.BreathAwareness,
        bg: "bg-[#EECAD9]",
    },
    {
        number: "5.",
        title: "Visualization",
        description: "Experience guided imagery to create healing shifts.",
        icon: IMAGES.EmotionalBalance,
        bg: "bg-[#D8EBC6]",
    },
    {
        number: "6.",
        title: "Sankalpa Reinforcement",
        description: "Reinforce your Intention at a deeper level.",
        icon: IMAGES.HolisticWellbeing,
        bg: "bg-[#EFE3A8]",
    },
    {
        number: "7.",
        title: "Return",
        description: "Gradually bring awareness back to the present.",
        icon: IMAGES.Return,
        bg: "bg-[#DCC2F2]",
    },
];

export default function StepsOfPractice() {
    const { dark, textColor } = useTheme();
    const sectionRef = useRef(null);

    const isInView = useInView(sectionRef, {
        once: true,
        amount: 0.15,
        margin: "-50px",
    });

    // Label animation
    const letterVariants = {
        hidden: { opacity: 0, y: 20, rotateX: -10 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                delay: i * 0.04,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    // Heading animation
    const charVariants = {
        hidden: { opacity: 0, y: 15, scale: 0.9 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                delay: i * 0.025,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    // Subtitle animation
    const wordVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.04,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    // Step animation
    const stepVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    // Step title animation
    const titleCharVariants = {
        hidden: { opacity: 0, y: 10, scale: 0.8 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                delay: i * 0.03,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    // Description animation
    const descWordVariants = {
        hidden: { opacity: 0, y: 8 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.04,
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    // Connector animation
    const connectorVariants = {
        hidden: {
            scaleX: 0,
            opacity: 0,
        },
        visible: {
            scaleX: 1,
            opacity: 1,
            transition: {
                duration: 0.6,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    const labelText = "TYPE OF MUDRAS";
    const labelChars = labelText.split("");

    const headingText = "A Simple Yet Powerful Practice";
    const headingChars = headingText.split("");

    const subtitleText =
        "Yoga Nidra follows a systematic process to guide you into deep conscious relaxation,";

    const subtitleWords = subtitleText.split(" ");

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
            <div className={`${spacing.container} relative z-10`}>

                {/* Heading block */}
                <div className={`text-center ${spacing.headingBlockMb}`}>

                    {/* Section label */}
                    <motion.p
                        className={typography.sectionLabel}
                        style={{
                            textAlign: "center",
                            fontFamily: "Raleway, var(--font-redhat), sans-serif",
                            fontWeight: 700,
                            fontSize: "clamp(12px, 1.2vw, 18px)",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 5,
                            marginTop: "-16px",
                            color: dark ? "#e5e7eb" : "#0F0F0F99",
                        }}
                    >
                        {labelChars.map((char, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={letterVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                style={{ display: "inline-block" }}
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </motion.p>

                    {/* Main heading */}
                    <motion.h2
                        className={`${typography.solutionSectionHeading} mb-3`}
                        style={{
                            color: textColor,
                            fontWeight: 500,
                            fontStyle: "normal",
                        }}
                    >
                        {headingChars.map((char, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={charVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                style={{ display: "inline-block" }}
                                transition={{
                                    delay: i * 0.025 + 0.2,
                                }}
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className={`${typography.sectionMb} max-w-9xl mx-auto`}
                        style={{
                            color: dark ? "#e5e7eb" : "#0F0F0FCC",
                            fontWeight: 500,
                            fontStyle: "normal",
                        }}
                    >
                        {subtitleWords.map((word, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={wordVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                style={{
                                    display: "inline-block",
                                    marginRight: "0.25em",
                                }}
                                transition={{
                                    delay: i * 0.04 + 0.4,
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </motion.p>
                </div>

                {/* Steps timeline */}
                <div
                    className="
                        w-full
                        overflow-x-auto
                        overflow-y-hidden
                        md:overflow-visible
                        [scrollbar-width:none]
                        [&::-webkit-scrollbar]:hidden
                    "
                >
                    <div
                        className="
                            flex
                            flex-row
                            items-start
                            w-max
                            min-w-full
                            md:w-full
                        "
                    >
                        {steps.map((step, i) => {
                            const titleParts = step.title.split(" ");
                            const descWords = step.description.split(" ");

                            return (
                                <motion.div
                                    key={step.number}
                                    className="
                                        relative
                                        flex
                                        flex-col
                                        items-center
                                        flex-none
                                        w-[116px]
                                        md:flex-1
                                        md:w-0
                                        md:min-w-0
                                    "
                                    variants={stepVariants}
                                    initial="hidden"
                                    animate={isInView ? "visible" : "hidden"}
                                    transition={{
                                        delay: i * 0.08,
                                    }}
                                    whileHover={{
                                        y: -5,
                                        transition: { duration: 0.3 },
                                    }}
                                >
                                    {/* Dashed connector */}
                                    {i < steps.length - 1 && (
                                        <motion.div
                                            className="
                                                absolute
                                                top-[25px]
                                                sm:top-[29.6px]
                                                md:top-[29.5px]
                                                xl:top-[44.6px]

                                                left-[calc(50%+33px)]
                                                sm:left-[calc(50%+37.6px)]
                                                md:left-[calc(50%+37.5px)]
                                                xl:left-[calc(50%+52.6px)]

                                                w-[calc(100%-66px)]
                                                sm:w-[calc(100%-75.2px)]
                                                md:w-[calc(100%-75px)]
                                                xl:w-[calc(100%-105.2px)]

                                                h-0
                                                z-0
                                                pointer-events-none
                                            "
                                            variants={connectorVariants}
                                            initial="hidden"
                                            animate={isInView ? "visible" : "hidden"}
                                            transition={{
                                                delay: i * 0.08 + 0.3,
                                            }}
                                            style={{
                                                transformOrigin: "left center",
                                            }}
                                        >
                                            <div
                                                className="w-full"
                                                style={{
                                                    borderTop: `1px dashed ${
                                                        dark ? "#4B5563" : "#00000066"
                                                    }`,
                                                }}
                                            />
                                        </motion.div>
                                    )}

                                    {/* Step content */}
                                    <div
                                        className="
                                            relative
                                            z-10
                                            flex
                                            flex-col
                                            items-center
                                            text-center
                                            w-full
                                            min-w-0
                                            px-1
                                            md:px-1
                                            lg:px-2
                                        "
                                    >
                                        {/* Circular icon */}
                                        <motion.div
                                            className={`
                                                ${step.bg}
                                                w-[50px]
                                                h-[50px]
                                                sm:w-[59.207px]
                                                sm:h-[59.207px]
                                                md:w-[59px]
                                                md:h-[59px]
                                                lg:w-[59px]
                                                lg:h-[59px]
                                                xl:w-[89.207px]
                                                xl:h-[89.207px]
                                                2xl:w-[89.207px]
                                                2xl:h-[89.207px]
                                                rounded-full
                                                shrink-0
                                                mb-2
                                                flex
                                                items-center
                                                justify-center
                                                relative
                                                z-10
                                            `}
                                            whileHover={{
                                                scale: 1.15,
                                                rotate: 5,
                                                transition: { duration: 0.3 },
                                            }}
                                        >
                                            <Image
                                                src={step.icon}
                                                alt={`${step.title} icon`}
                                                width={47}
                                                height={47}
                                                className="
                                                    w-[26.64px]
                                                    h-[26.65px]
                                                    sm:w-[31px]
                                                    sm:h-[31px]
                                                    md:w-[26px]
                                                    md:h-[26px]
                                                    lg:w-[31px]
                                                    lg:h-[31px]
                                                    xl:w-[46.64px]
                                                    xl:h-[46.65px]
                                                    2xl:w-[46.64px]
                                                    2xl:h-[46.65px]
                                                    object-contain
                                                    relative
                                                    z-10
                                                "
                                            />

                                            {/* Pulsing ring */}
                                            <motion.div
                                                className="
                                                    absolute
                                                    inset-0
                                                    rounded-full
                                                    pointer-events-none
                                                "
                                                style={{
                                                    border: `2px solid ${
                                                        dark ? "#9CA3AF" : "#00000020"
                                                    }`,
                                                }}
                                                animate={{
                                                    scale: [1, 1.3, 1],
                                                    opacity: [0.3, 0, 0.3],
                                                }}
                                                transition={{
                                                    duration: 2.5,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                    delay: i * 0.15,
                                                }}
                                            />
                                        </motion.div>

                                        {/* Step title */}
                                        <motion.p
                                            className={`
                                                ${typography.benefitTitle}
                                                mb-2
                                                w-full
                                                flex
                                                flex-wrap
                                                items-start
                                                justify-center
                                                content-start
                                                text-center
                                                leading-tight
                                            `}
                                            style={{
                                                color: dark ? "#F9FAFB" : "#0F0F0FCC",
                                            }}
                                        >
                                            <span>{step.number}</span>{" "}

                                            {titleParts.map((word, idx) => (
                                                <motion.span
                                                    key={idx}
                                                    custom={idx}
                                                    variants={titleCharVariants}
                                                    initial="hidden"
                                                    animate={isInView ? "visible" : "hidden"}
                                                    style={{
                                                        display: "inline-block",
                                                        marginRight: "0.15em",
                                                    }}
                                                    transition={{
                                                        delay: idx * 0.03 + i * 0.08 + 0.3,
                                                    }}
                                                >
                                                    {word}
                                                </motion.span>
                                            ))}
                                        </motion.p>

                                        {/* Step description */}
                                        <motion.p
                                            className={`${typography.benefitBody} text-center`}
                                            style={{
                                                color: dark ? "#D1D5DB" : "#0F0F0F80",
                                            }}
                                        >
                                            {descWords.map((word, idx) => (
                                                <motion.span
                                                    key={idx}
                                                    custom={idx}
                                                    variants={descWordVariants}
                                                    initial="hidden"
                                                    animate={isInView ? "visible" : "hidden"}
                                                    style={{
                                                        display: "inline-block",
                                                        marginRight: "0.25em",
                                                    }}
                                                    transition={{
                                                        delay: idx * 0.04 + i * 0.08 + 0.4,
                                                    }}
                                                >
                                                    {word}
                                                </motion.span>
                                            ))}
                                        </motion.p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.section>
    );
}
