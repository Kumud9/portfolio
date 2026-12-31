import {motion,useReducedMotion} from "framer-motion";import Mirror from "../components/Mirror";import {useState} from "react";import {journey,links} from "../data";import {Btn} from "../components/ui";import Ignite from "../components/Ignite";import KenjakuGuide from "../components/KenjakuGuide";import ContactFire from "../components/ContactFire";
export function About(){return <Ignite><section id="about" className="grid md:grid-cols-2 gap-10 items-center"><div>
 <h2>The sorcerer profile</h2>
 <p className="about-p">I’m Kumud Chouhan, a B.Tech Artificial Intelligence and Machine Learning student at Parul University, interested in software engineering, backend systems, AI and full-stack development.</p>
 <p className="about-p dim">Currently learning: backend architecture, data structures and applied machine learning.</p>
 <div className="flex flex-wrap gap-8 my-7">{[["8.6","CGPA"],["450+","LeetCode problems"],["4","Projects"]].map(([v,l])=><div key={l} className="plain-stat"><strong>{v}</strong><span>{l}</span></div>)}</div>
 <div className="flex gap-3"><Btn href={links.github}>GitHub</Btn><Btn href={links.linkedin}>LinkedIn</Btn></div></div>
 <Mirror/></section></Ignite>}
export function Journey(){const calm=useReducedMotion();return <section id="journey"><h2>The path of a sorcerer</h2>
 <p className="kenjaku-hint"><span className="kenjaku-hint-dot" aria-hidden="true"/>Tap on Kenjaku to greet</p>
 <KenjakuGuide items={journey} renderCard={(j,i,refCb)=><motion.li key={j.tag} className={"jitem "+(i%2?"right":"left")} initial={calm?false:{opacity:0,x:i%2?60:-60}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7,ease:"easeOut"}}>
  <span className="node" aria-hidden="true"/><article ref={refCb} className="jcard"><div className="flex items-center justify-between gap-3"><span className="font-mono text-xs text-cyan">{j.tag}</span>{j.date&&<span className="font-mono text-xs text-ink/50">{j.date}</span>}</div>
   <h3>{j.title}</h3><p>{j.text}</p>{j.stat&&<div className="jstat"><strong>{j.stat.value}</strong><span>{j.stat.label}</span></div>}</article></motion.li>}/></section>}
export const Contact=()=><section id="contact" className="contact-section text-center">
 <img src="sukuna-contact.jpg" alt="" aria-hidden="true" className="contact-bg"/>
 <div className="contact-shade" aria-hidden="true"/>
 <ContactFire/>
 <div className="contact-inner max-w-6xl mx-auto px-5">
  <h2>READY TO BUILD SOMETHING LIMITLESS?</h2>
  <p className="mb-10 text-ink/85">Have an interesting problem to solve? Let’s connect.</p>
  <div className="contact-actions">
   <div className="contact-btn-row"><Btn href={links.email&&"mailto:"+links.email}>Email</Btn><Btn href={links.github}>GitHub</Btn><Btn href={links.linkedin}>LinkedIn</Btn><Btn href={links.resume} download>Download resume</Btn></div>
  </div>
 </div>
</section>;
