"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { IMAGES } from "../../assets/assets";

import {
  spacing,
  typography,
  colors,
} from "../../theme";

const ELEMENT_CONFIG = [
  { name: "Earth", icon: IMAGES.EarthElement },
  { name: "Water", icon: IMAGES.WaterElement },
  { name: "Fire", icon: IMAGES.FireElement },
  { name: "Air", icon: IMAGES.AirElement },
  { name: "Space", icon: IMAGES.SpaceElement },
];

export default function SuggestedMudrasElement({
  onViewAll,
  onElementClick,
  recommendations,
  isSubscribed = false,
}) {
  const router = useRouter();
  const [openElements, setOpenElements] = useState([]);

  const toggleElement = (elementName) => {
    setOpenElements((current) =>
      current.includes(elementName)
        ? current.filter((name) => name !== elementName)
        : [...current, elementName]
    );
  };

  const suggestedElements = useMemo(() => {
    const categories = [
      { key: "mudra", label: "Mudra" },
      { key: "nidra", label: "Yoga Nidra" },
      { key: "asanas", label: "Asana" },
      { key: "pranayam", label: "Pranayama" },
      { key: "meditation", label: "Meditation" },
    ];

    const allPractices = categories.flatMap(({ key, label }) =>
      (Array.isArray(recommendations?.[key]) ? recommendations[key] : []).map((item) => ({
        ...item,
        categoryLabel: label,
        practiceName:
          item.name ||
          item.Name ||
          item.title ||
          item.Title ||
          "Recommended Practice",
        practiceElement:
          item.element ||
          item.Elements ||
          item.Element ||
          "",
      }))
    );

    return ELEMENT_CONFIG.map((element) => {
      const elementPractices = allPractices.filter((practice) =>
        String(practice.practiceElement)
          .trim()
          .toLowerCase() === element.name.toLowerCase()
      );

      const names = elementPractices.map((practice) =>
        `${practice.practiceName} (${practice.categoryLabel})`
      );

      return {
        ...element,
        mudras: names.length > 0 ? names.join(", ") : "No recommendations available",
        count: `${elementPractices.length} ${elementPractices.length === 1 ? "Practice" : "Practices"}`,
        practiceItems: elementPractices,
        mudraItems: elementPractices,
      };
    });
  }, [recommendations]);

  const navigateToPractice = (practice) => {
    const id = practice.documentId || practice.id;
    if (!id) return;

    const routes = {
      Mudra: "/MudraDetailTemplate",
      "Yoga Nidra": "/YogaNidraSessionDetail",
      Asana: "/AsanasSessionDetail",
      Pranayama: "/PranaymSessionDetail",
      Meditation: "/MeditationDetail",
    };

    const route = routes[practice.categoryLabel];
    if (route) {
      router.push(`${route}?id=${encodeURIComponent(id)}`);
    }
  };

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
            Suggested Practices
          </h2>

          {/* <button
            type="button"
            onClick={onViewAll}
            className={s.viewAllButton}
            style={{ color: c.viewAll }}
          >
            View All
            <ChevronRight size={19} />
          </button> */}
        </div>

        {/* Suggested Practices List */}
        <div
          className={s.listWrapper}
          style={{
            backgroundColor: c.listBackground,
          }}
        >
          {!isSubscribed ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center px-5 py-8 text-center">
              <h3 className="text-[18px] sm:text-[20px] font-semibold" style={{ color: c.heading }}>
                Start Your Subscription
              </h3>
              <p className="mt-2 max-w-md text-[14px] sm:text-[15px]" style={{ color: c.mudraList }}>
                Start your subscription to enjoy recommended practices.
              </p>
              <button
                type="button"
                onClick={() => router.push("/PricingMembership")}
                className="mt-5 rounded-lg px-6 py-2.5 text-[14px] font-semibold"
                style={{ backgroundColor: c.viewAll, color: "#FFFFFF" }}
              >
                View Subscription Plans
              </button>
            </div>
          ) : (
            suggestedElements.map((element, index) => (
              <div key={element.name}>
                <button
                  type="button"
                  onClick={() =>
                    toggleElement(element.name)
                  }
                  className={s.row}
                  aria-expanded={openElements.includes(element.name)}
                  style={{
                    borderBottom:
                      !openElements.includes(element.name) &&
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
                      className={`transition-transform duration-200 ${
                        openElements.includes(element.name) ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Content */}
                {openElements.includes(element.name) && (
                  <div
                    className="px-4 sm:px-6 pb-4"
                    style={{
                      borderBottom:
                        index !== suggestedElements.length - 1
                          ? `1px solid ${c.rowDivider}`
                          : "none",
                    }}
                  >
                    {element.practiceItems.length > 0 ? (
                      element.practiceItems.map((practice, practiceIndex) => (
                        <button
                          type="button"
                          key={
                            practice.documentId ||
                            practice.id ||
                            `${practice.categoryLabel}-${practice.practiceName}-${practiceIndex}`
                          }
                          className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 mt-2 text-left cursor-pointer"
                          style={{ backgroundColor: c.iconBackground }}
                          onClick={() => navigateToPractice(practice)}
                        >
                          <span
                            className="text-[14px] sm:text-[15px] font-medium"
                            style={{ color: c.elementName }}
                          >
                            {practice.practiceName}
                          </span>
                          <span
                            className="shrink-0 rounded-full px-2.5 py-1 text-[11px] sm:text-[12px] font-medium"
                            style={{ backgroundColor: c.listBackground, color: c.count }}
                          >
                            {practice.categoryLabel}
                          </span>
                        </button>
                      ))
                    ) : (
                      <p className="px-3 py-3 text-[13px]" style={{ color: c.mudraList }}>
                        No recommendations available
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}