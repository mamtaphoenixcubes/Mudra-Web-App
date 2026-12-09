"use client";

import { useState, useRef, useMemo } from "react";
import { Sparkles, ChevronDown, X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { spacing, typography } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import { IMAGES } from "../../assets/assets";
import { progressInsightService } from "../../services/apiService";

// ─── Config ─────────────────────────────────────────────────────────────────
const TIME_RANGES = ["This Week", "This Month", "This Year", "All Time"];

const formatDurationLabel = (seconds = 0) => {
    const totalSeconds = Number(seconds) || 0;
    if (totalSeconds <= 0) return "0m";

    const totalMinutes = Math.round(totalSeconds / 60);
    if (totalMinutes < 60) return `${totalMinutes}m`;

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (minutes === 0) return `${hours}h`;
    return `${hours}h ${minutes}m`;
};

const formatPercent = (value = 0) => {
    const numericValue = Number(value) || 0;
    return `${Math.abs(numericValue)}%`;
};

const buildAnalyticsStats = (analysis = {}, timeRange = "This Week") => {
    const analyticsData = analysis?.data ?? analysis ?? {};
    const averageSessionDuration = analyticsData.averageSessionDuration ?? {};
    const weeklyComparison = analyticsData.weeklyComparison ?? {};
    const goalCompletion = analyticsData.goalCompletion ?? {};

    const avgSessionSeconds = Number(averageSessionDuration.seconds ?? 0);
    const comparisonPercentage = Number(weeklyComparison.percentage ?? 0);
    const goalCurrent = Number(goalCompletion.current ?? 0) / 60;
    const goalTarget = Number(goalCompletion.target ?? 0) / 60;
    const isPositiveTrend = (weeklyComparison.trend ?? "UP") === "UP";

    return [
        {
            id: "avgSession",
            icon: "clock",
            value: formatDurationLabel(avgSessionSeconds),
            label: "Average Session Duration",
            imageIcon: IMAGES.Clock,
        },
        {
            id: "increase",
            icon: "image",
            value: formatPercent(comparisonPercentage),
            label: isPositiveTrend ? `Increase vs Last ${timeRange === "This Week" ? "Week" : timeRange}` : `Decrease vs Last ${timeRange === "This Week" ? "Week" : timeRange}`,
            imageIcon: IMAGES.ImprovedOutcomes,
        },
        {
            id: "goals",
            icon: "target",
            value: goalTarget > 0 ? `${goalCurrent}m / ${goalTarget}m` : "0 min/ 0 min",
            label: "Goals Completed",
            imageIcon: IMAGES.ImproveFocus,
        },
    ];
};

const DEFAULT_INSIGHT_TEXT = "Great progress! You're building a beautiful habit of self-care.";

// ─── Animation Variants ─────────────────────────────────────────────────────
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
};

const statItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" },
    },
    hover: {
        scale: 1.02,
        transition: { duration: 0.2 },
    },
};

const iconVariants = {
    hidden: { scale: 0, rotate: -30 },
    visible: {
        scale: 1,
        rotate: 0,
        transition: { duration: 0.5, type: "spring", stiffness: 200 },
    },
};

const bannerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { delay: 0.4, duration: 0.5 },
    },
};

// ─── Stat Item ──────────────────────────────────────────────────────────────
function StatItem({ stat, isLast, dark, textColor, index, isInView }) {
    return (
        <motion.div
            variants={statItemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover="hover"
            custom={index}
            className="flex flex-col items-center text-center flex-1 px-2 py-3"
            style={{
                borderRight: isLast ? "none" : `1px solid ${dark ? "#ffffff" : "#E9E3D6"}`,
            }}
        >
            <motion.span
                variants={iconVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="w-9 h-9 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: dark ? "#374151" : "#F0EEFB" }}
            >
                <Image
                    src={stat.imageIcon}
                    alt={stat.label}
                    width={20}
                    height={20}
                    style={{
                        filter: "brightness(0) saturate(100%) invert(47%) sepia(76%) saturate(1236%) hue-rotate(222deg) brightness(96%) contrast(92%)"
                    }}
                />
            </motion.span>
            <motion.p
                initial={{ scale: 0.5, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.4, type: "spring", stiffness: 200 }}
                className="text-[17px] sm:text-[19px] font-bold leading-none"
                style={{ color: textColor }}
            >
                {stat.value}
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                className="text-[10.5px] sm:text-[11px] leading-tight mt-1.5 max-w-[90px]"
                style={{ color: dark ? "#9ca3af" : "#8A8577" }}
            >
                {stat.label}
            </motion.p>
        </motion.div>
    );
}

// ─── Time Range Dropdown ────────────────────────────────────────────────────
function TimeRangeDropdown({ range, setRange, dark, textColor }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOpen((o) => !o)}
                className="text-[12px] sm:text-[13px] font-medium flex items-center gap-1"
                style={{ color: "#9A85FE" }}
            >
                {range}
                <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronDown size={14} />
                </motion.div>
            </motion.button>

            <AnimatePresence>
                {open && (
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setOpen(false)}
                            aria-hidden="true"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute right-0 top-full mt-2 w-36 rounded-xl border shadow-lg overflow-hidden z-50"
                            style={{
                                backgroundColor: dark ? "#1f2937" : "#ffffff",
                                borderColor: dark ? "#374151" : "#E9E3D6",
                            }}
                        >
                            {TIME_RANGES.map((r) => (
                                <motion.button
                                    key={r}
                                    whileHover={{ backgroundColor: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" }}
                                    onClick={() => {
                                        setRange(r);
                                        setOpen(false);
                                    }}
                                    className="w-full text-left px-4 py-2.5 text-[13px] transition-colors"
                                    style={{
                                        color: r === range ? "#9A85FE" : textColor,
                                        fontWeight: r === range ? 600 : 400,
                                    }}
                                >
                                    {r}
                                </motion.button>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Set Goal Modal ─────────────────────────────────────────────────────────
function SetGoalModal({ open, onClose, profileDocumentId, dark, textColor, onGoalUpdated }) {
    const [selectedType, setSelectedType] = useState("sessions");
    const [goalValue, setGoalValue] = useState("");
    const [resetType, setResetType] = useState("WEEKLY");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        const parsed = Number(goalValue);
        if (!profileDocumentId) {
            setError("Your profile could not be identified. Please log in again.");
            return;
        }
        if (!Number.isFinite(parsed) || parsed <= 0) {
            setError("Please enter a valid goal value greater than zero.");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            await progressInsightService.createUserGoal({
                profileDocumentId,
                goalType: selectedType === "sessions" ? "SESSION_COUNT" : "DURATION",
                goalValue: selectedType === "minutes" ? parsed * 60 : parsed,
                resetType,
            });
            setGoalValue("");
            if (onGoalUpdated) await onGoalUpdated();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to set your goal.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center px-4"
                    style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <motion.form
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25 }}
                        onSubmit={handleSubmit}
                        className="w-full max-w-md rounded-[20px] border p-5 sm:p-6 shadow-2xl"
                        style={{
                            backgroundColor: dark ? "#272626" : "#ffffff",
                            borderColor: dark ? "#374151" : "#E9E3D6",
                        }}
                    >
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-lg font-semibold" style={{ color: textColor }}>
                                Set New Goal
                            </h3>
                            <button
                                type="button"
                                onClick={onClose}
                                className="w-8 h-8 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: dark ? "#374151" : "#F3F1EC" }}
                                aria-label="Close goal modal"
                            >
                                <X size={18} style={{ color: textColor }} />
                            </button>
                        </div>

                        <label className="block text-[13px] font-medium mb-2" style={{ color: textColor }}>
                            Goal type
                        </label>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                            {[
                                ["sessions", "Session count"],
                                ["minutes", "Duration (minutes)"],
                            ].map(([value, label]) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => {
                                        setSelectedType(value);
                                        setGoalValue("");
                                        setError("");
                                    }}
                                    className="rounded-xl border px-3 py-3 text-[13px] font-medium"
                                    style={{
                                        color: selectedType === value ? "#6b5bb0" : textColor,
                                        borderColor: selectedType === value ? "#9A85FE" : (dark ? "#374151" : "#E9E3D6"),
                                        backgroundColor: selectedType === value
                                            ? (dark ? "rgba(154,133,254,0.15)" : "#E3DDFF")
                                            : "transparent",
                                    }}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        <label className="block text-[13px] font-medium mb-2" style={{ color: textColor }}>
                            {selectedType === "sessions" ? "Number of sessions" : "Duration in minutes"}
                        </label>
                        <input
                            type="number"
                            min="1"
                            step={selectedType === "sessions" ? "1" : "1"}
                            value={goalValue}
                            onChange={(event) => setGoalValue(event.target.value)}
                            placeholder={selectedType === "sessions" ? "Example: 10" : "Example: 30"}
                            className="w-full rounded-xl border px-4 py-3 text-[14px] outline-none mb-4"
                            style={{
                                color: textColor,
                                backgroundColor: dark ? "#1f2937" : "#F7F6F3",
                                borderColor: dark ? "#374151" : "#E9E3D6",
                            }}
                        />

                        <label className="block text-[13px] font-medium mb-2" style={{ color: textColor }}>
                            Reset period
                        </label>
                        <select
                            value={resetType}
                            onChange={(event) => setResetType(event.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[14px] outline-none mb-4"
                            style={{
                                color: textColor,
                                backgroundColor: dark ? "#1f2937" : "#F7F6F3",
                                borderColor: dark ? "#374151" : "#E9E3D6",
                            }}
                        >
                            <option value="DAILY">Daily</option>
                            <option value="WEEKLY">Weekly</option>
                            <option value="MONTHLY">Monthly</option>
                            <option value="YEARLY">Yearly</option>
                        </select>

                        {error && (
                            <p className="text-[12.5px] text-red-500 mb-3">{error}</p>
                        )}

                        <motion.button
                            type="submit"
                            disabled={submitting}
                            whileHover={{ scale: submitting ? 1 : 1.02 }}
                            whileTap={{ scale: submitting ? 1 : 0.98 }}
                            className="w-full rounded-full py-3 text-[14px] font-semibold text-white disabled:opacity-60"
                            style={{ backgroundColor: "#9A85FE" }}
                        >
                            {submitting ? "Saving goal..." : "Save Goal"}
                        </motion.button>
                    </motion.form>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// ─── Analytics ──────────────────────────────────────────────────────────────
export default function Analytics({ analysis, loading, profileDocumentId, userGoal, onGoalUpdated }) {
    const { dark, textColor } = useTheme();
    const [timeRange, setTimeRange] = useState("This Week");
    const [goalModalOpen, setGoalModalOpen] = useState(false);

    const stats = useMemo(() => buildAnalyticsStats(analysis, timeRange), [analysis, timeRange]);

    const insightText = useMemo(() => {
        const analyticsData = analysis?.data ?? analysis ?? {};
        const weeklyComparison = analyticsData.weeklyComparison ?? {};
        const trend = weeklyComparison.trend ?? "UP";
        const percentage = Number(weeklyComparison.percentage ?? 0);

        if (trend === "DOWN") {
            return `You are ${Math.abs(percentage)}% below last week. A few more sessions will bring you back on track.`;
        }

        if (trend === "UP") {
            return `Great progress! You are ${Math.abs(percentage)}% ahead of last week.`;
        }

        return DEFAULT_INSIGHT_TEXT;
    }, [analysis]);

    // Create ref for the component
    const analyticsRef = useRef(null);
    const statsCardRef = useRef(null);
    const bannerRef = useRef(null);

    // Check if sections are in view
    const analyticsInView = useInView(analyticsRef, { once: true, margin: "-50px" });
    const statsInView = useInView(statsCardRef, { once: true, margin: "-50px" });
    const bannerInView = useInView(bannerRef, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={analyticsRef}
            initial={{ opacity: 0 }}
            animate={analyticsInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`${spacing.sectionPaddingX} ${spacing.sectionPaddingY}`}
            style={{
                backgroundColor: dark ? "#000000" : "#ffffff",
                borderColor: dark ? "#0a0a0a" : "#EDEAE1",
            }}
        >
            {/* Header */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={analyticsInView ? "visible" : "hidden"}
                className="flex items-center justify-between mb-4 sm:mb-5"
            >
                <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    animate={analyticsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="text-[14px] sm:text-[15px] font-semibold"
                    style={{ color: textColor }}
                >
                    3. Analytics
                </motion.h3>
                <TimeRangeDropdown
                    range={timeRange}
                    setRange={setTimeRange}
                    dark={dark}
                    textColor={textColor}
                />
            </motion.div>

            {/* Stats card */}
            <motion.div
                ref={statsCardRef}
                variants={cardVariants}
                initial="hidden"
                animate={statsInView ? "visible" : "hidden"}
                className="rounded-[20px] border px-4 sm:px-6 py-5 sm:py-6"
                style={{
                    backgroundColor: dark ? "#272626" : "#F7F6F3",
                    borderColor: dark ? "#374151" : "#EDEAE1",
                }}
            >
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate={statsInView ? "visible" : "hidden"}
                    className="flex flex-col sm:flex-row divide-y sm:divide-y-0 divide-solid"
                >
                    {(loading ? buildAnalyticsStats({}, timeRange) : stats).map((stat, i) => (
                        <StatItem
                            key={stat.id}
                            stat={stat}
                            isLast={i === stats.length - 1}
                            dark={dark}
                            textColor={textColor}
                            index={i}
                            isInView={statsInView}
                        />
                    ))}
                </motion.div>
            </motion.div>

            {/* Insight banner */}
            <motion.div
                ref={bannerRef}
                variants={bannerVariants}
                initial="hidden"
                animate={bannerInView ? "visible" : "hidden"}
                className="mt-4 sm:mt-5 rounded-[16px] px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
                style={{ backgroundColor: dark ? "rgba(154,133,254,0.15)" : "#E3DDFF" }}
            >
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={bannerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="flex items-center gap-3"
                >
                    <motion.span
                        initial={{ scale: 0, rotate: -30 }}
                        animate={bannerInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -30 }}
                        transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 200 }}
                        className="w-9 h-9 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: dark ? "rgba(154,133,254,0.2)" : "#fff" }}
                    >
                        <Sparkles size={18} style={{ color: "#9A85FE" }} strokeWidth={1.8} />
                    </motion.span>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={bannerInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ delay: 0.7, duration: 0.3 }}
                        className="text-[12px] sm:text-[13px] font-medium"
                        style={{ color: textColor }}
                    >
                        {loading ? "Loading your practice analytics..." : insightText}
                    </motion.p>
                </motion.div>

                {userGoal?.GoalValue ? (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={bannerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                        className="shrink-0 rounded-[14px] bg-white px-4 py-2.5 shadow-sm"
                    >
                        <p className="text-[11px] font-medium text-gray-500 text-right">
                            {userGoal.ResetType ? `${userGoal.ResetType} goal` : "Active goal"}
                        </p>
                        <p className="text-[13.5px] font-semibold text-[#6b5bb0] text-right">
                            {formatGoalValue(userGoal)}
                        </p>
                        {typeof userGoal.CurrentProgress === "number" && (
                            <p className="text-[10.5px] text-gray-500 text-right">
                                {userGoal.CurrentProgress/60} min completed
                            </p>
                        )}
                    </motion.div>
                ) : (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={bannerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                        onClick={() => setGoalModalOpen(true)}
                        className="shrink-0 bg-white rounded-full px-5 py-2.5 text-[12.5px] sm:text-[13.5px] font-medium shadow-sm hover:bg-white/90 transition-colors whitespace-nowrap cursor-pointer"
                        style={{ color: "#6b5bb0" }}
                    >
                        Set New Goal
                    </motion.button>
                )}
            </motion.div>

            {/* Set Goal Modal */}
            <SetGoalModal
                open={goalModalOpen}
                onClose={() => setGoalModalOpen(false)}
                profileDocumentId={profileDocumentId}
                dark={dark}
                textColor={textColor}
                onGoalUpdated={onGoalUpdated}
            />
        </motion.div>
    );
}

const formatGoalValue = (goal = {}) => {
    const goalValue = Number(goal.GoalValue ?? 0);
    if (goal.GoalType === "DURATION") {
        const minutes = Math.round(goalValue / 60);
        return `${minutes} minutes`;
    }
    return `${goalValue} ${goalValue === 1 ? "session" : "sessions"}`;
};