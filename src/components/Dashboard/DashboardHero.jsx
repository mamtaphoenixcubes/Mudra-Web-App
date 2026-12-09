
"use client";

import Image from "next/image";
import { IMAGES } from "../../assets/assets";
import { Play, ChevronRight } from "lucide-react";

const DashboardHero = () => {
    return (
        <section className="w-full px-2 sm:px-4 pt-2">
            {/* HERO CONTAINER */}
            <div className="relative w-full min-h-[280px] sm:min-h-[320px] md:min-h-[350px] xl:min-h-[380px] xl:min-h-[590px] rounded-3xl overflow-hidden shadow-sm border border-white/50">

                {/* BACKGROUND IMAGE */}
                <Image
                    src={IMAGES.SunriseLotus}
                    alt="Peaceful sunrise meditation and lotus flowers"
                    fill
                    priority
                    sizes="100vw"
                    className="absolute inset-0 w-full h-full object-cover object-[center_90%]"
                />

                {/* LEFT SIDE LIGHT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#F1E9FF]/95 via-[#F1E9FF]/65 to-transparent" />

                {/* CONTENT */}
                {/* CONTENT */}
                <div className="relative z-10 flex flex-col min-h-[280px] sm:min-h-[320px] md:min-h-[350px] lg:min-h-[380px] xl:min-h-[590px]">

                    {/* LEFT CONTENT */}
                    <div className="flex flex-col justify-center w-[65%] sm:w-[58%] md:w-[48%] lg:w-[43%] xl:w-[40%] flex-1 pl-4 sm:pl-8 md:pl-10 lg:pl-12 py-8">

                        <p className="text-[#28116D] text-[10px] sm:text-xs md:text-sm lg:text-[20px] font-bold mb-1">
                            Welcome Back,
                        </p>

                        <h1 className="text-[#28116D] text-[20px] sm:text-[26px] md:text-[28px] lg:text-[36px] xl:text-[60px] font-bold leading-[1.05] tracking-tight">
                            Your Wellness Journey
                            <br />
                            Continues...
                        </h1>

                        <p className="text-[#33236F] text-[10px] sm:text-xs md:text-xs xl:text-[15px] mt-2 max-w-[360px] leading-relaxed">
                            Calm your mind. Balance your energy.
                            <br />
                            Live a healthier, happier you.
                        </p>

                        {/* BUTTONS */}
                        {/* <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4">

                            <button className="h-8 sm:h-10 px-3 sm:px-5 text-[10px] sm:text-xs rounded-[10px] flex items-center gap-2 bg-[#7844D7] hover:bg-[#6032BC] text-white font-semibold transition-all duration-300 shadow-sm hover:shadow-md">
                                <Play size={13} fill="currentColor" />
                                Start Your Practice
                            </button>

                            <button className="flex items-center gap-1 h-8 sm:h-10 px-3 sm:px-4 rounded-[10px] border border-[#8860D9] bg-white/70 text-[#351477] text-[10px] sm:text-xs font-semibold hover:bg-white transition-all duration-300 whitespace-nowrap">
                                Explore Library
                                <ChevronRight size={14} />
                            </button>

                        </div> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardHero;
