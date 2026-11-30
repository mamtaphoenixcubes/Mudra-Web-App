"use client";

import Image from "next/image";
import { useState } from "react";

import {
  CalendarDays,
  Clock3,
  Flame,
  Play,
  Heart,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { IMAGES } from "../../assets/assets";
import LavenderLotus from "../../assets/Image/LavenderLotus.png";

import {
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";

// Practice categories
const distribution = [
  { name: "Mudras", value: 28, color: "#A56BF3" },
  { name: "Yoga Nidra", value: 19, color: "#D6B6FF" },
  { name: "Pranayam", value: 16, color: "#8DE28B" },
  { name: "Asanas", value: 21, color: "#FFB347" },
  { name: "Meditation", value: 16, color: "#F078D7" },
];

// Practice cards
const practices = [
  {
    title: "Vayu Mudra",
    category: "Mudra",
    duration: "5 min",
    progress: 60,
    image: IMAGES.gyanMudra,
  },
  {
    title: "Deep Sleep Nidra",
    category: "Yoga Nidra",
    duration: "20 min",
    progress: 40,
    image: IMAGES.HonorenergyImage,
  },
  {
    title: "Nadi Shodhana",
    category: "Pranayama",
    duration: "7 min",
    progress: 75,
    image: IMAGES.YogaNidraHero,
  },
  {
    title: "Surya Namaskar",
    category: "Asanas",
    duration: "12 min",
    progress: 50,
    image: IMAGES.journeySunset,
  },
  {
    title: "Dhyana Focus",
    category: "Meditation",
    duration: "15 min",
    progress: 30,
    image: IMAGES.mindful,
  },
  {
    title: "Bhramari Breath",
    category: "Pranayama",
    duration: "8 min",
    progress: 85,
    image: IMAGES.YogaNidraHero,
  },
];

const ProgressDashboard = () => {
  const [period, setPeriod] = useState("This Week");
  const [favorites, setFavorites] = useState([]);
  const [progress] = useState(72);

  const toggleFavorite = (title) => {
    setFavorites((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const donutGradient = `conic-gradient(
    #A56BF3 0% 28%,
    #D6B6FF 28% 47%,
    #8DE28B 47% 63%,
    #FFB347 63% 84%,
    #F078D7 84% 100%
  )`;

  return (
    <section className="w-full px-3 sm:px-4 py-3 space-y-4">

      {/* TOP DASHBOARD */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">

        {/* PROGRESS OVERVIEW */}

        <div className="relative overflow-hidden border border-[#E5D8FF] rounded-[22px] shadow-sm p-4 sm:p-5">

          {/* Background image (MeditationBanner) */}
          <Image
            src={IMAGES.MeditationBanner}
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 50vw"
            className="object-cover object-center pointer-events-none"
            priority
          />

          {/* Light overlay so the image stays visible but text is readable */}
          <div className="absolute inset-0 bg-white/40" />

          {/* Background decoration */}

          <div className="absolute -left-8 bottom-0 w-32 h-32 rounded-full bg-[#E6D7FF]/30 blur-2xl" />

          <div className="relative z-10">

            {/* HEADER */}

            <div className="flex items-center justify-between gap-2">

              <h2 className="text-[#21116B] font-extrabold text-base sm:text-lg md:text-xl">
                Your Progress Overview
              </h2>

              <FormControl size="small">
                <Select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  IconComponent={ChevronDown}
                  sx={{
                    height: 36,
                    borderRadius: "10px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid #E5D8FF",
                    fontFamily: "inherit",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#39217C",
                    boxShadow: "0px 2px 4px rgba(0,0,0,0.02)",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none",
                    },
                    "&:hover": {
                      bgcolor: "#FAFAFA",
                    },
                    "& .MuiSelect-select": {
                      py: 1,
                      pl: 2,
                      pr: "28px !important",
                    },
                    "& .MuiSelect-icon": {
                      right: 10,
                      color: "#39217C",
                      width: 16,
                      height: 16,
                    },
                  }}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1,
                        borderRadius: "12px",
                        boxShadow: "0px 8px 24px rgba(0,0,0,0.08)",
                        border: "1px solid #F1F5F9",
                        "& .MuiList-root": {
                          p: 1,
                        },
                      },
                    },
                  }}
                >
                  {[
                    "This Week",
                    "This Month",
                    "Last 30 Days",
                    "This Year",
                  ].map((option) => (
                    <MenuItem
                      key={option}
                      value={option}
                      sx={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#39217C",
                        borderRadius: "6px",
                        mb: 0.5,
                        "&:last-child": {
                          mb: 0,
                        },
                        "&.Mui-selected": {
                          bgcolor: "#F2EAFF",
                          color: "#21116B",
                          fontWeight: 700,
                          "&:hover": {
                            bgcolor: "#E5D8FF",
                          },
                        },
                        "&:hover": {
                          bgcolor: "#FAF7FF",
                        },
                      }}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            {/* PROGRESS CONTENT */}

            <div className="flex flex-col sm:flex-row items-center justify-around gap-4 mt-3">

              {/* CIRCULAR PROGRESS */}

              <div className="flex items-center justify-center shrink-0">
                <div
                  className="relative w-[135px] h-[135px] sm:w-[145px] sm:h-[145px] rounded-full flex items-center justify-center"
                  style={{
                    background: `conic-gradient(from -90deg, #A56BF3 0% ${progress}%, #E9DEFF ${progress}% 100%)`,
                  }}
                >
                  <div className="absolute inset-[9px] bg-white rounded-full flex flex-col items-center justify-center">
                    <Image
                      src={IMAGES.Energy}
                      alt="Flower icon"
                      width={24}
                      height={24}
                      className="object-contain"
                    />

                    <h3 className="text-3xl font-extrabold text-[#261477]">
                      {progress}%
                    </h3>

                    <p className="text-[11px] text-[#39217C] font-medium">
                      Goal Progress
                    </p>
                  </div>
                </div>
              </div>

              {/* DIVIDER */}

              <div className="hidden sm:block w-px h-[120px] bg-[#E4D6FF]" />

              {/* STATS */}

              <div className="flex flex-col gap-3 w-full sm:w-auto">

                {/* SESSIONS */}

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#EDE2FF] flex items-center justify-center">
                    <CalendarDays size={23} className="text-[#A16CF4]" />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#241273]">
                      9
                    </h3>
                    <p className="text-xs text-[#44347C]">
                      Sessions
                    </p>
                  </div>
                </div>

                {/* DURATION */}

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#EDE2FF] flex items-center justify-center">
                    <Clock3 size={23} className="text-[#A16CF4]" />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#241273]">
                      1h 24m
                    </h3>
                    <p className="text-xs text-[#44347C]">
                      Total Duration
                    </p>
                  </div>
                </div>

                {/* STREAK */}

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#FFF0E3] flex items-center justify-center">
                    <Flame
                      size={25}
                      fill="#FF9C39"
                      className="text-[#FF9C39]"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#241273]">
                      5 Days
                    </h3>
                    <p className="text-xs text-[#44347C]">
                      Current Streak
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* PRACTICE DISTRIBUTION */}

        <div className="relative overflow-hidden border border-[#E5D8FF] rounded-[22px] shadow-sm p-4 sm:p-5">

          {/* Background image (LavenderLotus) */}
          <Image
            src={LavenderLotus}
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 50vw"
            className="object-cover object-center pointer-events-none [mask-image:linear-gradient(to_right,black_0%,black_55%,transparent_75%)] [-webkit-mask-image:linear-gradient(to_right,black_0%,black_55%,transparent_75%)]"
          />

          {/* Light overlay so the image stays visible but text is readable */}
          <div className="absolute inset-0 bg-white/40" />

          <h2 className="relative z-10 text-[#21116B] font-extrabold text-base sm:text-lg md:text-xl">
            Practice Distribution
          </h2>

          <div className="relative z-10 flex flex-wrap items-center justify-around gap-4 mt-2">

            {/* DONUT CHART */}

            <div
              className="relative w-[140px] h-[140px] sm:w-[150px] sm:h-[150px] rounded-full flex items-center justify-center shrink-0"
              style={{ background: donutGradient }}
            >
              <div className="w-[82%] h-[82%] bg-white rounded-full flex flex-col items-center justify-center">
                <h3 className="text-3xl font-extrabold text-[#241273]">
                  32
                </h3>

                <p className="text-[11px] text-[#39217C]">
                  Total Sessions
                </p>
              </div>
            </div>

            {/* LEGEND */}

            <div className="flex flex-col gap-2.5 min-w-[145px] flex-1 max-w-[190px]">
              {distribution.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-xs sm:text-sm text-[#342477] font-medium whitespace-nowrap">
                      {item.name}
                    </span>
                  </div>

                  <span className="text-xs sm:text-sm font-bold text-[#241273]">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* CONTINUE PRACTICING */}

      <div className="w-full">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[#21116B] text-lg sm:text-xl font-extrabold">
            Continue Practicing
          </h2>

          <button className="flex items-center gap-1 text-[#45218F] text-xs sm:text-sm font-bold hover:text-[#A56BF3] transition-colors">
            View All
            <ChevronRight size={17} />
          </button>
        </div>

        {/* PRACTICE CARDS GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">

          {practices.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-[18px] border border-[#E6D9FF] bg-gradient-to-b from-white to-[#F8F2FF] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >

              {/* IMAGE AREA */}

              <div className="relative w-full h-[140px] overflow-hidden bg-[#EDE3FF]">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}

                <div className="absolute inset-0 bg-black/10" />

                {/* PLAY BUTTON */}

                <button
                  aria-label={`Play ${item.title}`}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <Play
                    size={17}
                    fill="#6336C7"
                    className="text-[#6336C7] ml-0.5"
                  />
                </button>

                {/* FAVORITE BUTTON */}

                <button
                  aria-label={`Favorite ${item.title}`}
                  onClick={() => toggleFavorite(item.title)}
                  className="absolute top-2 right-3 text-white hover:scale-110 transition-transform"
                >
                  <Heart
                    size={23}
                    fill={
                      favorites.includes(item.title)
                        ? "#F078D7"
                        : "transparent"
                    }
                    className={
                      favorites.includes(item.title)
                        ? "text-[#F078D7]"
                        : "text-white"
                    }
                  />
                </button>
              </div>

              {/* CARD CONTENT */}

              <div className="px-3 py-2 flex-1 flex flex-col justify-between">

                <div>
                  <h3 className="text-[#241273] font-bold text-xs sm:text-sm truncate">
                    {item.title}
                  </h3>

                  <p className="text-[#766A94] text-[10px] mt-0.5 truncate">
                    {item.category}
                    <span className="mx-1">•</span>
                    {item.duration}
                  </p>
                </div>

                {/* PROGRESS BAR */}

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-[6px] rounded-full bg-[#E7DBFF] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#A56BF3] to-[#8651E8] transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>

                  <span className="text-[#241273] text-xs font-bold min-w-[32px] text-right">
                    {item.progress}%
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProgressDashboard;