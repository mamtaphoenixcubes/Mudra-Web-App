"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { typography, fontFamily, fontWeight } from "../../theme/typography";
import { spacing } from "../../theme/spacing";
import { IMAGES } from "../../assets/assets";
import { useTheme } from "../../context/ThemeContext";
import SiteContainer from "../../common/SiteContainer";

const EASE = [0.22, 1, 0.36, 1];

const BODY_TEXT =
  "Yoga Nidra is an ancient practice with growing scientific interest. Studies suggest it may help reduce stress, improve sleep, enhance mood and support overall well-being";

const DISCLAIMER_TITLE = "Mudras is not a medical provider";

const DISCLAIMER_BODY =
  "Our content is for educational purposes only and is not a substitute for professional medical advice, diagnosis or treatment.";

const wordVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.4, ease: EASE },
  }),
};

const letterVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.3, ease: EASE },
  }),
};

// Word-by-word reveal. Real spaces are kept, so wrapping stays natural.
function Words({ text, show, start = 0 }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      <motion.span
        className="inline-block"
        custom={start + i * 0.025}
        variants={wordVariants}
        initial="hidden"
        animate={show ? "visible" : "hidden"}
      >
        {word}
      </motion.span>{" "}
    </span>
  ));
}

export default function Research() {
  const { dark, textColor } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const show = reduceMotion || isInView;

  const reveal = (x = 0, y = 0, delay = 0) => ({
    initial: { opacity: 0, x, y },
    animate: show ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y },
    transition: { duration: 0.6, delay, ease: EASE },
  });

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
        <div className="mx-auto w-full max-w-[960px] xl:max-w-[1100px] 2xl:max-w-[1320px]">
          {/* HEADER */}
          <motion.header
            className="text-center mb-6 sm:mb-7 md:mb-8 2xl:mb-12"
            {...reveal(0, -20)}
          >
            <p
              className={`${typography.sectionLabel} uppercase`}
              style={{
                color: dark ? "#e5e7eb" : "#0F0F0F99",
              }}
            >
              Research &amp; Responsible Framing
            </p>

            <h2
              className={`${fontFamily.sfProDisplay} ${fontWeight.medium} mt-2 2xl:mt-3 leading-tight text-balance text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[40px] 2xl:text-[48px]`}
              style={{ color: textColor }}
            >
              Rooted in Tradition. Supported by Research.
            </h2>
          </motion.header>

          {/* TWO COLUMNS: stacked below md */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-7 lg:gap-10 xl:gap-12 2xl:gap-14">
            {/* IMAGE */}
            <motion.div
              className="w-full sm:max-w-[560px] md:max-w-none md:w-[48%] shrink-0"
              {...reveal(-30, 0, 0.2)}
            >
              <div className="group relative w-full aspect-[9/5] rounded-lg 2xl:rounded-xl overflow-hidden">
                <Image
                  src={IMAGES.ResearchYogaNidra}
                  alt="Woman sitting cross-legged by a window at sunset"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 560px, (max-width: 1536px) 45vw, 570px"
                />
              </div>
            </motion.div>

            {/* TEXT + DISCLAIMER */}
            <div className="w-full sm:max-w-[560px] md:max-w-none md:flex-1 min-w-0">
              <p
                className={`${fontFamily.sfProDisplay} ${fontWeight.medium} text-[15px] leading-[1.55] md:text-[14px] lg:text-[16px] lg:leading-[24px] xl:text-[18px] xl:leading-[28px] 2xl:text-[21px] 2xl:leading-[33px] max-w-[500px] xl:max-w-[570px] 2xl:max-w-[680px]`}
                style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
              >
                <Words text={BODY_TEXT} show={show} />
              </p>

              <motion.div
                className="mt-4 md:mt-4 lg:mt-6 2xl:mt-8 flex items-center gap-4 lg:gap-6 rounded-lg 2xl:rounded-xl p-4 lg:px-8 lg:py-4 2xl:px-10 2xl:py-6 max-w-[430px] xl:max-w-[500px] 2xl:max-w-[600px]"
                style={{ backgroundColor: dark ? "#374151" : "#E2DDFF" }}
                {...reveal(30, 0, 0.3)}
              >
                <div className="relative shrink-0 w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16">
                  <Image
                    src={IMAGES.ShieldTick}
                    alt=""
                    fill
                    className="object-contain"
                    sizes="64px"
                  />
                </div>

                <div className="min-w-0">
                  {/* CARD TITLE — letter by letter */}
                  <motion.p
                    className={`${typography.cardTitle} mb-0.5 sm:mb-1`}
                    style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
                  >
                    {DISCLAIMER_TITLE.split("").map((char, i) => (
                      <motion.span
                        key={i}
                        custom={i * 0.02 + 0.6}
                        variants={letterVariants}
                        initial="hidden"
                        animate={show ? "visible" : "hidden"}
                        style={{ display: "inline-block" }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    ))}
                  </motion.p>

                  {/* CARD BODY — word by word */}
                  <motion.p
                    className={typography.cardBody}
                    style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
                  >
                    {DISCLAIMER_BODY.split(" ").map((word, i) => (
                      <motion.span
                        key={i}
                        custom={i * 0.04 + 0.7}
                        variants={wordVariants}
                        initial="hidden"
                        animate={show ? "visible" : "hidden"}
                        style={{
                          display: "inline-block",
                          marginRight: "0.25em",
                        }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}