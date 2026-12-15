'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './immersive-space-local.module.css';

gsap.registerPlugin(ScrollTrigger);
const SCENE_PATH = '/api/firstnotch-space';
// Duration of the complete scroll-controlled camera journey.
const AUTO_PLAY_SECONDS = 18;
const REVERSE_PLAY_SECONDS = 18;
const MANUAL_IDLE_MS = 250;
const quote = '“Guests can now book rooms straight from our website, and it works well on a phone. More of our bookings come in directly instead of through travel sites.”';

export default function ImmersiveSpaceLocal() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const entryEnd = useRef(0.045);
  const [enabled, setEnabled] = useState(false);
const [ready, setReady] = useState(false);
const [loadScene, setLoadScene] = useState(false);

useEffect(() => {
  if (!enabled || !root.current) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        setLoadScene(true);
        observer.disconnect();
      }
    },
    {
      rootMargin: '4000px 0px',
    }
  );

  observer.observe(root.current);

  return () => observer.disconnect();
}, [enabled]);
  useEffect(() => {
    const isLocal =
  process.env.NODE_ENV === 'development' &&
  ['localhost', '127.0.0.1'].includes(
    window.location.hostname
  );

const isPreview =
  process.env.NEXT_PUBLIC_SPACE_PREVIEW === '1' &&
  window.location.hostname.endsWith('.vercel.app');

const isProduction =
  process.env.NEXT_PUBLIC_SPACE_PRODUCTION === '1' &&
  [
    'www.firstnotch-solutions.com',
    'firstnotch-solutions.com',
  ].includes(window.location.hostname);

if (
  (!isLocal && !isPreview && !isProduction) ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
) return;
    setEnabled(true);
  }, []);
  useEffect(() => {
    if (!enabled || !root.current) return;
    const section = root.current;
    const ORIGIN = window.location.origin;
    let sceneReady = false;
    let direction: -1 | 0 | 1 = 0;
    let manualUntil = 0;
    let raf = 0;
    let lastTime = 0;
    let lastY = window.scrollY;
    let autoY = Number.NaN;
    let trigger: ScrollTrigger | null = null;
    let disposed = false;

    const send = () => frame.current?.contentWindow?.postMessage(
      { type: 'fn-space-progress', progress: progress.current }, ORIGIN
    );
    const paint = () => {
      if (text.current) {
        const fade = Math.max(0, Math.min(1, (sceneReady ? progress.current : 0) / Math.max(.001, entryEnd.current)));
        text.current.style.opacity = String(1 - fade);
        text.current.style.transform = `translate3d(0,${-36 * fade}px,0)`;
      }
    };
    const inside = () => !!trigger && window.scrollY >= Math.floor(trigger.start) - 1 && window.scrollY <= Math.ceil(trigger.end) + 1;
    const canMove = () => !!trigger && inside() && (direction > 0 ? window.scrollY < Math.ceil(trigger.end) : direction < 0 && window.scrollY > Math.floor(trigger.start));
    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      lastTime = 0;
    };
    const schedule = () => {
      if (!disposed && !raf && sceneReady && canMove() && !document.hidden) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    // Scroll the parent page, not the iframe: the original bridge receives
    // exactly the same progress values during manual and automatic playback.
    function tick(now: number) {
      raf = 0;
      if (disposed || !trigger || !sceneReady || !canMove() || document.hidden) {
        lastTime = 0;
        return;
      }
      if (now < manualUntil) {
        lastTime = 0;
        schedule();
        return;
      }
      const dt = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0;
      lastTime = now;
      if (dt > 0) {
        const seconds = direction > 0 ? AUTO_PLAY_SECONDS : REVERSE_PLAY_SECONDS;
        const speed = (trigger.end - trigger.start) / seconds;
        const step = direction * Math.max(1, speed * dt);
        const next = Math.max(Math.floor(trigger.start), Math.min(Math.ceil(trigger.end), window.scrollY + step));
        autoY = next;
        window.scrollTo({ top: next, behavior: 'instant' as ScrollBehavior });
        autoY = window.scrollY;
        ScrollTrigger.update();
        if (!canMove()) {
          direction = 0;
          stop();
          return;
        }
      }
      schedule();
    }
    const sync = (self: ScrollTrigger, detectManual: boolean) => {
      const y = window.scrollY;
      const delta = y - lastY;
      const isAuto = Number.isFinite(autoY) && Math.abs(y - autoY) <= 1.5;
      if (detectManual && Math.abs(delta) > .5 && !isAuto) {
        autoY = Number.NaN;
        direction = delta > 0 ? 1 : -1;
        manualUntil = performance.now() + MANUAL_IDLE_MS;
        lastTime = 0;
        if (!canMove()) stop();
      }
      lastY = y;
      progress.current = self.progress;
      paint();
      send();
      schedule();
    };
    const receive = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow || e.data?.type !== 'fn-space-ready') return;
      if (typeof e.data.entryEnd === 'number' && Number.isFinite(e.data.entryEnd)) entryEnd.current = e.data.entryEnd;
      if (!sceneReady) { sceneReady = true; setReady(true); }
      paint();
      schedule();
    };
    const manual = (nextDirection: number) => {
      if (!inside()) return;
      stop();
      autoY = Number.NaN;
      direction = nextDirection > 0 ? 1 : nextDirection < 0 ? -1 : 0;
      manualUntil = performance.now() + MANUAL_IDLE_MS;
      schedule();
    };
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && e.deltaY !== 0) manual(Math.sign(e.deltaY));
    };
    const onPointer = () => manual(0);
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target?.tagName ?? '')) return;
      if (e.key === 'Escape') manual(0);
      else if (['ArrowUp', 'PageUp', 'Home'].includes(e.key) || (e.key === ' ' && e.shiftKey)) manual(-1);
      else if (['ArrowDown', 'PageDown', 'End'].includes(e.key) || e.key === ' ') manual(1);
    };
    const onVisibility = () => { if (document.hidden) stop(); else schedule(); };
    window.addEventListener('message', receive);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
     end: () =>
  window.matchMedia('(max-width: 812px)').matches
    ? `bottom bottom+=${Math.round(window.innerHeight * 0.65)}px`
    : 'bottom bottom',
      invalidateOnRefresh: true,
      onEnter: () => { direction = 1; schedule(); },
      onEnterBack: () => { direction = -1; schedule(); },
      onLeave: () => { direction = 0; stop(); },
      onLeaveBack: () => { direction = 0; stop(); },
      onUpdate: self => sync(self, true),
      onRefresh: self => sync(self, false),
    });
    // Also work if the browser restores a position inside this section.
    direction = trigger.isActive && trigger.progress < 1 ? 1 : 0;
    sync(trigger, false);
    const handshake = window.setInterval(send, 350);
    return () => {
      disposed = true;
      stop();
      window.removeEventListener('message', receive);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(handshake);
      trigger?.kill();
    };
  }, [enabled]);
  const testimonial = <><p className={styles.eyebrow}>Boutique hotel / Client experience</p><blockquote className={styles.quote}>{quote}</blockquote><p className={styles.credit}>Boutique hotel</p></>;
  if (!enabled) return <section id="wd-quote" className={styles.static}>{testimonial}</section>;
  return <section id="wd-quote" ref={root} className={styles.section}>
    <div className={styles.stage}>
      {loadScene && (
  <iframe
    ref={frame}
    src={`${SCENE_PATH}?SKIP_ANIMATION=1&fnSpace=2`}
    title="FirstNotch immersive space experience"
    className={`${styles.frame} ${
      ready ? styles.visible : ''
    }`}
    tabIndex={-1}
    aria-hidden="true"
  />
)}
      <div ref={text} className={styles.copy}>{testimonial}</div>
    </div>
  </section>;
}
