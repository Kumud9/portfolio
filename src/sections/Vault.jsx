import {lazy,Suspense,useEffect,useId,useRef,useState} from "react";import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";import {X,ChevronDown} from "lucide-react";import {projects} from "../data";import {Btn} from "../components/ui";
gsap.registerPlugin(ScrollTrigger);
const FlexCarousel=lazy(()=>import("../components/FlexCarousel"));
const items=projects.map(p=>({src:p.image,alt:p.name+" landing page",title:p.name,subtitle:p.stack.slice(0,3).join(" · ")}));
const Cube3D=lazy(()=>import("../components/Cube3D"));
const gl=(()=>{try{return !!document.createElement("canvas").getContext("webgl2")}catch{return false}})();
const r=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
const Eye=({x,y,w,rot,d,lid})=>{const id="c"+useId().replace(/:/g,"");return <svg className="weye" viewBox="0 0 100 50" aria-hidden="true" style={{left:x+"%",top:y+"%",width:w+"%","--r":rot+"deg","--d":d+"s","--l":(4+lid/3)+"px"}}>
 <clipPath id={id}><path d="M2 25Q50-12 98 25Q50 62 2 25Z"/></clipPath><path d="M2 25Q50-12 98 25Q50 62 2 25Z" fill="#EAF5FF"/>
 <g clipPath={"url(#"+id+")"}><g className="iris"><circle cx="50" cy="25" r="15" fill="url(#irisG)"/><circle cx="50" cy="25" r="5.5" fill="#020611"/><circle cx="45" cy="20" r="2.4" fill="#fff"/></g><path className="lidp" d="M-5-60H105V0Q50 12-5 0Z"/></g>
 <path d="M2 25Q50-12 98 25Q50 62 2 25Z" fill="none" stroke="#05070D" strokeWidth="3"/></svg>};
const ex=n=>({v:Math.floor(r(n+300)*4),a:.4+r(n+400)*.4,lid:16+r(n+500)*28});
const faceEyes=i=>Array.from({length:9},(_,k)=>({x:(k%3)*33+17+(r(i*9+k)-.5)*10,y:Math.floor(k/3)*33+17+(r(i*9+k+50)-.5)*10,w:14+r(i*9+k+99)*20,rot:(r(i*9+k+7)-.5)*50,d:r(i*9+k+3)*6,...ex(i*9+k)}));
const wallEyes=Array.from({length:18},(_,k)=>{const side=k%3;return{x:side===0?r(k)*14:side===1?86+r(k)*14:r(k+9)*100,y:side===2?84+r(k+4)*14:r(k+20)*85,w:7+r(k+33)*9,rot:(r(k+5)-.5)*60,d:r(k+60)*6,...ex(k+200)}});
const faces=["","ry180","ry90","ry-90","rx90","rx-90"];
export default function Vault(){const root=useRef(),spin=useRef({rx:0,ry:0,s:1}),[show,setShow]=useState(()=>matchMedia("(prefers-reduced-motion:reduce)").matches),[act,setAct]=useState(0),[sel,setSel]=useState(null),p=sel!==null?projects[sel]:null;
 useEffect(()=>{const k=e=>e.key==="Escape"&&setSel(null);addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[]);
 useEffect(()=>{const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion:no-preference)",()=>{
   const q=s=>root.current.querySelector(s),all=s=>root.current.querySelectorAll(s);
   gsap.set(".realm",{autoAlpha:0});
   const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:root.current,start:"top top",end:"+=500%",pin:true,scrub:.6,onUpdate:self=>{if(self.progress>.68)setShow(true)}}});
   tl.to(spin.current,{ry:Math.PI*4,rx:Math.PI*2,s:1.25,duration:5},0).to(".vault",{rotationY:720,rotationX:360,scale:1.2,duration:5},0)
     .to(".vault-hint",{autoAlpha:0,duration:.5},4.3)
     .to(spin.current,{s:7,duration:.7,ease:"power3.in"},5).to(".vault",{scale:9,duration:.7,ease:"power3.in"},5)
     .fromTo(".ring-spark",{scale:0,autoAlpha:1},{scale:14,autoAlpha:0,duration:1},5.4)
     .fromTo(".flash",{autoAlpha:0},{autoAlpha:1,duration:.3},5.5).to(".flash",{autoAlpha:0,duration:.9},5.9)
     .set(".vault-wrap",{autoAlpha:0},5.8).set(".realm",{autoAlpha:1},5.8)
     .fromTo(".realm-title",{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.6},5.9)
     .to({},{duration:2.2});
   return()=>tl.kill()});
  return()=>mm.revert()},[]);
 return <div id="projects" ref={root} className="vault-scene">
  <div className="vault-wrap"><p className="vault-hint"><span>SCROLL DOWN TO ENTER THE VAULT REALM</span><ChevronDown className="mx-auto mt-2 animate-bounce" aria-hidden="true"/></p>
   {gl?<Suspense fallback={null}><Cube3D spin={spin}/></Suspense>:<div className="vault-stage"><div className="vault" aria-hidden="true">{faces.map((f,i)=><i key={i} className={"face "+f}>{faceEyes(i).map((e,k)=><Eye key={k} {...e}/>)}</i>)}</div></div>}<h2 className="sr-only">Projects</h2></div>
  <div className="ring-spark" aria-hidden="true"/><div className="flash" aria-hidden="true"/>
  <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}><defs><radialGradient id="irisG"><stop offset="0" stopColor="#0a2a7a"/><stop offset=".5" stopColor="#287BFF"/><stop offset=".9" stopColor="#74D9FF"/><stop offset="1" stopColor="#05204f"/></radialGradient></defs></svg>
  <div className="realm"><div className="wall" aria-hidden="true">{wallEyes.map((e,k)=><Eye key={k} {...e}/>)}</div><h2 className="realm-title">The Vault Realm</h2>
   {gl?<><div className="carousel-wrap">{show&&<Suspense fallback={null}><FlexCarousel items={items} preset="liquid" intro="rise" cardHeight={0.55} gap={14} radius={10} squeeze={0.15} captureWheel={false} onChange={i=>setAct(i)}/></Suspense>}</div><button className="btn bg-void/70" onClick={()=>setSel(act)}>Project details</button></>:<div className="banners">{projects.map((q,i)=><button key={q.name} className="banner" onClick={()=>setSel(i)} aria-label={"Open "+q.name}>
     <span className="rope"/><span className="art" style={{background:q.bg}}/><span className="font-mono text-xs text-cyan">0{i+1}</span><strong>{q.name}</strong><em>{q.stack.slice(0,3).join(" · ")||"Details soon"}</em></button>)}</div>}</div>
  {p&&<aside className="sheet" role="dialog" aria-label={p.name}><button className="absolute right-4 top-4" onClick={()=>setSel(null)} aria-label="Close"><X/></button>
   <h3 className="text-2xl font-bold">{p.name}</h3><p className="my-2 text-ink/75">{p.text}</p>
   <ul className="flex flex-wrap gap-2 font-mono text-xs text-cyan mb-4">{p.stack.map(s=><li key={s} className="border border-cyan/30 rounded px-2 py-1">{s}</li>)}</ul>
   <div className="flex flex-wrap gap-2"><Btn href={p.github}>GitHub</Btn>{p.demo&&<Btn href={p.demo}>Live demo</Btn>}</div></aside>}</div>}
