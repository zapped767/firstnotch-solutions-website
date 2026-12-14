'use client';

import { useId } from 'react';
import styles from './service-hover-visual.module.css';

type Props = { index: number };

/** Decorative, independently drawn motion studies. No media/network requests. */
export default function ServiceHoverVisual({ index }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const paper = `url(#${id}-paper)`;
  const red = `url(#${id}-red)`;
  const metal = `url(#${id}-metal)`;
  const shadow = `url(#${id}-shadow)`;
  const ink = '#17191C';
  const line = '#D6D9DC';
  const accent = '#B12025';
  const pale = '#F9E9EA';
  const bars = (x: number, y: number, w: number, count = 3) =>
    Array.from({ length: count }, (_, n) => (
      <rect key={n} x={x} y={y + n * 5.5} width={w * (n === count - 1 ? .63 : 1)} height="2.2" rx="1.1" fill={line}/>
    ));
  const chrome = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill={paper} stroke="#D8DADD" strokeWidth=".8"/>
      <path d={`M${x} ${y + 10}h${w}`} stroke="#E1E2E4" strokeWidth=".8"/>
      {[0, 1, 2].map(n => <circle key={n} cx={x + 5 + n * 4} cy={y + 5} r="1.3" fill={n === 0 ? accent : '#C4C7CA'}/>)}
    </g>
  );

  return (
    <span className={styles.visual} data-fnr-service-visual aria-hidden="true">
      <svg viewBox="0 0 240 112" className={styles.art} focusable="false">
        <defs>
          <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF"/><stop offset="1" stopColor="#E8EAED"/></linearGradient>
          <linearGradient id={`${id}-red`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F06669"/><stop offset=".48" stopColor="#B12025"/><stop offset="1" stopColor="#79151A"/></linearGradient>
          <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#45494F"/><stop offset="1" stopColor="#17191C"/></linearGradient>
          <filter id={`${id}-shadow`} x="-35%" y="-40%" width="175%" height="195%"><feDropShadow dx="1" dy="5" stdDeviation="4" floodColor="#17191C" floodOpacity=".14"/></filter>
        </defs>
        <ellipse cx="121" cy="100" rx="84" ry="5.5" fill="#17191C" opacity=".055"/>
        {index === 0 && (
          <g className={styles.enter}>
            <g transform="translate(20 17) rotate(-8 73 38)" filter={shadow}>
              {chrome(0, 0, 145, 76)}
              <rect x="8" y="17" width="129" height="22" rx="3" fill={pale}/>
              {bars(16, 24, 46, 2)}
              {[0, 1, 2].map(n => <g key={n}><rect x={8+n*44} y="46" width="40" height="23" rx="2.5" fill="#FFFFFF" stroke={line}/><rect x={12+n*44} y="50" width="11" height="15" rx="1.5" fill={n===1?red:'#D9DBDE'}/><path d={`M${27+n*44} 53h16m-16 5h12m-12 5h14`} stroke={line} strokeWidth="1.6"/></g>)}
            </g>
            <g className={styles.float}>
              <g transform="translate(144 12)" filter={shadow}>
                <path className={styles.draw} d="M38 19V32H13V49M38 32H63V49M38 32V49" fill="none" stroke={accent} strokeWidth="1.5" pathLength="1"/>
                <rect x="20" y="5" width="36" height="17" rx="3" fill={red}/>
                <path d="M27 11h22m-22 5h15" stroke="white" strokeWidth="1.8"/>
                {[1,26,51].map(x => <g key={x}><rect x={x} y="49" width="24" height="19" rx="3" fill={paper} stroke={line}/><path d={`M${x+5} 56h14m-14 5h10`} stroke={accent} strokeWidth="1.3"/></g>)}
              </g>
            </g>
          </g>
        )}
        {index === 1 && (
          <g className={styles.enter}>
            <g transform="translate(35 12) rotate(-8 58 43)" filter={shadow}>
              {chrome(0,0,116,86)}
              <rect x="7" y="17" width="102" height="47" rx="3" fill={ink}/>
              <path d="M70 17H109V64H37Z" fill={red}/>
              <path d="M13 33h36m-36 7h29m-29 8h19" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round"/>
              <rect x="13" y="52" width="22" height="6" rx="3" fill="#FFFFFF"/>
              {bars(9,72,92,2)}
            </g>
            <g className={styles.fan}>
              {['#B12025','#17191C','#F2F0EC'].map((c,n)=><g key={c} transform={`translate(${154+n*13} ${22+n*5}) rotate(${n*13-13} 17 39)`} filter={shadow}><rect width="35" height="73" rx="4" fill="#FFFFFF" stroke={line}/><rect x="3" y="3" width="29" height="49" rx="2" fill={c}/><path d="M7 59h21m-21 5h13" stroke="#B8BABE" strokeWidth="1.6"/><circle cx="17.5" cy="69" r="1.2" fill="#D0D1D3"/></g>)}
            </g>
          </g>
        )}
        {index === 2 && (
          <g className={styles.enter}>
            <g transform="translate(27 18) rotate(-5 70 37)" filter={shadow}>
              <rect width="146" height="77" rx="6" fill={metal}/>
              <path d="M0 12H146M37 12V77" stroke="#64686E" strokeOpacity=".6"/>
              {[0,1,2].map(n=><circle key={n} cx={7+n*5} cy="6" r="1.5" fill={n===0?'#F06669':'#74777D'}/>)}
              {Array.from({length:7},(_,n)=><g key={n}><rect x="7" y={20+n*7} width={n%2?19:24} height="2.2" rx="1" fill="#7C8086"/><rect x={46+n%3*6} y={20+n*7} width={17+n%2*11} height="2.6" rx="1" fill="#F07C80"/><rect x={79+n%3*6} y={20+n*7} width={n%2?31:46} height="2.6" rx="1" fill="#CBD0D4"/></g>)}
              <path className={styles.scan} d="M42 16H140" stroke="#F06669" strokeWidth="1.4" opacity=".85"/>
            </g>
            <g className={styles.float}>
              <g transform="translate(151 19) rotate(8 29 36)" filter={shadow}>
                {chrome(0,0,61,72)}
                <rect x="5" y="15" width="51" height="26" rx="2" fill={red}/>
                {bars(8,47,42,2)}
                <rect x="8" y="61" width="18" height="5" rx="2.5" fill={accent}/>
              </g>
            </g>
          </g>
        )}
        {index === 3 && (
          <g className={styles.enter}>
            <g transform="translate(25 15) rotate(-5 76 38)" filter={shadow}>
              <rect width="143" height="77" rx="6" fill={metal}/>
              <rect x="4" y="4" width="135" height="69" rx="3" fill="#FFFFFF"/>
              <rect x="9" y="11" width="125" height="31" rx="2" fill={pale}/>
              <path d="M85 11H134V42H67Z" fill={red}/>
              {bars(14,19,49,2)}
              {[0,1,2].map(n=><rect key={n} x={9+n*42} y="47" width="39" height="19" rx="2" fill={n===1?pale:'#E6E7E9'}/>)}
              <path d="M-9 78H152L143 82H0Z" fill="#AEB2B8"/>
            </g>
            <g className={styles.float}>
              <g transform="translate(174 10) rotate(6 24 45)" filter={shadow}>
                <rect width="46" height="90" rx="8" fill={metal}/>
                <rect x="3" y="3" width="40" height="84" rx="6" fill="#FFFFFF"/>
                <rect x="16" y="6" width="14" height="3" rx="1.5" fill={ink}/>
                <rect x="7" y="15" width="32" height="29" rx="3" fill={red}/>
                {bars(8,49,29,3)}
                <rect x="8" y="69" width="23" height="6" rx="3" fill={accent}/>
              </g>
            </g>
          </g>
        )}
        {index === 4 && (
          <g className={styles.enter}>
            <g transform="translate(30 21)" filter={shadow}>
              {chrome(0,0,139,72)}
              <path d="M13 60H126M13 49H126M13 38H126M13 27H126" stroke="#E2E4E7" strokeWidth=".7"/>
              {[18,27,21,38,34,45,51].map((h,n)=><rect key={n} x={16+n*15} y={64-h} width="10" height={h} rx="2" fill={n===6?red:'#D8DADD'}/>)}
              <path className={styles.draw} d="M18 51L39 43 54 47 75 28 91 32 115 17" stroke={accent} strokeWidth="2" pathLength="1" fill="none" strokeLinecap="round"/>
            </g>
            <g className={styles.float}>
              <g transform="translate(171 50)" filter={shadow}>
                <circle r="38" fill={paper} stroke={line}/>
                <path d="M-25 15A29 29 0 1 1 25 15" stroke="#D9DBDE" strokeWidth="5" fill="none" strokeLinecap="round"/>
                <path className={styles.draw} d="M-25 15A29 29 0 0 1 20 -20" stroke={accent} strokeWidth="5" fill="none" strokeLinecap="round" pathLength="1"/>
                <g className={styles.needle}><path d="M0 0L20 -19" stroke={ink} strokeWidth="2.5" strokeLinecap="round"/><circle r="4" fill={accent}/></g>
              </g>
            </g>
          </g>
        )}
        {index === 5 && (
          <g className={styles.enter}>
            <g transform="translate(34 11) rotate(-5 79 42)" filter={shadow}>
              {chrome(0,0,158,83)}
              <rect x="10" y="17" width="138" height="15" rx="7.5" fill="#FFFFFF" stroke={line}/>
              <circle cx="20" cy="24.5" r="3" stroke={accent} strokeWidth="1.2" fill="none"/><path d="M22.5 27l3 3" stroke={accent} strokeWidth="1.2"/>
              <path d="M32 24.5h65" stroke="#C7C9CC" strokeWidth="2" strokeLinecap="round"/>
              {[0,1,2].map(n=><g key={n}><rect x="12" y={39+n*13} width={n===0?67:51} height="2.8" rx="1.4" fill={n===0?accent:'#777C81'}/><rect x="12" y={44+n*13} width={90+n*8} height="1.8" rx=".9" fill={line}/></g>)}
            </g>
            <g className={styles.search}>
              <g transform="translate(169 56) rotate(-18)" filter={shadow}>
                <circle r="25" fill="#FFFFFF" fillOpacity=".5" stroke={red} strokeWidth="5"/>
                <circle r="19" fill="#FFFFFF" fillOpacity=".3" stroke="#FFFFFF" strokeWidth="1.2"/>
                <path d="M18 18L36 36" stroke={ink} strokeWidth="7" strokeLinecap="round"/><path d="M18 18L36 36" stroke="#61656B" strokeWidth="2" strokeLinecap="round"/>
                <path d="M-10 -1l7 7 15-16" stroke={accent} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
            </g>
          </g>
        )}
        {index === 6 && (
          <g className={styles.enter}>
            <g transform="translate(22 16) rotate(-4 85 39)" filter={shadow}>
              {chrome(0,0,169,79)}
              <rect x="7" y="16" width="102" height="56" rx="3" fill={pale}/>
              <rect x="15" y="24" width="71" height="14" rx="1.5" fill="#FFFFFF" stroke={accent} strokeDasharray="3 2"/>
              <path d="M20 29h54m-54 5h37" stroke={ink} strokeWidth="2" strokeLinecap="round"/>
              <rect x="15" y="46" width="38" height="7" rx="3.5" fill={red}/>
              <rect x="115" y="16" width="47" height="56" rx="3" fill={metal}/>
              <path d="M121 24h34" stroke="#F4F4F5" strokeWidth="2"/>
              <rect x="120" y="31" width="36" height="13" rx="2" stroke="#72767C" fill="#282B30"/>
              <rect x="120" y="49" width="36" height="10" rx="2" stroke="#72767C" fill="#282B30"/>
              <path className={styles.caret} d="M79 25v11" stroke={accent} strokeWidth="1.8"/>
            </g>
            <g className={styles.float}><path d="M161 54L190 65 178 70 172 82Z" fill={red} stroke="white" strokeWidth="2" filter={shadow}/></g>
          </g>
        )}
        {index === 7 && (
          <g className={styles.enter}>
            <g transform="translate(32 18) rotate(-5 79 37)" filter={shadow}>
              {chrome(0,0,158,76)}
              <rect x="7" y="16" width="144" height="35" rx="3" fill={ink}/>
              <path d="M101 16H151V51H71Z" fill={red}/>
              <path d="M15 27h56m-56 7h42" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
              <rect x="15" y="41" width="26" height="5" rx="2.5" fill="#FFFFFF"/>
              {[0,1,2].map(n=><rect key={n} x={7+n*49} y="57" width="46" height="12" rx="2" fill={n===1?pale:'#DFE1E4'}/>)}
            </g>
            <g className={styles.launch}>
              <g transform="translate(169 32)" filter={shadow}>
                <circle r="29" fill={red}/>
                <circle r="23" stroke="#FFFFFF" strokeOpacity=".35" fill="none"/>
                <path d="M-13 0l9 9 17-19" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M29 -15l14-9M34 0h15M29 15l14 9" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity=".6"/>
              </g>
            </g>
          </g>
        )}
      </svg>
    </span>
  );
}
