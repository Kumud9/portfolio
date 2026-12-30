import {Canvas,useFrame} from "@react-three/fiber";import {useMemo,useRef} from "react";
function Dust(){const g=useRef();const pts=useMemo(()=>Float32Array.from({length:900},()=>(Math.random()-.5)*12),[]);
 useFrame((_,d)=>{g.current.rotation.y+=d*.03;g.current.rotation.z+=d*.01});
 return <points ref={g}><bufferGeometry><bufferAttribute attach="attributes-position" array={pts} count={300} itemSize={3}/></bufferGeometry><pointsMaterial size={.035} color="#74D9FF" transparent opacity={.8}/></points>}
export default function Scene(){return <Canvas dpr={[1,1.5]} camera={{position:[0,0,5]}} aria-hidden="true"><Dust/></Canvas>}
