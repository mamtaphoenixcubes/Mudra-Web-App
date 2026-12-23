"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { spacing, typography } from "../../../theme";
import { useTheme } from "../../../context/ThemeContext";
import { IMAGES } from "../../../assets/assets";
import { pranayamService } from "../../../services/apiService";
import { useAuthStore } from "../../../store/useAuthStore";
import { MUSIC_OPTIONS } from "../../AsanasMeditation/backgroundMusic";
function QuoteIcon({ color }) {
  return (
    <svg width="32" height="26" viewBox="0 0 32 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.5 0C4.25 0 0 4.25 0 9.5v7c0 1.9 1.6 3.5 3.5 3.5h4C9.4 20 11 18.4 11 16.5v-4C11 10.6 9.4 9 7.5 9H4.3C4.9 5.9 7.2 3.5 10 2.7c.9-.3 1.5-1.1 1.5-2 0-1.3-1.1-1.9-2-.7z" fill={color} />
      <path d="M25.5 0C20.25 0 16 4.25 16 9.5v7c0 1.9 1.6 3.5 3.5 3.5h4c1.9 0 3.5-1.6 3.5-3.5v-4c0-1.9-1.6-3.5-3.5-3.5h-3.2c.6-3.1 2.9-5.5 5.7-6.3.9-.3 1.5-1.1 1.5-2 0-1.3-1.1-1.9-2-.7z" fill={color} />
    </svg>
  );
}

function LightbulbIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 00-3.6 10.8c.5.4.8 1 .8 1.7h5.6c0-.7.3-1.3.8-1.7A6 6 0 0012 3z" />
      <path d="M12 3V2" />
      <path d="M18 6l.7-.7" />
      <path d="M6 6l-.7-.7" />
      <path d="M21 12h1" />
      <path d="M2 12h1" />
    </svg>
  );
}

function ClockImageIcon({ dark }) {
  const [imageError, setImageError] = useState(false);

  return IMAGES.Clock && !imageError ? (
    <Image src={IMAGES.Clock} alt="Clock" width={20} height={20} className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] object-contain" style={{ filter: dark ? "brightness(0) invert(0.7)" : "none" }} onError={() => setImageError(true)} priority={false} />
  ) : (
    <div className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] rounded-full" style={{ backgroundColor: dark ? "#4a4a5a" : "#e0ddd5" }} />
  );
}

function LotusImageIcon({ dark }) {
  const [imageError, setImageError] = useState(false);

  return IMAGES.Energy && !imageError ? (
    <Image src={IMAGES.Energy} alt="Lotus" width={22} height={22} className="w-[82px] h-[52px] object-contain" style={{ filter: dark ? "brightness(0) invert(0.6) sepia(1) hue-rotate(80deg) saturate(0.8)" : "none" }} onError={() => setImageError(true)} priority={false} />
  ) : (
    <div className="w-[22px] h-[22px] rounded-full" style={{ backgroundColor: dark ? "#4a4a5a" : "#e0ddd5" }} />
  );
}

function PranayamaTimerModal({
    dark,
    duration,
    onClose,
    pranayamId,
    profileDocId,
    selectedTrack = MUSIC_OPTIONS[0],
}) {
  const { textColor } = useTheme();
  const totalSeconds = duration * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [playTune, setPlayTune] = useState(false);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    setSecondsLeft(totalSeconds);
    setIsRunning(false);
  }, [totalSeconds]);

  useEffect(() => () => {
    audioRef.current?.pause();
    if (audioRef.current) audioRef.current.currentTime = 0;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isRunning || !playTune || !selectedTrack?.src) {
      audio.pause();
      return;
    }

    audio.play().catch((error) => {
      console.warn("Unable to play selected pranayama background music:", error);
      setPlayTune(false);
    });
  }, [isRunning, playTune, selectedTrack?.src]);

  const playSingingBowlSound = () => {
    if (typeof window === "undefined") return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(220, ctx.currentTime);
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(440, ctx.currentTime);
      gain1.gain.setValueAtTime(0.5, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 5.0);
      gain2.gain.setValueAtTime(0.2, ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 5.0);
      osc1.connect(gain1);
      osc2.connect(gain2);
      gain1.connect(ctx.destination);
      gain2.connect(ctx.destination);
      osc1.start(ctx.currentTime);
      osc2.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 5.0);
      osc2.stop(ctx.currentTime + 5.0);
    } catch (e) {
      console.warn("Failed to synthesize bell sound:", e);
    }
  };

  useEffect(() => {
    if (isRunning && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, secondsLeft]);


const [completionCalled, setCompletionCalled] = useState(false);

useEffect(() => {
  if (secondsLeft !== 0 || !isRunning || completionCalled) return;

  setIsRunning(false);
  audioRef.current?.pause();
  if (audioRef.current) audioRef.current.currentTime = 0;
  setCompletionCalled(true);

  if (playTune) {
    playSingingBowlSound();
  }

  const completeSession = async () => {
    try {
      if (!pranayamId || !profileDocId) {
        console.error("Missing pranayamId or profileDocId");
        return;
      }

      await pranayamService.completePranayam(
        pranayamId,
        profileDocId,
        totalSeconds,
        totalSeconds
      );

      console.log("Pranayama session completed successfully");
    } catch (error) {
      console.error("Failed to complete pranayama session:", error);
    }
  };

  completeSession();
}, [
  secondsLeft,
  isRunning,
  completionCalled,
  playTune,
  pranayamId,
  profileDocId,
  totalSeconds,
]);


  const handleStart = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(totalSeconds);
      setCompletionCalled(false);
    }
    setIsRunning(true);
  };

 
const handlePauseToggle = async () => {
    if (!isRunning) {
        // Resume timer without calling the API
        setIsRunning(true);
        return;
    }

    // Pause timer immediately
    setIsRunning(false);
    audioRef.current?.pause();

    try {
        if (!pranayamId || !profileDocId) {
            console.error("Missing pranayamId or profileDocId");
            return;
        }

        await pranayamService.savePranayamProgress(
            pranayamId,
            profileDocId,
            secondsLeft,
            totalSeconds
        );

        console.log("Pranayam progress saved successfully");
    } catch (error) {
        console.error("Failed to save pranayam progress:", error);
    }
};

  const handleStop = () => {
    setIsRunning(false);
    setSecondsLeft(totalSeconds);
    setPlayTune(false);
    setCompletionCalled(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = totalSeconds > 0 ? 1 - secondsLeft / totalSeconds : 0;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  const status = secondsLeft === totalSeconds ? "Ready" : secondsLeft === 0 ? "Complete" : isRunning ? "In progress" : "Paused";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.6)" }} onClick={onClose}>
      <audio ref={audioRef} src={selectedTrack?.src || undefined} loop preload="auto" />
      <div className="relative w-full max-w-sm rounded-3xl px-6 py-8 flex flex-col items-center text-center" style={{ backgroundColor: dark ? "#1a1625" : "#ffffff", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-full transition-colors" style={{ color: dark ? "#9ca3af" : "#6B6659" }}>
          <X size={20} />
        </button>

        <h3 className="text-lg font-bold mb-1" style={{ color: dark ? "#f3f4f6" : "#1f2937" }}>Pranayama Timer</h3>
        <p className="text-sm mb-5" style={{ color: dark ? "#9ca3af" : "#6B6659" }}>{duration} minute practice</p>

        <label className="w-full flex items-center gap-3 rounded-xl px-4 py-3 mb-6 cursor-pointer" style={{ backgroundColor: dark ? "#241f33" : "#f3f4f6" }}>
          <input type="checkbox" checked={playTune} onChange={(e) => setPlayTune(e.target.checked)} disabled={!selectedTrack?.src} className="w-4 h-4 rounded" />
          <span className="text-sm" style={{ color: dark ? "#e5e7eb" : "#3A362E" }}>
            Play selected background music{selectedTrack?.src ? ` · ${selectedTrack.label}` : " · select a track first"}
          </span>
        </label>

        <div className="relative w-[220px] h-[220px] mb-6 flex items-center justify-center">
          <svg width="220" height="220" viewBox="0 0 220 220" className="-rotate-90">
            <circle cx="110" cy="110" r={radius} fill="none" stroke={dark ? "#2d2640" : "#e5e7eb"} strokeWidth="10" />
            <circle cx="110" cy="110" r={radius} fill="none" stroke={textColor} strokeWidth="10" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 1s linear" }} />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-bold" style={{ color: dark ? "#f3f4f6" : "#1f2937" }}>{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}</span>
            <span className="text-sm mt-1" style={{ color: dark ? "#9ca3af" : "#6B6659" }}>{status}</span>
          </div>
        </div>

        <div className="w-full flex gap-3">
          {secondsLeft === totalSeconds && !isRunning ? (
            <>
              <button onClick={handleStart} className="flex-1 py-3 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: textColor, color: "#ffffff" }}>Start</button>
              <button onClick={onClose} className="flex-1 py-3 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: dark ? "#2d2640" : "#f3f4f6", color: dark ? "#e5e7eb" : "#3A362E" }}>Close</button>
            </>
          ) : (
            <>
              <button onClick={handlePauseToggle} className="flex-1 py-3 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: isRunning ? "#6b7280" : textColor, color: "#ffffff" }}>{isRunning ? "Pause" : "Resume"}</button>
              <button onClick={handleStop} className="flex-1 py-3 rounded-xl font-semibold transition-all border hover:scale-[1.02] active:scale-[0.98]" style={{ borderColor: dark ? "#4b5563" : "#d1d5db", color: dark ? "#e5e7eb" : "#374151", backgroundColor: "transparent" }}>Stop</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AffirmationCard({ dark, text }) {
  return (
    <div className={`rounded-[20px] px-5 sm:px-6 py-6 sm:py-7 flex flex-col items-center text-center ${spacing.cardMinH}`} style={{ backgroundColor: dark ? "#1f3320" : "#E1F3D8" }}>
      <h3 className={`${typography.cardTitle} mb-4`} style={{ color: dark ? "#e5e7eb" : "#3A362E" }}>Affirmation</h3>
      <QuoteIcon color={dark ? "#6b8f63" : "#5C7A56"} />
      <p className={`${typography.cardBody} mt-4 mb-4 max-w-[220px]`} style={{ color: dark ? "#d1d5db" : "#3A362E" }}>{text || "No data available."}</p>
      <LotusImageIcon dark={dark} />
    </div>
  );
}

function DurationCard({ dark, textColor, duration, setDuration, durationOptions, onOpenTimer }) {
  const options = durationOptions && durationOptions.length > 0 ? durationOptions : [5, 10, 15, 20];

  return (
    <button onClick={onOpenTimer} className={`rounded-[20px] px-5 sm:px-6 py-6 sm:py-7 flex flex-col items-center text-center w-full text-left hover:scale-[1.01] active:scale-[0.99] transition-transform ${spacing.cardMinH}`} style={{ backgroundColor: dark ? "#3a222b" : "#FCE3EC" }}>
      <h3 className={`${typography.cardTitle} mb-4`} style={{ color: dark ? "#e5e7eb" : "#3A362E" }}>Duration</h3>
      <ClockImageIcon dark={dark} />
      <p className="text-[24px] sm:text-[26px] font-bold mt-3 mb-4" style={{ color: dark ? "#f3f4f6" : "#2B2621" }}>{duration} min</p>

      <div className="flex items-center gap-2 flex-wrap justify-center">
        {options.map((opt) => {
          const active = Number(opt) === Number(duration);
          return (
            <span
              key={opt}
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                setDuration(Number(opt));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  setDuration(Number(opt));
                }
              }}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${active ? "bg-[#2B2621] text-white" : dark ? "bg-[#4b5563] text-[#d1d5db]" : "bg-white text-[#5C574C]"}`}
            >
              {opt} min
            </span>
          );
        })}
      </div>
    </button>
  );
}

function TipBanner({ dark, text }) {
  const { textColor } = useTheme();

  return (
    <div className={`rounded-[20px] px-5 sm:px-6 py-5 sm:py-6 flex items-start gap-4`} style={{ backgroundColor: dark ? "#2a2438" : "#E4DFF7" }}>
      <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: dark ? "#3a3350" : "#ffffff" }}>
        <LightbulbIcon color={dark ? "#c4b5fd" : "#6B5CA5"} />
      </span>
      <div className="pt-1">
        <h4 className={`${typography.cardTitle} mb-1`} style={{ color: textColor }}>Tip</h4>
        <p className={`${typography.cardBody} leading-relaxed`} style={{ color: dark ? "#9ca3af" : "#6B6459" }}>{text || "No data available."}</p>
      </div>
    </div>
  );
}

export default function PranaymCardSection({
  meditation = null,
  duration,
  setDuration,
  pranayamId,
  selectedTrack = MUSIC_OPTIONS[0],
  timerOpen: controlledTimerOpen,
  setTimerOpen: setControlledTimerOpen,
}) {

  const { dark, textColor } = useTheme();
  const { user, profileDocumentId } = useAuthStore();

const profileDocId =
  profileDocumentId ||
  user?.id ||
  user?.profile?.documentId;
  
  const [localDuration, setLocalDuration] = useState(10);
  const activeDuration = duration !== undefined ? Number(duration) : localDuration;
  const activeSetDuration = setDuration || setLocalDuration;
  const [localTimerOpen, setLocalTimerOpen] = useState(false);
  const timerOpen = controlledTimerOpen ?? localTimerOpen;
  const setTimerOpen = setControlledTimerOpen ?? setLocalTimerOpen;

  const durationOptions = (() => {
    const raw = meditation?.durationPickerCard ? [
      meditation.durationPickerCard.beginnerDuration,
      meditation.durationPickerCard.intermediateDuration,
      meditation.durationPickerCard.expertDuration,
      meditation.durationPickerCard.advancedDuration,
    ] : [5, 10, 15, 20];

    return [...new Set(raw.filter(Boolean))].sort((a, b) => a - b);
  })();

  const affirmationText = meditation?.affirmationCard?.cardText || meditation?.affirmation || "No data available.";
  const tipText = meditation?.tipCard?.cardText || meditation?.tip || "No data available.";

  return (
    <div className={`w-full ${spacing.sectionPaddingX} ${spacing.sectionPaddingY}`} style={{ backgroundColor: dark ? "#111827" : "#ffffff" }}>
      <div className={`${spacing.container} space-y-4 sm:space-y-5`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <AffirmationCard dark={dark} text={affirmationText} />
          <DurationCard dark={dark} textColor={textColor} duration={activeDuration} setDuration={activeSetDuration} durationOptions={durationOptions} onOpenTimer={() => setTimerOpen(true)} />
        </div>

        <TipBanner dark={dark} text={tipText} />
      </div>

    {timerOpen && (
  <PranayamaTimerModal
    dark={dark}
    duration={activeDuration}
    pranayamId={pranayamId || meditation?.documentId || meditation?.id}
    profileDocId={profileDocId}
    selectedTrack={selectedTrack}
    onClose={() => setTimerOpen(false)}
  />
)}
    </div>
  );
}