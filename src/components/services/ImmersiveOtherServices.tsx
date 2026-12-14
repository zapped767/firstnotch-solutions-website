'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import styles from './immersive-other-services.module.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Website maintenance',
    slug: 'website-maintenance',
    description: 'Updates and ongoing care after launch.',
    ribbon: `
      M -60 160
      C 120 -80, 300 10, 280 130
      C 260 240, 460 220, 560 80
      C 650 -40, 780 20, 860 160
    `,
  },
  {
    title: 'IT support',
    slug: 'it-support',
    description: 'Day-to-day help with business systems.',
    ribbon: `
      M -60 30
      C 130 240, 280 -60, 420 100
      C 540 240, 690 30, 860 130
    `,
  },
  {
    title: 'Technical support',
    slug: 'technical-support',
    description:
      'Practical help when technology users need answers.',
    ribbon: `
      M -60 180
      C 110 20, 230 -30, 360 90
      C 510 230, 420 240, 650 100
      C 740 40, 810 60, 880 -20
    `,
  },
] as const;

function Arrow({
  diagonal = false,
}: {
  diagonal?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {diagonal ? (
        <path d="M7 25L25 7M9 7H25V23" />
      ) : (
        <path d="M4 16H28M18 6L28 16L18 26" />
      )}
    </svg>
  );
}

export default function ImmersiveOtherServices({
  base = '/services/it-services',
}: {
  base?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const heading = section.querySelector(
          '[data-fnos-heading]'
        );

        if (heading) {
          gsap.fromTo(
            heading,
            {
              y: 65,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              ease: 'power4.out',

              scrollTrigger: {
                trigger: heading,
                start: 'top 88%',
                toggleActions:
                  'play none none reverse',
              },
            }
          );
        }

        const rows =
          section.querySelectorAll<HTMLElement>(
            '[data-fnos-row]'
          );

        rows.forEach((row) => {
          const content = row.querySelector(
            '[data-fnos-content]'
          );

          if (!content) return;

          gsap.fromTo(
            content,
            {
              y: 38,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',

              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                toggleActions:
                  'play none none reverse',
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="wd-other-services"
      className={styles.section}
    >
      <div className={styles.container}>

        {/* SECTION HEADER */}

        <header className={styles.header}>

          <div className={styles.headingMask}>
            <h2
              data-fnos-heading
              className={styles.heading}
            >
              Explore our
              <span>other IT services.</span>
            </h2>
          </div>

          <Link
            href={base}
            className={styles.allServices}
          >
            <span>See all services</span>
            <Arrow diagonal />
          </Link>

        </header>

        {/* KINETIC SERVICE ROWS */}

        <div className={styles.services}>

          {services.map((service) => (

            <Link
              key={service.slug}
              href={`${base}/${service.slug}`}
              data-fnos-row
              className={styles.service}
            >

              {/* ANIMATED RED RIBBON */}

              <svg
                className={styles.ribbon}
                viewBox="0 0 800 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d={service.ribbon}
                  pathLength={1}
                  fill="none"
                  stroke="#B12025"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* SERVICE CONTENT */}

              <div
                data-fnos-content
                className={styles.content}
              >

                <h3 className={styles.title}>
                  {service.title}
                </h3>

                <p className={styles.description}>
                  {service.description}
                </p>

                <span className={styles.arrow}>
                  <Arrow />
                </span>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}