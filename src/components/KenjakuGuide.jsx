import {useEffect,useRef,useState} from "react";
import {AnimatePresence,motion,useReducedMotion} from "framer-motion";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import KenjakuChibi from "./KenjakuChibi";
import {Btn} from "./ui";

gsap.registerPlugin(ScrollTrigger);

const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const easeInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

/** Computes element box relative to a positioned ancestor, immune to CSS transforms. */
function relBox(el,root){
 let x=0,y=0,cur=el;
 while(cur&&cur!==root&&root.contains(cur)){
  x+=cur.offsetLeft;
  y+=cur.offsetTop;
  cur=cur.offsetParent;
 }
 return{x,y,w:el.offsetWidth,h:el.offsetHeight};
}

/** Evaluates position, squash/stretch, tilt, pose, and expression for a single jump segment u in [0,1]. */
function evalJump(a,b,u,isMobile){
 const dir=b.x>=a.x?1:-1;
 const arc=isMobile?56:Math.max(76,Math.abs(b.x-a.x)*.24+Math.abs(b.y-a.y)*.16);
 if(u<.14){
  const t=u/.14,sq=Math.sin(t*Math.PI*.5);
  return{x:a.x,y:a.y,sx:lerp(1,1.18,sq),sy:lerp(1,.80,sq),rot:dir*4*sq,pose:"crouch",expr:"smirk",sway:-dir*4*sq,runPhase:0};
 }
 if(u<.24){
  const t=(u-.14)/.10;
  return{x:lerp(a.x,b.x,t*.06),y:lerp(a.y,b.y,t*.06)-10*t,sx:lerp(1.16,.85,t),sy:lerp(.82,1.2,t),rot:dir*-6*t,pose:"air",expr:"grin",sway:-dir*10*t,runPhase:0};
 }
 if(u<.80){
  const t=(u-.24)/.56;
  const x=lerp(a.x+(b.x-a.x)*.06,b.x,easeInOut(t));
  const y=lerp(a.y,b.y,t)-Math.sin(t*Math.PI)*arc;
  const stretch=t<.5?lerp(1.14,.97,t*2):lerp(.97,1.12,(t-.5)*2);
  const sx=1/Math.sqrt(stretch),sy=stretch;
  const rot=dir*(t<.5?lerp(-7,0,t*2):lerp(0,8,(t-.5)*2));
  const sway=dir*(t<.5?-12:8);
  return{x,y,sx,sy,rot,pose:"air",expr:"grin",sway,runPhase:0};
 }
 if(u<.93){
  const t=(u-.80)/.13,imp=Math.sin(t*Math.PI);
  return{x:b.x,y:b.y,sx:1+.2*imp,sy:1-.2*imp,rot:0,pose:"land",expr:"smirk",sway:dir*4*imp,runPhase:0};
 }
 const t=(u-.93)/.07;
 return{x:b.x,y:b.y,sx:lerp(1.05,1,t),sy:lerp(.95,1,t),rot:0,pose:"sit",expr:"smirk",sway:0,runPhase:0};
}

/**
 * Evaluates Kenjaku's full scroll-synchronized sequence:
 * Sit on top middle of Card 0 -> Run sideways to edge -> Jump onto top middle of Card 1 -> Sit ->
 * Run sideways to edge -> Jump onto top middle of Card 2 -> Sit ->
 * Run sideways to edge -> Final jump to Finale perch -> Turn & open head.
 */
function evalPath(mids,edges,fin,p,open,isMobile){
 const n=edges.length;
 if(p<.04){
  return{x:mids[0].x,y:mids[0].y,sx:1,sy:1,rot:0,pose:"sit",expr:"smirk",sway:0,runPhase:0,facing:mids[0].facing,front:false};
 }
 if(p>=.88){
  const turnIn=clamp((p-.88)/.04);
  return{
   x:fin.x,y:fin.y,sx:lerp(.92,1,turnIn),sy:lerp(1.04,1,turnIn),rot:0,
   pose:open>.04?"finale":"idle",expr:open>.25?"laugh":"smirk",sway:0,runPhase:0,facing:1,front:true
  };
 }
 const slot=(.88-.04)/n;
 const raw=(p-.04)/slot;
 const idx=Math.min(n-1,Math.floor(raw));
 const local=raw-idx;
 const start=mids[idx],edge=edges[idx],target=idx===n-1?fin:mids[idx+1];
 const isFinalHop=idx===n-1;
 const runDir=edge.x>=start.x?1:-1;

 // 0.00..0.10: Sit briefly on top middle before running
 if(local<.10){
  return{x:start.x,y:start.y,sx:1,sy:1,rot:0,pose:"sit",expr:"smirk",sway:0,runPhase:0,facing:start.facing,front:false};
 }
 // 0.10..0.40: Run sideways across the top of the card toward its launch edge
 if(local<.40){
  const runT=(local-.10)/.30;
  const x=lerp(start.x,edge.x,easeInOut(runT));
  const stand=clamp(runT/.12);
  return{
   x,y:start.y,sx:lerp(1.08,1,stand),sy:lerp(.9,1,stand),rot:0,
   pose:"run",expr:"grin",sway:-runDir*10,runPhase:(runT*2.2)%1,facing:runDir,front:false
  };
 }
 // 0.40..0.88: Jump from card edge to the middle top of the next card (or finale)
 if(local<.88){
  const j=evalJump(edge,target,(local-.40)/.48,isMobile);
  return{...j,facing:target.x>=edge.x?1:-1,front:isFinalHop&&local>.72};
 }
 // 0.88..1.00: Sit calmly on top middle of target card
 return{x:target.x,y:target.y,sx:1,sy:1,rot:0,pose:isFinalHop?"idle":"sit",expr:"smirk",sway:0,runPhase:0,facing:target.facing,front:isFinalHop};
}

export default function KenjakuGuide({items,renderCard}){
 const calm=useReducedMotion();
 const stageRef=useRef(null);
 const cardRefs=useRef([]);
 const finaleRef=useRef(null);
 const moverRef=useRef(null);
 const audioRef=useRef(null);
 const waveTimerRef=useRef(0);

 const [entered,setEntered]=useState(false);
 const [waving,setWaving]=useState(false);
 const [finaleRevealed,setFinaleRevealed]=useState(Boolean(calm));

 const handleGreet=()=>{
  if(!audioRef.current){
   audioRef.current=new Audio("satoru.mp3");
   audioRef.current.volume=.85;
  }
  const a=audioRef.current;
  a.currentTime=0;
  a.play().catch(()=>{});
  setWaving(true);
  clearTimeout(waveTimerRef.current);
  waveTimerRef.current=setTimeout(()=>setWaving(false),2200);
 };

 useEffect(()=>()=>{
  clearTimeout(waveTimerRef.current);
  if(audioRef.current){audioRef.current.pause();audioRef.current=null}
 },[]);
 const [charState,setCharState]=useState(()=>({
  pose:calm?"finale":"sit",
  expr:calm?"laugh":"smirk",
  facing:1,
  front:Boolean(calm),
  openAmt:calm?1:0,
  sway:0,
  runPhase:0
 }));

 useEffect(()=>{
  const stage=stageRef.current;
  if(!stage)return;

  const measure=()=>{
   const cards=cardRefs.current.filter(Boolean);
   const fin=finaleRef.current;
   if(cards.length<items.length||!fin)return null;
   const vw=innerWidth,isMobile=vw<768;
   const charW=isMobile?82:112;
   const charH=charW*(225/180);

   const boxes=cards.map(c=>relBox(c,stage));
   const fBox=relBox(fin,stage);
   const finPt=isMobile
    ?{x:fBox.x+fBox.w*.5-charW*.5,y:fBox.y+12,facing:1}
    :{x:fBox.x+20,y:fBox.y+fBox.h*.5-charH*.52,facing:1};

   // Sit anchor: centered on top edge of each card
   const mids=boxes.map((box,i)=>({
    x:box.x+box.w*.5-charW*.5,
    y:box.y-charH+10,
    facing:isMobile?(i%2===0?1:-1):(i%2===0?1:-1)
   }));

   // Run-off launch edge on each card facing the next destination
   const edges=boxes.map((box,i)=>{
    const next=i===boxes.length-1?finPt:mids[i+1];
    const dir=isMobile?(i%2===0?1:-1):(next.x>=mids[i].x?1:-1);
    const edgeX=dir>0
     ?box.x+box.w-charW-(isMobile?6:-4)
     :box.x+(isMobile?6:-4);
    return{x:edgeX,y:mids[i].y};
   });

   return{mids,edges,finPt,charW,charH,isMobile};
  };

  if(calm){
   const place=()=>{
    const m=measure();
    if(!m||!moverRef.current)return;
    moverRef.current.style.width=`${m.charW}px`;
    moverRef.current.style.transform=`translate3d(${m.finPt.x}px, ${m.finPt.y}px, 0)`;
   };
   place();
   setEntered(true);
   setFinaleRevealed(true);
   addEventListener("resize",place);
   return()=>removeEventListener("resize",place);
  }

  let metrics=measure();
  let targetP=0,curP=0,targetOpen=0,curOpen=0,raf=0,active=false,lastTime=performance.now();
  let lastKey="",lastRevealed=false,hasEntered=false;

  const applyFrame=(p,open)=>{
   if(!metrics||!moverRef.current)return;
   const{mids,edges,finPt,charW,isMobile}=metrics;
   moverRef.current.style.width=`${charW}px`;
   const res=evalPath(mids,edges,finPt,p,open,isMobile);

   moverRef.current.style.transform=`translate3d(${res.x.toFixed(2)}px, ${res.y.toFixed(2)}px, 0) scale(${res.sx.toFixed(3)}, ${res.sy.toFixed(3)}) rotate(${res.rot.toFixed(2)}deg)`;

   const qOpen=Math.round(open*30)/30;
   const qSway=Math.round(res.sway);
   const qRun=Math.round(res.runPhase*16)/16;
   const key=`${res.pose}|${res.expr}|${res.facing}|${res.front}|${qOpen}|${qSway}|${qRun}`;
   if(key!==lastKey){
    lastKey=key;
    setCharState({pose:res.pose,expr:res.expr,facing:res.facing,front:res.front,openAmt:qOpen,sway:qSway,runPhase:qRun});
   }

   const rev=p>=.89;
   if(rev!==lastRevealed){
    lastRevealed=rev;
    setFinaleRevealed(rev);
   }
  };

  const tick=now=>{
   const dt=Math.min(.05,Math.max(.001,(now-lastTime)/1000));
   lastTime=now;
   const kPos=1-Math.exp(-9*dt);
   const kOpen=1-Math.exp(-8*dt);
   const dp=targetP-curP,doAmt=targetOpen-curOpen;
   if(Math.abs(dp)>.0004)curP+=dp*kPos;else curP=targetP;
   if(Math.abs(doAmt)>.0015)curOpen+=doAmt*kOpen;else curOpen=targetOpen;
   applyFrame(curP,curOpen);
   if(Math.abs(targetP-curP)>.0004||Math.abs(targetOpen-curOpen)>.0015){
    raf=requestAnimationFrame(tick);
   }else{
    raf=0;
   }
  };

  const kick=()=>{if(!raf){lastTime=performance.now();raf=requestAnimationFrame(tick)}};
  const onResize=()=>{metrics=measure();applyFrame(curP,curOpen);ScrollTrigger.refresh()};
  addEventListener("resize",onResize);

  const io=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting&&!hasEntered){
    hasEntered=true;
    setEntered(true);
    metrics=measure();
    applyFrame(curP,curOpen);
    io.disconnect();
   }
  },{threshold:.08});
  io.observe(stage);

  const st=ScrollTrigger.create({
   trigger:stage,
   start:"top 75%",
   end:"bottom 88%",
   invalidateOnRefresh:true,
   onEnter:()=>{active=true;metrics=measure()},
   onEnterBack:()=>{active=true;metrics=measure()},
   onUpdate:self=>{
    targetP=self.progress;
    targetOpen=targetP>=.90?1:clamp((targetP-.86)/.05);
    if(!hasEntered&&targetP>0){hasEntered=true;setEntered(true);curP=targetP}
    if(active||Math.abs(targetP-curP)>.001)kick();
   }
  });

  requestAnimationFrame(()=>{metrics=measure();applyFrame(curP,curOpen)});

  return()=>{
   cancelAnimationFrame(raf);
   io.disconnect();
   st.kill();
   removeEventListener("resize",onResize);
  };
 },[calm,items.length]);

 return(
  <div ref={stageRef} className="journey-stage">
   <ol className="journey journey-with-guide">
    <i className="line" aria-hidden="true"/>
    {items.map((j,i)=>renderCard(j,i,el=>{cardRefs.current[i]=el}))}
   </ol>

   {/* Interactive scroll-synchronized Chibi Kenjaku companion */}
   <div
    ref={moverRef}
    className={`kenjaku-mover ${entered?"is-entered":""} ${calm?"is-calm":""}`}
   >
    <AnimatePresence>
     {waving&&(
      <motion.div
       key="satoru-cloud"
       className="satoru-cloud"
       role="status"
       aria-live="polite"
       initial={calm?false:{opacity:0,scale:.65,y:8}}
       animate={{opacity:1,scale:1,y:0}}
       exit={calm?{opacity:0}:{opacity:0,scale:.8,y:-4}}
       transition={{type:"spring",stiffness:380,damping:22}}
      >
       <svg viewBox="0 0 120 68" className="satoru-cloud-svg" aria-hidden="true">
        <path
         d="M26 48 C14 48, 8 39, 11 30 C13 22, 22 18, 30 20 C35 11, 47 7, 58 11 C66 6, 80 8, 86 17 C96 15, 108 21, 109 31 C111 41, 103 48, 92 48 Z"
         fill="#ffffff"
         stroke="#0b0e16"
         strokeWidth="2.4"
         strokeLinejoin="round"
        />
        <circle cx="42" cy="56" r="4.5" fill="#ffffff" stroke="#0b0e16" strokeWidth="2"/>
        <circle cx="35" cy="63" r="2.6" fill="#ffffff" stroke="#0b0e16" strokeWidth="1.7"/>
       </svg>
       <span className="satoru-cloud-text">satoru</span>
      </motion.div>
     )}
    </AnimatePresence>

    <button
     type="button"
     onClick={handleGreet}
     className={`kenjaku-btn kenjaku-bounce ${entered?"on":""}`}
     aria-label="Greet Kenjaku"
    >
     <KenjakuChibi
      pose={charState.pose}
      expression={charState.expr}
      facing={charState.facing}
      front={charState.front}
      openAmt={charState.openAmt}
      hairSway={charState.sway}
      runPhase={charState.runPhase}
      waving={waving}
     />
    </button>
   </div>

   {/* Final Easter egg reveal panel */}
   <div
    ref={finaleRef}
    className={`sorcerer-finale ${finaleRevealed?"is-revealed":""}`}
   >
    <div className="sorcerer-finale-inner">
     <span className="font-mono text-xs tracking-widest text-cyan/80 uppercase">
      Cursed Seal // Unlocked
     </span>
     <motion.p
      className="sorcerer-quote"
      initial={calm?false:{opacity:0,y:14}}
      animate={finaleRevealed?{opacity:1,y:0}:{opacity:0,y:14}}
      transition={{duration:.65,ease:"easeOut"}}
     >
      Well, well... You've made it this far, Sorcerer.
     </motion.p>
     <motion.p
      className="sorcerer-subquote"
      initial={calm?false:{opacity:0,y:12}}
      animate={finaleRevealed?{opacity:1,y:0}:{opacity:0,y:12}}
      transition={{duration:.65,delay:calm?0:.18,ease:"easeOut"}}
     >
      Perhaps we should create something together.
     </motion.p>
     <motion.div
      className="mt-6"
      initial={calm?false:{opacity:0,y:10}}
      animate={finaleRevealed?{opacity:1,y:0}:{opacity:0,y:10}}
      transition={{duration:.55,delay:calm?0:.34,ease:"easeOut"}}
     >
      <Btn href="#contact">CONNECT WITH THE SORCERER</Btn>
     </motion.div>
    </div>
   </div>
  </div>
 );
}
