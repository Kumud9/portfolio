import {useEffect,useRef} from "react";

/**
 * Full-background drifting burning embers and warm rising heat glow.
 */
export default function ContactFire(){
 const cv=useRef(null);

 useEffect(()=>{
  const c=cv.current;
  if(!c)return;
  const g=c.getContext("2d");
  const parent=c.parentElement;
  const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w=1,h=1,raf=0,visible=false,last=performance.now();
  const embers=Array.from({length:85},(_,i)=>({
   x:Math.random(),
   y:Math.random(),
   vy:.055+Math.random()*.13,
   vx:(Math.random()-.5)*.028,
   r:1.0+Math.random()*2.8,
   ph:i*.63,
   hot:i%3===0
  }));

  const resize=()=>{
   const d=Math.min(devicePixelRatio||1,2);
   w=parent.clientWidth||innerWidth;
   h=parent.clientHeight||640;
   c.width=w*d;c.height=h*d;
   g.setTransform(d,0,0,d,0,0);
  };
  resize();
  addEventListener("resize",resize);

  const render=(now)=>{
   const dt=Math.min(.05,(now-last)/1000);
   last=now;
   const t=now/1000;
   g.globalCompositeOperation="source-over";
   g.clearRect(0,0,w,h);
   g.globalCompositeOperation="lighter";

   // Subtle warm burning glow rising from the bottom
   const heat=.88+.12*Math.sin(t*1.8);
   const bg=g.createLinearGradient(0,h*.38,0,h);
   bg.addColorStop(0,"rgba(255,55,0,0)");
   bg.addColorStop(.62,`rgba(255,58,8,${.09*heat})`);
   bg.addColorStop(1,`rgba(255,90,14,${.24*heat})`);
   g.globalAlpha=1;
   g.fillStyle=bg;
   g.fillRect(0,h*.38,w,h*.62);

   for(const e of embers){
    if(!calm){
     e.y-=e.vy*dt;
     e.x+=(e.vx+Math.sin(t*2.1+e.ph)*.01)*dt;
     if(e.y<-.04){e.y=1.04;e.x=Math.random()}
     if(e.x<0)e.x=1;if(e.x>1)e.x=0;
    }
    const fade=Math.sin(Math.min(1,Math.max(0,e.y))*Math.PI);
    const flicker=(.55+.45*Math.sin(t*4.5+e.ph))*(.35+.65*fade);
    const ex=e.x*w,ey=e.y*h;

    g.globalAlpha=.38*flicker;
    g.fillStyle=e.hot?"#ff5e00":"#e82800";
    g.beginPath();g.arc(ex,ey,e.r*3.1,0,Math.PI*2);g.fill();

    g.globalAlpha=.95*flicker;
    g.fillStyle=e.hot?"#fff0a8":"#ffb038";
    g.beginPath();g.arc(ex,ey,e.r,0,Math.PI*2);g.fill();
   }

   if(visible&&!calm)raf=requestAnimationFrame(render);
   else raf=0;
  };

  if(calm){
   render(0);
   return()=>removeEventListener("resize",resize);
  }

  const io=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   if(visible&&!raf){last=performance.now();raf=requestAnimationFrame(render)}
  },{threshold:.02});
  io.observe(parent);

  return()=>{
   cancelAnimationFrame(raf);
   io.disconnect();
   removeEventListener("resize",resize);
  };
 },[]);

 return <canvas ref={cv} className="contact-fire-canvas" aria-hidden="true"/>;
}
