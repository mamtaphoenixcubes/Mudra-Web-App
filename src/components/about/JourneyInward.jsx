
"use client";

import Image from "next/image";
import { IMAGES } from "../../assets/assets";
import { useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";
import { spacing, typography } from "../../theme";

export default function JourneyInward() {
  const router = useRouter();
  const { dark } = useTheme();

  return (
    <section
      className={`${spacing.sectionPaddingX} ${spacing.sectionPaddingYY}`}
      style={{
        backgroundColor: dark ? "#111827" : "#ffffff",
      }}
    >
      <div className="w-full">
        <motion.div
          className="w-full h-auto md:h-[300px] lg:h-[320px] xl:h-[300px] 2xl:h-[500px] rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col md:flex-row items-center gap-8 lg:gap-12"
          style={{ backgroundColor: "#FFDBE7" }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Left Sunset Image */}
          <motion.div
            className="w-full md:w-1/2 h-[260px] sm:h-[300px] md:h-[200px] lg:h-[250px] 2xl:h-[400px] rounded-2xl overflow-hidden shrink-0 shadow-xs"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
          >
            <Image
              src={IMAGES.Transform || IMAGES.journeySunset}
              alt="Transform Your Life"
              width={600}
              height={450}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right Text Content */}
          <motion.div
            className="flex flex-col items-start justify-center w-full md:w-1/2 h-full"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
          >
            <motion.h2
              className={`${typography.ctaHeading} mb-4`}
              style={{
                color: dark ? "#070707" : "#0F0F0F",
              }}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              A Journey Inward.<br />
              A Life Transformed.
            </motion.h2>

            <motion.p
              className={`${typography.ctaBody} mb-8`}
              style={{
                color: dark ? "#0e0e0e" : "#0F0F0F80",
              }}
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Small consistent practices create big shifts.<br />
              Take the first step toward a balanced you.
            </motion.p>

            <motion.button
              onClick={() => router.push("/PricingMembership")}
              className={`${typography.ctaBtnText} px-6 py-3.5 rounded-xl font-bold transition-all mb-4 cursor-pointer`}
              style={{
                backgroundColor: "#ffffff",
                color: dark ? "#000000" : "#0F0F0F",
                boxShadow: "5.47px 6.19px 2.01px 0px #0000000F",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "5.47px 6.19px 8px 0px #0000001A",
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Start Your Journey
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
