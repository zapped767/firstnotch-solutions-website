
'use client';

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

import { setPageScroller } from './scroll';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ======================================================
// FIRSTNOTCH SOLUTIONS — OPTIMIZED HOME MOTION
// ======================================================

export default function HomeMotion({
  children,
}: {
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);


  const [introComplete, setIntroComplete] =
    useState(false);

  // ====================================================
  // WAIT UNTIL WEBSITE INTRO COMPLETES
  // ====================================================

  useEffect(() => {
    const handleIntroComplete = () => {
      setIntroComplete(true);
    };

    window.addEventListener(
      'fns:intro-complete',
      handleIntroComplete
    );

    if (
      document.documentElement.dataset.fnsIntro ===
      'complete'
    ) {
      handleIntroComplete();
    }

    return () => {
      window.removeEventListener(
        'fns:intro-complete',
        handleIntroComplete
      );
    };
  }, []);

  // ====================================================
  // GSAP ANIMATIONS
  // ====================================================

  useGSAP(
    () => {
      if (!introComplete || !root.current) return;

      const rootElement = root.current;
      const media = gsap.matchMedia();

      // ================================================
      // GENERAL ANIMATIONS AND SMOOTH SCROLL
      // ================================================

      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          const select =
            gsap.utils.selector(rootElement);

          // ============================================
          // LENIS SMOOTH SCROLL
          // ============================================

          const lenis = new Lenis({
            autoRaf: false,
            smoothWheel: true,
            lerp: 0.09,

            anchors: {
              offset: -96,
            },
          });

          setPageScroller(lenis);

          const sync = () => {
            ScrollTrigger.update();
          };

          const tick = (time: number) => {
            lenis.raf(time * 1000);
          };

          lenis.on('scroll', sync);

          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);

          // ============================================
          // HOMEPAGE ENTRANCE ANIMATION
          // OLD RED CURTAIN REMOVED
          // ============================================

          const timeline = gsap.timeline({
            defaults: {
              ease: 'power3.out',
            },
          });

          const lines = select('[data-fns-line]');

          const introElements = select(
            '[data-fns-intro]'
          );

          const heroNotes = select(
            '[data-fns-hero-note]'
          );

          if (lines.length > 0) {
            timeline.from(
              lines,
              {
                yPercent: 108,
                duration: 1.05,
                stagger: 0.12,
              },
              0
            );
          }

          if (introElements.length > 0) {
            timeline.from(
              introElements,
              {
                y: 20,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
              },
              0.15
            );
          }

          if (heroNotes.length > 0) {
            timeline.from(
              heroNotes,
              {
                y: 28,
                opacity: 0,
                duration: 0.8,
              },
              0.3
            );
          }

          // ============================================
          // HERO PARALLAX LAYERS
          // ============================================

          const hero =
            rootElement.querySelector('#top');

          const layers: Array<[string, number]> = [
            ['background', -10],
            ['shape', -20],
            ['headline', -8],
            ['foreground', -30],
          ];

          layers.forEach(([layer, speed]) => {
            const targets = select(
              `[data-fns-layer="${layer}"]`
            );

            if (!hero || targets.length === 0) {
              return;
            }

            gsap.to(targets, {
              yPercent: speed,
              ease: 'none',

              scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          });

          // ============================================
          // BENTO CARD REVEAL
          // ============================================

          rootElement
            .querySelectorAll<HTMLElement>(
              '[data-fns-bento-grid]'
            )
            .forEach((grid) => {
              const cards = Array.from(
                grid.querySelectorAll<HTMLElement>(
                  '[data-fns-bento]'
                )
              );

              if (cards.length === 0) return;

              gsap.from(cards, {
                y: 60,
                opacity: 0,
                stagger: 0.12,
                duration: 0.9,
                ease: 'power3.out',

                scrollTrigger: {
                  trigger: grid,
                  start: 'top 80%',
                  once: true,
                },
              });
            });

          // ============================================
          // GENERAL SCROLL REVEAL
          // ============================================

          select('[data-fns-reveal]').forEach(
            (element: HTMLElement) => {
              gsap.from(element, {
                y: 35,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',

                scrollTrigger: {
                  trigger: element,
                  start: 'top 90%',
                  once: true,
                },
              });
            }
          );

          // ============================================
          // SCROLL TEXT READING ANIMATION
          // ============================================

          rootElement
            .querySelectorAll<HTMLElement>(
              '[data-fns-read]'
            )
            .forEach((element) => {
              const words =
                element.querySelectorAll(
                  '[data-fns-word]'
                );

              if (words.length === 0) return;

              gsap.fromTo(
                words,
                {
                  opacity: 0.2,
                },
                {
                  opacity: 1,
                  stagger: 0.12,
                  ease: 'none',

                  scrollTrigger: {
                    trigger: element,
                    start: 'top 88%',
                    end: 'bottom 50%',
                    scrub: true,
                  },
                }
              );
            });

          // ============================================
          // IMAGE PARALLAX
          // ============================================

          select('[data-fns-parallax]').forEach(
            (element: HTMLElement) => {
              const frame = element.closest(
                '[data-fns-frame]'
              );

              if (!frame) return;

              gsap.fromTo(
                element,
                {
                  yPercent: -7,
                },
                {
                  yPercent: 7,
                  ease: 'none',

                  scrollTrigger: {
                    trigger: frame,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            }
          );

          // ============================================
          // PAGE SCROLL PROGRESS
          // ============================================

          const progress = select(
            '[data-fns-progress]'
          );

          if (progress.length > 0) {
            gsap.to(progress, {
              scaleX: 1,
              ease: 'none',

              scrollTrigger: {
                trigger: rootElement,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
              },
            });
          }

          // ============================================
          // LENIS CLEANUP
          // ============================================

          return () => {
            gsap.ticker.remove(tick);

            lenis.off('scroll', sync);

            setPageScroller(null);

            lenis.destroy();

            gsap.ticker.lagSmoothing(500, 33);
          };
        }
      );

      // ================================================
      // DESKTOP ONLY INTERACTIVE ANIMATIONS
      // ================================================

      media.add(
        '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          const cleanups: Array<() => void> = [];

          // ============================================
          // INTERACTIVE 3D CARDS
          // ============================================

          rootElement
            .querySelectorAll<HTMLElement>(
              '[data-fns-card]'
            )
            .forEach((element) => {
              gsap.set(element, {
                transformPerspective: 800,
                transformOrigin: '50% 50%',
              });

              const rx = gsap.quickTo(
                element,
                'rotationX',
                {
                  duration: 0.6,
                  ease: 'elastic.out(1,0.5)',
                }
              );

              const ry = gsap.quickTo(
                element,
                'rotationY',
                {
                  duration: 0.6,
                  ease: 'elastic.out(1,0.5)',
                }
              );

              const lift = gsap.quickTo(
                element,
                'y',
                {
                  duration: 0.45,
                  ease: 'power3.out',
                }
              );

              // Individual scale properties prevent
              // GSAP reset warnings.

              const scaleX = gsap.quickTo(
                element,
                'scaleX',
                {
                  duration: 0.45,
                  ease: 'power3.out',
                }
              );

              const scaleY = gsap.quickTo(
                element,
                'scaleY',
                {
                  duration: 0.45,
                  ease: 'power3.out',
                }
              );

              const spotlight =
                element.querySelector(
                  '[data-fns-spotlight]'
                );

              const glow = spotlight
                ? gsap.quickTo(
                    spotlight,
                    'opacity',
                    {
                      duration: 0.4,
                      ease: 'power3.out',
                    }
                  )
                : null;

              // CARD ENTER

              const enter = () => {
                lift(-8);

                scaleX(1.02);
                scaleY(1.02);

                glow?.(1);
              };

              // CARD POINTER MOVEMENT

              const move = (
                event: PointerEvent
              ) => {
                const parent =
                  element.parentElement;

                if (!parent) return;

                const rect =
                  parent.getBoundingClientRect();

                if (
                  rect.width === 0 ||
                  rect.height === 0
                ) {
                  return;
                }

                const x = gsap.utils.clamp(
                  0,
                  1,
                  (event.clientX - rect.left) /
                    rect.width
                );

                const y = gsap.utils.clamp(
                  0,
                  1,
                  (event.clientY - rect.top) /
                    rect.height
                );

                element.style.setProperty(
                  '--x',
                  `${x * 100}%`
                );

                element.style.setProperty(
                  '--y',
                  `${y * 100}%`
                );

                rx(-(y - 0.5) * 12);
                ry((x - 0.5) * 12);
              };

              // CARD LEAVE

              const leave = () => {
                rx(0);
                ry(0);

                lift(0);

                scaleX(1);
                scaleY(1);

                glow?.(0);
              };

              element.addEventListener(
                'pointerenter',
                enter
              );

              element.addEventListener(
                'pointermove',
                move,
                { passive: true }
              );

              element.addEventListener(
                'pointerleave',
                leave
              );

              cleanups.push(() => {
                element.removeEventListener(
                  'pointerenter',
                  enter
                );

                element.removeEventListener(
                  'pointermove',
                  move
                );

                element.removeEventListener(
                  'pointerleave',
                  leave
                );

                element.style.removeProperty('--x');
                element.style.removeProperty('--y');
              });
            });

          // ============================================
          // MAGNETIC BUTTONS
          // ============================================

          rootElement
            .querySelectorAll<HTMLElement>(
              '[data-fns-magnetic]'
            )
            .forEach((element) => {
              const x = gsap.quickTo(
                element,
                'x',
                {
                  duration: 0.5,
                  ease: 'power3.out',
                }
              );

              const y = gsap.quickTo(
                element,
                'y',
                {
                  duration: 0.5,
                  ease: 'power3.out',
                }
              );

              const move = (
                event: PointerEvent
              ) => {
                const rect =
                  element.getBoundingClientRect();

                x(
                  gsap.utils.clamp(
                    -12,
                    12,
                    (
                      event.clientX -
                      rect.left -
                      rect.width / 2
                    ) * 0.16
                  )
                );

                y(
                  gsap.utils.clamp(
                    -9,
                    9,
                    (
                      event.clientY -
                      rect.top -
                      rect.height / 2
                    ) * 0.16
                  )
                );
              };

              const leave = () => {
                x(0);
                y(0);
              };

              element.addEventListener(
                'pointermove',
                move,
                { passive: true }
              );

              element.addEventListener(
                'pointerleave',
                leave
              );

              cleanups.push(() => {
                element.removeEventListener(
                  'pointermove',
                  move
                );

                element.removeEventListener(
                  'pointerleave',
                  leave
                );
              });
            });



      

          // ============================================
          // DESKTOP ANIMATION CLEANUP
          // ============================================

          return () => {
            cleanups.forEach((cleanup) => {
              cleanup();
            });
          };
        }
      );

      // ================================================
      // OPTIMIZED SCROLLTRIGGER REFRESH
      // ================================================

      let alive = true;

      let refreshTimer: number | undefined;

      const refresh = () => {
        if (!alive) return;

        window.clearTimeout(refreshTimer);

        refreshTimer = window.setTimeout(() => {
          if (!alive) return;

          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        }, 150);
      };

      // ================================================
      // IMAGE LOADING OBSERVER
      // ================================================

      const images = Array.from(
        rootElement.querySelectorAll('img')
      );

      images.forEach((image) => {
        image.addEventListener('load', refresh);

        image.addEventListener('error', refresh);
      });

      // ================================================
      // RESPONSIVE RESIZE OBSERVER
      // ================================================

      const observer = new ResizeObserver(
        refresh
      );

      observer.observe(rootElement);

      // Refresh after fonts are ready.

      document.fonts.ready.then(refresh);

      // Initial refresh.

      refresh();

      // ================================================
      // COMPLETE CLEANUP
      // ================================================

      return () => {
        alive = false;

        window.clearTimeout(refreshTimer);

        observer.disconnect();

        images.forEach((image) => {
          image.removeEventListener(
            'load',
            refresh
          );

          image.removeEventListener(
            'error',
            refresh
          );
        });

        media.revert();
      };
    },

    {
      scope: root,
      dependencies: [introComplete],
      revertOnUpdate: true,
    }
  );

  // ====================================================
  // WEBSITE CONTENT
  // ====================================================

  return (
    <div
      ref={root}
      className="
        isolate
        bg-white
        text-[#17191C]

        selection:bg-[#B12025]
        selection:text-white

        [&_a:focus-visible]:outline
        [&_a:focus-visible]:outline-2
        [&_a:focus-visible]:outline-offset-4
        [&_a:focus-visible]:outline-[#B12025]

        [&_button:focus-visible]:outline
        [&_button:focus-visible]:outline-2
        [&_button:focus-visible]:outline-offset-4
        [&_button:focus-visible]:outline-[#B12025]
      "
    >
      
      {/* ================================================
          PREMIUM NOISE TEXTURE
      ================================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          fixed
          inset-0
          z-[70]
          opacity-[0.035]
        "
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23808080' filter='url(%23n)' d='M0 0h160v160H0z'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ================================================
          ALL HOMEPAGE COMPONENTS
      ================================================= */}

      {children}
    </div>
  );
}
