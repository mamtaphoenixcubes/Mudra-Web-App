// ── Font Families ─────────────────────────────────────────────
export const fontFamily = {
  raleway: "font-raleway",       // Changed from "font-[Raleway]"
  sfProDisplay: "font-sfpro",    // Changed from "font-['SF_Pro_Display']"
  sans: "font-sans",
};

// ── Font Weights ─────────────────────────────────────────────
export const fontWeight = {
  light: "font-light",       // 300
  regular: "font-normal",    // 400
  medium: "font-medium",     // 500
  semibold: "font-semibold", // 600
  bold: "font-bold",         // 700
};

export const typography = {
  // ── Hero ──────────────────────────────────────────────────
  heroHeading:
    "font-[Raleway] font-medium " +
    "text-[14px] sm:text-[36px] md:text-[30px] lg:text-[52px] xl:text-[60px] 2xl:text-[78px] " +
    "leading-[120%] 2xl:leading-[110%]",

  aboutHeading:
    "font-[Raleway] font-medium " +
    "text-[28px] sm:text-[22px] md:text-[20px] lg:text-[34px] xl:text-[40px] 2xl:text-[55px] " +
    "leading-[120%] 2xl:leading-[110%]",

  MainHeading:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[10px] sm:text-[12px] md:text-[22px] lg:text-[30px] xl:text-[35px] 2xl:text-[48.72px] " +
    "leading-[120%] 2xl:leading-[110%]",

  heroBody:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[16px] sm:text-[16px] md:text-[15px] lg:text-[20px] xl:text-[22px] 2xl:text-[25px] " +
    "leading-[140%] tracking-[0.01em]",
  // heroBody:
  //   "font-['SF_Pro_Display'] font-normal " +
  //   "text-[16px] sm:text-[16px] md:text-[15px] lg:text-[20px] xl:text-[22px] 2xl:text-[25px] " +
  //   "leading-[140%] tracking-[0.01em]",
  sectionLabel:
    `${fontFamily.raleway} ${fontWeight.bold} ` +
    "text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14.81px] 2xl:text-[14.81px] " +
    "leading-[100%]",
  // ── Navbar ────────────────────────────────────────────────
  navBrand:
    "font-[Raleway] font-medium " +
    "text-[20px] md:text-[22px] lg:text-[30px] xl:text-[36px] " +
    "text-primary leading-[140%] tracking-[0.08em]",

  navLink:
    "font-['SF_Pro_Display'] font-medium " +
    "text-sm md:text-[15px] lg:text-[18px] xl:text-[22px] " +
    "text-primary leading-[100%]",
  // ── Section Headings ──────────────────────────────────────
  sectionHeading:
    `${fontFamily.raleway} ${fontWeight.medium} ` +
    "text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36.83px] xl:text-[36.83px] 2xl:text-[36.83px] " +
    "leading-[120%] text-center",
  // ── Section Headings ──────────────────────────────────────
  // ── Section Headings ──────────────────────────────────────
  theSolutionLabel:
    `${fontFamily.sfProDisplay} ${fontWeight.bold} ` +
    "text-[15.35px] leading-[100%] tracking-[0%] uppercase text-center",

  solutionSectionHeading:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-6xl " +
    "leading-tight 2xl:leading-[1.2]",

  solutionSubtitle:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[10px] sm:text-[10px] md:text-[15px] lg:text-lg xl:text-xl 2xl:text-xl " +
    "leading-relaxed 2xl:leading-[1.4]",

  solutionTitle:
    `${fontFamily.sfProDisplay} ${fontWeight.semibold} ` +
    "text-sm sm:text-[11px] md:text-[15px] lg:text-base xl:text-lg 2xl:text-2xl " +
    "leading-tight break-words",

  solutionDescription:
    `${fontFamily.sfProDisplay} ${fontWeight.regular} ` +
    "text-[13px] md:text-[10px] lg:text-[15px] leading-relaxed",

  sectionMbHeading:
    "font-[Raleway] font-semibold " +
    "text-base sm:text-base md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl " +
    "leading-tight 2xl:leading-[1.2]",

  sectionSbHeading:
    "font-['SF_Pro_Display'] font-semibold " +
    "text-[20px] sm:text-base md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-5xl " +
    "leading-tight 2xl:leading-[1.2]",
  solutionSectionHeading:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[20px] sm:text-[25.54px] md:text-[30.54.px] lg:text-[33.54px] xl:text-[34.54px] 2xl:text-[35.54px] " +
    "leading-tight 2xl:leading-[1.2]",
  sectionBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-2xl " +
    "leading-relaxed 2xl:leading-[1.4]",

  sectionMbBody:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` + "text-[10px] sm:text-sm md:text-sm lg:text-14.75px xl:text-[16.75px] 2xl:text-[16.75px] " +
    "leading-[1.4] tracking-[0.01em]",

  sectionMb:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[10px] sm:text-[10px] md:text-[15px] lg:text-[17.14px] xl:text-[17.41px] 2xl:text-[17.41px] " +
    "leading-relaxed 2xl:leading-[1.4]",

  // ── Cards ─────────────────────────────────────────────────
  cardTitle:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[11px] sm:text-[11px] md:text-[11px] lg:text-xs xl:text-sm 2xl:text-2xl " +
    "leading-tight",

  cardBody:
    `${fontFamily.sfProDisplay} ${fontWeight.regular} ` +
    "text-[10.81px] sm:text-[11px] md:text-[7px] lg:text-[11px] xl:text-[13.81px] 2xl:text-[13.81px] " +
    "leading-relaxed 2xl:leading-[1.5]",

  yogaNidraCard:
    `${fontFamily.sfProDisplay} ${fontWeight.regular} ` +
    "text-[6px] sm:text-[6px] md:text-[11px] lg:text-[15px] xl:text-[16px] 2xl:text-[20px] " +
    "leading-snug",

  // ── Checklist / trust badges ───────────────────────────────
  checklistLabel:
    "font-['SF_Pro_Display'] font-medium " +
    "text-[5px] sm:text-[10px] md:text-[9px] lg:text-[15px] xl:text-[19px] " +
    "whitespace-nowrap",

  checklistSub:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[5px] sm:text-[10px] md:text-[9px] lg:text-[15px] xl:text-[19px] " +
    "leading-tight whitespace-nowrap",

  // ── Button text ────────────────────────────────────────────
  btnText:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} `+
    "text-[7px] sm:text-[14px] md:text-[10px] lg:text-[16px] 2xl:text-[18px]",

  btnTextMd:
    "font-[Raleway] font-medium " +
    "text-[7px] sm:text-[14px] md:text-[10px] lg:text-[10px] 2xl:text-[14px]",

  // ── Solution section ──────────────────────────────────────
  solutionTitle:
    "font-[Raleway] font-semibold " +
    "text-sm sm:text-[11px] md:text-[15px] lg:text-base xl:text-lg 2xl:text-2xl " +
    "leading-tight break-words",

  solutionBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-xs sm:text-[9px] md:text-[11px] lg:text-xs xl:text-sm 2xl:text-lg " +
    "leading-relaxed break-words",

  // ── Features section ──────────────────────────────────────
  featureTitle:
    "font-[Raleway] font-semibold " +
    "text-sm sm:text-xs md:text-[8px] lg:text-xs xl:text-sm 2xl:text-xl " +
    "leading-tight",

  featureBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-xs sm:text-[10px] md:text-[8px] lg:text-[15px] xl:text-[18px] 2xl:text-2xl " +
    "leading-relaxed",

  // ── Benefits section ──────────────────────────────────────
  benefitTitle:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-sm sm:text-sm md:text-[11px] lg:text-[12.81px] xl:text-[13.81px] 2xl:text-[14.81px] " +
    "leading-[131%] tracking-normal text-center",

  benefitBody:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` + "text-sm sm:text-sm md:text-[10px] lg:text-[11.81px] xl:text-[12.81px] 2xl:text-[13.81px] " +
    "leading-[140%] tracking-normal text-center",

  subtitleWidth:
    "max-w-sm sm:max-w-md md:max-w-[300px] lg:max-w-[500px] xl:max-w-[700px] 2xl:max-w-[900px]",

  // ── CTA section ───────────────────────────────────────────
  ctaHeading:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-2xl sm:text-3xl md:text-xl lg:text-xl xl:text-3xl 2xl:text-5xl " +
    "leading-tight",

  ctaBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-base sm:text-sm md:text-xs lg:text-base xl:text-lg 2xl:text-1xl " +
    "leading-relaxed",

  ctaBtnText:
    "font-['SF_Pro_Display'] font-semibold " +
    "text-base sm:text-sm md:text-xs lg:text-base xl:text-xl 2xl:text-xl",

  ctaNote:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl",

  // ── Steps ─────────────────────────────────────────────────
  stepsTitle:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` + "text-[9px] sm:text-[11px] md:text-[10px] lg:text-xs xl:text-sm 2xl:text-xl " +
    "text-[14.81px] leading-[131%] tracking-[0%] text-center",

  stepsBody:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` + "text-[8px] sm:text-[10px] md:text-[9px] lg:text-[11px] xl:text-xs 2xl:text-lg " +
    " leading-[140%] tracking-[0%] text-center",
  // ── Benefits of Yoga Nidra cards ──────────────────────────
  benefitsCardTitle:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[15.98px] sm:text-[15.98px] md:text-[11.98px] lg:text-[16.98px] xl:text-[17.98px] 2xl:text-[20.98px] " +
    "leading-[131%] tracking-normal text-center",

  benefitsCardBody:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[14.52px] sm:text-[14.52px] md:text-[10.52px] lg:text-[12.52px] xl:text-[15.52px] 2xl:text-[17.52px] " +
    "leading-[140%] tracking-normal text-center",

  benefitsSectionLabel:
    "font-['SF_Pro_Display'] font-semibold " +
    "text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs xl:text-sm 2xl:text-base " +
    "uppercase tracking-widest",

  benefitsSectionHeading:
    "font-[Raleway] font-semibold " +
    "text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-6xl " +
    "leading-tight",

  // ── Finger Mapping ────────────────────────────────────────
  fingerLabel:
    `${fontFamily.raleway} ${fontWeight.bold} ` +
    "text-[15.23px] leading-[100%] tracking-[0%] text-center uppercase",

  fingerHeading:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[40.54px] leading-[115%] tracking-[2%] text-center",

  fingerSubheading:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[18.27px] leading-[27.41px] tracking-[0%] text-center",

  fingerName:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[13px] sm:text-sm md:text-sm lg:text-base xl:text-lg 2xl:text-[18.27px] " +
    "leading-[1.31]",

  fingerText:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[11px] sm:text-xs md:text-xs lg:text-sm xl:text-sm 2xl:text-[15.23px] " +
    "leading-[1.4]",

  fingerDesc:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-[11px] sm:text-xs md:text-[11px] lg:text-xs xl:text-sm 2xl:text-[15.23px] " +
    "leading-[1.4]",

  fullpower:
    "font-[Raleway] font-bold " +
    "text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[26px]",

textfull:
    `${fontFamily.sfProDisplay} ${fontWeight.medium} ` +
    "text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[26px]",

  // ── Disclaimer ────────────────────────────────────────────
  disclaimerBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[11px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[17px] 2xl:text-[20px] " +
    "leading-relaxed",

  // ── Session Previews ───────────────────────────────────────
  sessionCardTitle:
    "font-[Raleway] font-semibold " +
    "text-[13px] sm:text-sm md:text-[15px] lg:text-base leading-tight",

  sessionCardMeta:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[10px] sm:text-[11px] md:text-xs text-gray-500",

  sessionCardDesc:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[11px] sm:text-xs md:text-[13px] text-gray-600 leading-snug",

  sessionCardTag:
    "font-['SF_Pro_Display'] font-medium " +
    "text-[10px] sm:text-[11px] md:text-xs",

  sessionFilterText:
    "font-['SF_Pro_Display'] font-medium " +
    "text-[11px] sm:text-xs md:text-sm text-gray-700",

  // ── Legacy Newsletter Properties ────────────────────────────
  newsletterHeading:
    "font-[Raleway] font-semibold " +
    "text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl " +
    "leading-tight text-gray-900",

  newsletterMobileHeading:
    "font-[Raleway] font-semibold " +
    "text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl " +
    "leading-tight text-gray-900",

  newsletterBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-xs sm:text-sm md:text-[8px] lg:text-sm xl:text-base 2xl:text-lg " +
    "text-gray-600 leading-relaxed",

  newsletterMobileBody:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[10px] sm:text-xs md:text-[8px] lg:text-sm xl:text-base 2xl:text-lg " +
    "text-gray-600 leading-relaxed",

  newsletterDisclaimer:
    "font-['SF_Pro_Display'] font-normal " +
    "text-[10px] sm:text-xs text-gray-500",

  // ── Pricing Section ─────────────────────────────────────────
  pricingPrice:
    "font-[Raleway] font-bold text-3xl",

  pricingPeriod:
    "font-['SF_Pro_Display'] font-normal text-sm",

  pricingFeature:
    "font-['SF_Pro_Display'] font-normal text-xs",

  pricingCta:
    "font-[Raleway] font-medium text-sm",

  Downloadapp:
    "font-['SF_Pro_Display'] font-normal " +
    "text-xl sm:text-2xl md:text-[7px] lg:text-[7px] xl:text-[10px] 2xl:text-[13px] ",

  // ── Player ─────────────────────────────────────────────────
  playerTitle:
    "font-serif font-[Raleway] font-semibold text-[17px] lg:text-[55px]",

  playerHeading:
    "font-serif font-[Raleway] font-semibold text-[19px] lg:text-[29px]",

  playerSubheading:
    "font-['SF_Pro_Display'] font-normal text-[13px] lg:text-[19px] mt-0.5",

  playerAboutTitle:
    "font-serif font-[Raleway] font-semibold text-[14px] md:text-[12px] lg:text-[15px]",

  playerAboutBody:
    "font-['SF_Pro_Display'] font-normal text-[13px] md:text-[8px] lg:text-[12px] xl:text-[15px] leading-relaxed",

  // ── Profile Hero Typography ───────────────────────────────
  profileHero: {
    name: "font-[Raleway] font-semibold text-sm sm:text-base md:text-lg lg:text-xl text-gray-900 truncate",
    email: "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm text-gray-500 truncate",
    tagline: "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm text-gray-500 flex items-center gap-1.5 mt-0.5",
    editButton: "font-['SF_Pro_Display'] font-medium text-xs sm:text-sm",
  },

  // ── Element Tracker ──────────────────────────────────────
  elementTracker: {
    heading:
      "font-[Raleway] font-bold text-[22px] sm:text-[25px] tracking-tight",

    subtitle:
      "font-['SF_Pro_Display'] font-normal text-[15px] sm:text-[18px]",

    elementName:
      "font-[Raleway] font-medium text-[15px]",

    elementLevel:
      "font-['SF_Pro_Display'] font-normal text-[14px]",

    modalTitle:
      "font-[Raleway] font-semibold text-lg",

    modalDescription:
      "font-['SF_Pro_Display'] font-normal text-sm leading-6",
  },

  // ── Suggested Mudras Section ───────────────────────────────
  suggestedMudras: {
    heading:
      "font-[Raleway] font-semibold text-[18px] sm:text-[21px] lg:text-[23px] mt-5 mb-[10px]",
    elementName:
      "font-[Raleway] font-medium m-0 text-[18px] sm:text-[21px] lg:text-[23px]",
    mudraList:
      "font-['SF_Pro_Display'] font-medium m-0 text-[13px] sm:text-[14px] lg:text-[16px] leading-[1.4]",
    count:
      "font-['SF_Pro_Display'] font-medium whitespace-nowrap text-[12px] sm:text-[14px] lg:text-[17px]",
  },

  // ── Download App Modal ──────────────────────────────────────
  downloadModal: {
    heading:
      "font-[Raleway] font-semibold text-xl md:text-2xl lg:text-3xl text-gray-900 leading-tight mb-2",
    description:
      "font-['SF_Pro_Display'] font-normal text-xs md:text-sm text-gray-500 leading-relaxed",
    featureTitle:
      "font-[Raleway] font-medium text-sm md:text-[15px] text-gray-900",
    featureDescription:
      "font-['SF_Pro_Display'] font-normal text-xs md:text-[13px] text-gray-500 leading-snug",
  },

  // ── Blog Filter Page Typography ─────────────────────────────
  blogFilter: {
    breadcrumbHome:
      "font-['SF_Pro_Display'] font-normal hover:text-gray-700 cursor-pointer transition-colors",
    breadcrumbCurrent:
      "font-['SF_Pro_Display'] font-medium text-gray-700",
    heading:
      "font-[Raleway] font-bold text-3xl sm:text-4xl text-primary",
    resultsNote:
      "font-['SF_Pro_Display'] font-normal text-sm text-gray-500 sm:mb-1",
    sidebarTitle:
      "font-[Raleway] font-semibold text-base text-gray-900",
    sidebarClearAll:
      "font-['SF_Pro_Display'] font-normal text-sm text-gray-500 underline hover:text-gray-700 transition-colors cursor-pointer",
    groupTitle:
      "font-['SF_Pro_Display'] font-semibold text-sm text-gray-900",
    optionLabel:
      "font-['SF_Pro_Display'] font-normal flex items-center gap-2.5 text-sm text-gray-600 cursor-pointer",
    moreButton:
      "font-['SF_Pro_Display'] font-medium flex items-center gap-1 text-sm text-primary mt-1 cursor-pointer hover:underline",
    cardTitle:
      "font-[Raleway] font-bold text-sm sm:text-base text-gray-900 leading-snug",
    cardDescription:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed",
  },

  // ── Search Page Typography ─────────────────────────────────
  searchPage: {
    resultCount:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm text-gray-400",
    categoryHeading:
      "font-[Raleway] font-semibold text-base sm:text-lg md:text-xl text-gray-900",
    categoryCount:
      "font-['SF_Pro_Display'] font-normal text-gray-400",
    resultTitle:
      "font-[Raleway] font-semibold text-sm sm:text-base text-gray-900",
    resultDescription:
      "font-['SF_Pro_Display'] font-normal text-sm sm:text-base text-gray-500 mb-1 leading-relaxed",
    resultLink:
      "font-['SF_Pro_Display'] font-medium text-sm sm:text-base text-gray-600 hover:text-primary transition-colors",
    viewAllLink:
      "font-['SF_Pro_Display'] font-medium text-sm sm:text-base text-gray-600 hover:text-primary transition-colors",
    tabButton:
      "font-['SF_Pro_Display'] font-medium text-xs sm:text-sm whitespace-nowrap transition-colors",
    iconPlaceholder:
      "font-['SF_Pro_Display'] font-semibold text-gray-500 text-xs sm:text-sm",
    activeTab:
      "border-gray-900 text-gray-900",
    inactiveTab:
      "border-transparent text-gray-400 hover:text-gray-600",
  },

  // ── No Results State ────────────────────────────────────────
  noResults: {
    title:
      "font-[Raleway] font-semibold text-primary mb-3",
    description:
      "font-['SF_Pro_Display'] font-normal text-[13px] md:text-[14px] lg:text-[15px] text-gray-500 leading-relaxed mb-6",
    input:
      "font-['SF_Pro_Display'] font-normal w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition pr-10",
    inputWrapper:
      "w-full max-w-sm md:max-w-md relative mb-4",
    suggestedLabel:
      "font-['SF_Pro_Display'] font-normal text-[12px] md:text-[13px] text-gray-500 mb-3",
    suggestedButton:
      "font-['SF_Pro_Display'] font-normal px-3.5 py-1.5 rounded-full text-[11px] md:text-[12px] text-primary bg-[#E1DBFF] hover:bg-primary/20 transition-colors cursor-pointer border-0",
    suggestedContainer:
      "flex flex-wrap items-center justify-center gap-2",
  },

  // ── Gyan Mudra Card ─────────────────────────────────────────
  gyanMudraCard: {
    container:
      "bg-holistic-bg rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-8 w-full",
    iconWrapper:
      "bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 flex items-center justify-center shrink-0 overflow-hidden",
    iconImage:
      "w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20 object-contain",
    contentWrapper:
      "flex-1 text-center sm:text-left",
    title:
      "font-[Raleway] font-semibold text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-900 mb-1 sm:mb-2",
    description:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-700 leading-relaxed",
  },

  // ── Practice Analysis Section ─────────────────────────────
  practiceAnalysis: {
    heading:
      "font-[Raleway] font-semibold text-[14px] sm:text-[15px]",
    viewAllLink:
      "font-['SF_Pro_Display'] font-medium text-[12px] sm:text-[13px] underline underline-offset-2 cursor-pointer hover:opacity-80 transition-opacity",
    legendLabel:
      "font-[Raleway] font-semibold text-[13px] sm:text-[14px] leading-tight",
    legendDuration:
      "font-['SF_Pro_Display'] font-normal text-[11.5px] sm:text-[12.5px] mt-0.5",
    legendPercent:
      "font-['SF_Pro_Display'] font-semibold text-[13px] sm:text-[14px] shrink-0",
    footerText:
      "font-['SF_Pro_Display'] font-normal text-center text-[12px] sm:text-[13px] mt-5 sm:mt-6",
  },

  // ── Consistency Section ───────────────────────────────────
  consistency: {
    heading:
      "font-[Raleway] font-semibold text-[14px] sm:text-[15px]",
    viewCalendarLink:
      "font-['SF_Pro_Display'] font-medium text-[12px] sm:text-[13px] underline underline-offset-2 cursor-pointer hover:opacity-80 transition-opacity",
    streakLabel:
      "font-[Raleway] font-semibold text-[13px] sm:text-[14px]",
    streakValue:
      "font-[Raleway] font-bold text-xl sm:text-2xl leading-none mt-1",
    streakUnit:
      "font-['SF_Pro_Display'] font-normal text-[10.5px] sm:text-[11px] mt-0.5",
    weekLabel:
      "font-[Raleway] font-semibold text-[13px] sm:text-[14px] mb-1",
    dayLetter:
      "font-['SF_Pro_Display'] font-semibold text-[12px] sm:text-[13px]",
    legendText:
      "font-['SF_Pro_Display'] font-normal text-[11.5px] sm:text-[12.5px]",
  },

  howToPractice: {
    heading:
      "font-[Raleway] font-bold text-2xl sm:text-2xl md:text-4xl lg:text-5xl text-primary text-center",
    container:
      "max-w-6xl mx-auto",
    grid:
      "grid grid-cols-2 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-start",
    stepsContainer:
      "flex flex-col gap-4 sm:gap-5 order-1",
    stepItem:
      "flex items-start gap-2 sm:gap-3",
    stepNumber:
      "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center font-[Raleway] font-semibold text-gray-900 shrink-0 text-xs sm:text-sm",
    stepTitle:
      "font-[Raleway] font-semibold text-gray-900 text-xs sm:text-sm md:text-xs lg:text-xl mb-0.5",
    stepDesc:
      "font-['SF_Pro_Display'] font-normal text-[10px] sm:text-xs md:text-[10px] lg:text-lg text-gray-500 leading-relaxed",
    imageWrapper:
      "rounded-xl sm:rounded-2xl overflow-hidden order-2 md:h-[250px] lg:h-auto",
    image:
      "w-full h-auto md:h-full object-cover",
    dividerWrapper:
      "flex items-center justify-center gap-2 sm:gap-3 mt-2 mb-6 sm:mb-8 md:mb-10",
    lotusDivider:
      "w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 relative shrink-0",
  },

  // ── Newsletter Section Typography ────────────────────────────
  newsletter: {
    heading:
      "font-[Raleway] font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-primary",
    subtitle:
      "font-['SF_Pro_Display'] font-semibold text-sm sm:text-base md:text-xxl text-gray-900 leading-relaxed",
    inputText:
      "font-['SF_Pro_Display'] font-normal text-sm text-gray-600 placeholder-gray-400",
    buttonText:
      "font-[Raleway] font-medium text-sm",
    privacyNote:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-xl text-gray-400",
  },

  // ── Why Subscribe Section Typography ─────────────────────────
  whySubscribe: {
    heading:
      "font-[Raleway] font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary text-center leading-tight",
    dividerLine:
      "w-16 sm:w-20 h-px bg-gray-300",
    benefitsGrid:
      "grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 md:gap-10 w-full",
    benefitItem:
      "flex flex-col items-center text-center gap-3 w-full max-w-[280px] mx-auto",
    benefitItemLastOdd:
      "col-span-2 md:col-span-1",
    iconCircle:
      "w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-full flex items-center justify-center",
    benefitTitle:
      "font-[Raleway] font-semibold text-sm sm:text-base text-gray-900",
    benefitDesc:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-xs md:text-sm text-gray-500 leading-relaxed",
    privacyBanner:
      "w-full bg-holistic-bg rounded-2xl px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 flex-wrap",
    privacyText:
      "font-['SF_Pro_Display'] font-normal text-sm sm:text-base text-gray-700",
    searchBanner:
      "w-full bg-holistic-bg rounded-2xl px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 flex-wrap",
    searchLeftSection:
      "flex items-center gap-3",
    searchIconWrapper:
      "bg-white w-10 h-10 rounded-full flex items-center justify-center shrink-0",
    searchTextWrapper:
      "flex flex-col",
    searchTitle:
      "font-[Raleway] font-semibold text-sm sm:text-base text-gray-900",
    searchSubtitle:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm text-gray-500",
    searchInputWrapper:
      "flex items-center bg-white rounded-xl px-4 py-2 gap-2 w-full sm:w-auto sm:min-w-[260px] border border-gray-200",
    searchInput:
      "font-['SF_Pro_Display'] font-normal flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent",
  },

  // ── Divider Styles ──────────────────────────────────────────
  divider: {
    wrapper:
      "flex items-center justify-center gap-2 sm:gap-3 mt-2 mb-6 sm:mb-8 md:mb-10",
    line:
      "w-16 sm:w-20 h-px bg-gray-300",
    icon:
      "w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 relative shrink-0",
  },

  // ── Error State ────────────────────────────────────────────
  errorState: {
    code:
      "font-[Raleway] font-bold text-7xl sm:text-8xl md:text-9xl text-primary mb-4",
    title:
      "font-[Raleway] font-semibold text-2xl sm:text-3xl md:text-4xl text-primary mb-4",
    description:
      "font-['SF_Pro_Display'] font-normal text-sm sm:text-base text-gray-700 leading-relaxed max-w-md mx-auto mb-8",
    actionsContainer:
      "flex flex-col sm:flex-row gap-3 sm:gap-4",
    primaryButton:
      "font-[Raleway] font-medium px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors cursor-pointer",
    secondaryButton:
      "font-[Raleway] font-medium px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer",
  },

  // ── What You Can Do ────────────────────────────────────────
  whatYouCanDo: {
    title:
      "font-[Raleway] font-semibold text-2xl sm:text-3xl text-primary text-center mb-4",
    cardTitle:
      "font-[Raleway] font-semibold text-sm text-gray-900",
    cardDescription:
      "font-['SF_Pro_Display'] font-normal text-xs text-gray-600 leading-relaxed",
  },

  // ── Founder Story ──────────────────────────────────────────
  founderStory: {
    label:
      "font-['SF_Pro_Display'] font-bold text-xs sm:text-sm xl:text-xl text-gray-900 tracking-wide uppercase mb-2 mt-4",
    labelUnderline:
      "block w-10 h-0.5 bg-primary mb-5",
    heading:
      "font-[Raleway] font-semibold text-3xl sm:text-3xl md:text-3xl lg:text-3xl xl:text-4xl 2xl:text-5xl text-primary mb-2",
    subheading:
      "font-['SF_Pro_Display'] font-medium text-sm sm:text-base text-gray-900 mb-2",
    subheadingUnderline:
      "block w-10 h-0.5 bg-primary mb-2",
    quoteMarkOpen:
      "block text-3xl sm:text-4xl text-primary font-serif leading-none mb-1",
    quoteText:
      "font-['SF_Pro_Display'] font-medium text-sm sm:text-base italic text-gray-900 leading-relaxed",
    quoteMarkClose:
      "block text-3xl sm:text-4xl text-gray-900 font-serif leading-none text-right -mt-2",
  },

  // ── Maintenance Hero ──────────────────────────────────────
  maintenanceHero: {
    heading:
      "font-[Raleway] font-medium text-base sm:text-lg md:text-xl lg:text-3xl text-gray-900 leading-tight",
    body:
      "font-['SF_Pro_Display'] font-normal text-[11px] sm:text-xs md:text-sm lg:text-base text-gray-600 max-w-md",
  },

  // ── Journey Section ────────────────────────────────────────
  journeySection: {
    badge:
      "inline-flex items-center justify-center w-14 h-14 border border-gray-300 rounded-md font-[Raleway] font-semibold text-xl text-gray-900",
    badgeAlt:
      "inline-flex items-center justify-center w-14 h-14 border border-gray-300 bg-white rounded-md font-[Raleway] font-semibold text-xl text-gray-900",
    heading:
      "font-[Raleway] font-bold text-2xl sm:text-3xl md:text-[21px] lg:text-2xl 2xl:text-5xl text-primary leading-snug",
    body:
      "font-['SF_Pro_Display'] font-normal text-sm sm:text-[11px] md:text-[11px] lg:text-sm text-gray-700 leading-relaxed mb-3",
  },

  // ── Cookie Consent Banner ─────────────────────────────────
  cookieBanner: {
    title:
      "font-[Raleway] font-semibold text-sm sm:text-base text-gray-900",
    body:
      "font-['SF_Pro_Display'] font-normal text-xs sm:text-sm text-gray-500 leading-relaxed max-w-xl",
    learnMore:
      "font-['SF_Pro_Display'] font-medium text-xs sm:text-sm text-gray-700 underline hover:text-gray-900 transition-colors cursor-pointer whitespace-nowrap",
  },

  // ── Newsletter Success State ──────────────────────────────
  newsletterSuccess: {
    container:
      "flex flex-col items-center justify-center text-center px-4 py-16 sm:py-20 md:py-24",
    titleMb:
      "mb-4 sm:mb-5",
    descriptionMaxW:
      "max-w-xl mx-auto mb-6 sm:mb-8",
    buttonPad:
      "px-7 sm:px-8 py-2.5 sm:py-3",
  },
};

export default typography;