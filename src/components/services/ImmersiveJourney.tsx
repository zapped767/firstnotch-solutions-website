'use client';

import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './immersive-journey.module.css';

gsap.registerPlugin(ScrollTrigger);

type Stage = { readonly tag: string; readonly title: string; readonly desc: string };
type Props = { stages: readonly Stage[] };

// Original vector artwork. Every drawing represents a real build stage.
function BuildArtwork({ index }: { index: number }) {
  const id = useId().replace(/:/g, '');
  const grid = `${id}-grid`, red = `${id}-red`, glow = `${id}-glow`, mask = `${id}-mask`;
  const stroke = '#bcbfc3';
  return (
    <svg viewBox="0 0 740 500" fill="none" aria-hidden="true" className={styles.art}>
      <defs>
        <pattern id={grid} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#fff" strokeOpacity=".075" strokeWidth="1" />
        </pattern>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e24d50"/><stop offset="1" stopColor="#771418"/>
        </linearGradient>
        <radialGradient id={glow}>
          <stop stopColor="#b12025" stopOpacity=".42"/><stop offset="1" stopColor="#b12025" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id={mask} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#27292e"/><stop offset="1" stopColor="#111215"/></linearGradient>
      </defs>
      <ellipse cx="390" cy="265" rx="350" ry="230" fill={`url(#${glow})`} opacity=".65"/>
      <rect x="32" y="24" width="676" height="452" rx="15" fill={`url(#${grid})`} />
      <path d="M48 68V40H76M664 40H692V68M48 432V460H76M664 460H692V432" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5"/>
      {index === 0 && <g>
        <path d="M370 128V172M170 220V172H570V220M370 172V220M170 286V329M370 286V329M570 286V329" stroke={stroke} strokeWidth="1.6" strokeDasharray="5 5"/>
        <rect x="276" y="54" width="188" height="75" rx="8" fill={`url(#${red})`} stroke="#f48a8d" strokeOpacity=".7"/>
        <path d="M300 78H440M300 89H390M300 104H416" stroke="#fff" strokeWidth="3" strokeOpacity=".75" strokeLinecap="round"/>
        {[88,288,488].map((x,i)=><g key={x}>
          <rect x={x} y="220" width="164" height="68" rx="7" fill="#24262b" stroke="#a9abb2" strokeOpacity=".65"/>
          <rect x={x+14} y="234" width="37" height="39" rx="3" fill={i===1?'#b12025':'#393b40'}/>
          <path d={`M${x+63} 239h83m-83 11h65m-65 11h76`} stroke="#b9bbc0" strokeOpacity=".7" strokeWidth="2"/>
          <rect x={x+18} y="329" width="128" height="64" rx="6" fill="#17191c" stroke="#777a81"/>
          <path d={`M${x+33} 346h98m-98 13h73m-73 13h88`} stroke="#9fa1a7" strokeOpacity=".6" strokeWidth="2"/>
          <circle cx={x+82} cy="172" r="4" fill="#e04a4f"/>
        </g>)}
        <circle cx="370" cy="172" r="6" fill="#e04a4f"/><path d="M108 421H632" stroke="#a9abb2" strokeOpacity=".3" strokeDasharray="4 8"/>
      </g>}
      {index === 1 && <g>
        <g transform="translate(68 107) rotate(-8 140 140)">
          <rect width="250" height="306" rx="10" fill="#e4e2df"/>
          <rect x="17" y="19" width="216" height="120" rx="4" fill="#17191c"/>
          <path d="M30 120L91 36L151 103L218 26V130H30Z" fill="#b12025"/>
          <path d="M17 164H166M17 180H204M17 196H145" stroke="#17191c" strokeWidth="6" strokeLinecap="round"/>
          {[0,1,2].map(i=><rect key={i} x={17+i*75} y="224" width="67" height="63" rx="3" fill={['#b12025','#17191c','#fff'][i]}/>)}
        </g>
        <g transform="translate(262 58)">
          <rect width="407" height="368" rx="12" fill="#f9f8f6" stroke="#fff"/>
          <rect x="17" y="16" width="373" height="28" rx="4" fill="#dedbd8"/>
          <circle cx="31" cy="30" r="4" fill="#b12025"/><path d="M48 30H124M280 30H374" stroke="#17191c" strokeWidth="3" strokeLinecap="round" opacity=".6"/>
          <rect x="17" y="57" width="373" height="196" rx="5" fill="#17191c"/>
          <path d="M220 57L390 57V253H160L294 105Z" fill={`url(#${red})`}/><path d="M250 83L365 83L218 229H103Z" fill="#fff" opacity=".13"/>
          <text x="37" y="122" fill="#fff" fontSize="25" fontWeight="600" letterSpacing="-1.5">Designed around</text><text x="37" y="153" fill="#fff" fontSize="25" fontWeight="600" letterSpacing="-1.5">your brand.</text>
          <rect x="37" y="183" width="86" height="20" rx="10" fill="#fff"/>
          {[0,1,2].map(i=><g key={i}><rect x={17+i*126} y="268" width="120" height="56" rx="4" fill={i===1?'#b12025':'#e8e5e1'}/><path d={`M${17+i*126} 338h92`} stroke="#17191c" strokeWidth="4" opacity=".5"/></g>)}
        </g>
      </g>}
      {index === 2 && <g>
        {[0,1,2].map(i=><g key={i} transform={`translate(${105+i*54} ${95-i*15})`}>
          <rect width="430" height="300" rx="10" fill={`url(#${mask})`} stroke={i===2?'#e04a4f':'#777a81'} strokeWidth="1.5"/>
          <path d="M0 35H430" stroke="#fff" strokeOpacity=".18"/>
          {[16,28,40].map(x=><circle key={x} cx={x} cy="18" r="3" fill={x===16?'#e04a4f':'#777a81'}/>)}
          {i===2 && <g>
            <path d="M125 35V300" stroke="#fff" strokeOpacity=".15"/>
            {[0,1,2,3,4,5,6].map(j=><g key={j}><path d={`M20 ${58+j*27}h${j%2?66:85}`} stroke="#a8aab0" strokeWidth="3" opacity=".55"/><rect x="12" y={55+j*27} width="4" height="4" fill="#e04a4f"/></g>)}
            {[0,1,2,3,4,5,6,7,8,9].map(j=><g key={j}><path d={`M${152+(j%3)*14} ${57+j*21}h${42+j%4*13}`} stroke={j%2?'#e04a4f':'#e6e6e6'} strokeWidth="4" strokeLinecap="round"/><path d={`M${220+(j%3)*14} ${57+j*21}h${65+j%3*20}`} stroke="#8c9098" strokeWidth="3" strokeLinecap="round"/></g>)}
          </g>}
        </g>)}
        <path d="M95 435H646" stroke="#fff" strokeOpacity=".3" strokeDasharray="5 9"/>
      </g>}
      {index === 3 && <g>
        <rect x="83" y="73" width="476" height="341" rx="12" fill="#24262b" stroke="#888b91"/>
        <rect x="99" y="90" width="444" height="307" rx="6" fill="#f4f3f0"/>
        <path d="M99 123H543" stroke="#a8a8a8"/><rect x="115" y="139" width="412" height="121" rx="4" fill="#b12025"/>
        <path d="M134 166H336M134 189H280M134 212H315" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
        {[0,1,2].map(i=><rect key={i} x={115+i*139} y="277" width="134" height="96" rx="5" fill="#dbd9d6"/>)}
        <rect x="497" y="143" width="146" height="283" rx="18" fill="#17191c" stroke="#e2e2e3" strokeWidth="2"/>
        <rect x="508" y="156" width="124" height="257" rx="12" fill="#f4f3f0"/>
        <rect x="518" y="184" width="104" height="96" rx="4" fill="#b12025"/><path d="M528 209H609M528 223H592" stroke="#fff" strokeWidth="4"/>
        <rect x="518" y="296" width="104" height="44" rx="3" fill="#d6d5d3"/><rect x="518" y="348" width="104" height="44" rx="3" fill="#d6d5d3"/>
        <g className={styles.scan}><rect x="61" y="234" width="604" height="34" fill="#e04a4f" opacity=".18"/><path d="M61 251H665" stroke="#ff696d" strokeWidth="2"/></g>
        {[ [125,150], [470,370], [604,205] ].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="15" fill="#17191c" stroke="#e04a4f" strokeWidth="2"/><path d={`M${x-6} ${y}l4 4 9-9`} stroke="#fff" strokeWidth="2" strokeLinecap="round"/></g>)}
      </g>}
      {index === 4 && <g>
        <ellipse cx="370" cy="430" rx="265" ry="25" fill="#000" opacity=".55"/>
        <rect x="75" y="48" width="590" height="384" rx="14" fill="#17191c" stroke="#f27679" strokeWidth="1.5"/>
        <rect x="88" y="61" width="564" height="358" rx="8" fill="#f9f8f5"/>
        <path d="M88 96H652" stroke="#d4d2d0"/><circle cx="105" cy="79" r="4" fill="#b12025"/><path d="M121 79H203M531 79H632" stroke="#17191c" strokeWidth="3" opacity=".65"/>
        <rect x="100" y="108" width="540" height="226" rx="4" fill="#17191c"/>
        <path d="M356 108H640V334H236L455 151Z" fill={`url(#${red})`}/>
        <path d="M465 108L640 108L423 334H246Z" fill="#fff" opacity=".13"/>
        <path d="M540 108L640 108V207L510 334H343Z" fill="#fff" opacity=".11"/>
        <text x="125" y="186" fill="#fff" fontWeight="600" fontSize="35" letterSpacing="-2">Your website.</text><text x="125" y="223" fill="#fff" fontWeight="600" fontSize="35" letterSpacing="-2">Ready to go live.</text>
        <rect x="125" y="260" width="108" height="25" rx="12.5" fill="#fff"/>
        {[0,1,2].map(i=><rect key={i} x={100+i*182} y="346" width="176" height="58" rx="3" fill={i===1?'#b12025':'#e1dfdc'}/>)}
        <circle cx="626" cy="57" r="26" fill="#b12025" stroke="#fff" strokeWidth="2"/><path d="M614 57l8 8 16-17" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      </g>}
    </svg>
  );
}

export default function ImmersiveJourney({ stages }: Props) {
  const root = useRef<HTMLElement>(null);
  const stageRoot = useRef<HTMLDivElement>(null);
  const mobileTrack = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const count = stages.length;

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
            <div className={styles.portal}/>
            {stages.map((item,i)=><div key={item.tag} data-build-plane className={styles.plane} style={{opacity:i===0?1:0,visibility:i===0?'visible':'hidden'}}><BuildArtwork index={i}/></div>)}
          </div>
          <div className={styles.copyStack}>
            {stages.map((item,i)=><article key={item.tag} data-build-copy className={styles.copy} aria-hidden={active!==i} style={{opacity:i===0?1:0,visibility:i===0?'visible':'hidden'}}><p className={styles.kicker}>{item.tag}</p><h3>{item.title}</h3><p>{item.desc}</p></article>)}
          </div>
          {nav(false)}
        </div>
      </div>
      <div className={styles.mobile}>
        <div ref={mobileTrack} className={styles.track} onScroll={e=>{const el=e.currentTarget; const i=Math.max(0,Math.min(count-1,Math.round(el.scrollLeft/Math.max(1,el.clientWidth)))); if(current.current!==i){current.current=i;setActive(i);}}}>
          {stages.map((item,i)=><article key={item.tag} className={styles.slide}><div className={styles.mobileArt}><BuildArtwork index={i}/></div><div className={styles.mobileCopy}><p className={styles.kicker}>{item.tag}</p><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}
        </div>
        {nav(true)}
      </div>
    </section>
  );
}
