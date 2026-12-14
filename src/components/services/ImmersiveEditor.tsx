'use client';

import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, RotateCcw, Menu } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './immersive-editor.module.css';

// Reuses the same illustrative resort photograph as Section 03.
const DEFAULT_PHOTO = 'https://images.unsplash.com/photo-1776761731034-248be1b3184d?auto=format&fit=crop&w=1600&q=85';

type Props = {
  title: string;
  cta: string;
  onTitleChange: (value: string) => void;
  onCtaChange: (value: string) => void;
  photoSrc?: string;
};

export default function ImmersiveEditor({ title, cta, onTitleChange, onCtaChange, photoSrc = DEFAULT_PHOTO }: Props) {
  const root = useRef<HTMLElement>(null);
  const headingId = useId();
  const titleId = useId();
  const ctaId = useId();

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('[data-ie-heading-line]', { yPercent: 105 }, {
          yPercent: 0, duration: 1.05, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '[data-ie-heading]', start: 'top 88%', once: true },
        });
        // A continuous cinematic reveal of the actual editable canvas.
        gsap.fromTo('[data-ie-stage]', { clipPath: 'inset(9% 7% 9% 7% round 22px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none',
          scrollTrigger: { trigger: '[data-ie-stage]', start: 'top 96%', end: 'top 38%', scrub: 0.65 },
        });
        gsap.fromTo('[data-ie-photo]', { scale: 1.18 }, {
          scale: 1.02, ease: 'none',
          scrollTrigger: { trigger: '[data-ie-stage]', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  function reset() {
    onTitleChange('A better stay starts here.');
    onCtaChange('Explore rooms');
  }

  return (
    <section id="wd-editor" ref={root} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <header className={styles.heading} data-ie-heading>
          <p className={styles.eyebrow}><i aria-hidden="true" />03 / Easy editing</p>
          <h2 id={headingId} className={styles.title}>
            <span><span data-ie-heading-line>Change the words.</span></span>
            <span><span data-ie-heading-line>See the result.</span></span>
          </h2>
          <p className={styles.description}>Edit the sample headline and button below. The preview updates instantly without saving or publishing anything.</p>
        </header>

        <div className={styles.stage} data-ie-stage>
          <div className={styles.preview}>
            <div className={styles.photo} data-ie-photo aria-hidden="true">
              {/* Decorative image; gradient remains visible if the remote image is unavailable. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoSrc} alt="" loading="lazy" decoding="async" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
            <div className={styles.shade} aria-hidden="true" />
            <div className={styles.previewHeader}>
              <strong>SAMPLE HOTEL</strong>
              <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className={styles.previewBody}>
              <p className={styles.previewLabel}>PREVIEW</p>
              <h3 className={styles.previewTitle} aria-live="polite" aria-atomic="true">{title || 'Your heading appears here.'}</h3>
              <p className={styles.previewDescription}>Your team can update everyday content without a developer.</p>
              <span className={styles.previewCta}>
                <span>{cta || 'Your button'}</span><ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
          </div>
          <div className={styles.editor}>
            <div className={styles.editorHead}>
              <h3>Example editor</h3>
              <button type="button" onClick={reset} className={styles.reset}><RotateCcw size={16} aria-hidden="true" /> Reset example</button>
            </div>
            <div className={styles.field}>
              <label htmlFor={titleId}>Homepage heading</label>
              <textarea id={titleId} rows={3} value={title} maxLength={80} onChange={(e) => onTitleChange(e.target.value)} />
              <span className={styles.count} aria-hidden="true">{title.length} / 80</span>
            </div>
            <div className={styles.field}>
              <label htmlFor={ctaId}>Button text</label>
              <input id={ctaId} value={cta} maxLength={32} onChange={(e) => onCtaChange(e.target.value)} />
              <span className={styles.count} aria-hidden="true">{cta.length} / 32</span>
            </div>
            <p className={styles.note}>Example data · Changes stay in this preview</p>
          </div>
        </div>
      </div>
    </section>
  );
}
