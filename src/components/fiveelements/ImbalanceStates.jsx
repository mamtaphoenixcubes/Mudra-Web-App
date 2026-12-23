"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

import { IMAGES } from "../../assets/assets";
import { useTheme } from "../../context/ThemeContext";
import { spacing } from "../../theme/spacing";

const PROBLEMS = [
  {
    title: "Earth Imbalance",
    icon: IMAGES.EarthIcon,
    bg: "#FFF5BD",
    bullets: [
      "Feeling ungrounded",
      "Fatigue",
      "Overthinking",
      "Digestive heaviness",
    ],
  },
  {
    title: "Water Imbalance",
    icon: IMAGES.WaterIcon,
    bg: "#EBCDFB",
    bullets: [
      "Emotional ups and downs",
      "Water retention",
      "Lack of creativity",
      "Joint stiffness",
    ],
  },
  {
    title: "Fire Imbalance",
    icon: IMAGES.FireIcon,
    bg: "#C9EBFA",
    bullets: [
      "Irritability or anger",
      "Acid reflux",
      "Low confidence",
      "Inflammation",
    ],
  },
  {
    title: "Air Imbalance",
    icon: IMAGES.AirIcon,
    bg: "#FAD5E3",
    bullets: [
      "Anxiety",
      "Restlessness",
      "Dry skin",
      "Poor digestion",
    ],
  },
  {
    title: "Space Imbalance",
    icon: IMAGES.SpaceIcon,
    bg: "#E4FBD9",
    bullets: [
      "Disconnection",
      "Lack of purpose",
      "Mental fog",
      "Insomnia",
    ],
  },
];

const titleCharVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: i * 0.025, ease: [0.22, 1, 0.36, 1] },
  }),
};

const bulletVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, delay: 0.15 + i * 0.06 },
  }),
};

function Card({ item, index, isInView, dark }) {
  const titleChars = item.title.split("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="flex h-full w-full cursor-pointer flex-col items-center rounded-[9.74px] border-[0.29px] px-3 pt-4 pb-5 text-center min-h-[290px] md:min-h-[320px]"
      style={{
        backgroundColor: item.bg,
        borderColor: dark ? "#374151" : "#0000001F",
      }}
    >
      {/* White icon circle */}
      <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full bg-white">
        <Image
          src={item.icon}
          alt={item.title}
          width={34}
          height={34}
          className="h-[34px] w-[34px] object-contain"
        />
      </div>

      {/* Title */}
      <motion.h3
        className="mt-3 text-[15px] font-medium leading-5"
        style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
      >
        {titleChars.map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={titleCharVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            style={{ display: "inline-block" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h3>

      {/* Bullets */}
      <ul className="mt-3 w-full text-left text-[13px] leading-[22px]">
        {item.bullets.map((bullet, i) => (
          <motion.li
            key={i}
            custom={i}
            variants={bulletVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex items-start gap-1.5"
            style={{ color: dark ? "#D1D5DB" : "#0F0F0F99" }}
          >
            <span
              className="mt-[7px] inline-block h-[4px] w-[4px] shrink-0 rounded-full"
              style={{ backgroundColor: dark ? "#D1D5DB" : "#0F0F0F80" }}
            />
            <span>{bullet}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function ImbalanceStates() {
  const { dark, textColor } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
    margin: "-50px",
  });

  const letterVariants = {
    hidden: { opacity: 0, y: 20, rotateX: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const charVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { delay: i * 0.03, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const labelChars = "IMBALANCE STATES".split("");
  const headingChars = "Signs of Elemental Imbalance".split("");
  

  return (
    <motion.section
      ref={sectionRef}
      className={`w-full ${spacing.sectionPaddingX} ${spacing.sectionPaddingY}`}
      style={{
        backgroundColor: dark ? "#111827" : "#ffffff",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="absolute -top-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-5"
        style={{ backgroundColor: textColor }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-5"
        style={{ backgroundColor: textColor }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <p
            className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.12em] mb-3"
            style={{ color: dark ? "#ffffff" : "#707070" }}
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
          </p>

          <h2
            className="text-[26px] sm:text-[32px] md:text-[38px] lg:text-[42px] font-medium leading-tight"
            style={{ color: textColor }}
          >
            {headingChars.map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={charVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                style={{ display: "inline-block" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h2>
        </div>

        {/* Desktop 5 columns */}
        <div className="hidden md:grid md:grid-cols-5 gap-5 lg:gap-[32px] items-stretch">
          {PROBLEMS.map((item, i) => (
            <Card key={item.title} item={item} index={i} isInView={isInView} dark={dark} />
          ))}
        </div>

        {/* Mobile 2 columns + centered 5th */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 gap-5">
            {PROBLEMS.slice(0, 4).map((item, i) => (
              <Card key={item.title} item={item} index={i} isInView={isInView} dark={dark} />
            ))}
          </div>
          <div className="flex justify-center mt-5">
            <div className="w-[calc(50%-10px)]">
              <Card item={PROBLEMS[4]} index={4} isInView={isInView} dark={dark} />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}