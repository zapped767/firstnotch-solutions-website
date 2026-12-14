'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Menu, Monitor, Smartphone, Tablet } from 'lucide-react';
import styles from './immersive-responsive.module.css';

// Original FirstNotch implementation. The photo is illustrative stock imagery.
const DEFAULT_PHOTO = 'https://images.unsplash.com/photo-1776761731034-248be1b3184d?auto=format&fit=crop&w=1600&q=85';
const devices = [
  { name: 'Phone', px: 390, Icon: Smartphone },
  { name: 'Tablet', px: 680, Icon: Tablet },
  { name: 'Desktop', px: 920, Icon: Monitor },
] as const;

type Props = {
  width: number;
  onWidthChange: (width: number) => void;
  photoSrc?: string;
};

export default function ImmersiveResponsive({ width, onWidthChange, photoSrc = DEFAULT_PHOTO }: Props) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const rangeId = useId();
  const compact = width < 600;
  const sampleHeight = compact ? 610 : 510;
  const scale = available ? Math.min(1, available / width) : 1;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => setAvailable(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('[data-ir-title]', { yPercent: 105 }, {
          yPercent: 0, duration: 1.15, stagger: 0.12, ease: 'expo.out',
          scrollTrigger: { trigger: '[data-ir-heading]', start: 'top 88%', once: true },
        });
        gsap.fromTo('[data-ir-visual]', { clipPath: 'inset(10% 8% 10% 8% round 30px)', y: 30 }, {
          clipPath: 'inset(0% 0% 0% 0% round 18px)', y: 0, ease: 'none',
          scrollTrigger: { trigger: '[data-ir-visual]', start: 'top 95%', end: 'top 45%', scrub: 0.65 },
        });
        gsap.fromTo('[data-ir-controls]', { opacity: 0, y: 20 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '[data-ir-controls]', start: 'top 96%', once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  // The photograph responds gently to pointer movement, not the entire section.
  function movePhoto(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = event.currentTarget.getBoundingClientRect();
    image.current?.style.setProperty('--photo-x', `${((event.clientX - r.left) / r.width - 0.5) * 14}px`);
    image.current?.style.setProperty('--photo-y', `${((event.clientY - r.top) / r.height - 0.5) * 14}px`);
  }
  function resetPhoto() {
    image.current?.style.setProperty('--photo-x', '0px');
    image.current?.style.setProperty('--photo-y', '0px');
  }

  return (
    <section ref={root} id="wd-responsive" className={styles.section} aria-labelledby={`${rangeId}-heading`}>
      <div className={styles.inner}>
        <header className={styles.heading} data-ir-heading>
          <p className={styles.eyebrow}><i aria-hidden="true" />02 / Built for phones</p>
          <h2 id={`${rangeId}-heading`} className={styles.title}>
            <span className={styles.titleMask}><span data-ir-title>One site.</span></span>
            <span className={styles.titleMask}><span data-ir-title>Every screen.</span></span>
          </h2>
          <p className={styles.description}>Resize this example to see its layout adapt. This is an illustration, not a live client website.</p>
        </header>

        <div className={styles.visual} data-ir-visual>
          <div className={styles.visualTop}>
            <p>Responsive preview</p>
            <p className={styles.liveWidth} aria-live="polite" aria-atomic="true">{width}<small>px</small></p>
          </div>
          <div ref={stage} className={styles.stage}>
            <div className={styles.fit} style={{ width: width * scale, height: sampleHeight * scale, opacity: available ? 1 : 0 }}>
              <div className={`${styles.site} ${compact ? styles.compact : ''}`} style={{ width, height: sampleHeight, transform: `scale(${scale})` }}>
                <div className={styles.siteHeader}>
                  <strong>YOUR BRAND</strong>
                  {compact ? <Menu size={21} aria-hidden="true" /> : <div className={styles.siteNav} aria-hidden="true">Home &nbsp;&nbsp; About &nbsp;&nbsp; Contact</div>}
                </div>
                <div className={styles.siteBody}>
                  <div className={styles.siteCopy}>
                    <p className={styles.siteEyebrow}>Your online home</p>
                    <h3>Welcome to<br />something<br className={styles.desktopBreak} /> better.</h3>
                    <p className={styles.siteDesc}>Clean design. Clear content. More ways to enquire.</p>
                    <span className={styles.sampleCta}>Get started <ArrowUpRight size={15} aria-hidden="true" /></span>
                  </div>
                  <div className={styles.photo} onPointerMove={movePhoto} onPointerLeave={resetPhoto}>
                    <div ref={image} className={styles.photoLayer} style={{ backgroundImage: `url("${photoSrc}")` }} role="img" aria-label="Illustrative tropical resort by the ocean" />
                  </div>
                </div>
                <div className={styles.siteBottom} aria-hidden="true"><i /><i /><i /></div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.controls} data-ir-controls>
          <div className={styles.controlCopy}>
            <label htmlFor={rangeId}>Adjust screen width</label>
            <p>Your content moves from a multi-column layout to a clean single-column experience.</p>
          </div>
          <div className={styles.controlMain}>
            <div className={styles.deviceRow} role="group" aria-label="Choose screen size">
              {devices.map(({ name, px, Icon }) => (
                <button key={name} type="button" aria-pressed={Math.abs(width - px) < 20} onClick={() => onWidthChange(px)} className={styles.device}>
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />{name}
                </button>
              ))}
            </div>
            <div className={styles.sliderRow}>
              <span>360px</span>
              <input id={rangeId} type="range" min={360} max={920} step={10} value={width} onChange={(e) => onWidthChange(Number(e.target.value))} style={{ '--range-progress': `${(width - 360) / 560 * 100}%` } as CSSProperties} />
              <span>920px</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
