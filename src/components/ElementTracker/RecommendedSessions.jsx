"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Clock3,
  ChevronRight,
  Play,
  Flower2,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { IMAGES } from "../../assets/assets";
import { spacing, colors } from "../../theme";


const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const getMediaUrl = (media) => {
  const url = media?.url;

  if (!url) return null;

  if (url.startsWith("http")) return url;

  return `${IMAGE_BASE_URL}${url}`;
};
const getDescription = (description) => {
  if (typeof description === "string") return description;
  if (Array.isArray(description)) {
    return description
      .flatMap((block) => block?.children || [])
      .map((child) => child?.text)
      .filter(Boolean)
      .join(" ");
  }
  return "Recommended for your element balance";
};

const findArray = (item, names) => {
  const entries = Object.entries(item || {});
  for (const name of names) {
    const entry = entries.find(([key]) => key.toLowerCase() === name.toLowerCase());
    if (entry && Array.isArray(entry[1])) return entry[1];
  }
  return [];
};

const formatDuration = (seconds, fallback) => {
  if (!seconds && !fallback) return "Flexible duration";
  const value = Number(seconds);
  if (value > 0) {
    const minutes = Math.round(value / 60);
    return `${minutes} min`;
  }
  return fallback ? `${fallback} min` : "Flexible duration";
};

export default function RecommendedSessions({
  onViewAll,
  onPlaySession,
  recommendations,
  isSubscribed = false,
}) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");

  const allSessions = useMemo(() => {
    const normalized = [];
    const seen = new Set();

    const addSession = (session, mediaType, sessionType, category) => {
      if (!session) return;
      const documentId = session.documentId || session.id;
      const key = `${category}-${mediaType}-${sessionType}-${documentId || session.title || session.Name}`;
      if (seen.has(key)) return;
      seen.add(key);

      const title = session.title || session.title || session.Name || session.name || "Recommended Session";
      const thumbnail = session.thumbnail?.formats?.small || session.thumbnail?.formats?.thumbnail || session.thumbnail;
      normalized.push({
        documentId,
        title,
        description: getDescription(session.description),
        duration: formatDuration(session.durationInSeconds, session.Duration),
        image: getMediaUrl(thumbnail),
        mediaType,
        sessionType,
        category,
        raw: session,
      });
    };

    const categoryLabels = {
      mudra: "Mudra",
      nidra: "Yoga Nidra",
      meditation: "Meditation",
      pranayam: "Pranayama",
      asanas: "Asanas",
    };

    Object.entries(recommendations || {}).forEach(([categoryKey, categoryItems]) => {
      if (!Array.isArray(categoryItems)) return;
      const category = categoryLabels[categoryKey] || categoryKey;

      categoryItems.forEach((item) => {
        findArray(item, ["audioSingleSessions", "AudioSingleSessions"]).forEach((session) =>
          addSession(session, "Audio", "Single", category)
        );
        findArray(item, ["videoSingleSessions", "VideoSingleSessions"]).forEach((session) =>
          addSession(session, "Video", "Single", category)
        );
        findArray(item, ["audio_playlists", "AudioPlaylist", "AudioPlaylists"]).forEach((session) =>
          addSession(session, "Audio", "Playlist", category)
        );
        findArray(item, ["video_playlists", "VideoPlaylist", "VideoPlaylists"]).forEach((session) =>
          addSession(session, "Video", "Playlist", category)
        );
      });
    });

    return normalized;
  }, [recommendations]);

  const categoryFilteredSessions = activeCategory === "All"
    ? allSessions
    : allSessions.filter((session) => session.category === activeCategory);

  const filteredSessions = activeFilter === "All"
    ? categoryFilteredSessions
    : categoryFilteredSessions.filter((session) => session.mediaType === activeFilter);

  const singleSessions = filteredSessions.filter((session) => session.sessionType === "Single");
  const playlistSessions = filteredSessions.filter((session) => session.sessionType === "Playlist");

  const sessionGroups = [
    { label: "Single Sessions", items: singleSessions },
    { label: "Playlists", items: playlistSessions },
  ].filter((group) => group.items.length > 0);

  const filterTabs = [
    { label: "All", count: categoryFilteredSessions.length },
    { label: "Audio", count: categoryFilteredSessions.filter((session) => session.mediaType === "Audio").length },
    { label: "Video", count: categoryFilteredSessions.filter((session) => session.mediaType === "Video").length },
  ];

  const categoryTabs = [
    { label: "All", count: allSessions.length },
    { label: "Mudra", count: allSessions.filter((session) => session.category === "Mudra").length },
    { label: "Yoga Nidra", count: allSessions.filter((session) => session.category === "Yoga Nidra").length },
    { label: "Meditation", count: allSessions.filter((session) => session.category === "Meditation").length },
    { label: "Pranayama", count: allSessions.filter((session) => session.category === "Pranayama").length },
    { label: "Asanas", count: allSessions.filter((session) => session.category === "Asanas").length },
  ];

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

          {/* <button
            onClick={onViewAll}
            className="flex items-center gap-1 text-[15px] sm:text-[16px] shrink-0"
            style={{
              color: colors.suggestedMudras.viewAll,
            }}
          >
            View All
            <ChevronRight size={19} />
          </button> */}
        </div>

        {!isSubscribed ? (
          <div
            className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border px-5 py-8 text-center"
            style={{
              background: colors.background.primary,
              borderColor: colors.border.dark,
            }}
          >
            <h3
              className="text-[18px] sm:text-[20px] font-semibold"
              style={{ color: colors.elementTracker.title }}
            >
              Start Your Subscription
            </h3>
            <p
              className="mt-2 max-w-md text-[14px] sm:text-[15px]"
              style={{ color: colors.elementTracker.levelText }}
            >
              Start your subscription to enjoy recommended sessions.
            </p>
            <button
              type="button"
              onClick={() => router.push("/PricingMembership")}
              className="mt-5 rounded-lg px-6 py-2.5 text-[14px] font-semibold"
              style={{ background: colors.elementTracker.iconColor, color: colors.text.inverse }}
            >
              View Subscription Plans
            </button>
          </div>
        ) : (
          <>
            {/* Practice Category Filter */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {categoryTabs.map((tab) => {
                const isActive = activeCategory === tab.label;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setActiveCategory(tab.label)}
                    className="shrink-0 px-3 py-2 rounded-lg text-[13px] sm:text-[14px] font-medium transition-all"
                    style={{
                      background: isActive ? colors.elementTracker.iconColor : colors.background.primary,
                      color: isActive ? colors.text.inverse : colors.elementTracker.title,
                      border: `1px solid ${colors.suggestedMudras.rowDivider}`,
                    }}
                  >
                    {tab.label}
                    {tab.count > 0 && (
                      <span className={`ml-1.5 ${isActive ? "opacity-80" : "text-gray-500"}`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Filter Tabs */}
            <div className="flex justify-end gap-2 mb-5">
              {filterTabs.map((tab) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveFilter(tab.label)}
                  className={`
                    px-3 sm:px-4 py-2 rounded-lg
                    text-[14px] sm:text-[15px] font-medium
                    transition-all
                    ${activeFilter === tab.label ? "bg-white shadow-md" : "bg-transparent"}
                  `}
                  style={{
                    color: colors.elementTracker.title,
                    borderColor: colors.suggestedMudras.rowDivider,
                  }}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span
                      className={`
                        ml-2
                        text-[12px] sm:text-[13px]
                        ${activeFilter === tab.label ? "text-primary-500" : "text-gray-500"}
                      `}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Sessions Card */}
            <div
              className="w-full overflow-hidden rounded-xl border bg-white"
              style={{
                background: colors.background.primary,
                borderColor: colors.border.dark,
              }}
            >
              {filteredSessions.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  No sessions found for the selected filter.
                </div>
              ) : (
                <div>
                  {sessionGroups.map((group) => (
                    <div key={group.label}>
                      <div
                        className="px-4 py-3 text-[13px] font-semibold uppercase tracking-wide"
                        style={{ color: colors.elementTracker.levelText }}
                      >
                        {group.label}
                      </div>
                      {group.items.map((session, index) => (
                        <div
                          key={`${session.mediaType}-${session.sessionType}-${session.documentId || session.title}-${index}`}
                          className={`flex items-center gap-3 sm:gap-5 px-3 sm:px-5 py-3 sm:py-4 ${index !== group.items.length - 1 ? "border-b" : ""}`}
                          style={{
                            borderColor: colors.suggestedMudras.rowDivider,
                            minHeight: "107px",
                          }}
                        >
                          <div className="relative w-[88px] h-[68px] sm:w-[108px] sm:h-[69px] shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={session.image || IMAGES.EarthElement}
                              alt={session.title}
                              fill
                              sizes="(max-width: 640px) 88px, 108px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col gap-1">
                            <h3
                              className="text-[16px] sm:text-[19px] font-medium truncate"
                              style={{ color: colors.elementTracker.elementText }}
                            >
                              {session.title}
                            </h3>
                            <p
                              className="text-[11px] sm:text-[12px] truncate"
                              style={{ color: colors.elementTracker.levelText }}
                            >
                              {session.description}
                            </p>
                            <div
                              className="flex items-center gap-2 mt-0.5"
                              style={{ color: colors.elementTracker.levelText }}
                            >
                              <Clock3 size={15} strokeWidth={1.5} />
                              <span className="text-[12px] sm:text-[13px]">{session.duration}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => onPlaySession?.(session)}
                            aria-label={`Play ${session.title}`}
                            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                            style={{ background: colors.elementTracker.iconColor }}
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
                  ))}
                </div>
              )}
            </div>
          </>
        )}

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