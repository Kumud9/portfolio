// Fill these in. Empty links show as disabled buttons.
export const links={email:"wckumud9@gmail.com",github:"https://github.com/Kumud9",linkedin:"https://www.linkedin.com/in/kumud-chouhan-842402321/",resume:"/resume.pdf"}; // resume: put file in /public, use "/resume.pdf"
export const skills={Programming:["Java","Python","JavaScript","SQL"],Frontend:["HTML","CSS","React"],Backend:["Node.js","Express.js"],Database:["MongoDB","MySQL","Redis"],"Core CS":["DSA","OOP","DBMS","OS","Computer Networks"],"AI/ML":["Machine Learning","Python-based ML"]};
export const about={Java:"A class-based, object-oriented language.",Python:"A general-purpose language common in ML.",JavaScript:"The language of the web, in browser and server.",SQL:"Querying relational data.",HTML:"Structure of web pages.",CSS:"Layout and styling.",React:"Component-based UI library.","Node.js":"Server-side JavaScript runtime.","Express.js":"Minimal web framework for Node.",MongoDB:"Document database.",MySQL:"Relational database.",Redis:"In-memory data store, often used for caching.",DSA:"Data structures and algorithms.",OOP:"Designing with objects.",DBMS:"How databases store and manage data.",OS:"Processes, memory and scheduling.","Computer Networks":"How machines communicate.","Machine Learning":"Models that learn from data.","Python-based ML":"Building ML workflows in Python."};
const s=t=>t.split(",");
export const projects=[
{
 slug:"optiapi",
 name:"OptiAPI",
 image:"/projects/optiapi.png",
 text:"Intelligent AI API gateway designed to optimize API requests, cut latency with caching, and ensure reliability through failover.",
 details:[
  "OptiAPI is a full-stack intelligent AI API gateway engineered to sit between client applications and upstream LLM/AI providers. Instead of coupling application code directly to a single provider endpoint, requests flow through a unified gateway layer built with Node.js and Express.",
  "To minimize redundant upstream calls and lower response latency, the gateway integrates Redis for fast response caching and request deduplication. When identical or near-duplicate prompts arrive concurrently, cached results or coalesced responses are served without hitting upstream rate limits unnecessarily.",
  "For fault tolerance and asynchronous telemetry, OptiAPI uses RabbitMQ message queues alongside MongoDB persistence, supporting provider failover so workloads degrade gracefully if an upstream AI provider stalls or errors out."
 ],
 highlights:[
  "Redis-backed caching and request deduplication layer to reduce duplicate upstream AI calls",
  "Automatic multi-provider failover routing for higher API reliability",
  "Asynchronous event & usage logging pipeline powered by RabbitMQ and MongoDB",
  "React dashboard for inspecting API traffic, cache hits, and gateway behavior"
 ],
 stack:s("React,Node.js,Express,MongoDB,Redis,RabbitMQ"),
 github:"https://github.com/Kumud9/OptiAPI-AI",
 demo:"https://optiapi-frontend.onrender.com/",
 bg:"repeating-linear-gradient(90deg,#287BFF33 0 2px,transparent 2px 28px)"
},
{
 slug:"parkspot",
 name:"ParkSpot",
 image:"/projects/parkspot.png",
 text:"AI-powered parking management platform streamlining discovery, reservations, payments, and live operational control.",
 details:[
  "ParkSpot is an end-to-end smart parking platform built on the MERN stack combined with Python ML services. Drivers can discover nearby parking locations on an interactive Mapbox interface, check availability, and reserve spots ahead of arrival.",
  "The platform incorporates Scikit-learn and Gemini-assisted intelligence to support smarter occupancy insights and user assistance, while Razorpay handles seamless reservation checkout and payment verification.",
  "Operators get a unified view of slot utilization, bookings, and operational management so urban parking spaces run with less manual friction."
 ],
 highlights:[
  "Interactive location search and spatial parking discovery integrated with Mapbox",
  "End-to-end reservation and checkout flow powered by Razorpay",
  "Python & Scikit-learn modeling paired with Gemini capabilities for smart assistance",
  "MERN full-stack architecture supporting both drivers and lot operations"
 ],
 stack:s("MERN,Python,Scikit-learn,Gemini,Razorpay,Mapbox"),
 github:"https://github.com/Kumud9/ParkSpot",
 demo:"https://parkspot-frontend.onrender.com/",
 bg:"linear-gradient(#74D9FF33 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,#74D9FF33 1px,transparent 1px) 0 0/32px 32px"
},
{
 slug:"edualert",
 name:"EduAlert",
 image:"/projects/edualert.png",
 text:"Student monitoring and early-warning platform for spotting academic performance and attendance risks early.",
 details:[
  "EduAlert is an academic early-warning system designed to help educators identify students who may be falling behind before end-of-term exams. Attendance records and performance indicators are aggregated in MongoDB and surfaced through a React interface.",
  "A Python and FastAPI machine learning service analyzes historical attendance and assessment patterns to flag at-risk trends early, enabling timely mentoring and academic intervention.",
  "Built with clear separation between the Express/MongoDB application tier and the FastAPI ML inference service."
 ],
 highlights:[
  "FastAPI microservice running Python machine learning risk-detection models",
  "Early-warning tracking across attendance and academic progress metrics",
  "React dashboard designed for quick identification of intervention priorities",
  "Structured Express and MongoDB backend for student records and alerts"
 ],
 stack:s("React,Express,MongoDB,Python,FastAPI,Machine Learning"),
 github:"",
 demo:"",
 bg:"repeating-radial-gradient(circle at 80% 100%,#795BFF44 0 2px,transparent 2px 24px)"
},
{
 slug:"vogue-vista",
 name:"Vogue Vista",
 image:"/projects/voguevista.png",
 text:"AI-powered virtual fashion & styling platform for outfit discovery, digital wardrobe management, and personalised recommendations.",
 details:[
  "Vogue Vista is an AI-powered virtual fashion and styling platform that helps users discover outfits, organize their digital wardrobe, and receive personalised styling recommendations based on occasion, weather, favourite colours, and body shape.",
  "Built with a three-tier architecture: a responsive React, Vite, and Tailwind CSS frontend (with Framer Motion and GSAP) communicating via Axios with a Node.js and Express API secured by JWT authentication, bcrypt, and cloud image storage.",
  "On the data and intelligence layer, MongoDB Atlas stores users, wardrobe items, outfits, wishlists, and recommendation history while a dedicated Python FastAPI microservice powers style, body-shape, and OpenCV/Pillow dominant-colour analysis alongside Scikit-learn outfit recommendations."
 ],
 highlights:[
  "AI Stylist Assistant recommending outfits by occasion, weather, season, colour, and body shape",
  "Virtual Wardrobe manager with uploads and filtering by category, season, colour, and occasion",
  "Colour Palette & style analysis powered by Python, FastAPI, OpenCV, Pillow, and Scikit-learn",
  "Smart outfit search, wishlists, JWT authentication, and cloud image storage support"
 ],
 stack:s("React,Tailwind,Node.js,Express,MongoDB,FastAPI,Python"),
 github:"https://github.com/mahikaaaa12/Vogue-Vista",
 demo:"https://vogue-vista-frontend.onrender.com/",
 bg:"linear-gradient(120deg,#795BFF55,transparent 40%,#287BFF44)"
}
];
export const journey=[
{tag:"EDUCATION",title:"B.Tech in AI & Machine Learning",date:"Aug 2024 – Present",text:"Parul University of Engineering and Technology, Vadodara.",stat:{value:"8.6",label:"CGPA"}},
{tag:"LEETCODE",title:"Problem solving",text:"Solved in Java and Python across arrays, strings, recursion, binary search, two-pointer techniques and tree traversal.",stat:{value:"450+",label:"problems solved"}},
{tag:"MILESTONES",title:"Shipped full-stack and AI projects",text:"OptiAPI, ParkSpot, EduAlert and Vogue Vista.",stat:{value:"4",label:"projects"}}];
// Add years and details for each entry; empty fields are hidden.
