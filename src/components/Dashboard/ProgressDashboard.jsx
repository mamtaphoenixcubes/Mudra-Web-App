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
const distributionColors = {
  mudra: "#A56BF3",
  nidra: "#D6B6FF",
  pranayam: "#8DE28B",
  asana: "#FFB347",
  meditation: "#F078D7",
};

const ProgressDashboard = ({
  distributionData,
  summaryData,
  summaryLoading = false,
  onRangeChange,
  userGoal,
}) => {
  const [period, setPeriod] = useState("This Week");
  const [favorites, setFavorites] = useState([]);

  const goal =
    userGoal?.data?.data ||
    userGoal?.data ||
    userGoal ||
    {};

  const goalValue = Number(goal.GoalValue ?? 0);
  const goalProgress = Number(goal.CurrentProgress ?? 0);
  const progress = goalValue > 0
    ? Math.min(100, Math.round((goalProgress / goalValue) * 100))
    : 0;

  const summary =
    summaryData?.data?.data ||
    summaryData?.data ||
    summaryData ||
    {};

  const completedSessions = Number(summary.totalCompletedSessions ?? 0);
  const currentStreak = Number(summary.currentStreak ?? 0);
  const practiceSeconds = Number(summary.totalPracticeSeconds ?? 0);
  const practiceMinutes = Number(summary.totalPracticeMinutes ?? 0);

  const formattedDuration = summary.formatted || (
    practiceSeconds >= 3600
      ? `${Math.floor(practiceSeconds / 3600)}h ${Math.floor((practiceSeconds % 3600) / 60)}m`
      : practiceSeconds > 0
        ? `${Math.ceil(practiceSeconds / 60)}m`
        : `${practiceMinutes}m`
  );

  const toggleFavorite = (title) => {
    setFavorites((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const distribution = [
    { key: "mudra", name: "Mudras" },
    { key: "nidra", name: "Yoga Nidra" },
    { key: "pranayam", name: "Pranayam" },
    { key: "asana", name: "Asanas" },
    { key: "meditation", name: "Meditation" },
  ].map((item) => ({
    ...item,
    sessions: distributionData?.[item.key]?.sessions || 0,
    duration: distributionData?.[item.key]?.duration || 0,
    color: distributionColors[item.key],
  }));

  const totalSessions = distribution.reduce(
    (total, item) => total + item.sessions,
    0
  );

  const distributionWithPercentage = distribution.map((item) => ({
    ...item,
    value:
      totalSessions > 0
        ? Math.round((item.sessions / totalSessions) * 100)
        : 0,
  }));
  const donutGradient = `conic-gradient(
    ${distributionWithPercentage
      .reduce(
        (acc, item) => {
          const start = acc.current;
          const end = start + item.value;

          acc.gradients.push(`${item.color} ${start}% ${end}%`);
          acc.current = end;

          return acc;
        },
        { current: 0, gradients: [] }
      )
      .gradients.join(", ")}
  )`;

  const handlePeriodChange = (event) => {
    const selectedRange = event.target.value;
    setPeriod(selectedRange);
    onRangeChange?.(selectedRange);
  };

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
                  onChange={handlePeriodChange}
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
                      {completedSessions}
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
                      {formattedDuration}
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
                      {currentStreak} Days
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
                  {totalSessions}
                </h3>

                <p className="text-[11px] text-[#39217C]">
                  Total Sessions
                </p>
              </div>
            </div>

            {/* LEGEND */}

            <div className="flex flex-col gap-2.5 min-w-[145px] flex-1 max-w-[190px]">
              {distributionWithPercentage.map((item) => (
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
                   {item.sessions} sessions ({item.value}%)
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

  
    </section>
  );
};

export default ProgressDashboard;