"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "../../assets/assets";
import { typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

const benefits = [
  {
    title: "Reduces Stress",
    description: "Calm the nervous system and promotes relaxation.",
    bg: "bg-problem-1",
    image: IMAGES.Energy,
  },
  {
    title: "Improves Sleep",
    description: "Supports deep, restful sleep and reduces insomnia.",
    bg: "bg-problem-2",
    image: IMAGES.YogaNidra,
  },
  {
    title: "Enhances Focus",
    description: "Improves concentration, memory and mental clarity.",
    bg: "bg-problem-3",
    image: IMAGES.Mind,
  },
  {
    title: "Emotional Balance",
    description: "Helps regulate emotions and supports inner stability.",
    bg: "bg-problem-4",
    image: IMAGES.EmotionalBalance,
  },
  {
    title: "Boosts Immunity",
    description: "Supports the body's natural defence mechanisms.",
    bg: "bg-problem-5",
    image: IMAGES.Holistic,
  },
  {
    title: "Increases Energy",
    description: "Balances energy levels and reduces fatigue.",
    bg: "bg-problem-1",
    image: IMAGES.Increases,
  },
  {
    title: "Supports Healing",
    description: "Aids recovery and promotes overall well-being.",
    bg: "bg-problem-2",
    image: IMAGES.KayaMudras,
  },
];

/* ---------- Card (same sizing as ImbalanceStates Card) ---------- */
function Card({ item, index, dark }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full w-full"
    >
      <div
        className={`
          ${item.bg}
          rounded-2xl
          p-4
          flex flex-col items-center text-center
          w-full h-full
          border
        `}
        style={{
          borderColor: dark ? "#374151" : "#0000001F",
        }}
      >
        {/* White icon circle — same 78px as ImbalanceStates */}
        <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full bg-white">
          <Image
            src={item.image}
            alt={item.title}
            width={34}
            height={34}
            className="h-[34px] w-[34px] object-contain"
          />
        </div>

        {/* Title — same typography.benefitTitle + mt-3 mb-2 */}
        <h3
          className={`${typography.benefitTitle} mt-3 mb-2`}
          style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
        >
          {item.title}
        </h3>

        {/* Body — same typography.benefitBody + max-w-[200px] */}
        <p
          className={`${typography.benefitBody} mx-auto w-full max-w-[200px]`}
          style={{ color: dark ? "#D1D5DB" : "#0F0F0F99" }}
        >
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ---------- Section ---------- */
export default function KeyBenefits() {
  const { dark, textColor } = useTheme();

  return (
    <section
      className="w-full py-12 md:py-16 px-6 sm:px-10 lg:px-16"
      style={{ backgroundColor: dark ? "#111827" : "#ffffff" }}
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* ===== Heading block — identical structure to ImbalanceStates ===== */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Small label */}
          <p
            className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.12em] mb-3"
            style={{ color: dark ? "#ffffff" : "#707070" }}
          >
            KEY BENEFITS
          </p>

          {/* Main heading */}
          <h2
            className="text-[26px] sm:text-[32px] md:text-[38px] lg:text-[42px] font-medium leading-tight"
            style={{ color: textColor }}
          >
            How Mudras Can Support You
          </h2>

          {/* Paragraph */}
          <p
            className="text-[14px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto mt-3"
            style={{ color: dark ? "#e5e7eb" : "#0F0F0FCC" }}
          >
            Experience the potential benefits of consistent mudra practice.
          </p>
        </motion.div>

        {/* ===== Desktop: 7 cards in one row ===== */}
        <div className="hidden md:grid md:grid-cols-7 gap-5 lg:gap-[32px] items-stretch">
          {benefits.map((item, i) => (
            <Card key={item.title} item={item} index={i} dark={dark} />
          ))}
        </div>

        {/* ===== Mobile: 2 columns + centered last card ===== */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 gap-5">
            {benefits.slice(0, 6).map((item, i) => (
              <Card key={item.title} item={item} index={i} dark={dark} />
            ))}
          </div>
          <div className="flex justify-center mt-5">
            <div className="w-[calc(50%-10px)]">
              <Card item={benefits[6]} index={6} dark={dark} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}