import {useEffect,useRef} from "react";import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const GATED="(min-width:900px) and (prefers-reduced-motion:no-preference)";
const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t),R=Math.random;
const sprite=c=>{const s=document.createElement("canvas");s.width=s.height=96;const g=s.getContext("2d"),d=g.createRadialGradient(48,48,0,48,48,48);d.addColorStop(0,`rgba(${c},1)`);d.addColorStop(.18,`rgba(${c},.88)`);d.addColorStop(.44,`rgba(${c},.42)`);d.addColorStop(.74,`rgba(${c},.11)`);d.addColorStop(1,`rgba(${c},0)`);g.fillStyle=d;g.fillRect(0,0,96,96);return s};
const TIERS={
 L:["255,228,195","255,52,22","210,12,8"],
 B:["225,248,255","42,155,255","18,65,255"],
 V:["255,245,255","225,68,255","120,25,255"]
};
const hash=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const RAYS=Array.from({length:28},(_,i)=>({
 a:(i/28)*TAU+(hash(i)-.5)*.14,
 len:1.35+hash(i+40)*.85,
 w:i%4===0?16+hash(i+80)*10:i%2===0?8+hash(i+80)*6:3.5+hash(i+80)*4,
 b:i%4===0?1:i%2===0?.78:.52,
 ph:hash(i+120)*TAU
}));
const TENDRILS=Array.from({length:16},(_,i)=>{
 const pts=[[Math.cos(i/16*TAU)*.35,Math.sin(i/16*TAU)*.35]];
 let a=i/16*TAU,r=.35;
 for(let s=0;s<6;s++){r+=.22+hash(i*10+s)*.08;a+=(hash(i*20+s)-.5)*.45;pts.push([Math.cos(a)*r,Math.sin(a)*r])}
 return pts;
});
const RING_STARS=Array.from({length:9},(_,i)=>({
 a:(i/9)*TAU+hash(i+200)*.32,
 s:14+hash(i+240)*18,
 ph:hash(i+280)*TAU
}));
const RING_DUST=Array.from({length:150},(_,i)=>({
 a:hash(i+300)*TAU,
 dr:(hash(i+450)-.5)*.065,
 s:.8+hash(i+600)*2.1,
 op:.35+hash(i+750)*.65,
 ph:hash(i+900)*TAU
}));
const PLASMA_LOBES=Array.from({length:8},(_,i)=>({
 a:(i/8)*TAU,
 dist:.32+hash(i+950)*.38,
 rad:.26+hash(i+970)*.24,
 spd:(i%2?1:-1)*(.35+hash(i+990)*.4),
 dark:i%2===0
}));

function drawFlameCore(g,sp,x,y,k,color,now){
 if(k<=0)return;
 const pulse=1+.06*Math.sin(now/65+(color==="L"?0:2));
 g.globalCompositeOperation="lighter";
 const layers=[[2,210+420*k,.62*k],[1,125+260*k,.88*k],[0,55+115*k,.95*k]];
 for(const [tier,r,a] of layers){g.globalAlpha=clamp(a);g.drawImage(sp[color][tier],x-r*pulse,y-r*pulse,r*2*pulse,r*2*pulse)}
 const cr=(34+44*k)*pulse,cy=y+28;
 const gr=g.createRadialGradient(x,cy,0,x,cy,cr);
 gr.addColorStop(0,`rgba(255,255,255,${clamp(.98*k)})`);
 gr.addColorStop(.28,color==="L"?`rgba(255,150,90,${clamp(.92*k)})`:`rgba(155,235,255,${clamp(.92*k)})`);
 gr.addColorStop(.62,color==="L"?`rgba(255,40,15,${clamp(.65*k)})`:`rgba(30,130,255,${clamp(.65*k)})`);
 gr.addColorStop(1,"rgba(0,0,0,0)");
 g.globalAlpha=1;g.fillStyle=gr;g.beginPath();g.arc(x,cy,cr,0,TAU);g.fill();
}

function drawHollowPurple(g,sp,cx,cy,orbR,ringR,intensity,now,rot){
 if(intensity<=.005||orbR<=1)return;
 const t=now/1000;
 g.save();
 g.globalCompositeOperation="lighter";

 // Deep royal-violet atmospheric aura behind the ring
 const bgR=Math.max(ringR*2.1,orbR*6);
 const bg=g.createRadialGradient(cx,cy,orbR*.5,cx,cy,bgR);
 bg.addColorStop(0,`rgba(195,55,255,${.48*intensity})`);
 bg.addColorStop(.38,`rgba(110,18,215,${.36*intensity})`);
 bg.addColorStop(.72,`rgba(55,8,135,${.18*intensity})`);
 bg.addColorStop(1,"rgba(0,0,0,0)");
 g.globalAlpha=1;g.fillStyle=bg;g.beginPath();g.arc(cx,cy,bgR,0,TAU);g.fill();

 // Background crackling violet energy veins / tendrils
 for(let i=0;i<TENDRILS.length;i++){
  const pts=TENDRILS[i];
  g.beginPath();
  for(let j=0;j<pts.length;j++){
   const px=cx+pts[j][0]*ringR,py=cy+pts[j][1]*ringR;
   j===0?g.moveTo(px,py):g.lineTo(px,py);
  }
  g.strokeStyle=`rgba(155,45,255,${.22*intensity})`;g.lineWidth=4.5;g.stroke();
  g.strokeStyle=`rgba(215,130,255,${.34*intensity})`;g.lineWidth=1.2;g.stroke();
 }

 // Outer luminous circular ring (3 additive passes for crisp neon bloom)
 if(ringR>6){
  const ringPasses=[[18,`rgba(145,32,255,${.32*intensity})`],[5.5,`rgba(220,90,255,${.78*intensity})`],[1.7,`rgba(255,232,255,${.95*intensity})`]];
  for(const [lw,col] of ringPasses){g.beginPath();g.arc(cx,cy,ringR,0,TAU);g.strokeStyle=col;g.lineWidth=lw;g.stroke()}

  // Shimmering crystalline dust along the ring circumference
  for(const d of RING_DUST){
   const tw=.55+.45*Math.sin(t*5+d.ph),rr=ringR*(1+d.dr);
   const dx=cx+Math.cos(d.a+rot*.15)*rr,dy=cy+Math.sin(d.a+rot*.15)*rr;
   g.globalAlpha=clamp(d.op*tw*intensity);
   g.fillStyle=d.s>2?"#ffe6ff":"#d978ff";
   g.beginPath();g.arc(dx,dy,d.s,0,TAU);g.fill();
  }

  // Bright star-flare nodes sitting along the outer ring
  for(const st of RING_STARS){
   const tw=.72+.28*Math.sin(t*4.5+st.ph),ang=st.a+rot*.15;
   const sx=cx+Math.cos(ang)*ringR,sy=cy+Math.sin(ang)*ringR,sr=st.s*tw*clamp(intensity*1.2);
   g.globalAlpha=clamp(.85*intensity);g.drawImage(sp.V[1],sx-sr,sy-sr,sr*2,sr*2);
   g.globalAlpha=clamp(.95*intensity);g.drawImage(sp.V[0],sx-sr*.45,sy-sr*.45,sr*.9,sr*.9);
   g.globalAlpha=clamp(.9*intensity);g.strokeStyle="#ffffff";g.lineWidth=1.2;
   const arm=sr*.75;
   g.beginPath();g.moveTo(sx-arm,sy);g.lineTo(sx+arm,sy);g.moveTo(sx,sy-arm);g.lineTo(sx,sy+arm);g.stroke();
  }
 }

 // Sharp tapered radiating light beams shooting out from the orb
 g.globalAlpha=1;
 for(const ray of RAYS){
  const ang=ray.a+rot*.22,L=Math.max(ringR*ray.len,orbR*5.5);
  const shimmer=.82+.18*Math.sin(t*6+ray.ph),nx=-Math.sin(ang),ny=Math.cos(ang);
  const ex=cx+Math.cos(ang)*L,ey=cy+Math.sin(ang)*L;
  const hw1=ray.w*1.9*shimmer,hw2=ray.w*.45*shimmer;

  // Outer vivid magenta beam sheath
  const g1=g.createLinearGradient(cx,cy,ex,ey);
  g1.addColorStop(0,`rgba(255,140,255,${.72*ray.b*intensity})`);
  g1.addColorStop(.32,`rgba(205,45,255,${.48*ray.b*intensity})`);
  g1.addColorStop(.75,`rgba(125,20,255,${.18*ray.b*intensity})`);
  g1.addColorStop(1,"rgba(90,0,220,0)");
  g.fillStyle=g1;
  g.beginPath();
  g.moveTo(cx+nx*hw1*.28,cy+ny*hw1*.28);
  g.lineTo(cx+Math.cos(ang)*L*.32+nx*hw1,cy+Math.sin(ang)*L*.32+ny*hw1);
  g.lineTo(ex,ey);
  g.lineTo(cx+Math.cos(ang)*L*.32-nx*hw1,cy+Math.sin(ang)*L*.32-ny*hw1);
  g.lineTo(cx-nx*hw1*.28,cy-ny*hw1*.28);
  g.closePath();g.fill();

  // Inner razor-bright white-pink spike
  const ex2=cx+Math.cos(ang)*(L*.88),ey2=cy+Math.sin(ang)*(L*.88);
  const g2=g.createLinearGradient(cx,cy,ex2,ey2);
  g2.addColorStop(0,`rgba(255,255,255,${.95*ray.b*intensity})`);
  g2.addColorStop(.26,`rgba(255,190,255,${.7*ray.b*intensity})`);
  g2.addColorStop(.7,`rgba(215,75,255,${.22*ray.b*intensity})`);
  g2.addColorStop(1,"rgba(180,40,255,0)");
  g.fillStyle=g2;
  g.beginPath();
  g.moveTo(cx+nx*hw2,cy+ny*hw2);
  g.lineTo(ex2,ey2);
  g.lineTo(cx-nx*hw2,cy-ny*hw2);
  g.closePath();g.fill();
 }

 // Central Hollow Purple sphere with mottled magenta plasma & blazing white core
 g.globalAlpha=clamp(.78*intensity);g.drawImage(sp.V[1],cx-orbR*2.8,cy-orbR*2.8,orbR*5.6,orbR*5.6);
 g.globalAlpha=clamp(.95*intensity);g.drawImage(sp.V[0],cx-orbR*1.6,cy-orbR*1.6,orbR*3.2,orbR*3.2);

 g.save();
 g.globalCompositeOperation="source-over";
 g.globalAlpha=clamp(intensity);
 g.beginPath();g.arc(cx,cy,orbR,0,TAU);g.clip();

 const base=g.createRadialGradient(cx,cy,0,cx,cy,orbR);
 base.addColorStop(0,"#ffffff");
 base.addColorStop(.26,"#ffd6ff");
 base.addColorStop(.52,"#f024ff");
 base.addColorStop(.82,"#8f00db");
 base.addColorStop(1,"#42007a");
 g.fillStyle=base;g.fillRect(cx-orbR,cy-orbR,orbR*2,orbR*2);

 // Swirling internal dark-magenta & hot-pink plasma cells
 for(const lobe of PLASMA_LOBES){
  const la=lobe.a+t*lobe.spd,lx=cx+Math.cos(la)*orbR*lobe.dist,ly=cy+Math.sin(la)*orbR*lobe.dist,lr=orbR*lobe.rad;
  const lg=g.createRadialGradient(lx,ly,0,lx,ly,lr);
  if(lobe.dark){lg.addColorStop(0,"rgba(72,0,130,.78)");lg.addColorStop(1,"rgba(72,0,130,0)")}
  else{lg.addColorStop(0,"rgba(255,40,230,.75)");lg.addColorStop(1,"rgba(255,40,230,0)")}
  g.fillStyle=lg;g.beginPath();g.arc(lx,ly,lr,0,TAU);g.fill();
 }

 // Jagged white-hot inner plasma core & crackling arcs
 g.globalCompositeOperation="lighter";
 for(let i=0;i<7;i++){
  const a=i/7*TAU+t*2.4,a2=a+.35;
  g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=Math.max(1.2,orbR*.045);
  g.beginPath();g.moveTo(cx,cy);
  g.lineTo(cx+Math.cos(a)*orbR*.42,cy+Math.sin(a)*orbR*.42);
  g.lineTo(cx+Math.cos(a2)*orbR*.78,cy+Math.sin(a2)*orbR*.78);
  g.stroke();
 }
 const core=g.createRadialGradient(cx,cy,0,cx,cy,orbR*.62);
 core.addColorStop(0,"rgba(255,255,255,1)");
 core.addColorStop(.45,"rgba(255,225,255,.9)");
 core.addColorStop(1,"rgba(255,80,255,0)");
 g.fillStyle=core;g.beginPath();g.arc(cx,cy,orbR*.62,0,TAU);g.fill();
 g.restore();

 // Crisp glowing rim around the sphere
 g.globalAlpha=clamp(.92*intensity);
 g.strokeStyle="rgba(255,195,255,.95)";g.lineWidth=Math.max(1.5,orbR*.045);
 g.beginPath();g.arc(cx,cy,orbR,0,TAU);g.stroke();
 g.restore();
}

export default function Ignite({children}){const root=useRef(),content=useRef(),cv=useRef();
 useEffect(()=>{const mm=gsap.matchMedia();
  mm.add(GATED,()=>{
   const el=root.current,c=cv.current,g=c.getContext("2d"),sp={};for(const k in TIERS)sp[k]=TIERS[k].map(sprite);
   const st={p:0,on:false,fired:false,rev:false,t0:0};let parts=[],w=1,h=1,last=performance.now(),id=0;
   el.classList.add("ignite-on");
   const fit=()=>Math.min(1,(innerHeight-100)/Math.max(1,content.current.offsetHeight));
   const size=()=>{const d=Math.min(devicePixelRatio||1,2);w=el.clientWidth;h=el.clientHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)};size();addEventListener("resize",size);
   const spawn=(k,x,y,n,dir)=>{
    for(let i=0;i<n;i++){
     const ember=R()<.24;
     parts.push({
      x:x+(R()-.5)*64,y:y+(R()-.5)*20,
      vx:(R()-.5)*(ember?110:55)+dir*45,
      vy:-(ember?220+R()*320:145+R()*260),
      l:0,m:(ember?.45:.55)+R()*.7,
      s:ember?8+R()*14:38+R()*62,k,em:ember
     });
    }
   };
   const frame=now=>{
    const dt=Math.min(.05,(now-last)/1000);last=now;
    g.globalCompositeOperation="source-over";g.globalAlpha=1;g.clearRect(0,0,w,h);
    g.globalCompositeOperation="lighter";
    const p=st.p,e=ease(clamp((p-.1)/.4)),k=clamp(p/.25)*(p<.5?1:clamp(1-(p-.5)/.12))*(.55+.45*clamp(p/.5));
    const xl=lerp(w*.07,w*.5-22,e),xr=lerp(w*.93,w*.5+22,e),yb=h*.68;
    const cx=w/2,cy=Math.min(yb-80,h*.54);

    if(k>0){
     const n=Math.round(k*12);
     spawn("L",xl,yb,n,1);spawn("B",xr,yb,n,-1);
     drawFlameCore(g,sp,xl,yb-82,k,"L",now);
     drawFlameCore(g,sp,xr,yb-82,k,"B",now);
     if(p>.35&&p<.55){
      const ck=clamp((p-.35)/.15);
      for(let i=0;i<2;i++)parts.push({x:lerp(xl,xr,R()),y:yb-75+(R()-.5)*40,vx:(R()-.5)*180,vy:(R()-.5)*180,l:0,m:.25+R()*.25,s:12+R()*18,k:"V",em:true,a:ck});
     }
    }

    // Update & render all flame, ember, and burst particles with additive glow
    parts=parts.filter(q=>{
     q.l+=dt;if(q.l>=q.m)return false;
     const t=q.l/q.m;q.x+=q.vx*dt;q.y+=q.vy*dt;
     if(q.sp){q.vx*=.982;q.vy*=.982}else q.vy*=.99;
     const r=q.s*(q.sp?1-t*.7:q.em?1-t*.8:1-t*.55);
     const tier=q.em?0:q.sp?(t<.35?0:1):(t<.28?0:t<.65?1:2);
     g.globalCompositeOperation="lighter";
     g.globalAlpha=clamp((1-t)*(q.sp?.95:q.em?.95:.72)*(q.a??1));
     g.drawImage(sp[q.k][tier],q.x-r,q.y-r,r*2,r*2);
     return true;
    });

    const baseRingR=Math.min(w,h)*.34;
    if(p>.45&&p<.76){
     const q=clamp((p-.45)/.31),eq=ease(q),pulse=1+.035*Math.sin(now/55);
     const orbR=lerp(10,66,eq)*pulse,ringR=lerp(20,baseRingR,eq)*(1+.015*Math.sin(now/80));
     drawHollowPurple(g,sp,cx,cy,orbR,ringR,clamp(q*1.35),now,(now/1000)*.18);
    }

    if(p>=.76&&!st.fired){
     st.fired=true;st.t0=now;
     for(let i=0;i<240;i++){const a=R()*TAU,v=140+R()*660;parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:.75+R()*1.25,s:10+R()*22,k:"V",sp:1})}
    }
    if(p<.74&&st.fired){st.fired=false;parts=parts.filter(q=>!q.sp)}

    if(st.fired){
     const t=(now-st.t0)/1000;
     if(t<1.85){
      const u=clamp(1-t/1.85),fade=u*u;
      const orbR=66*(1+t*.75),ringR=baseRingR+t*Math.max(w,h)*.72;
      drawHollowPurple(g,sp,cx,cy,orbR,ringR,fade*1.15,now,(now/1000)*.25);
     }
    }

    if(st.on||parts.length)id=requestAnimationFrame(frame);else{id=0;g.clearRect(0,0,w,h)}
   };
   const tl=gsap.timeline({scrollTrigger:{trigger:el,start:"top top",end:"+=300%",pin:true,scrub:.5,
    onUpdate:s=>{st.p=s.progress;if(s.progress>=.82&&!st.rev){st.rev=true;dispatchEvent(new Event("ignite-reveal"))}},
    invalidateOnRefresh:true,onToggle:s=>{st.on=s.isActive;if(s.isActive&&!id){last=performance.now();id=requestAnimationFrame(frame)}}}});
   tl.fromTo(content.current,{autoAlpha:0,filter:"blur(14px)",scale:()=>fit()*.9,transformOrigin:"50% 50%"},{autoAlpha:1,filter:"blur(0px)",scale:()=>fit(),duration:.16,ease:"power2.out"},.8).to({},{duration:.04},.96);
   return()=>{cancelAnimationFrame(id);removeEventListener("resize",size);el.classList.remove("ignite-on");gsap.set(content.current,{clearProps:"all"})}});
  return()=>mm.revert()},[]);
 return <div><div ref={root} className="ignite"><canvas ref={cv} aria-hidden="true"/><div ref={content} className="ignite-content">{children}</div></div></div>}
