import {useEffect,useRef,useState} from "react";import Lenis from "lenis";import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";
import Chrome from "./components/Chrome";import Hero from "./sections/Hero";import {About,Journey,Contact} from "./sections/Body";import Vault from "./sections/Vault";import ProjectPage from "./components/ProjectPage";import ProjectPortal from "./components/ProjectPortal";
gsap.registerPlugin(ScrollTrigger);
const readSlug=()=>new URLSearchParams(location.search).get("project");
export default function App(){
 const [projectSlug,setProjectSlug]=useState(readSlug);
 const [openingSlug,setOpeningSlug]=useState(null);
 const savedY=useRef(null);
 const pendingTarget=useRef(null);
 const openTimer=useRef(0);

 useEffect(()=>{
  const onPop=()=>setProjectSlug(readSlug());
  addEventListener("popstate",onPop);
  return()=>{removeEventListener("popstate",onPop);clearTimeout(openTimer.current)};
 },[]);

 const openProject=slug=>{
  if(!projectSlug)savedY.current=scrollY;
  history.pushState({project:slug},"",`?project=${slug}`);
  setProjectSlug(slug);
 };

 const triggerProject=slug=>{
  if(openingSlug)return;
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){
   openProject(slug);
   return;
  }
  setOpeningSlug(slug);
  clearTimeout(openTimer.current);
  openTimer.current=setTimeout(()=>{
   setOpeningSlug(null);
   openProject(slug);
  },3040);
 };

 const closeProject=(hash="#projects")=>{
  clearTimeout(openTimer.current);
  setOpeningSlug(null);
  pendingTarget.current=hash;
  history.pushState({},"",location.pathname+(savedY.current!==null&&hash==="#projects"?"":hash));
  setProjectSlug(null);
 };

 const handleNav=hash=>{
  if(projectSlug){
   savedY.current=null;
   closeProject(hash);
  }
 };

 useEffect(()=>{
  if(projectSlug){
   scrollTo(0,0);
   return;
  }
  if(savedY.current!==null&&pendingTarget.current==="#projects"){
   const y=savedY.current;
   savedY.current=null;
   pendingTarget.current=null;
   requestAnimationFrame(()=>{ScrollTrigger.refresh();scrollTo(0,y)});
  }else if(pendingTarget.current){
   const target=pendingTarget.current;
   pendingTarget.current=null;
   requestAnimationFrame(()=>{
    ScrollTrigger.refresh();
    document.querySelector(target)?.scrollIntoView();
   });
  }
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const l=new Lenis({anchors:true,lerp:.085,smoothWheel:true,wheelMultiplier:.95});
  l.on("scroll",ScrollTrigger.update);
  const t=s=>l.raf(s*1000);
  gsap.ticker.add(t);
  gsap.ticker.lagSmoothing(0);
  const ctx=gsap.context(()=>{gsap.utils.toArray("section h2").forEach(h=>gsap.from(h,{clipPath:"inset(0 100% 0 0)",duration:1,scrollTrigger:{trigger:h,start:"top 85%"}}));
   gsap.from(".line",{scaleY:0,ease:"none",scrollTrigger:{trigger:"#journey",start:"top 70%",end:"bottom 70%",scrub:.6}})});
  return()=>{ctx.revert();gsap.ticker.remove(t);l.destroy()};
 },[projectSlug]);

 return <>
  <Chrome onNav={handleNav}/>
  {openingSlug&&<ProjectPortal slug={openingSlug}/>}
  {projectSlug
   ?<main key="project"><ProjectPage slug={projectSlug} onBack={()=>closeProject("#projects")} onSelect={openProject}/></main>
   :<main key="home"><Hero/><About/><Vault onOpenProject={triggerProject}/><Journey/><Contact/></main>}
 </>;
}
