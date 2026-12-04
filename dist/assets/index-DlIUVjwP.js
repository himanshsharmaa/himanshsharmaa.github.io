var fe=Object.defineProperty;var ge=(s,t,a)=>t in s?fe(s,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):s[t]=a;var q=(s,t,a)=>ge(s,typeof t!="symbol"?t+"":t,a);import{r as o,j as e,b as be,R as ye}from"./vendor-react-7E34HLIl.js";import{m as U,L as we}from"./vendor-motion-oZfgM-D7.js";import{u as se,V as y,C as W,a as P,M as j,T as Ae,S as je,N as Ne,b as J,R as Ce,D as z,B as _,L as K,c as X,A as D,d as ae,e as H,f as re,g as Se,E as Fe,h as Ee,i as Me}from"./vendor-three-mGCf_2fr.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=a(i);fetch(i.href,r)}})();function Te({reducedMotion:s,onComplete:t}){const[a,n]=o.useState(s?"done":"scan");return o.useEffect(()=>{if(s){t();return}const i=window.setTimeout(()=>n("iris"),520),r=window.setTimeout(()=>{n("done"),t()},1050);return()=>{window.clearTimeout(i),window.clearTimeout(r)}},[s,t]),a==="done"?null:e.jsxs(U.div,{"aria-hidden":"true",initial:{clipPath:"circle(150% at 50% 50%)",opacity:1},animate:a==="iris"?{clipPath:"circle(0% at 50% 50%)",opacity:0}:{clipPath:"circle(150% at 50% 50%)",opacity:1},transition:{duration:.52,ease:[.22,1,.36,1]},className:"fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050608] pointer-events-none select-none",children:[e.jsxs("div",{className:"relative flex items-center justify-center w-36 h-36",children:[e.jsx("span",{className:"absolute inset-0 rounded-full border border-white/10"}),e.jsx("span",{className:"absolute inset-4 rounded-full border border-white/15 animate-[spin_6s_linear_infinite] border-t-white/60"}),e.jsx("span",{className:"absolute inset-9 rounded-full border border-white/10"}),e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#F8FAFC]"})]}),e.jsx("div",{className:"mt-6 tabular-mono text-xs uppercase text-[#94A3B8]",children:"SYS // ORBITAL TELEMETRY LOCK"})]})}const Le=s=>(s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Re(s,t,a=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Le(s),size:24,node:t,...a.length>0?{aliases:a}:{}}}const Ie=s=>{let t="",a=!1;for(const n of s){if(n==="-"||n==="_"||n<=" "){a=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=a?n.toUpperCase():n,a=!1}return t},Pe=s=>{const t=Ie(s);return t.charAt(0).toUpperCase()+t.slice(1)},$=(...s)=>{const t=new Set;for(const a of s)if(typeof a=="string")for(const n of a.split(/\s+/))n&&t.add(n);return[...t].join(" ")},I={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function V(s){return s!=null}function ke(s,t={}){var v,h;const a=t.attributeNames??{},n=m=>a[m]??m,i=s.size??s.width??I.width,r=s.size??s.height??I.height,l=((v=s.aliases)==null?void 0:v.filter(m=>typeof m=="string"&&m.trim()!=="").map(m=>`lucide-${m}`))??[],d=[...s.name?[`lucide-${s.name}`]:[],...l],u=((h=t.className)==null?void 0:h.split(" ").filter(Boolean))??[],x=t.includeDefaultClasses===!1?$(...u):$("lucide",...d,...u);let c=t.strokeWidth??I["stroke-width"];if(t.absoluteStrokeWidth){const m=Number(c)*Number(s.size??s.width??I.width)/Number(t.size??t.width??I.width);Number.isFinite(m)&&(c=m)}return["svg",{...Object.entries(I).reduce((m,[b,f])=>(m[n(b)]=f,m),{}),..."color"in t&&t.color&&{[n("stroke")]:t.color},..."size"in t&&V(t.size)&&{[n("width")]:t.size,[n("height")]:t.size},..."width"in t&&V(t.width)&&{[n("width")]:t.width},..."height"in t&&V(t.height)&&{[n("height")]:t.height},[n("stroke-width")]:c,...x&&{[n("class")]:x},[n("viewBox")]:`0 0 ${i} ${r}`,...t.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},s.node.map(m=>{const[b,f,g]=m,A=t.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...f}:f;return g?[b,A,g]:[b,A]})]}function Oe(s,t={}){return ke(s,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const Be=s=>{if(s==null||typeof s!="object")return!1;for(const t in s)if(Object.prototype.hasOwnProperty.call(s,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&s[t]!=null)return!0;return!1},De=o.createContext({}),Ue=()=>o.useContext(De),ze=o.forwardRef(({color:s,size:t,width:a,height:n,strokeWidth:i,absoluteStrokeWidth:r,nonScalingStroke:l,className:d="",children:u,iconNode:x=[],icon:c={node:x,aliases:[],size:24},...p},v)=>{const{size:h=24,strokeWidth:m=2,absoluteStrokeWidth:b=!1,nonScalingStroke:f=!1,color:g="currentColor",className:A=""}=Ue()??{},N=!!u||Be(p),[C,S,F=[]]=Oe(c,{color:s??g,width:a??t??h,height:n??t??h,strokeWidth:i??m,absoluteStrokeWidth:r??b,nonScalingStroke:l??f,className:$(A,d),hasA11yProp:N,attributes:p});return o.createElement(C,{ref:v,...S},[...F.map(([E,R])=>o.createElement(E,R)),...Array.isArray(u)?u:[u]])});function T(s,t=[],a=[]){const n=typeof s=="string"?Re(s,t,a):s,i=o.forwardRef(({className:r,...l},d)=>o.createElement(ze,{ref:d,icon:n,className:r,...l}));return n.name&&(i.displayName=Pe(n.name)),i}const ne={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};ne.node;const _e=T(ne),oe={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};oe.node;const O=T(oe),ie={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};ie.node;const le=T(ie),ce={name:"command",size:24,node:[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]]};ce.node;const Ge=T(ce),de={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};de.node;const ue=T(de),me={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};me.node;const He=T(me),pe={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};pe.node;const Ve=T(pe),xe={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};xe.node;const We=T(xe),M=[{index:0,code:"01",label:"EARTH",telemetry:"SECTOR 01 // LEO 408 KM",progress:0,anchorId:"earth",coordinate:"28.6139° N · 77.2090° E"},{index:1,code:"02",label:"NEBULA",telemetry:"SECTOR 02 // ORION DRIFT",progress:.25,anchorId:"nebula",coordinate:"CAPABILITIES // TELEMETRY"},{index:2,code:"03",label:"SATURN",telemetry:"SECTOR 03 // RING PLANE 26.7°",progress:.5,anchorId:"saturn",coordinate:"SELECTED WORK // 4 PAYLOADS"},{index:3,code:"04",label:"MARS",telemetry:"SECTOR 04 // TRANSFER ORBIT",progress:.74,anchorId:"mars",coordinate:"FLIGHT LOG // STACK MATRIX"},{index:4,code:"05",label:"COMMS",telemetry:"SECTOR 05 // EVENT HORIZON",progress:.94,anchorId:"comms",coordinate:"SIGNAL // DIRECT UPLINK"}],w={name:"Himansh Sharma",role:"Full-Stack & AI Developer",status:"AVAILABLE",heroBio:"I build practical digital products combining full-stack systems, computer vision pipelines, and applied LLM engineering—shaped until they feel clear, fast, and reliable.",aboutBio:"My work spans applied AI/ML pipelines, YOLOv8 model optimization, conversational LLM systems, full-stack FastAPI/React applications, and high-retention media leadership.",resumeUrl:"/Resume.pdf",email:"himanshsharma046@gmail.com",phone:"+91 7678609018",whatsappUrl:"https://wa.me/917678609018?text=Hi%20Himansh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",githubUrl:"https://github.com/himanshsharmaa",linkedinUrl:"https://linkedin.com/in/himanshsharmaa"},$e=[{value:"20%",label:"YOLOV8 LATENCY REDUCTION",note:"Astor AI computer vision pipeline"},{value:"<200ms",label:"AURA VOICE LATENCY",note:"Whisper + Llama 2 + Edge-TTS loop"},{value:"35%",label:"SIMULATED QUERY SPEEDUP",note:"IBM Granite RAG agent (simulated)"},{value:"70%",label:"EXAMIFY ADMIN EFFICIENCY",note:"Automated evaluation workflows"}],Ye=[{code:"01",title:"AI & Computer Vision",subtitle:"// YOLOv8 & OpenCV",summary:"Real-time object detection, facial emotion recognition, and model inference optimization across edge and backend environments.",stack:["YOLOv8","OpenCV","DeepFace","Python"]},{code:"02",title:"LLMs, RAG & Audit Agents",subtitle:"// Llama 2 & IBM Granite",summary:"Conversational retrieval workflows, voice-enabled multimodal assistants, and autonomous database/schema compliance verification agents.",stack:["Llama 2","IBM Granite","DistilBERT","LangChain"]},{code:"03",title:"Full-Stack Web Systems",subtitle:"// FastAPI, React & SQL",summary:"Clean REST architectures pairing Python and PHP backends with structured relational storage in SQLite and MySQL.",stack:["React","FastAPI","PHP","MySQL","SQLite"]},{code:"04",title:"Media Strategy & 3D WebGL",subtitle:"// IKGPTU & Three.js",summary:"Technical campaign production and interactive WebGL interfaces with custom GLSL shaders and disciplined typography.",stack:["Three.js","GLSL","Lenis","Motion Media"]}],Ke=[{id:"aura",name:"AURA",tagline:"VOICE MULTIMODAL COMPANION",year:"2026",problem:"Conventional desktop assistants respond mechanically with high turn latency.",solution:"Integrated Whisper speech recognition, Llama 2 reasoning, Edge-TTS synthesis, and OpenCV + DeepFace emotion cues.",impact:"Sub-200ms response pipeline with conversational tone awareness.",tags:["PYTHON","WHISPER","LLAMA 2","DEEPFACE"],visual:"waveform",status:"PRIVATE REPO",githubUrl:null},{id:"ghost-audit",name:"GHOST AUDIT AGENT",tagline:"AUTONOMOUS COMPLIANCE AGENT",year:"2026",problem:"Manual post-deletion privacy verification across logs and schemas misses silent retention gaps.",solution:"Engineered an autonomous Python compliance agent performing automated SQLite schema parsing and log auditing via Pandas.",impact:"Orchestrate'26 National Competitor autonomous verification system.",tags:["PYTHON","SQLITE","PANDAS","AUDIT LOGS"],visual:"route",status:"ORCHESTRATE'26",githubUrl:null},{id:"sentiment-ai",name:"SENTIMENTAI",tagline:"DUAL NLP ANALYTICS PLATFORM",year:"2025",problem:"Single-stage sentiment heuristics fail on sarcasm while heavy transformers add cold overhead.",solution:"Built a FastAPI + JavaScript web platform executing DistilBERT deep classification alongside VADER lexicon scoring stored in SQLite.",impact:"Real-time dual NLP telemetry dashboard with public source code.",tags:["PYTHON","FASTAPI","DISTILBERT","VADER"],visual:"sphere",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/SentimentAI"},{id:"examify",name:"EXAMIFY",tagline:"70% ADMIN EFFICIENCY",year:"2025",problem:"Manual classroom test scheduling and grading slow down academic coordination.",solution:"Developed an RBAC online examination portal using PHP, MySQL, JavaScript, and Tailwind CSS with automated scoring workflows.",impact:"+70% increase in administrative efficiency for class exams and grading.",tags:["PHP","MYSQL","JAVASCRIPT","TAILWIND"],visual:"chart",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify"}],Q=[{id:"astor-ai",category:"experience",period:"FEB 2026 — JUL 2026",org:"Astor AI",role:"AI Software Intern",mode:"HYBRID",summary:"Engineered real-time computer vision detection workflows and fine-tuned YOLOv8 traffic vulnerability models, reducing inference latency by 20%.",tags:["YOLOV8","OPENCV","PYTHON"]},{id:"keplor-tech",category:"experience",period:"AUG 2025 — JAN 2026",org:"Keplor Tech",role:"Founder / Software Lead",mode:"REMOTE",summary:"Directed product engineering and rapid AI prototyping—shipping modular full-stack tools with strict attention to clarity and reliability.",tags:["REACT","FASTAPI","AI SYSTEMS"]},{id:"gfg-ikgptu",category:"experience",period:"MAY 2025 — MAY 2026",org:"GeeksforGeeks Student Chapter (IKGPTU)",role:"Media Team Head",mode:"CAMPUS",summary:"Led visual campaigns and event outreach across 3 campus hackathons—scaling organic engagement by 45% and supporting 500+ registrations.",tags:["MEDIA LEAD","45% ENGAGEMENT","500+ REG"]},{id:"ibm-edunet",category:"experience",period:"JUL 2025 — AUG 2025",org:"IBM / Edunet Foundation",role:"AI & Cloud Intern",mode:"VIRTUAL",summary:"Architected a conversational agent powered by IBM Granite, reducing query resolution time by 35% in simulated evaluation runs.",tags:["IBM GRANITE","RAG","CLOUD"]},{id:"btech-ptu",category:"education",period:"2024 — EXPECTED JUN 2027",org:"Punjab Technical University (Main Campus)",role:"B.Tech in Computer Science & Engineering",summary:"Focused on distributed systems, algorithms, relational databases, and applied machine learning engineering.",tags:["B.TECH CSE","IKGPTU"]},{id:"diploma-gpn",category:"education",period:"2021 — 2024",org:"Government Polytechnic, Nilokheri",role:"Diploma in Computer Science & Engineering",summary:"Built strong foundations in systems programming (C, Python), full-stack web workflows (PHP, JS), and SQL architecture.",tags:["DIPLOMA CSE","FOUNDATIONS"]},{id:"cert-orchestrate",category:"certifications",period:"OCT 2026",org:"Orchestrate'26",role:"National Competitor — Autonomous Compliance Track",summary:"Built and presented Ghost Data Deletion Audit Agent for automated privacy deletion verification across SQLite schemas and logs.",tags:["NATIONAL TRACK","AGENTIC AI"]},{id:"cert-ibm-ai",category:"certifications",period:"JUL 2025",org:"IBM SkillsBuild / AI",role:"GenAI, RAG, LangChain & LLMs",summary:"Verified training covering prompt engineering, retrieval-augmented generation pipelines, and LLM orchestration.",tags:["GENAI","RAG","LANGCHAIN"]},{id:"cert-ibm-cloud",category:"certifications",period:"JUL 2025",org:"IBM Cloud",role:"Cloud Fundamentals",summary:"Core cloud deployment patterns, container basics, and managed AI service architecture.",tags:["IBM CLOUD","ARCHITECTURE"]},{id:"cert-aws-ml",category:"certifications",period:"FEB 2024",org:"AWS Academy",role:"Machine Learning Foundations",summary:"Applied ML lifecycle covering preprocessing, supervised pipelines, and model evaluation metrics.",tags:["AWS","ML FOUNDATIONS"]},{id:"cert-dics",category:"certifications",period:"JAN 2023",org:"DICS",role:"Programming in C & Python",summary:"Foundational certification in memory-aware C programming and Python algorithmic problem solving.",tags:["C","PYTHON"]}],Xe=[{category:"LANGUAGES & DATABASES",items:["Python","TypeScript","JavaScript","PHP","C","MySQL","SQLite","SQL"]},{category:"AI / ML & COMPUTER VISION",items:["YOLOv8","OpenCV","DeepFace","DistilBERT","VADER","Scikit-learn","Pandas","NumPy"]},{category:"GENERATIVE AI & AGENTS",items:["Llama 2","IBM Granite","Whisper","Edge-TTS","RAG","LangChain","Prompt Engineering"]},{category:"FULL-STACK, WEBGL & CLOUD",items:["React","FastAPI","Three.js / R3F","Tailwind CSS","Git & GitHub","IBM Cloud","AWS"]}];function qe({open:s,onClose:t,onJumpSector:a}){const[n,i]=o.useState(""),[r,l]=o.useState(!1),d=o.useRef(null);o.useEffect(()=>{if(!s){i("");return}const c=window.setTimeout(()=>{var v;(v=d.current)==null||v.focus()},20),p=v=>{v.key==="Escape"&&(v.preventDefault(),t())};return window.addEventListener("keydown",p),()=>{window.clearTimeout(c),window.removeEventListener("keydown",p)}},[s,t]);const u=o.useMemo(()=>[...M.map(p=>({id:`sector-${p.anchorId}`,label:`Warp to ${p.code} ${p.label}`,meta:p.telemetry,perform:()=>{a(p.anchorId),t()}})),{id:"copy-email",label:r?`Copied ${w.email}`:`Copy Email (${w.email})`,meta:"DIRECT SIGNAL",perform:()=>{var p;(p=navigator.clipboard)==null||p.writeText(w.email),l(!0),window.setTimeout(()=>l(!1),1800)}},{id:"open-resume",label:"Open Resume PDF",meta:"RESUME.PDF",perform:()=>{window.open(w.resumeUrl,"_blank","noopener,noreferrer"),t()}},{id:"open-github",label:"Open GitHub Profile",meta:"GITHUB.COM/HIMANSHSHARMAA",perform:()=>{window.open(w.githubUrl,"_blank","noopener,noreferrer"),t()}},{id:"open-linkedin",label:"Open LinkedIn Profile",meta:"LINKEDIN.COM/IN/HIMANSHSHARMAA",perform:()=>{window.open(w.linkedinUrl,"_blank","noopener,noreferrer"),t()}}],[r,t,a]),x=o.useMemo(()=>{const c=n.trim().toLowerCase();return c?u.filter(p=>p.label.toLowerCase().includes(c)||p.meta.toLowerCase().includes(c)):u},[u,n]);return s?e.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"Command palette",className:"fixed inset-0 z-50 flex items-start justify-center pt-[16vh] px-4 bg-black/65 backdrop-blur-sm",onClick:t,children:e.jsxs("div",{className:"w-full max-w-lg hull-glass-strong rounded-lg overflow-hidden",onClick:c=>c.stopPropagation(),children:[e.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 border-b border-white/10",children:[e.jsx(Ve,{className:"w-4 h-4 text-[#94A3B8] shrink-0","aria-hidden":"true"}),e.jsx("input",{ref:d,type:"text",value:n,onChange:c=>i(c.target.value),placeholder:"Jump sector, copy email, or open resume...","aria-label":"Search commands",className:"w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:outline-none"}),e.jsx("button",{type:"button",onClick:t,"aria-label":"Close command palette",className:"p-1 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors",children:e.jsx(We,{className:"w-4 h-4"})})]}),e.jsx("ul",{className:"max-h-72 overflow-y-auto divide-y divide-white/[0.05]",children:x.length===0?e.jsx("li",{className:"px-4 py-6 text-center tabular-mono text-xs text-[#94A3B8]",children:"NO MATCHING TELEMETRY TARGETS"}):x.map(c=>e.jsx("li",{children:e.jsxs("button",{type:"button",onClick:c.perform,className:"w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.05] transition-colors",children:[e.jsxs("span",{className:"text-sm text-[#F8FAFC] flex items-center gap-2",children:[c.id==="copy-email"?r?e.jsx(le,{className:"w-3.5 h-3.5 text-[#F8FAFC]"}):e.jsx(ue,{className:"w-3.5 h-3.5 text-[#94A3B8]"}):c.id==="open-resume"?e.jsx(He,{className:"w-3.5 h-3.5 text-[#94A3B8]"}):e.jsx(O,{className:"w-3.5 h-3.5 text-[#94A3B8]"}),e.jsx("span",{children:c.label})]}),e.jsx("span",{className:"tabular-mono text-xs text-[#94A3B8] shrink-0",children:c.meta})]})},c.id))})]})}):null}function Je({reducedMotion:s}){const[t,a]=o.useState(""),[n,i]=o.useState(""),[r,l]=o.useState(""),[d,u]=o.useState(!1),[x,c]=o.useState(!1),[p,v]=o.useState(null);function h(g){g.currentTarget.querySelectorAll(".spotlight-card").forEach(N=>{const C=N.getBoundingClientRect();N.style.setProperty("--mouse-x",`${g.clientX-C.left}px`),N.style.setProperty("--mouse-y",`${g.clientY-C.top}px`)})}function m(){var g;(g=navigator.clipboard)==null||g.writeText(w.email),u(!0),window.setTimeout(()=>u(!1),2e3)}function b(g){g.preventDefault();const A=t.trim(),N=n.trim(),C=r.trim();if(!A||!N||!C){v("Please fill in name, email, and transmission message.");return}const S=encodeURIComponent(`Portfolio Inquiry from ${A}`),F=encodeURIComponent(`From: ${A} (${N})

${C}`);window.location.href=`mailto:${w.email}?subject=${S}&body=${F}`,v(`Mail client prepared for ${w.email}. You can also copy the email address directly above.`)}function f(){var A;const g=`To: ${w.email}
From: ${t||"Visitor"} <${n||"N/A"}>

${r}`;(A=navigator.clipboard)==null||A.writeText(g),c(!0),window.setTimeout(()=>c(!1),1800)}return e.jsx("section",{id:"comms","data-sector-index":"4",className:"relative min-h-[108vh] flex items-center pt-24 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsxs("div",{onMouseMove:h,className:"max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[e.jsxs("div",{children:[e.jsx("div",{className:"inline-block border border-white/15 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3",children:"// SIGNAL: ACTIVE // SECTOR 05"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]",children:"OPEN FOR COLLABORATION"})]}),e.jsxs("div",{className:"spotlight-card rounded-lg p-6 space-y-4",children:[e.jsx("p",{className:"text-[15px] leading-[1.65] text-[#94A3B8]",children:"Available for Full-Stack AI/ML Engineering roles, computer vision & RAG systems architecture, and high-craft interactive product builds."}),e.jsxs("div",{className:"pt-3 border-t border-white/[0.08] space-y-2.5",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsx("span",{className:"tabular-mono text-[#8595AA]",children:"BASE CAMPUS"}),e.jsx("span",{className:"tabular-mono text-[#F8FAFC]",children:"IKGPTU · PUNJAB, IN"})]}),e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsx("span",{className:"tabular-mono text-[#8595AA]",children:"DIRECT LINE"}),e.jsx("span",{className:"tabular-mono text-[#F8FAFC]",children:w.phone})]}),e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsx("span",{className:"tabular-mono text-[#8595AA]",children:"RESUME PDF"}),e.jsxs("a",{href:w.resumeUrl,target:"_blank",rel:"noopener noreferrer",className:"tabular-mono text-[#F8FAFC] hover:underline underline-offset-4 inline-flex items-center gap-1",children:[e.jsx("span",{children:"VIEW FILE"}),e.jsx(O,{className:"w-3 h-3","aria-hidden":"true"})]})]})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 spotlight-card rounded-lg p-6 sm:p-8",children:[e.jsx("h3",{className:"font-display font-medium text-2xl sm:text-3xl text-[#F8FAFC]",children:"Let's build something together"}),e.jsxs("div",{className:"mt-4 pb-5 border-b border-white/[0.08] flex flex-wrap items-center gap-y-2 text-xs tabular-mono",children:[e.jsx("a",{href:w.whatsappUrl,target:"_blank",rel:"noopener noreferrer",className:"text-[#94A3B8] hover:text-[#F8FAFC] transition-colors pr-3",children:"WhatsApp"}),e.jsx("span",{className:"h-3.5 w-px bg-white/15","aria-hidden":"true"}),e.jsx("a",{href:w.linkedinUrl,target:"_blank",rel:"noopener noreferrer",className:"text-[#94A3B8] hover:text-[#F8FAFC] transition-colors px-3",children:"LinkedIn"}),e.jsx("span",{className:"h-3.5 w-px bg-white/15","aria-hidden":"true"}),e.jsx("a",{href:w.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"text-[#94A3B8] hover:text-[#F8FAFC] transition-colors px-3",children:"GitHub"}),e.jsx("span",{className:"h-3.5 w-px bg-white/15","aria-hidden":"true"}),e.jsxs("button",{type:"button",onClick:m,className:"inline-flex items-center gap-1.5 text-[#F8FAFC] hover:text-white/80 transition-colors pl-3",children:[e.jsx("span",{children:w.email}),d?e.jsxs("span",{className:"inline-flex items-center gap-1 text-[#F8FAFC]",children:[e.jsx(le,{className:"w-3.5 h-3.5","aria-hidden":"true"}),e.jsx("span",{children:"COPIED"})]}):e.jsx(ue,{className:"w-3.5 h-3.5 text-[#94A3B8]","aria-hidden":"true"})]})]}),e.jsxs("form",{onSubmit:b,className:"mt-6 space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"block tabular-mono text-xs text-[#94A3B8] mb-1.5",children:"SENDER NAME"}),e.jsx("input",{type:"text",value:t,onChange:g=>a(g.target.value),placeholder:"Your name",required:!0,className:"w-full rounded bg-white/[0.02] border border-white/12 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:border-white/30 focus:outline-none transition-colors"})]}),e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"block tabular-mono text-xs text-[#94A3B8] mb-1.5",children:"RETURN FREQUENCY (EMAIL)"}),e.jsx("input",{type:"email",value:n,onChange:g=>i(g.target.value),placeholder:"you@domain.com",required:!0,className:"w-full rounded bg-white/[0.02] border border-white/12 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:border-white/30 focus:outline-none transition-colors"})]})]}),e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"block tabular-mono text-xs text-[#94A3B8] mb-1.5",children:"TRANSMISSION PAYLOAD"}),e.jsx("textarea",{rows:4,value:r,onChange:g=>l(g.target.value),placeholder:"Share project scope, internship opportunity, or timeline...",required:!0,className:"w-full rounded bg-white/[0.02] border border-white/12 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:border-white/30 focus:outline-none transition-colors resize-none"})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pt-1",children:[e.jsxs(U.button,{type:"submit",whileTap:s?void 0:{scale:.985},transition:{type:"spring",stiffness:450,damping:32},className:"inline-flex items-center gap-2 rounded bg-white/[0.04] hover:bg-white/[0.08] border border-white/14 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors",children:[e.jsx("span",{children:"Send Transmission"}),e.jsx(O,{className:"w-4 h-4","aria-hidden":"true"})]}),r.trim().length>0&&e.jsx("button",{type:"button",onClick:f,className:"tabular-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors",children:x?"[ PAYLOAD COPIED ]":"[ COPY DRAFT ]"})]}),p&&e.jsx("p",{role:"status",className:"pt-2 tabular-mono text-xs text-[#94A3B8]",children:p})]})]})]})})}const Qe=[{id:"all",label:"ALL RECORDS"},{id:"experience",label:"EXPERIENCE"},{id:"education",label:"EDUCATION"},{id:"certifications",label:"CERTIFICATIONS"}];function Ze({reducedMotion:s}){const[t,a]=o.useState("experience"),n=o.useMemo(()=>t==="all"?Q:Q.filter(r=>r.category===t),[t]);function i(r){r.currentTarget.querySelectorAll(".spotlight-card").forEach(d=>{const u=d.getBoundingClientRect();d.style.setProperty("--mouse-x",`${r.clientX-u.left}px`),d.style.setProperty("--mouse-y",`${r.clientY-u.top}px`)})}return e.jsx("section",{id:"mars","data-sector-index":"3",className:"relative min-h-[115vh] flex items-center pt-28 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"lg:ml-auto lg:w-[70%]",children:[e.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-4 mb-7",children:[e.jsxs("div",{children:[e.jsx("div",{className:"inline-block border border-white/15 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3",children:"SECTOR 04 // MARS TRAJECTORY"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]",children:"FLIGHT LOG & STACK"})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-4 border-b border-white/[0.08] pb-1",children:Qe.map(r=>{const l=t===r.id;return e.jsxs("button",{type:"button",onClick:()=>a(r.id),className:`relative pb-2 tabular-mono text-xs transition-colors ${l?"text-[#F8FAFC]":"text-[#8595AA] hover:text-[#F8FAFC]"}`,children:[e.jsx("span",{children:r.label}),l&&(s?e.jsx("span",{className:"absolute left-0 right-0 -bottom-px h-px bg-[#F8FAFC]"}):e.jsx(U.span,{layoutId:"flightlog-tab-underline",transition:{type:"spring",stiffness:420,damping:32},className:"absolute left-0 right-0 -bottom-px h-px bg-[#F8FAFC]"}))]},r.id)})})]}),e.jsxs("div",{onMouseMove:i,className:"space-y-4",children:[e.jsx("div",{className:"spotlight-card rounded-lg divide-y divide-white/[0.08]",children:n.map(r=>e.jsxs("div",{className:"p-4 sm:p-5",children:[e.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-2",children:[e.jsx("div",{children:e.jsxs("h3",{className:"font-display text-base sm:text-lg font-medium text-[#F8FAFC]",children:[r.org,e.jsxs("span",{className:"text-[#94A3B8] font-normal",children:[" — ",r.role]})]})}),e.jsxs("div",{className:"tabular-mono text-xs text-[#94A3B8]",children:[r.period,r.mode?` · ${r.mode}`:""]})]}),e.jsx("p",{className:"mt-1.5 text-sm leading-[1.5] text-[#94A3B8]",children:r.summary}),e.jsx("div",{className:"mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1",children:r.tags.map(l=>e.jsxs("span",{className:"tabular-mono text-xs text-[#8595AA]",children:["[ ",l," ]"]},l))})]},r.id))}),e.jsxs("div",{className:"spotlight-card rounded-lg p-5 sm:p-6",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#F8FAFC] mb-4",children:"// TECH STACK MATRIX"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:Xe.map(r=>e.jsxs("div",{className:"border-t border-white/[0.08] pt-3",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#94A3B8] mb-2",children:r.category}),e.jsx("p",{className:"text-sm text-[#F8FAFC]/90 leading-relaxed",children:r.items.join(" · ")})]},r.category))})]})]})]})})})}function et({onJumpSector:s}){const[t,a]=w.name.split(" ");return e.jsx("section",{id:"earth","data-sector-index":"0",className:"relative min-h-[108vh] flex items-center pt-24 pb-28 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"max-w-[490px]",children:[e.jsx("div",{className:"tabular-mono text-xs uppercase text-[#94A3B8] mb-5",children:"SECTOR 01 // LEO 408 KM"}),e.jsxs("h1",{className:"display-title font-semibold text-[#F8FAFC] text-[clamp(3.2rem,6.5vw,5.6rem)]",children:[e.jsx("span",{className:"block",children:t}),e.jsx("span",{className:"block",children:a})]}),e.jsx("p",{className:"mt-4 font-display font-medium text-xl sm:text-2xl text-[#F8FAFC]/90 tracking-tight",children:w.role}),e.jsx("p",{className:"mt-5 text-[15px] sm:text-base leading-[1.65] text-[#94A3B8] max-w-lg",children:w.heroBio}),e.jsxs("div",{className:"mt-9 flex flex-wrap items-center gap-7",children:[e.jsxs("button",{type:"button",onClick:()=>s("saturn"),className:"cta-hairline text-sm sm:text-base font-medium",children:[e.jsx("span",{children:"View Projects"}),e.jsx(O,{className:"w-4 h-4","aria-hidden":"true"})]}),e.jsxs("a",{href:w.resumeUrl,download:"Himansh_Sharma_Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 text-sm sm:text-base text-[#94A3B8] hover:text-[#F8FAFC] transition-colors pb-[5px]",children:[e.jsx("span",{children:"Download Resume"}),e.jsx(_e,{className:"w-4 h-4","aria-hidden":"true"})]})]})]})})})}function tt({visual:s}){return s==="waveform"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("path",{d:"M 8 34 Q 20 14, 32 34 T 56 30 T 80 36 T 104 26",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.82",strokeWidth:"1.2"}),e.jsx("path",{d:"M 8 38 Q 22 22, 36 38 T 64 26 T 90 40 L 104 34",fill:"none",stroke:"#94A3B8",strokeOpacity:"0.45",strokeWidth:"1"}),e.jsx("line",{x1:"8",y1:"47",x2:"104",y2:"47",stroke:"rgba(255,255,255,0.12)",strokeWidth:"0.75"})]}):s==="route"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("path",{d:"M 14 44 L 36 30 L 62 34 L 96 16",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.75",strokeWidth:"1.15"}),e.jsx("path",{d:"M 22 18 L 62 34 L 84 46",fill:"none",stroke:"#94A3B8",strokeOpacity:"0.45",strokeWidth:"0.9",strokeDasharray:"2 2"}),e.jsx("circle",{cx:"36",cy:"30",r:"2.2",fill:"#F8FAFC"}),e.jsx("circle",{cx:"62",cy:"34",r:"2.2",fill:"#F8FAFC"}),e.jsx("circle",{cx:"96",cy:"16",r:"2.2",fill:"#94A3B8"})]}):s==="sphere"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("circle",{cx:"56",cy:"30",r:"22",fill:"none",stroke:"rgba(248,250,252,0.45)",strokeWidth:"1"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"22",ry:"9",fill:"none",stroke:"rgba(148,163,184,0.4)",strokeWidth:"0.8"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"9",ry:"22",fill:"none",stroke:"rgba(148,163,184,0.4)",strokeWidth:"0.8"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"22",ry:"15",transform:"rotate(-24 56 30)",fill:"none",stroke:"rgba(248,250,252,0.22)",strokeWidth:"0.8"})]}):e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("text",{x:"102",y:"14",textAnchor:"end",fill:"#F8FAFC",fontSize:"8",fontFamily:"JetBrains Mono, monospace",children:"+70%"}),e.jsx("path",{d:"M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18 L 102 52 L 10 52 Z",fill:"rgba(248,250,252,0.09)"}),e.jsx("path",{d:"M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.82",strokeWidth:"1.2"})]})}function st({telemetryRef:s}){function t(a){a.currentTarget.querySelectorAll(".spotlight-card").forEach(i=>{const r=i.getBoundingClientRect();i.style.setProperty("--mouse-x",`${a.clientX-r.left}px`),i.style.setProperty("--mouse-y",`${a.clientY-r.top}px`)})}return e.jsx("section",{id:"saturn","data-sector-index":"2",className:"relative min-h-[115vh] flex items-center pt-28 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"lg:w-[68%] xl:w-[66%]",children:[e.jsxs("div",{className:"mb-5",children:[e.jsx("div",{className:"inline-block border border-white/15 rounded-sm px-2.5 py-0.5 tabular-mono text-xs text-[#94A3B8] mb-2",children:"SELECTED WORK (4)"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC] tracking-tight",children:"PROJECTS"})]}),e.jsx("div",{onMouseMove:t,className:"grid grid-cols-1 md:grid-cols-2 gap-3.5",children:Ke.map((a,n)=>e.jsxs("article",{onMouseEnter:()=>{s.current.hoveredProjectIndex=n},onMouseLeave:()=>{s.current.hoveredProjectIndex=null},onFocus:()=>{s.current.hoveredProjectIndex=n},onBlur:()=>{s.current.hoveredProjectIndex=null},className:"spotlight-card rounded-md p-4 sm:p-5 flex flex-col justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("h3",{className:"font-display font-medium text-lg sm:text-xl text-[#F8FAFC]",children:a.name}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] text-right",children:a.tagline})]}),e.jsxs("div",{className:"mt-3 flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1 min-w-0",children:[e.jsx("div",{className:"tabular-mono text-[11px] text-[#8595AA]",children:"PROBLEM / SOLUTION / IMPACT"}),e.jsxs("p",{className:"text-[13px] leading-[1.45] text-[#94A3B8]",children:[a.solution," ",e.jsx("span",{className:"text-[#F8FAFC]",children:a.impact})]})]}),e.jsx(tt,{visual:a.visual})]})]}),e.jsxs("div",{className:"pt-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2",children:[e.jsx("div",{className:"flex flex-wrap gap-x-2 gap-y-1",children:a.tags.slice(0,3).map(i=>e.jsxs("span",{className:"tabular-mono text-[11px] text-[#94A3B8]",children:["[ ",i," ]"]},i))}),a.githubUrl?e.jsxs("a",{href:a.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 tabular-mono text-xs text-[#F8FAFC] hover:underline underline-offset-4",children:[e.jsx("span",{children:"REPO"}),e.jsx(O,{className:"w-3.5 h-3.5","aria-hidden":"true"})]}):e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:a.status})]})]},a.id))})]})})})}function at(s){s.currentTarget.querySelectorAll(".spotlight-card").forEach(a=>{const n=a.getBoundingClientRect();a.style.setProperty("--mouse-x",`${s.clientX-n.left}px`),a.style.setProperty("--mouse-y",`${s.clientY-n.top}px`)})}function rt(){const[s,t]=o.useState(0);return e.jsx("section",{id:"nebula","data-sector-index":"1",className:"relative min-h-[110vh] flex items-center py-28 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsxs("div",{className:"max-w-6xl mx-auto w-full",children:[e.jsxs("div",{className:"mb-8",children:[e.jsx("div",{className:"inline-block border border-white/12 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3",children:"[ SIGNAL: ACTIVE // TELEMETRY ]"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]",children:"SYSTEM CAPABILITIES"})]}),e.jsxs("div",{onMouseMove:at,className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[e.jsxs("div",{className:"spotlight-card rounded-lg p-6",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#8595AA] mb-2",children:"// PROFILE BRIEF"}),e.jsx("p",{className:"text-[15px] leading-[1.65] text-[#94A3B8]",children:w.aboutBio})]}),e.jsx("div",{className:"grid grid-cols-2 gap-3",children:$e.map(a=>e.jsxs("div",{className:"spotlight-card rounded-lg p-4",children:[e.jsx("div",{className:"font-display font-semibold text-2xl sm:text-3xl text-[#F8FAFC] tabular-nums",children:a.value}),e.jsx("div",{className:"mt-1.5 tabular-mono text-xs text-[#94A3B8] leading-snug",children:a.label}),a.note&&e.jsx("div",{className:"mt-1 text-xs text-[#8595AA] leading-tight",children:a.note})]},a.label))})]}),e.jsxs("div",{className:"lg:col-span-7 spotlight-card rounded-lg overflow-hidden",children:[e.jsxs("div",{className:"px-6 py-4 border-b border-white/[0.08] flex items-center justify-between",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#F8FAFC]",children:"// CAPABILITIES SYSTEM"}),e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:"04 MODULES"})]}),e.jsx("div",{className:"divide-y divide-white/[0.08]",children:Ye.map((a,n)=>{const i=s===n;return e.jsxs("button",{type:"button",onClick:()=>t(n),"aria-expanded":i,className:`w-full text-left px-6 py-5 transition-colors ${i?"bg-white/[0.03]":"hover:bg-white/[0.02]"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-3",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:a.code}),e.jsx("span",{className:"font-display text-lg sm:text-xl font-medium text-[#F8FAFC]",children:a.title})]}),e.jsx("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:a.subtitle})]}),i&&e.jsxs("div",{className:"mt-3 pl-0 sm:pl-7 space-y-3",children:[e.jsx("p",{className:"text-sm leading-[1.6] text-[#94A3B8]",children:a.summary}),e.jsx("div",{className:"flex flex-wrap gap-2",children:a.stack.map(r=>e.jsxs("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:["[ ",r.toUpperCase()," ]"]},r))})]})]},a.code)})})]})]})]})})}const Z=Array.from({length:29},(s,t)=>t);function nt({activeSector:s,scrollProgress:t,reducedMotion:a,onJumpSector:n}){const i=M[s]??M[0],r=String(Math.round(t*100)).padStart(3,"0");return e.jsxs(e.Fragment,{children:[e.jsxs("aside",{"aria-hidden":"true",className:"hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none flex-col items-center gap-4",children:[e.jsxs("span",{className:"tabular-mono text-[11px] text-[#8595AA] [writing-mode:vertical-rl] rotate-180",children:[r,"% // DEPTH"]}),e.jsx("div",{className:"flex flex-col items-start gap-1.5 py-2 border-l border-white/10 pl-1.5",children:Z.map(l=>{const d=l%7===0,u=Math.round(t*(Z.length-1))===l;return e.jsx("div",{className:"flex items-center gap-1.5",children:e.jsx("span",{className:`block h-px transition-all ${u?"w-3.5 bg-[#F8FAFC]":d?"w-2.5 bg-white/35":"w-1.5 bg-white/12"}`})},l)})}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] [writing-mode:vertical-rl] rotate-180",children:i.telemetry})]}),e.jsx("nav",{"aria-label":"Orbital sector scrubber",className:"fixed bottom-4 inset-x-0 z-30 px-2 sm:px-3 flex justify-center pointer-events-none",children:e.jsx("div",{className:"pointer-events-auto hull-glass rounded-full px-3 sm:px-6 py-2 flex items-center gap-2 sm:gap-4 max-w-full overflow-x-auto no-scrollbar",children:M.map((l,d)=>{const u=d===s;return e.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 shrink-0",children:[e.jsxs("button",{type:"button",onClick:()=>n(l.anchorId),"aria-label":`${l.code} ${l.label}`,"aria-current":u?"step":void 0,className:`relative pb-1 tabular-mono text-[10px] sm:text-xs transition-colors whitespace-nowrap ${u?"text-[#F8FAFC]":"text-[#8595AA] hover:text-[#F8FAFC]"}`,children:[e.jsxs("span",{children:[l.code," ",l.label]}),u&&(a?e.jsx("span",{className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}):e.jsx(U.span,{layoutId:"sector-scrubber-underline",transition:{type:"spring",stiffness:420,damping:34},className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}))]}),d<M.length-1&&e.jsx("span",{className:"hidden sm:inline-block w-3 h-px bg-white/15","aria-hidden":"true"})]},l.anchorId)})})})]})}const ot=[{label:"About",id:"earth",index:0},{label:"Capabilities",id:"nebula",index:1},{label:"Projects",id:"saturn",index:2},{label:"Trajectory",id:"mars",index:3},{label:"Comms",id:"comms",index:4}];function it({activeSector:s,onJumpSector:t,onOpenPalette:a}){return e.jsx("header",{className:"fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none",children:e.jsxs("div",{className:"max-w-6xl mx-auto flex items-center justify-between gap-3",children:[e.jsxs("nav",{"aria-label":"Primary sector navigation",className:"pointer-events-auto hull-glass rounded-full px-3.5 sm:px-5 py-2 flex items-center gap-3 sm:gap-5 mx-auto",children:[e.jsxs("button",{type:"button",onClick:()=>t(M[0].anchorId),className:"flex items-center gap-2.5 text-left group","aria-label":"Return to Earth orbital sector",children:[e.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",className:"text-[#F8FAFC] shrink-0",children:[e.jsx("polygon",{points:"12 2 21 7 21 17 12 22 3 17 3 7",stroke:"currentColor",strokeWidth:"1.2",strokeOpacity:"0.55"}),e.jsx("text",{x:"12",y:"15",textAnchor:"middle",fill:"currentColor",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",letterSpacing:"0.06em",children:"HS"})]}),e.jsx("span",{className:"hidden sm:inline tabular-mono text-xs text-[#F8FAFC] whitespace-nowrap",children:w.name.toUpperCase()})]}),e.jsx("span",{className:"hidden md:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsx("div",{className:"flex items-center gap-2.5 sm:gap-5 overflow-x-auto no-scrollbar",children:ot.map(n=>{const i=s===n.index;return e.jsx("button",{type:"button",onClick:()=>t(n.id),className:`text-xs font-sans transition-colors whitespace-nowrap py-0.5 border-b ${i?"text-[#F8FAFC] border-[#F8FAFC]/70":"text-[#94A3B8] border-transparent hover:text-[#F8FAFC]"}`,children:n.label},n.id)})}),e.jsx("span",{className:"hidden sm:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsxs("button",{type:"button",onClick:a,"aria-label":"Open quick command palette (Ctrl+K or Cmd+K)",className:"hidden sm:inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 tabular-mono text-xs text-[#F8FAFC] transition-colors shrink-0",children:[e.jsx(Ge,{className:"w-3 h-3 text-[#94A3B8]","aria-hidden":"true"}),e.jsx("span",{children:"Cmd+K"})]})]}),e.jsxs("div",{className:"hidden lg:flex pointer-events-auto items-center gap-2 tabular-mono text-xs text-[#94A3B8] shrink-0",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_rgba(248,250,252,0.45)]"}),e.jsx("span",{className:"text-[#F8FAFC]",children:w.status})]})]})})}function lt({telemetryRef:s,reducedMotion:t}){const{camera:a}=se(),n=o.useRef(new y(0,.25,6.2)),i=o.useRef(new y(.65,-.08,0)),{posCurve:r,lookCurve:l}=o.useMemo(()=>{const x=[new y(0,.25,6.2),new y(-2.5,1.2,-12),new y(-2.2,.9,-28),new y(.4,.15,-42.5),new y(0,0,-66)],c=[new y(.65,-.08,0),new y(.35,.15,-20),new y(.35,.15,-33),new y(-.9,-.25,-49),new y(0,0,-76)];return{posCurve:new W(x,!1,"catmullrom",.45),lookCurve:new W(c,!1,"catmullrom",.45)}},[]),d=o.useMemo(()=>new y,[]),u=o.useMemo(()=>new y,[]);return P((x,c)=>{const p=j.clamp(s.current.scrollProgress,0,1);r.getPointAt(p,d),l.getPointAt(p,u),t?(n.current.copy(d),i.current.copy(u)):(d.x+=s.current.pointerX*.26,d.y+=s.current.pointerY*.16,n.current.x=j.damp(n.current.x,d.x,4.8,c),n.current.y=j.damp(n.current.y,d.y,4.8,c),n.current.z=j.damp(n.current.z,d.z,4.8,c),i.current.x=j.damp(i.current.x,u.x,5.2,c),i.current.y=j.damp(i.current.y,u.y,5.2,c),i.current.z=j.damp(i.current.z,u.z,5.2,c)),a.position.copy(n.current),a.lookAt(i.current)}),null}const k=`
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }
`;function L(s,t={}){const{srgb:a=!0,wrapClamp:n=!1}=t,[i,r]=o.useState(null);return o.useEffect(()=>{let l=!1,d=null;return new Ae().load(s,x=>{const c=x.image,p=(c==null?void 0:c.naturalWidth)??(c==null?void 0:c.width)??0,v=(c==null?void 0:c.naturalHeight)??(c==null?void 0:c.height)??0;if(l||p<=16||v<=16){x.dispose(),l||r(null);return}x.colorSpace=a?je:Ne,x.wrapS=n?J:Ce,x.wrapT=J,x.anisotropy=4,x.needsUpdate=!0,d=x,r(x)},void 0,()=>{l||r(null)}),()=>{l=!0,d&&d.dispose()}},[s,a,n]),i}const ee=`
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ct=`
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform float uHasDay;
  uniform float uHasNight;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${k}

  void main() {
    vec3 dayColor;
    if (uHasDay > 0.5) {
      dayColor = texture2D(uDayMap, vUv).rgb;
    } else {
      float continent = smoothstep(-0.08, 0.24, fbm3(vObjectPos * 3.1));
      vec3 ocean = vec3(0.05, 0.08, 0.14);
      vec3 land = vec3(0.20, 0.24, 0.29);
      dayColor = mix(ocean, land, continent);
    }

    // Restrained ~22% desaturation so oceans and clouds match slate-silver void
    float luma = dot(dayColor, vec3(0.299, 0.587, 0.114));
    dayColor = mix(dayColor, vec3(luma), 0.22);

    vec3 nightLights;
    if (uHasNight > 0.5) {
      nightLights = texture2D(uNightMap, vUv).rgb;
    } else {
      float cityMask = smoothstep(0.32, 0.65, fbm3(vObjectPos * 14.0)) * smoothstep(0.02, 0.2, fbm3(vObjectPos * 3.1));
      nightLights = vec3(0.92, 0.78, 0.54) * cityMask * 0.45;
    }

    vec3 n = normalize(vWorldNormal);
    vec3 s = normalize(uSunDir);
    float ndl = dot(n, s);
    float sunFactor = smoothstep(-0.18, 0.28, ndl);

    // Dramatic day-to-night crescent terminator with deep void night hemisphere
    vec3 litDay = dayColor * (0.04 + 1.02 * sunFactor);
    vec3 darkSide = vec3(0.002, 0.003, 0.006);
    vec3 color = mix(darkSide, litDay, sunFactor);
    color += nightLights * (1.0 - sunFactor) * 1.95;

    // Crisp atmospheric silver-slate limb glow on sunlit edge
    float rim = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.4);
    color += vec3(0.72, 0.80, 0.92) * rim * (0.04 + 0.44 * sunFactor);

    gl_FragColor = vec4(color, 1.0);
  }
`,dt=`
  uniform sampler2D uCloudMap;
  uniform float uHasClouds;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${k}

  void main() {
    float alpha = uHasClouds > 0.5
      ? texture2D(uCloudMap, vUv).r
      : smoothstep(0.15, 0.58, fbm3(vObjectPos * 4.5));

    float sunFactor = smoothstep(-0.16, 0.34, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 cloudTone = vec3(0.84, 0.89, 0.96) * (0.03 + 0.95 * sunFactor);
    gl_FragColor = vec4(cloudTone, alpha * 0.36 * sunFactor);
  }
`,ut=`
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    vViewNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,mt=`
  uniform vec3 uSunDir;
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.6);
    float sunWrap = smoothstep(-0.35, 0.35, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 halo = vec3(0.66, 0.74, 0.84) * 0.42;
    gl_FragColor = vec4(halo, fresnel * (0.12 + 0.88 * sunWrap));
  }
`;function pt({reducedMotion:s}){const t=o.useRef(null),a=o.useRef(null),n=L("/textures/earth_day.jpg",{srgb:!0}),i=L("/textures/earth_night.jpg",{srgb:!0}),r=L("/textures/earth_clouds.jpg",{srgb:!1}),l=o.useMemo(()=>{const v=new Uint8Array([0,0,0,255]),h=new z(v,1,1);return h.needsUpdate=!0,h},[]),d=o.useMemo(()=>new y(-.92,.28,-.26).normalize(),[]),u=o.useMemo(()=>({uDayMap:{value:l},uNightMap:{value:l},uHasDay:{value:0},uHasNight:{value:0},uSunDir:{value:d}}),[l,d]),x=o.useMemo(()=>({uCloudMap:{value:l},uHasClouds:{value:0},uSunDir:{value:d}}),[l,d]),c=o.useMemo(()=>({uSunDir:{value:d}}),[d]);o.useEffect(()=>{u.uDayMap.value=n??l,u.uHasDay.value=n?1:0},[n,l,u]),o.useEffect(()=>{u.uNightMap.value=i??l,u.uHasNight.value=i?1:0},[i,l,u]),o.useEffect(()=>{x.uCloudMap.value=r??l,x.uHasClouds.value=r?1:0},[r,l,x]);const p=o.useMemo(()=>{const v=[];for(let f=0;f<=96;f++){const g=f/96*Math.PI*2;v.push(new y(Math.cos(g)*2.86,Math.sin(g)*2.86,0))}const h=new _().setFromPoints(v),m=new K({color:"#94A3B8",transparent:!0,opacity:.14}),b=new X(h,m);return b.rotation.set(.12,-.18,.2),b},[]);return o.useEffect(()=>()=>{p.geometry.dispose(),p.material.dispose(),l.dispose()},[p,l]),P((v,h)=>{s||(t.current&&(t.current.rotation.y+=h*.016),a.current&&(a.current.rotation.y+=h*.021))}),e.jsxs("group",{position:[3.06,-.46,-.45],children:[e.jsxs("mesh",{ref:t,rotation:[.28,-.18,-.18],children:[e.jsx("sphereGeometry",{args:[2.52,72,72]}),e.jsx("shaderMaterial",{uniforms:u,vertexShader:ee,fragmentShader:ct})]}),e.jsxs("mesh",{ref:a,rotation:[.28,-.14,-.18],children:[e.jsx("sphereGeometry",{args:[2.542,64,64]}),e.jsx("shaderMaterial",{uniforms:x,vertexShader:ee,fragmentShader:dt,transparent:!0,depthWrite:!1})]}),e.jsxs("mesh",{scale:1.028,children:[e.jsx("sphereGeometry",{args:[2.52,64,64]}),e.jsx("shaderMaterial",{uniforms:c,vertexShader:ut,fragmentShader:mt,side:ae,transparent:!0,blending:D,depthWrite:!1})]}),e.jsx("primitive",{object:p})]})}const xt=`
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ht=`
  uniform sampler2D uMarsMap;
  uniform float uHasMars;
  uniform float uVisibility;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${k}

  void main() {
    vec3 surf;
    if (uHasMars > 0.5) {
      surf = texture2D(uMarsMap, vUv).rgb;
    } else {
      float terrain = fbm3(vObjectPos * 4.5);
      surf = mix(vec3(0.28, 0.20, 0.18), vec3(0.56, 0.42, 0.36), terrain * 0.5 + 0.5);
    }

    // Restrained desaturated rust-slate aesthetic
    float luma = dot(surf, vec3(0.299, 0.587, 0.114));
    vec3 slateMars = mix(vec3(luma) * vec3(0.95, 0.90, 0.92), surf, 0.24);

    float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
    float light = smoothstep(-0.22, 0.65, ndl);
    vec3 color = slateMars * (0.04 + 0.95 * light);

    float rim = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.5);
    color += vec3(0.68, 0.72, 0.78) * rim * 0.22 * light;

    gl_FragColor = vec4(color, uVisibility);
  }
`;function vt({telemetryRef:s,reducedMotion:t}){const a=o.useRef(null),n=o.useRef(null),i=L("/textures/mars.jpg",{srgb:!0}),r=o.useMemo(()=>{const x=new z(new Uint8Array([0,0,0,255]),1,1);return x.needsUpdate=!0,x},[]),l=o.useMemo(()=>new y(.68,.36,.62).normalize(),[]),d=o.useMemo(()=>({uMarsMap:{value:r},uHasMars:{value:0},uVisibility:{value:0},uSunDir:{value:l}}),[r,l]);o.useEffect(()=>{d.uMarsMap.value=i??r,d.uHasMars.value=i?1:0},[i,r,d]);const u=o.useMemo(()=>{const c=new W([new y(-4.6,-1.6,-42.5),new y(-2.6,-.35,-49.2),new y(.4,.55,-53.8),new y(3.4,.95,-58.5)]).getPoints(96),p=new _().setFromPoints(c),v=new K({color:"#94A3B8",transparent:!0,opacity:.42});return new X(p,v)},[]);return o.useEffect(()=>()=>{u.geometry.dispose(),u.material.dispose(),r.dispose()},[u,r]),P((x,c)=>{const p=s.current.scrollProgress,v=j.smoothstep(p,.54,.66)*(1-j.smoothstep(p,.82,.92));d.uVisibility.value=v,u.material.opacity=.42*v,a.current&&(a.current.visible=v>.01),!(v<=.01||t||!n.current)&&(n.current.rotation.y+=c*.025)}),e.jsxs("group",{ref:a,children:[e.jsxs("mesh",{ref:n,position:[-2.6,-.35,-49.2],rotation:[.14,0,-.18],children:[e.jsx("sphereGeometry",{args:[1.38,64,64]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:xt,fragmentShader:ht,transparent:!0})]}),e.jsx("primitive",{object:u})]})}const ft=`
  attribute float aScale;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aScale * (170.0 / max(-mvPos.z, 1.0)), 1.0, 2.8);
    gl_Position = projectionMatrix * mvPos;
  }
`,gt=`
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vec3(0.86, 0.90, 0.95), soft * vAlpha);
  }
`,te=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,bt=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${k}

  void main() {
    vec2 centered = vUv - vec2(0.5);
    float band = exp(-pow((vUv.y - 0.5 + 0.14 * sin(vUv.x * 5.0 + uTime * 0.08)) * 3.8, 2.0));
    float f = fbm3(vec3(vUv.x * 3.6 + uTime * 0.025, vUv.y * 2.8, uTime * 0.02));
    float ridge = smoothstep(0.05, 0.65, f * 0.6 + 0.45);
    float radialFade = smoothstep(0.52, 0.12, length(centered));

    vec3 slateTone = mix(vec3(0.32, 0.38, 0.48), vec3(0.84, 0.88, 0.94), ridge);
    float alpha = band * ridge * radialFade * 0.11 * uVisibility;

    gl_FragColor = vec4(slateTone, alpha);
  }
`,yt=`
  uniform sampler2D uSkyMap;
  uniform float uHasSky;
  varying vec2 vUv;

  void main() {
    // True linear-space obsidian #050608 baseline (~0.0018 linear) so toneMapping does not lift void to grey
    vec3 voidLinear = vec3(0.0018, 0.0022, 0.0032);
    vec3 sky = uHasSky > 0.5 ? texture2D(uSkyMap, vUv).rgb : vec3(0.0);
    float luma = dot(sky, vec3(0.299, 0.587, 0.114));
    vec3 dust = vec3(0.012, 0.015, 0.022) * pow(clamp(luma, 0.0, 1.0), 1.6);
    gl_FragColor = vec4(voidLinear + dust, 1.0);
  }
`;function wt({telemetryRef:s,reducedMotion:t}){const a=o.useRef(null),n=o.useRef(null),i=L("/textures/stars_milky_way.jpg",{srgb:!0}),r=o.useMemo(()=>{const x=new z(new Uint8Array([0,0,0,255]),1,1);return x.needsUpdate=!0,x},[]),l=o.useMemo(()=>{const c=new Float32Array(12e3),p=new Float32Array(4e3),v=new Float32Array(4e3);let h=1337;const m=()=>(h=h*16807%2147483647,(h-1)/2147483646);for(let f=0;f<4e3;f++)c[f*3]=(m()-.5)*90,c[f*3+1]=(m()-.5)*60,c[f*3+2]=14-m()*116,p[f]=.45+m()*1.25,v[f]=.12+m()*.46;const b=new _;return b.setAttribute("position",new H(c,3)),b.setAttribute("aScale",new H(p,1)),b.setAttribute("aAlpha",new H(v,1)),b},[]),d=o.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]),u=o.useMemo(()=>({uSkyMap:{value:r},uHasSky:{value:0}}),[r]);return o.useEffect(()=>{u.uSkyMap.value=i??r,u.uHasSky.value=i?1:0},[i,r,u]),o.useEffect(()=>()=>{l.dispose(),r.dispose()},[l,r]),P(({clock:x},c)=>{const p=s.current.scrollProgress,v=j.smoothstep(p,.1,.22)*(1-j.smoothstep(p,.34,.46));d.uVisibility.value=v,n.current&&(n.current.visible=v>.01),!t&&(d.uTime.value=x.getElapsedTime(),a.current&&(a.current.rotation.z+=c*.002))}),e.jsxs("group",{children:[e.jsxs("mesh",{position:[0,0,-35],children:[e.jsx("sphereGeometry",{args:[155,32,32]}),e.jsx("shaderMaterial",{uniforms:u,vertexShader:te,fragmentShader:yt,side:ae,depthWrite:!1})]}),e.jsx("points",{ref:a,geometry:l,children:e.jsx("shaderMaterial",{vertexShader:ft,fragmentShader:gt,transparent:!0,depthWrite:!1,blending:D})}),e.jsxs("mesh",{ref:n,position:[.4,.3,-20.5],rotation:[.14,.08,-.22],children:[e.jsx("planeGeometry",{args:[28,12]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:te,fragmentShader:bt,transparent:!0,depthWrite:!1,blending:D,side:re})]})]})}const B=new y(2.68,.1,-33.2),Y=1.38,he=2.48,At=`
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,jt=`
  uniform sampler2D uSaturnMap;
  uniform float uHasMap;
  uniform float uVisibility;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${k}

  void main() {
    vec3 baseColor;
    if (uHasMap > 0.5) {
      baseColor = texture2D(uSaturnMap, vUv).rgb;
    } else {
      float bands = sin(vObjectPos.y * 18.0 + fbm3(vObjectPos * 4.0) * 1.4) * 0.5 + 0.5;
      baseColor = mix(vec3(0.42, 0.44, 0.48), vec3(0.76, 0.77, 0.78), bands);
    }

    float luma = dot(baseColor, vec3(0.299, 0.587, 0.114));
    vec3 muted = mix(vec3(luma) * vec3(0.94, 0.97, 1.02), baseColor, 0.28);

    float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
    float light = smoothstep(-0.2, 0.65, ndl);
    vec3 finalColor = muted * (0.04 + 0.98 * light);

    gl_FragColor = vec4(finalColor, uVisibility);
  }
`,Nt=`
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ct=`
  uniform sampler2D uRingMap;
  uniform float uHasRing;
  uniform float uVisibility;
  uniform vec3 uSunDir;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;

  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    float dist = length(vLocalPos.xy);
    float r = clamp((dist - ${Y.toFixed(2)}) / (${he.toFixed(2)} - ${Y.toFixed(2)}), 0.0, 1.0);

    vec3 ringColor;
    float alpha;
    if (uHasRing > 0.5) {
      vec4 tex = texture2D(uRingMap, vec2(r, 0.5));
      ringColor = tex.rgb;
      alpha = tex.a;
    } else {
      float cassini = smoothstep(0.02, 0.08, abs(r - 0.64));
      float ripples = 0.55 + 0.45 * sin(r * 46.0) * cos(r * 19.0);
      ringColor = mix(vec3(0.45, 0.49, 0.56), vec3(0.84, 0.88, 0.94), ripples);
      alpha = cassini * smoothstep(0.0, 0.08, r) * smoothstep(1.0, 0.88, r) * 0.78;
    }

    float luma = dot(ringColor, vec3(0.299, 0.587, 0.114));
    ringColor = mix(vec3(luma) * vec3(0.92, 0.96, 1.02), ringColor, 0.22);

    vec3 oc = vWorldPos - uPlanetCenter;
    vec3 d = normalize(uSunDir);
    float t = dot(-oc, d);
    float shadow = 1.0;
    if (t > 0.0) {
      float b2 = dot(oc, oc) - t * t;
      shadow = smoothstep(uPlanetRadius * 0.94, uPlanetRadius * 1.04, sqrt(max(b2, 0.0)));
    }

    vec3 shaded = ringColor * (0.08 + 0.94 * shadow);
    gl_FragColor = vec4(shaded, alpha * 0.9 * uVisibility);
  }
`;function St({telemetryRef:s,reducedMotion:t}){const a=o.useRef(null),n=o.useRef(null),i=L("/textures/saturn.jpg",{srgb:!0}),r=L("/textures/saturn_ring.png",{srgb:!0,wrapClamp:!0}),l=o.useRef([null,null,null,null]),d=o.useMemo(()=>{const h=new z(new Uint8Array([255,255,255,255]),1,1);return h.needsUpdate=!0,h},[]),u=o.useMemo(()=>new y(-.76,.44,.48).normalize(),[]),x=o.useMemo(()=>({uSaturnMap:{value:d},uHasMap:{value:0},uVisibility:{value:0},uSunDir:{value:u}}),[d,u]),c=o.useMemo(()=>({uRingMap:{value:d},uHasRing:{value:0},uVisibility:{value:0},uSunDir:{value:u},uPlanetCenter:{value:B},uPlanetRadius:{value:.94}}),[d,u]);o.useEffect(()=>{x.uSaturnMap.value=i??d,x.uHasMap.value=i?1:0},[i,d,x]),o.useEffect(()=>{c.uRingMap.value=r??d,c.uHasRing.value=r?1:0},[r,d,c]);const p=o.useMemo(()=>{const h=[];for(let f=0;f<=96;f++){const g=f/96*Math.PI*2;h.push(new y(Math.cos(g)*2.74,0,Math.sin(g)*2.74))}const m=new _().setFromPoints(h),b=new K({color:"#94A3B8",transparent:!0,opacity:.16});return new X(m,b)},[]);o.useEffect(()=>()=>{p.geometry.dispose(),p.material.dispose(),d.dispose()},[p,d]);const v=o.useMemo(()=>[.65,2.25,3.85,5.1],[]);return P(({clock:h},m)=>{const b=s.current.scrollProgress,f=j.smoothstep(b,.28,.4)*(1-j.smoothstep(b,.58,.7));if(x.uVisibility.value=f,c.uVisibility.value=f,p.material.opacity=.16*f,a.current&&(a.current.visible=f>.01),f<=.01)return;n.current&&!t&&(n.current.rotation.y+=m*.032);const g=s.current.hoveredProjectIndex,A=t?0:h.getElapsedTime();l.current.forEach((N,C)=>{if(!N)return;const S=v[C]+A*.06;N.position.set(Math.cos(S)*2.74,.06*Math.sin(S*2),Math.sin(S)*2.74);const F=g===C,E=F?1.85:1,R=j.damp(N.scale.x,E,8,m);N.scale.setScalar(R);const G=N.material;G.opacity=j.damp(G.opacity,(F?.96:.48)*f,8,m)})}),e.jsxs("group",{ref:a,scale:.94,position:[B.x,B.y,B.z],rotation:[j.degToRad(18),j.degToRad(-8),j.degToRad(26.7)],children:[e.jsxs("mesh",{ref:n,children:[e.jsx("sphereGeometry",{args:[1,64,64]}),e.jsx("shaderMaterial",{uniforms:x,vertexShader:At,fragmentShader:jt,transparent:!0})]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],children:[e.jsx("ringGeometry",{args:[Y,he,128]}),e.jsx("shaderMaterial",{uniforms:c,vertexShader:Nt,fragmentShader:Ct,transparent:!0,side:re,depthWrite:!1})]}),e.jsx("primitive",{object:p}),[0,1,2,3].map(h=>e.jsxs("mesh",{ref:m=>{l.current[h]=m},position:[Math.cos(v[h])*2.74,0,Math.sin(v[h])*2.74],children:[e.jsx("octahedronGeometry",{args:[.045,0]}),e.jsx("meshBasicMaterial",{color:"#F8FAFC",transparent:!0,opacity:.48})]},h))]})}const Ft=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Et=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${k}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float angle = atan(p.y, p.x);

    float horizon = smoothstep(0.22, 0.255, r);
    vec2 discCoord = vec2(p.x, p.y * 2.35);
    float discRadius = length(discCoord);
    float ringBand = exp(-pow((r - 0.34) * 9.0, 2.0));
    float discBand = exp(-pow((discRadius - 0.42) * 5.8, 2.0));

    float swirl = fbm3(vec3(
      cos(angle + uTime * 0.14) * 2.2,
      sin(angle + uTime * 0.14) * 2.2,
      r * 5.5 - uTime * 0.08
    ));
    float detail = smoothstep(-0.25, 0.65, swirl);

    float intensity = (ringBand * 0.92 + discBand * 0.72) * (0.52 + 0.48 * detail) * horizon;
    float outerFade = smoothstep(0.98, 0.34, r);

    vec3 col = mix(vec3(0.28, 0.33, 0.41), vec3(0.89, 0.91, 0.94), clamp(ringBand + detail * 0.4, 0.0, 1.0));
    float alpha = intensity * outerFade * 0.62 * uVisibility;

    gl_FragColor = vec4(col * (0.9 + ringBand * 0.25), alpha);
  }
`;function Mt({telemetryRef:s,reducedMotion:t}){const a=o.useRef(null),n=o.useRef(null),{camera:i}=se(),r=o.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]);return P(({clock:l})=>{const d=s.current.scrollProgress,u=j.smoothstep(d,.78,.91);r.uVisibility.value=u,a.current&&(a.current.visible=u>.01),!(u<=.01)&&(t||(r.uTime.value=l.getElapsedTime()),n.current&&n.current.quaternion.copy(i.quaternion))}),e.jsxs("group",{ref:a,position:[0,0,-76],children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[1.18,48,48]}),e.jsx("meshBasicMaterial",{color:"#050608"})]}),e.jsxs("mesh",{ref:n,children:[e.jsx("planeGeometry",{args:[11.5,11.5]}),e.jsx("shaderMaterial",{uniforms:r,vertexShader:Ft,fragmentShader:Et,transparent:!0,blending:D,depthWrite:!1})]})]})}class Tt extends o.Component{constructor(){super(...arguments);q(this,"state",{hasError:!1})}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?null:this.props.children}}function Lt(){if(typeof window>"u")return!1;try{const s=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(s.getContext("webgl2")||s.getContext("webgl")||s.getContext("experimental-webgl")))}catch{return!1}}function Rt({telemetryRef:s,reducedMotion:t}){const[a,n]=o.useState(!0),[i,r]=o.useState(!1),[l,d]=o.useState(!0);return o.useEffect(()=>{n(Lt()),d(window.innerWidth>=768);const u=()=>d(window.innerWidth>=768);return window.addEventListener("resize",u,{passive:!0}),()=>window.removeEventListener("resize",u)},[]),!a||i?e.jsxs("div",{"aria-hidden":"true","data-space-fallback":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:[e.jsx("div",{className:"absolute inset-0 opacity-65",style:{background:"radial-gradient(60% 50% at 76% 56%, rgba(148, 163, 184, 0.14), rgba(5, 6, 8, 0) 68%), radial-gradient(36% 36% at 24% 28%, rgba(226, 232, 240, 0.06), transparent 72%)"}}),e.jsx("div",{className:"absolute inset-0 opacity-30",style:{backgroundImage:"radial-gradient(1px 1px at 14% 22%, #F8FAFC, transparent), radial-gradient(1px 1px at 38% 66%, #94A3B8, transparent), radial-gradient(1px 1px at 64% 18%, #F8FAFC, transparent), radial-gradient(1px 1px at 84% 48%, #E2E8F0, transparent), radial-gradient(1px 1px at 52% 84%, #94A3B8, transparent)",backgroundSize:"360px 360px"}})]}):e.jsx("div",{"aria-hidden":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:e.jsxs(Se,{dpr:[1,1.5],gl:{antialias:!0,powerPreference:"high-performance"},camera:{fov:42,near:.1,far:250,position:[0,.22,6.2]},onCreated:({gl:u})=>{u.toneMapping=Me,u.toneMappingExposure=1.05,u.domElement.addEventListener("webglcontextlost",x=>{x.preventDefault(),r(!0)})},children:[e.jsx("color",{attach:"background",args:["#050608"]}),e.jsx("ambientLight",{intensity:.22,color:"#CBD5E1"}),e.jsx("directionalLight",{position:[-8,4,6],intensity:1.1,color:"#E2E8F0"}),e.jsx(lt,{telemetryRef:s,reducedMotion:t}),e.jsx(wt,{telemetryRef:s,reducedMotion:t}),e.jsx(pt,{reducedMotion:t}),e.jsx(St,{telemetryRef:s,reducedMotion:t}),e.jsx(vt,{telemetryRef:s,reducedMotion:t}),e.jsx(Mt,{telemetryRef:s,reducedMotion:t}),l&&e.jsx(Tt,{children:e.jsx(Fe,{multisampling:0,children:e.jsx(Ee,{luminanceThreshold:.85,intensity:.32,mipmapBlur:!0})})})]})})}function It(){const s=o.useRef({scrollProgress:0,pointerX:0,pointerY:0,hoveredProjectIndex:null}),t=o.useRef(null),[a,n]=o.useState(!1),[i,r]=o.useState(!1),[l,d]=o.useState(!1),[u,x]=o.useState(0),[c,p]=o.useState(0);o.useEffect(()=>{const h=window.matchMedia("(prefers-reduced-motion: reduce)"),m=()=>{n(h.matches),h.matches&&r(!0)};return m(),h.addEventListener("change",m),()=>h.removeEventListener("change",m)},[]),o.useEffect(()=>{const h=A=>{const N=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),C=Math.min(1,Math.max(0,A/N));s.current.scrollProgress=C,p(C);let S=0;const F=window.innerHeight*.45;for(let E=0;E<M.length;E++){const R=document.getElementById(M[E].anchorId);if(!R)continue;R.getBoundingClientRect().top<=F&&(S=E)}x(S)},m=()=>h(window.scrollY);if(window.addEventListener("scroll",m,{passive:!0}),m(),a)return t.current=null,()=>{window.removeEventListener("scroll",m)};const b=new we({duration:1.15,smoothWheel:!0,wheelMultiplier:.95,touchMultiplier:1.4});t.current=b,b.on("scroll",({scroll:A})=>{h(A)});let f=0;const g=A=>{b.raf(A),f=window.requestAnimationFrame(g)};return f=window.requestAnimationFrame(g),()=>{window.cancelAnimationFrame(f),b.destroy(),t.current=null,window.removeEventListener("scroll",m)}},[a]),o.useEffect(()=>{const h=m=>{s.current.pointerX=m.clientX/window.innerWidth*2-1,s.current.pointerY=-(m.clientY/window.innerHeight*2-1)};return window.addEventListener("pointermove",h,{passive:!0}),()=>window.removeEventListener("pointermove",h)},[]),o.useEffect(()=>{const h=m=>{(m.metaKey||m.ctrlKey)&&m.key.toLowerCase()==="k"&&(m.preventDefault(),d(b=>!b))};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[]);const v=o.useCallback(h=>{const m=document.getElementById(h);m&&(t.current&&!a?t.current.scrollTo(m,{duration:1.15}):m.scrollIntoView({behavior:a?"auto":"smooth"}))},[a]);return e.jsxs("div",{className:"relative min-h-screen bg-[#050608] text-[#F8FAFC]",children:[!i&&e.jsx(Te,{reducedMotion:a,onComplete:()=>r(!0)}),e.jsx(Rt,{telemetryRef:s,reducedMotion:a}),e.jsx(it,{activeSector:u,onJumpSector:v,onOpenPalette:()=>d(!0)}),e.jsx(nt,{activeSector:u,scrollProgress:c,reducedMotion:a,onJumpSector:v}),e.jsx(qe,{open:l,onClose:()=>d(!1),onJumpSector:v}),e.jsxs("main",{className:"relative z-10",children:[e.jsx(et,{onJumpSector:v}),e.jsx(rt,{}),e.jsx(st,{telemetryRef:s}),e.jsx(Ze,{reducedMotion:a}),e.jsx(Je,{reducedMotion:a})]})]})}const ve=document.getElementById("root");if(!ve)throw new Error("Root element not found.");be.createRoot(ve).render(e.jsx(ye.StrictMode,{children:e.jsx(It,{})}));
