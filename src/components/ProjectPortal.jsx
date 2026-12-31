import {createPortal} from "react-dom";
import {motion} from "framer-motion";
import {projects} from "../data";

/**
 * Centered translucent 3D card overlay: holds steadily in the center,
 * then rotates 360deg before transitioning into ProjectPage.
 */
export default function ProjectPortal({slug}){
 const idx=projects.findIndex(p=>p.slug===slug);
 if(idx<0)return null;
 const project=projects[idx];

 return createPortal(
  <motion.div
   className="project-portal"
   aria-hidden="true"
   initial={{opacity:0}}
   animate={{opacity:[0,1,1,0]}}
   transition={{duration:3.1,times:[0,.09,.91,1],ease:"easeInOut"}}
  >
   <motion.div
    className="project-portal-card"
    initial={{scale:.78,rotateY:0,rotateX:6,opacity:0}}
    animate={{
     scale:[.78,1,1.03,1.05,1.05,1.16],
     rotateY:[0,0,0,180,360,360],
     rotateX:[6,0,0,0,0,0],
     opacity:[0,1,1,1,1,0]
    }}
    transition={{
     duration:3.1,
     times:[0,.10,.60,.75,.90,1],
     ease:"easeInOut"
    }}
   >
    {/* Front transparent glass face */}
    <div className="project-portal-face project-portal-front">
     <div className="project-portal-sheen" aria-hidden="true"/>
     <div className="project-thumb" style={{background:project.bg}}>
      <img src={project.image} alt=""/>
      <span className="project-idx">0{idx+1}</span>
     </div>
     <div className="project-body">
      <h3 className="project-name">{project.name}</h3>
      <p className="project-desc">{project.text}</p>
      <div className="project-stack">
       {project.stack.length>0
        ?project.stack.map(t=><span key={t} className="project-tag">{t}</span>)
        :<span className="project-tag">Details soon</span>}
      </div>
     </div>
    </div>

    {/* Back transparent glass face seen mid-rotation */}
    <div className="project-portal-face project-portal-back">
     <div className="project-portal-sheen" aria-hidden="true"/>
     <div className="project-portal-seal"/>
     <span className="font-mono text-xs tracking-widest text-cyan uppercase">
      0{idx+1} // Project Dossier
     </span>
     <strong className="font-head text-2xl text-ink mt-2">{project.name}</strong>
    </div>
   </motion.div>
  </motion.div>,
  document.body
 );
}
