'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './immersive-reporting.module.css';

gsap.registerPlugin(ScrollTrigger);

type Metric = { readonly title: string; readonly desc: string; readonly note: string };
type Props = { metrics: readonly Metric[] };

const figures = [
  { label: 'client retention rate', value: '85%', low: 85 },
  { label: 'accuracy rate across client work', value: '98%', low: 98 },
  { label: 'of applicants pass hiring checks', value: '15 to 20%', low: 15, high: 20 },
] as const;

export default function ImmersiveReporting({ metrics }: Props) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const section = root.current;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const header = section.querySelector('[data-report-header]');
        const band = section.querySelector('[data-report-band]');
       const report = section.querySelector('[data-report-list]');

// ==========================================
// REPORTING — CONTINUOUS RIBBON MOTION
// ==========================================

const ribbonPath =
  section.querySelector<SVGPathElement>(
    '[data-reporting-ribbon]'
  );

if (ribbonPath && header) {
  const length = ribbonPath.getTotalLength();

  gsap.fromTo(
    ribbonPath,
    {
      strokeDasharray: length,
      strokeDashoffset: length,
    },
    {
      strokeDashoffset: 0,
      ease: 'none',

      scrollTrigger: {
        trigger: section,
        start: 'top 95%',
        endTrigger: band ?? header,
        end: 'top 55%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    }
  );
}
        if (header) {
          gsap.fromTo('[data-report-title]', { yPercent: 105 }, {
            yPercent: 0, duration: 1.05, stagger: 0.13, ease: 'power4.out',
            scrollTrigger: { trigger: header, start: 'top 88%', once: true },
          });
        }
        if (band) {
          gsap.fromTo('[data-report-rule]', { scaleX: 0 }, {
            scaleX: 1, ease: 'power3.inOut', duration: 1.15,
            scrollTrigger: { trigger: band, start: 'top 80%', once: true },
          });
          section.querySelectorAll<HTMLElement>('[data-report-number]').forEach((node) => {
            const target = Number(node.dataset.reportNumber);
            const original = node.textContent ?? String(target);
            const value = { n: 0 };
            gsap.to(value, {
              n: target, duration: 1.35, ease: 'power3.out',
              scrollTrigger: { trigger: band, start: 'top 78%', once: true },
              onStart: () => { node.textContent = '0'; },
              onUpdate: () => { node.textContent = String(Math.round(value.n)); },
              onComplete: () => { node.textContent = original; },
            });
          });
        }
        if (report) {
          gsap.fromTo('[data-report-progress]', { scaleY: 0 }, {
            scaleY: 1, ease: 'none',
            scrollTrigger: { trigger: report, start: 'top 80%', end: 'bottom 38%', scrub: 0.5, invalidateOnRefresh: true },
          });
          section.querySelectorAll<HTMLElement>('[data-report-row]').forEach((row) => {
            const content = row.querySelector('[data-report-row-content]');
            if (!content) return;
            gsap.fromTo(content, { y: 18, opacity: 0.25 }, {
              y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 90%', once: true },
            });
          });
        }
      }, section);
      return () => {
        ctx.revert();
        section.querySelectorAll<HTMLElement>('[data-report-number]').forEach((node) => {
          node.textContent = node.dataset.reportNumber ?? '';
        });
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="wd-numbers" ref={root} className={styles.section} aria-labelledby="wd-report-heading">
      <div className={styles.inner}>
        <header className={styles.header} data-report-header>

  {/* SCROLL-DRIVEN BACKGROUND RIBBON */}

  <svg
    className={styles.reportingRibbon}
    viewBox="0 0 1440 900"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="fn-reporting-ribbon-gradient"
        x1="100%"
        y1="0%"
        x2="15%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#B12025" />
        <stop offset="50%" stopColor="#E34449" />
        <stop offset="100%" stopColor="#B12025" />
      </linearGradient>
    </defs>

    <path
      data-reporting-ribbon
      d="
        M 1490 135
        C 1220 200, 1040 15, 760 45
        C 450 75, 240 170, 300 365
        C 335 505, 495 590, 710 560
        C 930 530, 995 430, 960 245
        C 930 80, 1115 45, 1220 150
        C 1330 300, 1150 470, 1025 605
        C 925 730, 1110 810, 1215 940
      "
      fill="none"
      stroke="url(#fn-reporting-ribbon-gradient)"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
          <p className={styles.eyebrow}>05 / Real reporting</p>
          <h2 id="wd-report-heading" className={styles.heading}>
            <span className={styles.mask}><span data-report-title>The numbers</span></span>
            <span className={`${styles.mask} ${styles.indent}`}><span data-report-title>you will see.</span></span>
          </h2>
          <p className={styles.intro}>Page speed and enquiries are checked before launch and for three months after. Targets are agreed in the project brief.</p>
        </header>

        <div className={styles.figures} data-report-band>
          <div className={styles.figureHeader}>
            <h3>FirstNotch in numbers</h3>
            <span>Company-wide figures</span>
          </div>
          <div data-report-rule className={styles.figureRule} aria-hidden="true" />
          <dl className={styles.figureGrid}>
            {figures.map((figure) => (
              <div key={figure.label} className={styles.figure}>
                <dt className={styles.figureLabel}>{figure.label}</dt>
                <dd className={styles.figureValue}>
                  <span className={styles.srOnly}>{figure.value}</span>
                  <span aria-hidden="true" className={styles.digits}>
                    <span data-report-number={figure.low}>{figure.low}</span>
                    {'high' in figure && <><span className={styles.range}>to</span><span data-report-number={figure.high}>{figure.high}</span></>}
                    <span className={styles.percent}>%</span>
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.report}>
          <header className={styles.reportHeader}>
            <h3>Website launch report</h3>
            <p>Example layout only</p>
          </header>
          <div className={styles.reportBody} data-report-list>
            <div className={styles.progressRail} aria-hidden="true"><div data-report-progress className={styles.progressFill} /></div>
            <dl className={styles.metricList}>
              {metrics.map((metric, i) => (
                <div className={styles.metric} key={metric.title} data-report-row>
                  <div className={styles.metricContent} data-report-row-content>
                    <span aria-hidden="true" className={styles.metricNumber}>{String(i + 1).padStart(2, '0')}</span>
                    <dt>{metric.title}</dt>
                    <dd className={styles.description}>{metric.desc}</dd>
                    <dd className={styles.note}>{metric.note}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
