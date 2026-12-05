const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/FlightLog-B90_J9B1.js","assets/vendor-react-7E34HLIl.js","assets/vendor-motion-B0bkPCb6.js","assets/vendor-three-f254QWUz.js","assets/CommsConsole-BtTHHghi.js","assets/copy-xIgTRLHp.js","assets/CommandPalette-CYCGvzd2.js"])))=>i.map(i=>d[i]);
var Ie=Object.defineProperty;var ke=(t,s,a)=>s in t?Ie(t,s,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[s]=a;var ue=(t,s,a)=>ke(t,typeof s!="symbol"?s+"":s,a);import{R as Y,r as o,j as e,b as De}from"./vendor-react-7E34HLIl.js";import{m as C,u as Oe,A as Be,L as Ue}from"./vendor-motion-B0bkPCb6.js";import{D as W,u as Ae,V as j,C as ee,a as O,M as A,P as de,F as me,T as _e,S as ze,N as Ge,b as pe,R as Ve,c as K,B as q,L as ae,d as ne,A as $,e as Se,f as J,g as je,h as We,E as He,i as Ye,j as $e}from"./vendor-three-f254QWUz.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function a(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(r){if(r.ep)return;r.ep=!0;const l=a(r);fetch(r.href,l)}})();const Ke="modulepreload",qe=function(t){return"/"+t},he={},re=function(s,a,n){let r=Promise.resolve();if(a&&a.length>0){let c=function(u){return Promise.all(u.map(m=>Promise.resolve(m).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),d=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));r=c(a.map(u=>{if(u=qe(u),u in he)return;he[u]=!0;const m=u.endsWith(".css"),v=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${v}`))return;const f=document.createElement("link");if(f.rel=m?"stylesheet":Ke,m||(f.as="script"),f.crossOrigin="",f.href=u,d&&f.setAttribute("nonce",d),document.head.appendChild(f),m)return new Promise((x,p)=>{f.addEventListener("load",x),f.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function l(c){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=c,window.dispatchEvent(i),!i.defaultPrevented)throw c}return r.then(c=>{for(const i of c||[])i.status==="rejected"&&l(i.reason);return s().catch(l)})},xe=t=>{let s;const a=new Set,n=(u,m)=>{const v=typeof u=="function"?u(s):u;if(!Object.is(v,s)){const f=s;s=m??(typeof v!="object"||v===null)?v:Object.assign({},s,v),a.forEach(x=>x(s,f))}},r=()=>s,i={setState:n,getState:r,getInitialState:()=>d,subscribe:u=>(a.add(u),()=>a.delete(u))},d=s=t(n,r,i);return i},Xe=(t=>t?xe(t):xe),Je=t=>t;function Qe(t,s=Je){const a=Y.useSyncExternalStore(t.subscribe,Y.useCallback(()=>s(t.getState()),[t,s]),()=>s(t.getInitialState()));return Y.useDebugValue(a),a}const ve=t=>{const s=Xe(t),a=n=>Qe(s,n);return Object.assign(a,s),a},Ze=(t=>t?ve(t):ve);let _=0;const et=Ze(t=>(W.onStart=(s,a,n)=>{t({active:!0,item:s,loaded:a,total:n,progress:(a-_)/(n-_)*100})},W.onLoad=()=>{t({active:!1})},W.onError=s=>t(a=>({errors:[...a.errors,s]})),W.onProgress=(s,a,n)=>{a===n&&(_=n),t({active:!0,item:s,loaded:a,total:n,progress:(a-_)/(n-_)*100||100})},{errors:[],active:!1,progress:0,item:"",loaded:0,total:0})),fe=1e3,tt=900,st=2800,Q=[{code:"[01]",text:"COMPILING EARTH TERMINATOR SHADER",threshold:0},{code:"[02]",text:"CALIBRATING ORBITAL SPLINE",threshold:45},{code:"[03]",text:"TELEMETRY READY",threshold:88}];function at({reducedMotion:t,canvasReady:s,webglSupported:a,irisStarted:n,onIrisStart:r,onComplete:l}){const{active:c,progress:i,loaded:d,total:u}=et(),[m,v]=o.useState(0),f=o.useRef(typeof performance<"u"?performance.now():0),x=o.useRef(!1);if(o.useEffect(()=>{if(t){r(),l();return}let h=0;const g=w=>{const E=w-f.current,N=Math.min(1,E/fe),T=u>0||d>0,b=!a||s&&(T&&!c&&d>=u||i>=100)||E>=st,S=1-Math.pow(1-N,2.2),M=b?100:Math.min(92,Math.max(i||0,S*88)),F=Math.round(S*M);if(v(P=>Math.max(P,Math.min(100,F))),b&&E>=fe&&!x.current){x.current=!0,v(100),r();return}h=window.requestAnimationFrame(g)};return h=window.requestAnimationFrame(g),()=>window.cancelAnimationFrame(h)},[c,i,d,u,s,a,t,r,l]),o.useEffect(()=>{if(!n||t)return;const h=window.setTimeout(()=>{l()},tt+40);return()=>window.clearTimeout(h)},[n,t,l]),t)return null;const p=String(m).padStart(2,"0"),y=m>=88?Q[2]:m>=45?Q[1]:Q[0];return e.jsxs("div",{"aria-hidden":"true",className:`fixed inset-0 z-10 flex flex-col items-center justify-center bg-[#050608] pointer-events-none select-none transition-opacity duration-500 ${n?"opacity-0":"opacity-100"}`,children:[e.jsxs("div",{className:"relative flex items-center justify-center w-44 h-44",children:[e.jsxs("svg",{viewBox:"0 0 180 180",className:"w-full h-full",children:[e.jsx("circle",{cx:"90",cy:"90",r:"84",fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:"1",strokeDasharray:"10 6",className:"origin-center animate-[spin_14s_linear_infinite]"}),e.jsx("circle",{cx:"90",cy:"90",r:"64",fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:"1",strokeDasharray:"4 6",className:"origin-center animate-[spin_9s_linear_infinite_reverse]"}),e.jsx("circle",{cx:"90",cy:"90",r:"40",fill:"none",stroke:"rgba(255,255,255,0.14)",strokeWidth:"1"})]}),e.jsx("span",{className:"absolute w-1.5 h-1.5 rounded-full bg-[#F8FAFC]"})]}),e.jsxs("div",{className:"mt-6 flex items-center gap-5 tabular-mono text-xs text-[#94A3B8]",children:[e.jsx("span",{children:"HS // ORBITAL TELEMETRY"}),e.jsxs("span",{className:"text-[#F8FAFC]",children:[p,"%"]})]}),e.jsx("div",{className:"mt-3 w-56 h-px bg-white/10 overflow-hidden",children:e.jsx("div",{className:"h-full bg-[#F8FAFC]",style:{width:`${m}%`}})}),e.jsxs("div",{className:"mt-4 tabular-mono text-[11px] text-[#94A3B8] tracking-[0.08em]",children:[y.code," ",y.text]})]})}const nt=t=>(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function rt(t,s,a=[]){if(s==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:nt(t),size:24,node:s,...a.length>0?{aliases:a}:{}}}const ot=t=>{let s="",a=!1;for(const n of t){if(n==="-"||n==="_"||n<=" "){a=s.length>0;continue}s.length===0?s+=n.toLowerCase():s+=a?n.toUpperCase():n,a=!1}return s},it=t=>{const s=ot(t);return s.charAt(0).toUpperCase()+s.slice(1)},te=(...t)=>{const s=new Set;for(const a of t)if(typeof a=="string")for(const n of a.split(/\s+/))n&&s.add(n);return[...s].join(" ")},D={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Z(t){return t!=null}function lt(t,s={}){var f,x;const a=s.attributeNames??{},n=p=>a[p]??p,r=t.size??t.width??D.width,l=t.size??t.height??D.height,c=((f=t.aliases)==null?void 0:f.filter(p=>typeof p=="string"&&p.trim()!=="").map(p=>`lucide-${p}`))??[],i=[...t.name?[`lucide-${t.name}`]:[],...c],d=((x=s.className)==null?void 0:x.split(" ").filter(Boolean))??[],u=s.includeDefaultClasses===!1?te(...d):te("lucide",...i,...d);let m=s.strokeWidth??D["stroke-width"];if(s.absoluteStrokeWidth){const p=Number(m)*Number(t.size??t.width??D.width)/Number(s.size??s.width??D.width);Number.isFinite(p)&&(m=p)}return["svg",{...Object.entries(D).reduce((p,[y,h])=>(p[n(y)]=h,p),{}),..."color"in s&&s.color&&{[n("stroke")]:s.color},..."size"in s&&Z(s.size)&&{[n("width")]:s.size,[n("height")]:s.size},..."width"in s&&Z(s.width)&&{[n("width")]:s.width},..."height"in s&&Z(s.height)&&{[n("height")]:s.height},[n("stroke-width")]:m,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${r} ${l}`,...s.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in s&&s.attributes},t.node.map(p=>{const[y,h,g]=p,w=s.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...h}:h;return g?[y,w,g]:[y,w]})]}function ct(t,s={}){return lt(t,{...s,attributeNames:{...s.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const ut=t=>{if(t==null||typeof t!="object")return!1;for(const s in t)if(Object.prototype.hasOwnProperty.call(t,s)&&(s.startsWith("aria-")||s==="role"||s==="title")&&t[s]!=null)return!0;return!1},dt=o.createContext({}),mt=()=>o.useContext(dt),pt=o.forwardRef(({color:t,size:s,width:a,height:n,strokeWidth:r,absoluteStrokeWidth:l,nonScalingStroke:c,className:i="",children:d,iconNode:u=[],icon:m={node:u,aliases:[],size:24},...v},f)=>{const{size:x=24,strokeWidth:p=2,absoluteStrokeWidth:y=!1,nonScalingStroke:h=!1,color:g="currentColor",className:w=""}=mt()??{},E=!!d||ut(v),[N,T,b=[]]=ct(m,{color:t??g,width:a??s??x,height:n??s??x,strokeWidth:r??p,absoluteStrokeWidth:l??y,nonScalingStroke:c??h,className:te(w,i),hasA11yProp:E,attributes:v});return o.createElement(N,{ref:f,...T},[...b.map(([S,M])=>o.createElement(S,M)),...Array.isArray(d)?d:[d]])});function oe(t,s=[],a=[]){const n=typeof t=="string"?rt(t,s,a):t,r=o.forwardRef(({className:l,...c},i)=>o.createElement(pt,{ref:i,icon:n,className:l,...c}));return n.name&&(r.displayName=it(n.name)),r}const Ee={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};Ee.node;const ht=oe(Ee),Ce={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};Ce.node;const Ne=oe(Ce),Me={name:"command",size:24,node:[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]]};Me.node;const xt=oe(Me),R=[{index:0,code:"01",label:"EARTH",telemetry:"SECTOR 01 // LEO 408 KM",progress:0,anchorId:"earth",coordinate:"28.6139° N · 77.2090° E"},{index:1,code:"02",label:"NEBULA",telemetry:"SECTOR 02 // ORION DRIFT",progress:.25,anchorId:"nebula",coordinate:"CAPABILITIES // TELEMETRY"},{index:2,code:"03",label:"SATURN",telemetry:"SECTOR 03 // RING PLANE 26.7°",progress:.5,anchorId:"saturn",coordinate:"SELECTED WORK // 4 PAYLOADS"},{index:3,code:"04",label:"MARS",telemetry:"SECTOR 04 // TRANSFER ORBIT",progress:.74,anchorId:"mars",coordinate:"FLIGHT LOG // STACK MATRIX"},{index:4,code:"05",label:"COMMS",telemetry:"SECTOR 05 // EVENT HORIZON",progress:.94,anchorId:"comms",coordinate:"SIGNAL // DIRECT UPLINK"}],I={name:"Himansh Sharma",role:"Full-Stack & AI Developer",status:"AVAILABLE",heroBio:"I build practical digital products combining full-stack systems, computer vision pipelines, and applied LLM engineering—shaped until they feel clear, fast, and reliable.",aboutBio:"My work spans applied AI/ML pipelines, YOLOv8 model optimization, conversational LLM systems, full-stack FastAPI/React applications, and high-retention media leadership.",resumeUrl:"/Resume.pdf",email:"himanshsharma046@gmail.com",phone:"+91 7678609018",whatsappUrl:"https://wa.me/917678609018?text=Hi%20Himansh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",githubUrl:"https://github.com/himanshsharmaa",linkedinUrl:"https://linkedin.com/in/himanshsharmaa"},vt=[{value:"20%",label:"YOLOV8 LATENCY REDUCTION",note:"Astor AI computer vision pipeline"},{value:"<200ms",label:"AURA VOICE LATENCY",note:"Whisper + Llama 2 + Edge-TTS loop"},{value:"35%",label:"SIMULATED QUERY SPEEDUP",note:"IBM Granite RAG agent (simulated)"},{value:"70%",label:"EXAMIFY ADMIN EFFICIENCY",note:"Automated evaluation workflows"}],ft=[{code:"01",title:"AI & Computer Vision",subtitle:"// YOLOv8 & OpenCV",summary:"Real-time object detection, facial emotion recognition, and model inference optimization across edge and backend environments.",stack:["YOLOv8","OpenCV","DeepFace","Python"]},{code:"02",title:"LLMs, RAG & Audit Agents",subtitle:"// Llama 2 & IBM Granite",summary:"Conversational retrieval workflows, voice-enabled multimodal assistants, and autonomous database/schema compliance verification agents.",stack:["Llama 2","IBM Granite","DistilBERT","LangChain"]},{code:"03",title:"Full-Stack Web Systems",subtitle:"// FastAPI, React & SQL",summary:"Clean REST architectures pairing Python and PHP backends with structured relational storage in SQLite and MySQL.",stack:["React","FastAPI","PHP","MySQL","SQLite"]},{code:"04",title:"Media Strategy & 3D WebGL",subtitle:"// IKGPTU & Three.js",summary:"Technical campaign production and interactive WebGL interfaces with custom GLSL shaders and disciplined typography.",stack:["Three.js","GLSL","Lenis","Motion Media"]}],gt=[{id:"aura",name:"AURA",tagline:"VOICE MULTIMODAL COMPANION",year:"2026",problem:"Conventional desktop assistants respond mechanically with high turn latency.",solution:"Integrated Whisper speech recognition, Llama 2 reasoning, Edge-TTS synthesis, and OpenCV + DeepFace emotion cues.",impact:"Sub-200ms response pipeline with conversational tone awareness.",tags:["PYTHON","WHISPER","LLAMA 2","DEEPFACE"],visual:"waveform",status:"PRIVATE REPO",githubUrl:null},{id:"ghost-audit",name:"GHOST AUDIT AGENT",tagline:"AUTONOMOUS COMPLIANCE AGENT",year:"2026",problem:"Manual post-deletion privacy verification across logs and schemas misses silent retention gaps.",solution:"Engineered an autonomous Python compliance agent performing automated SQLite schema parsing and log auditing via Pandas.",impact:"Orchestrate'26 National Competitor autonomous verification system.",tags:["PYTHON","SQLITE","PANDAS","AUDIT LOGS"],visual:"route",status:"ORCHESTRATE'26",githubUrl:null},{id:"sentiment-ai",name:"SENTIMENTAI",tagline:"DUAL NLP ANALYTICS PLATFORM",year:"2025",problem:"Single-stage sentiment heuristics fail on sarcasm while heavy transformers add cold overhead.",solution:"Built a FastAPI + JavaScript web platform executing DistilBERT deep classification alongside VADER lexicon scoring stored in SQLite.",impact:"Real-time dual NLP telemetry dashboard with public source code.",tags:["PYTHON","FASTAPI","DISTILBERT","VADER"],visual:"sphere",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/SentimentAI"},{id:"examify",name:"EXAMIFY",tagline:"70% ADMIN EFFICIENCY",year:"2025",problem:"Manual classroom test scheduling and grading slow down academic coordination.",solution:"Developed an RBAC online examination portal using PHP, MySQL, JavaScript, and Tailwind CSS with automated scoring workflows.",impact:"+70% increase in administrative efficiency for class exams and grading.",tags:["PHP","MYSQL","JAVASCRIPT","TAILWIND"],visual:"chart",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify"}],cs=[{id:"astor-ai",category:"experience",period:"FEB 2026 — JUL 2026",org:"Astor AI",role:"AI Software Intern",mode:"HYBRID",summary:"Engineered real-time computer vision detection workflows and fine-tuned YOLOv8 traffic vulnerability models, reducing inference latency by 20%.",tags:["YOLOV8","OPENCV","PYTHON"]},{id:"keplor-tech",category:"experience",period:"AUG 2025 — JAN 2026",org:"Keplor Tech",role:"Founder / Software Lead",mode:"REMOTE",summary:"Directed product engineering and rapid AI prototyping—shipping modular full-stack tools with strict attention to clarity and reliability.",tags:["REACT","FASTAPI","AI SYSTEMS"]},{id:"gfg-ikgptu",category:"experience",period:"MAY 2025 — MAY 2026",org:"GeeksforGeeks Student Chapter (IKGPTU)",role:"Media Team Head",mode:"CAMPUS",summary:"Led visual campaigns and event outreach across 3 campus hackathons—scaling organic engagement by 45% and supporting 500+ registrations.",tags:["MEDIA LEAD","45% ENGAGEMENT","500+ REG"]},{id:"ibm-edunet",category:"experience",period:"JUL 2025 — AUG 2025",org:"IBM / Edunet Foundation",role:"AI & Cloud Intern",mode:"VIRTUAL",summary:"Architected a conversational agent powered by IBM Granite, reducing query resolution time by 35% in simulated evaluation runs.",tags:["IBM GRANITE","RAG","CLOUD"]},{id:"btech-ptu",category:"education",period:"2024 — EXPECTED JUN 2027",org:"Punjab Technical University (Main Campus)",role:"B.Tech in Computer Science & Engineering",summary:"Focused on distributed systems, algorithms, relational databases, and applied machine learning engineering.",tags:["B.TECH CSE","IKGPTU"]},{id:"diploma-gpn",category:"education",period:"2021 — 2024",org:"Government Polytechnic, Nilokheri",role:"Diploma in Computer Science & Engineering",summary:"Built strong foundations in systems programming (C, Python), full-stack web workflows (PHP, JS), and SQL architecture.",tags:["DIPLOMA CSE","FOUNDATIONS"]},{id:"cert-orchestrate",category:"certifications",period:"OCT 2026",org:"Orchestrate'26",role:"National Competitor — Autonomous Compliance Track",summary:"Built and presented Ghost Data Deletion Audit Agent for automated privacy deletion verification across SQLite schemas and logs.",tags:["NATIONAL TRACK","AGENTIC AI"]},{id:"cert-ibm-ai",category:"certifications",period:"JUL 2025",org:"IBM SkillsBuild / AI",role:"GenAI, RAG, LangChain & LLMs",summary:"Verified training covering prompt engineering, retrieval-augmented generation pipelines, and LLM orchestration.",tags:["GENAI","RAG","LANGCHAIN"]},{id:"cert-ibm-cloud",category:"certifications",period:"JUL 2025",org:"IBM Cloud",role:"Cloud Fundamentals",summary:"Core cloud deployment patterns, container basics, and managed AI service architecture.",tags:["IBM CLOUD","ARCHITECTURE"]},{id:"cert-aws-ml",category:"certifications",period:"FEB 2024",org:"AWS Academy",role:"Machine Learning Foundations",summary:"Applied ML lifecycle covering preprocessing, supervised pipelines, and model evaluation metrics.",tags:["AWS","ML FOUNDATIONS"]},{id:"cert-dics",category:"certifications",period:"JAN 2023",org:"DICS",role:"Programming in C & Python",summary:"Foundational certification in memory-aware C programming and Python algorithmic problem solving.",tags:["C","PYTHON"]}],us=[{category:"LANGUAGES & DATABASES",items:["Python","TypeScript","JavaScript","PHP","C","MySQL","SQLite","SQL"]},{category:"AI / ML & COMPUTER VISION",items:["YOLOv8","OpenCV","DeepFace","DistilBERT","VADER","Scikit-learn","Pandas","NumPy"]},{category:"GENERATIVE AI & AGENTS",items:["Llama 2","IBM Granite","Whisper","Edge-TTS","RAG","LangChain","Prompt Engineering"]},{category:"FULL-STACK, WEBGL & CLOUD",items:["React","FastAPI","Three.js / R3F","Tailwind CSS","Git & GitHub","IBM Cloud","AWS"]}];function yt({irisStarted:t,reducedMotion:s,onJumpSector:a}){const[n,r]=I.name.split(" "),l=s||t,c=i=>s?{}:{initial:{y:24,opacity:0},animate:l?{y:0,opacity:1}:{y:24,opacity:0},transition:{duration:.72,delay:.11*i,ease:[.22,1,.36,1]}};return e.jsx("section",{id:"earth","data-sector-index":"0",className:"relative min-h-[108vh] flex items-center pt-24 pb-28 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"max-w-[490px]",children:[e.jsx(C.div,{...c(1),className:"tabular-mono text-xs uppercase text-[#94A3B8] mb-5",children:"SECTOR 01 // LEO 408 KM"}),e.jsxs("h1",{className:"display-title font-semibold text-[#F8FAFC] text-[clamp(3.1rem,6.5vw,5.6rem)] pb-1",children:[e.jsx(C.span,{...c(2),className:"block",children:n}),e.jsx(C.span,{...c(3),className:"block",children:r})]}),e.jsx(C.p,{...c(4),className:"mt-4 font-display font-medium text-xl sm:text-2xl text-[#F8FAFC]/90 tracking-tight",children:I.role}),e.jsx(C.p,{...c(5),className:"mt-5 text-[15px] sm:text-base leading-[1.65] text-[#94A3B8] max-w-lg",children:I.heroBio}),e.jsxs(C.div,{...c(6),className:"mt-9 flex flex-wrap items-center gap-7",children:[e.jsxs("button",{type:"button",onClick:()=>a("saturn"),className:"cta-hairline text-sm sm:text-base font-medium",children:[e.jsx("span",{children:"View Projects"}),e.jsx(Ne,{className:"w-4 h-4","aria-hidden":"true"})]}),e.jsxs("a",{href:I.resumeUrl,download:"Himansh_Sharma_Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"interactive-row inline-flex items-center gap-1.5 text-sm sm:text-base text-[#94A3B8] hover:text-[#F8FAFC] pb-[5px]",children:[e.jsx("span",{children:"Download Resume"}),e.jsx(ht,{className:"w-4 h-4","aria-hidden":"true"})]})]})]})})})}function Te({children:t,delay:s=0,reducedMotion:a=!1,className:n=""}){const r=o.useRef(null),l=Oe(r,{once:!0,amount:.25}),c=a||l;return a?e.jsx("div",{className:n,children:t}):e.jsx("div",{ref:r,className:n,children:e.jsx(C.div,{initial:{clipPath:"inset(0 0 100% 0)",opacity:.25},animate:c?{clipPath:"inset(0 0 0% 0)",opacity:1}:{clipPath:"inset(0 0 100% 0)",opacity:.25},transition:{duration:.7,delay:s,ease:[.22,1,.36,1]},children:t})})}function bt(t){t.currentTarget.querySelectorAll(".spotlight-card").forEach(a=>{const n=a.getBoundingClientRect();a.style.setProperty("--mouse-x",`${t.clientX-n.left}px`),a.style.setProperty("--mouse-y",`${t.clientY-n.top}px`)})}function wt({reducedMotion:t}){const[s,a]=o.useState(0),n=(r=0)=>t?{}:{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.65,delay:r*.06,ease:[.16,1,.3,1]}};return e.jsx("section",{id:"nebula","data-sector-index":"1",className:"relative min-h-[110vh] flex items-center py-28 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16",children:e.jsxs("div",{className:"max-w-6xl mx-auto w-full",children:[e.jsxs(Te,{reducedMotion:t,className:"mb-8",children:[e.jsx("div",{className:"inline-block border border-white/12 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3",children:"[ SIGNAL: ACTIVE // TELEMETRY ]"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]",children:"SYSTEM CAPABILITIES"})]}),e.jsxs("div",{onMouseMove:bt,className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[e.jsxs(C.div,{...n(0),className:"spotlight-card rounded-lg p-6",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#8595AA] mb-2",children:"// PROFILE BRIEF"}),e.jsx("p",{className:"text-[15px] leading-[1.65] text-[#94A3B8]",children:I.aboutBio})]}),e.jsx("div",{className:"grid grid-cols-2 gap-3",children:vt.map((r,l)=>e.jsxs(C.div,{...n(l+1),className:"spotlight-card rounded-lg p-4",children:[e.jsx("div",{className:"font-display font-semibold text-2xl sm:text-3xl text-[#F8FAFC] tabular-nums",children:r.value}),e.jsx("div",{className:"mt-1.5 tabular-mono text-xs text-[#94A3B8] leading-snug",children:r.label}),r.note&&e.jsx("div",{className:"mt-1 text-xs text-[#8595AA] leading-tight",children:r.note})]},r.label))})]}),e.jsxs(C.div,{...n(1),className:"lg:col-span-7 spotlight-card rounded-lg overflow-hidden",children:[e.jsxs("div",{className:"px-6 py-4 border-b border-white/[0.08] flex items-center justify-between",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#F8FAFC]",children:"// CAPABILITIES SYSTEM"}),e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:"04 MODULES"})]}),e.jsx("div",{className:"divide-y divide-white/[0.08]",children:ft.map((r,l)=>{const c=s===l;return e.jsxs("button",{type:"button",onClick:()=>a(l),"aria-expanded":c,className:`interactive-row scroll-mt-24 w-full text-left px-6 py-5 ${c?"bg-white/[0.03]":"hover:bg-white/[0.02]"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-3",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:r.code}),e.jsx("span",{className:"font-display text-lg sm:text-xl font-medium text-[#F8FAFC]",children:r.title})]}),e.jsx("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:r.subtitle})]}),e.jsx(Be,{initial:!1,children:c&&e.jsx(C.div,{initial:t?!1:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:t?void 0:{opacity:0,height:0},transition:{duration:t?0:.32,ease:[.22,1,.36,1]},className:"overflow-hidden",children:e.jsxs("div",{className:"mt-3 pl-0 sm:pl-7 space-y-3",children:[e.jsx("p",{className:"text-sm leading-[1.6] text-[#94A3B8]",children:r.summary}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.stack.map(i=>e.jsxs("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:["[ ",i.toUpperCase()," ]"]},i))})]})},`cap-detail-${r.code}`)})]},r.code)})})]})]})]})})}const ge=Array.from({length:29},(t,s)=>s);function At({activeSector:t,scrollProgress:s,irisStarted:a,reducedMotion:n,onJumpSector:r}){const l=R[t]??R[0],c=String(Math.round(s*100)).padStart(3,"0"),i=n||a;return e.jsxs(e.Fragment,{children:[e.jsxs(C.aside,{"aria-hidden":"true",initial:n?!1:{opacity:0,y:24},animate:i?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:n?0:.72,delay:n?0:.11,ease:[.22,1,.36,1]},className:"hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none flex-col items-center gap-4",children:[e.jsxs("span",{className:"tabular-mono text-[11px] text-[#8595AA] [writing-mode:vertical-rl] rotate-180",children:[c,"% // DEPTH"]}),e.jsx("div",{className:"flex flex-col items-start gap-1.5 py-2 border-l border-white/10 pl-1.5",children:ge.map(d=>{const u=d%7===0,m=Math.round(s*(ge.length-1))===d;return e.jsx("div",{className:"flex items-center gap-1.5",children:e.jsx("span",{className:`block h-px transition-all ${m?"w-3.5 bg-[#F8FAFC]":u?"w-2.5 bg-white/35":"w-1.5 bg-white/12"}`})},d)})}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] [writing-mode:vertical-rl] rotate-180",children:l.telemetry})]}),e.jsx(C.nav,{"aria-label":"Orbital sector scrubber",initial:n?!1:{opacity:0,y:24},animate:i?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:n?0:.72,delay:n?0:.11,ease:[.22,1,.36,1]},className:"fixed bottom-4 inset-x-0 z-30 px-2 sm:px-3 flex justify-center pointer-events-none",children:e.jsx("div",{className:"pointer-events-auto hull-glass rounded-full px-3 sm:px-6 py-2 flex items-center gap-2 sm:gap-4 max-w-full overflow-x-auto no-scrollbar",children:R.map((d,u)=>{const m=u===t;return e.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 shrink-0",children:[e.jsxs("button",{type:"button",onClick:()=>r(d.anchorId),"aria-label":`${d.code} ${d.label}`,"aria-current":m?"step":void 0,className:`relative pb-1 tabular-mono text-[10px] sm:text-xs transition-colors duration-300 whitespace-nowrap ${m?"text-[#F8FAFC]":"text-[#8595AA] hover:text-[#F8FAFC]"}`,children:[e.jsxs("span",{children:[d.code," ",d.label]}),m&&(n?e.jsx("span",{className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}):e.jsx(C.span,{layoutId:"active-scrubber-line",transition:{type:"spring",stiffness:360,damping:32},className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}))]}),u<R.length-1&&e.jsx("span",{className:"hidden sm:inline-block w-3 h-px bg-white/15","aria-hidden":"true"})]},d.anchorId)})})})]})}const St=[{label:"About",id:"earth",index:0},{label:"Capabilities",id:"nebula",index:1},{label:"Projects",id:"saturn",index:2},{label:"Trajectory",id:"mars",index:3},{label:"Comms",id:"comms",index:4}];function jt({activeSector:t,irisStarted:s,reducedMotion:a,onJumpSector:n,onOpenPalette:r}){const l=a||s;return e.jsx(C.header,{initial:a?!1:{opacity:0,y:24},animate:l?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:a?0:.65,delay:a?0:.05,ease:[.22,1,.36,1]},className:"fixed top-4 inset-x-0 z-40 px-2 sm:px-6 pointer-events-none",children:e.jsxs("div",{className:"max-w-6xl mx-auto flex items-center justify-between gap-3",children:[e.jsxs("nav",{"aria-label":"Primary sector navigation",className:"pointer-events-auto hull-glass rounded-full px-2.5 sm:px-5 py-2 flex items-center gap-1.5 sm:gap-5 mx-auto max-w-full",children:[e.jsxs("button",{type:"button",onClick:()=>n(R[0].anchorId),className:"flex items-center gap-2 text-left group shrink-0","aria-label":"Return to Earth orbital sector",children:[e.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",className:"text-[#F8FAFC] shrink-0",children:[e.jsx("polygon",{points:"12 2 21 7 21 17 12 22 3 17 3 7",stroke:"currentColor",strokeWidth:"1.2",strokeOpacity:"0.55"}),e.jsx("text",{x:"12",y:"15",textAnchor:"middle",fill:"currentColor",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",letterSpacing:"0.06em",children:"HS"})]}),e.jsx("span",{className:"hidden sm:inline tabular-mono text-xs text-[#F8FAFC] whitespace-nowrap",children:I.name.toUpperCase()})]}),e.jsx("span",{className:"hidden md:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsx("div",{className:"flex items-center gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar",children:St.map(c=>{const i=t===c.index;return e.jsxs("button",{type:"button",onClick:()=>n(c.id),className:`relative px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-sans transition-colors duration-300 whitespace-nowrap rounded-full ${i?"text-[#F8FAFC]":"text-[#94A3B8] hover:text-[#F8FAFC]"}`,children:[i&&(a?e.jsx("span",{className:"absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10","aria-hidden":"true"}):e.jsx(C.span,{layoutId:"active-nav-line",transition:{type:"spring",stiffness:360,damping:32},className:"absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10","aria-hidden":"true"})),e.jsx("span",{children:c.label})]},c.id)})}),e.jsx("span",{className:"hidden sm:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsxs("button",{type:"button",onClick:r,"aria-label":"Open quick command palette (Ctrl+K or Cmd+K)",className:"hidden sm:inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 tabular-mono text-xs text-[#F8FAFC] interactive-row shrink-0",children:[e.jsx(xt,{className:"w-3 h-3 text-[#94A3B8]","aria-hidden":"true"}),e.jsx("span",{children:"Cmd+K"})]})]}),e.jsxs("div",{className:"hidden lg:flex pointer-events-auto items-center gap-2 tabular-mono text-xs text-[#94A3B8] shrink-0",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_rgba(248,250,252,0.45)]"}),e.jsx("span",{className:"text-[#F8FAFC]",children:I.status})]})]})})}const ye=R.map(t=>t.progress),z=45,Et=51;function Ct(t){let s=1;for(let r=0;r<ye.length;r++){const l=Math.abs(t-ye[r]);l<s&&(s=l)}const a=A.clamp(s/.125,0,1);return .012+Math.sin(a*Math.PI/2)*.01}function Nt({telemetryRef:t,reducedMotion:s,irisStarted:a}){const{camera:n,scene:r}=Ae(),l=o.useRef(s?0:-2.8),c=o.useRef({x:0,y:0}),i=o.useRef(new j(0,.25,6.2+(s?0:-2.8))),d=o.useRef(new j(.65,-.08,0)),u=o.useRef(0),m=o.useRef(z);o.useEffect(()=>{s&&(l.current=0)},[s]);const{posCurve:v,lookCurve:f}=o.useMemo(()=>{const y=[new j(0,.25,6.2),new j(-2.5,1.2,-12),new j(-2.2,.9,-28),new j(.4,.15,-42.5),new j(0,0,-66)],h=[new j(.65,-.08,0),new j(.35,.15,-20),new j(.55,.15,-33),new j(-.9,-.25,-49),new j(0,0,-76)];return{posCurve:new ee(y,!1,"catmullrom",.45),lookCurve:new ee(h,!1,"catmullrom",.45)}},[]),x=o.useMemo(()=>new j,[]),p=o.useMemo(()=>new j,[]);return O((y,h)=>{const g=Math.min(Math.max(h,.001),.1),w=A.clamp(t.current.scrollProgress,0,1),E=Math.abs(w-u.current)/g;if(u.current=w,v.getPointAt(w,x),f.getPointAt(w,p),s)l.current=0,i.current.copy(x),d.current.copy(p),n instanceof de&&n.fov!==z&&(n.fov=z,n.updateProjectionMatrix()),t.current.fogDensity=.012,r.fog instanceof me&&(r.fog.density=.012);else{a&&(l.current=A.damp(l.current,0,3.2,g)),c.current.x=A.damp(c.current.x,t.current.pointerX*.26,3.2,g),c.current.y=A.damp(c.current.y,t.current.pointerY*.16,3.2,g),x.x+=c.current.x,x.y+=c.current.y,x.z+=l.current,i.current.x=A.damp(i.current.x,x.x,4.2,g),i.current.y=A.damp(i.current.y,x.y,4.2,g),i.current.z=A.damp(i.current.z,x.z,4.2,g),d.current.x=A.damp(d.current.x,p.x,5,g),d.current.y=A.damp(d.current.y,p.y,5,g),d.current.z=A.damp(d.current.z,p.z,5,g);const N=A.clamp(z+E*16,z,Et);m.current=A.damp(m.current,N,4.5,g),n instanceof de&&Math.abs(n.fov-m.current)>.01&&(n.fov=m.current,n.updateProjectionMatrix());const T=Ct(w),b=A.damp(t.current.fogDensity,T,4,g);t.current.fogDensity=b,r.fog instanceof me&&(r.fog.density=b)}n.position.copy(i.current),n.lookAt(d.current)}),null}const B=`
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
`;function k(t,s={}){const{srgb:a=!0,wrapClamp:n=!1}=s,[r,l]=o.useState(null);return o.useEffect(()=>{let c=!1,i=null;return new _e().load(t,u=>{const m=u.image,v=(m==null?void 0:m.naturalWidth)??(m==null?void 0:m.width)??0,f=(m==null?void 0:m.naturalHeight)??(m==null?void 0:m.height)??0;if(c||v<=16||f<=16){u.dispose(),c||l(null);return}u.colorSpace=a?ze:Ge,u.wrapS=n?pe:Ve,u.wrapT=pe,u.anisotropy=4,u.needsUpdate=!0,i=u,l(u)},void 0,()=>{c||l(null)}),()=>{c=!0,i&&i.dispose()}},[t,a,n]),r}const be=`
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
`,Mt=`
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform float uHasDay;
  uniform float uHasNight;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${B}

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

    // Subtle transit depth breathing during inter-sector flight without obscuring planet
    float fogBreath = clamp((uFogDensity - 0.012) * 18.0, 0.0, 0.28);
    color = mix(color, vec3(0.0018, 0.0022, 0.0032), fogBreath);

    gl_FragColor = vec4(color, 1.0);
  }
`,Tt=`
  uniform sampler2D uCloudMap;
  uniform float uHasClouds;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${B}

  void main() {
    float alpha = uHasClouds > 0.5
      ? texture2D(uCloudMap, vUv).r
      : smoothstep(0.15, 0.58, fbm3(vObjectPos * 4.5));

    float sunFactor = smoothstep(-0.16, 0.34, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 cloudTone = vec3(0.84, 0.89, 0.96) * (0.03 + 0.95 * sunFactor);
    gl_FragColor = vec4(cloudTone, alpha * 0.36 * sunFactor);
  }
`,Ft=`
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    vViewNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Pt=`
  uniform vec3 uSunDir;
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.6);
    float sunWrap = smoothstep(-0.35, 0.35, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 halo = vec3(0.66, 0.74, 0.84) * 0.42;
    gl_FragColor = vec4(halo, fresnel * (0.12 + 0.88 * sunWrap));
  }
`;function Lt({telemetryRef:t,reducedMotion:s}){const a=o.useRef(null),n=o.useRef(null),r=k("/textures/earth_day.jpg",{srgb:!0}),l=k("/textures/earth_night.jpg",{srgb:!0}),c=k("/textures/earth_clouds.jpg",{srgb:!1}),i=o.useMemo(()=>{const x=new Uint8Array([0,0,0,255]),p=new K(x,1,1);return p.needsUpdate=!0,p},[]),d=o.useMemo(()=>new j(-.92,.28,-.26).normalize(),[]),u=o.useMemo(()=>({uDayMap:{value:i},uNightMap:{value:i},uHasDay:{value:0},uHasNight:{value:0},uFogDensity:{value:.012},uSunDir:{value:d}}),[i,d]),m=o.useMemo(()=>({uCloudMap:{value:i},uHasClouds:{value:0},uSunDir:{value:d}}),[i,d]),v=o.useMemo(()=>({uSunDir:{value:d}}),[d]);o.useEffect(()=>{u.uDayMap.value=r??i,u.uHasDay.value=r?1:0},[r,i,u]),o.useEffect(()=>{u.uNightMap.value=l??i,u.uHasNight.value=l?1:0},[l,i,u]),o.useEffect(()=>{m.uCloudMap.value=c??i,m.uHasClouds.value=c?1:0},[c,i,m]);const f=o.useMemo(()=>{const x=[];for(let g=0;g<=96;g++){const w=g/96*Math.PI*2;x.push(new j(Math.cos(w)*2.86,Math.sin(w)*2.86,0))}const p=new q().setFromPoints(x),y=new ae({color:"#94A3B8",transparent:!0,opacity:.14}),h=new ne(p,y);return h.rotation.set(.12,-.18,.2),h},[]);return o.useEffect(()=>()=>{f.geometry.dispose(),f.material.dispose(),i.dispose()},[f,i]),O((x,p)=>{u.uFogDensity.value=t.current.fogDensity,!s&&(a.current&&(a.current.rotation.y+=p*.016),n.current&&(n.current.rotation.y+=p*.021))}),e.jsxs("group",{position:[3.06,-.46,-.45],children:[e.jsxs("mesh",{ref:a,rotation:[.28,-.18,-.18],children:[e.jsx("sphereGeometry",{args:[2.52,72,72]}),e.jsx("shaderMaterial",{uniforms:u,vertexShader:be,fragmentShader:Mt})]}),e.jsxs("mesh",{ref:n,rotation:[.28,-.14,-.18],children:[e.jsx("sphereGeometry",{args:[2.542,64,64]}),e.jsx("shaderMaterial",{uniforms:m,vertexShader:be,fragmentShader:Tt,transparent:!0,depthWrite:!1})]}),e.jsxs("mesh",{scale:1.028,children:[e.jsx("sphereGeometry",{args:[2.52,64,64]}),e.jsx("shaderMaterial",{uniforms:v,vertexShader:Ft,fragmentShader:Pt,side:Se,transparent:!0,blending:$,depthWrite:!1})]}),e.jsx("primitive",{object:f})]})}const Rt=`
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
`,It=`
  uniform sampler2D uMarsMap;
  uniform float uHasMars;
  uniform float uVisibility;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${B}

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

    float fogBreath = clamp((uFogDensity - 0.012) * 18.0, 0.0, 0.28);
    color = mix(color, vec3(0.0018, 0.0022, 0.0032), fogBreath);

    gl_FragColor = vec4(color, uVisibility);
  }
`;function kt({telemetryRef:t,reducedMotion:s}){const a=o.useRef(null),n=o.useRef(null),r=k("/textures/mars.jpg",{srgb:!0}),l=o.useMemo(()=>{const u=new K(new Uint8Array([0,0,0,255]),1,1);return u.needsUpdate=!0,u},[]),c=o.useMemo(()=>new j(.68,.36,.62).normalize(),[]),i=o.useMemo(()=>({uMarsMap:{value:l},uHasMars:{value:0},uVisibility:{value:0},uFogDensity:{value:.012},uSunDir:{value:c}}),[l,c]);o.useEffect(()=>{i.uMarsMap.value=r??l,i.uHasMars.value=r?1:0},[r,l,i]);const d=o.useMemo(()=>{const m=new ee([new j(-4.6,-1.6,-42.5),new j(-2.6,-.35,-49.2),new j(.4,.55,-53.8),new j(3.4,.95,-58.5)]).getPoints(96),v=new q().setFromPoints(m),f=new ae({color:"#94A3B8",transparent:!0,opacity:.42});return new ne(v,f)},[]);return o.useEffect(()=>()=>{d.geometry.dispose(),d.material.dispose(),l.dispose()},[d,l]),O((u,m)=>{const v=t.current.scrollProgress,f=A.smoothstep(v,.54,.66)*(1-A.smoothstep(v,.82,.92));i.uVisibility.value=f,i.uFogDensity.value=t.current.fogDensity,d.material.opacity=.42*f,a.current&&(a.current.visible=f>.01),!(f<=.01||s||!n.current)&&(n.current.rotation.y+=m*.025)}),e.jsxs("group",{ref:a,children:[e.jsxs("mesh",{ref:n,position:[-2.6,-.35,-49.2],rotation:[.14,0,-.18],children:[e.jsx("sphereGeometry",{args:[1.38,64,64]}),e.jsx("shaderMaterial",{uniforms:i,vertexShader:Rt,fragmentShader:It,transparent:!0})]}),e.jsx("primitive",{object:d})]})}const Dt=`
  attribute float aScale;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aScale * (170.0 / max(-mvPos.z, 1.0)), 1.0, 2.8);
    gl_Position = projectionMatrix * mvPos;
  }
`,Ot=`
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vec3(0.86, 0.90, 0.95), soft * vAlpha);
  }
`,we=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Bt=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${B}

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
`,Ut=`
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
`;function _t({telemetryRef:t,reducedMotion:s}){const a=o.useRef(null),n=o.useRef(null),r=k("/textures/stars_milky_way.jpg",{srgb:!0}),l=o.useMemo(()=>{const u=new K(new Uint8Array([0,0,0,255]),1,1);return u.needsUpdate=!0,u},[]),c=o.useMemo(()=>{const m=new Float32Array(12e3),v=new Float32Array(4e3),f=new Float32Array(4e3);let x=1337;const p=()=>(x=x*16807%2147483647,(x-1)/2147483646);for(let h=0;h<4e3;h++)m[h*3]=(p()-.5)*90,m[h*3+1]=(p()-.5)*60,m[h*3+2]=14-p()*116,v[h]=.45+p()*1.25,f[h]=.12+p()*.46;const y=new q;return y.setAttribute("position",new J(m,3)),y.setAttribute("aScale",new J(v,1)),y.setAttribute("aAlpha",new J(f,1)),y},[]),i=o.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]),d=o.useMemo(()=>({uSkyMap:{value:l},uHasSky:{value:0}}),[l]);return o.useEffect(()=>{d.uSkyMap.value=r??l,d.uHasSky.value=r?1:0},[r,l,d]),o.useEffect(()=>()=>{c.dispose(),l.dispose()},[c,l]),O(({clock:u},m)=>{const v=t.current.scrollProgress,f=A.smoothstep(v,.1,.22)*(1-A.smoothstep(v,.34,.46));i.uVisibility.value=f,n.current&&(n.current.visible=f>.01),!s&&(i.uTime.value=u.getElapsedTime(),a.current&&(a.current.rotation.z+=m*.002))}),e.jsxs("group",{children:[e.jsxs("mesh",{position:[0,0,-35],children:[e.jsx("sphereGeometry",{args:[155,32,32]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:we,fragmentShader:Ut,side:Se,depthWrite:!1})]}),e.jsx("points",{ref:a,geometry:c,children:e.jsx("shaderMaterial",{vertexShader:Dt,fragmentShader:Ot,transparent:!0,depthWrite:!1,blending:$})}),e.jsxs("mesh",{ref:n,position:[.4,.3,-20.5],rotation:[.14,.08,-.22],children:[e.jsx("planeGeometry",{args:[28,12]}),e.jsx("shaderMaterial",{uniforms:i,vertexShader:we,fragmentShader:Bt,transparent:!0,depthWrite:!1,blending:$,side:je})]})]})}const H=new j(3.05,.1,-33.2),se=1.38,Fe=2.48,zt=`
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Gt=`
  uniform sampler2D uSaturnMap;
  uniform float uHasMap;
  uniform float uVisibility;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${B}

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

    float fogBreath = clamp((uFogDensity - 0.012) * 18.0, 0.0, 0.28);
    finalColor = mix(finalColor, vec3(0.0018, 0.0022, 0.0032), fogBreath);

    gl_FragColor = vec4(finalColor, uVisibility);
  }
`,Vt=`
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Wt=`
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
    float r = clamp((dist - ${se.toFixed(2)}) / (${Fe.toFixed(2)} - ${se.toFixed(2)}), 0.0, 1.0);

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
`;function Ht({telemetryRef:t,reducedMotion:s}){const a=o.useRef(null),n=o.useRef(null),r=k("/textures/saturn.jpg",{srgb:!0}),l=k("/textures/saturn_ring.png",{srgb:!0,wrapClamp:!0}),c=o.useRef([null,null,null,null]),i=o.useMemo(()=>{const x=new K(new Uint8Array([255,255,255,255]),1,1);return x.needsUpdate=!0,x},[]),d=o.useMemo(()=>new j(-.76,.44,.48).normalize(),[]),u=o.useMemo(()=>({uSaturnMap:{value:i},uHasMap:{value:0},uVisibility:{value:0},uFogDensity:{value:.012},uSunDir:{value:d}}),[i,d]),m=o.useMemo(()=>({uRingMap:{value:i},uHasRing:{value:0},uVisibility:{value:0},uSunDir:{value:d},uPlanetCenter:{value:H},uPlanetRadius:{value:.94}}),[i,d]);o.useEffect(()=>{u.uSaturnMap.value=r??i,u.uHasMap.value=r?1:0},[r,i,u]),o.useEffect(()=>{m.uRingMap.value=l??i,m.uHasRing.value=l?1:0},[l,i,m]);const v=o.useMemo(()=>{const x=[];for(let h=0;h<=96;h++){const g=h/96*Math.PI*2;x.push(new j(Math.cos(g)*2.74,0,Math.sin(g)*2.74))}const p=new q().setFromPoints(x),y=new ae({color:"#94A3B8",transparent:!0,opacity:.16});return new ne(p,y)},[]);o.useEffect(()=>()=>{v.geometry.dispose(),v.material.dispose(),i.dispose()},[v,i]);const f=o.useMemo(()=>[.65,2.25,3.85,5.1],[]);return O(({clock:x},p)=>{const y=t.current.scrollProgress,h=A.smoothstep(y,.28,.4)*(1-A.smoothstep(y,.58,.7));if(u.uVisibility.value=h,u.uFogDensity.value=t.current.fogDensity,m.uVisibility.value=h,v.material.opacity=.16*h,a.current&&(a.current.visible=h>.01),h<=.01)return;n.current&&!s&&(n.current.rotation.y+=p*.032);const g=t.current.hoveredProjectIndex,w=s?0:x.getElapsedTime();c.current.forEach((E,N)=>{if(!E)return;const T=f[N]+w*.06;E.position.set(Math.cos(T)*2.74,.06*Math.sin(T*2),Math.sin(T)*2.74);const b=g===N,S=b?1.85:1,M=A.damp(E.scale.x,S,8,p);E.scale.setScalar(M);const F=E.material;F.opacity=A.damp(F.opacity,(b?.96:.48)*h,8,p)})}),e.jsxs("group",{ref:a,scale:.94,position:[H.x,H.y,H.z],rotation:[A.degToRad(18),A.degToRad(-8),A.degToRad(26.7)],children:[e.jsxs("mesh",{ref:n,children:[e.jsx("sphereGeometry",{args:[1,64,64]}),e.jsx("shaderMaterial",{uniforms:u,vertexShader:zt,fragmentShader:Gt,transparent:!0})]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],children:[e.jsx("ringGeometry",{args:[se,Fe,128]}),e.jsx("shaderMaterial",{uniforms:m,vertexShader:Vt,fragmentShader:Wt,transparent:!0,side:je,depthWrite:!1})]}),e.jsx("primitive",{object:v}),[0,1,2,3].map(x=>e.jsxs("mesh",{ref:p=>{c.current[x]=p},position:[Math.cos(f[x])*2.74,0,Math.sin(f[x])*2.74],children:[e.jsx("octahedronGeometry",{args:[.045,0]}),e.jsx("meshBasicMaterial",{color:"#F8FAFC",transparent:!0,opacity:.48})]},x))]})}const Yt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,$t=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${B}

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
`;function Kt({telemetryRef:t,reducedMotion:s}){const a=o.useRef(null),n=o.useRef(null),{camera:r}=Ae(),l=o.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]);return O(({clock:c})=>{const i=t.current.scrollProgress,d=i>.84?A.smoothstep(i,.84,.94):0;l.uVisibility.value=d,a.current&&(a.current.visible=d>.01),!(d<=.01)&&(s||(l.uTime.value=c.getElapsedTime()),n.current&&n.current.quaternion.copy(r.quaternion))}),e.jsxs("group",{ref:a,position:[0,0,-76],children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[1.18,48,48]}),e.jsx("meshBasicMaterial",{color:"#050608"})]}),e.jsxs("mesh",{ref:n,children:[e.jsx("planeGeometry",{args:[11.5,11.5]}),e.jsx("shaderMaterial",{uniforms:l,vertexShader:Yt,fragmentShader:$t,transparent:!0,blending:$,depthWrite:!1})]})]})}class qt extends o.Component{constructor(){super(...arguments);ue(this,"state",{hasError:!1})}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?null:this.props.children}}function Xt(){if(typeof window>"u")return!1;try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")))}catch{return!1}}function Jt({telemetryRef:t,reducedMotion:s,irisStarted:a,onCanvasReady:n,onWebGLStatus:r}){const[l,c]=o.useState(!0),[i,d]=o.useState(!1),[u,m]=o.useState(!0),[v,f]=o.useState(!1),[x,p]=o.useState(!1),y=o.useDeferredValue(x);return o.useEffect(()=>{const h=Xt();c(h),r(h),h||n(),m(window.innerWidth>=768);const g=()=>m(window.innerWidth>=768);return window.addEventListener("resize",g,{passive:!0}),()=>window.removeEventListener("resize",g)},[n,r]),o.useEffect(()=>{if(!v||!a)return;let h=!1,g=null,w=null;const E=()=>{h||o.startTransition(()=>{p(!0)})},N=window;return typeof N.requestIdleCallback=="function"?g=N.requestIdleCallback(E,{timeout:300}):w=window.setTimeout(E,150),()=>{h=!0,g!==null&&typeof N.cancelIdleCallback=="function"&&N.cancelIdleCallback(g),w!==null&&window.clearTimeout(w)}},[v,a]),!l||i?e.jsxs("div",{"aria-hidden":"true","data-space-fallback":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:[e.jsx("div",{className:"absolute inset-0 opacity-65",style:{background:"radial-gradient(60% 50% at 76% 56%, rgba(148, 163, 184, 0.14), rgba(5, 6, 8, 0) 68%), radial-gradient(36% 36% at 24% 28%, rgba(226, 232, 240, 0.06), transparent 72%)"}}),e.jsx("div",{className:"absolute inset-0 opacity-30",style:{backgroundImage:"radial-gradient(1px 1px at 14% 22%, #F8FAFC, transparent), radial-gradient(1px 1px at 38% 66%, #94A3B8, transparent), radial-gradient(1px 1px at 64% 18%, #F8FAFC, transparent), radial-gradient(1px 1px at 84% 48%, #E2E8F0, transparent), radial-gradient(1px 1px at 52% 84%, #94A3B8, transparent)",backgroundSize:"360px 360px"}})]}):e.jsx("div",{"aria-hidden":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:e.jsxs(We,{dpr:[1,1.5],gl:{antialias:!0,powerPreference:"high-performance"},camera:{fov:45,near:.1,far:250,position:[0,.25,s?6.2:3.4]},onCreated:({gl:h})=>{h.toneMapping=$e,h.toneMappingExposure=1.05,h.domElement.addEventListener("webglcontextlost",g=>{g.preventDefault(),d(!0)}),f(!0),n()},children:[e.jsx("color",{attach:"background",args:["#050608"]}),e.jsx("fogExp2",{attach:"fog",args:["#050608",.012]}),e.jsx("ambientLight",{intensity:.22,color:"#CBD5E1"}),e.jsx("directionalLight",{position:[-8,4,6],intensity:1.1,color:"#E2E8F0"}),e.jsx(Nt,{telemetryRef:t,reducedMotion:s,irisStarted:a}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(Lt,{telemetryRef:t,reducedMotion:s})}),y&&e.jsxs(o.Suspense,{fallback:null,children:[e.jsx(_t,{telemetryRef:t,reducedMotion:s}),e.jsx(Ht,{telemetryRef:t,reducedMotion:s}),e.jsx(kt,{telemetryRef:t,reducedMotion:s}),e.jsx(Kt,{telemetryRef:t,reducedMotion:s})]}),u&&e.jsx(qt,{children:e.jsx(He,{multisampling:0,children:e.jsx(Ye,{luminanceThreshold:.85,intensity:.32,mipmapBlur:!0})})})]})})}function Qt({visual:t}){return t==="waveform"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("path",{d:"M 8 34 Q 20 14, 32 34 T 56 30 T 80 36 T 104 26",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.82",strokeWidth:"1.2"}),e.jsx("path",{d:"M 8 38 Q 22 22, 36 38 T 64 26 T 90 40 L 104 34",fill:"none",stroke:"#94A3B8",strokeOpacity:"0.45",strokeWidth:"1"}),e.jsx("line",{x1:"8",y1:"47",x2:"104",y2:"47",stroke:"rgba(255,255,255,0.12)",strokeWidth:"0.75"})]}):t==="route"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("path",{d:"M 14 44 L 36 30 L 62 34 L 96 16",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.75",strokeWidth:"1.15"}),e.jsx("path",{d:"M 22 18 L 62 34 L 84 46",fill:"none",stroke:"#94A3B8",strokeOpacity:"0.45",strokeWidth:"0.9",strokeDasharray:"2 2"}),e.jsx("circle",{cx:"36",cy:"30",r:"2.2",fill:"#F8FAFC"}),e.jsx("circle",{cx:"62",cy:"34",r:"2.2",fill:"#F8FAFC"}),e.jsx("circle",{cx:"96",cy:"16",r:"2.2",fill:"#94A3B8"})]}):t==="sphere"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("circle",{cx:"56",cy:"30",r:"22",fill:"none",stroke:"rgba(248,250,252,0.45)",strokeWidth:"1"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"22",ry:"9",fill:"none",stroke:"rgba(148,163,184,0.4)",strokeWidth:"0.8"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"9",ry:"22",fill:"none",stroke:"rgba(148,163,184,0.4)",strokeWidth:"0.8"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"22",ry:"15",transform:"rotate(-24 56 30)",fill:"none",stroke:"rgba(248,250,252,0.22)",strokeWidth:"0.8"})]}):e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("text",{x:"102",y:"14",textAnchor:"end",fill:"#F8FAFC",fontSize:"8",fontFamily:"JetBrains Mono, monospace",children:"+70%"}),e.jsx("path",{d:"M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18 L 102 52 L 10 52 Z",fill:"rgba(248,250,252,0.09)"}),e.jsx("path",{d:"M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.82",strokeWidth:"1.2"})]})}function Zt({telemetryRef:t,reducedMotion:s}){function a(r){r.currentTarget.querySelectorAll(".spotlight-card").forEach(c=>{const i=c.getBoundingClientRect();c.style.setProperty("--mouse-x",`${r.clientX-i.left}px`),c.style.setProperty("--mouse-y",`${r.clientY-i.top}px`)})}const n=r=>s?{}:{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.65,delay:r*.06,ease:[.16,1,.3,1]}};return e.jsx("section",{id:"saturn","data-sector-index":"2",className:"relative min-h-[115vh] flex items-center pt-28 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"lg:w-[68%] xl:w-[66%]",children:[e.jsxs(Te,{reducedMotion:s,className:"mb-5",children:[e.jsx("div",{className:"inline-block border border-white/15 rounded-sm px-2.5 py-0.5 tabular-mono text-xs text-[#94A3B8] mb-2",children:"SELECTED WORK (4)"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC] tracking-tight",children:"PROJECTS"})]}),e.jsx("div",{onMouseMove:a,className:"grid grid-cols-1 md:grid-cols-2 gap-3.5",children:gt.map((r,l)=>e.jsxs(C.article,{...n(l),onMouseEnter:()=>{t.current.hoveredProjectIndex=l},onMouseLeave:()=>{t.current.hoveredProjectIndex=null},onFocus:()=>{t.current.hoveredProjectIndex=l},onBlur:()=>{t.current.hoveredProjectIndex=null},className:"spotlight-card rounded-md p-4 sm:p-5 flex flex-col justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("h3",{className:"font-display font-medium text-lg sm:text-xl text-[#F8FAFC]",children:r.name}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] text-right",children:r.tagline})]}),e.jsxs("div",{className:"mt-3 flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1 min-w-0",children:[e.jsx("div",{className:"tabular-mono text-[11px] text-[#8595AA]",children:"PROBLEM / SOLUTION / IMPACT"}),e.jsxs("p",{className:"text-[13px] leading-[1.45] text-[#94A3B8]",children:[r.solution," ",e.jsx("span",{className:"text-[#F8FAFC]",children:r.impact})]})]}),e.jsx(Qt,{visual:r.visual})]})]}),e.jsxs("div",{className:"pt-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2",children:[e.jsx("div",{className:"flex flex-wrap gap-x-2 gap-y-1",children:r.tags.slice(0,3).map(c=>e.jsxs("span",{className:"tabular-mono text-[11px] text-[#94A3B8]",children:["[ ",c," ]"]},c))}),r.githubUrl?e.jsxs("a",{href:r.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 tabular-mono text-xs text-[#F8FAFC] hover:underline underline-offset-4",children:[e.jsx("span",{children:"REPO"}),e.jsx(Ne,{className:"w-3.5 h-3.5","aria-hidden":"true"})]}):e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:r.status})]})]},r.id))})]})})})}const es=o.lazy(()=>re(()=>import("./FlightLog-B90_J9B1.js"),__vite__mapDeps([0,1,2,3])).then(t=>({default:t.FlightLog}))),ts=o.lazy(()=>re(()=>import("./CommsConsole-BtTHHghi.js"),__vite__mapDeps([4,1,2,5,3])).then(t=>({default:t.CommsConsole}))),ss=o.lazy(()=>re(()=>import("./CommandPalette-CYCGvzd2.js"),__vite__mapDeps([6,1,2,5,3])).then(t=>({default:t.CommandPalette})));function as(){const t=o.useRef({scrollProgress:0,pointerX:0,pointerY:0,hoveredProjectIndex:null,fogDensity:.012}),s=o.useRef(null),[a,n]=o.useState(()=>typeof window<"u"?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1),[r,l]=o.useState(!1),[c,i]=o.useState(!0),[d,u]=o.useState(a),[m,v]=o.useState(a),[f,x]=o.useState(!1),[p,y]=o.useState(0),[h,g]=o.useState(0);o.useEffect(()=>{const b=window.matchMedia("(prefers-reduced-motion: reduce)"),S=()=>{n(b.matches),b.matches&&(u(!0),v(!0))};return S(),b.addEventListener("change",S),()=>b.removeEventListener("change",S)},[]),o.useEffect(()=>{let b=-1;const S=U=>{const Le=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),X=Math.min(1,Math.max(0,U/Le));t.current.scrollProgress=X;const ie=Math.round(X*100);ie!==b&&(b=ie,g(X));let le=0;const Re=window.innerHeight*.45;for(let V=0;V<R.length;V++){const ce=document.getElementById(R[V].anchorId);if(!ce)continue;ce.getBoundingClientRect().top<=Re&&(le=V)}y(le)},M=()=>S(window.scrollY);window.addEventListener("scroll",M,{passive:!0}),M();const F=new ResizeObserver(()=>{S(window.scrollY)});if(F.observe(document.documentElement),a)return s.current=null,()=>{F.disconnect(),window.removeEventListener("scroll",M)};const P=new Ue({lerp:.07,duration:1.4,smoothWheel:!0,wheelMultiplier:.9,touchMultiplier:1.4});s.current=P,P.on("scroll",({scroll:U})=>{S(U)});let L=0;const G=U=>{P.raf(U),L=window.requestAnimationFrame(G)};return L=window.requestAnimationFrame(G),()=>{F.disconnect(),window.cancelAnimationFrame(L),P.destroy(),s.current=null,window.removeEventListener("scroll",M)}},[a]),o.useEffect(()=>{const b=S=>{t.current.pointerX=S.clientX/window.innerWidth*2-1,t.current.pointerY=-(S.clientY/window.innerHeight*2-1)};return window.addEventListener("pointermove",b,{passive:!0}),()=>window.removeEventListener("pointermove",b)},[]),o.useEffect(()=>{const b=S=>{(S.metaKey||S.ctrlKey)&&S.key.toLowerCase()==="k"&&(S.preventDefault(),x(M=>!M))};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[]);const w=o.useCallback(b=>{const S=L=>{s.current&&!a?s.current.scrollTo(L,{duration:1.6,easing:G=>1-Math.pow(1-G,4)}):L.scrollIntoView({behavior:a?"auto":"smooth"})},M=document.getElementById(b);if(M){S(M);return}let F=0;const P=()=>{const L=document.getElementById(b);if(L){S(L);return}F+=1,F<120&&window.requestAnimationFrame(P)};window.requestAnimationFrame(P)},[a]),E=o.useCallback(()=>l(!0),[]),N=o.useCallback(()=>u(!0),[]),T=o.useCallback(()=>v(!0),[]);return e.jsxs("div",{className:"relative min-h-screen bg-[#050608] text-[#F8FAFC]",children:[!m&&e.jsx(at,{reducedMotion:a,canvasReady:r,webglSupported:c,irisStarted:d,onIrisStart:N,onComplete:T}),e.jsxs(C.div,{initial:a?!1:{clipPath:"circle(0% at 50% 50%)"},animate:m?{clipPath:"none"}:d?{clipPath:"circle(150% at 50% 50%)"}:{clipPath:"circle(0% at 50% 50%)"},transition:{duration:a||m?0:.9,ease:[.16,1,.3,1]},className:"relative z-20 min-h-screen",children:[e.jsx(Jt,{telemetryRef:t,reducedMotion:a,irisStarted:d,onCanvasReady:E,onWebGLStatus:i}),e.jsx(jt,{activeSector:p,irisStarted:d,reducedMotion:a,onJumpSector:w,onOpenPalette:()=>x(!0)}),e.jsx(At,{activeSector:p,scrollProgress:h,irisStarted:d,reducedMotion:a,onJumpSector:w}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(ss,{open:f,reducedMotion:a,onClose:()=>x(!1),onJumpSector:w})}),e.jsxs("main",{className:"relative z-10",children:[e.jsx(yt,{irisStarted:d,reducedMotion:a,onJumpSector:w}),e.jsx(wt,{reducedMotion:a}),e.jsx(Zt,{telemetryRef:t,reducedMotion:a}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(es,{reducedMotion:a})}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(ts,{reducedMotion:a})})]})]})]})}const Pe=document.getElementById("root");if(!Pe)throw new Error("Root element not found.");De.createRoot(Pe).render(e.jsx(Y.StrictMode,{children:e.jsx(as,{})}));export{Ne as A,cs as F,Te as M,I as P,us as S,R as a,oe as c};
