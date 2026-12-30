import {useRef} from "react";
export function Btn({href,children,download}){const r=useRef();
 const move=e=>{if(!href||matchMedia("(prefers-reduced-motion:reduce),(pointer:coarse)").matches)return;const b=r.current.getBoundingClientRect();r.current.style.transform=`translate(${(e.clientX-b.x-b.width/2)*.2}px,${(e.clientY-b.y-b.height/2)*.3}px)`};
 return <a ref={r} className="btn" href={href||undefined} download={download} target={href&&!/^[#/]|^mailto/.test(href)?"_blank":undefined} rel="noreferrer" aria-disabled={!href} title={href?undefined:"Link not added yet"} onMouseMove={move} onMouseLeave={()=>r.current.style.transform=""}>{children}</a>}
