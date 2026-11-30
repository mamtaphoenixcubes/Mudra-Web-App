"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IMAGES } from "../../assets/assets";
import { card, spacing, typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import SiteContainer from "../../common/SiteContainer";
import { useRouter, useSearchParams } from "next/navigation";


const exploreLinks = [
  {
    title: "Mudras",
    linkLabel: "Explore Mudras",
    href: "/ElementDetailTemplate",
    type: "mudra",
    bg: "bg-[#E3DDFF]",
    image: IMAGES.HastaMudras,
  },
  {
    title: "Yoga Nidra",
    linkLabel: "Explore Yoga Nidra",
    href: "/ElementDetailTemplate",
    type: "yoganidra",
    bg: "bg-[#C8E8F5]",
    image: IMAGES.IconYogaNidra,
  },
  {
    title: "Asanas",
    linkLabel: "Explore Asanas",
    href: "/ElementDetailTemplate",
    type: "asana",
    bg: "bg-[#D4F5D4]",
    image: IMAGES.IconPractice,
  },
  {
    title: "Meditation",
    linkLabel: "Explore Meditation",
    href: "/ElementDetailTemplate",
    type: "meditation",
    bg: "bg-[#F8D4DC]",
    image: IMAGES.Energy,
  },
  {
    title: "Pranayama",
    linkLabel: "Explore Pranayama",
    href: "/ElementDetailTemplate",
    type: "pranayama",
    bg: "bg-[#FCE5C8]",
    image: IMAGES.IconPractice,
  },
  // {
  //   title: "Benefits",
  //   linkLabel: "View Benefits",
  //   href: "/Benefits",
  //   bg: "bg-[#F8D4DC]",
  //   image: IMAGES.Energy,
  // },
  // {
  //   title: "Library",
  //   linkLabel: "View Library",
  //   href: "/BlogLearning",
  //   bg: "bg-[#D4F5D4]",
  //   image: IMAGES.IconPractice,
  // },
];

function ExploreCard({ item, dark, textColor, index, elementTitle }) {
  
  const cardVariants = {
    hidden: { opacity: 0, x: -20, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Pass element title only to Mudras and Yoga Nidra
const shouldPassTitle = [
  "Mudras",
  "Yoga Nidra",
  "Asanas",
  "Meditation",
  "Pranayama",
].includes(item.title);

const href = shouldPassTitle
  ? `${item.href}?title=${encodeURIComponent(elementTitle || "")}&type=${item.type}`
  : item.href;
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{
        y: -4,
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        transition: { duration: 0.2 },
      }}
    >
      <Link
        href={href}
        className={`
          ${item.bg} ${card.radius} ${card.hover}
          ${spacing.cardPadding}
          flex items-center gap-3
          w-full h-full
        `}
      >
        <motion.div
          className={`
            bg-white rounded-full flex items-center justify-center shrink-0
            ${card.benefitsIconBox}
          `}
          style={{
            backgroundColor: dark ? "#ffffff" : "#ffffff",
          }}
          whileHover={{
            scale: 1.1,
            rotate: 5,
            transition: { duration: 0.2 },
          }}
        >
          <Image
            src={item.image}
            alt={item.title}
            width={24}
            height={24}
            className={`${card.benefitsIconInner} object-contain`}
          />
        </motion.div>

        <div className="flex flex-col">
          <motion.h3
            className="text-sm md:text-xs lg:text-base font-semibold"
            style={{ color: textColor }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
          >
            {item.title}
          </motion.h3>
          <motion.span
            className="text-xs md:text-[10px] lg:text-sm"
            style={{ color: dark ? "#000000" : "#4b5563" }}
            whileHover={{
              x: 3,
              transition: { duration: 0.2 },
            }}
          >
            {item.linkLabel} →
          </motion.span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ExploreMore({ title }) {
  const { dark, textColor } = useTheme();
  const searchParams = useSearchParams();
  const sectionRef = useRef(null);
   const type = searchParams.get("type");
   const normalizedType = type?.trim().toLowerCase();

const filteredExploreLinks = exploreLinks.filter(
  (item) => item.type !== normalizedType
);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.05,
    margin: "-50px",
  });

  const charVariants = {
    hidden: { opacity: 0, y: 20, rotateX: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.06,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const headingText = type
  ? `Practices to Balance the ${title} Elements`
  : `${title} Balancing Practices`;
  const headingChars = headingText.split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      className="w-full flex justify-center"
      style={{
        backgroundColor: dark ? "#111827" : "#ffffff",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <SiteContainer>
        {/* Heading - Character by character */}
        <motion.h2
          className={typography.howToPractice.heading}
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
        </motion.h2>

        {/* Divider */}
        <motion.div
          className={typography.howToPractice.dividerWrapper}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.span
            className={typography.whySubscribe.dividerLine}
            style={{ backgroundColor: dark ? "#ffffff" : "#0F0F0F99" }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          />
          <motion.div className={typography.howToPractice.lotusDivider}>
            <Image
              src={IMAGES.Energy}
              alt="Lotus divider"
              width={40}
              height={40}
              className="w-full h-full object-contain"
              style={{
                filter: dark ? "brightness(0.8) invert(1)" : "none",
              }}
            />
          </motion.div>
          <motion.span
            className={typography.whySubscribe.dividerLine}
            style={{ backgroundColor: dark ? "#ffffff" : "#0F0F0F99" }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          />
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
       {filteredExploreLinks.map((item, i) => (
          <ExploreCard
            key={item.type}
            item={item}
            dark={dark}
            textColor={textColor}
            index={i}
            elementTitle={title}
          />
        ))}
        </motion.div>
      </SiteContainer>
    </motion.section>
  );
}