import {Canvas,useFrame,useThree} from "@react-three/fiber";import {useMemo,useRef} from "react";import * as THREE from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const r=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
const canvas=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
const grain=()=>canvas(256,256,(g,w,h)=>{g.fillStyle="#6b7383";g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${r(i)>.5?255:0},${r(i)>.5?255:0},${r(i)>.5?255:0},${.04+r(i+1)*.08})`;g.fillRect(r(i+2)*w,r(i+3)*h,1+r(i+4)*2,1+r(i+5)*2)}});
const iris=()=>canvas(256,256,(g)=>{g.beginPath();g.arc(128,128,126,0,7);g.clip();const d=g.createRadialGradient(128,128,10,128,128,126);d.addColorStop(0,"#0a2a7a");d.addColorStop(.45,"#287BFF");d.addColorStop(.85,"#74D9FF");d.addColorStop(1,"#05204f");g.fillStyle=d;g.fillRect(0,0,256,256);
 for(let i=0;i<140;i++){const a=i/140*6.283;g.strokeStyle=`rgba(${r(i)>.5?234:5},${r(i)>.5?245:20},255,${.25+r(i+9)*.4})`;g.lineWidth=1+r(i+3)*2;g.beginPath();g.moveTo(128+Math.cos(a)*40,128+Math.sin(a)*40);g.lineTo(128+Math.cos(a)*(90+r(i+5)*30),128+Math.sin(a)*(90+r(i+5)*30));g.stroke()}
 g.strokeStyle="#03102e";g.lineWidth=14;g.beginPath();g.arc(128,128,120,0,7);g.stroke();g.fillStyle="#020611";g.beginPath();g.arc(128,128,36,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(100,98,11,0,7);g.fill()});
const sclera=()=>canvas(256,256,(g,w,h)=>{g.fillStyle="#EAF5FF";g.fillRect(0,0,w,h);for(let i=0;i<26;i++){g.strokeStyle=`rgba(190,70,80,${.1+r(i)*.15})`;g.lineWidth=1;g.beginPath();let x=r(i+1)<.5?0:w,y=r(i+2)*h;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(w/2-x)*.18+(r(i*7+k)-.5)*18;y+=(h/2-y)*.18+(r(i*5+k)-.5)*18;g.lineTo(x,y)}g.stroke()}});
const layout=f=>Array.from({length:9},(_,k)=>{const n=f*9+k,w=.1+r(n+9)*.12;return{u:((k%3)-1)*.3+(r(n)-.5)*.05,v:(1-Math.floor(k/3))*.3+(r(n+4)-.5)*.05,w,h:w*.5,rot:(r(n+7)-.5)*.3,lid:-(.85+r(n+20)*.35),ph:r(n+30)*20,d:w*.32}});
const inkTex=eyes=>canvas(1024,1024,(g)=>{g.clearRect(0,0,1024,1024);for(const e of eyes){const A=e.w*1024*.5*1.1,B=e.h*1024*.5*1.15;g.save();g.translate((e.u+.5)*1024,(.5-e.v)*1024);g.rotate(-e.rot);g.fillStyle="#1d2129";g.beginPath();g.moveTo(-A,0);g.bezierCurveTo(-A*.5,-B*1.9,A*.5,-B*1.9,A,0);g.bezierCurveTo(A*.5,B*1.9,-A*.5,B*1.9,-A,0);g.fill();g.restore()}});
// pinch a unit sphere/torus into an almond with pointed corners
const pinch=(g,both)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=Math.min(1,Math.abs(p.getX(i))),f=Math.sqrt(1-x*x);p.setY(i,p.getY(i)*f);if(both)p.setZ(i,p.getZ(i)*f)}g.computeVertexNormals();return g};
const G={sc:pinch(new THREE.SphereGeometry(1,40,24),0),cap:pinch(new THREE.SphereGeometry(1,40,12,0,6.283,0,1.5708),0),rim:pinch(new THREE.TorusGeometry(1,.07,10,48),0)};
function Eye({e,m}){const iri=useRef(),up=useRef(),lo=useRef(),{w,h,d}=e,A=w/2,B=h/2;
 useFrame(({clock})=>{const t=clock.elapsedTime,lx=Math.max(-.75,Math.min(.75,Math.sin(t*.7+e.ph)*.6+Math.sin(t*1.9+e.ph*2)*.25)),ly=Math.sin(t*.5+e.ph*3)*.35,x=lx*A*.5,y=ly*B*.4,n=Math.max(0,1-(x/A)**2-(y/B)**2);
  iri.current.position.set(x,y,-d*.3+d*Math.sqrt(n)+.002);iri.current.rotation.set(-y/B*.8,x/A*.8,0);
  const ph=(t+e.ph)%6,b=ph<.3?Math.sin(ph/.3*Math.PI):0;up.current.rotation.x=e.lid+b*(1.55-e.lid);lo.current.rotation.x=1.2-b*.6});
 return <group position={[e.u,e.v,.001]} rotation={[0,0,e.rot]}>
  <mesh geometry={G.sc} position={[0,0,-d*.3]} scale={[A,B,d]} material={m.sclera}/>
  <mesh ref={iri} material={m.iris}><circleGeometry args={[B*.82,32]}/></mesh>
  <group ref={up} position={[0,0,-d*.3]}><mesh geometry={G.cap} scale={[A*1.1,B*1.18,d*1.2]} material={m.lid}/><mesh geometry={G.rim} rotation={[1.5708,0,0]} scale={[A*1.1,d*1.2,B*1.18]} material={m.rim}/></group>
  <group ref={lo} position={[0,0,-d*.3]}><mesh geometry={G.cap} rotation={[3.1416,0,0]} scale={[A*1.08,B*1.14,d*1.14]} material={m.lid}/></group></group>}
const FACES=[[0,0,0],[0,Math.PI,0],[0,Math.PI/2,0],[0,-Math.PI/2,0],[-Math.PI/2,0,0],[Math.PI/2,0,0]];
function Cube({spin}){const g=useRef();
 const geo=useMemo(()=>new RoundedBoxGeometry(1,1,1,6,.05),[]);
 const m=useMemo(()=>{const gr=grain();gr.wrapS=gr.wrapT=THREE.RepeatWrapping;return{body:new THREE.MeshStandardMaterial({map:gr,bumpMap:gr,bumpScale:2,roughness:.75,color:"#d5dae4"}),
  sclera:new THREE.MeshStandardMaterial({map:sclera(),roughness:.25,emissive:"#9fd4ff",emissiveIntensity:.08}),
  iris:new THREE.MeshStandardMaterial({map:iris(),emissiveMap:iris(),emissive:"#fff",emissiveIntensity:.9,transparent:true,roughness:.3}),
  lid:new THREE.MeshStandardMaterial({map:gr,bumpMap:gr,bumpScale:2,color:"#c3c9d6",roughness:.7,side:THREE.DoubleSide}),rim:new THREE.MeshStandardMaterial({color:"#05070D",roughness:.6})}},[]);
 const faces=useMemo(()=>FACES.map((_,f)=>{const eyes=layout(f);return{eyes,ink:new THREE.MeshStandardMaterial({map:inkTex(eyes),transparent:true,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2})}}),[]);
 useFrame(()=>{const s=spin.current;g.current.rotation.set(s.rx,s.ry,0);g.current.scale.setScalar(s.s)});
 return <group ref={g}><mesh geometry={geo} material={m.body}/>
  {FACES.map((rot,f)=><group key={f} rotation={rot}><group position={[0,0,.5]}>
   <mesh material={faces[f].ink}><planeGeometry args={[.97,.97]}/></mesh>{faces[f].eyes.map((e,k)=><Eye key={k} e={e} m={m}/>)}</group></group>)}</group>}
function Rig(){const {camera,size}=useThree();camera.position.z=Math.max(3.4,3.4/(size.width/size.height));camera.updateProjectionMatrix();return null}
export default function Cube3D({spin}){return <Canvas className="cube-canvas" dpr={[1,2]} camera={{fov:38,position:[0,0,3.4]}} aria-hidden="true"><Rig/>
 <ambientLight intensity={1}/><directionalLight position={[3,4,5]} intensity={2.4}/><pointLight position={[-3,-1,2]} intensity={9} color="#74D9FF"/><pointLight position={[2,-3,-2]} intensity={4} color="#287BFF"/><Cube spin={spin}/></Canvas>}
