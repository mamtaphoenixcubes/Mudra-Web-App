"use client";

import { Check, ChevronRight } from "lucide-react";
import { useMemo, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRouter } from "next/navigation";
import { spacing } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import { IMAGES } from "../../assets/assets";

// ─── Day Circle ─────────────────────────────────────────────────────────────
function DayCircle({ day, dark, textColor, isInView }) {
  return (
    <motion.div 
      className="flex flex-col items-center gap-1.5"
      whileHover={{ scale: 1.1 }}
    >
      <span className="text-xs font-medium" style={{ color: textColor }}>
        {day.letter}
      </span>
      <motion.span
        className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300"
        style={{
          borderColor: day.isToday ? "#9A85FE" : dark ? "#4b5563" : "#374151",
          backgroundColor: day.completed ? "#9A85FE" : "transparent",
          boxShadow: day.completed ? "0 0 20px rgba(154, 133, 254, 0.3)" : "none",
        }}
      >
        {day.completed ? (
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
          >
            <Check size={15} strokeWidth={2.5} style={{ color: "#ffffff" }} />
          </motion.div>
        ) : (
          <span className="text-[10px] font-medium" style={{ color: textColor }}>
            {day.dateNumber}
          </span>
        )}
      </motion.span>
    </motion.div>
  );
}

// ─── Consistency ────────────────────────────────────────────────────────────
export default function Consistency({ consistent }) {
  const { dark, textColor } = useTheme();
  const router = useRouter();

  const consistencyRef = useRef(null);
  const cardRef = useRef(null);

  const consistencyInView = useInView(consistencyRef, { once: true, margin: "-50px" });
  const cardInView = useInView(cardRef, { once: true, margin: "-50px" });

  const streakCount = Number(consistent?.currentStreak ?? 0);
  const calendarData = consistent?.calendar || {};
  const calendarEntries = useMemo(
    () => (Array.isArray(calendarData.calendar) ? calendarData.calendar : []),
    [calendarData.calendar]
  );
  const today = calendarData.today || new Date().toISOString().split("T")[0];

  const weekDays = useMemo(() => {
    const todayDate = new Date(`${today}T00:00:00`);
    const dayOfWeek = todayDate.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(todayDate);
    monday.setDate(todayDate.getDate() + mondayOffset);

    const entriesByDate = new Map(
      calendarEntries.map((entry) => [entry.date, entry])
    );

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      const entry = entriesByDate.get(dateString);

      return {
        id: dateString,
        letter: date.toLocaleDateString("en-US", { weekday: "narrow" }),
        dateNumber: date.getDate(),
        date: dateString,
        completed: Boolean(entry?.completed),
        isToday: dateString === today,
        sessions: entry?.sessions || [],
      };
    });
  }, [today, calendarEntries]);

  const monthLabel = useMemo(() => {
    const todayDate = new Date(`${today}T00:00:00`);
    return todayDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }, [today]);

  const handleViewCalendar = () => {
    router.push("/DailyStreak");
  };

  return (
    <div 
      ref={consistencyRef}
      className={`${spacing.sectionPaddingX} ${spacing.sectionPaddingY}`} 
      style={{
        backgroundColor: dark ? "#000000" : "#ffffff",
        borderColor: dark ? "#ffffff" : "#EDEAE1",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          animate={consistencyInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="text-[14px] sm:text-[15px] font-semibold" 
          style={{ color: textColor }}
        >
          2. Consistency
        </motion.h3>
        {/* <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={consistencyInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-[12px] sm:text-[13px] font-medium underline underline-offset-2 cursor-pointer hover:opacity-80 transition-opacity"
          style={{ color: "#9A85FE" }}
          onClick={handleViewCalendar}
        >
          View Calendar
          <ChevronRight size={13} className="inline-block ml-0.5 -mt-0.5" />
        </motion.button> */}
      </div>

      {/* Card */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 20 }}
        animate={cardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="rounded-[20px] border px-4 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
        style={{
          backgroundColor: dark ? "#ffffff1f" : "#F7F6F3",
          borderColor: dark ? "#374151" : "#9b9b9b",
        }}
      >
        {/* Current Streak */}
        <motion.div 
          className="flex flex-col items-center text-center flex-1"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={cardInView ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <p className="text-[13px] sm:text-[14px] font-semibold mb-2" style={{ color: textColor }}>
            Current Streak
          </p>
          <motion.div
            className="w-24 h-24 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-500"
            style={{ 
              borderColor: dark ? "#ffffff" : "#d1d5db",
              backgroundColor: streakCount >= 5 ? "rgba(154, 133, 254, 0.1)" : "transparent",
              boxShadow: streakCount >= 5 ? "0 0 30px rgba(154, 133, 254, 0.2)" : "none",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{ 
                scale: (streakCount >= 5 && cardInView) ? [1, 1.2, 1] : 1,
              }}
              transition={{ 
                duration: 1,
                repeat: (streakCount >= 5 && cardInView) ? Infinity : 0,
                repeatDelay: 2
              }}
            >
              <Image 
                src={IMAGES.FireIcon} 
                alt="Fire" 
                width={20} 
                height={20}
                style={{ 
                  filter: streakCount >= 5 
                    ? "brightness(0) saturate(100%) invert(47%) sepia(76%) saturate(1236%) hue-rotate(222deg) brightness(96%) contrast(92%)" 
                    : dark 
                      ? "brightness(0) invert(1)" 
                      : "brightness(0) saturate(100%) invert(33%) sepia(0%) saturate(0%) brightness(50%) contrast(100%)",
                  transition: "filter 0.3s ease"
                }} 
              />
            </motion.div>
            <motion.p 
              key={streakCount}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={cardInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
              className="text-[22px] sm:text-[24px] font-bold leading-none" 
              style={{ color: textColor }}
            >
              {streakCount}
            </motion.p>
            <p className="text-[10px] sm:text-[11px]" style={{ color: dark ? "#9ca3af" : "#8A8577" }}>
              {streakCount === 1 ? "Day" : "Days"}
            </p>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div
          className="w-px h-12 sm:h-16 hidden sm:block"
          style={{ backgroundColor: dark ? "#374151" : "#d1d5db" }}
        />
        <div
          className="w-full h-px sm:hidden"
          style={{ backgroundColor: dark ? "#374151" : "#d1d5db" }}
        />

        {/* Week Progress */}
        <motion.div 
          className="flex-1 w-full"
          initial={{ opacity: 0, x: 20 }}
          animate={cardInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] sm:text-[14px] font-semibold text-center sm:text-left" style={{ color: textColor }}>
              Your Practice This Week
            </p>
            <p className="text-[11px] sm:text-[12px] font-medium" style={{ color: dark ? "#9ca3af" : "#6b7280" }}>
              {monthLabel}
            </p>
          </div>

          <div className="flex items-center justify-between gap-1 sm:gap-2 max-w-xs mx-auto sm:mx-0">
            {weekDays.map((day, index) => (
              <motion.div
                key={day.id}
                initial={{ opacity: 0, y: 20 }}
                animate={cardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
              >
                <DayCircle 
                  day={day} 
                  dark={dark} 
                  textColor={textColor}
                  isInView={cardInView}
                />
              </motion.div>
            ))}
          </div>

          {/* API Status Legend */}
          <div className="flex items-center justify-center sm:justify-start gap-6 mt-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-[#9A85FE] flex items-center justify-center">
                <Check size={10} strokeWidth={3} style={{ color: "#ffffff" }} />
              </span>
              <span className="text-[11px] sm:text-[12px]" style={{ color: dark ? "#9ca3af" : "#6b7280" }}>
                Completed
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className="w-3.5 h-3.5 rounded-full border-2"
                style={{ borderColor: dark ? "#4b5563" : "#374151" }}
              />
              <span className="text-[11px] sm:text-[12px]" style={{ color: dark ? "#9ca3af" : "#6b7280" }}>
                Missed / Upcoming
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}