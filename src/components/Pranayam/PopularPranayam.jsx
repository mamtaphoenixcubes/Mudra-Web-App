"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IMAGES } from "../../assets/assets";
import useAuthStore from "../../store/useAuthStore";
import SiteContainer from "../../common/SiteContainer";
import { typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

const pastelPalette = [
  "bg-[#FEF9C3]",
  "bg-[#F3E8FF]",
  "bg-[#BFDDF2]",
  "bg-[#FCE7F3]",
  "bg-[#DCFCE7]",
  "bg-[#FEF9C3]",
];

const normalizePranayama = (item, index) => {
  const imageValue =
    item?.introCard?.introCardImage?.url ||
    item?.thumbnail?.url ||
    item?.bannerImage?.url ||
    item?.image?.[0]?.url ||
    item?.imgSrc ||
    IMAGES.YogaNidraImage;

  const imageUrl =
    typeof imageValue === "string"
      ? imageValue
      : imageValue?.src || imageValue?.url || null;

  const resolvedImage = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://192.168.1.14:1337"}${imageUrl}`
    : IMAGES.YogaNidraImage?.src || IMAGES.YogaNidraImage;

  return {
    id: item?.documentId || item?.id,
    title: item?.name || item?.title || "Pranayama",
    duration: item?.duration || "5 min",
    level: item?.level || "Beginner",
    description:
      item?.description ||
      item?.introCard?.introCardText ||
      "A guided breathing practice for focus, calm, and balance.",
    tag:
      item?.intentions?.[0]?.name ||
      item?.categories?.[0]?.Name ||
      item?.tag ||
      "Breath",
    imgSrc: resolvedImage,
    imgAlt: item?.name || item?.title || "Pranayama",
    bg: pastelPalette[index % pastelPalette.length],
  };
};

// ✅ Static pranayama data — fallback if API is empty
const PRANAYAMAS = [
  {
    id: 1,
    title: "Anulom Vilom",
    duration: "5 min",
    level: "Beginner",
    description:
      "Alternate nostril breathing that balances the left and right energy channels, calms the mind, and improves focus.",
    tag: "Balance",
    imgSrc: IMAGES.YogaNidraImage,
    imgAlt: "Anulom Vilom",
    bg: pastelPalette[0],
  },
  {
    id: 2,
    title: "Kapal Bhati",
    duration: "6 min",
    level: "Intermediate",
    description:
      "Skull-shining breath — a forceful exhalation practice that detoxifies the body, energizes the mind, and clears the respiratory tract.",
    tag: "Detox",
    imgSrc: IMAGES.YogaNidraImage,
    imgAlt: "Kapal Bhati",
    bg: pastelPalette[1],
  },
  {
    id: 3,
    title: "Bhastrika",
    duration: "4 min",
    level: "Intermediate",
    description:
      "Bellows breath — rapid, rhythmic inhalation and exhalation that builds heat, expands lung capacity, and boosts vitality.",
    tag: "Energy",
    imgSrc: IMAGES.YogaNidraImage,
    imgAlt: "Bhastrika",
    bg: pastelPalette[2],
  },
  {
    id: 4,
    title: "Bhramari",
    duration: "5 min",
    level: "Beginner",
    description:
      "Humming bee breath — a soothing practice that calms the nervous system, releases tension, and induces mental clarity.",
    tag: "Calm",
    imgSrc: IMAGES.YogaNidraImage,
    imgAlt: "Bhramari",
    bg: pastelPalette[3],
  },
  {
    id: 5,
    title: "Ujjayi",
    duration: "7 min",
    level: "Beginner",
    description:
      "Ocean breath — a gentle, constricted-throat breathing technique that builds internal heat and steadies the flow of prana.",
    tag: "Focus",
    imgSrc: IMAGES.YogaNidraImage,
    imgAlt: "Ujjayi",
    bg: pastelPalette[4],
  },
  {
    id: 6,
    title: "Sitali",
    duration: "4 min",
    level: "Beginner",
    description:
      "Cooling breath — a curled-tongue inhalation that reduces body heat, soothes the mind, and calms emotional turbulence.",
    tag: "Cooling",
    imgSrc: IMAGES.YogaNidraImage,
    imgAlt: "Sitali",
    bg: pastelPalette[5],
  },
];

function PranayamCard({ pranayama }) {
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  const handleCardClick = () => {
    if (!isLoggedIn) {
      router.push("/Login");
      return;
    }

    router.push(`/PranaymSessionDetail?id=${pranayama.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`
        ${pranayama.bg} rounded-2xl p-4 flex flex-row gap-4
        cursor-pointer shadow-2xs transition-transform hover:-translate-y-1 w-full h-full
      `}
    >
      {/* Left: Square thumbnail */}
      <div className="relative shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-gray-100">
        <img
          src={pranayama.imgSrc?.src || pranayama.imgSrc}
          alt={pranayama.imgAlt}
          className="w-full h-full object-cover"
        />

        {/* Duration Badge */}
        <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded-md font-medium leading-none">
          {pranayama.duration}
        </span>
      </div>

      {/* Right Content */}
      <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
        <div>
          <h3
            className={`${typography.benefitTitle} text-gray-900 mb-2 truncate text-left`}
          >
            {pranayama.title}
          </h3>
          <p
            className={`${typography.benefitBody} max-w-[200px] text-gray-500 mb-1.5 text-left`}
          >
            {pranayama.duration} • {pranayama.level}
          </p>
          <p
            className={`${typography.benefitBody} max-w-[200px] text-gray-600 line-clamp-2 text-left`}
          >
            {pranayama.description}
          </p>
        </div>

        {/* Tag Pill */}
        <span className="mt-3 self-start inline-block bg-white text-gray-700 text-xs font-medium px-3 py-1 rounded-full shadow-2xs">
          {pranayama.tag}
        </span>
      </div>
    </div>
  );
}

export default function PopularPranayam({ pranayams = [] }) {
  const router = useRouter();
  const { textColor, dark, isLoaded } = useTheme();

  // ✅ Avoid hydration mismatch: only apply theme colors after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const headingStyle = mounted
    ? { color: textColor, fontWeight: 500, fontStyle: "normal" }
    : { color: "#1f2937", fontWeight: 500, fontStyle: "normal" };

  const subStyle = mounted && dark
    ? { color: "#e5e7eb", fontWeight: 500, fontStyle: "normal" }
    : { color: "#0F0F0FCC", fontWeight: 500, fontStyle: "normal" };

  const displayedPranayams = (
    Array.isArray(pranayams) && pranayams.length > 0 ? pranayams : PRANAYAMAS
  ).map(normalizePranayama);

  const handleViewMore = () => {
    router.push("/Pranayam");
  };

  return (
    <section className="w-full bg-white">
        <SiteContainer>
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2
            className={`${typography.solutionSectionHeading} mb-3`}
            style={headingStyle}
          >
            Popular Pranayama
          </h2>
          <p
            className={`${typography.sectionMb} max-w-2xl mx-auto`}
            style={subStyle}
          >
            Explore the pranayama techniques our community practices most — find
            your breath.
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {displayedPranayams.map((pranayama) => (
            <PranayamCard key={pranayama.id} pranayama={pranayama} />
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <button
            onClick={handleViewMore}
            className={`bg-[#9A85FE] text-white px-8 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-sm cursor-pointer ${typography.btnText}`}
          >
            View More Pranayama
          </button>
        </div>
      </SiteContainer>
    </section>
  );
}