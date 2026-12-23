"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Clock,
  BarChart2,
  Headphones,
  Play,
  Heart,
  Share2,
  Link2,
  X,
  Check,
} from "lucide-react";
import { IMAGES } from "../../assets/assets";
import { typography, heroImage } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import SiteContainer from "../../common/SiteContainer";

function WhatsAppIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.87 11.87 0 0 0 12.06 0C5.48 0 .13 5.35.13 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.78 1.47h.01c6.58 0 11.93-5.35 11.94-11.93a11.87 11.87 0 0 0-3.48-8.42ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.23-.37a9.9 9.9 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.03c0 5.47-4.45 9.92-9.96 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.06 2.88 1.21 3.08c.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.03 1.79-4.7 4.53-4.7 1.31 0 2.69.24 2.69.24v2.96h-1.52c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.07 24 18.09 24 12.07Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function ShareModal({ open, onClose, title, shareUrl, onShare, onCopy }) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const trackShare = () => {
    onShare?.();
  };

  const handleWhatsApp = () => {
    trackShare();
    const message = `Check out "${title}" on Mudras`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${message}\n${shareUrl}`)}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  const handleFacebook = () => {
    trackShare();
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  const handleInstagram = async () => {
    trackShare();
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
    await copyShareLink();
  };

  const copyShareLink = async () => {
    try {
      await onCopy();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy share link:", error);
    }
  };

  const handleCopy = async () => {
    trackShare();
    await copyShareLink();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="yoga-nidra-share-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close share dialog"
        className="absolute inset-0 h-full w-full"
        style={{ backgroundColor: "rgba(0,0,0,0.38)", backdropFilter: "blur(7px)" }}
      />

      <div className="relative z-10 w-full max-w-[386px] rounded-[17px] bg-white px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="yoga-nidra-share-title" className="text-[18px] font-semibold text-[#182234]">
              Share {title}
            </h2>
            <p className="mt-1 text-[12px] text-[#7D8491]">
              Share this session with your friends
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-[#7B8492]">
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button type="button" onClick={handleWhatsApp} className="flex h-16 items-center gap-3 rounded-[11px] border border-[#E3E6EB] px-3.5 text-left hover:bg-[#FAFAFA]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]"><WhatsAppIcon /></span>
            <span><span className="block text-[13px] font-medium text-[#182234]">WhatsApp</span><span className="block text-[9px] text-[#8A919D]">Share link</span></span>
          </button>
          <button type="button" onClick={handleFacebook} className="flex h-16 items-center gap-3 rounded-[11px] border border-[#E3E6EB] px-3.5 text-left hover:bg-[#FAFAFA]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E4EEFF] text-[#1877F2]"><FacebookIcon /></span>
            <span><span className="block text-[13px] font-medium text-[#182234]">Facebook</span><span className="block text-[9px] text-[#8A919D]">Share link</span></span>
          </button>
          <button type="button" onClick={handleInstagram} className="flex h-16 items-center gap-3 rounded-[11px] border border-[#E3E6EB] px-3.5 text-left hover:bg-[#FAFAFA]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE7F3] text-[#E1306C]"><InstagramIcon /></span>
            <span><span className="block text-[13px] font-medium text-[#182234]">Instagram</span><span className="block text-[9px] text-[#8A919D]">{copied ? "Link copied—paste in Instagram" : "Copy & open"}</span></span>
          </button>
          <button type="button" onClick={handleCopy} className="flex h-16 items-center gap-3 rounded-[11px] border border-[#E3E6EB] px-3.5 text-left hover:bg-[#FAFAFA]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E8FF] text-[#9333EA]">{copied ? <Check size={18} /> : <Link2 size={17} />}</span>
            <span><span className="block text-[13px] font-medium text-[#182234]">{copied ? "Copied!" : "Copy Link"}</span><span className="block text-[9px] text-[#8A919D]">{copied ? "Link copied" : "Copy website URL"}</span></span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function YogaNidraSessionDetailHero({
  category = "Yoga Nidra",
  title = "Deep Sleep Yoga Nidra",
  tags = ["Relaxation", "Restorative", "Rejuvenating"],
  description = "This Yoga Nidra session is designed to guide you into deep rest and relaxation, helping you release stress, calm the mind, and restore energy.",
  duration = "30 min",
  level = "Beginner Friendly",
  audioGuided = true,
  onPlayClick,
  onSaveClick,
  onLikeClick,
  onDownloadClick,
  onShareClick,
  isLiked = false,
  isSaved = false,
  isDownloaded = false,
  imgSrc = null,
  durationpickercard,
}) {
  const { dark, textColor } = useTheme();

  const timerOptions = durationpickercard
    ? [
        {
          label: `${durationpickercard.beginnerDuration} min`,
          value: durationpickercard.beginnerDuration,
          type: "beginner",
        },
        {
          label: `${durationpickercard.intermediateDuration} min`,
          value: durationpickercard.intermediateDuration,
          type: "intermediate",
        },
        {
          label: `${durationpickercard.advancedDuration} min`,
          value: durationpickercard.advancedDuration,
          type: "advanced",
        },
        {
          label: `${durationpickercard.expertDuration} min`,
          value: durationpickercard.expertDuration,
          type: "expert",
        },
      ]
    : [];

  const [selectedTimer, setSelectedTimer] = useState(
    timerOptions[0]?.value ?? null
  );
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.2,
    margin: "-50px",
  });

  /* ---------- animation variants ---------- */
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  const fadeInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const fadeInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const charVariants = {
    hidden: { opacity: 0, y: 20, rotateX: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };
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
  const breadcrumbVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
    },
  };
  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
    },
  };
  const metaVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08 + 0.3, duration: 0.4, ease: "easeOut" },
    }),
  };

  const headingChars = title.split("");
  const descriptionWords = description.split(" ");

  return (
    <motion.section
      ref={sectionRef}
      style={{ backgroundColor: dark ? "#111827" : "#ffffff" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* ✅ Replaced custom spacing with SiteContainer (MUI-based responsive wrapper) */}
      <SiteContainer>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* ── LEFT: Text content ── */}
          <motion.div
            className="flex flex-col items-start order-1 md:order-1"
            variants={fadeInLeft}
          >
            {/* Breadcrumb */}
            <motion.nav
              className="flex items-center gap-2 text-xs md:text-[10px] lg:text-sm mb-4"
              style={{ color: dark ? "#9ca3af" : "#0F0F0F99" }}
              variants={breadcrumbVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.div whileHover={{ x: 2 }}>
                <Link
                  href="/Home"
                  className="hover:text-primary transition-colors cursor-pointer"
                  style={{ color: dark ? "#9ca3af" : "#0F0F0F99" }}
                >
                  Home
                </Link>
              </motion.div>
              <span>&gt;</span>
              <motion.div whileHover={{ x: 2 }}>
                <Link
                  href="/YogaNidraLibrary"
                  className="hover:text-primary transition-colors cursor-pointer"
                  style={{ color: dark ? "#9ca3af" : "#0F0F0F99" }}
                >
                  Yoga Nidra
                </Link>
              </motion.div>
              <span>&gt;</span>
              <motion.span
                style={{ color: dark ? "#ffffff" : "#0F0F0F99" }}
                whileHover={{ scale: 1.02 }}
              >
                {title}
              </motion.span>
            </motion.nav>

            {/* Heading */}
            <motion.h1
              className={`${typography.MainHeading} mb-3`}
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
            </motion.h1>

            {/* Tag pill */}
            <motion.div
              className="text-xs md:text-[10px] lg:text-sm font-medium rounded-full px-4 py-1.5 mb-5"
              style={{
                backgroundColor: textColor + "20",
                color: "#00000080",
              }}
              variants={tagVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{ scale: 1.05 }}
            >
              {tags.join(" • ")}
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-xs md:text-[10px] lg:text-base leading-relaxed mb-6 max-w-xl"
              style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
            >
              {descriptionWords.map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  style={{ display: "inline-block", marginRight: "0.25em" }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>

            {/* Metadata row */}
            <div
              className="flex items-center gap-5 text-xs md:text-[10px] lg:text-sm mb-8"
              style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
            >
              {[
                { icon: Clock, label: duration },
                { icon: BarChart2, label: level },
                ...(audioGuided
                  ? [{ icon: Headphones, label: "Audio Guided" }]
                  : []),
              ].map((item, i) => (
                <motion.span
                  key={i}
                  className="flex items-center gap-1.5"
                  custom={i}
                  variants={metaVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  whileHover={{ scale: 1.05 }}
                >
                  <item.icon
                    size={16}
                    style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
                  />
                  {item.label}
                </motion.span>
              ))}
            </div>

            {/* Timer selector */}
            {timerOptions.length > 0 && (
              <motion.div
                className="mb-6 w-full max-w-xl"
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.5, delay: 0.35 }}
              >
                <p
                  className="text-sm font-medium mb-3"
                  style={{ color: dark ? "#ffffff" : "#0F0F0F" }}
                >
                  Choose your session duration
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {timerOptions.map((option, index) => {
                    const isSelected = selectedTimer === option.value;
                    return (
                      <motion.button
                        key={`${option.type}-${option.value}-${index}`}
                        type="button"
                        onClick={() => setSelectedTimer(option.value)}
                        className="relative rounded-xl px-4 py-3 text-sm font-medium border transition-all"
                        style={{
                          border: `1px solid ${
                            isSelected ? textColor : dark ? "#374151" : "#d1d5db"
                          }`,
                          backgroundColor: isSelected
                            ? textColor
                            : dark
                            ? "#1f2937"
                            : "#ffffff",
                          color: isSelected
                            ? "#ffffff"
                            : dark
                            ? "#ffffff"
                            : "#374151",
                        }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <div className="flex flex-col items-center">
                          <span className="font-semibold">{option.value} min</span>
                          <span className="text-[11px] opacity-70 mt-1">
                            {option.label}
                          </span>
                        </div>
                        {isSelected && (
                          <span
                            className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                            style={{ backgroundColor: "#10b981", color: "#ffffff" }}
                          >
                            ✓
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* CTA */}
            <motion.div
              className="flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.button
                onClick={() => onPlayClick?.(selectedTimer)}
                className="flex items-center gap-2 text-white font-medium text-xs md:text-[10px] lg:text-sm rounded-xl px-5 py-2.5"
                style={{ backgroundColor: textColor }}
                whileHover={{
                  scale: 1.05,
                  opacity: 0.85,
                  boxShadow: `0 4px 20px ${textColor}40`,
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Play size={16} fill="currentColor" />
                Start {selectedTimer} Min Session
              </motion.button>
              <motion.button
                type="button"
                onClick={onLikeClick}
                aria-label={isLiked ? "Unlike Yoga Nidra" : "Like Yoga Nidra"}
                aria-pressed={isLiked}
                className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium md:text-[10px] lg:text-sm"
                style={{
                  borderColor: isLiked ? "#ef4444" : dark ? "#4b5563" : "#d1d5db",
                  color: isLiked ? "#ef4444" : dark ? "#ffffff" : "#374151",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
                Like
              </motion.button>
              <motion.button
                type="button"
                onClick={() => setShareModalOpen(true)}
                aria-label="Share Yoga Nidra"
                className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium md:text-[10px] lg:text-sm"
                style={{
                  borderColor: dark ? "#4b5563" : "#d1d5db",
                  color: dark ? "#ffffff" : "#374151",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 size={16} />
                Share
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Image ── */}
          <motion.div
            className={`${heroImage.wrapper} order-2 md:order-2`}
            variants={fadeInRight}
          >
            <div className="flex justify-center md:justify-end items-center w-full">
              {imgSrc ? (
                <img
                  src={imgSrc}
                  alt={title}
                  className="w-full max-w-[340px] sm:max-w-[450px] md:max-w-[560px] lg:max-w-full object-cover border-2 border-gray-200 rounded-2xl aspect-[3/2]"
                  onError={(e) => {
                    e.target.src =
                      IMAGES.MudraDetailTemplate.src || IMAGES.MudraDetailTemplate;
                  }}
                />
              ) : IMAGES.MudraDetailTemplate ? (
                <Image
                  src={IMAGES.MudraDetailTemplate}
                  alt="Mudras App Preview"
                  width={600}
                  height={420}
                  className="w-full max-w-[340px] sm:max-w-[450px] md:max-w-[560px] lg:max-w-full object-contain border-2 border-gray-200 rounded-2xl"
                  priority
                />
              ) : (
                <div className="w-full max-w-[340px] sm:max-w-[420px] md:max-w-[560px] lg:max-w-full aspect-[4/3] bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-gray-200">
                  <span className="text-gray-400 text-sm">App Preview</span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </SiteContainer>
      <ShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        title={title}
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
        onShare={onShareClick}
        onCopy={async () => {
          const url = window.location.href;
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url);
            return;
          }

          const textarea = document.createElement("textarea");
          textarea.value = url;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          textarea.remove();
        }}
      />
    </motion.section>
  );
}