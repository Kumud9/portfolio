import {useEffect} from "react";import Lenis from "lenis";import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";
import Chrome from "./components/Chrome";import Hero from "./sections/Hero";import {About,Journey,Contact} from "./sections/Body";import Vault from "./sections/Vault";
gsap.registerPlugin(ScrollTrigger);
export default function App(){useEffect(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const l=new Lenis({anchors:true});l.on("scroll",ScrollTrigger.update);const t=s=>l.raf(s*1000);gsap.ticker.add(t);
 const ctx=gsap.context(()=>{gsap.utils.toArray("section h2").forEach(h=>gsap.from(h,{clipPath:"inset(0 100% 0 0)",duration:1,scrollTrigger:{trigger:h,start:"top 85%"}}));
  gsap.from(".line",{scaleY:0,ease:"none",scrollTrigger:{trigger:"#journey",start:"top 70%",end:"bottom 70%",scrub:true}})});
 return()=>{ctx.revert();gsap.ticker.remove(t);l.destroy()}},[]);
 return <><Chrome/><main><Hero/><About/><Vault/><Journey/><Contact/></main></>}
