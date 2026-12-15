'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import styles from './immersive-ribbon.module.css';
import ServiceHoverVisual from './ServiceHoverVisual';
import { attachReelSurface, type ReelDeformation } from './reel-surface';

gsap.registerPlugin(ScrollTrigger);

type Feature = Readonly<{ title: string; text: string; tag: string }>;
type Props = { features: readonly Feature[]; videoSrc?: string };

export default function ImmersiveRibbon({ features, videoSrc = "https://res.cloudinary.com/firstnotchsolutions/video/upload/c_limit,w_1280/q_auto:good/v1796993098/1350205-hd_1920_1080_30fps_1.mp4" }: Props) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const playReel = useRef<HTMLButtonElement>(null);
  const deformation = useRef<ReelDeformation>({ bend: 0, tint: 0.28 });
  const [nativeMode, setNativeMode] = useState(false);
  const uid = useId().replace(/:/g, '');
  const [paused, setPaused] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [playing, setPlaying] = useState(false);

  useLayoutEffect(() => {
    if (!root.current || !intro.current) return;
    const section = intro.current;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const paths = gsap.utils.toArray<SVGPathElement>('[data-fnr-path]');
        paths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
            strokeDashoffset: 0,
            ease: 'none',
           scrollTrigger: {
  trigger: section,
  start: 'top 95%',
  end: 'bottom bottom',
  scrub: true,
  refreshPriority: -1,
  invalidateOnRefresh: true,
},
          });
        });
        gsap.fromTo('[data-fnr-title]', { yPercent: 110 }, {
          yPercent: 0, duration: 1.15, stagger: 0.14, ease: 'power4.out',
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        });
        gsap.utils.toArray<HTMLElement>('[data-fnr-reveal]').forEach((el) => {
          gsap.fromTo(el, { y: 28, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 94%', once: true },
          });
        });
      }, root);
      return () => ctx.revert();
    });
    // The same live video is mapped to a deformable surface during the transition.
    mm.add('(min-width: 768px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)', () => {
      const stageEl = stage.current;
      const slotEl = slot.current;
      const mediaEl = media.current;
      const copyEl = copy.current;
      if (!stageEl || !slotEl || !mediaEl || !copyEl) return;
      const headerOffset = () => {
        const nav = document.querySelector('header');
        return Math.max(0, Math.min(160, nav?.getBoundingClientRect().height ?? 90)) + 12;
      };
      const distance = () => Math.round(window.innerHeight * 1.30);
      const updateRibbonSize = () => {
        section.style.setProperty('--fnr-pin-distance', `${distance()}px`);
        stageEl.style.setProperty('--fnr-header-offset', `${headerOffset()}px`);
        const naturalHeight = Math.max(slotEl.offsetTop + slotEl.offsetHeight, copyEl.offsetHeight);
        section.style.setProperty('--fnr-stage-extra', `${Math.max(0, stageEl.clientHeight - naturalHeight)}px`);
      };
      updateRibbonSize();
      const targetHeight = () => Math.min(stageEl.clientHeight - 42, stageEl.clientWidth * 9 / 16);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: () => `top top+=${headerOffset()}`,
          end: () => `+=${distance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: updateRibbonSize,
        },
      });
      const bend = deformation.current;
      // Continuous pinned expansion. The video is never remounted.
      // At mid-scroll, a high-resolution mesh twists and bends its texture.
      timeline.fromTo(mediaEl, {
        width: () => slotEl.clientWidth,
        height: () => slotEl.clientHeight,
        x: 0, y: 0, borderRadius: 18,
      }, {
        width: () => stageEl.clientWidth,
        height: targetHeight,
        x: 0,
        y: () => (stageEl.clientHeight - targetHeight()) / 2 - slotEl.offsetTop,
        borderRadius: 16,
        ease: 'power2.inOut', duration: 0.76,
      }, 0.04);
      timeline.fromTo(bend, { bend: 0, tint: 0.28 }, {
        bend: 1, tint: 0.52, duration: 0.36, ease: 'power2.out',
      }, 0.04);
      timeline.to(bend, { bend: 0, tint: 0.08, duration: 0.40, ease: 'power2.inOut' }, 0.40);
      timeline.to(copyEl, { autoAlpha: 0, y: -45, duration: 0.30, ease: 'power2.in' }, 0.06);
      // Retain the trailing red ribbon behind the unfolding media, then
      // release it with the section rather than duplicating its path.
      const ribbon = section.querySelector<SVGSVGElement>('svg:first-child');
      if (ribbon) timeline.to(ribbon, { y: () => distance() * .82, duration: 1, ease: 'none' }, 0);
      if (playReel.current) {
  timeline.fromTo(
    playReel.current,
    {
      autoAlpha: 0,
      y: 24,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.18,
      ease: 'power3.out',
    },
    0.80
  );

  timeline.set(
    playReel.current,
    {
      '--reel-letter-state': 'running',
    },
    0.80
  );
}
      const hold = { value: 0 };
      timeline.to(hold, { value: 1, duration: .20, ease: 'none' }, .80);
      return () => {
        bend.bend = 0; bend.tint = 0.28;
        section.style.removeProperty('--fnr-pin-distance');
        section.style.removeProperty('--fnr-stage-extra');
        stageEl.style.removeProperty('--fnr-header-offset');
      };
    });
    return () => mm.revert();
  }, []);

  // WebGL is desktop enhancement only; reduced-motion and mobile keep
  // the ordinary HTML video, with no extra graphics context.
  useLayoutEffect(() => {
    const mediaEl=media.current, stageEl=stage.current, videoEl=video.current;
    if (!mediaEl || !stageEl || !videoEl || nativeMode) return;
    const mm=gsap.matchMedia();
    mm.add('(min-width: 768px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)', () =>
      attachReelSurface(mediaEl, stageEl, videoEl, deformation.current));
    return () => mm.revert();
  }, [videoSrc, nativeMode]);

  const openReel = () => {
    const el = video.current;
    if (!el) return;
    setPaused(false);
    setManualPlay(true);
    void el.play().catch(() => {});
    const native = el as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (typeof el.requestFullscreen === 'function') {
      void el.requestFullscreen().catch(() => setNativeMode(true));
    } else if (typeof native.webkitEnterFullscreen === 'function') {
      try { native.webkitEnterFullscreen(); } catch { setNativeMode(true); }
    } else { setNativeMode(true); }
  };

  // Do not autoplay a supplied video for reduced-motion users or offscreen.
  useLayoutEffect(() => {
    const el = video.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const sync = () => {
      if (inView && !paused && (!mq.matches || manualPlay)) void el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    observer.observe(el);
    mq.addEventListener('change', sync);
    return () => { observer.disconnect(); mq.removeEventListener('change', sync); el.pause(); };
  }, [videoSrc, paused, manualPlay]);

  return (
    <section id="wd-included" ref={root} className={styles.section} aria-labelledby={`${uid}-heading`}>
      <div ref={intro} className={styles.intro}>
        <svg className={styles.desktopRibbon} viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-red`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#B12025"/><stop offset="0.55" stopColor="#D33136"/><stop offset="1" stopColor="#B12025"/></linearGradient></defs>
          <path data-fnr-path d="M -85 48 C 230 90 475 234 465 418 C 456 568 192 577 82 690 C -40 817 145 973 334 836 C 502 714 159 625 277 520 C 395 415 781 468 991 621 C 1136 727 1170 861 1320 850" fill="none" stroke={`url(#${uid}-red)`} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
        </svg>
        <svg className={styles.mobileRibbon} viewBox="0 0 390 900" preserveAspectRatio="none" aria-hidden="true">
          <path data-fnr-path d="M -45 25 C 210 42 374 155 300 290 C 235 409 -20 326 8 497 C 35 620 365 575 349 735 C 340 822 266 833 400 876" fill="none" stroke="#B12025" strokeWidth="12" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div className={styles.inner}>
         
          <h2 id={`${uid}-heading`} className={styles.heading}>
            <span className={styles.titleMask}><span data-fnr-title className={styles.firstLine}>Bold Websites,</span></span>
            <span className={styles.titleMask}><span data-fnr-title>Built to Perform</span></span>
          </h2>
          <div ref={stage} className={styles.composition}>
            <div ref={slot} className={styles.mediaSlot}>
              <div ref={media} className={styles.media} data-fnr-media>
                <video ref={video} src={videoSrc} crossOrigin={nativeMode ? undefined : "anonymous"} controls={nativeMode} muted loop playsInline preload="metadata"
                  aria-label="Web design and development video preview"
                  className={styles.video}
                  onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
                  onError={() => { if (!nativeMode) setNativeMode(true); else console.warn('FirstNotch reel: check video file at', videoSrc); }} />
                <button ref={playReel} type="button" className={styles.playReel} onClick={openReel} aria-label="Play reel in fullscreen">
                  <span className={styles.reelWord}>
  PL
  <span className={styles.rollingLetter}>
    <span className={styles.letterTrack}>
      <span>A</span>
      <span aria-hidden="true">A</span>
    </span>
  </span>
  Y
</span>

<span className={styles.reelPlayIcon} aria-hidden="true">
  <Play size={28} fill="currentColor" strokeWidth={0} />
</span>

<span className={styles.reelWord}>
  REE
  <span className={styles.rollingLetter}>
    <span className={`${styles.letterTrack} ${styles.letterTrackDelay}`}>
      <span>L</span>
      <span aria-hidden="true">L</span>
    </span>
  </span>
</span>
                </button>
               
              </div>
            </div>
            <div ref={copy} className={styles.copy}>
              <p className={styles.description}>From the first plan to launch, every part is designed around how your business works.</p>
              <a className={styles.cta} href={`${'#'}${uid}-features`}><span className={styles.dot}/>Our Services<ArrowUpRight size={18}/></a>
            </div>
          </div>
        </div>
      </div>
      <div id={`${uid}-features`} className={styles.features}>
        <div className={styles.featureHead} data-fnr-reveal>
          <p className={styles.eyebrow}><span/>WHAT'S INCLUDED / 08</p>
          <h2>What the web development<br className={styles.desktopBreak}/> service includes</h2>
        </div>
        <ol className={styles.featureList}>
          {features.map((feature, i) => <li key={feature.title} className={styles.feature} data-fnr-reveal>
            <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
           <ServiceHoverVisual index={i} />

<span className={styles.tag}>{feature.tag}</span>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
