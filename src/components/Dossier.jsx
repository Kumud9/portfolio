import {useEffect,useRef,useState} from "react";import {useReducedMotion} from "framer-motion";
const G="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&";
const gated=()=>matchMedia("(min-width:900px) and (prefers-reduced-motion:no-preference)").matches;
const seen=(cb,th=.5)=>{const ref=useRef();useEffect(()=>{if(gated()){const h=()=>{cb();removeEventListener("ignite-reveal",h)};addEventListener("ignite-reveal",h);return()=>removeEventListener("ignite-reveal",h)}const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){cb();o.disconnect()}},{threshold:th});o.observe(ref.current);return()=>o.disconnect()},[]);return ref};
export function Scramble({text}){const calm=useReducedMotion(),[t,setT]=useState(text),id=useRef();
 const run=()=>{if(calm)return;clearInterval(id.current);let n=0;id.current=setInterval(()=>{n+=.6;setT(text.split("").map((c,i)=>c===" "||i<n?c:G[Math.floor(Math.random()*G.length)]).join(""));if(n>=text.length){clearInterval(id.current);setT(text)}},35)};
 const ref=seen(run,.6);useEffect(()=>()=>clearInterval(id.current),[]);
 return <span ref={ref} onMouseEnter={run} aria-hidden="true">{t}</span>}
export function Words({text}){const [on,setOn]=useState(false),calm=useReducedMotion(),ref=seen(()=>setOn(true),.4);
 return <p ref={ref} className={"words "+(on||calm?"on":"")}>{text.split(" ").map((w,i)=><span key={i} className={"w"+(/^(software|engineering|backend|AI|full-stack)/i.test(w)?" k":"")} style={{"--i":i}}>{w} </span>)}</p>}
export function Count({to,dec=0,suffix="",label}){const calm=useReducedMotion(),[v,setV]=useState(calm?to:0);
 const ref=seen(()=>{if(calm)return;const t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/1300);setV(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},.6);
 return <div ref={ref} className="sstat"><strong>{v.toFixed(dec)}{suffix}</strong><span>{label}</span></div>}
const rows=[["NAME","Kumud Chouhan"],["PATH","B.Tech, Artificial Intelligence and Machine Learning"],["SCHOOL","Parul University of Engineering and Technology"],["FOCUS","Software engineering · backend systems · AI · full-stack"],["LEARNING","Backend architecture · data structures · applied ML"]];
export function Dossier(){return <div className="dossier"><i className="scan" aria-hidden="true"/>{["tl","tr","bl","br"].map(c=><b key={c} className={"corner "+c} aria-hidden="true"/>)}
 <p className="font-mono text-xs text-cyan tracking-widest mb-3">SORCERER FILE · KC-01</p>
 <dl>{rows.map(([k,v])=><div key={k} className="drow"><dt>{k}</dt><dd>{v}</dd></div>)}</dl><span className="kanji" aria-hidden="true">無限</span></div>}
