"use client";

import Image from "next/image";
import {
  Clock3,
  ChevronRight,
  Play,
  Flower2,
} from "lucide-react";

import { IMAGES } from "../../assets/assets";
import { spacing, colors } from "../../theme";

const sessions = [
  {
    title: "Balancing Earth Element",
    description: "Ground stabilize and feel secure",
    duration: "20 min",
    image: IMAGES.EarthElement,
  },
  {
    title: "Cooling Water Element",
    description: "Emotional flow and calmness",
    duration: "18 min",
    image: IMAGES.WaterElement,
  },
  {
    title: "Ignite Your Inner Fire",
    description: "Boost energy and confidence",
    duration: "22 min",
    image: IMAGES.FireElement,
  },
  {
    title: "Soothing Air Element",
    description: "Release stress and breathe easy",
    duration: "17 min",
    image: IMAGES.AirElement,
  },
  {
    title: "Expanding Space Element",
    description: "Inner silence and spacious awareness",
    duration: "21 min",
    image: IMAGES.SpaceElement,
  },
];

export default function RecommendedSessions({
  onViewAll,
  onPlaySession,
}) {
  return (
    <section
      className={`
        w-full
        ${spacing.recommendedSessions.page}
        ${spacing.recommendedSessions.sectionGap}
        box-border
      `}
    >
      <div className={spacing.elementTracker.container}>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-[20px] sm:text-[23px] font-semibold"
            style={{
              color: colors.elementTracker.title,
            }}
          >
            Recommended Sessions
          </h2>

          <button
            onClick={onViewAll}
            className="flex items-center gap-1 text-[15px] sm:text-[16px] shrink-0"
            style={{
              color: colors.suggestedMudras.viewAll,
            }}
          >
            View All
            <ChevronRight size={19} />
          </button>
        </div>

        {/* Sessions Card */}
        <div
          className="w-full overflow-hidden rounded-xl border bg-white"
          style={{
            background: colors.background.primary,
            borderColor: colors.border.dark,
          }}
        >
          {sessions.map((session, index) => (
            <div
              key={session.title}
              className={`
                flex items-center
                gap-3 sm:gap-5
                px-3 sm:px-5
                py-3 sm:py-4
                ${index !== sessions.length - 1 ? "border-b" : ""}
              `}
              style={{
                borderColor: colors.suggestedMudras.rowDivider,
                minHeight: "107px",
              }}
            >
              {/* Image */}
              <div className="relative w-[88px] h-[68px] sm:w-[108px] sm:h-[69px] shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={session.image}
                  alt={session.title}
                  fill
                  sizes="(max-width: 640px) 88px, 108px"
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <h3
                  className="text-[16px] sm:text-[19px] font-medium truncate"
                  style={{
                    color: colors.elementTracker.elementText,
                  }}
                >
                  {session.title}
                </h3>

                <p
                  className="text-[11px] sm:text-[12px] truncate"
                  style={{
                    color: colors.elementTracker.levelText,
                  }}
                >
                  {session.description}
                </p>

                {/* Duration */}
                <div
                  className="flex items-center gap-2 mt-0.5"
                  style={{
                    color: colors.elementTracker.levelText,
                  }}
                >
                  <Clock3 size={15} strokeWidth={1.5} />

                  <span className="text-[12px] sm:text-[13px]">
                    {session.duration}
                  </span>
                </div>
              </div>

              {/* Play Button */}
              <button
                onClick={() => onPlaySession?.(session)}
                aria-label={`Play ${session.title}`}
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                style={{
                  background: colors.elementTracker.iconColor,
                }}
              >
                <Play
                  size={20}
                  fill={colors.text.inverse}
                  color={colors.text.inverse}
                  strokeWidth={1}
                  className="ml-0.5"
                />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Reminder Banner */}
        <div
          className="mt-8 rounded-2xl flex items-center gap-4 sm:gap-5 px-4 sm:px-9 py-4 sm:py-5"
          style={{
            background: colors.secondary.DEFAULT,
          }}
        >
          {/* Lotus Icon */}
          <div
            className="w-[58px] h-[58px] sm:w-[68px] sm:h-[68px] rounded-full flex items-center justify-center shrink-0"
            style={{
              background: colors.suggestedMudras.iconBackground,
            }}
          >
            <Flower2
              size={38}
              strokeWidth={1.3}
              color={colors.elementTracker.elementText}
            />
          </div>

          {/* Reminder Text */}
          <p
            className="text-[14px] sm:text-[18px] leading-[1.4] font-medium"
            style={{
              color: colors.elementTracker.elementText,
            }}
          >
            Check in daily and observe shifts in your elements.
            <br className="hidden sm:block" />
            Small awareness brings big transformation.
          </p>
        </div>
      </div>
    </section>
  );
}