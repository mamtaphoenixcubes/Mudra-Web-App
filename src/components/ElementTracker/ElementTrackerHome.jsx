"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ArrowLeft,
  CircleAlert,
  X,
} from "lucide-react";

import { IMAGES } from "../../assets/assets";

import {
  spacing,
  typography,
  colors,
} from "../../theme";

const elements = [
  {
    name: "Earth",
    level: "High",
    score: 3,
    color: colors.elementTracker.earth,
    icon: IMAGES.EarthIcon,
  },
  {
    name: "Water",
    level: "Low",
    score: 1,
    color: colors.elementTracker.water,
    icon: IMAGES.WaterIcon,
  },
  {
    name: "Fire",
    level: "Medium",
    score: 2,
    color: colors.elementTracker.fire,
    icon: IMAGES.FireIcon,
  },
  {
    name: "Air",
    level: "High",
    score: 3,
    color: colors.elementTracker.air,
    icon: IMAGES.AirIcon,
  },
  {
    name: "Space",
    level: "Low",
    score: 1,
    color: colors.elementTracker.space,
    icon: IMAGES.SpaceIcon,
  },
];

const balanceLevels = [
  {
    name: "High",
    description: "Strong & in excess",
    color: "#595959",
  },
  {
    name: "Medium",
    description: "Balanced",
    color: "#888888",
  },
  {
    name: "Low",
    description: "Deficient & needs support",
    color: "#C9C9C9",
  },
];

export default function ElementTrackerHome({ trackingData }) {
  const [showInfo, setShowInfo] = useState(false);

  const s = spacing.elementTracker;
  const t = typography.elementTracker;
  const c = colors.elementTracker;

  const getTrackingValue = (field) =>
    trackingData?.[field] ?? trackingData?.attributes?.[field];

  const formatLevel = (level) => {
    if (!level) return "Not Available";

    return String(level)
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (character) => character.toUpperCase());
  };

  const getProgressScore = (score) => {
    if (typeof score !== "number") return 0;

    return Math.max(0, Math.min(4, Math.round(score / 25)));
  };

  const liveElements = elements.map((element) => {
    const elementName = element.name;
    const score = getTrackingValue(`${elementName}Score`);
    const level = getTrackingValue(`${elementName}Level`);

    return {
      ...element,
      level: formatLevel(level),
      score: getProgressScore(score),
      percentage: typeof score === "number" ? score : null,
    };
  });

  return (
    <main
      className={`${s.page} w-full h-auto`}
    >
      <div className={s.container}>

        {/* Header */}
        <header className={s.header}>
          <button
            type="button"
            onClick={() => window.history.back()}
            aria-label="Go back"
            className={s.backButton}
            style={{ color: c.title }}
          >
            <ArrowLeft size={32} strokeWidth={2} />
          </button>

          <h1
            className={t.heading}
            style={{ color: c.title }}
          >
            Element Tracker
          </h1>

          <button
            type="button"
            onClick={() => setShowInfo(true)}
            aria-label="Information"
            className={s.infoButton}
            style={{ color: c.title }}
          >
            <CircleAlert size={33} strokeWidth={2} />
          </button>
        </header>

        {/* Subtitle */}
        <div className={s.subtitle}>
          <p
            className={`${t.subtitle} ${s.subtitleLine}`}
            style={{ color: c.subtitle }}
          >
            Track the balance of the five elements within you.
          </p>

          <p
            className={`${t.subtitle} ${s.subtitleLine}`}
            style={{ color: c.subtitle }}
          >
            Bring awareness. Restore harmony.
          </p>
        </div>

        {/* Element Cards */}
        <section
          className={s.cardsGrid}
          aria-label="Five elements balance"
        >
          {liveElements.map((element) => (
            <article
              key={element.name}
              className={s.card}
              style={{
                backgroundColor: element.color,
              }}
            >
              {/* Custom Element Icon */}
              <div
                className={s.iconCircle}
                style={{
                  backgroundColor: c.iconBackground,
                  borderColor: c.iconBorder,
                }}
              >
                <Image
                  src={element.icon}
                  alt={`${element.name} icon`}
                  width={38}
                  height={38}
                  className="object-contain"
                />
              </div>

              {/* Element Name */}
              <h2
                className={`${s.elementName} ${t.elementName}`}
                style={{ color: c.elementText }}
              >
                {element.name}
              </h2>

              {/* Element Level */}
              <p
                className={`${s.elementLevel} ${t.elementLevel}`}
                style={{ color: c.levelText }}
              >
                {element.level}
                {element.percentage !== null && ` · ${element.percentage}%`}
              </p>

              {/* Progress Indicator */}
              <div className={s.progressWrapper}>
                {[1, 2, 3, 4].map((segment) => (
                  <span
                    key={segment}
                    className={s.progressSegment}
                    style={{
                      backgroundColor:
                        segment <= element.score
                          ? c.progressActive
                          : c.progressInactive,
                    }}
                  />
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* About Element Balance */}
        <section
          className="mt-5 w-full rounded-2xl border border-[#CCCCCC] bg-[#F4F4F4] px-5 py-5 sm:px-[22px] sm:py-[21px]"
          aria-label="About element balance"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center">

            {/* Left Content */}
            <div className="flex-1 md:pr-5">
              <h2 className="mb-3 text-[18px] font-semibold leading-tight text-[#171717] sm:text-[20px]">
                About Element Balance
              </h2>

              <p className="max-w-[390px] text-[14px] leading-[21px] text-[#454545] sm:text-[15px]">
                When elements are in balance, you feel energized,
                calm and aligned. Imbalance can show up as physical,
                emotional or mental discomfort.
              </p>
            </div>

            {/* Vertical Divider */}
            <div className="hidden h-[120px] w-px shrink-0 bg-[#AAAAAA] md:block" />

            {/* Right Legend */}
            <div className="flex flex-1 flex-col justify-center gap-4 md:pl-5">

              {balanceLevels.map((level) => (
                <div
                  key={level.name}
                  className="flex items-center gap-3"
                >
                  <span
                    className="h-[8px] w-[20px] shrink-0 rounded-full"
                    style={{
                      backgroundColor: level.color,
                    }}
                  />

                  <span className="w-[65px] shrink-0 text-[14px] font-medium text-[#454545] sm:text-[15px]">
                    {level.name}
                  </span>

                  <span className="text-[14px] text-[#454545] sm:text-[15px]">
                    - {level.description}
                  </span>
                </div>
              ))}

            </div>
          </div>
        </section>
      </div>

      {/* Information Modal */}
      {showInfo && (
        <div
          className={s.modalOverlay}
          style={{
            backgroundColor: c.modalOverlay,
          }}
          onClick={() => setShowInfo(false)}
        >
          <div
            className={s.modal}
            style={{
              backgroundColor: c.modalBackground,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowInfo(false)}
              aria-label="Close information"
              className={s.modalClose}
              style={{ color: c.levelText }}
            >
              <X size={21} />
            </button>

            <h3
              className={`${s.modalTitle} ${t.modalTitle}`}
              style={{ color: c.title }}
            >
              About Element Tracker
            </h3>

            <p
              className={t.modalDescription}
              style={{ color: c.elementText }}
            >
              Track the balance of Earth, Water, Fire, Air, and Space.
              Your element levels help you reflect on your current
              balance and bring awareness to your daily wellbeing.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
