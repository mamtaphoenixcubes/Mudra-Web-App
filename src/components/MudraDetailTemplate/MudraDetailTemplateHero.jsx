"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Heart, Link2, Share2, X } from "lucide-react";

import { IMAGES } from "../../assets/assets";
import { spacing, typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

import Container from "../../common/Container";
import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";

function WhatsAppIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.173-1.289.173-1.413-.074-.124-.272-.223-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function MudraShareModal({ open, onClose, title, shareUrl, onShare }) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const trackShare = () => onShare?.();
  const copyShareLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = shareUrl;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy share link:", error);
    }
  };

  const handleWhatsApp = () => {
    trackShare();
    const text = `Check out ${title} on Mudras`;
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${shareUrl}`)}`, "_blank", "noopener,noreferrer");
    onClose();
  };

  const handleFacebook = () => {
    trackShare();
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank", "noopener,noreferrer");
    onClose();
  };

  const handleInstagram = async () => {
    trackShare();
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
    await copyShareLink();
  };

  const handleCopy = async () => {
    trackShare();
    await copyShareLink();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-labelledby="mudra-share-title">
      <button type="button" onClick={onClose} aria-label="Close share dialog" className="absolute inset-0 h-full w-full" style={{ backgroundColor: "rgba(0,0,0,0.38)", backdropFilter: "blur(7px)", WebkitBackdropFilter: "blur(7px)" }} />
      <div className="relative z-10 w-full max-w-[386px] rounded-[17px] bg-white px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="mudra-share-title" className="truncate text-[18px] font-semibold text-[#182234]">Share {title}</h2>
            <p className="mt-1 text-[12px] text-[#7D8491]">Share this mudra with your friends</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-[#7B8492]"><X size={18} /></button>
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

export default function MudraDetailHero({
  mudra,
  category: propCategory = "Mudras",
  title: propTitle = "Gyan Mudra",
  tags: propTags = ["Mind", "Clarity", "Awareness"],
  description: propDescription = "Gyan Mudra is the mudra of knowledge. It enhances concentration, sharpens memory, and brings clarity of thought. Regular practice helps in calming the mind and improving focus.",
  onPracticeClick,
  onBenefitsClick,
  onLikeClick,
  onShareClick,
  isLiked = false,
}) {
  const IMAGE_BASE_URL =
    process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://192.168.1.14:1337";

  const category = mudra?.categories?.[0]?.Name || propCategory;
  const title = mudra?.name || propTitle;

  const intentionsList = mudra?.intentions?.map((t) => t.name) || [];
  const tags = intentionsList.length > 0 ? intentionsList : propTags;

  const description =
    mudra?.web?.HeroSection?.Description ||
    mudra?.description ||
    propDescription;

  const heroImageUrl = mudra?.web?.HeroSection?.HeroImage?.url
    ? `${IMAGE_BASE_URL}${mudra.web.HeroSection.HeroImage.url}`
    : null;

  const { dark } = useTheme();

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
    margin: "-50px",
  });

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <Section
      className={`mudra-detail-hero w-full py-10 sm:py-12 md:py-16 px-6 sm:px-10 lg:px-16`}
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        backgroundColor: dark ? "#111827" : "#ffffff",
      }}
    >
      <SiteContainer
        sx={{
          width: "100%",
          maxWidth: "1600px",
          py: 0,
        }}
      >
        <Container
          className="mudra-detail-hero-container"
          sx={{
            width: "100%",
            maxWidth: "100%",
            px: 0,
          }}
        >
          <motion.div
            ref={sectionRef}
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
            style={{
              width: "100%",
              maxWidth: "100%",
            }}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* LEFT: Text content */}
            <motion.div
              className="flex flex-col items-start min-w-0"
              variants={fadeInLeft}
            >
              {/* Breadcrumb */}
              <motion.nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs sm:text-sm mb-4 font-normal"
                initial={{ opacity: 0, y: 10 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Link
                  href="/Home"
                  className="hover:text-[#9A85FE] transition-colors cursor-pointer"
                  style={{ color: dark ? "#9ca3af" : "#0F0F0F99" }}
                >
                  Home
                </Link>

                <span
                  className="select-none"
                  style={{ color: dark ? "#4b5563" : "#0F0F0F99" }}
                >
                  &gt;
                </span>

                <Link
                  href="/MudraLibrary"
                  className="hover:text-[#9A85FE] transition-colors cursor-pointer"
                  style={{ color: dark ? "#9ca3af" : "#0F0F0F99" }}
                >
                  Mudras
                </Link>

                <span
                  className="select-none"
                  style={{ color: dark ? "#4b5563" : "#0F0F0F99" }}
                >
                  &gt;
                </span>

                <span
                  className="font-medium"
                  style={{ color: dark ? "#e5e7eb" : "#0F0F0F99" }}
                >
                  {title}
                </span>
              </motion.nav>

              {/* Heading */}
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#9A85FE] tracking-tight mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 15 }
                }
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {title}
              </motion.h1>

              {/* Tag pill badge */}
              <motion.div
                className="inline-flex items-center font-medium text-xs sm:text-sm rounded-full px-4 py-1.5 mb-5"
                style={{
                  backgroundColor: dark ? "#2e1065" : "#EDE9FE",
                  color: "#00000080",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                {tags.join(" • ")}
              </motion.div>

              {/* Description text */}
              <motion.p
                className="text-sm sm:text-base leading-relaxed mb-6 max-w-xl"
                style={{ color: dark ? "#9ca3af" : "#0F0F0F" }}
                initial={{ opacity: 0, y: 10 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {description}
              </motion.p>

              {/* CTA Action Buttons */}
              <motion.div
                className="flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <motion.button
                  onClick={onPracticeClick}
                  className="bg-[#9A85FE] hover:bg-[#8B5CF6] text-white font-medium text-sm rounded-lg px-5 py-2.5 transition-colors shadow-xs"
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  How to Practice
                </motion.button>

                <motion.button
                  onClick={onBenefitsClick}
                  className="font-medium text-sm rounded-lg px-5 py-2.5 transition-colors shadow-2xs border"
                  style={{
                    backgroundColor: dark ? "#1f2937" : "#ffffff",
                    borderColor: dark ? "#374151" : "#e5e7eb",
                    color: dark ? "#e5e7eb" : "#374151",
                  }}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: dark ? "#374151" : "#f9fafb",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Benefits
                </motion.button>

                <motion.button
                  onClick={onLikeClick}
                  className={`flex items-center gap-2 border font-medium text-sm rounded-lg px-4 py-2.5 transition-colors shadow-2xs ${
                    isLiked ? "border-red-200 bg-red-50 text-red-600" : ""
                  }`}
                  style={
                    !isLiked
                      ? {
                          backgroundColor: dark ? "#1f2937" : "#ffffff",
                          borderColor: dark ? "#374151" : "#e5e7eb",
                          color: dark ? "#e5e7eb" : "#374151",
                        }
                      : undefined
                  }
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Heart
                    size={16}
                    fill={isLiked ? "currentColor" : "none"}
                    className={isLiked ? "text-red-500" : ""}
                    style={
                      !isLiked
                        ? { color: dark ? "#9ca3af" : "#6b7280" }
                        : undefined
                    }
                  />
                  <span>{isLiked ? "Liked" : "Like"}</span>
                </motion.button>

                <motion.button
                  onClick={() => setShareModalOpen(true)}
                  type="button"
                  className="flex items-center gap-2 font-medium text-sm rounded-lg px-4 py-2.5 transition-colors shadow-2xs border"
                  style={{
                    backgroundColor: dark ? "#1f2937" : "#ffffff",
                    borderColor: dark ? "#374151" : "#e5e7eb",
                    color: dark ? "#e5e7eb" : "#374151",
                  }}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: dark ? "#374151" : "#f9fafb",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Share2
                    size={16}
                    style={{ color: dark ? "#9ca3af" : "#6b7280" }}
                  />
                  <span>Share</span>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* RIGHT: Hero Photo */}
            <motion.div
              className="w-full flex justify-center md:justify-end min-w-0"
              variants={fadeInRight}
            >
              <motion.div
                className="w-full max-w-[540px] aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border relative"
                style={{
                  width: "100%",
                  borderColor: dark ? "#374151" : "#f3f4f6",
                  backgroundColor: dark ? "#1f2937" : "#f9fafb",
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: dark
                    ? "0 8px 30px rgba(0,0,0,0.3)"
                    : "0 8px 30px rgba(0,0,0,0.08)",
                  transition: { duration: 0.3 },
                }}
              >
                {heroImageUrl ? (
                  <img
                    src={heroImageUrl}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                ) : IMAGES.MudraDetailTemplate ? (
                  <Image
                    src={IMAGES.MudraDetailTemplate}
                    alt={title}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                    priority
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: dark
                        ? "linear-gradient(to bottom right, #1f2937, #2e1065)"
                        : "linear-gradient(to bottom right, #fffbeb, #faf5ff)",
                    }}
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: dark ? "#6b7280" : "#9ca3af" }}
                    >
                      {title}
                    </span>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </Container>
      </SiteContainer>
      <MudraShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        title={title}
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
        onShare={onShareClick}
      />
    </Section>
  );
}