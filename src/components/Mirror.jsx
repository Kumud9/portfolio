import {useEffect,useRef} from "react";
// Wipe over the photo to reveal the second layer. Wiped strokes fade back.
export default function Mirror(){const ref=useRef();
 useEffect(()=>{const c=ref.current,g=c.getContext("2d"),mask=document.createElement("canvas"),m=mask.getContext("2d"),alt=new Image();let last=null,id=0,idle=0;
  alt.onload=()=>{c.width=mask.width=alt.width;c.height=mask.height=alt.height};alt.src="/alt.webp";
  const dab=(x,y)=>{const r=c.width*.14,d=m.createRadialGradient(x,y,r*.35,x,y,r);d.addColorStop(0,"#000");d.addColorStop(1,"#0000");m.fillStyle=d;m.fillRect(x-r,y-r,r*2,r*2)};
  const frame=()=>{m.globalCompositeOperation="destination-out";m.fillStyle="rgba(0,0,0,.012)";m.fillRect(0,0,mask.width,mask.height);m.globalCompositeOperation="source-over";
   g.globalCompositeOperation="source-over";g.clearRect(0,0,c.width,c.height);g.drawImage(alt,0,0);g.globalCompositeOperation="destination-in";g.drawImage(mask,0,0);
   if(++idle<420)id=requestAnimationFrame(frame);else{id=0;g.clearRect(0,0,c.width,c.height);m.clearRect(0,0,mask.width,mask.height)}};
  const move=e=>{if(!c.width)return;const b=c.getBoundingClientRect(),p=[(e.clientX-b.x)*c.width/b.width,(e.clientY-b.y)*c.height/b.height],from=last||p,steps=Math.ceil(Math.hypot(p[0]-from[0],p[1]-from[1])/15)||1;
   for(let i=1;i<=steps;i++)dab(from[0]+(p[0]-from[0])*i/steps,from[1]+(p[1]-from[1])*i/steps);last=p;idle=0;if(!id)id=requestAnimationFrame(frame)};
  const out=()=>last=null;c.addEventListener("pointermove",move);c.addEventListener("pointerdown",move);c.addEventListener("pointerleave",out);
  return()=>{cancelAnimationFrame(id);c.removeEventListener("pointermove",move);c.removeEventListener("pointerdown",move);c.removeEventListener("pointerleave",out)}},[]);
 return <figure className="mirror"><img src="/me.webp" alt="Kumud Chouhan" loading="lazy"/><canvas ref={ref} aria-hidden="true"/><figcaption>Wipe over my photo</figcaption></figure>}
