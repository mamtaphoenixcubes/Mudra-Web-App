"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Typography from "@mui/material/Typography";
import { useRouter, useSearchParams } from "next/navigation";
import { IMAGES } from "../../assets/assets";
import { mudraService, combinedBenefitService } from "../../services/apiService";
import { useAuthStore } from "../../store/useAuthStore";
import SiteContainer from "../../common/SiteContainer";
import { typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";

const SF_PRO =
  '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", sans-serif';

const IMAGE_BASE_URL =
  process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://192.168.1.14:1337";

const CATEGORIES = [
  "All Categories",
  "Mind",
  "Energy",
  "Detox",
  "Healing",
  "Emotional",
];
const ELEMENTS = ["All Elements", "Space", "Earth", "Air", "Fire", "Water"];
const SORT_OPTIONS = ["Sort By", "Newest", "Oldest", "A–Z", "Z–A"];

// ── Icons ──────────────────────────────────────────────────────
const ChevronDown = () => (
  <svg
    className="w-4 h-4 text-gray-400 pointer-events-none"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 7.5l5 5 5-5" />
  </svg>
);

const SearchIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const ArrowRight = () => (
  <svg
    className="w-3.5 h-3.5 ml-1"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export default function PopularMudras() {
  const { dark, textColor } = useTheme();
  const searchParams = useSearchParams();
  const elementParam = searchParams.get("element");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });
  const { user } = useAuthStore();
  const profileDocId = user?.id || user?.profileDocId || (typeof user?.id === "string" && user.id.length > 5 ? user.id : null) || "";

  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  const [mudrasList, setMudrasList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categoriesList, setCategoriesList] = useState(CATEGORIES);
  const [benefitsList, setBenefitsList] = useState(["All Benefits"]);
  const [combinedBenefits, setCombinedBenefits] = useState([]);
  const [elementsList, setElementsList] = useState(ELEMENTS);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [benefit, setBenefit] = useState("All Benefits");
  const [element, setElement] = useState("All Elements");
  const [sortBy, setSortBy] = useState("Sort By");

  const CARD_COLORS = [
    "bg-[#FEF9C3]",
    "bg-[#F3E8FF]",
    "bg-[#BFDDF2]",
    "bg-[#FCE7F3]",
    "bg-[#DCFCE7]",
  ];

  useEffect(() => {
    if (elementParam) {
      const formatted =
        elementParam.charAt(0).toUpperCase() +
        elementParam.slice(1).toLowerCase();
      setElement(formatted);
    }
  }, [elementParam]);

  useEffect(() => {
    const fetchCombinedBenefits = async () => {
      try {
        const response =
          await combinedBenefitService.getCombinedBenefits();

        if (response?.success && Array.isArray(response.data)) {
          // Only get Mudra benefits
          const mudraBenefits = response.data.filter(
            (item) => item.type === "MUDRA"
          );

          setCombinedBenefits(mudraBenefits);

          setBenefitsList([
            "All Benefits",
            ...mudraBenefits.map((item) => item.title),
          ]);
        }
      } catch (error) {
        console.error("Error fetching combined benefits:", error);
      }
    };

    fetchCombinedBenefits();
  }, []);

  useEffect(() => {
    async function fetchMudras() {
      setIsLoading(true);

      try {
        const elementFilter =
          element !== "All Elements" ? element : null;

        const sortQuery =
          sortBy === "Newest"
            ? "createdAt:desc"
            : sortBy === "Oldest"
              ? "createdAt:asc"
              : sortBy === "A–Z"
                ? "name:asc"
                : sortBy === "Z–A"
                  ? "name:desc"
                  : null;

        const json = await mudraService.getAllMudras(
          profileDocId,
          elementFilter,
          sortQuery ? { sort: sortQuery } : {}
        );

        let rawList = [];

        if (json && Array.isArray(json)) {
          rawList = json;
        } else if (json && json.success && Array.isArray(json.data)) {
          rawList = json.data;
        } else if (
          json &&
          json.success &&
          json.data &&
          Array.isArray(json.data.data)
        ) {
          rawList = json.data.data;
        } else if (json && Array.isArray(json.data)) {
          rawList = json.data;
        }

        const mapped = rawList.map((item, idx) => {
          const firstCategory = item.categories?.[0];
          const categoryName = firstCategory?.Name || "Healing";

          // Get all benefits from web.Benefits
          const mudraBenefits = Array.isArray(item.web?.Benefits)
            ? item.web.Benefits
            : [];

          const benefitNames = mudraBenefits
            .map((benefit) => benefit.title)
            .filter(Boolean);

          const elementVal = item.element || "Earth";

          let iconUrl = null;

          if (item.web?.IntroCardWeb?.IntrocardImage?.url) {
            iconUrl = `${IMAGE_BASE_URL}${item.web.IntroCardWeb.IntrocardImage.url}`;
          } else if (item.thumbnail?.url) {
            iconUrl = `${IMAGE_BASE_URL}${item.thumbnail.url}`;
          } else if (item.image?.url) {
            iconUrl = `${IMAGE_BASE_URL}${item.image.url}`;
          } else if (Array.isArray(item.image) && item.image[0]?.url) {
            iconUrl = `${IMAGE_BASE_URL}${item.image[0].url}`;
          }

          const imgKey = item.name
            ? item.name
              .toLowerCase()
              .replace(/\s+mudra/g, "Mudra")
              .replace(/\s+/g, "")
            : "";

          return {
            id: item.documentId || item.id,
            name: item.name,
            elements: `${categoryName} • ${elementVal}`,
            desc:
              item.web?.IntroCardWeb?.Description ||
              item.description ||
              "",
            bg: CARD_COLORS[idx % CARD_COLORS.length],
            imgKey,
            category: categoryName,
            benefits: benefitNames,
            element: elementVal,
            createdAt:
              item.createdAt ||
              item.publishedAt ||
              item.created_at ||
              item.id,
            iconUrl,
            isRemote: !!iconUrl,
          };
        });

        setMudrasList(mapped);

        const uniqueCategories = [
          "All Categories",
          ...new Set(mapped.map((m) => m.category).filter(Boolean)),
        ];

        setCategoriesList(uniqueCategories);
        setElementsList(ELEMENTS);
      } catch (err) {
        console.warn("Error fetching mudras:", err);
        setMudrasList([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMudras();
  }, [element, sortBy]);

  const filtered = mudrasList
    .filter((m) => {
      const q = search.toLowerCase();
      if (
        q &&
        !m.name.toLowerCase().includes(q) &&
        !m.desc.toLowerCase().includes(q)
      )
        return false;
      if (category !== "All Categories" && m.category !== category)
        return false;
      if (
        benefit !== "All Benefits" &&
        !m.benefits.includes(benefit)
      )
        return false;
      if (element !== "All Elements" && m.element !== element)
        return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "A–Z") return a.name.localeCompare(b.name);
      if (sortBy === "Z–A") return b.name.localeCompare(a.name);
      if (sortBy === "Newest") {
        const timeA = a.createdAt
          ? new Date(a.createdAt).getTime()
          : typeof a.id === "number"
            ? a.id
            : 0;
        const timeB = b.createdAt
          ? new Date(b.createdAt).getTime()
          : typeof b.id === "number"
            ? b.id
            : 0;
        return timeB - timeA;
      }
      if (sortBy === "Oldest") {
        const timeA = a.createdAt
          ? new Date(a.createdAt).getTime()
          : typeof a.id === "number"
            ? a.id
            : 0;
        const timeB = b.createdAt
          ? new Date(b.createdAt).getTime()
          : typeof b.id === "number"
            ? b.id
            : 0;
        return timeA - timeB;
      }
      return 0;
    });

  const handleCardClick = (id) => {
    if (!isLoggedIn) {
      router.push(`/Login?redirectTo=/MudraDetailTemplate?id=${id}`);
    } else {
      router.push(`/MudraDetailTemplate?id=${id}`);
    }
  };

  return (
    <section ref={sectionRef} className="w-full bg-white">
      <SiteContainer>
        {/* ── 1. FILTER BAR ── */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 items-center pb-10 ${typography.sectionMb}`}>
          {/* Search Box */}
          <div className="relative w-full">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search mudras..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-xs sm:text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#9A85FE]/30 shadow-sm"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative w-full">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="appearance-none w-full bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#9A85FE]/30 cursor-pointer shadow-sm"
            >
              {categoriesList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <ChevronDown />
            </div>
          </div>

          {/* Benefit Dropdown */}
          <div className="relative w-full">
            <select
              value={benefit}
              onChange={(e) => setBenefit(e.target.value)}
              className="appearance-none w-full bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#9A85FE]/30 cursor-pointer shadow-sm"
            >
              {benefitsList.map((b, index) => (
                <option key={`${b}-${index}`} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <ChevronDown />
            </div>
          </div>

          {/* Element Dropdown */}
          <div className="relative w-full">
            <select
              value={element}
              onChange={(e) => setElement(e.target.value)}
              className="appearance-none w-full bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#9A85FE]/30 cursor-pointer shadow-sm"
            >
              {elementsList.map((el) => (
                <option key={el} value={el}>
                  {el}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <ChevronDown />
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none w-full bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#9A85FE]/30 cursor-pointer shadow-sm"
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <ChevronDown />
            </div>
          </div>
        </div>

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          {/* Main Heading */}
          <h2
            className={`${typography.solutionSectionHeading} mb-3`}
            style={{
              color: textColor,
              fontWeight: 500,
              fontStyle: "normal",
            }}
          >
            Popular Mudras
          </h2>

          {/* Subtitle */}
          <p
            className={`${typography.sectionMb} max-w-2xl mx-auto`}
            style={{
              color: dark ? "#e5e7eb" : "#0F0F0FCC",
              fontFamily: SF_PRO,
              fontWeight: 500,
              fontStyle: "normal",
            }}
          >
            Browse a selection of commonly used and effective mudras.
          </p>
        </motion.div>

        {/* ── 3. CARDS GRID ── */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-[#9A85FE] rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-sm">No mudras found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
            {filtered.map((item, index) => {
              const mudraImage = IMAGES[item.imgKey];

              return (
                <motion.div
                  key={item.id}
                  onClick={() => handleCardClick(item.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className={`${item.bg} rounded-2xl p-5 flex flex-col items-center text-center transition-all duration-200 hover:shadow-md cursor-pointer`}
                >
                  {/* Avatar Image */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white shadow-sm mb-3 border border-white/60 flex items-center justify-center shrink-0">
                    {item.isRemote && item.iconUrl ? (
                      <img
                        src={item.iconUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : mudraImage ? (
                      <Image
                        src={mudraImage}
                        alt={item.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100" />
                    )}
                  </div>

                  {/* Name */}
                  <h3 className={`${typography.benefitTitle} text-gray-900 mb-2`}>
                    {item.name}
                  </h3>

                  {/* Elements */}
                  <p className="text-xs font-semibold text-gray-500 mb-2 leading-tight">
                    {item.elements}
                  </p>

                  {/* Description */}
                  <p className={`${typography.benefitBody} max-w-[200px] text-gray-600 mb-4 flex-1`}>
                    {item.desc}
                  </p>

                  {/* Learn More */}
                  <div className="mt-auto flex items-center justify-center text-xs font-bold text-gray-800 hover:text-gray-900">
                    <span>Learn More</span>
                    <ArrowRight />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </SiteContainer>
    </section>
  );
}