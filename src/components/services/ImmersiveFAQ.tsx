'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import styles from './immersive-faq.module.css';

gsap.registerPlugin(ScrollTrigger);

type FAQItem = {
  readonly q: string;
  readonly a: string;
};

type FAQProps = {
  faqs: readonly FAQItem[];
  activeIndex: number;
  onChange: (index: number) => void;
};

export default function ImmersiveFAQ({
  faqs,
  activeIndex,
  onChange,
}: FAQProps) {

  const root = useRef<HTMLElement>(null);

  // ==========================================
  // SECTION ENTRANCE
  // ==========================================

  useEffect(() => {

    if (!root.current) return;

    const section = root.current;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        gsap.fromTo(
          section.querySelectorAll('[data-fnf-heading]'),

          {
            y: 65,
            opacity: 0,
          },

          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.13,
            ease: 'power4.out',

            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions:
                'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          section.querySelectorAll('[data-fnf-question]'),

          {
            x: -30,
            opacity: 0,
          },

          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power3.out',

            scrollTrigger: {
              trigger: section.querySelector(
                '[data-fnf-list]'
              ),
              start: 'top 88%',
              toggleActions:
                'play none none reverse',
            },
          }
        );

      }
    );

    return () => mm.revert();

  }, []);

  // ==========================================
  // ACTIVE ANSWER ANIMATION
  // ==========================================

  useEffect(() => {

    if (!root.current) return;

    const panel =
      root.current.querySelector<HTMLElement>(
        '[data-fnf-panel]:not([hidden])'
      );

    if (!panel) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        const content = panel.querySelectorAll(
          '[data-fnf-answer]'
        );

        const ribbon =
          panel.querySelector<SVGPathElement>(
            '[data-fnf-ribbon]'
          );

        const timeline = gsap.timeline();

        timeline.fromTo(
          content,

          {
            y: 28,
            opacity: 0,
          },

          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power4.out',
          }
        );

        if (ribbon) {

          const length = ribbon.getTotalLength();

          timeline.fromTo(
            ribbon,

            {
              strokeDasharray: length,
              strokeDashoffset: length,
            },

            {
              strokeDashoffset: 0,
              duration: 1.7,
              ease: 'power2.inOut',
            },

            0
          );

        }

      }
    );

    return () => mm.revert();

  }, [activeIndex]);

  return (

    <section
      id="wd-faq"
      ref={root}
      className={styles.section}
    >

      <div className={styles.container}>

        {/* HEADER */}

        <header className={styles.header}>

          <p
            data-fnf-heading
            className={styles.eyebrow}
          >
            06 / QUESTIONS ANSWERED
          </p>

          <div className={styles.headingMask}>

            <h2
              data-fnf-heading
              className={styles.heading}
            >
              Common questions
              <span>about web development.</span>
            </h2>

          </div>

        </header>

        {/* INTERACTIVE FAQ */}

        <div
          data-fnf-list
          className={styles.layout}
          style={{
            '--faq-count': faqs.length,
          } as CSSProperties}
        >

          {faqs.map((item, index) => {

            const active = activeIndex === index;

            return (

              <div
                key={item.q}
                className={styles.item}
              >

                {/* QUESTION */}

                <button
                  type="button"
                  id={`fn-faq-question-${index}`}
                  data-fnf-question
                  aria-expanded={active}
                  aria-controls={`fn-faq-answer-${index}`}

                  onClick={() => onChange(index)}

                  className={`
                    ${styles.question}
                    ${active ? styles.active : ''}
                  `}

                  style={{
                    '--faq-row': index + 1,
                  } as CSSProperties}
                >

                  <span>{item.q}</span>

               <span
  className={styles.arrow}
  aria-hidden="true"
>
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12H19" />
    <path d="M12 5L19 12L12 19" />
  </svg>
</span>

                </button>

                {/* ANSWER PANEL */}

                <div
                  id={`fn-faq-answer-${index}`}
                  data-fnf-panel
                  hidden={!active}
                  role="region"

                  aria-labelledby={
                    `fn-faq-question-${index}`
                  }

                  className={styles.panel}
                >

                  {/* DECORATIVE RIBBON */}

                  <svg
                    className={styles.ribbon}
                    viewBox="0 0 600 500"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >

                    <path
                      data-fnf-ribbon

                      d="
                        M 650 80
                        C 370 -50, 290 125, 440 215
                        C 610 335, 260 450, 140 295
                        C 20 150, 340 80, 360 310
                        C 370 470, 520 430, 650 550
                      "

                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                  </svg>

                  <div className={styles.answerContent}>

                    <p
                      data-fnf-answer
                      className={styles.answerLabel}
                    >
                      {item.q}
                    </p>

                    <p
                      data-fnf-answer
                      className={styles.answer}
                    >
                      {item.a}
                    </p>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>

  );

}