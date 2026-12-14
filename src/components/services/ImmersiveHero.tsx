"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import type { HeroScene } from "./hero/HeroScene.js";
import "./approved-hero.css";

const stages = [
  { title: "WEB DEVELOPMENT", lines: ["Websites built around your brand,", "fast and clear on every screen"] },
  { title: "BUILT TO PERFORM", lines: ["Custom design, modern frameworks", "and pages tested before launch"] },
  { title: "READY TO LAUNCH", lines: ["A date agreed with you, training for your team", "and 30 days of fixes after launch"] },
] as const;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x-a)/(b-a)); return t*t*(3-2*t); };
const lerp = (a: number,b: number,t: number) => a+(b-a)*t;
const cubic = (t: number) => t < .5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
const expo = (t: number) => t >= 1 ? 1 : 1-Math.pow(2,-10*t);

function Chars({text}: {text:string}) {
  let i=0;
  return <>{text.split(" ").map((word,wi)=><Fragment key={wi}>{wi>0 && " "}<span className="w" aria-hidden="true">{Array.from(word).map((ch,j)=><span className="c" key={j} style={{"--i":i++} as CSSProperties}>{ch}</span>)}</span></Fragment>)}</>;
}
function Lines({lines}: {lines:readonly string[]}) {
  return <>{lines.map((line)=><span className="mask" key={line}><span className="line">{line}</span></span>)}</>;
}
function disposeScene(scene: HeroScene) {
  scene.ready=false;
  const resources=new Set<any>();
  scene.scene?.traverse((obj:any)=>{ if(obj.geometry) resources.add(obj.geometry); for(const mat of (Array.isArray(obj.material)?obj.material:[obj.material])) if(mat) resources.add(mat); });
  if(scene.scene?.environment) resources.add(scene.scene.environment);
  resources.forEach(r=>r.dispose?.());
  scene.paint?.a?.dispose(); scene.paint?.b?.dispose();
  scene.paint?.quad?.material?.dispose(); scene.paint?.quad?.dispose();
  scene.post?.composer?.passes?.forEach((p:any)=>p.dispose?.());
  scene.post?.composer?.dispose();
  scene.renderer?.dispose();
  scene.renderer?.forceContextLoss();
}

export default function ImmersiveHero({logoSrc="/immersive-web/firstnotch-logo-red.svg"}: {logoSrc?:string}) {
  const section=useRef<HTMLElement>(null);
  const sticky=useRef<HTMLDivElement>(null);
  const host=useRef<HTMLDivElement>(null);
  const [fallback,setFallback]=useState(false);
  useEffect(()=>{
    if(fallback) return;
    const hero=section.current, viewport=sticky.current, mount=host.current;
    if(!hero||!viewport||!mount) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(reduced.matches){setFallback(true);return;}
    let cancelled=false, scene:HeroScene|undefined, raf=0, initialized=false, disposed=false;
    const canvas=document.createElement("canvas"); canvas.setAttribute("aria-hidden","true"); mount.appendChild(canvas);
    const intro=hero.querySelector<HTMLElement>("[data-hero-intro]")!;
    const stageEls=Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-stage]"));
    const segs=Array.from(hero.querySelectorAll<HTMLElement>(".rail-seg"));
    const fills=segs.map(el=>el.querySelector<HTMLElement>(".rail-track i")!);
    let W=1,H=1,top=0,distance=1,radius=22, framed={top:200,right:60,bottom:58,left:60};
    let pointerX=0,pointerY=0,pointerIn=false,openT=0,last=0,stage=-1,copy=-2;
    const mobile=()=>window.matchMedia("(max-width: 767px)").matches;
    const measure=()=>{
      W=Math.max(1,viewport.clientWidth); H=Math.max(1,viewport.clientHeight);
      top=hero.getBoundingClientRect().top+window.scrollY;
      distance=Math.max(1,hero.offsetHeight-H);
      const m=mobile(),pad=m?16:Math.max(22,W*.05);
      framed={top:Math.min(H-100,Math.round(intro.offsetTop+intro.offsetHeight+(m?22:30))),right:pad,bottom:m?16:22,left:pad};
      radius=m?18:22;
      if(scene?.ready) scene.resize(W,H);
    };
    const pointer=(e:PointerEvent)=>{const r=viewport.getBoundingClientRect();pointerX=e.clientX-r.left;pointerY=e.clientY-r.top;pointerIn=pointerX>=0&&pointerY>=0&&pointerX<=W&&pointerY<=H;};
    const leave=()=>{pointerIn=false;};
    const onPreference=()=>{if(reduced.matches){cancelAnimationFrame(raf);setFallback(true);}};
    const dispose=()=>{if(scene&&!disposed){disposed=true;disposeScene(scene);}};
    const frame=(now:number)=>{
      if(cancelled||!scene?.ready)return;
      const dt=Math.min(.1,(now-last)/1000);last=now;
      const p=clamp((window.scrollY-top)/distance);
      const visible=hero.getBoundingClientRect().bottom>0&&hero.getBoundingClientRect().top<window.innerHeight;
      if(visible){
        openT=Math.min(1,openT+dt/1.6);
        const ow=expo(Math.min(1,openT/.55)),oh=cubic(smooth(.25,1,openT));
        const bleed=cubic(smooth(.04,.27,p)),k=1-bleed;
        const left=lerp((W-120)/2,framed.left*k,ow),right=lerp((W-120)/2,framed.right*k,ow);
        const cy=H/2-2;
        const t=lerp(cy,framed.top*k,oh),b=lerp(H-cy-4,framed.bottom*k,oh);
        const rad=Math.max(0,Math.min(lerp(4,radius*k,oh),(H-t-b)/2));
        canvas.style.clipPath=`inset(${t.toFixed(1)}px ${right.toFixed(1)}px ${b.toFixed(1)}px ${left.toFixed(1)}px round ${rad.toFixed(1)}px)`;
        scene.visible=true;scene.setPanel({top:t,right,bottom:b,left},bleed);scene.setProgress(p);
        const introOut=smooth(.02,.18,p);intro.style.transform=`translate3d(0,${-introOut*60}px,0)`;intro.style.opacity=String(1-introOut);
        const nextStage=p<.36?0:p<.7?1:2,nextCopy=p<.15?-1:nextStage;
        if(copy!==nextCopy){stageEls.forEach((el,i)=>{el.classList.toggle("is-active",i===nextCopy);el.classList.toggle("is-past",i<nextCopy);el.setAttribute("aria-hidden",String(i!==nextCopy||i===0));});copy=nextCopy;}
        if(stage!==nextStage){segs.forEach((el,i)=>el.classList.toggle("is-current",i===nextStage));stage=nextStage;}
        hero.classList.toggle("is-bleed",bleed>.55);
        const ranges=[[0,.36],[.36,.7],[.7,1]];
        fills.forEach((el,i)=>{const [a,b]=ranges[i];el.style.transform=`scaleX(${clamp((p-a)/(b-a))})`;});
        scene.setPointer(pointerX,pointerY,pointerIn);scene.update(dt);
      }else{scene.visible=false;}
      raf=requestAnimationFrame(frame);
    };
    const ro=new ResizeObserver(measure);ro.observe(viewport);ro.observe(hero);
    window.addEventListener("resize",measure);window.addEventListener("pointermove",pointer,{passive:true});window.addEventListener("pointerdown",pointer,{passive:true});window.addEventListener("blur",leave);window.addEventListener("pointercancel",leave);document.documentElement.addEventListener("pointerleave",leave);reduced.addEventListener("change",onPreference);
    (async()=>{
      try{
        await document.fonts.ready;
        const {HeroScene:Engine}=await import("./hero/HeroScene.js");
        if(cancelled)return;
        // Original scene engine, with no page-wide Lenis or header mutation.
        scene=new Engine(canvas,{mobile:mobile(),reducedMotion:false});
        await scene.init(logoSrc); initialized=true;
        if(cancelled){dispose();return;}
        measure();intro.classList.add("is-active");last=performance.now();raf=requestAnimationFrame(frame);
      }catch(err){console.error("FirstNotch approved hero:",err);dispose();if(!cancelled)setFallback(true);}
    })();
    return ()=>{cancelled=true;cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener("resize",measure);window.removeEventListener("pointermove",pointer);window.removeEventListener("pointerdown",pointer);window.removeEventListener("blur",leave);window.removeEventListener("pointercancel",leave);document.documentElement.removeEventListener("pointerleave",leave);reduced.removeEventListener("change",onPreference);canvas.remove();if(initialized)dispose();};
  },[logoSrc,fallback]);
  if(fallback)return <div className="fn-approved-hero"><section className="fn-hero-static" id="wd-hero"><h1>Web development</h1>{stages.map((s)=><article key={s.title}><h2>{s.title}</h2><p>{s.lines.join(" ")}</p></article>)}</section></div>;
  return <div className="fn-approved-hero"><section ref={section} id="wd-hero" className="hero" aria-label=""><div ref={sticky} className="hero-sticky"><div ref={host} className="fn-hero-canvas-host" aria-hidden="true"/>
    <div className="hero-intro" data-hero-intro><h1 className="hero-title" aria-label="Web development"><Chars text={stages[0].title}/></h1><p className="hero-statement"><Lines lines={stages[0].lines}/></p></div>
    {stages.map((s,i)=><div className="stage-copy" data-hero-stage={i} aria-hidden="true" key={s.title}><p className="stage-count"><span>0{i+1}</span> / 03</p>{i===0?<p className="stage-title" aria-label={s.title}><Chars text={s.title}/></p>:<h2 className="stage-title" aria-label={s.title}><Chars text={s.title}/></h2>}<p className="stage-lines"><Lines lines={s.lines}/></p></div>)}
    <div className="hero-rail" aria-hidden="true"><span className="rail-plus"/>{stages.map((s,i)=><Fragment key={s.title}><div className="rail-seg" data-seg={i}><span className="rail-num">0{i+1}</span><span className="rail-label">{s.title}</span><span className="rail-track"><i/></span></div><span className="rail-plus"/></Fragment>)}</div>
  </div></section></div>;
}
