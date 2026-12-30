import {useEffect,useRef,useState} from "react";import {createPortal} from "react-dom";import {motion} from "framer-motion";import {skills} from "../data";
// Eye positions as % of hero.jpg. Adjust these if you change the image.
const BOTH={x:50.4,y:35.7},ONE={x:56.1,y:35.7};
// Offset that keeps point p centred at a given zoom, with the zoom origin fixed on ONE.
const move=(p,z,k)=>(50-ONE[k]-z*(p[k]-ONE[k]))+"%";
function Warp(){const ref=useRef();useEffect(()=>{const c=ref.current,g=c.getContext("2d");let id;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const stars=Array.from({length:260},()=>({a:Math.random()*6.28,r:Math.random()*900}));const start=performance.now();
 const draw=t=>{const w=c.width=innerWidth,h=c.height=innerHeight,speed=still?0:Math.max(.25,14-(t-start)/180);
  for(const s of stars){s.r+=speed*(.3+s.r/500);if(s.r>Math.max(w,h))s.r=20;const x=Math.cos(s.a),y=Math.sin(s.a);g.strokeStyle=`rgba(116,217,255,${Math.min(1,s.r/300)})`;g.beginPath();g.moveTo(w/2+x*s.r,h/2+y*s.r);g.lineTo(w/2+x*(s.r+2+speed*4),h/2+y*(s.r+2+speed*4));g.stroke()}
  if(!still)id=requestAnimationFrame(draw)};id=requestAnimationFrame(draw);return()=>cancelAnimationFrame(id)},[]);
 return <canvas ref={ref} className="fixed inset-0" aria-hidden="true"/>}
export default function Domain({onClose}){const still=matchMedia("(prefers-reduced-motion:reduce)").matches;const [inside,setInside]=useState(still),exit=useRef();
 useEffect(()=>{const back=document.activeElement,el=document.documentElement;el.style.overflow="hidden";const k=e=>e.key==="Escape"&&onClose();addEventListener("keydown",k);
  const t=setTimeout(()=>setInside(true),still?0:2600);exit.current.focus();
  return()=>{el.style.overflow="";removeEventListener("keydown",k);clearTimeout(t);back?.focus({preventScroll:true})}},[]);
 return createPortal(<div className="domain" role="dialog" aria-modal="true" aria-label="Skills domain" data-lenis-prevent>
  {!inside?<div className="fixed inset-0 overflow-hidden">
    <motion.div className="stage" initial={{x:"0%",y:"0%",scale:1}} animate={{x:["0%",move(BOTH,3,"x"),move(BOTH,3.3,"x"),move(ONE,16,"x")],y:["0%",move(BOTH,3,"y"),move(BOTH,3.3,"y"),move(ONE,16,"y")],scale:[1,3,3.3,16]}} style={{originX:ONE.x/100,originY:ONE.y/100}} transition={{duration:2.6,times:[0,.4,.65,1],ease:"easeInOut"}}>
     <img src="/hero.jpg" alt=""/></motion.div>
    <motion.div className="fixed inset-0 bg-[radial-gradient(circle,#fff,#74D9FF_30%,#287BFF_60%,#05070D)]" initial={{opacity:0}} animate={{opacity:[0,0,1]}} transition={{duration:2.6,times:[0,.78,1]}}/></div>
  :<><Warp/><motion.div className="fixed inset-0 bg-cyan pointer-events-none z-10" initial={{opacity:still?0:1}} animate={{opacity:0}} transition={{duration:1.2}}/>
    <div className="relative max-w-6xl mx-auto px-5 py-24 text-center" style={{perspective:1000}}>
     <motion.h2 initial={{opacity:0,letterSpacing:"0.5em"}} animate={{opacity:1,letterSpacing:"0.02em"}} transition={{duration:1.4}}>Infinite Domain</motion.h2>
     <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">{Object.entries(skills).map(([cat,list],i)=><motion.div key={cat} initial={{opacity:0,z:-1200,rotateY:i%3?-35:35}} animate={{opacity:1,z:0,rotateY:0}} transition={{delay:.5+i*.3,duration:1.1,ease:"easeOut"}}>
       <h3 className="text-xl text-cyan mb-4">{cat}</h3><ul className="flex flex-wrap justify-center gap-3">{list.map((s,j)=><li key={s} className="shard" style={{animationDelay:-(i+j*.7)+"s"}}>{s}</li>)}</ul></motion.div>)}</div></div></>}
  <button ref={exit} onClick={onClose} className="btn fixed bottom-5 left-1/2 -translate-x-1/2 bg-void/80 z-20">Leave domain</button></div>,document.body)}
