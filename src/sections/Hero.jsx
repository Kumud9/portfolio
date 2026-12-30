import {lazy,Suspense,useState} from "react";import {motion} from "framer-motion";import {ChevronDown,Download} from "lucide-react";import {Btn} from "../components/ui";import {links} from "../data";import Domain from "../components/Domain";
const Scene=lazy(()=>import("../components/Scene"));
export default function Hero(){const [domain,setDomain]=useState(false);const [full]=useState(()=>{try{return innerWidth>=768&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&!!document.createElement("canvas").getContext("webgl2")}catch{return false}});
 const up={hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{duration:.8}}};
 return <div id="home" className="hero">
  <div className="hero-art" aria-hidden="true"><img src="/hero.jpg" alt="" fetchpriority="high"/></div>
  <div className="hero-shade" aria-hidden="true"/>
  {full&&<div className="absolute inset-0 pointer-events-none"><Suspense fallback={null}><Scene/></Suspense></div>}
  <motion.div className="relative w-full max-w-6xl mx-auto px-5 pb-20 md:pb-0" initial="hidden" animate="show" transition={{staggerChildren:.15}}>
   <div className="max-w-xl">
   <motion.p variants={up} className="font-mono text-cyan text-xs tracking-widest">SOFTWARE ENGINEER | AI/ML STUDENT</motion.p>
   <motion.h1 variants={up} className="hero-title">BEYOND<br/>THE LIMITS.</motion.h1>
   <motion.p variants={up} className="text-lg text-ink/85 mb-8 max-w-sm">Building intelligent systems. Engineering experiences that matter.</motion.p>
   <motion.div variants={up} className="flex flex-wrap gap-3"><button className="btn" onClick={()=>setDomain(true)}>EXPLORE MY DOMAIN</button><Btn href={links.resume} download><Download size={16}/>DOWNLOAD RESUME</Btn></motion.div>
  </div></motion.div>
  <a href="#about" aria-label="Scroll to about" className="absolute bottom-5 left-1/2 animate-bounce"><ChevronDown/></a>{domain&&<Domain onClose={()=>setDomain(false)}/>}</div>}
