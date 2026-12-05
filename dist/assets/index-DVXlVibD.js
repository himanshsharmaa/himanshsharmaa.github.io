const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ProjectsGrid-DUGy-dQ2.js","assets/vendor-react-7E34HLIl.js","assets/vendor-motion-B0bkPCb6.js","assets/vendor-three-f254QWUz.js","assets/FlightLog-DnbpNL7r.js","assets/CommsConsole-DxLih44p.js","assets/copy-C86WFqsu.js","assets/CommandPalette-BuaFZVI_.js"])))=>i.map(i=>d[i]);
var Pe=Object.defineProperty;var Ie=(t,a,s)=>a in t?Pe(t,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[a]=s;var ce=(t,a,s)=>Ie(t,typeof a!="symbol"?a+"":a,s);import{R as H,r,j as e,b as Le}from"./vendor-react-7E34HLIl.js";import{m as j,u as Fe,A as De,L as Oe}from"./vendor-motion-B0bkPCb6.js";import{D as G,u as we,V as S,C as Z,a as D,M as A,P as ue,F as de,T as ke,S as _e,N as Ue,b as me,R as Be,c as Y,B as $,L as ae,d as se,A as W,e as Ae,f as X,g as Se,h as ze,E as Ge,i as Ve,j as He}from"./vendor-three-f254QWUz.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const m of l.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&n(m)}).observe(document,{childList:!0,subtree:!0});function s(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(i){if(i.ep)return;i.ep=!0;const l=s(i);fetch(i.href,l)}})();const We="modulepreload",Ye=function(t){return"/"+t},pe={},K=function(a,s,n){let i=Promise.resolve();if(s&&s.length>0){let m=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),u=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=m(s.map(c=>{if(c=Ye(c),c in pe)return;pe[c]=!0;const d=c.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${f}`))return;const x=document.createElement("link");if(x.rel=d?"stylesheet":We,d||(x.as="script"),x.crossOrigin="",x.href=c,u&&x.setAttribute("nonce",u),document.head.appendChild(x),d)return new Promise((h,p)=>{x.addEventListener("load",h),x.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function l(m){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=m,window.dispatchEvent(o),!o.defaultPrevented)throw m}return i.then(m=>{for(const o of m||[])o.status==="rejected"&&l(o.reason);return a().catch(l)})},ve=t=>{let a;const s=new Set,n=(c,d)=>{const f=typeof c=="function"?c(a):c;if(!Object.is(f,a)){const x=a;a=d??(typeof f!="object"||f===null)?f:Object.assign({},a,f),s.forEach(h=>h(a,x))}},i=()=>a,o={setState:n,getState:i,getInitialState:()=>u,subscribe:c=>(s.add(c),()=>s.delete(c))},u=a=t(n,i,o);return o},$e=(t=>t?ve(t):ve),Ke=t=>t;function Xe(t,a=Ke){const s=H.useSyncExternalStore(t.subscribe,H.useCallback(()=>a(t.getState()),[t,a]),()=>a(t.getInitialState()));return H.useDebugValue(s),s}const he=t=>{const a=$e(t),s=n=>Xe(a,n);return Object.assign(s,a),s},qe=(t=>t?he(t):he);let U=0;const Je=qe(t=>(G.onStart=(a,s,n)=>{t({active:!0,item:a,loaded:s,total:n,progress:(s-U)/(n-U)*100})},G.onLoad=()=>{t({active:!1})},G.onError=a=>t(s=>({errors:[...s.errors,a]})),G.onProgress=(a,s,n)=>{s===n&&(U=n),t({active:!0,item:a,loaded:s,total:n,progress:(s-U)/(n-U)*100||100})},{errors:[],active:!1,progress:0,item:"",loaded:0,total:0})),fe=1600,Qe=1100,Ze=2800,q=[{code:"[01]",text:"COMPILING EARTH TERMINATOR SHADER",threshold:0},{code:"[02]",text:"CALIBRATING ORBITAL SPLINE",threshold:45},{code:"[03]",text:"TELEMETRY READY",threshold:88}];function et({reducedMotion:t,canvasReady:a,webglSupported:s,irisStarted:n,onIrisStart:i,onComplete:l}){const{active:m,progress:o,loaded:u,total:c}=Je(),[d,f]=r.useState(0),x=r.useRef(typeof performance<"u"?performance.now():0),h=r.useRef(!1);if(r.useEffect(()=>{if(t){i(),l();return}let v=0;const g=E=>{const C=E-x.current,T=Math.min(1,C/fe),N=c>0||u>0,b=!s||a&&(N&&!m&&u>=c||o>=100)||C>=Ze,w=1-Math.pow(1-T,2.2),M=b?100:Math.min(92,Math.max(o||0,w*88)),R=Math.round(w*M);if(f(k=>Math.max(k,Math.min(100,R))),b&&C>=fe&&!h.current){h.current=!0,f(100),i();return}v=window.requestAnimationFrame(g)};return v=window.requestAnimationFrame(g),()=>window.cancelAnimationFrame(v)},[m,o,u,c,a,s,t,i,l]),r.useEffect(()=>{if(!n||t)return;const v=window.setTimeout(()=>{l()},Qe+40);return()=>window.clearTimeout(v)},[n,t,l]),t)return null;const p=String(d).padStart(2,"0"),y=d>=88?q[2]:d>=45?q[1]:q[0];return e.jsxs("div",{"aria-hidden":"true",className:`fixed inset-0 z-10 flex flex-col items-center justify-center bg-[#050608] pointer-events-none select-none transition-opacity duration-500 ${n?"opacity-0":"opacity-100"}`,children:[e.jsxs("div",{className:"relative flex items-center justify-center w-44 h-44",children:[e.jsxs("svg",{viewBox:"0 0 180 180",className:"w-full h-full",children:[e.jsx("circle",{cx:"90",cy:"90",r:"84",fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:"1",strokeDasharray:"10 6",className:"origin-center animate-[spin_14s_linear_infinite]"}),e.jsx("circle",{cx:"90",cy:"90",r:"64",fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:"1",strokeDasharray:"4 6",className:"origin-center animate-[spin_9s_linear_infinite_reverse]"}),e.jsx("circle",{cx:"90",cy:"90",r:"40",fill:"none",stroke:"rgba(255,255,255,0.14)",strokeWidth:"1"})]}),e.jsx("span",{className:"absolute w-1.5 h-1.5 rounded-full bg-[#F8FAFC]"})]}),e.jsxs("div",{className:"mt-6 flex items-center gap-5 tabular-mono text-xs text-[#94A3B8]",children:[e.jsx("span",{children:"HS // ORBITAL TELEMETRY"}),e.jsxs("span",{className:"text-[#F8FAFC]",children:[p,"%"]})]}),e.jsx("div",{className:"mt-3 w-56 h-px bg-white/10 overflow-hidden",children:e.jsx("div",{className:"h-full bg-[#F8FAFC]",style:{width:`${d}%`}})}),e.jsxs("div",{className:"mt-4 tabular-mono text-[11px] text-[#94A3B8] tracking-[0.08em]",children:[y.code," ",y.text]})]})}const tt=t=>(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function at(t,a,s=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:tt(t),size:24,node:a,...s.length>0?{aliases:s}:{}}}const st=t=>{let a="",s=!1;for(const n of t){if(n==="-"||n==="_"||n<=" "){s=a.length>0;continue}a.length===0?a+=n.toLowerCase():a+=s?n.toUpperCase():n,s=!1}return a},nt=t=>{const a=st(t);return a.charAt(0).toUpperCase()+a.slice(1)},ee=(...t)=>{const a=new Set;for(const s of t)if(typeof s=="string")for(const n of s.split(/\s+/))n&&a.add(n);return[...a].join(" ")},F={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function J(t){return t!=null}function rt(t,a={}){var x,h;const s=a.attributeNames??{},n=p=>s[p]??p,i=t.size??t.width??F.width,l=t.size??t.height??F.height,m=((x=t.aliases)==null?void 0:x.filter(p=>typeof p=="string"&&p.trim()!=="").map(p=>`lucide-${p}`))??[],o=[...t.name?[`lucide-${t.name}`]:[],...m],u=((h=a.className)==null?void 0:h.split(" ").filter(Boolean))??[],c=a.includeDefaultClasses===!1?ee(...u):ee("lucide",...o,...u);let d=a.strokeWidth??F["stroke-width"];if(a.absoluteStrokeWidth){const p=Number(d)*Number(t.size??t.width??F.width)/Number(a.size??a.width??F.width);Number.isFinite(p)&&(d=p)}return["svg",{...Object.entries(F).reduce((p,[y,v])=>(p[n(y)]=v,p),{}),..."color"in a&&a.color&&{[n("stroke")]:a.color},..."size"in a&&J(a.size)&&{[n("width")]:a.size,[n("height")]:a.size},..."width"in a&&J(a.width)&&{[n("width")]:a.width},..."height"in a&&J(a.height)&&{[n("height")]:a.height},[n("stroke-width")]:d,...c&&{[n("class")]:c},[n("viewBox")]:`0 0 ${i} ${l}`,...a.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},t.node.map(p=>{const[y,v,g]=p,E=a.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...v}:v;return g?[y,E,g]:[y,E]})]}function ot(t,a={}){return rt(t,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const it=t=>{if(t==null||typeof t!="object")return!1;for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&(a.startsWith("aria-")||a==="role"||a==="title")&&t[a]!=null)return!0;return!1},lt=r.createContext({}),ct=()=>r.useContext(lt),ut=r.forwardRef(({color:t,size:a,width:s,height:n,strokeWidth:i,absoluteStrokeWidth:l,nonScalingStroke:m,className:o="",children:u,iconNode:c=[],icon:d={node:c,aliases:[],size:24},...f},x)=>{const{size:h=24,strokeWidth:p=2,absoluteStrokeWidth:y=!1,nonScalingStroke:v=!1,color:g="currentColor",className:E=""}=ct()??{},C=!!u||it(f),[T,N,b=[]]=ot(d,{color:t??g,width:s??a??h,height:n??a??h,strokeWidth:i??p,absoluteStrokeWidth:l??y,nonScalingStroke:m??v,className:ee(E,o),hasA11yProp:C,attributes:f});return r.createElement(T,{ref:x,...N},[...b.map(([w,M])=>r.createElement(w,M)),...Array.isArray(u)?u:[u]])});function ne(t,a=[],s=[]){const n=typeof t=="string"?at(t,a,s):t,i=r.forwardRef(({className:l,...m},o)=>r.createElement(ut,{ref:o,icon:n,className:l,...m}));return n.name&&(i.displayName=nt(n.name)),i}const Ee={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};Ee.node;const dt=ne(Ee),je={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};je.node;const mt=ne(je),Ce={name:"command",size:24,node:[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]]};Ce.node;const pt=ne(Ce),P=[{index:0,code:"01",label:"EARTH",telemetry:"SECTOR 01 // LEO 408 KM",progress:0,anchorId:"earth",coordinate:"28.6139° N · 77.2090° E"},{index:1,code:"02",label:"NEBULA",telemetry:"SECTOR 02 // ORION DRIFT",progress:.25,anchorId:"nebula",coordinate:"CAPABILITIES // TELEMETRY"},{index:2,code:"03",label:"SATURN",telemetry:"SECTOR 03 // RING PLANE 26.7°",progress:.5,anchorId:"saturn",coordinate:"SELECTED WORK // 4 PAYLOADS"},{index:3,code:"04",label:"MARS",telemetry:"SECTOR 04 // TRANSFER ORBIT",progress:.74,anchorId:"mars",coordinate:"FLIGHT LOG // STACK MATRIX"},{index:4,code:"05",label:"COMMS",telemetry:"SECTOR 05 // EVENT HORIZON",progress:.94,anchorId:"comms",coordinate:"SIGNAL // DIRECT UPLINK"}],I={name:"Himansh Sharma",role:"Full-Stack & AI Developer",status:"AVAILABLE",heroBio:"I build practical digital products combining full-stack systems, computer vision pipelines, and applied LLM engineering—shaped until they feel clear, fast, and reliable.",aboutBio:"My work spans applied AI/ML pipelines, YOLOv8 model optimization, conversational LLM systems, full-stack FastAPI/React applications, and high-retention media leadership.",resumeUrl:"/Resume.pdf",email:"himanshsharma046@gmail.com",phone:"+91 7678609018",whatsappUrl:"https://wa.me/917678609018?text=Hi%20Himansh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",githubUrl:"https://github.com/himanshsharmaa",linkedinUrl:"https://linkedin.com/in/himanshsharmaa"},vt=[{value:"20%",label:"YOLOV8 LATENCY REDUCTION",note:"Astor AI computer vision pipeline"},{value:"<200ms",label:"AURA VOICE LATENCY",note:"Whisper + Llama 2 + Edge-TTS loop"},{value:"35%",label:"SIMULATED QUERY SPEEDUP",note:"IBM Granite RAG agent (simulated)"},{value:"70%",label:"EXAMIFY ADMIN EFFICIENCY",note:"Automated evaluation workflows"}],ht=[{code:"01",title:"AI & Computer Vision",subtitle:"// YOLOv8 & OpenCV",summary:"Real-time object detection, facial emotion recognition, and model inference optimization across edge and backend environments.",stack:["YOLOv8","OpenCV","DeepFace","Python"]},{code:"02",title:"LLMs, RAG & Audit Agents",subtitle:"// Llama 2 & IBM Granite",summary:"Conversational retrieval workflows, voice-enabled multimodal assistants, and autonomous database/schema compliance verification agents.",stack:["Llama 2","IBM Granite","DistilBERT","LangChain"]},{code:"03",title:"Full-Stack Web Systems",subtitle:"// FastAPI, React & SQL",summary:"Clean REST architectures pairing Python and PHP backends with structured relational storage in SQLite and MySQL.",stack:["React","FastAPI","PHP","MySQL","SQLite"]},{code:"04",title:"Media Strategy & 3D WebGL",subtitle:"// IKGPTU & Three.js",summary:"Technical campaign production and interactive WebGL interfaces with custom GLSL shaders and disciplined typography.",stack:["Three.js","GLSL","Lenis","Motion Media"]}],oa=[{id:"aura",name:"AURA",tagline:"VOICE MULTIMODAL COMPANION",year:"2026",problem:"Conventional desktop assistants respond mechanically with high turn latency.",solution:"Integrated Whisper speech recognition, Llama 2 reasoning, Edge-TTS synthesis, and OpenCV + DeepFace emotion cues.",impact:"Sub-200ms response pipeline with conversational tone awareness.",tags:["PYTHON","WHISPER","LLAMA 2","DEEPFACE"],visual:"waveform",status:"PRIVATE REPO",githubUrl:null},{id:"ghost-audit",name:"GHOST AUDIT AGENT",tagline:"AUTONOMOUS COMPLIANCE AGENT",year:"2026",problem:"Manual post-deletion privacy verification across logs and schemas misses silent retention gaps.",solution:"Engineered an autonomous Python compliance agent performing automated SQLite schema parsing and log auditing via Pandas.",impact:"Orchestrate'26 National Competitor autonomous verification system.",tags:["PYTHON","SQLITE","PANDAS","AUDIT LOGS"],visual:"route",status:"ORCHESTRATE'26",githubUrl:null},{id:"sentiment-ai",name:"SENTIMENTAI",tagline:"DUAL NLP ANALYTICS PLATFORM",year:"2025",problem:"Single-stage sentiment heuristics fail on sarcasm while heavy transformers add cold overhead.",solution:"Built a FastAPI + JavaScript web platform executing DistilBERT deep classification alongside VADER lexicon scoring stored in SQLite.",impact:"Real-time dual NLP telemetry dashboard with public source code.",tags:["PYTHON","FASTAPI","DISTILBERT","VADER"],visual:"sphere",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/SentimentAI"},{id:"examify",name:"EXAMIFY",tagline:"70% ADMIN EFFICIENCY",year:"2025",problem:"Manual classroom test scheduling and grading slow down academic coordination.",solution:"Developed an RBAC online examination portal using PHP, MySQL, JavaScript, and Tailwind CSS with automated scoring workflows.",impact:"+70% increase in administrative efficiency for class exams and grading.",tags:["PHP","MYSQL","JAVASCRIPT","TAILWIND"],visual:"chart",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify"}],ia=[{id:"astor-ai",category:"experience",period:"FEB 2026 — JUL 2026",org:"Astor AI",role:"AI Software Intern",mode:"HYBRID",summary:"Engineered real-time computer vision detection workflows and fine-tuned YOLOv8 traffic vulnerability models, reducing inference latency by 20%.",tags:["YOLOV8","OPENCV","PYTHON"]},{id:"keplor-tech",category:"experience",period:"AUG 2025 — JAN 2026",org:"Keplor Tech",role:"Founder / Software Lead",mode:"REMOTE",summary:"Directed product engineering and rapid AI prototyping—shipping modular full-stack tools with strict attention to clarity and reliability.",tags:["REACT","FASTAPI","AI SYSTEMS"]},{id:"gfg-ikgptu",category:"experience",period:"MAY 2025 — MAY 2026",org:"GeeksforGeeks Student Chapter (IKGPTU)",role:"Media Team Head",mode:"CAMPUS",summary:"Led visual campaigns and event outreach across 3 campus hackathons—scaling organic engagement by 45% and supporting 500+ registrations.",tags:["MEDIA LEAD","45% ENGAGEMENT","500+ REG"]},{id:"ibm-edunet",category:"experience",period:"JUL 2025 — AUG 2025",org:"IBM / Edunet Foundation",role:"AI & Cloud Intern",mode:"VIRTUAL",summary:"Architected a conversational agent powered by IBM Granite, reducing query resolution time by 35% in simulated evaluation runs.",tags:["IBM GRANITE","RAG","CLOUD"]},{id:"btech-ptu",category:"education",period:"2024 — EXPECTED JUN 2027",org:"Punjab Technical University (Main Campus)",role:"B.Tech in Computer Science & Engineering",summary:"Focused on distributed systems, algorithms, relational databases, and applied machine learning engineering.",tags:["B.TECH CSE","IKGPTU"]},{id:"diploma-gpn",category:"education",period:"2021 — 2024",org:"Government Polytechnic, Nilokheri",role:"Diploma in Computer Science & Engineering",summary:"Built strong foundations in systems programming (C, Python), full-stack web workflows (PHP, JS), and SQL architecture.",tags:["DIPLOMA CSE","FOUNDATIONS"]},{id:"cert-orchestrate",category:"certifications",period:"OCT 2026",org:"Orchestrate'26",role:"National Competitor — Autonomous Compliance Track",summary:"Built and presented Ghost Data Deletion Audit Agent for automated privacy deletion verification across SQLite schemas and logs.",tags:["NATIONAL TRACK","AGENTIC AI"]},{id:"cert-ibm-ai",category:"certifications",period:"JUL 2025",org:"IBM SkillsBuild / AI",role:"GenAI, RAG, LangChain & LLMs",summary:"Verified training covering prompt engineering, retrieval-augmented generation pipelines, and LLM orchestration.",tags:["GENAI","RAG","LANGCHAIN"]},{id:"cert-ibm-cloud",category:"certifications",period:"JUL 2025",org:"IBM Cloud",role:"Cloud Fundamentals",summary:"Core cloud deployment patterns, container basics, and managed AI service architecture.",tags:["IBM CLOUD","ARCHITECTURE"]},{id:"cert-aws-ml",category:"certifications",period:"FEB 2024",org:"AWS Academy",role:"Machine Learning Foundations",summary:"Applied ML lifecycle covering preprocessing, supervised pipelines, and model evaluation metrics.",tags:["AWS","ML FOUNDATIONS"]},{id:"cert-dics",category:"certifications",period:"JAN 2023",org:"DICS",role:"Programming in C & Python",summary:"Foundational certification in memory-aware C programming and Python algorithmic problem solving.",tags:["C","PYTHON"]}],la=[{category:"LANGUAGES & DATABASES",items:["Python","TypeScript","JavaScript","PHP","C","MySQL","SQLite","SQL"]},{category:"AI / ML & COMPUTER VISION",items:["YOLOv8","OpenCV","DeepFace","DistilBERT","VADER","Scikit-learn","Pandas","NumPy"]},{category:"GENERATIVE AI & AGENTS",items:["Llama 2","IBM Granite","Whisper","Edge-TTS","RAG","LangChain","Prompt Engineering"]},{category:"FULL-STACK, WEBGL & CLOUD",items:["React","FastAPI","Three.js / R3F","Tailwind CSS","Git & GitHub","IBM Cloud","AWS"]}];function ft({irisStarted:t,reducedMotion:a,onJumpSector:s}){const[n,i]=I.name.split(" "),l=a||t,m=o=>a?{}:{initial:{y:24,opacity:0},animate:l?{y:0,opacity:1}:{y:24,opacity:0},transition:{duration:.72,delay:.11*o,ease:[.22,1,.36,1]}};return e.jsx("section",{id:"earth","data-sector-index":"0",className:"relative min-h-[108vh] flex items-center pt-24 pb-28 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"max-w-[490px]",children:[e.jsx(j.div,{...m(1),className:"tabular-mono text-xs uppercase text-[#94A3B8] mb-5",children:"SECTOR 01 // LEO 408 KM"}),e.jsxs("h1",{className:"display-title font-semibold text-[#F8FAFC] text-[clamp(3.1rem,6.5vw,5.6rem)] pb-1",children:[e.jsx(j.span,{...m(2),className:"block",children:n}),e.jsx(j.span,{...m(3),className:"block",children:i})]}),e.jsx(j.p,{...m(4),className:"mt-4 font-display font-medium text-xl sm:text-2xl text-[#F8FAFC]/90 tracking-tight",children:I.role}),e.jsx(j.p,{...m(5),className:"mt-5 text-[15px] sm:text-base leading-[1.65] text-[#94A3B8] max-w-lg",children:I.heroBio}),e.jsxs(j.div,{...m(6),className:"mt-9 flex flex-wrap items-center gap-7",children:[e.jsxs("button",{type:"button",onClick:()=>s("saturn"),className:"cta-hairline text-sm sm:text-base font-medium",children:[e.jsx("span",{children:"View Projects"}),e.jsx(mt,{className:"w-4 h-4","aria-hidden":"true"})]}),e.jsxs("a",{href:I.resumeUrl,download:"Himansh_Sharma_Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"interactive-row inline-flex items-center gap-1.5 text-sm sm:text-base text-[#94A3B8] hover:text-[#F8FAFC] pb-[5px]",children:[e.jsx("span",{children:"Download Resume"}),e.jsx(dt,{className:"w-4 h-4","aria-hidden":"true"})]})]})]})})})}function xt({children:t,delay:a=0,reducedMotion:s=!1,className:n=""}){const i=r.useRef(null),l=Fe(i,{once:!0,amount:.25}),m=s||l;return s?e.jsx("div",{className:n,children:t}):e.jsx("div",{ref:i,className:n,children:e.jsx(j.div,{initial:{clipPath:"inset(0 0 100% 0)",opacity:.25},animate:m?{clipPath:"inset(0 0 0% 0)",opacity:1}:{clipPath:"inset(0 0 100% 0)",opacity:.25},transition:{duration:.7,delay:a,ease:[.22,1,.36,1]},children:t})})}function gt(t){t.currentTarget.querySelectorAll(".spotlight-card").forEach(s=>{const n=s.getBoundingClientRect();s.style.setProperty("--mouse-x",`${t.clientX-n.left}px`),s.style.setProperty("--mouse-y",`${t.clientY-n.top}px`)})}function yt({reducedMotion:t}){const[a,s]=r.useState(0),n=(i=0)=>t?{}:{initial:{opacity:0,y:28,scale:.97},whileInView:{opacity:1,y:0,scale:1},viewport:{once:!0,amount:.2},transition:{duration:.65,delay:i*.075,ease:[.22,1,.36,1]}};return e.jsx("section",{id:"nebula","data-sector-index":"1",className:"relative min-h-[110vh] flex items-center py-28 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16",children:e.jsxs("div",{className:"max-w-6xl mx-auto w-full",children:[e.jsxs(xt,{reducedMotion:t,className:"mb-8",children:[e.jsx("div",{className:"inline-block border border-white/12 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3",children:"[ SIGNAL: ACTIVE // TELEMETRY ]"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]",children:"SYSTEM CAPABILITIES"})]}),e.jsxs("div",{onMouseMove:gt,className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[e.jsxs(j.div,{...n(0),className:"spotlight-card rounded-lg p-6",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#8595AA] mb-2",children:"// PROFILE BRIEF"}),e.jsx("p",{className:"text-[15px] leading-[1.65] text-[#94A3B8]",children:I.aboutBio})]}),e.jsx("div",{className:"grid grid-cols-2 gap-3",children:vt.map((i,l)=>e.jsxs(j.div,{...n(l+1),className:"spotlight-card rounded-lg p-4",children:[e.jsx("div",{className:"font-display font-semibold text-2xl sm:text-3xl text-[#F8FAFC] tabular-nums",children:i.value}),e.jsx("div",{className:"mt-1.5 tabular-mono text-xs text-[#94A3B8] leading-snug",children:i.label}),i.note&&e.jsx("div",{className:"mt-1 text-xs text-[#8595AA] leading-tight",children:i.note})]},i.label))})]}),e.jsxs(j.div,{...n(1),className:"lg:col-span-7 spotlight-card rounded-lg overflow-hidden",children:[e.jsxs("div",{className:"px-6 py-4 border-b border-white/[0.08] flex items-center justify-between",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#F8FAFC]",children:"// CAPABILITIES SYSTEM"}),e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:"04 MODULES"})]}),e.jsx("div",{className:"divide-y divide-white/[0.08]",children:ht.map((i,l)=>{const m=a===l;return e.jsxs("button",{type:"button",onClick:()=>s(l),"aria-expanded":m,className:`interactive-row scroll-mt-24 w-full text-left px-6 py-5 ${m?"bg-white/[0.03]":"hover:bg-white/[0.02]"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-3",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:i.code}),e.jsx("span",{className:"font-display text-lg sm:text-xl font-medium text-[#F8FAFC]",children:i.title})]}),e.jsx("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:i.subtitle})]}),e.jsx(De,{initial:!1,children:m&&e.jsx(j.div,{initial:t?!1:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:t?void 0:{opacity:0,height:0},transition:{duration:t?0:.32,ease:[.22,1,.36,1]},className:"overflow-hidden",children:e.jsxs("div",{className:"mt-3 pl-0 sm:pl-7 space-y-3",children:[e.jsx("p",{className:"text-sm leading-[1.6] text-[#94A3B8]",children:i.summary}),e.jsx("div",{className:"flex flex-wrap gap-2",children:i.stack.map(o=>e.jsxs("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:["[ ",o.toUpperCase()," ]"]},o))})]})},`cap-detail-${i.code}`)})]},i.code)})})]})]})]})})}const xe=Array.from({length:29},(t,a)=>a);function bt({activeSector:t,scrollProgress:a,irisStarted:s,reducedMotion:n,onJumpSector:i}){const l=P[t]??P[0],m=String(Math.round(a*100)).padStart(3,"0"),o=n||s;return e.jsxs(e.Fragment,{children:[e.jsxs(j.aside,{"aria-hidden":"true",initial:n?!1:{opacity:0,y:24},animate:o?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:n?0:.72,delay:n?0:.11,ease:[.22,1,.36,1]},className:"hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none flex-col items-center gap-4",children:[e.jsxs("span",{className:"tabular-mono text-[11px] text-[#8595AA] [writing-mode:vertical-rl] rotate-180",children:[m,"% // DEPTH"]}),e.jsx("div",{className:"flex flex-col items-start gap-1.5 py-2 border-l border-white/10 pl-1.5",children:xe.map(u=>{const c=u%7===0,d=Math.round(a*(xe.length-1))===u;return e.jsx("div",{className:"flex items-center gap-1.5",children:e.jsx("span",{className:`block h-px transition-all ${d?"w-3.5 bg-[#F8FAFC]":c?"w-2.5 bg-white/35":"w-1.5 bg-white/12"}`})},u)})}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] [writing-mode:vertical-rl] rotate-180",children:l.telemetry})]}),e.jsx(j.nav,{"aria-label":"Orbital sector scrubber",initial:n?!1:{opacity:0,y:24},animate:o?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:n?0:.72,delay:n?0:.11,ease:[.22,1,.36,1]},className:"fixed bottom-4 inset-x-0 z-30 px-2 sm:px-3 flex justify-center pointer-events-none",children:e.jsx("div",{className:"pointer-events-auto hull-glass rounded-full px-3 sm:px-6 py-2 flex items-center gap-2 sm:gap-4 max-w-full overflow-x-auto no-scrollbar",children:P.map((u,c)=>{const d=c===t;return e.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 shrink-0",children:[e.jsxs("button",{type:"button",onClick:()=>i(u.anchorId),"aria-label":`${u.code} ${u.label}`,"aria-current":d?"step":void 0,className:`relative pb-1 tabular-mono text-[10px] sm:text-xs transition-colors duration-300 whitespace-nowrap ${d?"text-[#F8FAFC]":"text-[#8595AA] hover:text-[#F8FAFC]"}`,children:[e.jsxs("span",{children:[u.code," ",u.label]}),d&&(n?e.jsx("span",{className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}):e.jsx(j.span,{layoutId:"sector-underline",transition:{type:"spring",stiffness:420,damping:34},className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}))]}),c<P.length-1&&e.jsx("span",{className:"hidden sm:inline-block w-3 h-px bg-white/15","aria-hidden":"true"})]},u.anchorId)})})})]})}const wt=[{label:"About",id:"earth",index:0},{label:"Capabilities",id:"nebula",index:1},{label:"Projects",id:"saturn",index:2},{label:"Trajectory",id:"mars",index:3},{label:"Comms",id:"comms",index:4}];function At({activeSector:t,irisStarted:a,reducedMotion:s,onJumpSector:n,onOpenPalette:i}){const l=s||a;return e.jsx(j.header,{initial:s?!1:{opacity:0,y:24},animate:l?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:s?0:.65,delay:s?0:.05,ease:[.22,1,.36,1]},className:"fixed top-4 inset-x-0 z-40 px-2 sm:px-6 pointer-events-none",children:e.jsxs("div",{className:"max-w-6xl mx-auto flex items-center justify-between gap-3",children:[e.jsxs("nav",{"aria-label":"Primary sector navigation",className:"pointer-events-auto hull-glass rounded-full px-2.5 sm:px-5 py-2 flex items-center gap-1.5 sm:gap-5 mx-auto max-w-full",children:[e.jsxs("button",{type:"button",onClick:()=>n(P[0].anchorId),className:"flex items-center gap-2 text-left group shrink-0","aria-label":"Return to Earth orbital sector",children:[e.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",className:"text-[#F8FAFC] shrink-0",children:[e.jsx("polygon",{points:"12 2 21 7 21 17 12 22 3 17 3 7",stroke:"currentColor",strokeWidth:"1.2",strokeOpacity:"0.55"}),e.jsx("text",{x:"12",y:"15",textAnchor:"middle",fill:"currentColor",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",letterSpacing:"0.06em",children:"HS"})]}),e.jsx("span",{className:"hidden sm:inline tabular-mono text-xs text-[#F8FAFC] whitespace-nowrap",children:I.name.toUpperCase()})]}),e.jsx("span",{className:"hidden md:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsx("div",{className:"flex items-center gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar",children:wt.map(m=>{const o=t===m.index;return e.jsxs("button",{type:"button",onClick:()=>n(m.id),className:`relative px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-sans transition-colors duration-300 whitespace-nowrap rounded-full ${o?"text-[#F8FAFC]":"text-[#94A3B8] hover:text-[#F8FAFC]"}`,children:[o&&(s?e.jsx("span",{className:"absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10","aria-hidden":"true"}):e.jsx(j.span,{layoutId:"nav-pill",transition:{type:"spring",stiffness:420,damping:32},className:"absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10","aria-hidden":"true"})),e.jsx("span",{children:m.label})]},m.id)})}),e.jsx("span",{className:"hidden sm:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsxs("button",{type:"button",onClick:i,"aria-label":"Open quick command palette (Ctrl+K or Cmd+K)",className:"hidden sm:inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 tabular-mono text-xs text-[#F8FAFC] interactive-row shrink-0",children:[e.jsx(pt,{className:"w-3 h-3 text-[#94A3B8]","aria-hidden":"true"}),e.jsx("span",{children:"Cmd+K"})]})]}),e.jsxs("div",{className:"hidden lg:flex pointer-events-auto items-center gap-2 tabular-mono text-xs text-[#94A3B8] shrink-0",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_rgba(248,250,252,0.45)]"}),e.jsx("span",{className:"text-[#F8FAFC]",children:I.status})]})]})})}const ge=P.map(t=>t.progress),B=45,St=51;function Et(t){let a=1;for(let i=0;i<ge.length;i++){const l=Math.abs(t-ge[i]);l<a&&(a=l)}const s=A.clamp(a/.125,0,1);return .012+Math.sin(s*Math.PI/2)*.01}function jt({telemetryRef:t,reducedMotion:a,irisStarted:s}){const{camera:n,scene:i}=we(),l=r.useRef(a?0:-2.8),m=r.useRef({x:0,y:0}),o=r.useRef(new S(0,.25,6.2+(a?0:-2.8))),u=r.useRef(new S(.65,-.08,0)),c=r.useRef(0),d=r.useRef(B);r.useEffect(()=>{a&&(l.current=0)},[a]);const{posCurve:f,lookCurve:x}=r.useMemo(()=>{const y=[new S(0,.25,6.2),new S(-2.5,1.2,-12),new S(-2.2,.9,-28),new S(.4,.15,-42.5),new S(0,0,-66)],v=[new S(.65,-.08,0),new S(.35,.15,-20),new S(.55,.15,-33),new S(-.9,-.25,-49),new S(0,0,-76)];return{posCurve:new Z(y,!1,"catmullrom",.45),lookCurve:new Z(v,!1,"catmullrom",.45)}},[]),h=r.useMemo(()=>new S,[]),p=r.useMemo(()=>new S,[]);return D((y,v)=>{const g=Math.min(Math.max(v,.001),.1),E=A.clamp(t.current.scrollProgress,0,1),C=Math.abs(E-c.current)/g;if(c.current=E,f.getPointAt(E,h),x.getPointAt(E,p),a)l.current=0,o.current.copy(h),u.current.copy(p),n instanceof ue&&n.fov!==B&&(n.fov=B,n.updateProjectionMatrix()),t.current.fogDensity=.012,i.fog instanceof de&&(i.fog.density=.012);else{s&&(l.current=A.damp(l.current,0,2.8,g)),m.current.x=A.damp(m.current.x,t.current.pointerX*.26,2.8,g),m.current.y=A.damp(m.current.y,t.current.pointerY*.16,2.8,g),h.x+=m.current.x,h.y+=m.current.y,h.z+=l.current,o.current.x=A.damp(o.current.x,h.x,3.2,g),o.current.y=A.damp(o.current.y,h.y,3.2,g),o.current.z=A.damp(o.current.z,h.z,3.2,g),u.current.x=A.damp(u.current.x,p.x,4,g),u.current.y=A.damp(u.current.y,p.y,4,g),u.current.z=A.damp(u.current.z,p.z,4,g);const T=A.clamp(B+C*16,B,St);d.current=A.damp(d.current,T,4.5,g),n instanceof ue&&Math.abs(n.fov-d.current)>.01&&(n.fov=d.current,n.updateProjectionMatrix());const N=Et(E),b=A.damp(t.current.fogDensity,N,4,g);t.current.fogDensity=b,i.fog instanceof de&&(i.fog.density=b)}n.position.copy(o.current),n.lookAt(u.current)}),null}const O=`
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
`;function L(t,a={}){const{srgb:s=!0,wrapClamp:n=!1}=a,[i,l]=r.useState(null);return r.useEffect(()=>{let m=!1,o=null;return new ke().load(t,c=>{const d=c.image,f=(d==null?void 0:d.naturalWidth)??(d==null?void 0:d.width)??0,x=(d==null?void 0:d.naturalHeight)??(d==null?void 0:d.height)??0;if(m||f<=16||x<=16){c.dispose(),m||l(null);return}c.colorSpace=s?_e:Ue,c.wrapS=n?me:Be,c.wrapT=me,c.anisotropy=4,c.needsUpdate=!0,o=c,l(c)},void 0,()=>{m||l(null)}),()=>{m=!0,o&&o.dispose()}},[t,s,n]),i}const ye=`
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
`,Ct=`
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

  ${O}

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
`,Nt=`
  uniform sampler2D uCloudMap;
  uniform float uHasClouds;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${O}

  void main() {
    float alpha = uHasClouds > 0.5
      ? texture2D(uCloudMap, vUv).r
      : smoothstep(0.15, 0.58, fbm3(vObjectPos * 4.5));

    float sunFactor = smoothstep(-0.16, 0.34, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 cloudTone = vec3(0.84, 0.89, 0.96) * (0.03 + 0.95 * sunFactor);
    gl_FragColor = vec4(cloudTone, alpha * 0.36 * sunFactor);
  }
`,Mt=`
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    vViewNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Tt=`
  uniform vec3 uSunDir;
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.6);
    float sunWrap = smoothstep(-0.35, 0.35, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 halo = vec3(0.66, 0.74, 0.84) * 0.42;
    gl_FragColor = vec4(halo, fresnel * (0.12 + 0.88 * sunWrap));
  }
`;function Rt({telemetryRef:t,reducedMotion:a}){const s=r.useRef(null),n=r.useRef(null),i=L("/textures/earth_day.jpg",{srgb:!0}),l=L("/textures/earth_night.jpg",{srgb:!0}),m=L("/textures/earth_clouds.jpg",{srgb:!1}),o=r.useMemo(()=>{const h=new Uint8Array([0,0,0,255]),p=new Y(h,1,1);return p.needsUpdate=!0,p},[]),u=r.useMemo(()=>new S(-.92,.28,-.26).normalize(),[]),c=r.useMemo(()=>({uDayMap:{value:o},uNightMap:{value:o},uHasDay:{value:0},uHasNight:{value:0},uFogDensity:{value:.012},uSunDir:{value:u}}),[o,u]),d=r.useMemo(()=>({uCloudMap:{value:o},uHasClouds:{value:0},uSunDir:{value:u}}),[o,u]),f=r.useMemo(()=>({uSunDir:{value:u}}),[u]);r.useEffect(()=>{c.uDayMap.value=i??o,c.uHasDay.value=i?1:0},[i,o,c]),r.useEffect(()=>{c.uNightMap.value=l??o,c.uHasNight.value=l?1:0},[l,o,c]),r.useEffect(()=>{d.uCloudMap.value=m??o,d.uHasClouds.value=m?1:0},[m,o,d]);const x=r.useMemo(()=>{const h=[];for(let g=0;g<=96;g++){const E=g/96*Math.PI*2;h.push(new S(Math.cos(E)*2.86,Math.sin(E)*2.86,0))}const p=new $().setFromPoints(h),y=new ae({color:"#94A3B8",transparent:!0,opacity:.14}),v=new se(p,y);return v.rotation.set(.12,-.18,.2),v},[]);return r.useEffect(()=>()=>{x.geometry.dispose(),x.material.dispose(),o.dispose()},[x,o]),D((h,p)=>{c.uFogDensity.value=t.current.fogDensity,!a&&(s.current&&(s.current.rotation.y+=p*.016),n.current&&(n.current.rotation.y+=p*.021))}),e.jsxs("group",{position:[3.06,-.46,-.45],children:[e.jsxs("mesh",{ref:s,rotation:[.28,-.18,-.18],children:[e.jsx("sphereGeometry",{args:[2.52,72,72]}),e.jsx("shaderMaterial",{uniforms:c,vertexShader:ye,fragmentShader:Ct})]}),e.jsxs("mesh",{ref:n,rotation:[.28,-.14,-.18],children:[e.jsx("sphereGeometry",{args:[2.542,64,64]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:ye,fragmentShader:Nt,transparent:!0,depthWrite:!1})]}),e.jsxs("mesh",{scale:1.028,children:[e.jsx("sphereGeometry",{args:[2.52,64,64]}),e.jsx("shaderMaterial",{uniforms:f,vertexShader:Mt,fragmentShader:Tt,side:Ae,transparent:!0,blending:W,depthWrite:!1})]}),e.jsx("primitive",{object:x})]})}const Pt=`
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

  ${O}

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
`;function Lt({telemetryRef:t,reducedMotion:a}){const s=r.useRef(null),n=r.useRef(null),i=L("/textures/mars.jpg",{srgb:!0}),l=r.useMemo(()=>{const c=new Y(new Uint8Array([0,0,0,255]),1,1);return c.needsUpdate=!0,c},[]),m=r.useMemo(()=>new S(.68,.36,.62).normalize(),[]),o=r.useMemo(()=>({uMarsMap:{value:l},uHasMars:{value:0},uVisibility:{value:0},uFogDensity:{value:.012},uSunDir:{value:m}}),[l,m]);r.useEffect(()=>{o.uMarsMap.value=i??l,o.uHasMars.value=i?1:0},[i,l,o]);const u=r.useMemo(()=>{const d=new Z([new S(-4.6,-1.6,-42.5),new S(-2.6,-.35,-49.2),new S(.4,.55,-53.8),new S(3.4,.95,-58.5)]).getPoints(96),f=new $().setFromPoints(d),x=new ae({color:"#94A3B8",transparent:!0,opacity:.42});return new se(f,x)},[]);return r.useEffect(()=>()=>{u.geometry.dispose(),u.material.dispose(),l.dispose()},[u,l]),D((c,d)=>{const f=t.current.scrollProgress,x=A.smoothstep(f,.54,.66)*(1-A.smoothstep(f,.82,.92));o.uVisibility.value=x,o.uFogDensity.value=t.current.fogDensity,u.material.opacity=.42*x,s.current&&(s.current.visible=x>.01),!(x<=.01||a||!n.current)&&(n.current.rotation.y+=d*.025)}),e.jsxs("group",{ref:s,children:[e.jsxs("mesh",{ref:n,position:[-2.6,-.35,-49.2],rotation:[.14,0,-.18],children:[e.jsx("sphereGeometry",{args:[1.38,64,64]}),e.jsx("shaderMaterial",{uniforms:o,vertexShader:Pt,fragmentShader:It,transparent:!0})]}),e.jsx("primitive",{object:u})]})}const Ft=`
  attribute float aScale;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aScale * (170.0 / max(-mvPos.z, 1.0)), 1.0, 2.8);
    gl_Position = projectionMatrix * mvPos;
  }
`,Dt=`
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vec3(0.86, 0.90, 0.95), soft * vAlpha);
  }
`,be=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ot=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${O}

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
`,kt=`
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
`;function _t({telemetryRef:t,reducedMotion:a}){const s=r.useRef(null),n=r.useRef(null),i=L("/textures/stars_milky_way.jpg",{srgb:!0}),l=r.useMemo(()=>{const c=new Y(new Uint8Array([0,0,0,255]),1,1);return c.needsUpdate=!0,c},[]),m=r.useMemo(()=>{const d=new Float32Array(12e3),f=new Float32Array(4e3),x=new Float32Array(4e3);let h=1337;const p=()=>(h=h*16807%2147483647,(h-1)/2147483646);for(let v=0;v<4e3;v++)d[v*3]=(p()-.5)*90,d[v*3+1]=(p()-.5)*60,d[v*3+2]=14-p()*116,f[v]=.45+p()*1.25,x[v]=.12+p()*.46;const y=new $;return y.setAttribute("position",new X(d,3)),y.setAttribute("aScale",new X(f,1)),y.setAttribute("aAlpha",new X(x,1)),y},[]),o=r.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]),u=r.useMemo(()=>({uSkyMap:{value:l},uHasSky:{value:0}}),[l]);return r.useEffect(()=>{u.uSkyMap.value=i??l,u.uHasSky.value=i?1:0},[i,l,u]),r.useEffect(()=>()=>{m.dispose(),l.dispose()},[m,l]),D(({clock:c},d)=>{const f=t.current.scrollProgress,x=A.smoothstep(f,.1,.22)*(1-A.smoothstep(f,.34,.46));o.uVisibility.value=x,n.current&&(n.current.visible=x>.01),!a&&(o.uTime.value=c.getElapsedTime(),s.current&&(s.current.rotation.z+=d*.002))}),e.jsxs("group",{children:[e.jsxs("mesh",{position:[0,0,-35],children:[e.jsx("sphereGeometry",{args:[155,32,32]}),e.jsx("shaderMaterial",{uniforms:u,vertexShader:be,fragmentShader:kt,side:Ae,depthWrite:!1})]}),e.jsx("points",{ref:s,geometry:m,children:e.jsx("shaderMaterial",{vertexShader:Ft,fragmentShader:Dt,transparent:!0,depthWrite:!1,blending:W})}),e.jsxs("mesh",{ref:n,position:[.4,.3,-20.5],rotation:[.14,.08,-.22],children:[e.jsx("planeGeometry",{args:[28,12]}),e.jsx("shaderMaterial",{uniforms:o,vertexShader:be,fragmentShader:Ot,transparent:!0,depthWrite:!1,blending:W,side:Se})]})]})}const V=new S(3.05,.1,-33.2),te=1.38,Ne=2.48,Ut=`
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Bt=`
  uniform sampler2D uSaturnMap;
  uniform float uHasMap;
  uniform float uVisibility;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${O}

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
`,zt=`
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Gt=`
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
    float r = clamp((dist - ${te.toFixed(2)}) / (${Ne.toFixed(2)} - ${te.toFixed(2)}), 0.0, 1.0);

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
`;function Vt({telemetryRef:t,reducedMotion:a}){const s=r.useRef(null),n=r.useRef(null),i=L("/textures/saturn.jpg",{srgb:!0}),l=L("/textures/saturn_ring.png",{srgb:!0,wrapClamp:!0}),m=r.useRef([null,null,null,null]),o=r.useMemo(()=>{const h=new Y(new Uint8Array([255,255,255,255]),1,1);return h.needsUpdate=!0,h},[]),u=r.useMemo(()=>new S(-.76,.44,.48).normalize(),[]),c=r.useMemo(()=>({uSaturnMap:{value:o},uHasMap:{value:0},uVisibility:{value:0},uFogDensity:{value:.012},uSunDir:{value:u}}),[o,u]),d=r.useMemo(()=>({uRingMap:{value:o},uHasRing:{value:0},uVisibility:{value:0},uSunDir:{value:u},uPlanetCenter:{value:V},uPlanetRadius:{value:.94}}),[o,u]);r.useEffect(()=>{c.uSaturnMap.value=i??o,c.uHasMap.value=i?1:0},[i,o,c]),r.useEffect(()=>{d.uRingMap.value=l??o,d.uHasRing.value=l?1:0},[l,o,d]);const f=r.useMemo(()=>{const h=[];for(let v=0;v<=96;v++){const g=v/96*Math.PI*2;h.push(new S(Math.cos(g)*2.74,0,Math.sin(g)*2.74))}const p=new $().setFromPoints(h),y=new ae({color:"#94A3B8",transparent:!0,opacity:.16});return new se(p,y)},[]);r.useEffect(()=>()=>{f.geometry.dispose(),f.material.dispose(),o.dispose()},[f,o]);const x=r.useMemo(()=>[.65,2.25,3.85,5.1],[]);return D(({clock:h},p)=>{const y=t.current.scrollProgress,v=A.smoothstep(y,.28,.4)*(1-A.smoothstep(y,.58,.7));if(c.uVisibility.value=v,c.uFogDensity.value=t.current.fogDensity,d.uVisibility.value=v,f.material.opacity=.16*v,s.current&&(s.current.visible=v>.01),v<=.01)return;n.current&&!a&&(n.current.rotation.y+=p*.032);const g=t.current.hoveredProjectIndex,E=a?0:h.getElapsedTime();m.current.forEach((C,T)=>{if(!C)return;const N=x[T]+E*.06;C.position.set(Math.cos(N)*2.74,.06*Math.sin(N*2),Math.sin(N)*2.74);const b=g===T,w=b?1.85:1,M=A.damp(C.scale.x,w,8,p);C.scale.setScalar(M);const R=C.material;R.opacity=A.damp(R.opacity,(b?.96:.48)*v,8,p)})}),e.jsxs("group",{ref:s,scale:.94,position:[V.x,V.y,V.z],rotation:[A.degToRad(18),A.degToRad(-8),A.degToRad(26.7)],children:[e.jsxs("mesh",{ref:n,children:[e.jsx("sphereGeometry",{args:[1,64,64]}),e.jsx("shaderMaterial",{uniforms:c,vertexShader:Ut,fragmentShader:Bt,transparent:!0})]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],children:[e.jsx("ringGeometry",{args:[te,Ne,128]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:zt,fragmentShader:Gt,transparent:!0,side:Se,depthWrite:!1})]}),e.jsx("primitive",{object:f}),[0,1,2,3].map(h=>e.jsxs("mesh",{ref:p=>{m.current[h]=p},position:[Math.cos(x[h])*2.74,0,Math.sin(x[h])*2.74],children:[e.jsx("octahedronGeometry",{args:[.045,0]}),e.jsx("meshBasicMaterial",{color:"#F8FAFC",transparent:!0,opacity:.48})]},h))]})}const Ht=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Wt=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${O}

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
`;function Yt({telemetryRef:t,reducedMotion:a}){const s=r.useRef(null),n=r.useRef(null),{camera:i}=we(),l=r.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]);return D(({clock:m})=>{const o=t.current.scrollProgress,u=A.smoothstep(o,.78,.91);l.uVisibility.value=u,s.current&&(s.current.visible=u>.01),!(u<=.01)&&(a||(l.uTime.value=m.getElapsedTime()),n.current&&n.current.quaternion.copy(i.quaternion))}),e.jsxs("group",{ref:s,position:[0,0,-76],children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[1.18,48,48]}),e.jsx("meshBasicMaterial",{color:"#050608"})]}),e.jsxs("mesh",{ref:n,children:[e.jsx("planeGeometry",{args:[11.5,11.5]}),e.jsx("shaderMaterial",{uniforms:l,vertexShader:Ht,fragmentShader:Wt,transparent:!0,blending:W,depthWrite:!1})]})]})}class $t extends r.Component{constructor(){super(...arguments);ce(this,"state",{hasError:!1})}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?null:this.props.children}}function Kt(){if(typeof window>"u")return!1;try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")))}catch{return!1}}function Xt({telemetryRef:t,reducedMotion:a,irisStarted:s,onCanvasReady:n,onWebGLStatus:i}){const[l,m]=r.useState(!0),[o,u]=r.useState(!1),[c,d]=r.useState(!0),[f,x]=r.useState(!1),[h,p]=r.useState(!1),y=r.useDeferredValue(h);return r.useEffect(()=>{const v=Kt();m(v),i(v),v||n(),d(window.innerWidth>=768);const g=()=>d(window.innerWidth>=768);return window.addEventListener("resize",g,{passive:!0}),()=>window.removeEventListener("resize",g)},[n,i]),r.useEffect(()=>{if(!f)return;let v=!1;const g=window.requestAnimationFrame(()=>{v||r.startTransition(()=>{p(!0)})});return()=>{v=!0,window.cancelAnimationFrame(g)}},[f]),!l||o?e.jsxs("div",{"aria-hidden":"true","data-space-fallback":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:[e.jsx("div",{className:"absolute inset-0 opacity-65",style:{background:"radial-gradient(60% 50% at 76% 56%, rgba(148, 163, 184, 0.14), rgba(5, 6, 8, 0) 68%), radial-gradient(36% 36% at 24% 28%, rgba(226, 232, 240, 0.06), transparent 72%)"}}),e.jsx("div",{className:"absolute inset-0 opacity-30",style:{backgroundImage:"radial-gradient(1px 1px at 14% 22%, #F8FAFC, transparent), radial-gradient(1px 1px at 38% 66%, #94A3B8, transparent), radial-gradient(1px 1px at 64% 18%, #F8FAFC, transparent), radial-gradient(1px 1px at 84% 48%, #E2E8F0, transparent), radial-gradient(1px 1px at 52% 84%, #94A3B8, transparent)",backgroundSize:"360px 360px"}})]}):e.jsx("div",{"aria-hidden":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:e.jsxs(ze,{dpr:[1,1.5],gl:{antialias:!0,powerPreference:"high-performance"},camera:{fov:45,near:.1,far:250,position:[0,.25,a?6.2:3.4]},onCreated:({gl:v})=>{v.toneMapping=He,v.toneMappingExposure=1.05,v.domElement.addEventListener("webglcontextlost",g=>{g.preventDefault(),u(!0)}),x(!0),n()},children:[e.jsx("color",{attach:"background",args:["#050608"]}),e.jsx("fogExp2",{attach:"fog",args:["#050608",.012]}),e.jsx("ambientLight",{intensity:.22,color:"#CBD5E1"}),e.jsx("directionalLight",{position:[-8,4,6],intensity:1.1,color:"#E2E8F0"}),e.jsx(jt,{telemetryRef:t,reducedMotion:a,irisStarted:s}),e.jsx(r.Suspense,{fallback:null,children:e.jsx(Rt,{telemetryRef:t,reducedMotion:a})}),y&&e.jsxs(r.Suspense,{fallback:null,children:[e.jsx(_t,{telemetryRef:t,reducedMotion:a}),e.jsx(Vt,{telemetryRef:t,reducedMotion:a}),e.jsx(Lt,{telemetryRef:t,reducedMotion:a}),e.jsx(Yt,{telemetryRef:t,reducedMotion:a})]}),c&&e.jsx($t,{children:e.jsx(Ge,{multisampling:0,children:e.jsx(Ve,{luminanceThreshold:.85,intensity:.32,mipmapBlur:!0})})})]})})}const qt=r.lazy(()=>K(()=>import("./ProjectsGrid-DUGy-dQ2.js"),__vite__mapDeps([0,1,2,3])).then(t=>({default:t.ProjectsGrid}))),Jt=r.lazy(()=>K(()=>import("./FlightLog-DnbpNL7r.js"),__vite__mapDeps([4,1,2,3])).then(t=>({default:t.FlightLog}))),Qt=r.lazy(()=>K(()=>import("./CommsConsole-DxLih44p.js"),__vite__mapDeps([5,1,2,6,3])).then(t=>({default:t.CommsConsole}))),Zt=r.lazy(()=>K(()=>import("./CommandPalette-BuaFZVI_.js"),__vite__mapDeps([7,1,2,6,3])).then(t=>({default:t.CommandPalette})));function Q({id:t,sectorIndex:a,label:s,minHeightClass:n}){return e.jsx("section",{id:t,"data-sector-index":a,"aria-busy":"true",className:`relative ${n} flex items-center py-28 px-6 sm:px-10 lg:pl-20 xl:pl-28`,children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"hull-glass rounded-lg p-6 sm:p-8 border border-white/[0.08] max-w-2xl",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#8595AA]",children:s}),e.jsx("div",{className:"mt-4 h-px w-full bg-white/[0.08]"}),e.jsxs("div",{className:"mt-6 space-y-3",children:[e.jsx("div",{className:"h-3 w-2/3 border border-white/[0.06] rounded-sm"}),e.jsx("div",{className:"h-3 w-1/2 border border-white/[0.06] rounded-sm"})]})]})})})}function ea(){const t=r.useRef({scrollProgress:0,pointerX:0,pointerY:0,hoveredProjectIndex:null,fogDensity:.012}),a=r.useRef(null),[s,n]=r.useState(()=>typeof window<"u"?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1),[i,l]=r.useState(!1),[m,o]=r.useState(!0),[u,c]=r.useState(s),[d,f]=r.useState(s),[x,h]=r.useState(!1),[p,y]=r.useState(0),[v,g]=r.useState(0);r.useEffect(()=>{const b=window.matchMedia("(prefers-reduced-motion: reduce)"),w=()=>{n(b.matches),b.matches&&(c(!0),f(!0))};return w(),b.addEventListener("change",w),()=>b.removeEventListener("change",w)},[]),r.useEffect(()=>{const b=_=>{const Te=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),oe=Math.min(1,Math.max(0,_/Te));t.current.scrollProgress=oe,g(oe);let ie=0;const Re=window.innerHeight*.45;for(let z=0;z<P.length;z++){const le=document.getElementById(P[z].anchorId);if(!le)continue;le.getBoundingClientRect().top<=Re&&(ie=z)}y(ie)},w=()=>b(window.scrollY);window.addEventListener("scroll",w,{passive:!0}),w();const M=new ResizeObserver(()=>{b(window.scrollY)});if(M.observe(document.documentElement),s)return a.current=null,()=>{M.disconnect(),window.removeEventListener("scroll",w)};const R=new Oe({lerp:.055,duration:1.5,smoothWheel:!0,wheelMultiplier:.9,touchMultiplier:1.4});a.current=R,R.on("scroll",({scroll:_})=>{b(_)});let k=0;const re=_=>{R.raf(_),k=window.requestAnimationFrame(re)};return k=window.requestAnimationFrame(re),()=>{M.disconnect(),window.cancelAnimationFrame(k),R.destroy(),a.current=null,window.removeEventListener("scroll",w)}},[s]),r.useEffect(()=>{const b=w=>{t.current.pointerX=w.clientX/window.innerWidth*2-1,t.current.pointerY=-(w.clientY/window.innerHeight*2-1)};return window.addEventListener("pointermove",b,{passive:!0}),()=>window.removeEventListener("pointermove",b)},[]),r.useEffect(()=>{const b=w=>{(w.metaKey||w.ctrlKey)&&w.key.toLowerCase()==="k"&&(w.preventDefault(),h(M=>!M))};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[]);const E=r.useCallback(b=>{const w=document.getElementById(b);w&&(a.current&&!s?a.current.scrollTo(w,{duration:1.5}):w.scrollIntoView({behavior:s?"auto":"smooth"}))},[s]),C=r.useCallback(()=>l(!0),[]),T=r.useCallback(()=>c(!0),[]),N=r.useCallback(()=>f(!0),[]);return e.jsxs("div",{className:"relative min-h-screen bg-[#050608] text-[#F8FAFC]",children:[!d&&e.jsx(et,{reducedMotion:s,canvasReady:i,webglSupported:m,irisStarted:u,onIrisStart:T,onComplete:N}),e.jsxs(j.div,{initial:s?!1:{clipPath:"circle(0% at 50% 50%)"},animate:d?{clipPath:"none"}:u?{clipPath:"circle(150% at 50% 50%)"}:{clipPath:"circle(0% at 50% 50%)"},transition:{duration:s||d?0:1.1,ease:[.22,1,.36,1]},className:"relative z-20 min-h-screen",children:[e.jsx(Xt,{telemetryRef:t,reducedMotion:s,irisStarted:u,onCanvasReady:C,onWebGLStatus:o}),e.jsx(At,{activeSector:p,irisStarted:u,reducedMotion:s,onJumpSector:E,onOpenPalette:()=>h(!0)}),e.jsx(bt,{activeSector:p,scrollProgress:v,irisStarted:u,reducedMotion:s,onJumpSector:E}),e.jsx(r.Suspense,{fallback:null,children:e.jsx(Zt,{open:x,reducedMotion:s,onClose:()=>h(!1),onJumpSector:E})}),e.jsxs("main",{className:"relative z-10",children:[e.jsx(ft,{irisStarted:u,reducedMotion:s,onJumpSector:E}),e.jsx(yt,{reducedMotion:s}),e.jsx(r.Suspense,{fallback:e.jsx(Q,{id:"saturn",sectorIndex:2,label:"SECTOR 03 // LOADING PAYLOAD GRID",minHeightClass:"min-h-[115vh]"}),children:e.jsx(qt,{telemetryRef:t,reducedMotion:s})}),e.jsx(r.Suspense,{fallback:e.jsx(Q,{id:"mars",sectorIndex:3,label:"SECTOR 04 // LOADING FLIGHT LOG",minHeightClass:"min-h-[115vh]"}),children:e.jsx(Jt,{reducedMotion:s})}),e.jsx(r.Suspense,{fallback:e.jsx(Q,{id:"comms",sectorIndex:4,label:"SECTOR 05 // INITIALIZING COMMS CONSOLE",minHeightClass:"min-h-[108vh]"}),children:e.jsx(Qt,{reducedMotion:s})})]})]})]})}const Me=document.getElementById("root");if(!Me)throw new Error("Root element not found.");Le.createRoot(Me).render(e.jsx(H.StrictMode,{children:e.jsx(ea,{})}));export{mt as A,ia as F,xt as M,oa as P,la as S,I as a,P as b,ne as c};
