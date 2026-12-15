'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './immersive-journey.module.css';
import JourneyFilm, { JOURNEY_FILMS, type JourneyFilmName } from './JourneyFilm';

gsap.registerPlugin(ScrollTrigger);

type Stage = { readonly tag: string; readonly title: string; readonly desc: string };
type Props = { stages: readonly Stage[] };

// Cinematic product films, one per stage (rendered offline: tools/journey-films).
const FILM_ORDER: readonly JourneyFilmName[] = ['brief', 'design', 'build', 'test', 'launch'];
const filmFor = (tag: string, index: number): JourneyFilmName => {
  const key = tag.toLowerCase();
  return key in JOURNEY_FILMS ? (key as JourneyFilmName) : FILM_ORDER[index % FILM_ORDER.length];
};

// Same query as the stylesheet that swaps the pinned stage for the swipe track.
const COMPACT_QUERY = '(max-width: 1023px), (max-height: 659px), (prefers-reduced-motion: reduce)';
type DataSaverNavigator = Navigator & { connection?: { saveData?: boolean } };

export default function ImmersiveJourney({ stages }: Props) {
  const root = useRef<HTMLElement>(null);
  const stageRoot = useRef<HTMLDivElement>(null);
  const mobileTrack = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const count = stages.length;
  const mobileRoot = useRef<HTMLDivElement>(null);

  // Films exist only in the layout on screen, never in both.
  const [layout, setLayout] = useState<'desktop' | 'compact' | null>(null);
  const [stillOnly, setStillOnly] = useState(false);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const compact = window.matchMedia(COMPACT_QUERY);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = Boolean((navigator as DataSaverNavigator).connection?.saveData);
    const update = () => {
      setLayout(compact.matches ? 'compact' : 'desktop');
      setStillOnly(reduced.matches || saveData);
    };
    update();
    compact.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      compact.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  // `near`: start fetching ahead of arrival. `inView`: allowed to play.
  useEffect(() => {
    const targets = [stageRoot.current, mobileRoot.current].filter((el): el is HTMLDivElement => Boolean(el));
    if (!targets.length) return;
    const watch = (apply: (value: boolean) => void) => {
      const hits = new Set<Element>();
      return (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => (entry.isIntersecting ? hits.add(entry.target) : hits.delete(entry.target)));
        apply(hits.size > 0);
      };
    };
    const nearObserver = new IntersectionObserver(watch(setNear), { rootMargin: '80% 0px' });
    const viewObserver = new IntersectionObserver(watch(setInView));
    targets.forEach((el) => {
      nearObserver.observe(el);
      viewObserver.observe(el);
    });
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      nearObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Only the active film plays; its neighbours preload; the rest stay unloaded.
  const film = (item: Stage, i: number) => {
    const distance = Math.abs(i - active);
    return (
      <JourneyFilm
        name={filmFor(item.tag, i)}
        load={near && distance <= 1}
        poster={near && distance <= 2}
        play={inView && pageVisible && i === active}
        stillOnly={stillOnly}
      />
    );
  };

// SECTION 05 — SCROLL RIBBON

useEffect(() => {
  const section = root.current;

  if (!section) return;

  const mm = gsap.matchMedia();

  mm.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const path =
        section.querySelector<SVGPathElement>(
          '[data-journey-ribbon]'
        );

      const header =
        section.querySelector<HTMLElement>(
          '[data-journey-header]'
        );

      if (!path || !header) return;

      const length = path.getTotalLength();

      gsap.fromTo(
        path,
        {
          strokeDasharray: length,
          strokeDashoffset: length,
        },
        {
          strokeDashoffset: 0,
          ease: 'none',

          scrollTrigger: {
            trigger: header,
            start: 'top 95%',
            end: 'bottom 20%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }
  );

  return () => mm.revert();
}, []);

  useEffect(() => {
    if (!root.current || !stageRoot.current || !count) return;
    const mm = gsap.matchMedia();
    const scope = root.current;
    mm.add('(min-width: 1024px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)', () => {
      const layers = Array.from(scope.querySelectorAll<HTMLElement>('[data-build-plane]'));
      const copy = Array.from(scope.querySelectorAll<HTMLElement>('[data-build-copy]'));
      const progress = scope.querySelector<HTMLElement>('[data-build-progress]');
      const proxy = { value: 0 };
      const paint = () => {
        const p = proxy.value;
        const index = Math.max(0, Math.min(count - 1, Math.round(p)));
        if (current.current !== index) { current.current = index; setActive(index); }
        layers.forEach((el, i) => {
          const d = i - p;
          const a = Math.abs(d);
          gsap.set(el, { xPercent: d * 13, yPercent: -d * 6, z: -d * 290, rotationY: d * -12, rotationX: d * 4, opacity: Math.max(0, 1 - a * 1.15), visibility: a < 1.05 ? 'visible' : 'hidden', zIndex: Math.round(100 - a * 10) });
        });
        copy.forEach((el, i) => {
          const d = i - p;
          gsap.set(el, { y: d * 42, opacity: Math.max(0, 1 - Math.abs(d) * 2.1), visibility: Math.abs(d) < .52 ? 'visible' : 'hidden' });
        });
        if (progress) gsap.set(progress, { scaleX: (p + 1) / count });
      };
      paint();
      const anim = gsap.to(proxy, {
        value: count - 1, ease: 'none', onUpdate: paint,
        scrollTrigger: {
          trigger: stageRoot.current, start: 'top top+=88',
          end: () => `+=${Math.max(1, count - 1) * window.innerHeight * .82}`,
          pin: true, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true,
        },
      });
      trigger.current = anim.scrollTrigger ?? null;
      return () => {
        trigger.current = null;
        anim.scrollTrigger?.kill(); anim.kill();
        gsap.set([...layers, ...copy], { clearProps: 'all' });
        if (progress) gsap.set(progress, { clearProps: 'all' });
        current.current = 0; setActive(0);
      };
    });
    return () => mm.revert();
  }, [count]);

  function goTo(index: number) {
    if (trigger.current) {
      const { start, end } = trigger.current;
      window.scrollTo({ top: start + (end - start) * index / Math.max(1, count - 1), behavior: 'auto' });
    } else {
      const track = mobileTrack.current;
      const slide = track?.children[index] as HTMLElement | undefined;
      if (track && slide) track.scrollTo({ left: track.scrollLeft + slide.getBoundingClientRect().left - track.getBoundingClientRect().left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  const nav = (isMobile: boolean) => (
    <div className={styles.navigation}>
      <div className={styles.progress} aria-hidden="true"><i {...(!isMobile ? { 'data-build-progress': '' } : {})} style={isMobile ? { transform: `scaleX(${(active + 1) / Math.max(1, count)})` } : { transform: 'scaleX(.2)' }} /></div>
      <div className={styles.steps} aria-label="Build stages">
        {stages.map((item,i)=><button type="button" key={item.tag} aria-current={active===i?'step':undefined} onClick={()=>goTo(i)} className={active===i?styles.selected:undefined}><small>{String(i+1).padStart(2,'0')}</small>{item.tag}</button>)}
      </div>
    </div>
  );

  return (
    <section ref={root} id="wd-process" className={styles.section} aria-labelledby="wd-journey-title">
      <header className={styles.header} data-journey-header>

  <svg
    className={styles.journeyRibbon}
    viewBox="0 0 1440 640"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      data-journey-ribbon
      d="
        M 1480 -20
        C 1210 20, 1060 20, 1130 170
        C 1195 310, 820 260, 680 330
        C 495 420, 300 275, 150 370
        C -20 475, 80 560, 275 530
        C 440 500, 580 560, 650 680
      "
      fill="none"
      stroke="#B12025"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
        <p className={styles.eyebrow}>04 / How we build</p>
        <h2 id="wd-journey-title" className={styles.heading}>From the first brief<br/><span>to launch.</span></h2>
        <p className={styles.intro}>Five clear stages. Scroll to move through each part of the project.</p>
      </header>
      <div ref={stageRoot} className={styles.desktop}>
        <div className={styles.stage}>
          <div className={styles.scene} aria-hidden="true">
            {stages.map((item,i)=><div key={item.tag} data-build-plane className={styles.plane} style={{opacity:i===0?1:0,visibility:i===0?'visible':'hidden'}}>{layout==='desktop' && film(item,i)}</div>)}
          </div>
          <div className={styles.copyStack}>
            {stages.map((item,i)=><article key={item.tag} data-build-copy className={styles.copy} aria-hidden={active!==i} style={{opacity:i===0?1:0,visibility:i===0?'visible':'hidden'}}><p className={styles.kicker}>{item.tag}</p><h3>{item.title}</h3><p>{item.desc}</p></article>)}
          </div>
          {nav(false)}
        </div>
      </div>
      <div ref={mobileRoot} className={styles.mobile}>
        <div ref={mobileTrack} className={styles.track} onScroll={e=>{const el=e.currentTarget; const i=Math.max(0,Math.min(count-1,Math.round(el.scrollLeft/Math.max(1,el.clientWidth)))); if(current.current!==i){current.current=i;setActive(i);}}}>
          {stages.map((item,i)=><article key={item.tag} className={styles.slide}><div className={styles.mobileArt}>{layout==='compact' && film(item,i)}</div><div className={styles.mobileCopy}><p className={styles.kicker}>{item.tag}</p><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}
        </div>
        {nav(true)}
      </div>
    </section>
  );
}
