"use client";

import Image from "next/image";
import { IMAGES } from "../../assets/assets";

const categories = [
  {
    title: "Mudras",
    subtitle: "Heal with your hands",
    icon: IMAGES.Mudras,
    bg: "#FFF0E9",
    iconBg: "#FFE0CD",
    color: "#FF873F",
    link: "/MudraLibrary",
  },
  {
    title: "Yoga Nidra",
    subtitle: "Deep Rest & Renewal",
    icon: IMAGES.YogaNidra,
    bg: "#F2EBFF",
    iconBg: "#E3D5FF",
    color: "#9565F5",
    link: "/YogaNidraLibrary",
  },
  {
    title: "Pranayam",
    subtitle: "Breathe Better",
    icon: IMAGES.Breath,
    bg: "#EAF9E8",
    iconBg: "#D5F4D0",
    color: "#36C94A",
    link: "/Pranayam",
  },
  {
    title: "Asanas",
    subtitle: "Move with Awareness",
    icon: IMAGES.BodyBalance,
    bg: "#FFF0E5",
    iconBg: "#FFE0C2",
    color: "#F69A25",
    link: "/asanas",
  },
  {
    title: "Meditation",
    subtitle: "Find Inner Peace",
    icon: IMAGES.Flower,
    bg: "#F7EAFF",
    iconBg: "#EAD5FF",
    color: "#A56BF3",
    link: "/Meditation",
  },
];

const WellnessCategories = () => {
  return (
    <section className="w-full px-2 sm:px-4 py-5">
      {/* 
        Changed from flex to grid.
        Mobile: horizontal scroll (flex).
        Desktop (lg): strict 5 columns so they fit perfectly without cutting off.
      */}
      <div className="flex lg:grid lg:grid-cols-5 gap-3 w-full overflow-x-auto lg:overflow-visible scrollbar-hide pb-2 lg:pb-0">
        {categories.map((item) => (
          <a
            key={item.title}
            href={item.link}
            className="group flex items-center gap-3 justify-between min-w-[160px] lg:min-w-0 h-[68px] px-3 rounded-2xl border border-white shadow-sm shrink-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            style={{ backgroundColor: item.bg }}
          >
            {/* ICON */}
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: item.iconBg }}
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
            </div>

            {/* TEXT */}
            <div className="flex-1 min-w-0">
              <h3 className="text-xs md:text-sm font-bold text-[#30205D] whitespace-nowrap">
                {item.title}
              </h3>

              <p className="text-[9px] md:text-[10px] text-[#766A94] whitespace-nowrap mt-0.5">
                {item.subtitle}
              </p>
            </div>

            {/* ARROW */}
            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
              <span className="text-[#6241A4] text-sm font-bold">
                ›
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default WellnessCategories;