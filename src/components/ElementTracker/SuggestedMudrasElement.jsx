"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";

import { IMAGES } from "../../assets/assets";

import {
  spacing,
  typography,
  colors,
} from "../../theme";

const suggestedElements = [
  {
    name: "Earth",
    mudras: "Prithvi Mudra, Apan Mudra, Bhumi Sparsha Mudra",
    count: "3 Mudras",
    icon: IMAGES.Mind,
  },
  {
    name: "Water",
    mudras: "Varuna Mudra, Jal Mudra, Shankh Mudra",
    count: "3 Mudras",
    icon: IMAGES.Mind,
  },
  {
    name: "Fire",
    mudras: "Agni Mudra, Surya Mudra, Pitta Shamak Mudra",
    count: "3 Mudras",
    icon: IMAGES.Mind,
  },
  {
    name: "Air",
    mudras: "Vayu Mudra, Prana Mudra, Anahata Mudra",
    count: "3 Mudras",
    icon: IMAGES.Mind,
  },
  {
    name: "Space",
    mudras: "Akash Mudra, Shonya Mudra, Dhyana Mudra",
    count: "3 Mudras",
    icon: IMAGES.Mind,
  },
];

export default function SuggestedMudrasElement({
  onViewAll,
  onElementClick,
}) {
  const s = spacing.suggestedMudras;
  const t = typography.suggestedMudras;
  const c = colors.suggestedMudras;

  return (
    <section
      className={`${spacing.recommendedSessions.page} w-full box-border`}
      style={{ fontFamily: "inherit" }}
    >
      <div className={spacing.elementTracker.container}>
        {/* Header */}
        <div className={s.header}>
          <h2
            className={t.heading}
            style={{ color: c.heading }}
          >
            Suggested Mudras
          </h2>

          <button
            type="button"
            onClick={onViewAll}
            className={s.viewAllButton}
            style={{ color: c.viewAll }}
          >
            View All
            <ChevronRight size={19} />
          </button>
        </div>

        {/* Suggested Mudras List */}
        <div
          className={s.listWrapper}
          style={{
            backgroundColor: c.listBackground,
          }}
        >
          {suggestedElements.map((element, index) => (
            <button
              key={element.name}
              type="button"
              onClick={() => onElementClick?.(element)}
              className={s.row}
              style={{
                borderBottom:
                  index !== suggestedElements.length - 1
                    ? `1px solid ${c.rowDivider}`
                    : "none",
              }}
            >
              {/* Element Icon */}
              <div
                className={s.iconCircle}
                style={{
                  backgroundColor: c.iconBackground,
                  borderColor: c.iconBorder,
                }}
              >
                <Image
                  src={element.icon}
                  alt={`${element.name} element`}
                  width={39}
                  height={39}
                  className={s.iconImage}
                />
              </div>

              {/* Element Details */}
              <div className={s.detailsWrapper}>
                <h3
                  className={t.elementName}
                  style={{ color: c.elementName }}
                >
                  {element.name}
                </h3>

                <p
                  className={t.mudraList}
                  style={{ color: c.mudraList }}
                >
                  {element.mudras}
                </p>
              </div>

              {/* Count and Arrow */}
              <div className={s.countWrapper}>
                <span
                  className={t.count}
                  style={{ color: c.count }}
                >
                  {element.count}
                </span>

                <ChevronRight
                  size={23}
                  color={c.arrow}
                  strokeWidth={2}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}