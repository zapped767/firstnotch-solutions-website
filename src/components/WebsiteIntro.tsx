'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { ArrowRight } from 'lucide-react';

// ======================================================
// FIRSTNOTCH — OPTIMIZED RESPONSIVE INTRO
// ======================================================

const DESKTOP_VIDEO =
  'https://res.cloudinary.com/firstnotchsolutions/video/upload/v1796117199/FirstNotch_Intro_16x9_WhiteBG.mp4';

// 👉 Replace with your Cloudinary URL after uploading
//    FirstNotch_Intro_Mobile_FullScreen_v2.mp4
const MOBILE_VIDEO =
  'https://res.cloudinary.com/firstnotchsolutions/video/upload/v1796203135/FirstNotch_Intro_Mobile_FullScreen_v2.mp4';

const SESSION_KEY = 'fns-intro-played-v4';

const FADE_DURATION = 900;

const MAX_INTRO_DURATION = 8000;

// ======================================================
// NOTIFY HOMEPAGE WHEN INTRO COMPLETES
// ======================================================

function notifyIntroComplete() {
  document.documentElement.dataset.fnsIntro = 'complete';

  window.dispatchEvent(
    new Event('fns:intro-complete')
  );
}

// ======================================================
// INTRO COMPONENT
// ======================================================

export default function WebsiteIntro() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);
  const fadeTimer = useRef<number | null>(null);

  // ====================================================
  // FINISH INTRO — FADE OUT
  // ====================================================

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;

    finishedRef.current = true;

    videoRef.current?.pause();

    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Storage unavailable.
    }

    setClosing(true);

    fadeTimer.current = window.setTimeout(() => {
      setVisible(false);
      notifyIntroComplete();
    }, FADE_DURATION);
  }, []);

  // ====================================================
  // SESSION CHECK / AUTOPLAY / SCROLL LOCK
  // ====================================================

  useEffect(() => {
    if (!visible) return;

    let alreadyPlayed = false;

    try {
      alreadyPlayed =
        sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      // Storage unavailable.
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (alreadyPlayed || reducedMotion) {
      videoRef.current?.pause();

      setVisible(false);
      notifyIntroComplete();

      return;
    }

    document.documentElement.dataset.fnsIntro = 'playing';

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const video = videoRef.current;

    let cancelled = false;

    // Safety timeout.

    const fallbackTimer = window.setTimeout(() => {
      finishIntro();
    }, MAX_INTRO_DURATION);

    // Start playback.

    if (video) {
      video.muted = true;

      video.play().catch(() => {
        if (!cancelled) {
          finishIntro();
        }
      });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      cancelled = true;

      document.body.style.overflow =
        previousOverflow;

      window.clearTimeout(fallbackTimer);

      if (fadeTimer.current !== null) {
        window.clearTimeout(fadeTimer.current);
      }

      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [visible, finishIntro]);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="FirstNotch Solutions introduction"
      style={{
        transitionDuration: `${FADE_DURATION}ms`,
      }}
      className={`
        fixed
        inset-0
        z-[999999]

        m-0
        h-[100dvh]
        w-screen
        p-0

        overflow-hidden
        bg-white

        transition-opacity
        ease-[cubic-bezier(0.4,0,0.2,1)]

        ${
          closing
            ? 'pointer-events-none opacity-0'
            : 'opacity-100'
        }
      `}
    >
      {/* ================================================
          FULL SCREEN VIDEO — ALL DEVICES
          object-cover = no white gaps top / left / right
      ================================================= */}

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onEnded={finishIntro}
        onError={finishIntro}
        className="
          pointer-events-none
          absolute
          inset-0
          m-0
          block
          h-full
          w-full
          select-none
          border-0
          p-0
          bg-white

          object-cover
          object-center
        "
      >
        <source
          src={MOBILE_VIDEO}
          type="video/mp4"
          media="(max-width: 767px)"
        />

        <source
          src={DESKTOP_VIDEO}
          type="video/mp4"
          media="(min-width: 768px)"
        />
      </video>

      {/* SKIP INTRO */}

      <button
        type="button"
        onClick={finishIntro}
        disabled={closing}
        aria-label="Skip introduction"
        className={`
          absolute
          bottom-[32px]
          right-[32px]
          z-10

          flex
          items-center
          justify-center
          gap-[10px]

          rounded-full
          border
          border-[#B12025]/20
          bg-white

          px-[22px]
          py-[12px]

          text-[12px]
          font-medium
          text-[#B12025]

          transition-opacity
          duration-300

          hover:border-[#B12025]
          hover:bg-[#B12025]
          hover:text-white

          max-sm:bottom-[max(24px,env(safe-area-inset-bottom))]
          max-sm:right-[20px]
          max-sm:px-[16px]
          max-sm:py-[10px]
          max-sm:text-[11px]

          ${
            closing
              ? 'pointer-events-none opacity-0'
              : 'opacity-100'
          }
        `}
      >
        Skip Intro

        <ArrowRight size={15} />
      </button>
    </div>
  );
}