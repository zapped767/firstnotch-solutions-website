
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  Activity,
  ArrowUpRight,
  Check,
  CheckCheck,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  Fingerprint,
  LockKeyhole,
  SearchCheck,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';

import { COPY, STANDARDS } from './content';

// ==========================================
// FIRSTNOTCH STANDARDS — COMPACT EDITION
//
// Brand Red: #B12025
// Background: White / Off-white
// Font: Inherits website Poppins
//
// No extra CSS file required.
// No additional Lenis provider required.
// ==========================================

// ==========================================
// MANUAL SIZE + ANIMATION SETTINGS
// ==========================================

const SETTINGS = {
  // Inner white containers
  // Change max-w-[350px] in the component
  // if you want a smaller/wider panel.

  // White container expansion heights
  checklistHeight: 198,
  trackerHeight: 258,
  qualityHeight: 258,
  securityHeight: 258,

  // Initial compact panel heights
  checklistClosed: 42,
  compactClosed: 62,

  // Animations
  expandDuration: 0.52,
  reverseSpeed: 1.55,
};

// Sample UI score — not a verified company metric.
const SAMPLE_QA = 94;

const CHART_BARS = [37, 61, 48, 78, 69, 89, 94];

const RING_CIRCUMFERENCE = 2 * Math.PI * 31;

// ==========================================
// CARD METADATA
// ==========================================

const CARD_META = [
  {
    label: '01 / CUSTOM WORKFLOWS',
    red: true,
  },
  {
    label: '02 / ACCOUNTABILITY',
    red: false,
  },
  {
    label: '03 / QUALITY ASSURANCE',
    red: false,
  },
  {
    label: '04 / DATA PROTECTION',
    red: true,
  },
] as const;

// ==========================================
// SHARED MINI PANEL HEADER
// ==========================================

function PanelHeader({
  icon,
  title,
  subtitle,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  status?: string;
}) {
  return (
    <div className="flex h-[62px] items-center justify-between gap-2 border-b border-[#17191C]/10 px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#B12025]/10 text-[#B12025]">
          {icon}
        </span>

        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold text-[#17191C]">
            {title}
          </p>

          <p className="mt-0.5 truncate text-[9px] text-[#17191C]/45">
            {subtitle}
          </p>
        </div>
      </div>

      {status && (
        <span className="shrink-0 rounded-full bg-[#B12025]/10 px-2 py-1 text-[9px] font-semibold text-[#B12025]">
          {status}
        </span>
      )}
    </div>
  );
}

// ==========================================
// CARD 01 VISUAL — WORKFLOW STACK
//
// Top white panel always visible.
// Bottom checklist expands DOWNWARD.
// ==========================================

function WorkflowPreview() {
  return (
    <div className="w-full max-w-[350px]">
      {/* FIXED TOP PANEL */}
      <div className="flex h-[60px] items-center justify-between gap-2 rounded-[18px] bg-white px-3 shadow-[0_12px_30px_rgba(0,0,0,0.08)] sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#B12025]/10 text-[#B12025]">
            <SlidersHorizontal size={17} />
          </span>

          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-[#17191C]">
              Your team setup
            </p>

            <p className="mt-0.5 truncate text-[9px] text-[#17191C]/45">
              Built around your business
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-[#B12025]/10 px-2 py-1 text-[9px] font-semibold text-[#B12025]">
          Ready
        </span>
      </div>

      {/* DOWNWARD EXPANDING PANEL */}
      <div
        data-fns-expand
        className="mt-[6px] h-[198px] overflow-hidden rounded-[18px] bg-white text-[#17191C] shadow-[0_15px_35px_rgba(0,0,0,0.11)]"
      >
        <div className="flex h-[42px] items-center justify-between px-4">
          <p className="text-[12px] font-semibold">
            Let&apos;s get started
          </p>

          <span className="text-[9px] font-semibold text-[#B12025]">
            SETUP
          </span>
        </div>

        <div className="space-y-1 px-3">
          {[
            'Your tools',
            'Your scripts',
            'Your process',
          ].map((item, index) => (
            <div
              key={item}
              data-fns-step
              className="flex h-[33px] items-center gap-2 rounded-lg bg-[#F7F7F7] px-2.5"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B12025] text-white">
                <Check size={12} />
              </span>

              <span className="flex-1 text-[10px] font-medium">
                {item}
              </span>

              <span className="text-[9px] text-[#17191C]/70">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>

        <div
          data-fns-footer
          className="mx-3 mt-2 flex h-[30px] items-center gap-2 rounded-lg bg-[#B12025]/[0.07] px-2.5 text-[10px] font-semibold text-[#B12025]"
        >
          <CheckCircle2 size={14} />
          Your workflow, our team
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CARD 02 VISUAL — RESOLUTION TRACKER
//
// Vertical line draws through 3 steps.
// Icons pop and final status appears.
// ==========================================

function ResolutionPreview() {
  const steps = [
    {
      number: '01',
      title: 'Issue detected',
      detail: 'Performance monitored',
      Icon: CircleAlert,
    },
    {
      number: '02',
      title: 'Cause found',
      detail: 'Root cause identified',
      Icon: SearchCheck,
    },
    {
      number: '03',
      title: 'Fix applied',
      detail: 'Action communicated',
      Icon: CheckCircle2,
    },
  ];

  return (
    <div
      data-fns-expand
      className="relative h-[258px] w-full max-w-[350px] overflow-hidden rounded-[18px] bg-white text-[#17191C] shadow-[0_15px_40px_rgba(23,25,28,0.11)]"
    >
      <PanelHeader
        icon={<Activity size={17} />}
        title="Performance overview"
        subtitle="Resolution tracker"
        status="Monitored"
      />

      <div className="relative px-3 pt-2.5">
        {/* ANIMATED CONNECTOR LINE */}
        <div className="absolute bottom-7 left-[29px] top-5 w-[2px] bg-[#B12025]/10">
          <div
            data-fns-line
            className="h-full w-full origin-top bg-[#B12025]"
          />
        </div>

        <div className="space-y-1.5">
          {steps.map(({ number, title, detail, Icon }) => (
            <div
              key={number}
              data-fns-step
              className="relative flex h-[44px] items-center gap-2.5 rounded-lg bg-[#F7F7F7] px-2.5"
            >
              <span
                data-fns-icon
                className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#B12025]/20 bg-white text-[#B12025]"
              >
                <Icon size={15} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold">
                  {title}
                </p>

                <p className="mt-0.5 truncate text-[9px] text-[#17191C]/45">
                  {detail}
                </p>
              </div>

              <span className="text-[9px] text-[#B12025]">
                {number}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        data-fns-footer
        className="mx-3 mt-2 flex h-[29px] items-center gap-2 rounded-lg bg-[#B12025] px-3 text-[10px] font-semibold text-white"
      >
        <CheckCheck size={15} />
        Resolution complete
      </div>
    </div>
  );
}

// ==========================================
// CARD 03 VISUAL — QUALITY COMMAND CENTRE
//
// Score ring draws, number counts up,
// chart bars animate one by one.
// ==========================================

function QualityPreview() {
  return (
    <div
      data-fns-expand
      className="h-[258px] w-full max-w-[350px] overflow-hidden rounded-[18px] bg-white text-[#17191C] shadow-[0_15px_40px_rgba(23,25,28,0.10)]"
    >
      <PanelHeader
        icon={<ClipboardCheck size={17} />}
        title="Quality dashboard"
        subtitle="Illustrative performance"
        status="QA"
      />

      {/* SCORE + RING */}
      <div
        data-fns-step
        className="flex h-[91px] items-center justify-between px-4"
      >
        <div>
          <p className="text-[9px] text-[#17191C]/45">
            Sample quality score
          </p>

          <span
            data-fns-score
            className="mt-1 block text-[37px] font-semibold leading-none tracking-[-0.06em] text-[#B12025]"
          >
            94%
          </span>
        </div>

        <svg
          viewBox="0 0 90 90"
          className="h-[70px] w-[70px] shrink-0"
          role="img"
          aria-label="Illustrative 94 percent QA score"
        >
          <circle
            cx="45"
            cy="45"
            r="31"
            fill="none"
            stroke="#B12025"
            strokeOpacity=".10"
            strokeWidth="7"
          />

          <circle
            data-fns-ring
            cx="45"
            cy="45"
            r="31"
            fill="none"
            stroke="#B12025"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={
              RING_CIRCUMFERENCE * 0.06
            }
            transform="rotate(-90 45 45)"
          />

          <path
            d="M33 47 L41 54 L58 36"
            fill="none"
            stroke="#B12025"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* BAR CHART */}
      <div
        data-fns-step
        className="mx-3 rounded-lg bg-[#F7F7F7] px-3 py-2"
      >
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold">
            Quality trend
          </p>

          <span className="text-[8px] text-[#17191C]/70">
            SAMPLE
          </span>
        </div>

        <div className="mt-1.5 flex h-[47px] items-end gap-2">
          {CHART_BARS.map((height, index) => (
            <div
              key={index}
              className="flex h-full flex-1 items-end"
            >
              <div
                data-fns-bar
                className="w-full origin-bottom rounded-t-[3px] bg-[#B12025]"
                style={{
                  height: `${height}%`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      
    </div>
  );
}

// ==========================================
// CARD 04 VISUAL — SECURE ACCESS VAULT
//
// Permissions enter from opposite sides.
// Red scanning light moves through panel.
// Shield seal activates at the end.
// ==========================================

function SecurityPreview() {
  return (
    <div
      data-fns-expand
      className="relative h-[258px] w-full max-w-[350px] overflow-hidden rounded-[18px] bg-white text-[#17191C] shadow-[0_15px_40px_rgba(0,0,0,0.13)]"
    >
      <PanelHeader
        icon={<Fingerprint size={17} />}
        title="Access control"
        subtitle="Example security workflow"
        status="Secure"
      />

      <div className="relative px-3 pt-2.5">
        {/* SECURITY SCANNING LIGHT */}
        <div
          data-fns-scan
          aria-hidden="true"
          className="pointer-events-none absolute left-3 right-3 top-3 z-20 h-[2px] bg-[#B12025] opacity-0 shadow-[0_0_12px_2px_rgba(177,32,37,0.24)]"
        />

        {/* ACCESS PERMISSIONS */}
        <div className="space-y-1.5">
          {[
            {
              title: 'Team lead',
              subtitle: 'Role-based access',
              Icon: ShieldCheck,
            },
            {
              title: 'Team member',
              subtitle: 'Limited permissions',
              Icon: Users,
            },
          ].map(({ title, subtitle, Icon }) => (
            <div
              key={title}
              data-fns-step
              className="flex h-[45px] items-center gap-2.5 rounded-lg bg-[#F7F7F7] px-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B12025]/10 text-[#B12025]">
                <Icon size={15} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold">
                  {title}
                </p>

                <p className="mt-0.5 text-[9px] text-[#17191C]/70">
                  {subtitle}
                </p>
              </div>

              <CheckCircle2
                size={15}
                className="shrink-0 text-[#B12025]"
              />
            </div>
          ))}
        </div>

        {/* SHIELD CONFIRMATION */}
        <div
          data-fns-seal
          className="mt-2 flex h-[47px] items-center gap-2.5 rounded-lg bg-[#B12025]/[0.07] px-3"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#B12025]">
            <ShieldCheck size={19} />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold text-[#B12025]">
              Protected access
            </p>

            <p className="mt-0.5 text-[9px] text-[#17191C]/70">
              Permission-based workflow
            </p>
          </div>

          <LockKeyhole
            size={15}
            className="text-[#B12025]"
          />
        </div>

        <div
          data-fns-footer
          className="mt-2 flex items-center gap-2 border-t border-black/10 pt-2 text-[10px] font-semibold text-[#B12025]"
        >
          <Check size={14} />
          Confidentiality comes first
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SINGLE ANIMATED FEATURE CARD
// ==========================================

type FeatureCardProps = {
  index: number;
  title: string;
  description: string;
};

function FeatureCard({
  index,
  title,
  description,
}: FeatureCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const config = CARD_META[index] ?? CARD_META[0];

  const red = config.red;

  // ========================================
  // UNIQUE GSAP TIMELINES FOR EACH CARD
  // ========================================

  useEffect(() => {
    const card = cardRef.current;

    if (!card) return;

    const media = gsap.matchMedia();

    media.add(
      '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const panel = card.querySelector<HTMLElement>(
          '[data-fns-expand]'
        );

        if (!panel) return;

        const steps = Array.from(
          card.querySelectorAll<HTMLElement>(
            '[data-fns-step]'
          )
        );

        const footer = card.querySelector<HTMLElement>(
          '[data-fns-footer]'
        );

        const icons = Array.from(
          card.querySelectorAll<HTMLElement>(
            '[data-fns-icon]'
          )
        );

        const line = card.querySelector<HTMLElement>(
          '[data-fns-line]'
        );

        const bars = Array.from(
          card.querySelectorAll<HTMLElement>(
            '[data-fns-bar]'
          )
        );

        const score = card.querySelector<HTMLElement>(
          '[data-fns-score]'
        );

        const ring = card.querySelector<SVGCircleElement>(
          '[data-fns-ring]'
        );

        const scan = card.querySelector<HTMLElement>(
          '[data-fns-scan]'
        );

        const seal = card.querySelector<HTMLElement>(
          '[data-fns-seal]'
        );

        const counter = { value: 0 };

        let timeline: gsap.core.Timeline;

        // Use a GSAP context for reliable cleanup.
        const context = gsap.context(() => {
          const openHeight =
            index === 0
              ? SETTINGS.checklistHeight
              : index === 1
                ? SETTINGS.trackerHeight
                : index === 2
                  ? SETTINGS.qualityHeight
                  : SETTINGS.securityHeight;

          const closedHeight =
            index === 0
              ? SETTINGS.checklistClosed
              : SETTINGS.compactClosed;

          // Initial compact panel.
          gsap.set(panel, {
            height: closedHeight,
          });

          gsap.set(steps, {
            autoAlpha: 0,
            y: 16,
          });

          if (footer) {
            gsap.set(footer, {
              autoAlpha: 0,
              y: 12,
            });
          }

          // Base expansion timeline.
          timeline = gsap.timeline({
            paused: true,
            defaults: {
              ease: 'power3.out',
            },
          });

          timeline.to(
            panel,
            {
              height: openHeight,
              duration: SETTINGS.expandDuration,
              ease: 'power3.inOut',
            },
            0
          );

          // ==================================
          // CARD 01 — CASCADE CHECKLIST
          // ==================================

          if (index === 0) {
            steps.forEach((step, stepIndex) => {
              timeline.to(
                step,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.30,
                },
                0.36 + stepIndex * 0.22
              );
            });

            if (footer) {
              timeline.to(
                footer,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.38,
                },
                1.04
              );
            }
          }

          // ==================================
          // CARD 02 — CONNECTED RESOLUTION
          // ==================================

          if (index === 1) {
            if (line) {
              gsap.set(line, {
                scaleY: 0,
                transformOrigin: 'top center',
              });

              timeline.to(
                line,
                {
                  scaleY: 1,
                  duration: 0.85,
                  ease: 'power2.inOut',
                },
                0.47
              );
            }

            gsap.set(icons, {
              scale: 0.45,
            });

            steps.forEach((step, stepIndex) => {
              const position = 0.52 + stepIndex * 0.27;

              timeline.to(
                step,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.33,
                },
                position
              );

              const icon = icons[stepIndex];

              if (icon) {
                timeline.to(
                  icon,
                  {
                    scale: 1,
                    duration: 0.34,
                    ease: 'back.out(1.6)',
                  },
                  position + 0.04
                );
              }
            });

            if (footer) {
              timeline.to(
                footer,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.38,
                },
                1.40
              );
            }
          }

          // ==================================
          // CARD 03 — QA SCORE + CHART
          // ==================================

          if (index === 2) {
            gsap.set(bars, {
              scaleY: 0,
              transformOrigin: 'bottom center',
            });

            if (ring) {
              gsap.set(ring, {
                strokeDashoffset: RING_CIRCUMFERENCE,
              });
            }

            if (score) {
              score.textContent = '0%';
            }

            timeline.to(
              steps,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.25,
              },
              0.38
            );

            timeline.to(
              counter,
              {
                value: SAMPLE_QA,
                duration: 0.9,
                ease: 'power2.out',
                onUpdate: () => {
                  if (score) {
                    score.textContent =
                      `${Math.round(counter.value)}%`;
                  }
                },
              },
              0.57
            );

            if (ring) {
              timeline.to(
                ring,
                {
                  strokeDashoffset:
                    RING_CIRCUMFERENCE *
                    (1 - SAMPLE_QA / 100),
                  duration: 0.95,
                },
                0.57
              );
            }

            timeline.to(
              bars,
              {
                scaleY: 1,
                stagger: 0.085,
                duration: 0.52,
              },
              0.93
            );

            if (footer) {
              timeline.to(
                footer,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.35,
                },
                1.59
              );
            }
          }

          // ==================================
          // CARD 04 — SECURITY SCAN + SEAL
          // ==================================

          if (index === 3) {
            if (scan) {
              gsap.set(scan, {
                autoAlpha: 0,
                y: 0,
              });
            }

            if (seal) {
              gsap.set(seal, {
                autoAlpha: 0,
                scale: 0.86,
                y: 12,
                transformOrigin: 'center center',
              });
            }

            steps.forEach((step, stepIndex) => {
              timeline.fromTo(
                step,
                {
                  x: stepIndex === 0 ? -24 : 24,
                  y: 8,
                  autoAlpha: 0,
                },
                {
                  x: 0,
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.44,
                },
                0.47 + stepIndex * 0.24
              );
            });

            if (scan) {
              timeline.to(
                scan,
                {
                  autoAlpha: 0.9,
                  duration: 0.14,
                },
                0.72
              );

              timeline.to(
                scan,
                {
                  y: 135,
                  duration: 0.82,
                  ease: 'none',
                },
                0.82
              );

              timeline.to(
                scan,
                {
                  autoAlpha: 0,
                  duration: 0.16,
                },
                1.64
              );
            }

            if (seal) {
              timeline.to(
                seal,
                {
                  autoAlpha: 1,
                  scale: 1,
                  y: 0,
                  duration: 0.48,
                  ease: 'back.out(1.5)',
                },
                1.35
              );
            }

            if (footer) {
              timeline.to(
                footer,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.38,
                },
                1.78
              );
            }
          }
        }, card);

        // ==================================
        // MOUSE + KEYBOARD CONTROLS
        // ==================================

        const open = () => {
          timeline.timeScale(1).play();
        };

        const close = () => {
          timeline
            .timeScale(SETTINGS.reverseSpeed)
            .reverse();
        };

        const focusOut = (event: FocusEvent) => {
          const next = event.relatedTarget;

          if (
            !(next instanceof Node) ||
            !card.contains(next)
          ) {
            close();
          }
        };

        card.addEventListener('mouseenter', open);
        card.addEventListener('mouseleave', close);
        card.addEventListener('focusin', open);
        card.addEventListener('focusout', focusOut);

        return () => {
          card.removeEventListener('mouseenter', open);
          card.removeEventListener('mouseleave', close);
          card.removeEventListener('focusin', open);
          card.removeEventListener('focusout', focusOut);

          context.revert();

          if (score) {
            score.textContent = `${SAMPLE_QA}%`;
          }
        };
      }
    );

    return () => {
      media.revert();
    };
  }, [index]);

  // ========================================
  // RENDER CARD
  // ========================================

  return (
  <article
    ref={cardRef}
    data-standards-card
    tabIndex={0}
    aria-label={`${title}. Focus to preview the animated example.`}
    className={`
      group relative flex
      h-[440px] min-h-0 flex-col
      overflow-hidden rounded-[22px] border
      p-4 outline-none transition-shadow
      duration-300

      sm:h-auto sm:min-h-[530px] sm:rounded-[28px] sm:p-7
      lg:min-h-[535px] lg:p-8

      ${
        red
          ? 'border-[#B12025] bg-[#B12025] text-white'
          : 'border-[#17191C]/10 bg-[#F7F6F4] text-[#17191C]'
      }

      hover:shadow-[0_18px_45px_rgba(23,25,28,0.10)]
      focus-visible:ring-2
      focus-visible:ring-[#B12025]
      focus-visible:ring-offset-4
    `}
  >
    {/* CARD HEADER */}
    <div className="relative z-10 shrink-0">
      <div className="mb-3 flex items-center justify-between gap-3 sm:mb-6 sm:gap-4">
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.12em] sm:text-[10px] sm:tracking-[0.15em] ${
            red ? 'text-white' : 'text-[#B12025]'
          }`}
        >
          {config.label}
        </span>

        <a
          href="#contact"
          aria-label={`Discuss ${title} with FirstNotch`}
          className={`
            flex h-8 w-8 shrink-0 items-center
            justify-center rounded-full border
            transition-colors
            sm:h-9 sm:w-9

            ${
              red
                ? 'border-white/35 bg-white/10 hover:bg-white hover:text-[#B12025]'
                : 'border-[#17191C]/15 bg-white hover:border-[#B12025] hover:bg-[#B12025] hover:text-white'
            }
          `}
        >
          <ArrowUpRight size={16} />
        </a>
      </div>

      <h3 className="max-w-[470px] text-[23px] font-semibold leading-[1.12] tracking-[-0.05em] sm:text-[clamp(1.65rem,2.5vw,2.15rem)] sm:leading-[1.13]">
        {title}
      </h3>

      <p
        className={`mt-2.5 max-w-[450px] text-[11px] font-light leading-[1.55] sm:mt-4 sm:text-[13px] sm:leading-[1.75] ${
          red ? 'text-white/85' : 'text-[#17191C]/65'
        }`}
      >
        {description}
      </p>
    </div>

    {/* ANIMATED PREVIEW */}
    <div className="relative z-10 mt-auto h-[264px] w-full shrink-0 pt-3 sm:mt-6 sm:pt-0">
      <div className="ml-auto w-full max-w-[350px]">
        {index === 0 && <WorkflowPreview />}
        {index === 1 && <ResolutionPreview />}
        {index === 2 && <QualityPreview />}
        {index === 3 && <SecurityPreview />}
      </div>
    </div>
  </article>
);
}

// ==========================================
// PREMIUM FIRSTNOTCH GRADIENT BARS BACKGROUND
// ==========================================

type GradientBarsProps = {
  numBars?: number;
  gradientFrom?: string;
  gradientTo?: string;
  animationDuration?: number;
  className?: string;
};
function GradientBars({
  numBars = 9,
  gradientFrom = 'rgba(177,32,37,0.24)',
  gradientTo = 'rgba(255,255,255,0)',
  animationDuration = 3.2,
  className = '',
}: GradientBarsProps) {
  const calculateHeight = (
    index: number,
    total: number
  ) => {
    const position =
      index / (total - 1);

    const maxHeight = 100;
    const minHeight = 24;

    const center = 0.5;

    const distanceFromCenter =
      Math.abs(position - center);

    const heightPercentage =
      Math.pow(
        distanceFromCenter * 2,
        1.2
      );

    return (
      minHeight +
      (maxHeight - minHeight) *
        heightPercentage
    );
  };

  return (
    <>
      <style>{`
        @keyframes firstnotchGradientPulse {
          0% {
            transform: scaleY(var(--initial-scale));
          }

          100% {
            transform: scaleY(
              calc(var(--initial-scale) * 0.72)
            );
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          inset-0
          z-0
          overflow-hidden
          ${className}
        `}
      >
        <div
          className="flex h-full w-full"
          style={{
            transform:
              'translateZ(0)',
            backfaceVisibility:
              'hidden',
          }}
        >
          {Array.from({
            length: numBars,
          }).map((_, index) => {
            const height =
              calculateHeight(
                index,
                numBars
              );

            return (
              <div
                key={index}
                className="
                  relative
                  h-full
                  overflow-hidden
                "
                style={{
                  flex: `1 0 calc(100% / ${numBars})`,

                  maxWidth: `calc(100% / ${numBars})`,
                }}
              >
                <div
                  className="
                    absolute
                    inset-0
                    origin-bottom
                    will-change-transform
                  "
                  style={{
                    background: `linear-gradient(
                      to top,
                      ${gradientFrom},
                      ${gradientTo}
                    )`,

                    transform: `scaleY(${height / 100})`,

                    animation:
                      `firstnotchGradientPulse ${animationDuration}s ease-in-out infinite alternate`,

                    animationDelay:
                      `${index * 0.12}s`,

                    ['--initial-scale' as string]:
                      height / 100,
                  }}
                />

                {/* SUBTLE DIVIDER */}
                <div
                  className="
                    absolute
                    inset-y-0
                    right-0
                    w-px
                    bg-[#B12025]/[0.035]
                  "
                />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ==========================================
// MAIN STANDARDS SECTION
// ==========================================

export default function StandardsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitalRef = useRef<HTMLDivElement>(null);

  // ========================================
  // SCROLL ENTRANCE FOR THE FOUR CARDS
  // ========================================

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

const section = sectionRef.current;
const orbital = orbitalRef.current;

if (!section) return;

    const media = gsap.matchMedia();

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const context = gsap.context(() => {
          /* ======================================================
   OVERSIZED ORBITAL RINGS
====================================================== */

if (orbital) {
  const leftOrbit =
    orbital.querySelector<SVGElement>('[data-orbit-left]');

  const rightOrbit =
    orbital.querySelector<SVGElement>('[data-orbit-right]');

  const centerOrbit =
    orbital.querySelector<SVGElement>('[data-orbit-center]');

  /* ======================================================
     LEFT ORBIT
     Slow clockwise rotation + subtle breathing
  ====================================================== */

  if (leftOrbit) {
    gsap.set(leftOrbit, {
      transformOrigin: '50% 50%',
      transformBox: 'fill-box',
      force3D: true,
    });

    // Continuous rotation
    gsap.to(leftOrbit, {
      rotation: '+=360',
      duration: 42,
      ease: 'none',
      repeat: -1,
    });

    // Very subtle scale breathing
    gsap.to(leftOrbit, {
      scale: 1.035,
      duration: 5.5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  }


  /* ======================================================
     RIGHT ORBIT
     Counter-clockwise + different timing
  ====================================================== */

  if (rightOrbit) {
    gsap.set(rightOrbit, {
      transformOrigin: '50% 50%',
      transformBox: 'fill-box',
      force3D: true,
    });

    gsap.to(rightOrbit, {
      rotation: '-=360',
      duration: 52,
      ease: 'none',
      repeat: -1,
    });

    gsap.to(rightOrbit, {
      scale: 1.045,
      duration: 7,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  }


  /* ======================================================
     CENTER ORBIT
     Extremely slow depth movement
  ====================================================== */

  if (centerOrbit) {
    gsap.set(centerOrbit, {
      transformOrigin: '50% 50%',
      transformBox: 'fill-box',
      force3D: true,
    });

    gsap.to(centerOrbit, {
      rotation: '+=360',
      duration: 85,
      ease: 'none',
      repeat: -1,
    });

    gsap.to(centerOrbit, {
      scale: 1.06,
      opacity: 0.07,
      duration: 8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  }


  /* ======================================================
     SCROLL PARALLAX
     Entire orbital background moves slightly while scrolling
  ====================================================== */

  gsap.fromTo(
    orbital,
    {
      y: 70,
    },
    {
      y: -100,
      ease: 'none',

      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.6,
      },
    }
  );


  /* ======================================================
     LEFT ORBIT — SCROLL DRIFT
  ====================================================== */

  if (leftOrbit) {
    gsap.to(leftOrbit, {
      x: 45,
      y: -35,
      ease: 'none',

      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      },
    });
  }


  /* ======================================================
     RIGHT ORBIT — OPPOSITE SCROLL DRIFT
  ====================================================== */

  if (rightOrbit) {
    gsap.to(rightOrbit, {
      x: -45,
      y: 35,
      ease: 'none',

      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2.2,
      },
    });
  }
}


/* ======================================================
   EXISTING CARD ANIMATION
====================================================== */

const cards = section.querySelectorAll<HTMLElement>(
  '[data-standards-card]'
);

cards.forEach((card, index) => {
            gsap.fromTo(
              card,
              {
                autoAlpha: 0,
                y: 24,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.72,
                delay: (index % 2) * 0.08,
                ease: 'power3.out',

                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  once: true,
                },
              }
            );
          });
        }, section);

        return () => context.revert();
      }
    );

    return () => media.revert();
  }, []);

  return (
<section
  ref={sectionRef}
  id="standards"
  aria-labelledby="fns-standards-title"
  className="
    relative
    isolate
    scroll-mt-28
    overflow-hidden
    bg-white
    px-4 py-8
    text-[#17191C]

    sm:px-8 sm:py-20
    lg:px-12 lg:py-24
  "
>
 {/* ======================================================
    FIRSTNOTCH — OVERSIZED MULTI ORBITAL RINGS
    Reference-inspired concentric red ring background
====================================================== */}

<div
  ref={orbitalRef}
  aria-hidden="true"
  className="
    pointer-events-none
    absolute
    inset-0
    z-0
    overflow-hidden
  "
>
  {/* ==================================================
      LEFT — LARGE MULTI RING SYSTEM
  ================================================== */}

  <svg
    data-orbit-left
    viewBox="0 0 1000 1000"
    className="
      absolute
      -left-[500px]
      -top-[160px]
      h-[900px]
      w-[900px]
      opacity-[0.68]

      sm:-left-[520px]
      sm:-top-[210px]
      sm:h-[1050px]
      sm:w-[1050px]

      lg:-left-[460px]
      lg:-top-[300px]
      lg:h-[1250px]
      lg:w-[1250px]
    "
  >
    {/* soft outer rings */}

    <circle
      cx="500"
      cy="500"
      r="455"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.08"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="438"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.11"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="420"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.15"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="400"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.20"
      strokeWidth="5"
    />

    {/* main broken red orbit */}

    <circle
      cx="500"
      cy="500"
      r="375"
      fill="none"
      stroke="#B12025"
      strokeWidth="6"
      strokeLinecap="round"
      strokeDasharray="390 90 170 65 270 120"
    />

    {/* secondary rings */}

    <circle
      cx="500"
      cy="500"
      r="345"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.32"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="325"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.22"
      strokeWidth="4"
    />

    {/* inner reference-style rings */}

    <circle
      cx="500"
      cy="500"
      r="255"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.09"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="240"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.13"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="225"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.18"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="208"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.28"
      strokeWidth="5"
    />

    <circle
      cx="500"
      cy="500"
      r="190"
      fill="none"
      stroke="#B12025"
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="260 85 145 70 220 95"
    />

    {/* soft inner surface */}

    <circle
      cx="500"
      cy="500"
      r="145"
      fill="#17191C"
      fillOpacity="0.018"
    />
  </svg>


  {/* ==================================================
      RIGHT — LARGE PARTIAL MULTI RING SYSTEM
  ================================================== */}

  <svg
    data-orbit-right
    viewBox="0 0 1000 1000"
    className="
      absolute
      -right-[560px]
      bottom-[-280px]
      h-[850px]
      w-[850px]
      opacity-[0.62]

      sm:-right-[520px]
      sm:bottom-[-330px]
      sm:h-[1050px]
      sm:w-[1050px]

      lg:-right-[470px]
      lg:bottom-[-420px]
      lg:h-[1200px]
      lg:w-[1200px]
    "
  >
    <circle
      cx="500"
      cy="500"
      r="455"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.07"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="438"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.10"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="420"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.15"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="400"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.20"
      strokeWidth="5"
    />

    {/* main broken orbit */}

    <circle
      cx="500"
      cy="500"
      r="375"
      fill="none"
      stroke="#B12025"
      strokeWidth="6"
      strokeLinecap="round"
      strokeDasharray="310 100 210 80 280 130"
    />

    <circle
      cx="500"
      cy="500"
      r="345"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.28"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="325"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.18"
      strokeWidth="4"
    />

    {/* inner rings */}

    <circle
      cx="500"
      cy="500"
      r="250"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.08"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="233"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.13"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="215"
      fill="none"
      stroke="#B12025"
      strokeOpacity="0.19"
      strokeWidth="4"
    />

    <circle
      cx="500"
      cy="500"
      r="195"
      fill="none"
      stroke="#B12025"
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="230 75 150 65 205 90"
    />

    <circle
      cx="500"
      cy="500"
      r="145"
      fill="#17191C"
      fillOpacity="0.018"
    />
  </svg>


  {/* ==================================================
      CENTER — VERY SUBTLE DEPTH RING
  ================================================== */}

  <svg
    data-orbit-center
    viewBox="0 0 800 800"
    className="
      absolute
      left-1/2
      top-1/2
      hidden
      h-[780px]
      w-[780px]
      -translate-x-1/2
      -translate-y-1/2
      opacity-[0.045]
      lg:block
    "
  >
    <circle
      cx="400"
      cy="400"
      r="320"
      fill="none"
      stroke="#B12025"
      strokeWidth="3"
      strokeDasharray="300 100 160 80"
    />

    <circle
      cx="400"
      cy="400"
      r="285"
      fill="none"
      stroke="#B12025"
      strokeWidth="2"
    />

    <circle
      cx="400"
      cy="400"
      r="250"
      fill="none"
      stroke="#B12025"
      strokeWidth="2"
    />
  </svg>


  {/* ==================================================
      SOFT LEFT RED AMBIENT GLOW
  ================================================== */}

  <div
    className="
      absolute
      -left-[280px]
      top-[80px]
      h-[650px]
      w-[650px]
      rounded-full
      bg-[#B12025]/[0.045]
      blur-[150px]
    "
  />


  {/* ==================================================
      SOFT RIGHT RED AMBIENT GLOW
  ================================================== */}

  <div
    className="
      absolute
      -right-[280px]
      bottom-[0px]
      h-[650px]
      w-[650px]
      rounded-full
      bg-[#B12025]/[0.04]
      blur-[150px]
    "
  />
</div>
  {/* ==========================================
      FIRSTNOTCH ANIMATED GRADIENT BAR BACKGROUND
  =========================================== */}




      {/* ==================================
          MAIN SECTION WIDTH ADJUSTMENT

          max-w-[1180px] = Current
          max-w-[1100px] = Smaller
          max-w-[1280px] = Wider
      ================================== */}

      <div className="relative z-10 mx-auto max-w-[1180px]">

        {/* SECTION TITLE */}
       {/* SECTION TITLE */}
<div className="mb-5 sm:mb-11">
  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#B12025] sm:text-[10px] sm:tracking-[0.2em]">
    THE FIRSTNOTCH STANDARD
  </p>

  <h2
    id="fns-standards-title"
    className="mt-3 max-w-[900px] text-[clamp(1.85rem,8vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.055em] sm:mt-5 sm:text-[clamp(2.5rem,5vw,4.7rem)] sm:leading-[1.07] sm:tracking-[-0.065em]"
  >
    {COPY.standardsTitle}
    <span className="text-[#B12025]">.</span>
  </h2>

  <p className="mt-2.5 max-w-[550px] text-[11px] font-light leading-[1.65] text-[#17191C]/70 sm:mt-4 sm:text-[13px] sm:leading-7">
    Your processes, your standards, and a team
    that works like it belongs in-house.
  </p>
</div>

        {/* ==================================
            COMPACT 2 × 2 CARD GRID
        ================================== */}

        {/* MOBILE: HORIZONTAL SWIPE / DESKTOP: ORIGINAL GRID */}
<div
  role="group"
aria-label="FirstNotch standards cards"
  className="
    -mx-4 flex snap-x snap-mandatory
    items-stretch gap-3
    overflow-x-auto overscroll-x-contain
    px-4 pb-3
    [scrollbar-width:none]
    [&::-webkit-scrollbar]:hidden

    sm:mx-0 sm:grid sm:gap-5
    sm:overflow-visible sm:px-0 sm:pb-0
    md:grid-cols-2
  "
>
  {STANDARDS.map(([title, body], index) => (
    <div
      key={title}
      className="
        w-[min(82vw,300px)]
        shrink-0 snap-center

        sm:w-auto sm:shrink
      "
    >
      <FeatureCard
        index={index}
        title={title}
        description={body}
      />
    </div>
  ))}
</div>

{/* MOBILE SWIPE INDICATOR */}
<div className="mt-2 flex items-center justify-center gap-2 text-[10px] text-[#17191C]/50 sm:hidden">
  <span className="h-[1px] w-7 bg-[#B12025]" />
  Swipe to explore all 4 cards
  <ArrowUpRight size={13} />
</div>

       
      </div>
    </section>
  );
}
