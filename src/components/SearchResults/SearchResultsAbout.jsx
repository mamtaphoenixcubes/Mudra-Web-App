"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

import { typography, spacing, maxW } from "../../theme";
import { IMAGES } from "../../assets/assets";
import { useTheme } from "../../context/ThemeContext";

import Container from "../../common/Container";
import Section from "../../common/Section";
import SiteContainer from "../../common/SiteContainer";

const CATEGORY_META = {
    mudra: { icon: IMAGES.HastaMudras, iconBg: "var(--journey-card)" },
    yoga: { icon: IMAGES.HastaMudras, iconBg: "var(--about-card)" },
    blog: { icon: IMAGES.Blog, iconBg: "var(--balance-the-elements-card)" },
    library: { icon: IMAGES.IconPractice, iconBg: "var(--holistic-bg)" },
    page: { icon: IMAGES.OngoingStudies, iconBg: "var(--problem-3)" },
};

const IMAGE_BASE_URL = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "").replace(/\/+$/, "");
const DETAIL_ROUTES = {
    mudra: "/MudraDetailTemplate",
    "yoga nidra": "/YogaNidraSessionDetail",
    yoganidra: "/YogaNidraSessionDetail",
    nidra: "/YogaNidraSessionDetail",
    asana: "/AsanasSessionDetail",
    asanas: "/AsanasSessionDetail",
    pranayama: "/PranaymSessionDetail",
    pranayam: "/PranaymSessionDetail",
    meditation: "/MeditationDetail",
    blog: "/BlogDetailPage",
};

function normalizeSearchResponse(response) {
    let payload = response?.data ?? response;
    if (payload?.data !== undefined && !Array.isArray(payload)) payload = payload.data;

    let groupedItems = [];
    if (Array.isArray(payload)) {
        groupedItems = payload.map((item) => [item?.category || item?.type || item?.contentType || "Pages", item]);
    } else if (payload && typeof payload === "object") {
        const collection = payload.results || payload.items || payload.searchResults || payload.documents || payload.hits;
        if (Array.isArray(collection)) {
            groupedItems = collection.map((entry) => {
                const item = entry?._source || entry;
                return [item.category || item.type || item.contentType || "Pages", item];
            });
        } else {
            Object.entries(payload).forEach(([category, entries]) => {
                if (Array.isArray(entries)) entries.forEach((entry) => groupedItems.push([category, entry?._source || entry]));
                else if (Array.isArray(entries?.items)) entries.items.forEach((entry) => groupedItems.push([category, entry?._source || entry]));
            });
        }
    }

    const groups = {};
    groupedItems.forEach(([rawCategory, rawItem]) => {
        if (!rawItem || typeof rawItem !== "object") return;
        const item = rawItem.attributes || rawItem;
        const categoryValue = rawCategory?.name || rawCategory?.title || rawCategory?.slug || rawCategory;
        const category = String(categoryValue || "Pages").replace(/[_-]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
        const title = item.title || item.name || item.heading || item.label || "Untitled result";
        const rawImage = (typeof item.image === "string" ? item.image : "")
            || item.image?.data?.attributes?.formats?.thumbnail?.url
            || item.image?.data?.attributes?.url
            || item.image?.formats?.thumbnail?.url
            || item.image?.url
            || item.imageUrl
            || item.image_url
            || item.thumbnail?.url
            || item.thumbnail
            || item.cover?.url
            || "";
        const image = typeof rawImage === "string"
            ? (/^(https?:)?\/\//i.test(rawImage) ? rawImage : `${IMAGE_BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`)
            : "";
        const type = String(item.type || categoryValue || "").trim().toLowerCase().replace(/[_-]/g, " ");
        const detailRoute = DETAIL_ROUTES[type];
        const detailId = item.documentId || item.id;
        const href = detailRoute && detailId
            ? `${detailRoute}?id=${encodeURIComponent(detailId)}`
            : item.url || item.href || item.link || item.permalink || (item.slug ? `/${item.slug}` : "#");
        const rawDescription = item.description || item.summary || item.excerpt || item.content || "";
        const description = typeof rawDescription === "string"
            ? rawDescription
            : Array.isArray(rawDescription)
                ? rawDescription.map((block) => (block.children || []).map((child) => child.text || "").join(" ")).join(" ")
                : rawDescription.text || "";
        const meta = Object.entries(CATEGORY_META).find(([key]) => category.toLowerCase().includes(key))?.[1];

        if (!groups[category]) {
            groups[category] = {
                icon: meta?.icon || null,
                iconBg: meta?.iconBg || "var(--journey-card)",
                total: 0,
                items: [],
                viewAllLabel: `View all ${category} results`,
            };
        }
        groups[category].total += 1;
        groups[category].items.push({
            title,
            desc: description,
            href,
            image,
            imageAlt: item.image?.alternativeText || title,
            type,
            documentId: item.documentId,
            id: item.id,
            relevance: item.relevance,
            updatedAt: item.updatedAt,
            linkLabel: item.linkLabel || "View result",
        });
    });

    return { groups, total: groupedItems.length };
}

function ArrowRight({ className = "w-3.5 h-3.5", color }) {
    return (
        <motion.svg
            viewBox="0 0 16 16"
            fill="none"
            className={className}
            stroke={color || "currentColor"}
            strokeWidth={2}
            whileHover={{ x: 3 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
        >
            <path
                d="M3 8h10M9 4l4 4-4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </motion.svg>
    );
}

export default function SearchResultsPage({ response, query, loading, error }) {
    const { dark, textColor } = useTheme();
console.log(response,"response");

    const sectionRef = useRef(null);

    const isInView = useInView(sectionRef, {
        once: true,
        amount: 0.05,
        margin: "-50px",
    });

    const [activeTab, setActiveTab] = useState("All");
    const { groups: results, total } = useMemo(
        () => normalizeSearchResponse(response),
        [response]
    );
    const categories = ["All", ...Object.keys(results)];

    const visibleCategories =
        activeTab === "All"
            ? Object.entries(results)
            : Object.entries(results).filter(
                ([key]) => key === activeTab
            );

    // Animation variants
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const categoryVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.97 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: {
                delay: i * 0.05 + 0.2,
                duration: 0.4,
                ease: "easeOut",
            },
        }),
    };

    const tabVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.05 + 0.1,
                duration: 0.4,
                ease: "easeOut",
            },
        }),
    };

    return (
        <Section
            className={`search-results-page ${spacing.sectionPaddingX} ${spacing.searchPage.mainPadding}`}
            sx={{
                width: "100%",
                maxWidth: "100%",
                minHeight: "100vh",
                backgroundColor: dark ? "#111827" : "#ffffff",
            }}
        >
            <SiteContainer
                sx={{
                    width: "100%",
                    maxWidth: "1600px",
                    py: 0,
                }}
            >
                <Container
                    className="search-results-container"
                    sx={{
                        width: "100%",
                        maxWidth: "100%",
                        px: 0,
                    }}
                >
                    <motion.main
                        ref={sectionRef}
                        className="w-full"
                        style={{
                            width: "100%",
                            maxWidth: "100%",
                            backgroundColor: dark
                                ? "#111827"
                                : "#ffffff",
                        }}
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.div
                            className={`${maxW.sectionBody} w-full`}
                            style={{
                                width: "100%",
                                maxWidth: "100%",
                            }}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {/* Top bar */}
                            <motion.div
                                className={`flex flex-col sm:flex-row items-center justify-between ${spacing.searchGaps.topBar} ${spacing.searchBorders.topBorder} ${spacing.searchPage.topBar}`}
                                style={{
                                    width: "100%",
                                    borderColor: dark
                                        ? "#374151"
                                        : "#e5e7eb",
                                }}
                                initial={{ opacity: 0, y: -10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.p
                                    className={typography.searchPage.resultCount}
                                    style={{
                                        color: dark
                                            ? "#ffffff"
                                            : "#0F0F0F99",
                                    }}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {loading ? "Searching…" : `About ${total} results found`}
                                </motion.p>

                                {/* Tab bar */}
                                <div
                                    className={`flex items-center justify-start sm:justify-center ${spacing.searchGaps.tabBar} overflow-x-auto scrollbar-hide w-full sm:w-auto`}
                                >
                                    {categories.map((cat, index) => (
                                        <motion.button
                                            key={cat}
                                            type="button"
                                            onClick={() => setActiveTab(cat)}
                                            className={`
                                                px-2.5 sm:px-3 py-1.5
                                                ${typography.searchPage.tabButton}
                                                ${spacing.searchBorders.tabBorder}
                                                ${activeTab === cat
                                                    ? typography.searchPage.activeTab
                                                    : typography.searchPage.inactiveTab
                                                }
                                            `}
                                            style={{
                                                color:
                                                    activeTab === cat
                                                        ? textColor
                                                        : dark
                                                            ? "#fcfdfd"
                                                            : "#0F0F0F",
                                                borderColor:
                                                    activeTab === cat
                                                        ? textColor
                                                        : "transparent",
                                            }}
                                            custom={index}
                                            variants={tabVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            whileHover={{
                                                scale: 1.05,
                                                transition: {
                                                    duration: 0.2,
                                                },
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            {cat}
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Category sections */}
                            <motion.div
                                className={`${maxW.content} w-full`}
                                style={{
                                    width: "100%",
                                    maxWidth: "80%",
                                }}
                                variants={containerVariants}
                                initial={false}
                                animate="visible"
                            >
                                {loading && (
                                    <p className="py-8 text-center" style={{ color: dark ? "#e5e7eb" : "#4b5563" }}>
                                        Loading results for “{query}”…
                                    </p>
                                )}
                                {!loading && query && (error || total === 0) && (
                                    <p className="py-8 text-center" style={{ color: dark ? "#e5e7eb" : "#4b5563" }}>
                                        No results found for “{query}”.
                                    </p>
                                )}
                                {visibleCategories.map(
                                    ([catKey, cat], catIdx) => (
                                        <motion.section
                                            key={catKey}
                                            className={`${spacing.searchPage.categorySection} w-full`}
                                            style={{
                                                width: "100%",
                                            }}
                                            variants={categoryVariants}
                                            initial="visible"
                                            animate="visible"
                                        >
                                            {/* Two-column layout */}
                                            <div
                                                className={`flex ${spacing.searchGaps.categoryIcon} items-start w-full`}
                                            >
                                                {/* Category icon */}
                                                <motion.div
                                                    className={spacing.searchWidths.categoryIconColumn}
                                                    style={{
                                                        width: "48px",
                                                        height: "75px",
                                                        minWidth: "75px",
                                                        flexShrink: 0,
                                                    }}
                                                    whileHover={{
                                                        scale: 1.1,
                                                        rotate: 5,
                                                        transition: {
                                                            duration: 0.2,
                                                        },
                                                    }}
                                                >
                                                    <div
                                                        className={`${spacing.searchIcons.categoryIconContainer} rounded-full flex items-center justify-center`}
                                                        style={{
                                                            width: "100%",
                                                            height: "100%",
                                                            backgroundColor: cat.iconBg,
                                                        }}
                                                    >
                                                        {cat.icon ? (
                                                            <Image
                                                                src={cat.icon}
                                                                alt={catKey}
                                                                width={40}
                                                                height={40}
                                                                className={`${spacing.searchIcons.categoryIconImage} object-contain`}
                                                                style={{
                                                                    width: "30px",
                                                                    height: "30px",
                                                                }}
                                                            />
                                                        ) : (
                                                            <span
                                                                className={typography.searchPage.iconPlaceholder}
                                                                style={{
                                                                    color: dark ? "#ffffff" : "#6b7280",
                                                                    fontSize: "28px",
                                                                }}
                                                            >
                                                                {catKey[0]}
                                                            </span>
                                                        )}
                                                    </div>
                                                </motion.div>

                                                {/* Category content */}
                                                <div
                                                    className={`${spacing.searchWidths.resultContent} min-w-0 flex-1`}
                                                    style={{
                                                        width: "100%",
                                                        maxWidth: "100%",
                                                    }}
                                                >
                                                    <motion.h2
                                                        className={`${typography.searchPage.categoryHeading} ${spacing.searchPage.categoryHeading} text-left`}
                                                        style={{
                                                            color: dark
                                                                ? "#f0f0f0"
                                                                : "#0F0F0F",
                                                        }}
                                                        whileHover={{
                                                            scale: 1.02,
                                                        }}
                                                        transition={{
                                                            duration: 0.2,
                                                        }}
                                                    >
                                                        {catKey}{" "}
                                                        <span
                                                            className={typography.searchPage.categoryCount}
                                                            style={{
                                                                color: dark
                                                                    ? "#f0f0f0"
                                                                    : "#0F0F0F",
                                                            }}
                                                        >
                                                            ({cat.total})
                                                        </span>
                                                    </motion.h2>

                                                    {/* Result rows */}
                                                    <div className="flex flex-col w-full">
                                                        {cat.items.map(
                                                            (item, itemIdx) => (
                                                                <motion.div
                                                                    key={`${catKey}-${item.title}`}
                                                                    custom={itemIdx}
                                                                    variants={itemVariants}
                                                                    initial="visible"
                                                                    animate="visible"
                                                                >
                                                                    <motion.div
                                                                        className="w-full"
                                                                        whileHover={{
                                                                            x: 3,
                                                                            transition: {
                                                                                duration: 0.2,
                                                                            },
                                                                        }}
                                                                    >
                                                                        <Link href={item.href} className={`flex w-full flex-col sm:flex-row sm:items-start ${spacing.searchGaps.resultRowInner} ${spacing.searchPage.resultRow} text-left`}>
                                                                        {/* Result title */}
                                                                        <motion.p
                                                                            className={`${typography.searchPage.resultTitle} ${spacing.searchWidths.titleColumn} shrink-0`}
                                                                            style={{
                                                                                color: dark
                                                                                    ? "#f0f0f0"
                                                                                    : "#0F0F0F",
                                                                            }}
                                                                            whileHover={{
                                                                                scale: 1.02,
                                                                                transition: {
                                                                                    duration: 0.2,
                                                                                },
                                                                            }}
                                                                        >
                                                                            {item.title}
                                                                        </motion.p>

                                                                        {/* Description and link */}
                                                                        <div
                                                                            className={`${spacing.searchWidths.resultContent} min-w-0 flex-1`}
                                                                        >
                                                                            {item.image && (
                                                                                <Image
                                                                                    src={item.image}
                                                                                    alt={item.imageAlt}
                                                                                    width={80}
                                                                                    height={60}
                                                                                    unoptimized
                                                                                    className="mb-2 h-14 w-20 rounded object-cover"
                                                                                />
                                                                            )}
                                                                            <p
                                                                                className={typography.searchPage.resultDescription}
                                                                                style={{
                                                                                    color: dark
                                                                                        ? "#ffffff"
                                                                                        : "#4b5563",
                                                                                }}
                                                                            >
                                                                                {item.desc}
                                                                            </p>
                                                                            {(item.relevance != null || item.updatedAt) && (
                                                                                <p className="mt-1 text-xs" style={{ color: dark ? "#9ca3af" : "#6b7280" }}>
                                                                                    {item.relevance != null && `Relevance: ${item.relevance}`}
                                                                                    {item.relevance != null && item.updatedAt && " · "}
                                                                                    {item.updatedAt && `Updated ${new Date(item.updatedAt).toLocaleDateString()}`}
                                                                                </p>
                                                                            )}

                                                                            <motion.span
                                                                                className={`inline-flex items-center ${spacing.searchGaps.viewAllLink} ${typography.searchPage.resultLink} justify-start`}
                                                                                style={{
                                                                                    color: dark
                                                                                        ? "#f0f0f0"
                                                                                        : "#0F0F0F",
                                                                                }}
                                                                                whileHover={{
                                                                                    x: 3,
                                                                                    transition: {
                                                                                        duration: 0.2,
                                                                                    },
                                                                                }}
                                                                            >
                                                                                {item.linkLabel}
                                                                                <ArrowRight
                                                                                    className={spacing.searchIcons.arrowIcon}
                                                                                    color="#0F0F0F"
                                                                                />
                                                                            </motion.span>
                                                                        </div>
                                                                        </Link>
                                                                    </motion.div>

                                                                    {/* Result divider */}
                                                                    {itemIdx <
                                                                        cat.items.length -
                                                                        1 && (
                                                                            <motion.div
                                                                                className={spacing.searchBorders.resultDivider}
                                                                                style={{
                                                                                    borderColor:
                                                                                        dark
                                                                                            ? "#868181"
                                                                                            : "#f3f4f6",
                                                                                }}
                                                                                initial={{
                                                                                    scaleX: 0,
                                                                                }}
                                                                                whileInView={{
                                                                                    scaleX: 1,
                                                                                }}
                                                                                viewport={{
                                                                                    once: true,
                                                                                }}
                                                                                transition={{
                                                                                    duration: 0.4,
                                                                                    delay:
                                                                                        itemIdx *
                                                                                        0.05 +
                                                                                        0.2,
                                                                                }}
                                                                            />
                                                                        )}
                                                                </motion.div>
                                                            )
                                                        )}
                                                    </div>

                                                    {/* View all link */}
                                                    <motion.div
                                                        className={`${spacing.searchPage.viewAllLink} text-left`}
                                                        whileHover={{ x: 3 }}
                                                        transition={{
                                                            duration: 0.2,
                                                        }}
                                                    >
                                                        <a
                                                            href="#"
                                                            className={`inline-flex items-center ${spacing.searchGaps.viewAllLink} ${typography.searchPage.viewAllLink} justify-start`}
                                                            style={{
                                                                borderColor:
                                                                    dark
                                                                        ? "#868181"
                                                                        : "#f3f4f6",
                                                            }}
                                                        >
                                                            {cat.viewAllLabel}
                                                            <ArrowRight
                                                                className={spacing.searchIcons.arrowIcon}
                                                                style={{
                                                                    borderColor:
                                                                        dark
                                                                            ? "#868181"
                                                                            : "#f3f4f6",
                                                                }}
                                                            />
                                                        </a>
                                                    </motion.div>
                                                </div>
                                            </div>

                                            {/* Category divider */}
                                            {catIdx <
                                                visibleCategories.length - 1 && (
                                                    <motion.div
                                                        className={spacing.searchBorders.sectionDivider}
                                                        style={{
                                                            borderColor: dark
                                                                ? "#ffffff"
                                                                : "#f3f4f6",
                                                        }}
                                                        initial={{ scaleX: 0 }}
                                                        whileInView={{
                                                            scaleX: 1,
                                                        }}
                                                        viewport={{ once: true }}
                                                        transition={{
                                                            duration: 0.5,
                                                            delay:
                                                                catIdx * 0.1 + 0.2,
                                                        }}
                                                    />
                                                )}
                                        </motion.section>
                                    )
                                )}
                            </motion.div>
                        </motion.div>
                    </motion.main>
                </Container>
            </SiteContainer>
        </Section>
    );
}