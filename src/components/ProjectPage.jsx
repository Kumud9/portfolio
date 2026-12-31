import {useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {ArrowLeft,ArrowRight,ExternalLink,Github} from "lucide-react";
import {projects} from "../data";
import {Btn} from "./ui";

export default function ProjectPage({slug,onBack,onSelect}){
 const calm=useReducedMotion();
 const idx=projects.findIndex(p=>p.slug===slug);
 const safeIdx=idx>=0?idx:0;
 const project=projects[safeIdx];
 const prev=projects[(safeIdx-1+projects.length)%projects.length];
 const next=projects[(safeIdx+1)%projects.length];
 const [imgErr,setImgErr]=useState(false);

 return (
  <motion.article
   className="project-page"
   initial={calm?false:{opacity:0,y:12}}
   animate={{opacity:1,y:0}}
   transition={{duration:.38,ease:"easeOut"}}
  >
   <div className="max-w-5xl mx-auto px-5 pt-28 pb-24">
    <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
     <button type="button" onClick={onBack} className="btn bg-navy/80">
      <ArrowLeft size={16}/> Back to Projects
     </button>
     <span className="font-mono text-xs tracking-widest text-cyan/80 uppercase">
      Project Dossier // 0{safeIdx+1} of 0{projects.length}
     </span>
    </div>

    <header className="mb-10">
     <h1 className="font-head text-4xl md:text-6xl font-bold tracking-tight text-ink mb-4">
      {project.name}
     </h1>
     <p className="text-lg md:text-xl text-ink/75 max-w-3xl leading-relaxed mb-7">
      {project.text}
     </p>
     <div className="flex flex-wrap gap-3">
      <Btn href={project.github}>
       <Github size={16}/> {project.github?"GitHub Repository":"GitHub Link Pending"}
      </Btn>
      <Btn href={project.demo}>
       <ExternalLink size={16}/> {project.demo?"Live Demo":"Live Link Pending"}
      </Btn>
     </div>
    </header>

    <div className="project-hero-frame mb-12" style={{background:project.bg}}>
     {!imgErr&&project.image?(
      <img
       src={project.image}
       alt={`${project.name} preview`}
       className="w-full h-full object-cover"
       onError={()=>setImgErr(true)}
      />
     ):(
      <div className="grid place-items-center h-full p-8 text-center">
       <span className="font-head text-2xl text-ink/70">{project.name}</span>
      </div>
     )}
    </div>

    <div className="grid md:grid-cols-3 gap-8 items-start">
     <div className="md:col-span-2 space-y-8">
      <div>
       <h2 className="text-2xl md:text-3xl font-bold mb-4">Overview &amp; Architecture</h2>
       <div className="space-y-4 text-ink/80 leading-relaxed text-base md:text-lg">
        {(project.details||[project.text]).map((para,i)=><p key={i}>{para}</p>)}
       </div>
      </div>

      {project.highlights?.length>0&&(
       <div>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Key Highlights</h2>
        <ul className="space-y-3">
         {project.highlights.map(item=>(
          <li key={item} className="flex items-start gap-3 text-ink/80 leading-relaxed">
           <span className="mt-2 w-2 h-2 rounded-full bg-cyan shrink-0 shadow-[0_0_10px_#74D9FF]"/>
           <span>{item}</span>
          </li>
         ))}
        </ul>
       </div>
      )}
     </div>

     <aside className="space-y-6">
      <div className="jcard">
       <span className="font-mono text-xs text-cyan tracking-widest uppercase">Tech Stack</span>
       {project.stack?.length>0?(
        <ul className="flex flex-wrap gap-2 mt-4 font-mono text-xs text-cyan">
         {project.stack.map(tech=>(
          <li key={tech} className="border border-cyan/30 bg-void/60 rounded-lg px-2.5 py-1">
           {tech}
          </li>
         ))}
        </ul>
       ):(
        <p className="mt-3 text-sm text-ink/60">Stack details coming soon.</p>
       )}
      </div>

      <div className="jcard">
       <span className="font-mono text-xs text-cyan tracking-widest uppercase">Links</span>
       <div className="flex flex-col gap-3 mt-4">
        <Btn href={project.github}>
         <Github size={16}/> {project.github?"View on GitHub":"GitHub Unavailable"}
        </Btn>
        <Btn href={project.demo}>
         <ExternalLink size={16}/> {project.demo?"Open Live Site":"Live Site Unavailable"}
        </Btn>
       </div>
      </div>
     </aside>
    </div>

    <nav className="mt-16 pt-8 border-t border-blue/25 flex flex-wrap items-center justify-between gap-4" aria-label="Project navigation">
     <a
      href={`?project=${prev.slug}`}
      onClick={e=>{e.preventDefault();setImgErr(false);onSelect(prev.slug)}}
      className="btn"
     >
      <ArrowLeft size={16}/> {prev.name}
     </a>
     <a
      href={`?project=${next.slug}`}
      onClick={e=>{e.preventDefault();setImgErr(false);onSelect(next.slug)}}
      className="btn"
     >
      {next.name} <ArrowRight size={16}/>
     </a>
    </nav>
   </div>
  </motion.article>
 );
}
