"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import type { MouseEvent as ReactMouseEvent } from "react";
import { IMAGES } from "../../assets/assets";
import { useState, useRef, useEffect, useCallback } from "react";
import { spacing, typography, btn } from "../../theme";
import { useTheme } from "../../context/ThemeContext";
import { elementsService } from "../../services/apiService";
import useAuthStore from "../../store/useAuthStore";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface User {
  name: string;
  email: string;
  avatar: string | null;
  initials: string;
  notificationCount: number;
  profileImage?: any;
  googleProfileImage?: string | null;
}

interface NavItem {
  label: string;
  path: string;
}

interface AvatarProps {
  user: User | null;
  size?: number;
  dark: boolean;
  textColor: string;
}

interface NavLinkProps {
  item: NavItem;
  dark: boolean;
  textColor: string;
  onClick?: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
  isMobile?: boolean;
}

interface ProfileDropdownProps {
  user: User;
  onClose: () => void;
  onLogout: () => void;
  inline?: boolean;
}

interface ProfileButtonProps {
  user: User;
  onLogout: () => void;
}

interface ElementItem {
  id: number;
  documentId: string;
  Name: string;
  Code: string;
  IsActive: boolean;
}

// ─── Constants ─────────────────────────────────────────────────────────────────
const NAV_ACCENT = "#9A85FE";
const NAV_ACCENT_HOVER = "#8068E8";

// ✅ Responsive navbar width — single source of truth for xs → 2xl
// md padding bumped from px-8 → px-12 for more breathing room on tablets
const NAV_MAX_WIDTH =
  "w-full max-w-full mx-auto px-4 sm:px-7 md:px-5 xl:max-w-[1300px] 2xl:max-w-[1680px] 2xl:px-16";

// Exact-match or sub-path match (avoids "/Meditation" matching "/MeditationLibrary")
const matchesPath = (pathname: string, target: string) =>
  pathname === target || pathname.startsWith(`${target}/`);

const HOW_IT_WORKS_SUBMENU: NavItem[] = [
  { label: "What are Mudras", path: "/WhatareMudras" },
  { label: "What is Yoga Nidra", path: "/whatisyoganidra" },
];

const ABOUT_SUBMENU: NavItem[] = [
  { label: "About Us", path: "/about" },
  { label: "About Author", path: "/AboutUs" },
];

const FEATURE_SUBMENU: NavItem[] = [
  { label: "Yoga Mudra", path: "/MudraLibrary" },
  { label: "Yoga Nidra", path: "/YogaNidraLibrary" },
  { label: "Meditation", path: "/Meditation" },
  { label: "Pranayam", path: "/Pranayam" },
  { label: "Asanas", path: "/Asanas" },
];

const NAV_ITEMS: NavItem[] = [
  { label: "About", path: "/about" },
  { label: "How It Works", path: "/WhatareMudras" },
  { label: "Features", path: "/Home#features" },
  { label: "Elements", path: "/FiveElements" },
  { label: "Blog", path: "/BlogLearning" },
];

const STATIC_PAGES = [
  { label: "Ailments / Mudras for Needs", path: "/AilmentsMudrasforNeeds" },
  { label: "Five Elements", path: "/FiveElements" },
  { label: "Origins & History", path: "/originshistory" },
  { label: "Traditions Beyond Yoga", path: "/TraditionsBeyondYoga" },
  { label: "Therapeutic Effects", path: "/TherapeuticEffects" },
  { label: "About Science (About Us)", path: "/AboutUs" },
  { label: "FAQ", path: "/FAQ" },
  { label: "Disclaimer", path: "/DisclaimerPage" },
  { label: "Privacy Policy", path: "/PrivacyPolicy" },
  { label: "Terms & Conditions", path: "/TermsConditions" },
];

// ─── Auth hook (localStorage-backed) ──────────────────────────────────────────
const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      try {
        const isLoggedInStorage = localStorage.getItem("isLoggedIn");
        const userData = localStorage.getItem("user");

        if (isLoggedInStorage === "true" && userData) {
          const parsedUser = JSON.parse(userData);
          setIsLoggedIn(true);
          const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";

          const profileImage =
            parsedUser.profileImage?.formats?.medium?.url
              ? `${imageBaseUrl}${parsedUser.profileImage.formats.medium.url}`
              : parsedUser.profileImage?.formats?.small?.url
                ? `${imageBaseUrl}${parsedUser.profileImage.formats.small.url}`
                : parsedUser.profileImage?.url
                  ? `${imageBaseUrl}${parsedUser.profileImage.url}`
                  : null;

          const avatar = profileImage || parsedUser.googleProfileImage || null;

          const displayName =
            parsedUser.fullName ||
            parsedUser.username ||
            parsedUser.name ||
            "User";

          setUser({
            name: displayName,
            email: parsedUser.email || "",
            avatar,
            initials: displayName
              .split(" ")
              .map((n: string) => n[0])
              .join("")
              .toUpperCase(),
            notificationCount: 0,
            profileImage: parsedUser.profileImage,
            googleProfileImage: parsedUser.googleProfileImage || null,
          });
        } else {
          setIsLoggedIn(false);
          setUser(null);
        }
      } catch (error) {
        console.error("Auth check error:", error);
        setIsLoggedIn(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const logout = () => {
    useAuthStore.getState().logout();
    setIsLoggedIn(false);
    setUser(null);
  };

  return { isLoggedIn, user, loading, logout };
};

// ─── Shared dropdown behaviour hook ───────────────────────────────────────────
function useDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const hoverProps = {
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
    },
  };

  return { open, setOpen, ref, hoverProps };
}

// ─── Explore Pages dropdown ───────────────────────────────────────────────────
function MorePagesDropdown({ dark, textColor }: { dark: boolean; textColor: string }) {
  const { open, setOpen, ref, hoverProps } = useDropdown();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="relative" ref={ref} {...hoverProps}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1 font-semibold text-[0.95rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] 2xl:text-[1.1rem] hover:opacity-100 transition-opacity cursor-pointer py-1.5 focus:outline-none"
        style={{ color: textColor, opacity: 0.9 }}
        onClick={() => setOpen((p) => !p)}
      >
        <span>Explore Pages</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute left-0 top-full mt-0 w-64 rounded-2xl shadow-xl border z-50 overflow-hidden max-h-[350px] overflow-y-auto ${
            dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          }`}
          style={{ animation: "dropdownIn 0.18s ease" }}
        >
          <div className="py-2">
            {STATIC_PAGES.map((page, idx) => (
              <Link
                key={page.label}
                href={page.path}
                onClick={() => setOpen(false)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="block w-full px-4 py-2.5 text-[0.95rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] 2xl:text-[1.1rem] transition-colors text-left font-medium"
                style={{
                  color: hoveredIdx === idx ? textColor : dark ? "#e5e7eb" : "#374151",
                  backgroundColor:
                    hoveredIdx === idx
                      ? dark
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(0,0,0,0.02)"
                      : "transparent",
                }}
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Features dropdown ────────────────────────────────────────────────────────
function FeaturesDropdown({ dark }: { dark: boolean }) {
  const pathname = usePathname();
  const { open, setOpen, ref, hoverProps } = useDropdown();

  const isActive = FEATURE_SUBMENU.some((item) =>
    matchesPath(pathname, item.path)
  );

  return (
    <div className="relative flex items-center gap-0.5" ref={ref} {...hoverProps}>
      <Link
        href="/Home#features"
        onClick={() => setOpen(false)}
        aria-current={isActive ? "page" : undefined}
        className={`${typography.navLink} whitespace-nowrap border-b-2 transition-all duration-200 text-[0.95rem] lg:text-[0.95rem] xl:text-[1.05rem] 2xl:text-[1.15rem] ${
          isActive ? "border-[#9A85FE]" : "border-transparent hover:border-[#9A85FE]"
        } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]`}
        style={{ color: NAV_ACCENT, paddingBottom: "4px", opacity: isActive ? 1 : undefined }}
      >
        Features
      </Link>
      <button
        type="button"
        aria-label="Toggle Features submenu"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="rounded p-1 text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div
          className={`absolute left-0 top-full mt-0 w-44 overflow-hidden rounded-2xl border py-2 shadow-xl z-50 ${
            dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          }`}
        >
          {FEATURE_SUBMENU.map((feature) => (
            <Link
              key={feature.label}
              href={feature.path}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-[0.95rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] 2xl:text-[1.1rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
            >
              {feature.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── About dropdown ───────────────────────────────────────────────────────────
function AboutDropdown({ dark }: { dark: boolean }) {
  const pathname = usePathname();
  const { open, setOpen, ref, hoverProps } = useDropdown();

  const isActive = ABOUT_SUBMENU.some((item) => matchesPath(pathname, item.path));

  return (
    <div className="relative flex items-center gap-0.5" ref={ref} {...hoverProps}>
      <Link
        href="/about"
        onClick={() => setOpen(false)}
        aria-current={isActive ? "page" : undefined}
        className={`${typography.navLink} whitespace-nowrap border-b-2 transition-all duration-200 text-[0.95rem] lg:text-[0.95rem] xl:text-[1.05rem] 2xl:text-[1.15rem] ${
          isActive ? "border-[#9A85FE]" : "border-transparent hover:border-[#9A85FE]"
        } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]`}
        style={{ color: NAV_ACCENT, paddingBottom: "4px" }}
      >
        About
      </Link>

      <button
        type="button"
        aria-label="Toggle About submenu"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="rounded p-1 text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute left-0 top-full mt-0 w-48 overflow-hidden rounded-2xl border py-2 shadow-xl z-50 ${
            dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          }`}
        >
          {ABOUT_SUBMENU.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-[0.95rem] xl:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Elements dropdown ────────────────────────────────────────────────────────
function ElementsDropdown({ dark }: { dark: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const user = useAuthStore((state) => state.user);
  const [mounted, setMounted] = useState(false);
  const [showFiveElementsSubmenu, setShowFiveElementsSubmenu] = useState(false);
  const [showElementTrackerDialog, setShowElementTrackerDialog] = useState(false);
  const [elements, setElements] = useState<ElementItem[]>([]);
  const { open, setOpen, ref, hoverProps } = useDropdown();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleElementClick = (documentId: string) => {
    const targetUrl = `/ElementDetailTemplate?id=${documentId}`;
    setOpen(false);
    setShowFiveElementsSubmenu(false);

    if (!isLoggedIn) {
      router.push(`/Login?redirectTo=${encodeURIComponent(targetUrl)}`);
      return;
    }
    router.push(targetUrl);
  };

  const handleElementTrackerClick = () => {
    setOpen(false);
    setShowFiveElementsSubmenu(false);

    if (!isLoggedIn) {
      const targetUrl = "/ElementTracker";
      router.push(`/Login?redirectTo=${encodeURIComponent(targetUrl)}`);
      return;
    }

    const trackings = user?.element_trackings || user?.elementTrackings || [];
    if (Array.isArray(trackings) && trackings.length > 0) {
      router.push("/ElementTracker");
      return;
    }

    setShowElementTrackerDialog(true);
  };

  const handleStartElementTracking = () => {
    setShowElementTrackerDialog(false);
    router.push("/PersonelAssessment");
  };

  useEffect(() => {
    if (!mounted || !isLoggedIn) return;
    let cancelled = false;

    const fetchElements = async () => {
      try {
        const response = await elementsService.getElements();
        const data = Array.isArray(response)
          ? response
          : response?.data || response?.data?.data || [];
        if (!cancelled) {
          setElements(data.filter((element: ElementItem) => element.IsActive));
        }
      } catch (error) {
        console.error("Error fetching elements:", error);
      }
    };

    fetchElements();
    return () => {
      cancelled = true;
    };
  }, [mounted, isLoggedIn]);

  useEffect(() => {
    if (!open) setShowFiveElementsSubmenu(false);
  }, [open]);

  const topLevelItems = [
    { id: "element", label: "Element", path: "/FiveElements" },
    { id: "five-elements", label: "Five Elements", hasChildren: true },
    { id: "element-tracker", label: "Element Tracker", path: "/PersonelAssessment" },
  ];

  return (
    <div className="relative flex items-center gap-0.5" ref={ref} {...hoverProps}>
      <Link
        href="/FiveElements"
        onClick={() => setOpen(false)}
        aria-current={pathname === "/FiveElements" ? "page" : undefined}
        className={`${typography.navLink} whitespace-nowrap border-b-2 transition-all duration-200 text-[0.95rem] lg:text-[0.95rem] xl:text-[1.05rem] 2xl:text-[1.15rem] ${
          pathname === "/FiveElements"
            ? "border-[#9A85FE]"
            : "border-transparent hover:border-[#9A85FE]"
        } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]`}
        style={{ color: NAV_ACCENT, paddingBottom: "4px" }}
      >
        Elements
      </Link>

      <button
        type="button"
        aria-label="Toggle Elements submenu"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="rounded p-1 text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute left-0 top-full w-56 overflow-hidden rounded-2xl border py-2 shadow-xl z-[100] ${
            dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          }`}
        >
          {!showFiveElementsSubmenu ? (
            topLevelItems.map((item) => {
              if (item.hasChildren) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setShowFiveElementsSubmenu(true)}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-[0.95rem] xl:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                  >
                    <span>{item.label}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="9 6 15 12 9 18" />
                    </svg>
                  </button>
                );
              }

              if (item.id === "element-tracker") {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={handleElementTrackerClick}
                    className="block w-full px-4 py-2.5 text-left text-[0.95rem] xl:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.path}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-[0.95rem] xl:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                >
                  {item.label}
                </Link>
              );
            })
          ) : (
            <div>
              <button
                type="button"
                onClick={() => setShowFiveElementsSubmenu(false)}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[0.9rem] font-medium text-[#9A85FE] hover:bg-[#F1EDFF] dark:hover:bg-[#9A85FE]/15"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                <span>Five Elements</span>
              </button>

              {elements.map((element) => (
                <button
                  key={element.documentId}
                  type="button"
                  onClick={() => handleElementClick(element.documentId)}
                  className="block w-full text-left px-4 py-2.5 text-[0.95rem] xl:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                >
                  {element.Name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Element Tracker Dialog */}
      {showElementTrackerDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-white/10"
        >
          <div
            className={`pointer-events-auto w-full max-w-md rounded-2xl p-6 shadow-lg transition-all ${
              dark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h3
              className="text-lg font-semibold leading-tight"
              style={{ color: NAV_ACCENT }}
            >
              Continue Your Personalization
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Continue by sharing your personalization details to start tracking
your elements and receive a more personalized wellness experience.
            </p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setShowElementTrackerDialog(false)}
                className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleStartElementTracking}
                className="flex-1 rounded-md bg-[#9A85FE] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#8068E8]"
              >
                Start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── How It Works dropdown ────────────────────────────────────────────────────
function HowItWorksDropdown({ dark, onNavigate }: { dark: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const { open, setOpen, ref, hoverProps } = useDropdown();

  const isActive = HOW_IT_WORKS_SUBMENU.some((item) =>
    matchesPath(pathname, item.path)
  );

  return (
    <div className="relative flex items-center gap-0.5" ref={ref} {...hoverProps}>
      <Link
        href="/WhatareMudras"
        onClick={() => {
          setOpen(false);
          onNavigate?.();
        }}
        aria-current={isActive ? "page" : undefined}
        className={`${typography.navLink} whitespace-nowrap border-b-2 transition-all duration-200 text-[0.95rem] lg:text-[0.95rem] xl:text-[1.05rem] 2xl:text-[1.15rem] ${
          isActive ? "border-[#9A85FE]" : "border-transparent hover:border-[#9A85FE]"
        } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]`}
        style={{ color: NAV_ACCENT, paddingBottom: "4px", opacity: isActive ? 1 : undefined }}
      >
        How It Works
      </Link>
      <button
        type="button"
        aria-label="Toggle How It Works submenu"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="rounded p-1 text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div
          className={`absolute left-0 top-full mt-0 w-56 overflow-hidden rounded-2xl border py-2 shadow-xl z-50 ${
            dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          }`}
        >
          {HOW_IT_WORKS_SUBMENU.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              aria-current={pathname === item.path ? "page" : undefined}
              className={`block px-4 py-2.5 text-[0.95rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] 2xl:text-[1.1rem] font-medium transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15 ${
                pathname === item.path ? "text-[#8068E8]" : "text-[#9A85FE]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({ user, size = 36, dark, textColor }: AvatarProps) {
  if (!user) return null;

  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.35,
        backgroundColor: textColor || (dark ? "#4b5563" : "#7c3aed"),
      }}
    >
      {user.avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
      ) : (
        user.initials || "U"
      )}
    </div>
  );
}

// ─── NavLink ──────────────────────────────────────────────────────────────────
function NavLink({ item, dark, textColor, onClick, isMobile = false }: NavLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();
  const isActive =
    pathname === item.path ||
    (item.label === "How It Works" &&
      HOW_IT_WORKS_SUBMENU.some((subItem) => pathname === subItem.path)) ||
    (item.path === "/Home#features" && pathname === "/Home");

  return (
    <Link
      href={item.path}
      className={`${typography.navLink} whitespace-nowrap transition-all duration-200 ${
        isMobile
          ? "py-2 text-[1.1rem] sm:text-[1.15rem] md:text-[1.2rem]"
          : "text-[0.95rem] lg:text-[0.95rem] xl:text-[1.05rem] 2xl:text-[1.15rem]"
      } ${
        isActive && !isMobile
          ? "border-b-2 border-[#9A85FE]"
          : isMobile
            ? "border-l-[3px]"
            : "border-b-2 border-transparent hover:border-[#9A85FE]"
      }`}
      aria-current={isActive ? "page" : undefined}
      style={{
        color: textColor,
        borderLeft: isMobile
          ? `3px solid ${isActive || isHovered ? textColor : "transparent"}`
          : "none",
        paddingLeft: isMobile ? "12px" : "10px",
        paddingRight: isMobile ? "12px" : "10px",
        paddingBottom: isMobile ? "2px" : "4px",
        fontWeight: "500",
        opacity: isActive ? 1 : 0.9,
        transition: "all 0.3s ease",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {item.label}
    </Link>
  );
}

// ─── Profile dropdown ─────────────────────────────────────────────────────────
function ProfileDropdown({ user, onClose, onLogout, inline = false }: ProfileDropdownProps) {
  const router = useRouter();
  const { dark, textColor } = useTheme();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const menuItems = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      label: "Edit Profile",
      path: "/Editprofilepage",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
      label: "Settings",
      path: "/ProfileSettings",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      label: "My Sessions",
      path: "/Mysessionspage",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
      label: "Notifications",
      path: "/Notificationspage",
      badge: user?.notificationCount || 0,
    },
  ];

  return (
    <div
      className={`${inline ? "w-full rounded-xl" : "absolute right-0 top-[calc(100%+12px)] w-72 rounded-2xl shadow-xl z-50"} border overflow-hidden ${
        dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
      }`}
      style={inline ? undefined : { animation: "dropdownIn 0.18s ease" }}
    >
      <style>{`
        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {inline ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
            dark ? "hover:bg-gray-700" : "hover:bg-[#F8F6FF]"
          }`}
        >
          <Avatar user={user} size={44} dark={dark} textColor={textColor} />
          <span className="min-w-0 flex-1">
            <span
              className="block truncate text-[1rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] font-semibold leading-normal"
              style={{ color: NAV_ACCENT }}
            >
              {user?.name}
            </span>
            <span
              className="block truncate text-[0.85rem] sm:text-[0.875rem] md:text-[0.875rem] lg:text-[0.875rem] xl:text-[0.9rem]"
              style={{ color: dark ? "#9ca3af" : "#6b7280" }}
            >
              {user?.email}
            </span>
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className={`shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            style={{ color: NAV_ACCENT }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      ) : (
        <div
          className={`flex items-center gap-3 px-4 py-4 border-b ${
            dark ? "bg-gray-700 border-gray-600" : "bg-holistic-bg border-gray-100"
          }`}
        >
          <Avatar user={user} size={44} dark={dark} textColor={textColor} />
          <div className="min-w-0">
            <p
              className="text-[1rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] font-semibold leading-normal truncate"
              style={{ color: NAV_ACCENT }}
            >
              {user?.name}
            </p>
            <p
              className="text-[0.85rem] sm:text-[0.875rem] md:text-[0.875rem] lg:text-[0.875rem] xl:text-[0.9rem] truncate"
              style={{ color: dark ? "#6b7280" : "#9ca3af" }}
            >
              {user?.email}
            </p>
          </div>
        </div>
      )}

      {(!inline || expanded) && (
        <>
          <div className="py-2 border-t" style={{ borderColor: dark ? "#374151" : "#f3f4f6" }}>
            {menuItems.map(({ icon, label, path, badge }) => (
              <button
                key={label}
                onClick={() => {
                  router.push(path);
                  onClose();
                }}
                onMouseEnter={() => setHoveredItem(label)}
                onMouseLeave={() => setHoveredItem(null)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[0.95rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] font-medium transition-colors text-left"
                style={{
                  color: hoveredItem === label ? NAV_ACCENT_HOVER : NAV_ACCENT,
                  backgroundColor:
                    hoveredItem === label
                      ? dark
                        ? "rgba(154,133,254,0.16)"
                        : "#F1EDFF"
                      : "transparent",
                }}
              >
                <span className="text-current">{icon}</span>
                <span className="flex-1">{label}</span>
                {badge > 0 && (
                  <span
                    className="text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center"
                    style={{ backgroundColor: textColor }}
                  >
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className={`border-t py-2 ${dark ? "border-gray-700" : "border-gray-100"}`}>
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[0.95rem] sm:text-[1rem] md:text-[1rem] lg:text-[1rem] xl:text-[1.05rem] text-red-500 hover:bg-red-50 transition-colors text-left"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Profile button ───────────────────────────────────────────────────────────
function ProfileButton({ user, onLogout }: ProfileButtonProps) {
  const { dark, textColor } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((p) => !p)}
        className={`font-sans flex items-center gap-2 rounded-full pl-1 pr-3 py-1 border transition-all ${
          dark
            ? "border-gray-700 hover:border-gray-600"
            : "border-gray-200 hover:border-primary hover:shadow-sm"
        }`}
        style={{ borderColor: open ? NAV_ACCENT : undefined }}
      >
        <Avatar user={user} size={36} dark={dark} textColor={textColor} />
        <span
          className={`font-sans font-medium leading-normal hidden lg:block max-w-[140px] truncate text-[0.9rem] lg:text-[0.9rem] xl:text-[0.95rem] 2xl:text-[1.05rem] ${
            dark ? "text-gray-300" : "text-primary-700"
          }`}
          style={{ color: NAV_ACCENT }}
        >
          {user?.name?.split(" ")[0] || "User"}
        </span>
        {user?.notificationCount > 0 && (
          <span
            className="absolute -top-1 -right-1 w-4 h-4 text-white text-[9px] font-bold rounded-full flex items-center justify-center"
            style={{ backgroundColor: textColor }}
          >
            {user.notificationCount}
          </span>
        )}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`${dark ? "text-gray-400" : "text-gray-400"} transition-transform ${open ? "rotate-180" : ""}`}
          style={{ stroke: open ? textColor : undefined }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <ProfileDropdown user={user} onClose={() => setOpen(false)} onLogout={onLogout} />
      )}
    </div>
  );
}

// ─── Navbar content ───────────────────────────────────────────────────────────
function NavbarContent() {
  const router = useRouter();
  const pathname = usePathname();
  const { dark, textColor } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const [mobileHowItWorksOpen, setMobileHowItWorksOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const [getStartedHovered, setGetStartedHovered] = useState(false);
  const { isLoggedIn, user, loading, logout } = useAuth();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    router.push("/");
  }, [logout, router]);

  const navBg = dark ? "bg-gray-900" : "bg-white";
  const borderColor = dark ? "border-gray-700" : "border-gray-200";

  if (!mounted || loading) {
    return (
      <div className="sticky top-0 z-40 w-full border-b bg-white border-gray-200">
        {/* ✅ width comes entirely from NAV_MAX_WIDTH — no extra px here */}
        <nav className={`${NAV_MAX_WIDTH} flex items-center justify-between py-5`}>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded animate-pulse bg-gray-200" />
            <div className="w-20 h-6 rounded animate-pulse bg-gray-200" />
          </div>
          <div className="w-24 h-10 rounded animate-pulse bg-gray-200" />
        </nav>
      </div>
    );
  }

  return (
    <div className={`sticky top-0 z-40 w-full border-b ${navBg} ${borderColor}`}>
      <>
        {/* ── DESKTOP NAVBAR ── */}
        {/* ✅ width comes from NAV_MAX_WIDTH only — removed px-3 lg:px-6 2xl:px-12 */}
        <nav
          className={`hidden lg:flex ${NAV_MAX_WIDTH} items-center justify-between gap-2 py-4 lg:py-1 relative z-40 ${navBg}`}
        >
          {/* Logo */}
          <Link href="/Home" className="flex items-center gap-2 shrink-0 group">
            <Image
              src={IMAGES.LogoYoga}
              alt="Mudra Hand"
              width={54}
              height={46}
              className="lg:w-[190px] lg:h-[50px] xl:w-[280px] xl:h-[70px] 2xl:w-[290px] 2xl:h-[100px]"
            />
          </Link>

          {/* Nav links */}
          <div className="flex min-w-0 items-center gap-2 lg:gap-4">
            <div className="flex min-w-0 items-center gap-1 lg:gap-3">
              {NAV_ITEMS.map((item) =>
                item.label === "About" ? (
                  <AboutDropdown key={item.label} dark={dark} />
                ) : item.label === "How It Works" ? (
                  <HowItWorksDropdown key={item.label} dark={dark} />
                ) : item.label === "Features" ? (
                  <FeaturesDropdown key={item.label} dark={dark} />
                ) : item.label === "Elements" ? (
                  <ElementsDropdown key={item.label} dark={dark} />
                ) : (
                  <NavLink key={item.label} item={item} dark={dark} textColor={NAV_ACCENT} />
                )
              )}
            </div>

            {/* Auth area */}
            {isLoggedIn && user ? (
              <ProfileButton user={user} onLogout={handleLogout} />
            ) : (
              <button
                className={`${btn.primary} !h-10 !px-5 text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A85FE] text-[0.95rem] lg:text-[0.95rem] xl:text-[1rem] 2xl:text-[1.05rem]`}
                onClick={() => router.push("/Login")}
                onMouseEnter={() => setGetStartedHovered(true)}
                onMouseLeave={() => setGetStartedHovered(false)}
                style={{
                  backgroundColor: getStartedHovered ? NAV_ACCENT_HOVER : NAV_ACCENT,
                  color: "#ffffff",
                }}
              >
                Get Started
              </button>
            )}
          </div>
        </nav>

        {/* ── MOBILE NAVBAR ── */}
        {/* ✅ width comes from NAV_MAX_WIDTH only — removed px-4 */}
        <nav
          className={`lg:hidden flex ${NAV_MAX_WIDTH} items-center justify-between py-4 relative z-40 ${navBg}`}
        >
          <Link href="/Home" className="flex items-center gap-2">
            <Image src={IMAGES.LogoYoga} alt="Mudra Hand" width={200} height={40} />
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen((p) => !p)}
              className="flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span
                className={`w-6 h-0.5 transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
                style={{ backgroundColor: textColor }}
              />
              <span
                className={`w-6 h-0.5 transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`}
                style={{ backgroundColor: textColor }}
              />
              <span
                className={`w-6 h-0.5 transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
                style={{ backgroundColor: textColor }}
              />
            </button>
          </div>
        </nav>

        {/* ── MOBILE: Nav Dropdown ── */}
        {isMenuOpen && (
          <div
            className={`lg:hidden fixed top-[73px] left-0 right-0 border-b shadow-lg z-50 px-4 py-4 max-h-[calc(100dvh-73px)] overflow-y-auto ${navBg} ${borderColor}`}
            style={{ animation: "slideDown 0.3s ease" }}
          >
            <style>{`
              @keyframes slideDown {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}</style>
            <div className={`flex flex-col ${spacing.cardGap}`}>
              {NAV_ITEMS.map((item) =>
                item.label === "How It Works" ? (
                  <div key={item.label}>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href="/WhatareMudras"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex-1 py-2 pl-3 text-left font-medium border-l-[3px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE] text-[1.1rem] sm:text-[1.15rem] md:text-[1.2rem]"
                        style={{
                          color: NAV_ACCENT,
                          borderLeftColor: HOW_IT_WORKS_SUBMENU.some((subItem) =>
                            matchesPath(pathname, subItem.path)
                          )
                            ? NAV_ACCENT
                            : "transparent",
                        }}
                      >
                        How It Works
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileHowItWorksOpen((value) => !value)}
                        aria-label="Toggle How It Works submenu"
                        aria-expanded={mobileHowItWorksOpen}
                        className="rounded p-2 text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          className={`transition-transform duration-200 ${mobileHowItWorksOpen ? "rotate-180" : ""}`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                    </div>
                    {mobileHowItWorksOpen && (
                      <div className="ml-4 mt-1 flex flex-col border-l border-[#9A85FE]/30 pl-3">
                        {HOW_IT_WORKS_SUBMENU.map((subItem) => (
                          <Link
                            key={subItem.path}
                            href={subItem.path}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setMobileHowItWorksOpen(false);
                            }}
                            className="rounded-md px-3 py-2 text-[1rem] sm:text-[1.05rem] md:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.label === "Features" ? (
                  <div key={item.label}>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href="/Home#features"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex-1 py-2 pl-3 text-left font-medium border-l-[3px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9A85FE] text-[1.1rem] sm:text-[1.15rem] md:text-[1.2rem]"
                        style={{
                          color: NAV_ACCENT,
                          borderLeftColor:
                            mobileFeaturesOpen ||
                            FEATURE_SUBMENU.some((feature) =>
                              matchesPath(pathname, feature.path)
                            )
                              ? NAV_ACCENT
                              : "transparent",
                        }}
                      >
                        Features
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileFeaturesOpen((value) => !value)}
                        aria-label="Toggle Features submenu"
                        aria-expanded={mobileFeaturesOpen}
                        className="rounded p-2 text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          className={`transition-transform duration-200 ${mobileFeaturesOpen ? "rotate-180" : ""}`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                    </div>
                    {mobileFeaturesOpen && (
                      <div className="ml-4 mt-1 flex flex-col border-l border-[#9A85FE]/30 pl-3">
                        {FEATURE_SUBMENU.map((feature) => (
                          <Link
                            key={feature.label}
                            href={feature.path}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setMobileFeaturesOpen(false);
                            }}
                            className="rounded-md px-3 py-2 text-[1rem] sm:text-[1.05rem] md:text-[1.05rem] font-medium text-[#9A85FE] transition-colors hover:bg-[#F1EDFF] hover:text-[#8068E8] dark:hover:bg-[#9A85FE]/15"
                          >
                            {feature.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.label}
                    item={item}
                    dark={dark}
                    textColor={NAV_ACCENT}
                    isMobile={true}
                    onClick={() => setIsMenuOpen(false)}
                  />
                )
              )}

              {isLoggedIn && user && (
                <div className="border-t border-gray-200 dark:border-gray-800 pt-3">
                  <ProfileDropdown
                    user={user}
                    inline
                    onClose={() => setIsMenuOpen(false)}
                    onLogout={handleLogout}
                  />
                </div>
              )}

              {!isLoggedIn && (
                <div className="flex justify-center pt-2">
                  <button
                    className={`${btn.primary} !h-11 !px-6 text-[1rem] sm:text-[1.05rem] md:text-[1.05rem] text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A85FE]`}
                    onMouseEnter={() => setGetStartedHovered(true)}
                    onMouseLeave={() => setGetStartedHovered(false)}
                    style={{
                      backgroundColor: getStartedHovered ? NAV_ACCENT_HOVER : NAV_ACCENT,
                      color: "#ffffff",
                    }}
                    onClick={() => {
                      setIsMenuOpen(false);
                      router.push("/Login");
                    }}
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </>
    </div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar() {
  return <NavbarContent />;
}