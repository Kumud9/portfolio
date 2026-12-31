import {useEffect,useRef,useState} from "react";import {Menu,X,Volume2,VolumeX} from "lucide-react";
const nav=["Home","About","Projects","Journey","Contact"];
export default function Chrome({onNav}){const [open,setOpen]=useState(false),[solid,setSolid]=useState(false),[sound,setSound]=useState(false),[egg,setEgg]=useState(0),c=useRef(),audio=useRef();
 useEffect(()=>{let typed="",x=-99,y=-99,cx=x,cy=y,id;
  const s=()=>setSolid(scrollY>30),m=e=>{x=e.clientX;y=e.clientY},k=e=>{typed=(typed+e.key.toLowerCase()).slice(-9);if(typed==="limitless")setEgg(n=>n+1)};
  const tick=()=>{cx+=(x-cx)*.18;cy+=(y-cy)*.18;if(c.current)c.current.style.transform=`translate(${cx}px,${cy}px)`;id=requestAnimationFrame(tick)};tick();
  addEventListener("scroll",s);addEventListener("pointermove",m);addEventListener("keydown",k);
  return()=>{cancelAnimationFrame(id);removeEventListener("scroll",s);removeEventListener("pointermove",m);removeEventListener("keydown",k);audio.current?.close()}},[]);
 const toggle=async()=>{
  if(!audio.current){audio.current=new Audio("special.mp3");audio.current.loop=true;audio.current.volume=.5;
    audio.current.onerror=()=>console.error("Audio file not found or unsupported: /music.mp3")}
  try{
    if(sound){audio.current.pause();setSound(false)}
    else{await audio.current.play();setSound(true)}
  }catch(e){console.error("Audio failed:",e)}
};
 return <>
  <div ref={c} className="cursor hidden md:block" aria-hidden="true"/>{egg>0&&<div key={egg} className="burst"/>}
  <header className={`fixed top-3 inset-x-3 z-50 mx-auto max-w-5xl rounded-3xl px-5 py-3 ${solid||open?"bg-void/90":"bg-void/30"} backdrop-blur`}>
   <div className="flex items-center justify-between"><a href="#home" onClick={()=>onNav?.("#home")} className="font-head font-bold">KUMUD. / LIMITLESS</a>
    <div className="flex items-center gap-4"><nav className="hidden md:flex gap-5 text-sm">{nav.map(n=><a key={n} href={"#"+n.toLowerCase()} onClick={()=>onNav?.("#"+n.toLowerCase())} className="hover:text-cyan">{n}</a>)}</nav>
     <button onClick={toggle} aria-pressed={sound} aria-label="Toggle ambient sound">{sound?<Volume2 size={18}/>:<VolumeX size={18}/>}</button>
     <button className="md:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu">{open?<X/>:<Menu/>}</button></div></div>
   {open&&<nav className="md:hidden grid gap-3 pt-4">{nav.map(n=><a key={n} href={"#"+n.toLowerCase()} onClick={()=>{setOpen(false);onNav?.("#"+n.toLowerCase())}}>{n}</a>)}</nav>}
  </header></>}
