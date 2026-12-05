const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/FlightLog-D-Kd4OH1.js","assets/vendor-react-7E34HLIl.js","assets/vendor-motion-B0bkPCb6.js","assets/vendor-three-CLxhpQmf.js","assets/CommsConsole-CsEPsWW1.js","assets/copy-DYUvwDDW.js","assets/CommandPalette-D8iGNiwq.js"])))=>i.map(i=>d[i]);
var _e=Object.defineProperty;var Ue=(n,t,s)=>t in n?_e(n,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):n[t]=s;var pe=(n,t,s)=>Ue(n,typeof t!="symbol"?t+"":t,s);import{R as Z,r as o,j as e,b as ze}from"./vendor-react-7E34HLIl.js";import{m as j,u as Ge,A as Ve,L as We}from"./vendor-motion-B0bkPCb6.js";import{D as J,u as U,V as A,C as oe,a as z,M as w,P as he,F as fe,T as He,S as Ye,N as $e,b as ve,R as qe,L as Xe,c as te,B as ne,d as ce,e as ue,A as ee,f as Ee,g as se,h as Se,i as Ke,E as Je,j as Qe,k as Ze,W as et}from"./vendor-three-CLxhpQmf.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const u of r)if(u.type==="childList")for(const i of u.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function s(r){const u={};return r.integrity&&(u.integrity=r.integrity),r.referrerPolicy&&(u.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?u.credentials="include":r.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(r){if(r.ep)return;r.ep=!0;const u=s(r);fetch(r.href,u)}})();const tt="modulepreload",nt=function(n){return"/"+n},xe={},de=function(t,s,a){let r=Promise.resolve();if(s&&s.length>0){let i=function(d){return Promise.all(d.map(c=>Promise.resolve(c).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const m=document.querySelector("meta[property=csp-nonce]"),p=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));r=i(s.map(d=>{if(d=nt(d),d in xe)return;xe[d]=!0;const c=d.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${h}`))return;const x=document.createElement("link");if(x.rel=c?"stylesheet":tt,c||(x.as="script"),x.crossOrigin="",x.href=d,p&&x.setAttribute("nonce",p),document.head.appendChild(x),c)return new Promise((l,f)=>{x.addEventListener("load",l),x.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${d}`)))})}))}function u(i){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=i,window.dispatchEvent(m),!m.defaultPrevented)throw i}return r.then(i=>{for(const m of i||[])m.status==="rejected"&&u(m.reason);return t().catch(u)})},ge=n=>{let t;const s=new Set,a=(d,c)=>{const h=typeof d=="function"?d(t):d;if(!Object.is(h,t)){const x=t;t=c??(typeof h!="object"||h===null)?h:Object.assign({},t,h),s.forEach(l=>l(t,x))}},r=()=>t,m={setState:a,getState:r,getInitialState:()=>p,subscribe:d=>(s.add(d),()=>s.delete(d))},p=t=n(a,r,m);return m},st=(n=>n?ge(n):ge),at=n=>n;function rt(n,t=at){const s=Z.useSyncExternalStore(n.subscribe,Z.useCallback(()=>t(n.getState()),[n,t]),()=>t(n.getInitialState()));return Z.useDebugValue(s),s}const ye=n=>{const t=st(n),s=a=>rt(t,a);return Object.assign(s,t),s},ot=(n=>n?ye(n):ye);let H=0;const it=ot(n=>(J.onStart=(t,s,a)=>{n({active:!0,item:t,loaded:s,total:a,progress:(s-H)/(a-H)*100})},J.onLoad=()=>{n({active:!1})},J.onError=t=>n(s=>({errors:[...s.errors,t]})),J.onProgress=(t,s,a)=>{s===a&&(H=a),n({active:!0,item:t,loaded:s,total:a,progress:(s-H)/(a-H)*100||100})},{errors:[],active:!1,progress:0,item:"",loaded:0,total:0})),be=1350,lt=1200,ct=2800,ae=[{code:"[01]",text:"COMPILING EARTH TERMINATOR SHADER",threshold:0},{code:"[02]",text:"CALIBRATING ORBITAL SPLINE & AUDIO",threshold:45},{code:"[03]",text:"OPENING SCENE APERTURE",threshold:88}];function ut({reducedMotion:n,canvasReady:t,webglSupported:s,irisStarted:a,onIrisStart:r,onComplete:u,onUnlockAudio:i}){const{active:m,progress:p,loaded:d,total:c}=it(),[h,x]=o.useState(0),l=o.useRef(typeof performance<"u"?performance.now():0),f=o.useRef(!1);if(o.useEffect(()=>{if(n){r(),u();return}let v=0;const b=M=>{const S=M-l.current,N=Math.min(1,S/be),T=c>0||d>0,F=!s||t&&(T&&!m&&d>=c||p>=100)||S>=ct,P=1-Math.pow(1-N,2.2),V=F?100:Math.min(92,Math.max(p||0,P*88)),E=Math.round(P*V);if(x(C=>Math.max(C,Math.min(100,E))),F&&S>=be&&!f.current){f.current=!0,x(100),r();return}v=window.requestAnimationFrame(b)};return v=window.requestAnimationFrame(b),()=>window.cancelAnimationFrame(v)},[m,p,d,c,t,s,n,r,u]),o.useEffect(()=>{if(!a||n)return;const v=window.setTimeout(()=>{u()},lt+60);return()=>window.clearTimeout(v)},[a,n,u]),n)return null;const y=String(h).padStart(2,"0"),g=h>=88?ae[2]:h>=45?ae[1]:ae[0];return e.jsxs("div",{"aria-hidden":"true",onClick:()=>i==null?void 0:i(),className:`fixed inset-0 z-50 overflow-hidden select-none ${a?"pointer-events-none":"pointer-events-auto cursor-pointer"}`,children:[e.jsx(j.div,{initial:{y:"0%"},animate:a?{y:"-100%"}:{y:"0%"},transition:{duration:1.15,delay:.08,ease:[.77,0,.175,1]},className:"absolute top-0 inset-x-0 h-1/2 bg-[#050608] border-b border-white/[0.16] will-change-transform"}),e.jsx(j.div,{initial:{y:"0%"},animate:a?{y:"100%"}:{y:"0%"},transition:{duration:1.15,delay:.08,ease:[.77,0,.175,1]},className:"absolute bottom-0 inset-x-0 h-1/2 bg-[#050608] border-t border-white/[0.16] will-change-transform"}),e.jsx(j.div,{initial:{scaleX:0,opacity:.65},animate:a?{scaleX:1,opacity:0}:{scaleX:h/100,opacity:.45},transition:{duration:a?.55:.12,ease:[.22,1,.36,1]},className:"absolute top-1/2 inset-x-0 h-px -translate-y-1/2 origin-center will-change-transform",style:{background:"linear-gradient(90deg, rgba(248,250,252,0) 0%, rgba(248,250,252,0.75) 50%, rgba(248,250,252,0) 100%)"}}),e.jsxs(j.div,{initial:{opacity:1,scale:1},animate:a?{opacity:0,scale:.96}:{opacity:1,scale:1},transition:{duration:.28,ease:[.16,1,.3,1]},className:"relative z-10 h-full w-full flex flex-col items-center justify-center px-6",children:[e.jsxs("div",{className:"relative flex items-center justify-center w-44 h-44",children:[e.jsxs("svg",{viewBox:"0 0 180 180",className:"w-full h-full",children:[e.jsx("circle",{cx:"90",cy:"90",r:"84",fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:"1",strokeDasharray:"10 6",className:"origin-center animate-[spin_14s_linear_infinite]"}),e.jsx("circle",{cx:"90",cy:"90",r:"64",fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:"1",strokeDasharray:"4 6",className:"origin-center animate-[spin_9s_linear_infinite_reverse]"}),e.jsx("circle",{cx:"90",cy:"90",r:"40",fill:"none",stroke:"rgba(255,255,255,0.16)",strokeWidth:"1"})]}),e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#F8FAFC] absolute"})]}),e.jsxs("div",{className:"mt-6 flex items-center gap-5 tabular-mono text-xs text-[#94A3B8]",children:[e.jsx("span",{children:"HS // ORBITAL TELEMETRY"}),e.jsxs("span",{className:"text-[#F8FAFC]",children:[y,"%"]})]}),e.jsx("div",{className:"mt-3 w-56 h-px bg-white/10 overflow-hidden",children:e.jsx("div",{className:"h-full bg-[#F8FAFC]",style:{width:`${h}%`}})}),e.jsxs("div",{className:"mt-4 tabular-mono text-[11px] text-[#94A3B8] tracking-[0.08em]",children:[g.code," ",g.text]})]})]})}const dt=n=>(n.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function mt(n,t,s=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:dt(n),size:24,node:t,...s.length>0?{aliases:s}:{}}}const pt=n=>{let t="",s=!1;for(const a of n){if(a==="-"||a==="_"||a<=" "){s=t.length>0;continue}t.length===0?t+=a.toLowerCase():t+=s?a.toUpperCase():a,s=!1}return t},ht=n=>{const t=pt(n);return t.charAt(0).toUpperCase()+t.slice(1)},ie=(...n)=>{const t=new Set;for(const s of n)if(typeof s=="string")for(const a of s.split(/\s+/))a&&t.add(a);return[...t].join(" ")},_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function re(n){return n!=null}function ft(n,t={}){var x,l;const s=t.attributeNames??{},a=f=>s[f]??f,r=n.size??n.width??_.width,u=n.size??n.height??_.height,i=((x=n.aliases)==null?void 0:x.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`))??[],m=[...n.name?[`lucide-${n.name}`]:[],...i],p=((l=t.className)==null?void 0:l.split(" ").filter(Boolean))??[],d=t.includeDefaultClasses===!1?ie(...p):ie("lucide",...m,...p);let c=t.strokeWidth??_["stroke-width"];if(t.absoluteStrokeWidth){const f=Number(c)*Number(n.size??n.width??_.width)/Number(t.size??t.width??_.width);Number.isFinite(f)&&(c=f)}return["svg",{...Object.entries(_).reduce((f,[y,g])=>(f[a(y)]=g,f),{}),..."color"in t&&t.color&&{[a("stroke")]:t.color},..."size"in t&&re(t.size)&&{[a("width")]:t.size,[a("height")]:t.size},..."width"in t&&re(t.width)&&{[a("width")]:t.width},..."height"in t&&re(t.height)&&{[a("height")]:t.height},[a("stroke-width")]:c,...d&&{[a("class")]:d},[a("viewBox")]:`0 0 ${r} ${u}`,...t.hasA11yProp===!1?{[a("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},n.node.map(f=>{const[y,g,v]=f,b=t.nonScalingStroke?{[a("vector-effect")]:"non-scaling-stroke",...g}:g;return v?[y,b,v]:[y,b]})]}function vt(n,t={}){return ft(n,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const xt=n=>{if(n==null||typeof n!="object")return!1;for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&n[t]!=null)return!0;return!1},gt=o.createContext({}),yt=()=>o.useContext(gt),bt=o.forwardRef(({color:n,size:t,width:s,height:a,strokeWidth:r,absoluteStrokeWidth:u,nonScalingStroke:i,className:m="",children:p,iconNode:d=[],icon:c={node:d,aliases:[],size:24},...h},x)=>{const{size:l=24,strokeWidth:f=2,absoluteStrokeWidth:y=!1,nonScalingStroke:g=!1,color:v="currentColor",className:b=""}=yt()??{},M=!!p||xt(h),[S,N,T=[]]=vt(c,{color:n??v,width:s??t??l,height:a??t??l,strokeWidth:r??f,absoluteStrokeWidth:u??y,nonScalingStroke:i??g,className:ie(b,m),hasA11yProp:M,attributes:h});return o.createElement(S,{ref:x,...N},[...T.map(([F,P])=>o.createElement(F,P)),...Array.isArray(p)?p:[p]])});function $(n,t=[],s=[]){const a=typeof n=="string"?mt(n,t,s):n,r=o.forwardRef(({className:u,...i},m)=>o.createElement(bt,{ref:m,icon:a,className:u,...i}));return a.name&&(r.displayName=ht(a.name)),r}const Ce={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};Ce.node;const wt=$(Ce),Ne={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};Ne.node;const Me=$(Ne),Te={name:"command",size:24,node:[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]]};Te.node;const At=$(Te),Fe={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};Fe.node;const jt=$(Fe),Le={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};Le.node;const Et=$(Le),I=[{index:0,code:"01",label:"EARTH",telemetry:"SECTOR 01 // LEO 408 KM",progress:0,anchorId:"earth",coordinate:"28.6139° N · 77.2090° E"},{index:1,code:"02",label:"NEBULA",telemetry:"SECTOR 02 // ORION DRIFT",progress:.25,anchorId:"nebula",coordinate:"CAPABILITIES // TELEMETRY"},{index:2,code:"03",label:"SATURN",telemetry:"SECTOR 03 // RING PLANE 26.7°",progress:.5,anchorId:"saturn",coordinate:"SELECTED WORK // 4 PAYLOADS"},{index:3,code:"04",label:"MARS",telemetry:"SECTOR 04 // TRANSFER ORBIT",progress:.74,anchorId:"mars",coordinate:"FLIGHT LOG // STACK MATRIX"},{index:4,code:"05",label:"COMMS",telemetry:"SECTOR 05 // EVENT HORIZON",progress:.94,anchorId:"comms",coordinate:"SIGNAL // DIRECT UPLINK"}],O={name:"Himansh Sharma",role:"Full-Stack & AI Developer",status:"AVAILABLE",heroBio:"I build practical digital products combining full-stack systems, computer vision pipelines, and applied LLM engineering—shaped until they feel clear, fast, and reliable.",aboutBio:"My work spans applied AI/ML pipelines, YOLOv8 model optimization, conversational LLM systems, full-stack FastAPI/React applications, and high-retention media leadership.",resumeUrl:"/Resume.pdf",email:"himanshsharma046@gmail.com",phone:"+91 7678609018",whatsappUrl:"https://wa.me/917678609018?text=Hi%20Himansh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",githubUrl:"https://github.com/himanshsharmaa",linkedinUrl:"https://linkedin.com/in/himanshsharmaa"},St=[{value:"20%",label:"YOLOV8 LATENCY REDUCTION",note:"Astor AI computer vision pipeline"},{value:"<200ms",label:"AURA VOICE LATENCY",note:"Whisper + Llama 2 + Edge-TTS loop"},{value:"35%",label:"SIMULATED QUERY SPEEDUP",note:"IBM Granite RAG agent (simulated)"},{value:"70%",label:"EXAMIFY ADMIN EFFICIENCY",note:"Automated evaluation workflows"}],Ct=[{code:"01",title:"AI & Computer Vision",subtitle:"// YOLOv8 & OpenCV",summary:"Real-time object detection, facial emotion recognition, and model inference optimization across edge and backend environments.",stack:["YOLOv8","OpenCV","DeepFace","Python"]},{code:"02",title:"LLMs, RAG & Audit Agents",subtitle:"// Llama 2 & IBM Granite",summary:"Conversational retrieval workflows, voice-enabled multimodal assistants, and autonomous database/schema compliance verification agents.",stack:["Llama 2","IBM Granite","DistilBERT","LangChain"]},{code:"03",title:"Full-Stack Web Systems",subtitle:"// FastAPI, React & SQL",summary:"Clean REST architectures pairing Python and PHP backends with structured relational storage in SQLite and MySQL.",stack:["React","FastAPI","PHP","MySQL","SQLite"]},{code:"04",title:"Media Strategy & 3D WebGL",subtitle:"// IKGPTU & Three.js",summary:"Technical campaign production and interactive WebGL interfaces with custom GLSL shaders and disciplined typography.",stack:["Three.js","GLSL","Lenis","Motion Media"]}],Nt=[{id:"aura",name:"AURA",tagline:"VOICE MULTIMODAL COMPANION",year:"2026",problem:"Conventional desktop assistants respond mechanically with high turn latency.",solution:"Integrated Whisper speech recognition, Llama 2 reasoning, Edge-TTS synthesis, and OpenCV + DeepFace emotion cues.",impact:"Sub-200ms response pipeline with conversational tone awareness.",tags:["PYTHON","WHISPER","LLAMA 2","DEEPFACE"],visual:"waveform",status:"PRIVATE REPO",githubUrl:null},{id:"ghost-audit",name:"GHOST AUDIT AGENT",tagline:"AUTONOMOUS COMPLIANCE AGENT",year:"2026",problem:"Manual post-deletion privacy verification across logs and schemas misses silent retention gaps.",solution:"Engineered an autonomous Python compliance agent performing automated SQLite schema parsing and log auditing via Pandas.",impact:"Orchestrate'26 National Competitor autonomous verification system.",tags:["PYTHON","SQLITE","PANDAS","AUDIT LOGS"],visual:"route",status:"ORCHESTRATE'26",githubUrl:null},{id:"sentiment-ai",name:"SENTIMENTAI",tagline:"DUAL NLP ANALYTICS PLATFORM",year:"2025",problem:"Single-stage sentiment heuristics fail on sarcasm while heavy transformers add cold overhead.",solution:"Built a FastAPI + JavaScript web platform executing DistilBERT deep classification alongside VADER lexicon scoring stored in SQLite.",impact:"Real-time dual NLP telemetry dashboard with public source code.",tags:["PYTHON","FASTAPI","DISTILBERT","VADER"],visual:"sphere",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/SentimentAI"},{id:"examify",name:"EXAMIFY",tagline:"70% ADMIN EFFICIENCY",year:"2025",problem:"Manual classroom test scheduling and grading slow down academic coordination.",solution:"Developed an RBAC online examination portal using PHP, MySQL, JavaScript, and Tailwind CSS with automated scoring workflows.",impact:"+70% increase in administrative efficiency for class exams and grading.",tags:["PHP","MYSQL","JAVASCRIPT","TAILWIND"],visual:"chart",status:"GITHUB REPO",githubUrl:"https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify"}],Sn=[{id:"astor-ai",category:"experience",period:"FEB 2026 — JUL 2026",org:"Astor AI",role:"AI Software Intern",mode:"HYBRID",summary:"Engineered real-time computer vision detection workflows and fine-tuned YOLOv8 traffic vulnerability models, reducing inference latency by 20%.",tags:["YOLOV8","OPENCV","PYTHON"]},{id:"keplor-tech",category:"experience",period:"AUG 2025 — JAN 2026",org:"Keplor Tech",role:"Founder / Software Lead",mode:"REMOTE",summary:"Directed product engineering and rapid AI prototyping—shipping modular full-stack tools with strict attention to clarity and reliability.",tags:["REACT","FASTAPI","AI SYSTEMS"]},{id:"gfg-ikgptu",category:"experience",period:"MAY 2025 — MAY 2026",org:"GeeksforGeeks Student Chapter (IKGPTU)",role:"Media Team Head",mode:"CAMPUS",summary:"Led visual campaigns and event outreach across 3 campus hackathons—scaling organic engagement by 45% and supporting 500+ registrations.",tags:["MEDIA LEAD","45% ENGAGEMENT","500+ REG"]},{id:"ibm-edunet",category:"experience",period:"JUL 2025 — AUG 2025",org:"IBM / Edunet Foundation",role:"AI & Cloud Intern",mode:"VIRTUAL",summary:"Architected a conversational agent powered by IBM Granite, reducing query resolution time by 35% in simulated evaluation runs.",tags:["IBM GRANITE","RAG","CLOUD"]},{id:"btech-ptu",category:"education",period:"2024 — EXPECTED JUN 2027",org:"Punjab Technical University (Main Campus)",role:"B.Tech in Computer Science & Engineering",summary:"Focused on distributed systems, algorithms, relational databases, and applied machine learning engineering.",tags:["B.TECH CSE","IKGPTU"]},{id:"diploma-gpn",category:"education",period:"2021 — 2024",org:"Government Polytechnic, Nilokheri",role:"Diploma in Computer Science & Engineering",summary:"Built strong foundations in systems programming (C, Python), full-stack web workflows (PHP, JS), and SQL architecture.",tags:["DIPLOMA CSE","FOUNDATIONS"]},{id:"cert-orchestrate",category:"certifications",period:"OCT 2026",org:"Orchestrate'26",role:"National Competitor — Autonomous Compliance Track",summary:"Built and presented Ghost Data Deletion Audit Agent for automated privacy deletion verification across SQLite schemas and logs.",tags:["NATIONAL TRACK","AGENTIC AI"]},{id:"cert-ibm-ai",category:"certifications",period:"JUL 2025",org:"IBM SkillsBuild / AI",role:"GenAI, RAG, LangChain & LLMs",summary:"Verified training covering prompt engineering, retrieval-augmented generation pipelines, and LLM orchestration.",tags:["GENAI","RAG","LANGCHAIN"]},{id:"cert-ibm-cloud",category:"certifications",period:"JUL 2025",org:"IBM Cloud",role:"Cloud Fundamentals",summary:"Core cloud deployment patterns, container basics, and managed AI service architecture.",tags:["IBM CLOUD","ARCHITECTURE"]},{id:"cert-aws-ml",category:"certifications",period:"FEB 2024",org:"AWS Academy",role:"Machine Learning Foundations",summary:"Applied ML lifecycle covering preprocessing, supervised pipelines, and model evaluation metrics.",tags:["AWS","ML FOUNDATIONS"]},{id:"cert-dics",category:"certifications",period:"JAN 2023",org:"DICS",role:"Programming in C & Python",summary:"Foundational certification in memory-aware C programming and Python algorithmic problem solving.",tags:["C","PYTHON"]}],Cn=[{category:"LANGUAGES & DATABASES",items:["Python","TypeScript","JavaScript","PHP","C","MySQL","SQLite","SQL"]},{category:"AI / ML & COMPUTER VISION",items:["YOLOv8","OpenCV","DeepFace","DistilBERT","VADER","Scikit-learn","Pandas","NumPy"]},{category:"GENERATIVE AI & AGENTS",items:["Llama 2","IBM Granite","Whisper","Edge-TTS","RAG","LangChain","Prompt Engineering"]},{category:"FULL-STACK, WEBGL & CLOUD",items:["React","FastAPI","Three.js / R3F","Tailwind CSS","Git & GitHub","IBM Cloud","AWS"]}];function Mt({irisStarted:n,reducedMotion:t,onJumpSector:s}){const[a,r]=O.name.split(" "),u=t||n,i=m=>t?{}:{initial:{y:"112%",opacity:0},animate:u?{y:"0%",opacity:1}:{y:"112%",opacity:0},transition:{duration:.85,delay:.24+.085*m,ease:[.16,1,.3,1]}};return e.jsx("section",{id:"earth","data-sector-index":"0",className:"relative min-h-[108vh] flex items-center pt-24 pb-28 px-6 sm:px-10 lg:pl-20 xl:pl-28",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"max-w-[490px]",children:[e.jsx("div",{className:"overflow-hidden mb-5",children:e.jsx(j.div,{...i(0),className:"tabular-mono text-xs uppercase text-[#94A3B8]",children:"SECTOR 01 // LEO 408 KM"})}),e.jsxs("h1",{className:"display-title font-semibold text-[#F8FAFC] text-[clamp(3.1rem,6.5vw,5.6rem)] pb-1",children:[e.jsx("span",{className:"block overflow-hidden",children:e.jsx(j.span,{...i(1),className:"block",children:a})}),e.jsx("span",{className:"block overflow-hidden",children:e.jsx(j.span,{...i(2),className:"block",children:r})})]}),e.jsx("div",{className:"overflow-hidden mt-4",children:e.jsx(j.p,{...i(3),className:"font-display font-medium text-xl sm:text-2xl text-[#F8FAFC]/90 tracking-tight",children:O.role})}),e.jsx("div",{className:"overflow-hidden mt-5",children:e.jsx(j.p,{...i(4),className:"text-[15px] sm:text-base leading-[1.65] text-[#94A3B8] max-w-lg",children:O.heroBio})}),e.jsx("div",{className:"overflow-hidden mt-9",children:e.jsxs(j.div,{...i(5),className:"flex flex-wrap items-center gap-7",children:[e.jsxs("button",{type:"button",onClick:()=>s("saturn"),className:"cta-hairline text-sm sm:text-base font-medium",children:[e.jsx("span",{children:"View Projects"}),e.jsx(Me,{className:"w-4 h-4","aria-hidden":"true"})]}),e.jsxs("a",{href:O.resumeUrl,download:"Himansh_Sharma_Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"interactive-row inline-flex items-center gap-1.5 text-sm sm:text-base text-[#94A3B8] hover:text-[#F8FAFC] pb-[5px]",children:[e.jsx("span",{children:"Download Resume"}),e.jsx(wt,{className:"w-4 h-4","aria-hidden":"true"})]})]})})]})})})}function Re({children:n,delay:t=0,reducedMotion:s=!1,className:a=""}){const r=o.useRef(null),u=Ge(r,{once:!0,amount:.25}),i=s||u;return s?e.jsx("div",{className:a,children:n}):e.jsx("div",{ref:r,className:a,children:e.jsx(j.div,{initial:{clipPath:"inset(0 0 100% 0)",opacity:.25},animate:i?{clipPath:"inset(0 0 0% 0)",opacity:1}:{clipPath:"inset(0 0 100% 0)",opacity:.25},transition:{duration:.7,delay:t,ease:[.22,1,.36,1]},children:n})})}function Tt(n){n.currentTarget.querySelectorAll(".spotlight-card").forEach(s=>{const a=s.getBoundingClientRect();s.style.setProperty("--mouse-x",`${n.clientX-a.left}px`),s.style.setProperty("--mouse-y",`${n.clientY-a.top}px`)})}function Ft({reducedMotion:n}){const[t,s]=o.useState(0),a=(r=0)=>n?{}:{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.65,delay:r*.06,ease:[.16,1,.3,1]}};return e.jsx("section",{id:"nebula","data-sector-index":"1",className:"relative min-h-[110vh] flex items-center py-28 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16",children:e.jsxs("div",{className:"max-w-6xl mx-auto w-full",children:[e.jsxs(Re,{reducedMotion:n,className:"mb-8",children:[e.jsx("div",{className:"inline-block border border-white/12 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3",children:"[ SIGNAL: ACTIVE // TELEMETRY ]"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]",children:"SYSTEM CAPABILITIES"})]}),e.jsxs("div",{onMouseMove:Tt,className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[e.jsxs(j.div,{...a(0),className:"spotlight-card rounded-lg p-6",children:[e.jsx("div",{className:"tabular-mono text-xs text-[#8595AA] mb-2",children:"// PROFILE BRIEF"}),e.jsx("p",{className:"text-[15px] leading-[1.65] text-[#94A3B8]",children:O.aboutBio})]}),e.jsx("div",{className:"grid grid-cols-2 gap-3",children:St.map((r,u)=>e.jsxs(j.div,{...a(u+1),className:"spotlight-card rounded-lg p-4",children:[e.jsx("div",{className:"font-display font-semibold text-2xl sm:text-3xl text-[#F8FAFC] tabular-nums",children:r.value}),e.jsx("div",{className:"mt-1.5 tabular-mono text-xs text-[#94A3B8] leading-snug",children:r.label}),r.note&&e.jsx("div",{className:"mt-1 text-xs text-[#8595AA] leading-tight",children:r.note})]},r.label))})]}),e.jsxs(j.div,{...a(1),className:"lg:col-span-7 spotlight-card rounded-lg overflow-hidden",children:[e.jsxs("div",{className:"px-6 py-4 border-b border-white/[0.08] flex items-center justify-between",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#F8FAFC]",children:"// CAPABILITIES SYSTEM"}),e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:"04 MODULES"})]}),e.jsx("div",{className:"divide-y divide-white/[0.08]",children:Ct.map((r,u)=>{const i=t===u;return e.jsxs("button",{type:"button",onClick:()=>s(u),"aria-expanded":i,className:`interactive-row scroll-mt-24 w-full text-left px-6 py-5 ${i?"bg-white/[0.03]":"hover:bg-white/[0.02]"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-3",children:[e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:r.code}),e.jsx("span",{className:"font-display text-lg sm:text-xl font-medium text-[#F8FAFC]",children:r.title})]}),e.jsx("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:r.subtitle})]}),e.jsx(Ve,{initial:!1,children:i&&e.jsx(j.div,{initial:n?!1:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:n?void 0:{opacity:0,height:0},transition:{duration:n?0:.32,ease:[.22,1,.36,1]},className:"overflow-hidden",children:e.jsxs("div",{className:"mt-3 pl-0 sm:pl-7 space-y-3",children:[e.jsx("p",{className:"text-sm leading-[1.6] text-[#94A3B8]",children:r.summary}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.stack.map(m=>e.jsxs("span",{className:"tabular-mono text-xs text-[#94A3B8]",children:["[ ",m.toUpperCase()," ]"]},m))})]})},`cap-detail-${r.code}`)})]},r.code)})})]})]})]})})}const Pe=Array.from({length:29},(n,t)=>t),Lt=(Pe.length-1)*7,Rt=o.memo(function({activeSector:t,telemetryRef:s,irisStarted:a,reducedMotion:r,onJumpSector:u}){const i=I[t]??I[0],m=r||a,p=o.useRef(null),d=o.useRef(null);return o.useEffect(()=>{let c=0,h=-1,x="";const l=()=>{const f=s.current.scrollProgress;if(Math.abs(f-h)>5e-4){h=f;const y=`${String(Math.round(f*100)).padStart(3,"0")}% // DEPTH`;p.current&&y!==x&&(x=y,p.current.textContent=y),d.current&&(d.current.style.transform=`translate3d(0, ${(f*Lt).toFixed(2)}px, 0)`)}c=window.requestAnimationFrame(l)};return c=window.requestAnimationFrame(l),()=>window.cancelAnimationFrame(c)},[s]),e.jsxs(e.Fragment,{children:[e.jsxs(j.aside,{"aria-hidden":"true",initial:r?!1:{opacity:0,y:24},animate:m?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:r?0:.72,delay:r?0:.28,ease:[.16,1,.3,1]},className:"hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none flex-col items-center gap-4",children:[e.jsx("span",{ref:p,className:"tabular-mono text-[11px] text-[#8595AA] [writing-mode:vertical-rl] rotate-180",children:"000% // DEPTH"}),e.jsxs("div",{className:"relative flex flex-col items-start gap-1.5 py-2 border-l border-white/10 pl-1.5",children:[e.jsx("span",{ref:d,className:"absolute left-1.5 top-2 block h-px w-3.5 bg-[#F8FAFC] will-change-transform"}),Pe.map(c=>{const h=c%7===0;return e.jsx("div",{className:"flex items-center gap-1.5",children:e.jsx("span",{className:`block h-px ${h?"w-2.5 bg-white/35":"w-1.5 bg-white/12"}`})},c)})]}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] [writing-mode:vertical-rl] rotate-180",children:i.telemetry})]}),e.jsx(j.nav,{"aria-label":"Orbital sector scrubber",initial:r?!1:{opacity:0,y:24},animate:m?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:r?0:.72,delay:r?0:.28,ease:[.16,1,.3,1]},className:"fixed bottom-4 inset-x-0 z-30 px-2 sm:px-3 flex justify-center pointer-events-none",children:e.jsx("div",{className:"pointer-events-auto hull-glass rounded-full px-3 sm:px-6 py-2 flex items-center gap-2 sm:gap-4 max-w-full overflow-x-auto no-scrollbar",children:I.map((c,h)=>{const x=h===t;return e.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 shrink-0",children:[e.jsxs("button",{type:"button",onClick:()=>u(c.anchorId),"aria-label":`${c.code} ${c.label}`,"aria-current":x?"step":void 0,className:`relative pb-1 tabular-mono text-[10px] sm:text-xs transition-colors duration-300 whitespace-nowrap ${x?"text-[#F8FAFC]":"text-[#8595AA] hover:text-[#F8FAFC]"}`,children:[e.jsxs("span",{children:[c.code," ",c.label]}),x&&(r?e.jsx("span",{className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}):e.jsx(j.span,{layoutId:"active-scrubber-line",transition:{type:"spring",stiffness:360,damping:32},className:"absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"}))]}),h<I.length-1&&e.jsx("span",{className:"hidden sm:inline-block w-4 h-px bg-white/15","aria-hidden":"true"})]},c.anchorId)})})})]})}),Pt=[{label:"About",id:"earth",index:0},{label:"Capabilities",id:"nebula",index:1},{label:"Projects",id:"saturn",index:2},{label:"Trajectory",id:"mars",index:3},{label:"Comms",id:"comms",index:4}];function It({activeSector:n,irisStarted:t,reducedMotion:s,audioPlaying:a,audioMuted:r,onToggleAudio:u,onJumpSector:i,onOpenPalette:m}){const p=s||t;return e.jsx(j.header,{initial:s?!1:{opacity:0,y:20},animate:p?{opacity:1,y:0}:{opacity:0,y:20},transition:{duration:s?0:.72,delay:s?0:.28,ease:[.16,1,.3,1]},className:"fixed top-4 inset-x-0 z-40 px-2 sm:px-6 pointer-events-none",children:e.jsxs("div",{className:"max-w-6xl mx-auto flex items-center justify-between gap-3",children:[e.jsxs("nav",{"aria-label":"Primary sector navigation",className:"pointer-events-auto hull-glass rounded-full px-2.5 sm:px-5 py-2 flex items-center gap-1.5 sm:gap-4 mx-auto max-w-full",children:[e.jsxs("button",{type:"button",onClick:()=>i(I[0].anchorId),className:"flex items-center gap-2 text-left group shrink-0","aria-label":"Return to Earth orbital sector",children:[e.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",className:"text-[#F8FAFC] shrink-0",children:[e.jsx("polygon",{points:"12 2 21 7 21 17 12 22 3 17 3 7",stroke:"currentColor",strokeWidth:"1.2",strokeOpacity:"0.55"}),e.jsx("text",{x:"12",y:"15",textAnchor:"middle",fill:"currentColor",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",letterSpacing:"0.06em",children:"HS"})]}),e.jsx("span",{className:"hidden sm:inline tabular-mono text-xs text-[#F8FAFC] whitespace-nowrap",children:O.name.toUpperCase()})]}),e.jsx("span",{className:"hidden md:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsx("div",{className:"flex items-center gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar",children:Pt.map(d=>{const c=n===d.index;return e.jsxs("button",{type:"button",onClick:()=>i(d.id),className:`relative px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-sans transition-colors duration-300 whitespace-nowrap rounded-full ${c?"text-[#F8FAFC]":"text-[#94A3B8] hover:text-[#F8FAFC]"}`,children:[c&&(s?e.jsx("span",{className:"absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10","aria-hidden":"true"}):e.jsx(j.span,{layoutId:"active-nav-line",transition:{type:"spring",stiffness:360,damping:32},className:"absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10","aria-hidden":"true"})),e.jsx("span",{children:d.label})]},d.id)})}),e.jsx("span",{className:"hidden sm:block h-3.5 w-px bg-white/12","aria-hidden":"true"}),e.jsxs("button",{type:"button",onClick:u,"aria-label":a?"Mute Interstellar BGM":"Play Interstellar BGM","aria-pressed":a,className:`inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2 py-1 tabular-mono text-[11px] sm:text-xs transition-colors shrink-0 ${a?"text-[#F8FAFC]":"text-[#94A3B8] hover:text-[#F8FAFC]"}`,children:[r||!a?e.jsx(Et,{className:"w-3 h-3 shrink-0","aria-hidden":"true"}):e.jsx(jt,{className:"w-3 h-3 shrink-0","aria-hidden":"true"}),e.jsx("span",{className:"hidden md:inline",children:a?"BGM":"MUTE"})]}),e.jsxs("button",{type:"button",onClick:m,"aria-label":"Open quick command palette (Ctrl+K or Cmd+K)",className:"hidden sm:inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 tabular-mono text-xs text-[#F8FAFC] interactive-row shrink-0",children:[e.jsx(At,{className:"w-3 h-3 text-[#94A3B8]","aria-hidden":"true"}),e.jsx("span",{children:"Cmd+K"})]})]}),e.jsxs("div",{className:"hidden lg:flex pointer-events-auto items-center gap-2 tabular-mono text-xs text-[#94A3B8] shrink-0",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_rgba(248,250,252,0.45)]"}),e.jsx("span",{className:"text-[#F8FAFC]",children:O.status})]})]})})}const we=I.map(n=>n.progress),Y=45,kt=51;function Ot(n){let t=1;for(let r=0;r<we.length;r++){const u=Math.abs(n-we[r]);u<t&&(t=u)}const s=w.clamp(t/.125,0,1);return .012+Math.sin(s*Math.PI/2)*.01}function Dt({telemetryRef:n,reducedMotion:t,irisStarted:s}){const{camera:a,scene:r}=U(),u=o.useRef(t?0:-3.2),i=o.useRef({x:0,y:0}),m=o.useRef(new A(0,.25,6.2+(t?0:-3.2))),p=o.useRef(new A(.65,-.08,0)),d=o.useRef(0),c=o.useRef(Y);o.useEffect(()=>{t&&(u.current=0)},[t]);const{posCurve:h,lookCurve:x}=o.useMemo(()=>{const y=[new A(0,.25,6.2),new A(-2.5,1.2,-12),new A(-2.2,.9,-28),new A(.4,.15,-42.5),new A(0,0,-66)],g=[new A(.65,-.08,0),new A(.35,.15,-20),new A(.55,.15,-33),new A(-.9,-.25,-49),new A(0,0,-76)];return{posCurve:new oe(y,!1,"catmullrom",.45),lookCurve:new oe(g,!1,"catmullrom",.45)}},[]),l=o.useMemo(()=>new A,[]),f=o.useMemo(()=>new A,[]);return z((y,g)=>{const v=Math.min(Math.max(g,.001),.1),b=w.clamp(n.current.scrollProgress,0,1),M=Math.abs(b-d.current)/v;if(d.current=b,h.getPointAt(b,l),x.getPointAt(b,f),t)u.current=0,m.current.copy(l),p.current.copy(f),a instanceof he&&a.fov!==Y&&(a.fov=Y,a.updateProjectionMatrix()),n.current.fogDensity=.012,r.fog instanceof fe&&(r.fog.density=.012);else{s&&(u.current=w.damp(u.current,0,2.5,v)),i.current.x=w.damp(i.current.x,n.current.pointerX*.26,3,v),i.current.y=w.damp(i.current.y,n.current.pointerY*.16,3,v),l.x+=i.current.x,l.y+=i.current.y,l.z+=u.current,m.current.x=w.damp(m.current.x,l.x,3.6,v),m.current.y=w.damp(m.current.y,l.y,3.6,v),m.current.z=w.damp(m.current.z,l.z,3.6,v),p.current.x=w.damp(p.current.x,f.x,4.4,v),p.current.y=w.damp(p.current.y,f.y,4.4,v),p.current.z=w.damp(p.current.z,f.z,4.4,v);const S=w.clamp(Y+M*16,Y,kt);c.current=w.damp(c.current,S,4.5,v),a instanceof he&&Math.abs(a.fov-c.current)>.01&&(a.fov=c.current,a.updateProjectionMatrix());const N=Ot(b),T=w.damp(n.current.fogDensity,N,4,v);n.current.fogDensity=T,r.fog instanceof fe&&(r.fog.density=T)}a.position.copy(m.current),a.lookAt(p.current)}),null}const G=`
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
`;function D(n,t={}){const{srgb:s=!0,wrapClamp:a=!1}=t,[r,u]=o.useState(null);return o.useEffect(()=>{let i=!1,m=null;return new He().load(n,d=>{const c=d.image,h=()=>{const x=(c==null?void 0:c.naturalWidth)??(c==null?void 0:c.width)??0,l=(c==null?void 0:c.naturalHeight)??(c==null?void 0:c.height)??0;if(i||x<=16||l<=16){d.dispose(),i||u(null);return}d.colorSpace=s?Ye:$e,d.wrapS=a?ve:qe,d.wrapT=ve,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=Xe,d.needsUpdate=!0,m=d,u(d)};c&&typeof c.decode=="function"?c.decode().then(h,h):h()},void 0,()=>{i||u(null)}),()=>{i=!0,m&&m.dispose()}},[n,s,a]),r}const Ae=`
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
`,Bt=`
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

  ${G}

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
`,_t=`
  uniform sampler2D uCloudMap;
  uniform float uHasClouds;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${G}

  void main() {
    float alpha = uHasClouds > 0.5
      ? texture2D(uCloudMap, vUv).r
      : smoothstep(0.15, 0.58, fbm3(vObjectPos * 4.5));

    float sunFactor = smoothstep(-0.16, 0.34, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 cloudTone = vec3(0.84, 0.89, 0.96) * (0.03 + 0.95 * sunFactor);
    gl_FragColor = vec4(cloudTone, alpha * 0.36 * sunFactor);
  }
`,Ut=`
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    vViewNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,zt=`
  uniform vec3 uSunDir;
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.6);
    float sunWrap = smoothstep(-0.35, 0.35, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 halo = vec3(0.66, 0.74, 0.84) * 0.42;
    gl_FragColor = vec4(halo, fresnel * (0.12 + 0.88 * sunWrap));
  }
`;function Gt({telemetryRef:n,reducedMotion:t}){const s=o.useRef(null),a=o.useRef(null),r=D("/textures/earth_day.jpg",{srgb:!0}),u=D("/textures/earth_night.jpg",{srgb:!0}),i=D("/textures/earth_clouds.jpg",{srgb:!1}),m=o.useMemo(()=>{const l=new Uint8Array([0,0,0,255]),f=new te(l,1,1);return f.needsUpdate=!0,f},[]),p=o.useMemo(()=>new A(-.92,.28,-.26).normalize(),[]),d=o.useMemo(()=>({uDayMap:{value:m},uNightMap:{value:m},uHasDay:{value:0},uHasNight:{value:0},uFogDensity:{value:.012},uSunDir:{value:p}}),[m,p]),c=o.useMemo(()=>({uCloudMap:{value:m},uHasClouds:{value:0},uSunDir:{value:p}}),[m,p]),h=o.useMemo(()=>({uSunDir:{value:p}}),[p]);o.useEffect(()=>{d.uDayMap.value=r??m,d.uHasDay.value=r?1:0},[r,m,d]),o.useEffect(()=>{d.uNightMap.value=u??m,d.uHasNight.value=u?1:0},[u,m,d]),o.useEffect(()=>{c.uCloudMap.value=i??m,c.uHasClouds.value=i?1:0},[i,m,c]);const x=o.useMemo(()=>{const l=[];for(let v=0;v<=96;v++){const b=v/96*Math.PI*2;l.push(new A(Math.cos(b)*2.86,Math.sin(b)*2.86,0))}const f=new ne().setFromPoints(l),y=new ce({color:"#94A3B8",transparent:!0,opacity:.14}),g=new ue(f,y);return g.rotation.set(.12,-.18,.2),g},[]);return o.useEffect(()=>()=>{x.geometry.dispose(),x.material.dispose(),m.dispose()},[x,m]),z((l,f)=>{d.uFogDensity.value=n.current.fogDensity,!t&&(s.current&&(s.current.rotation.y+=f*.016),a.current&&(a.current.rotation.y+=f*.021))}),e.jsxs("group",{position:[3.06,-.46,-.45],children:[e.jsxs("mesh",{ref:s,rotation:[.28,-.18,-.18],children:[e.jsx("sphereGeometry",{args:[2.52,72,72]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:Ae,fragmentShader:Bt})]}),e.jsxs("mesh",{ref:a,rotation:[.28,-.14,-.18],children:[e.jsx("sphereGeometry",{args:[2.542,64,64]}),e.jsx("shaderMaterial",{uniforms:c,vertexShader:Ae,fragmentShader:_t,transparent:!0,depthWrite:!1})]}),e.jsxs("mesh",{scale:1.028,children:[e.jsx("sphereGeometry",{args:[2.52,64,64]}),e.jsx("shaderMaterial",{uniforms:h,vertexShader:Ut,fragmentShader:zt,side:Ee,transparent:!0,blending:ee,depthWrite:!1})]}),e.jsx("primitive",{object:x})]})}const Vt=`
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
`,Wt=`
  uniform sampler2D uMarsMap;
  uniform float uHasMars;
  uniform float uVisibility;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${G}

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
`;function Ht({telemetryRef:n,reducedMotion:t}){const{gl:s}=U(),a=o.useRef(null),r=o.useRef(null),u=D("/textures/mars.jpg",{srgb:!0}),i=o.useMemo(()=>{const c=new te(new Uint8Array([0,0,0,255]),1,1);return c.needsUpdate=!0,c},[]),m=o.useMemo(()=>new A(.68,.36,.62).normalize(),[]),p=o.useMemo(()=>({uMarsMap:{value:i},uHasMars:{value:0},uVisibility:{value:0},uFogDensity:{value:.012},uSunDir:{value:m}}),[i,m]);o.useEffect(()=>{p.uMarsMap.value=u??i,p.uHasMars.value=u?1:0,u&&s.initTexture(u)},[u,i,p,s]);const d=o.useMemo(()=>{const h=new oe([new A(-4.6,-1.6,-42.5),new A(-2.6,-.35,-49.2),new A(.4,.55,-53.8),new A(3.4,.95,-58.5)]).getPoints(96),x=new ne().setFromPoints(h),l=new ce({color:"#94A3B8",transparent:!0,opacity:.42});return new ue(x,l)},[]);return o.useEffect(()=>()=>{d.geometry.dispose(),d.material.dispose(),i.dispose()},[d,i]),z((c,h)=>{const x=n.current.scrollProgress,l=w.smoothstep(x,.54,.66)*(1-w.smoothstep(x,.82,.92));p.uVisibility.value=l,p.uFogDensity.value=n.current.fogDensity,d.material.opacity=.42*l,a.current&&(a.current.visible=l>.01),!(l<=.01||t||!r.current)&&(r.current.rotation.y+=h*.025)}),e.jsxs("group",{ref:a,children:[e.jsxs("mesh",{ref:r,position:[-2.6,-.35,-49.2],rotation:[.14,0,-.18],children:[e.jsx("sphereGeometry",{args:[1.38,64,64]}),e.jsx("shaderMaterial",{uniforms:p,vertexShader:Vt,fragmentShader:Wt,transparent:!0})]}),e.jsx("primitive",{object:d})]})}const Yt=`
  attribute float aScale;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aScale * (170.0 / max(-mvPos.z, 1.0)), 1.0, 2.8);
    gl_Position = projectionMatrix * mvPos;
  }
`,$t=`
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vec3(0.86, 0.90, 0.95), soft * vAlpha);
  }
`,je=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qt=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${G}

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
`,Xt=`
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
`;function Kt({telemetryRef:n,reducedMotion:t}){const{gl:s}=U(),a=o.useRef(null),r=o.useRef(null),u=D("/textures/stars_milky_way.jpg",{srgb:!0}),i=o.useMemo(()=>{const c=new te(new Uint8Array([0,0,0,255]),1,1);return c.needsUpdate=!0,c},[]),m=o.useMemo(()=>{const h=new Float32Array(12e3),x=new Float32Array(4e3),l=new Float32Array(4e3);let f=1337;const y=()=>(f=f*16807%2147483647,(f-1)/2147483646);for(let v=0;v<4e3;v++)h[v*3]=(y()-.5)*90,h[v*3+1]=(y()-.5)*60,h[v*3+2]=14-y()*116,x[v]=.45+y()*1.25,l[v]=.12+y()*.46;const g=new ne;return g.setAttribute("position",new se(h,3)),g.setAttribute("aScale",new se(x,1)),g.setAttribute("aAlpha",new se(l,1)),g},[]),p=o.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]),d=o.useMemo(()=>({uSkyMap:{value:i},uHasSky:{value:0}}),[i]);return o.useEffect(()=>{d.uSkyMap.value=u??i,d.uHasSky.value=u?1:0,u&&s.initTexture(u)},[u,i,d,s]),o.useEffect(()=>()=>{m.dispose(),i.dispose()},[m,i]),z(({clock:c},h)=>{const x=n.current.scrollProgress,l=w.smoothstep(x,.1,.22)*(1-w.smoothstep(x,.34,.46));p.uVisibility.value=l,r.current&&(r.current.visible=l>.01),!t&&(p.uTime.value=c.getElapsedTime(),a.current&&(a.current.rotation.z+=h*.002))}),e.jsxs("group",{children:[e.jsxs("mesh",{position:[0,0,-35],children:[e.jsx("sphereGeometry",{args:[155,32,32]}),e.jsx("shaderMaterial",{uniforms:d,vertexShader:je,fragmentShader:Xt,side:Ee,depthWrite:!1})]}),e.jsx("points",{ref:a,geometry:m,children:e.jsx("shaderMaterial",{vertexShader:Yt,fragmentShader:$t,transparent:!0,depthWrite:!1,blending:ee})}),e.jsxs("mesh",{ref:r,position:[.4,.3,-20.5],rotation:[.14,.08,-.22],children:[e.jsx("planeGeometry",{args:[28,12]}),e.jsx("shaderMaterial",{uniforms:p,vertexShader:je,fragmentShader:qt,transparent:!0,depthWrite:!1,blending:ee,side:Se})]})]})}const Q=new A(3.05,.1,-33.2),le=1.38,Ie=2.48,Jt=`
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Qt=`
  uniform sampler2D uSaturnMap;
  uniform float uHasMap;
  uniform float uVisibility;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${G}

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
`,Zt=`
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,en=`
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
    float r = clamp((dist - ${le.toFixed(2)}) / (${Ie.toFixed(2)} - ${le.toFixed(2)}), 0.0, 1.0);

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
`;function tn({telemetryRef:n,reducedMotion:t}){const{gl:s}=U(),a=o.useRef(null),r=o.useRef(null),u=D("/textures/saturn.jpg",{srgb:!0}),i=D("/textures/saturn_ring.png",{srgb:!0,wrapClamp:!0}),m=o.useRef([null,null,null,null]),p=o.useMemo(()=>{const f=new te(new Uint8Array([255,255,255,255]),1,1);return f.needsUpdate=!0,f},[]),d=o.useMemo(()=>new A(-.76,.44,.48).normalize(),[]),c=o.useMemo(()=>({uSaturnMap:{value:p},uHasMap:{value:0},uVisibility:{value:0},uFogDensity:{value:.012},uSunDir:{value:d}}),[p,d]),h=o.useMemo(()=>({uRingMap:{value:p},uHasRing:{value:0},uVisibility:{value:0},uSunDir:{value:d},uPlanetCenter:{value:Q},uPlanetRadius:{value:.94}}),[p,d]);o.useEffect(()=>{c.uSaturnMap.value=u??p,c.uHasMap.value=u?1:0,u&&s.initTexture(u)},[u,p,c,s]),o.useEffect(()=>{h.uRingMap.value=i??p,h.uHasRing.value=i?1:0,i&&s.initTexture(i)},[i,p,h,s]);const x=o.useMemo(()=>{const f=[];for(let v=0;v<=96;v++){const b=v/96*Math.PI*2;f.push(new A(Math.cos(b)*2.74,0,Math.sin(b)*2.74))}const y=new ne().setFromPoints(f),g=new ce({color:"#94A3B8",transparent:!0,opacity:.16});return new ue(y,g)},[]);o.useEffect(()=>()=>{x.geometry.dispose(),x.material.dispose(),p.dispose()},[x,p]);const l=o.useMemo(()=>[.65,2.25,3.85,5.1],[]);return z(({clock:f},y)=>{const g=n.current.scrollProgress,v=w.smoothstep(g,.28,.4)*(1-w.smoothstep(g,.58,.7));if(c.uVisibility.value=v,c.uFogDensity.value=n.current.fogDensity,h.uVisibility.value=v,x.material.opacity=.16*v,a.current&&(a.current.visible=v>.01),v<=.01)return;r.current&&!t&&(r.current.rotation.y+=y*.032);const b=n.current.hoveredProjectIndex,M=t?0:f.getElapsedTime();m.current.forEach((S,N)=>{if(!S)return;const T=l[N]+M*.06;S.position.set(Math.cos(T)*2.74,.06*Math.sin(T*2),Math.sin(T)*2.74);const F=b===N,P=F?1.85:1,V=w.damp(S.scale.x,P,8,y);S.scale.setScalar(V);const E=S.material;E.opacity=w.damp(E.opacity,(F?.96:.48)*v,8,y)})}),e.jsxs("group",{ref:a,scale:.94,position:[Q.x,Q.y,Q.z],rotation:[w.degToRad(18),w.degToRad(-8),w.degToRad(26.7)],children:[e.jsxs("mesh",{ref:r,children:[e.jsx("sphereGeometry",{args:[1,64,64]}),e.jsx("shaderMaterial",{uniforms:c,vertexShader:Jt,fragmentShader:Qt,transparent:!0})]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],children:[e.jsx("ringGeometry",{args:[le,Ie,128]}),e.jsx("shaderMaterial",{uniforms:h,vertexShader:Zt,fragmentShader:en,transparent:!0,side:Se,depthWrite:!1})]}),e.jsx("primitive",{object:x}),[0,1,2,3].map(f=>e.jsxs("mesh",{ref:y=>{m.current[f]=y},position:[Math.cos(l[f])*2.74,0,Math.sin(l[f])*2.74],children:[e.jsx("octahedronGeometry",{args:[.045,0]}),e.jsx("meshBasicMaterial",{color:"#F8FAFC",transparent:!0,opacity:.48})]},f))]})}const nn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,sn=`
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${G}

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
`;function an({telemetryRef:n,reducedMotion:t}){const s=o.useRef(null),a=o.useRef(null),{camera:r}=U(),u=o.useMemo(()=>({uTime:{value:0},uVisibility:{value:0}}),[]);return z(({clock:i})=>{const m=n.current.scrollProgress,p=m>.84?w.smoothstep(m,.84,.94):0;u.uVisibility.value=p,s.current&&(s.current.visible=p>.01),!(p<=.01)&&(t||(u.uTime.value=i.getElapsedTime()),a.current&&a.current.quaternion.copy(r.quaternion))}),e.jsxs("group",{ref:s,position:[0,0,-76],children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[1.18,48,48]}),e.jsx("meshBasicMaterial",{color:"#050608"})]}),e.jsxs("mesh",{ref:a,children:[e.jsx("planeGeometry",{args:[11.5,11.5]}),e.jsx("shaderMaterial",{uniforms:u,vertexShader:nn,fragmentShader:sn,transparent:!0,blending:ee,depthWrite:!1})]})]})}class rn extends o.Component{constructor(){super(...arguments);pe(this,"state",{hasError:!1})}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?null:this.props.children}}function on(){if(typeof window>"u")return!1;try{const n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")))}catch{return!1}}function ln({active:n}){const{gl:t,scene:s,camera:a}=U();return o.useEffect(()=>{if(!n)return;let r=!1,u=null,i=null;const m=()=>{if(r)return;const d=[],c=[];s.traverse(l=>{l.visible||(d.push(l),l.visible=!0),l.frustumCulled&&(c.push(l),l.frustumCulled=!1)});const h=new et(1,1),x=t.getRenderTarget();try{t.compile(s,a),t.setRenderTarget(h),t.render(s,a)}finally{t.setRenderTarget(x),h.dispose();for(let l=0;l<d.length;l++)d[l].visible=!1;for(let l=0;l<c.length;l++)c[l].frustumCulled=!0}},p=window;return typeof p.requestIdleCallback=="function"?u=p.requestIdleCallback(m,{timeout:350}):i=window.setTimeout(m,100),()=>{r=!0,u!==null&&typeof p.cancelIdleCallback=="function"&&p.cancelIdleCallback(u),i!==null&&window.clearTimeout(i)}},[n,t,s,a]),null}const cn=o.memo(function({telemetryRef:t,reducedMotion:s,irisStarted:a,onCanvasReady:r,onWebGLStatus:u}){const[i,m]=o.useState(!0),[p,d]=o.useState(!1),[c,h]=o.useState(!0),[x,l]=o.useState(!1),[f,y]=o.useState(!1),g=o.useDeferredValue(f);return o.useEffect(()=>{const v=on();m(v),u(v),v||r(),h(window.innerWidth>=768);const b=()=>h(window.innerWidth>=768);return window.addEventListener("resize",b,{passive:!0}),()=>window.removeEventListener("resize",b)},[r,u]),o.useEffect(()=>{if(!x||!a)return;let v=!1,b=null,M=null;const S=()=>{v||o.startTransition(()=>{y(!0)})},N=window;return typeof N.requestIdleCallback=="function"?b=N.requestIdleCallback(S,{timeout:300}):M=window.setTimeout(S,150),()=>{v=!0,b!==null&&typeof N.cancelIdleCallback=="function"&&N.cancelIdleCallback(b),M!==null&&window.clearTimeout(M)}},[x,a]),!i||p?e.jsxs("div",{"aria-hidden":"true","data-space-fallback":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:[e.jsx("div",{className:"absolute inset-0 opacity-65",style:{background:"radial-gradient(60% 50% at 76% 56%, rgba(148, 163, 184, 0.14), rgba(5, 6, 8, 0) 68%), radial-gradient(36% 36% at 24% 28%, rgba(226, 232, 240, 0.06), transparent 72%)"}}),e.jsx("div",{className:"absolute inset-0 opacity-30",style:{backgroundImage:"radial-gradient(1px 1px at 14% 22%, #F8FAFC, transparent), radial-gradient(1px 1px at 38% 66%, #94A3B8, transparent), radial-gradient(1px 1px at 64% 18%, #F8FAFC, transparent), radial-gradient(1px 1px at 84% 48%, #E2E8F0, transparent), radial-gradient(1px 1px at 52% 84%, #94A3B8, transparent)",backgroundSize:"360px 360px"}})]}):e.jsx("div",{"aria-hidden":"true",className:"fixed inset-0 z-0 pointer-events-none bg-[#050608]",children:e.jsxs(Ke,{dpr:[1,1.5],gl:{antialias:!0,powerPreference:"high-performance"},camera:{fov:45,near:.1,far:250,position:[0,.25,s?6.2:3]},onCreated:({gl:v})=>{v.toneMapping=Ze,v.toneMappingExposure=1.05,v.domElement.addEventListener("webglcontextlost",b=>{b.preventDefault(),d(!0)}),l(!0),r()},children:[e.jsx("color",{attach:"background",args:["#050608"]}),e.jsx("fogExp2",{attach:"fog",args:["#050608",.012]}),e.jsx("ambientLight",{intensity:.22,color:"#CBD5E1"}),e.jsx("directionalLight",{position:[-8,4,6],intensity:1.1,color:"#E2E8F0"}),e.jsx(Dt,{telemetryRef:t,reducedMotion:s,irisStarted:a}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(Gt,{telemetryRef:t,reducedMotion:s})}),g&&e.jsxs(o.Suspense,{fallback:null,children:[e.jsx(Kt,{telemetryRef:t,reducedMotion:s}),e.jsx(tn,{telemetryRef:t,reducedMotion:s}),e.jsx(Ht,{telemetryRef:t,reducedMotion:s}),e.jsx(an,{telemetryRef:t,reducedMotion:s}),e.jsx(ln,{active:g})]}),c&&e.jsx(rn,{children:e.jsx(Je,{multisampling:0,children:e.jsx(Qe,{luminanceThreshold:.85,intensity:.32,mipmapBlur:!0})})})]})})}),un="/assets/interstellar.mp3",dn=.35,mn=1100;function pn(n){const t=o.useRef(null),s=o.useRef(0),a=o.useRef(!1),r=o.useRef(!1),[u,i]=o.useState(!1),[m,p]=o.useState(!1),d=o.useCallback(()=>{s.current&&(window.cancelAnimationFrame(s.current),s.current=0)},[]),c=o.useCallback((l,f,y,g)=>{d();const v=l.volume,b=performance.now(),M=S=>{const N=Math.min(1,(S-b)/Math.max(1,y)),T=1-Math.pow(1-N,3);l.volume=Math.max(0,Math.min(1,v+(f-v)*T)),N<1?s.current=window.requestAnimationFrame(M):(s.current=0,g==null||g())};s.current=window.requestAnimationFrame(M)},[d]),h=o.useCallback(()=>{const l=t.current;if(!l||a.current)return;if(!l.paused){r.current=!0,i(!0);return}l.volume=0;const f=l.play();f&&typeof f.then=="function"&&f.then(()=>{if(a.current){l.pause();return}r.current=!0,i(!0),c(l,dn,mn)}).catch(()=>{})},[c]);o.useEffect(()=>{const l=new Audio(un);l.loop=!0,l.volume=0,l.preload="auto",t.current=l;const f=()=>{l.paused&&i(!1)},y=()=>{i(!0)};l.addEventListener("play",y),l.addEventListener("pause",f);const g=()=>{r.current||a.current||h()};return window.addEventListener("pointerdown",g,{passive:!0}),window.addEventListener("click",g,{passive:!0}),window.addEventListener("keydown",g,{passive:!0}),window.addEventListener("touchstart",g,{passive:!0}),window.addEventListener("scroll",g,{passive:!0}),h(),()=>{d(),window.removeEventListener("pointerdown",g),window.removeEventListener("click",g),window.removeEventListener("keydown",g),window.removeEventListener("touchstart",g),window.removeEventListener("scroll",g),l.removeEventListener("play",y),l.removeEventListener("pause",f),l.pause(),l.currentTime=0,l.src="",t.current=null}},[h,d]),o.useEffect(()=>{n&&!a.current&&!r.current&&h()},[n,h]);const x=o.useCallback(()=>{const l=t.current;l&&(!l.paused&&!a.current?(a.current=!0,p(!0),c(l,0,280,()=>{l.pause(),i(!1)})):(a.current=!1,p(!1),h()))},[h,c]);return{isPlaying:u,isMuted:m,toggleAudio:x,unlockAudio:h}}function hn({visual:n}){return n==="waveform"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("path",{d:"M 8 34 Q 20 14, 32 34 T 56 30 T 80 36 T 104 26",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.82",strokeWidth:"1.2"}),e.jsx("path",{d:"M 8 38 Q 22 22, 36 38 T 64 26 T 90 40 L 104 34",fill:"none",stroke:"#94A3B8",strokeOpacity:"0.45",strokeWidth:"1"}),e.jsx("line",{x1:"8",y1:"47",x2:"104",y2:"47",stroke:"rgba(255,255,255,0.12)",strokeWidth:"0.75"})]}):n==="route"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("path",{d:"M 14 44 L 36 30 L 62 34 L 96 16",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.75",strokeWidth:"1.15"}),e.jsx("path",{d:"M 22 18 L 62 34 L 84 46",fill:"none",stroke:"#94A3B8",strokeOpacity:"0.45",strokeWidth:"0.9",strokeDasharray:"2 2"}),e.jsx("circle",{cx:"36",cy:"30",r:"2.2",fill:"#F8FAFC"}),e.jsx("circle",{cx:"62",cy:"34",r:"2.2",fill:"#F8FAFC"}),e.jsx("circle",{cx:"96",cy:"16",r:"2.2",fill:"#94A3B8"})]}):n==="sphere"?e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("circle",{cx:"56",cy:"30",r:"22",fill:"none",stroke:"rgba(248,250,252,0.45)",strokeWidth:"1"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"22",ry:"9",fill:"none",stroke:"rgba(148,163,184,0.4)",strokeWidth:"0.8"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"9",ry:"22",fill:"none",stroke:"rgba(148,163,184,0.4)",strokeWidth:"0.8"}),e.jsx("ellipse",{cx:"56",cy:"30",rx:"22",ry:"15",transform:"rotate(-24 56 30)",fill:"none",stroke:"rgba(248,250,252,0.22)",strokeWidth:"0.8"})]}):e.jsxs("svg",{viewBox:"0 0 112 60",className:"w-28 h-14 shrink-0 text-[#94A3B8]","aria-hidden":"true",children:[e.jsx("rect",{x:"0.5",y:"0.5",width:"111",height:"59",rx:"3",fill:"none",stroke:"rgba(255,255,255,0.08)"}),e.jsx("text",{x:"102",y:"14",textAnchor:"end",fill:"#F8FAFC",fontSize:"8",fontFamily:"JetBrains Mono, monospace",children:"+70%"}),e.jsx("path",{d:"M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18 L 102 52 L 10 52 Z",fill:"rgba(248,250,252,0.09)"}),e.jsx("path",{d:"M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18",fill:"none",stroke:"#F8FAFC",strokeOpacity:"0.82",strokeWidth:"1.2"})]})}function fn({telemetryRef:n,reducedMotion:t}){function s(r){r.currentTarget.querySelectorAll(".spotlight-card").forEach(i=>{const m=i.getBoundingClientRect();i.style.setProperty("--mouse-x",`${r.clientX-m.left}px`),i.style.setProperty("--mouse-y",`${r.clientY-m.top}px`)})}const a=r=>t?{}:{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.65,delay:r*.06,ease:[.16,1,.3,1]}};return e.jsx("section",{id:"saturn","data-sector-index":"2",className:"relative min-h-[115vh] flex items-center pt-28 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16",children:e.jsx("div",{className:"max-w-6xl mx-auto w-full",children:e.jsxs("div",{className:"lg:w-[68%] xl:w-[66%]",children:[e.jsxs(Re,{reducedMotion:t,className:"mb-5",children:[e.jsx("div",{className:"inline-block border border-white/15 rounded-sm px-2.5 py-0.5 tabular-mono text-xs text-[#94A3B8] mb-2",children:"SELECTED WORK (4)"}),e.jsx("h2",{className:"display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC] tracking-tight",children:"PROJECTS"})]}),e.jsx("div",{onMouseMove:s,className:"grid grid-cols-1 md:grid-cols-2 gap-3.5",children:Nt.map((r,u)=>e.jsxs(j.article,{...a(u),onMouseEnter:()=>{n.current.hoveredProjectIndex=u},onMouseLeave:()=>{n.current.hoveredProjectIndex=null},onFocus:()=>{n.current.hoveredProjectIndex=u},onBlur:()=>{n.current.hoveredProjectIndex=null},className:"spotlight-card rounded-md p-4 sm:p-5 flex flex-col justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("h3",{className:"font-display font-medium text-lg sm:text-xl text-[#F8FAFC]",children:r.name}),e.jsx("span",{className:"tabular-mono text-[11px] text-[#94A3B8] text-right",children:r.tagline})]}),e.jsxs("div",{className:"mt-3 flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1 min-w-0",children:[e.jsx("div",{className:"tabular-mono text-[11px] text-[#8595AA]",children:"PROBLEM / SOLUTION / IMPACT"}),e.jsxs("p",{className:"text-[13px] leading-[1.45] text-[#94A3B8]",children:[r.solution," ",e.jsx("span",{className:"text-[#F8FAFC]",children:r.impact})]})]}),e.jsx(hn,{visual:r.visual})]})]}),e.jsxs("div",{className:"pt-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2",children:[e.jsx("div",{className:"flex flex-wrap gap-x-2 gap-y-1",children:r.tags.slice(0,3).map(i=>e.jsxs("span",{className:"tabular-mono text-[11px] text-[#94A3B8]",children:["[ ",i," ]"]},i))}),r.githubUrl?e.jsxs("a",{href:r.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 tabular-mono text-xs text-[#F8FAFC] hover:underline underline-offset-4",children:[e.jsx("span",{children:"REPO"}),e.jsx(Me,{className:"w-3.5 h-3.5","aria-hidden":"true"})]}):e.jsx("span",{className:"tabular-mono text-xs text-[#8595AA]",children:r.status})]})]},r.id))})]})})})}const vn=o.lazy(()=>de(()=>import("./FlightLog-D-Kd4OH1.js"),__vite__mapDeps([0,1,2,3])).then(n=>({default:n.FlightLog}))),xn=o.lazy(()=>de(()=>import("./CommsConsole-CsEPsWW1.js"),__vite__mapDeps([4,1,2,5,3])).then(n=>({default:n.CommsConsole}))),gn=o.lazy(()=>de(()=>import("./CommandPalette-D8iGNiwq.js"),__vite__mapDeps([6,1,2,5,3])).then(n=>({default:n.CommandPalette})));function yn(){const n=o.useRef({scrollProgress:0,pointerX:0,pointerY:0,hoveredProjectIndex:null,fogDensity:.012}),t=o.useRef(null),[s,a]=o.useState(()=>typeof window<"u"?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1),[r,u]=o.useState(!1),[i,m]=o.useState(!0),[p,d]=o.useState(s),[c,h]=o.useState(s),[x,l]=o.useState(!1),[f,y]=o.useState(0);o.useEffect(()=>{const E=window.matchMedia("(prefers-reduced-motion: reduce)"),C=()=>{a(E.matches),E.matches&&(d(!0),h(!0))};return C(),E.addEventListener("change",C),()=>E.removeEventListener("change",C)},[]),o.useEffect(()=>{let E=-1;const C=W=>{const Oe=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),De=Math.min(1,Math.max(0,W/Oe));n.current.scrollProgress=De;let X=0;const Be=window.innerHeight*.45;for(let K=0;K<I.length;K++){const me=document.getElementById(I[K].anchorId);if(!me)continue;me.getBoundingClientRect().top<=Be&&(X=K)}X!==E&&(E=X,y(X))},L=()=>C(window.scrollY);window.addEventListener("scroll",L,{passive:!0}),L();const B=new ResizeObserver(()=>{C(window.scrollY)});if(B.observe(document.documentElement),s)return t.current=null,()=>{B.disconnect(),window.removeEventListener("scroll",L)};const k=new We({lerp:.052,smoothWheel:!0,wheelMultiplier:1,touchMultiplier:1.35});t.current=k,k.on("scroll",({scroll:W})=>{C(W)});let R=0;const q=W=>{k.raf(W),R=window.requestAnimationFrame(q)};return R=window.requestAnimationFrame(q),()=>{B.disconnect(),window.cancelAnimationFrame(R),k.destroy(),t.current=null,window.removeEventListener("scroll",L)}},[s]),o.useEffect(()=>{const E=C=>{n.current.pointerX=C.clientX/window.innerWidth*2-1,n.current.pointerY=-(C.clientY/window.innerHeight*2-1)};return window.addEventListener("pointermove",E,{passive:!0}),()=>window.removeEventListener("pointermove",E)},[]),o.useEffect(()=>{const E=C=>{(C.metaKey||C.ctrlKey)&&C.key.toLowerCase()==="k"&&(C.preventDefault(),l(L=>!L))};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[]);const g=o.useCallback(E=>{const C=R=>{t.current&&!s?t.current.scrollTo(R,{duration:1.6,easing:q=>1-Math.pow(1-q,4)}):R.scrollIntoView({behavior:s?"auto":"smooth"})},L=document.getElementById(E);if(L){C(L);return}let B=0;const k=()=>{const R=document.getElementById(E);if(R){C(R);return}B+=1,B<120&&window.requestAnimationFrame(k)};window.requestAnimationFrame(k)},[s]),v=o.useCallback(()=>l(!0),[]),b=o.useCallback(()=>l(!1),[]),M=o.useCallback(()=>u(!0),[]),S=o.useCallback(()=>d(!0),[]),N=o.useCallback(()=>h(!0),[]),{isPlaying:T,isMuted:F,toggleAudio:P,unlockAudio:V}=pn(p);return e.jsxs("div",{className:"relative min-h-screen bg-[#050608] text-[#F8FAFC]",children:[!c&&e.jsx(ut,{reducedMotion:s,canvasReady:r,webglSupported:i,irisStarted:p,onIrisStart:S,onComplete:N,onUnlockAudio:V}),e.jsxs(j.div,{initial:s?!1:{clipPath:"inset(50% 0% 50% 0%)"},animate:c?{clipPath:"none"}:p?{clipPath:"inset(0% 0% 0% 0%)"}:{clipPath:"inset(50% 0% 50% 0%)"},transition:{duration:s||c?0:1.15,ease:[.77,0,.175,1]},className:"relative z-20 min-h-screen",children:[e.jsx(cn,{telemetryRef:n,reducedMotion:s,irisStarted:p,onCanvasReady:M,onWebGLStatus:m}),e.jsx(It,{activeSector:f,irisStarted:p,reducedMotion:s,audioPlaying:T,audioMuted:F,onToggleAudio:P,onJumpSector:g,onOpenPalette:v}),e.jsx(Rt,{activeSector:f,telemetryRef:n,irisStarted:p,reducedMotion:s,onJumpSector:g}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(gn,{open:x,reducedMotion:s,onClose:b,onJumpSector:g})}),e.jsxs("main",{className:"relative z-10",children:[e.jsx(Mt,{irisStarted:p,reducedMotion:s,onJumpSector:g}),e.jsx(Ft,{reducedMotion:s}),e.jsx(fn,{telemetryRef:n,reducedMotion:s}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(vn,{reducedMotion:s})}),e.jsx(o.Suspense,{fallback:null,children:e.jsx(xn,{reducedMotion:s})})]})]})]})}const ke=document.getElementById("root");if(!ke)throw new Error("Root element not found.");ze.createRoot(ke).render(e.jsx(Z.StrictMode,{children:e.jsx(yn,{})}));export{Me as A,Sn as F,Re as M,O as P,Cn as S,I as a,$ as c};
