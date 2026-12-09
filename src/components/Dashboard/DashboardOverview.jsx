"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { IMAGES } from "../../assets/assets";
import { elementsService } from "../../services/apiService";

const ELEMENT_STYLES = {
    earth: { icon: IMAGES.EarthIcon, bg: "#DDF8E2" },
    water: { icon: IMAGES.WaterIcon, bg: "#DCEEFF" },
    fire: { icon: IMAGES.FireIcon, bg: "#FFF0E3" },
    air: { icon: IMAGES.AirIcon, bg: "#F0E6FF" },
    space: { icon: IMAGES.SpaceIcon, bg: "#F2E3FF" },
};

const getAssetUrl = (url) => {
    if (!url) return null;
    if (url.startsWith("http://") || url.startsWith("https://")) return url;

    const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
    if (!imageBaseUrl) return url;

    return `${imageBaseUrl.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
};

const faqs = [
    {
        question: "What are Mudras?",
        answer:
            "Mudras are symbolic hand gestures used to support focus, awareness and meditation.",
    },
    {
        question: "How to practice?",
        answer:
            "Sit comfortably, relax your body and gently position your fingers in the selected Mudra.",
    },
    {
        question: "Are they safe?",
        answer:
            "Mudras are generally gentle practices. Stop if you experience discomfort.",
    },
];

export default function DashboardOverview() {
    const [activeFaq, setActiveFaq] = useState(null);
    const [elements, setElements] = useState([]);
    const [elementsLoading, setElementsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await elementsService.getElements();
                const data = Array.isArray(response)
                    ? response
                    : response?.data?.data || response?.data || [];

                setElements(data.filter((item) => item.IsActive));
            } catch (error) {
                console.error("Error fetching elements data:", error);
                setElements([]);
            } finally {
                setElementsLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <section className="w-full px-3 py-3 md:px-5">
            {/* Added items-stretch (default but explicit) to ensure all grid items match heights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.35fr_1.5fr_0.58fr_0.75fr] gap-3 items-stretch">

                {/* ELEMENT BALANCE */}
              <div
                    className="relative isolate min-w-0 overflow-hidden h-full rounded-[22px] border border-[#E9E0FF] p-3 shadow-[0_4px_12px_rgba(112,80,180,0.10)] flex flex-col">
                    {/* Background Image */}
                    <Image
                        src={IMAGES.Background}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center -z-10"
                    />

                    {/* Light Overlay */}
                    <div className="absolute inset-0 bg-white/25 -z-10" />

                    {/* Heading */}
                    <div className="relative z-10 flex items-center gap-2 mb-4">
                        <Image
                            src={IMAGES.Energy}
                            alt="Element balance"
                            width={32}
                            height={32}
                            className="object-contain"
                        />

                        <h2 className="text-[20px] font-bold text-[#21116C]">
                            Element Balance
                        </h2>
                    </div>

                    {/* Elements */}
                    <div className="relative z-10 grid grid-cols-5 gap-1">
                        {elementsLoading ? (
                            Array.from({ length: 5 }).map((_, index) => (
                                <div key={index} className="flex flex-col items-center animate-pulse">
                                    <div className="w-11 h-11 rounded-full bg-[#E8E4F2] mb-1.5" />
                                    <div className="h-3 w-10 rounded bg-[#E8E4F2]" />
                                </div>
                            ))
                        ) : elements.length > 0 ? (
                            elements.map((item) => {
                                const code = String(item.Code || item.Name || "").toLowerCase();
                                const style = ELEMENT_STYLES[code] || {
                                    icon: IMAGES.Energy,
                                    bg: "#F0E6FF",
                                };
                                const apiImage = getAssetUrl(item.Image?.url);

                                return (
                                    <div
                                        key={item.documentId || item.id}
                                        className="flex flex-col items-center text-center min-w-0"
                                    >
                                        <div
                                            className="w-11 h-11 rounded-full flex items-center justify-center mb-1.5 overflow-hidden"
                                            style={{ backgroundColor: style.bg }}
                                        >
                                            {apiImage ? (
                                                <Image
                                                    src={apiImage}
                                                    alt={`${item.Name} element`}
                                                    width={26}
                                                    height={26}
                                                    className="object-contain"
                                                />
                                            ) : (
                                                <Image
                                                    src={style.icon}
                                                    alt={`${item.Name} element`}
                                                    width={26}
                                                    height={26}
                                                    className="object-contain"
                                                />
                                            )}
                                        </div>

                                        <p className="text-[12px] font-semibold text-[#25156F]">
                                            {item.Name}
                                        </p>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="col-span-5 text-center text-[12px] text-[#25156F]">
                                No elements available
                            </p>
                        )}
                    </div>
                </div>


                {/* DOWNLOAD APP */}
                <div className="relative min-w-0 overflow-hidden rounded-[22px] border border-[#E9E0FF] bg-gradient-to-r from-[#F2E9FF] via-[#EDE1FF] to-[#F8EDFF] p-4 shadow-[0_4px_12px_rgba(112,80,180,0.10)] h-full flex flex-col justify-center">

                    {/* Decorative flowers */}
                    <Image
                        src={IMAGES.Flower}
                        alt=""
                        width={48}
                        height={48}
                        className="absolute right-2 top-4 opacity-40 object-contain pointer-events-none"
                    />

                    <Image
                        src={IMAGES.Flower}
                        alt=""
                        width={40}
                        height={40}
                        className="absolute left-0 bottom-1 opacity-50 object-contain pointer-events-none"
                    />

                    <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 w-full h-full justify-center">

                        {/* App content */}
                        <div className="flex-1 min-w-0 flex flex-col items-start text-left w-full">
                            <h3 className="text-lg md:text-sm xl:text-sm font-bold text-[#25116D] leading-tight">
                                Download Our App
                            </h3>

                            <p className="text-xs md:text-sm xl:text-[10px] text-[#39247E] mt-1 max-w-[200px] sm:max-w-[220px]">
                                Your wellness journey, now in your pocket.
                            </p>

                            <div className="flex flex-col gap-1.5 mt-2.5 w-full items-start">
                                {[
                                    "Practice anytime, anywhere",
                                    "Track your progress",
                                ].map((text) => (
                                    <div
                                        key={text}
                                        className="flex items-start gap-2 text-xs text-[#35217A]"
                                    >
                                        <span className="w-4 h-4 mt-0.5 rounded-full bg-[#8B4CE8] flex items-center justify-center shrink-0 text-white text-[10px]">
                                            ✓
                                        </span>
                                        <span className="leading-tight">{text}</span>
                                    </div>
                                ))}
                            </div>

                            {/* App download buttons */}
                            <div className="flex flex-col items-stretch sm:items-start gap-2 mt-4 w-full">

                                {/* Main Download Button */}
                                <button className="w-full sm:w-max rounded-[10px] bg-gradient-to-r from-[#9B4DEB] to-[#7032D8] px-4 py-2 text-[11px] font-semibold text-white text-center shadow-md hover:opacity-90 transition-opacity">
                                    Download App ⌄
                                </button>

                                {/* App Store & Google Play */}
                                <div className="flex flex-wrap items-center gap-2 w-full">
                                    <button className="flex-1 sm:flex-none rounded-[10px] bg-black px-3 py-1.5 text-white text-[9px] leading-tight text-center hover:opacity-80 transition-opacity">
                                        <span className="block text-[7px]">Download on the</span>
                                        <span className="font-semibold text-[11px]">App Store</span>
                                    </button>

                                    <button className="flex-1 sm:flex-none rounded-[10px] bg-black px-3 py-1.5 text-white text-[9px] leading-tight text-center hover:opacity-80 transition-opacity">
                                        <span className="block text-[7px]">GET IT ON</span>
                                        <span className="font-semibold text-[11px]">Google Play</span>
                                    </button>
                                </div>

                            </div>
                        </div>

                        {/* App Illustration */}
                        <div className="hidden sm:flex shrink-0 justify-center items-center h-full w-[120px] xl:w-[160px]">
                            <div className="relative w-full h-[160px] xl:h-[190px] mt-2">
                                <Image
                                    src={IMAGES.Appscanner}
                                    alt="Mudras mobile app"
                                    fill
                                    sizes="(max-width: 1280px) 120px, 160px"
                                    className="object-contain object-bottom"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                {/* FAQ */}
                <div className="min-w-0 rounded-[22px] border border-[#E9E0FF] bg-gradient-to-br from-white to-[#F8F4FF] p-3 shadow-[0_4px_12px_rgba(112,80,180,0.10)] h-full flex flex-col">
                    <h3 className="flex items-center gap-1 text-sm font-bold text-[#24136E] mb-3 shrink-0">
                        FAQ
                    </h3>

                    <div className="flex flex-col gap-2 overflow-y-auto">
                        {faqs.map((faq, index) => (
                            <div
                                key={faq.question}
                                className="rounded-xl border border-[#E9E0FF] bg-white shadow-sm overflow-hidden shrink-0"
                            >
                                <button
                                    onClick={() =>
                                        setActiveFaq(activeFaq === index ? null : index)
                                    }
                                    className="w-full flex items-center justify-between gap-1 px-2.5 py-2.5 text-left"
                                >
                                    <span className="text-[11px] font-semibold text-[#28166F]">
                                        {faq.question}
                                    </span>

                                    <span
                                        className={`text-lg leading-none font-medium shrink-0 text-[#321A88] transition-transform duration-300 ${activeFaq === index ? "rotate-45" : ""
                                            }`}
                                    >
                                        +
                                    </span>
                                </button>

                                {activeFaq === index && (
                                    <p className="px-2.5 pb-3 text-[10px] leading-relaxed text-gray-600">
                                        {faq.answer}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* RECOMMENDED FOR YOU */}
                <div
                    className="relative isolate min-w-0 overflow-hidden h-full rounded-[22px] border border-[#E9E0FF] p-3 shadow-[0_4px_12px_rgba(112,80,180,0.10)] flex flex-col"
                >
                    {/* Background Image */}
                    <Image
                        src={IMAGES.EtherealBackground}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center -z-10"
                    />

                    {/* Light Overlay */}
                    <div className="absolute inset-0 bg-white/20 -z-10" />

                    {/* Heading */}
                    <div className="relative z-10 flex items-center gap-2 mb-3 shrink-0">
                        <Image
                            src={IMAGES.Energy}
                            alt=""
                            width={20}
                            height={20}
                            className="object-contain"
                        />

                        <h3 className="text-sm font-bold text-[#24136E] whitespace-nowrap">
                            Recommended for You
                        </h3>
                    </div>

                    {/* Meditation Content */}
                    <div className="relative z-10 flex items-center gap-3 h-full">
                        <div className="relative w-[88px] h-[88px] shrink-0 rounded-xl overflow-hidden">
                            <Image
                                src={IMAGES.Meditation}
                                alt="Lotus meditation"
                                fill
                                sizes="88px"
                                className="object-cover"
                            />
                        </div>

                        <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-[#25156F]">
                                Calm Your Mind
                            </h4>

                            <p className="text-[10px] leading-snug text-[#49368A] mt-1">
                                A gentle meditation to release stress and restore inner peace.
                            </p>

                            <div className="flex items-center gap-1 mt-2 text-[#39277D]">
                                <Image
                                    src={IMAGES.Clock}
                                    alt=""
                                    width={14}
                                    height={14}
                                    className="object-contain"
                                />
                                <span className="text-[10px] font-medium">15 min</span>
                            </div>
                        </div>

                        <button
                            aria-label="Play meditation"
                            className="w-8 h-8 shrink-0 rounded-full border border-[#E7D8FF] bg-white flex items-center justify-center text-[#8D4DE8] shadow-sm hover:bg-[#F4EBFF] transition-colors mt-auto self-center"
                        >
                            <span className="text-sm ml-0.5">▶</span>
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}