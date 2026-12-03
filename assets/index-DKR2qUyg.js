import{r as c,j as e,R as Da,a as Ba}from"./vendor-react-CfDz6BDZ.js";import{C as re,G as Ge,B as We,a as xe,S as ue,A as we,V as qe,P as bt,b as me,F as Fe,L as Ot,W as Va,c as Ga,d as Wa,e as _a,f as Dt,g as wt,h as Bt,M as be,i as St,j as $a,T as Ha,k as Vt,D as Ya,l as Ua,m as qa,n as K}from"./vendor-three-CLmQuzKz.js";import{g as O,S as Ze,L as Xa}from"./vendor-scroll-Dp4JHQOl.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const m of i)if(m.type==="childList")for(const b of m.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&o(b)}).observe(document,{childList:!0,subtree:!0});function n(i){const m={};return i.integrity&&(m.integrity=i.integrity),i.referrerPolicy&&(m.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?m.credentials="include":i.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function o(i){if(i.ep)return;i.ep=!0;const m=n(i);fetch(i.href,m)}})();const Za=65,Yt=64,pe=[{stageIndex:0,index:"01",id:"intro",hudLabel:"Origin",navLabel:"Hero",eyebrow:"Stage 01 · AI / ML Engineer & Systems Builder",showInNav:!1},{stageIndex:1,index:"02",id:"about",hudLabel:"Thesis",navLabel:"About",eyebrow:"Stage 02 · Thesis & Focus",showInNav:!0},{stageIndex:2,index:"03",id:"projects",hudLabel:"Archive",navLabel:"Work",eyebrow:"Stage 03 · Orbital Project Archive",showInNav:!0},{stageIndex:3,index:"04",id:"experience",hudLabel:"Trajectory",navLabel:"Experience",eyebrow:"Stage 04 · Engineering Trajectory",showInNav:!0},{stageIndex:4,index:"05",id:"skills",hudLabel:"Systems",navLabel:"Stack",eyebrow:"Stage 05 · Capabilities & Stack",showInNav:!0},{stageIndex:5,index:"06",id:"recognition",hudLabel:"Recognition",navLabel:"Recognition",eyebrow:"Stage 06 · Recognition & Credentials",showInNav:!0},{stageIndex:6,index:"07",id:"contact",hudLabel:"Horizon",navLabel:"Contact",eyebrow:"Stage 07 · Horizon Finale",showInNav:!0}],Qa=pe.reduce((a,t)=>(a[t.id]=t,a),{}),Ut=pe.filter(a=>a.showInNav),qt=c.createContext(null);function Ja({children:a}){const t=c.useRef(null),n=c.useRef(0),o=c.useRef(0),i=c.useRef(0),m=c.useRef(0),b=c.useRef({nx:0,ny:0,active:0,clientX:0,clientY:0}),T=c.useRef(null),w=c.useRef(new Set),[h,p]=c.useState(0),[v,k]=c.useState(!1),[l,d]=c.useState(!1),[s,u]=c.useState("aura"),[f,S]=c.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[D,$]=c.useState("system"),j=D==="system"?f:D==="reduced",x=c.useCallback(()=>{$(y=>(y==="system"?f:y==="reduced")?"active":"reduced")},[f]);c.useEffect(()=>{typeof document<"u"&&(document.documentElement.dataset.motion=j?"reduce":"full")},[j]),c.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const y=window.matchMedia("(prefers-reduced-motion: reduce)"),B=()=>S(y.matches);return y.addEventListener("change",B),()=>y.removeEventListener("change",B)},[]);const V=c.useCallback(y=>(w.current.add(y),()=>{w.current.delete(y)}),[]),z=c.useCallback((y,B)=>{w.current.forEach(_=>_(y,B))},[]),P=c.useCallback(()=>{w.current.forEach(y=>y(0,0))},[]);c.useEffect(()=>{var _,Z;if(typeof document>"u")return;const y=document.documentElement,B=document.body;return l?((_=t.current)==null||_.stop(),y.style.overflow="hidden",B.style.overflow="hidden"):(y.style.overflow="",B.style.overflow="",(Z=t.current)==null||Z.start()),()=>{var q;y.style.overflow="",B.style.overflow="",(q=t.current)==null||q.start()}},[l]);const he=c.useCallback(y=>{var Z;const B=document.getElementById(y);if(!B)return;document.documentElement.style.overflow="",document.body.style.overflow="",(Z=t.current)==null||Z.start();const _=y==="intro"?0:-Yt;if(!j&&t.current)t.current.scrollTo(B,{offset:_,duration:1.05,easing:q=>1-Math.pow(1-q,3)});else{const q=y==="intro"?0:B.getBoundingClientRect().top+window.scrollY+_;window.scrollTo({top:Math.max(0,q),behavior:"auto"})}},[j]),ae=c.useCallback(()=>{!j&&t.current?t.current.scrollTo(0,{duration:1.1,easing:y=>1-Math.pow(1-y,3)}):window.scrollTo({top:0,behavior:"auto"})},[j]),ce=pe[h]??pe[0],W=c.useMemo(()=>({stages:pe,activeStage:h,activeStageMeta:ce,scrolled:v,reducedMotion:j,toggleReducedMotion:x,menuOpen:l,setMenuOpen:d,activeProjectId:s,setActiveProjectId:u,lenisRef:t,cameraProgressRef:n,scrollProgressRef:o,scrollVelocityRef:i,scrollTravelRef:m,pointerRef:b,progressBarRef:T,registerFrameTick:V,emitFrameTick:z,requestDemandRender:P,setActiveStageFromController:p,setScrolledFromController:k,navigateTo:he,returnToTop:ae}),[h,ce,v,j,x,l,s,V,z,P,he,ae]);return e.jsx(qt.Provider,{value:W,children:a})}function ye(){const a=c.useContext(qt);if(!a)throw new Error("useOrbitalStage must be used within OrbitalStageProvider");return a}const lt=new re(13358559),ct=new re(9558258),Ka=new re(8167096),er=new re(13019003);function tr(a){let t=a>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Qe=`
  // Smooth C1-continuous bell weight centered on stage idx (0..6)
  float stageWeight(float stageVal, float center, float radius) {
    float d = clamp(abs(stageVal - center) / radius, 0.0, 1.0);
    float t = 1.0 - d;
    return t * t * (3.0 - 2.0 * t);
  }

  // Subtle screen-space pointer proximity illumination without harsh halos
  float pointerProximity(vec4 clipPos, vec4 pointerData) {
    if (pointerData.z <= 0.001 || clipPos.w <= 0.01) return 0.0;
    vec2 ndc = clipPos.xy / clipPos.w;
    vec2 diff = ndc - pointerData.xy;
    diff.x *= pointerData.w;
    float d2 = dot(diff, diff);
    return exp(-d2 / 0.09) * pointerData.z;
  }
`,ar=`
  attribute vec4 aSeed;   // x: phase, y: size, z: twinkleSpeed, w: luminance
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollVelocity;
  uniform float uStage;
  uniform float uPixelRatio;
  uniform vec4 uPointer;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  ${Qe}

  void main() {
    float wSkills = stageWeight(uStage, 4.0, 1.25);
    float wRecog = stageWeight(uStage, 5.0, 1.15);
    float wContact = stageWeight(uStage, 6.0, 1.1);

    // Gentle expansion during Stage 05 Skills
    float spread = 1.0 + wSkills * 0.24;
    vec3 pos = position * vec3(spread, spread, 1.0 + wSkills * 0.14);

    // Subtle spatial parallax with scroll & pointer + gentle continuous ambient stream
    float flowAngle = uScrollProgress * 0.72 + uTime * 0.024 * mix(1.0, 0.55, wRecog);
    float c = cos(flowAngle);
    float s = sin(flowAngle);
    pos.xz = mat2(c, -s, s, c) * pos.xz;
    pos.y += (uScrollProgress - 0.5) * -4.2 - wContact * 0.85 + sin(uTime * 0.22 + aSeed.x * 6.2831) * 0.18;
    pos.xy += uPointer.xy * uPointer.z * vec2(-0.42, -0.28);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    float depthScale = 24.0 / max(4.0, -mvPos.z);
    gl_PointSize = clamp(aSeed.y * uPixelRatio * depthScale, 1.35, 4.4);

    float slowTwinkle = 0.70 + 0.30 * sin(uTime * (0.65 + aSeed.z * 0.85) + aSeed.x * 6.2831);
    float calmDim = mix(1.0, 0.88, wRecog);
    float velLift = 1.0 + min(abs(uScrollVelocity), 1.0) * 0.24;

    vPointerGlow = pointerProximity(clipPos, uPointer);
    vColor = aColor;
    vAlpha = aSeed.w * slowTwinkle * calmDim * velLift;

    gl_Position = clipPos;
  }
`,rr=`
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Under THREE.AdditiveBlending, RGB is multiplied by alpha once by hardware (do NOT premultiply RGB by alpha)
    float core = exp(-d * d * 16.0) * smoothstep(0.5, 0.08, d);
    vec3 col = mix(vColor, vec3(0.5686, 0.8471, 0.9490), vPointerGlow * 0.42);
    float alpha = clamp(core * vAlpha * (1.0 + vPointerGlow * 0.45) * uOpacity, 0.0, 0.85);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col, alpha);
  }
`,nr=`
  attribute vec4 aOrbit;   // x: baseAngle, y: radialBand, z: verticalBand, w: speedFactor
  attribute vec4 aSeed;    // x: phase, y: size, z: streamGroup, w: baseOpacity
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollVelocity;
  uniform float uScrollTravel;
  uniform float uStage;
  uniform float uPixelRatio;
  uniform vec4 uPointer;
  uniform vec3 uProjectFocus;   // x: biasX, y: biasY, z: focusStrength
  uniform vec3 uProjectAccent;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;
  varying float vStreak;
  varying vec2 vDir;

  ${Qe}

  void main() {
    float wOrigin   = stageWeight(uStage, 0.0, 1.0);
    float wThesis   = stageWeight(uStage, 1.0, 1.05);
    float wArchive  = stageWeight(uStage, 2.0, 1.1);
    float wGravity  = stageWeight(uStage, 3.0, 1.05);
    float wSkills   = stageWeight(uStage, 4.0, 1.1);
    float wRecog    = stageWeight(uStage, 5.0, 1.05);
    float wHorizon  = stageWeight(uStage, 6.0, 1.0);

    float phase = aSeed.x * 6.2831853;
    float spd = aOrbit.w;
    float timeScale = mix(1.0, 0.58, wRecog);
    float t = uTime * timeScale;

    // Continuous bidirectional Z corridor travel + gentle constant spaceflight drift
    float zSpan = 22.0;
    float zMin = -17.5;
    float rawZ = position.z + uScrollTravel * (2.6 + spd * 0.85) + t * (0.28 + spd * 0.16);
    float wrappedZ = mod(rawZ - zMin, zSpan) + zMin;
    float corridorFade = smoothstep(zMin, zMin + 3.2, wrappedZ) * (1.0 - smoothstep(zMin + zSpan - 3.0, zMin + zSpan, wrappedZ));

    // Perceptible fluid ambient orbital wave even while visitor is stationary
    vec3 basePos = vec3(
      position.x + sin(t * 0.42 + phase + position.y * 0.28) * 0.82,
      position.y + cos(t * 0.34 + phase * 1.17 + position.x * 0.24) * 0.68,
      wrappedZ
    );

    // Chapter 01 — Origin / Orbital Portal Ring around right-hand crescent sphere
    vec3 heroCenter = vec3(5.0, -0.35, -6.2);
    float heroAngle = aOrbit.x + t * 0.22 * spd;
    float heroRad = 3.6 + aOrbit.y * 3.4;
    vec3 heroHaloPos = heroCenter + vec3(
      cos(heroAngle) * heroRad,
      sin(heroAngle) * heroRad * 0.58 + aOrbit.z * 0.55,
      sin(heroAngle + 0.65) * heroRad * 0.48
    );
    float heroMask = smoothstep(0.28, 0.78, aSeed.z);
    vec3 p0 = mix(basePos, heroHaloPos, wOrigin * heroMask * 0.84);

    // Chapter 02 — About / Thesis: structured diagonal Neural Helix formation
    float helixSpan = (aOrbit.y - 0.5) * 14.0;
    float strandSign = aSeed.z >= 0.5 ? 1.0 : -1.0;
    float helixAngle = helixSpan * 0.95 + t * 0.48 + uScrollTravel * 0.55;
    float helixRad = 1.65 + (aOrbit.z + 1.0) * 0.45;
    vec3 helixPos = vec3(
      1.8 + helixSpan * 0.52 + cos(helixAngle) * helixRad * strandSign,
      0.85 + helixSpan * 0.34 + sin(helixAngle) * helixRad * strandSign * 0.68,
      -5.4 + sin(helixAngle * 0.7) * helixRad * 0.85
    );
    vec3 pos = mix(p0, helixPos, wThesis * smoothstep(0.22, 0.75, aOrbit.w) * 0.74);

    // Chapter 03 — Projects / Orbital Wave Ribbon + active project emphasis
    float arcAngle = aOrbit.x + uScrollTravel * 0.72 + t * 0.24 * spd;
    float arcRadius = 3.8 + aOrbit.y * 4.8;
    vec3 archiveTarget = vec3(
      1.4 + cos(arcAngle) * arcRadius,
      0.2 + sin(arcAngle * 1.45 + phase * 0.3) * 1.9 + aOrbit.z * 0.9,
      -4.2 + sin(arcAngle) * arcRadius * 0.68
    );
    vec3 focalPoint = vec3(2.1 + uProjectFocus.x * 2.4, 0.25 + uProjectFocus.y * 1.6, -3.2);
    vec3 toFocal = focalPoint - archiveTarget;
    float focalDist = length(toFocal);
    float focalInfluence = exp(-(focalDist * focalDist) / 14.0) * uProjectFocus.z;
    archiveTarget += toFocal * (focalInfluence * 0.36);
    pos = mix(pos, archiveTarget, wArchive * 0.78);

    // Chapter 04 — Experience / Gravitational Vortex spiral around right singularity
    vec3 bhCenter = vec3(6.6, 0.35, -8.0);
    float bhRad = 2.2 + aOrbit.y * 5.2;
    float keplerSpin = aOrbit.x + (2.1 / max(bhRad, 1.4)) * (t * 0.92 + uScrollTravel * 0.58);
    vec3 bhPos = bhCenter + vec3(
      cos(keplerSpin) * bhRad,
      aOrbit.z * 0.44 + sin(keplerSpin) * bhRad * 0.26,
      sin(keplerSpin) * bhRad * 0.75
    );
    float bhGroup = smoothstep(0.14, 0.72, aSeed.z);
    pos = mix(pos, bhPos, wGravity * bhGroup * 0.86);

    // Chapter 05 — Skills / Constellation: field expands & depth opens smoothly
    vec3 skillPos = pos * vec3(1.0 + wSkills * 0.44, 1.0 + wSkills * 0.34, 1.0);
    skillPos.z -= wSkills * 2.5;
    pos = mix(pos, skillPos, wSkills);

    // Chapter 06 — Recognition / Zenith radiant calm: gentle upward crystalline suspension
    vec2 recogDir = length(pos.xy) > 0.001 ? normalize(pos.xy) : vec2(0.0, 1.0);
    pos.xy += recogDir * (wRecog * 0.65);
    pos.y += sin(t * 0.28 + phase) * wRecog * 0.32 + wRecog * 0.38;

    // Chapter 07 — Contact / Wave Horizon along lower planetary dawn arc
    float hx = position.x * 1.22;
    vec3 horizonPos = vec3(
      hx,
      -4.6 + 0.022 * hx * hx + sin(hx * 0.35 + t * 0.42 + phase * 0.5) * 0.22 + aOrbit.z * 0.42,
      -4.8 + aOrbit.y * 1.35
    );
    pos = mix(pos, horizonPos, wHorizon * 0.88);

    // Responsive organic pointer attraction/sway in world space
    vec4 mvPre = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPre = projectionMatrix * mvPre;
    float ptrProx = pointerProximity(clipPre, uPointer);
    if (ptrProx > 0.002 && clipPre.w > 0.1) {
      vec2 ndc = clipPre.xy / clipPre.w;
      vec2 toPtr = uPointer.xy - ndc;
      pos.xy += toPtr * ptrProx * 0.65;
      pos.z += ptrProx * 0.35;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    // Velocity-driven micro elongation along flow vector
    float velMag = min(abs(uScrollVelocity), 1.0);
    vStreak = velMag * (0.65 + 0.75 * spd) * (1.0 - wRecog * 0.35);
    vec2 travelVec = vec2(
      0.28 * cos(arcAngle) * wArchive + 0.22 * wThesis,
      uScrollVelocity >= 0.0 ? -1.0 : 1.0
    );
    vDir = length(travelVec) > 0.001 ? normalize(travelVec) : vec2(0.0, 1.0);

    float depthScale = 22.0 / max(1.8, -mvPos.z);
    float focalSizeBoost = 1.0 + focalInfluence * wArchive * 0.35;
    float stretchSize = 1.0 + vStreak * 0.65;
    gl_PointSize = clamp(aSeed.y * uPixelRatio * depthScale * focalSizeBoost * stretchSize, 2.3, 10.5);

    // Screen-space readability protection so dust cradles editorial typography smoothly
    float leftQuiet = 1.0;
    if (clipPos.w > 0.1) {
      float ndcX = clipPos.x / clipPos.w;
      float ndcY = clipPos.y / clipPos.w;
      float heroLeftMask = smoothstep(-0.95, 0.30, ndcX);
      float expLeftMask = smoothstep(-0.95, 0.20, ndcX);
      float horizonLowerMask = smoothstep(0.18, -0.45, ndcY);
      leftQuiet = mix(1.0, 0.60 + 0.40 * heroLeftMask, wOrigin * 0.72);
      leftQuiet = mix(leftQuiet, 0.56 + 0.44 * expLeftMask, wGravity * 0.72);
      leftQuiet = mix(leftQuiet, 0.34 + 0.66 * horizonLowerMask, wHorizon * 0.82);
    }

    float calmAlpha = mix(1.0, 0.92, wRecog) * (1.0 + velMag * 0.28);
    vPointerGlow = ptrProx;
    vColor = mix(aColor, uProjectAccent, wArchive * focalInfluence * 0.56);
    vAlpha = aSeed.w * corridorFade * leftQuiet * calmAlpha;

    gl_Position = clipPos;
  }
`,ir=`
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;
  varying float vStreak;
  varying vec2 vDir;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);

    // Subtle velocity stretch along flow direction when scrolling fast
    vec2 perp = vec2(-vDir.y, vDir.x);
    vec2 local = vec2(dot(uv, vDir), dot(uv, perp));
    local.x /= (1.0 + vStreak * 1.15);

    float d = length(local);
    if (d > 0.5) discard;

    float softDisk = 1.0 - smoothstep(0.06, 0.50, d);
    float core = exp(-d * d * 9.5) * 0.65 + softDisk * 0.35;

    vec3 col = mix(vColor, vec3(0.5686, 0.8471, 0.9490), vPointerGlow * 0.45);
    float alpha = clamp(core * vAlpha * (1.0 + vPointerGlow * 0.42) * uOpacity, 0.0, 0.76);
    if (alpha < 0.003) discard;

    gl_FragColor = vec4(col, alpha);
  }
`,or=`
  attribute vec4 aSeed;   // x: phase, y: size, z: speed, w: baseAlpha
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollTravel;
  uniform float uScrollVelocity;
  uniform float uStage;
  uniform float uPixelRatio;
  uniform vec4 uPointer;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  ${Qe}

  void main() {
    float phase = aSeed.x * 6.2831853;
    float wContact = smoothstep(4.85, 5.85, uStage);
    float wRecog = stageWeight(uStage, 5.0, 1.1);

    // Strongest depth parallax along corridor without obscuring text center
    float zSpan = 15.0;
    float zMin = -7.5;
    float rawZ = position.z + uScrollTravel * (4.1 + aSeed.z * 1.15) + uTime * (0.28 + aSeed.z * 0.16);
    float wrappedZ = mod(rawZ - zMin, zSpan) + zMin;
    float edgeFade = smoothstep(zMin, zMin + 3.0, wrappedZ) * (1.0 - smoothstep(zMin + zSpan - 3.0, zMin + zSpan, wrappedZ));

    vec3 pos = vec3(
      position.x + sin(uTime * 0.32 + phase) * 0.95 - uPointer.x * uPointer.z * 0.85,
      position.y + cos(uTime * 0.26 + phase * 1.3) * 0.72 - uPointer.y * uPointer.z * 0.62,
      wrappedZ
    );

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    float centerGuard = 1.0;
    if (clipPos.w > 0.1) {
      vec2 ndc = clipPos.xy / clipPos.w;
      centerGuard = smoothstep(0.18, 0.72, length(ndc * vec2(1.0, 1.15)));
    }

    float depthScale = 24.0 / max(2.0, -mvPos.z);
    gl_PointSize = clamp(aSeed.y * uPixelRatio * depthScale, 10.0, 30.0);

    vPointerGlow = pointerProximity(clipPos, uPointer);
    vColor = aColor;
    vAlpha = aSeed.w * edgeFade * (0.34 + 0.66 * centerGuard) * (1.0 - wContact) * mix(1.0, 0.78, wRecog) * (1.0 + min(abs(uScrollVelocity), 1.0) * 0.22);

    gl_Position = clipPos;
  }
`,sr=`
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft defocused bokeh glow (smooth atmospheric halo, no harsh rim)
    float falloff = pow(1.0 - smoothstep(0.0, 0.5, d), 1.85);
    vec3 col = mix(vColor, vec3(0.5686, 0.8471, 0.9490), vPointerGlow * 0.42);
    float alpha = clamp(falloff * vAlpha * (1.0 + vPointerGlow * 0.4) * uOpacity, 0.0, 0.26);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col, alpha);
  }
`,lr=`
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uStage;
  uniform float uScrollProgress;
  uniform vec4 uPointer;

  varying vec3 vColor;
  varying float vAlpha;

  ${Qe}

  void main() {
    float wArchive = stageWeight(uStage, 2.0, 0.95);
    float wSkills  = stageWeight(uStage, 4.0, 1.05);

    float spread = 1.0 + wSkills * 0.28;
    vec3 pos = position * vec3(spread, spread, 1.0 + wSkills * 0.14);

    float flowAngle = uScrollProgress * 0.55 + uTime * 0.022;
    float c = cos(flowAngle);
    float s = sin(flowAngle);
    pos.xz = mat2(c, -s, s, c) * pos.xz;
    pos.y += (uScrollProgress - 0.5) * -3.4 + sin(uTime * 0.24 + aPhase * 6.2831) * 0.22;
    pos.xy += uPointer.xy * uPointer.z * vec2(-0.36, -0.24);

    vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    float ptrLift = pointerProximity(clipPos, uPointer);
    float breathe = 0.68 + 0.32 * sin(uTime * 0.8 + aPhase * 6.2831);

    vColor = aColor;
    vAlpha = (wSkills * 0.25 + wArchive * 0.06) * breathe * (1.0 + ptrLift * 0.65);

    gl_Position = clipPos;
  }
`,Gt=`
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float alpha = clamp(vAlpha * uOpacity, 0.0, 0.32);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`,cr=`
  attribute float aAlong;   // 0..1 along ribbon
  attribute float aThread;  // 0..1 thread index
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollTravel;
  uniform float uScrollVelocity;
  uniform float uStage;
  uniform vec4 uPointer;
  uniform vec3 uProjectAccent;

  varying vec3 vColor;
  varying float vAlpha;

  ${Qe}

  void main() {
    float wThesis  = stageWeight(uStage, 1.0, 1.05);
    float wArchive = stageWeight(uStage, 2.0, 1.10);
    float wGravity = stageWeight(uStage, 3.0, 0.95);
    float wHorizon = stageWeight(uStage, 6.0, 0.95);

    float phase = aThread * 6.2831853 + uScrollTravel * 0.68 + uTime * 0.46;
    float velBoost = 1.0 + min(abs(uScrollVelocity), 1.0) * 0.45;

    vec3 pos = position;
    pos.y += sin(aAlong * 5.2 + phase) * (0.72 + wThesis * 0.85) + wThesis * 0.95;
    pos.z += cos(aAlong * 4.4 - phase * 0.8) * 0.95;

    float arcCurve = sin(aAlong * 3.1415926) * (0.95 * wArchive + 0.35 * wHorizon);
    pos.y += arcCurve - wHorizon * 4.35;
    pos.x += cos(aAlong * 3.1415926 + aThread * 2.0) * 0.65 * wGravity;

    vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    float ptrPart = pointerProximity(clipPos, uPointer);
    if (ptrPart > 0.002 && clipPos.w > 0.1) {
      vec2 ndc = clipPos.xy / clipPos.w;
      vec2 away = ndc - uPointer.xy;
      pos.xy += away * ptrPart * 0.85;
      clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }

    float taper = sin(aAlong * 3.14159265);
    taper = taper * taper;

    float stageVis = clamp(wThesis * 0.92 + wArchive * 1.0 + wGravity * 0.55 + wHorizon * 0.58 + 0.14, 0.0, 1.0);
    vColor = mix(aColor, uProjectAccent, wArchive * 0.42);
    vAlpha = taper * stageVis * 0.22 * velBoost * (1.0 + ptrPart * 0.45);

    gl_Position = clipPos;
  }
`;function dr(a,t){const n=tr(20261203),o=new Ge,i=(r,g)=>{const R=n();return R<r?lt:R<r+g?ct:R<r+g+.08?Ka:er},m=a?620:1500,b=new Float32Array(m*3),T=new Float32Array(m*4),w=new Float32Array(m*3);for(let r=0;r<m;r+=1){const g=14+n()*38,R=n()*Math.PI*2,Y=Math.acos(2*n()-1);b[r*3]=g*Math.sin(Y)*Math.cos(R)*1.15,b[r*3+1]=g*Math.sin(Y)*Math.sin(R)*.85,b[r*3+2]=-12+g*Math.cos(Y)*.72,T[r*4]=n(),T[r*4+1]=n()>.88?1.85+n()*.95:1+n()*.95,T[r*4+2]=n(),T[r*4+3]=.34+n()*.38;const X=i(.76,.18);w[r*3]=X.r,w[r*3+1]=X.g,w[r*3+2]=X.b}const h=new We;h.setAttribute("position",new xe(b,3)),h.setAttribute("aSeed",new xe(T,4)),h.setAttribute("aColor",new xe(w,3));const p=new ue({uniforms:{uTime:{value:0},uScrollProgress:{value:0},uScrollVelocity:{value:0},uStage:{value:0},uPixelRatio:{value:t},uPointer:{value:new qe(0,0,0,1.6)},uOpacity:{value:.78}},vertexShader:ar,fragmentShader:rr,transparent:!0,depthWrite:!1,blending:we}),v=new bt(h,p);v.frustumCulled=!1,o.add(v);const k=a?520:1400,l=new Float32Array(k*3),d=new Float32Array(k*4),s=new Float32Array(k*4),u=new Float32Array(k*3);for(let r=0;r<k;r+=1){const g=r/k*Math.PI*8,R=1.4+Math.pow(n(),.72)*11,Y=Math.cos(g)*R*.72+(n()-.5)*11,X=(n()-.5)*10.5+Math.sin(g*.5)*1.4,J=-17.5+n()*22;l[r*3]=Y,l[r*3+1]=X,l[r*3+2]=J,d[r*4]=n()*Math.PI*2,d[r*4+1]=n(),d[r*4+2]=(n()-.5)*2,d[r*4+3]=.45+n()*.95,s[r*4]=n(),s[r*4+1]=2.15+Math.pow(n(),1.35)*2.95,s[r*4+2]=n(),s[r*4+3]=.42+n()*.36;const de=i(.55,.36);u[r*3]=de.r,u[r*3+1]=de.g,u[r*3+2]=de.b}const f=new We;f.setAttribute("position",new xe(l,3)),f.setAttribute("aOrbit",new xe(d,4)),f.setAttribute("aSeed",new xe(s,4)),f.setAttribute("aColor",new xe(u,3));const S=new ue({uniforms:{uTime:{value:0},uScrollProgress:{value:0},uScrollVelocity:{value:0},uScrollTravel:{value:0},uStage:{value:0},uPixelRatio:{value:t},uPointer:{value:new qe(0,0,0,1.6)},uProjectFocus:{value:new me(0,0,0)},uProjectAccent:{value:new re(9558258)},uOpacity:{value:.68}},vertexShader:nr,fragmentShader:ir,transparent:!0,depthWrite:!1,blending:we}),D=new bt(f,S);D.frustumCulled=!1,o.add(D);const $=a?32:85,j=new Float32Array($*3),x=new Float32Array($*4),V=new Float32Array($*3);for(let r=0;r<$;r+=1){const g=n()*Math.PI*2,R=2.4+n()*6.8;j[r*3]=Math.cos(g)*R*1.15,j[r*3+1]=Math.sin(g)*R*.72,j[r*3+2]=-7.5+n()*15,x[r*4]=n(),x[r*4+1]=8.5+n()*11.5,x[r*4+2]=.4+n()*.8,x[r*4+3]=.055+n()*.065;const Y=n()>.4?ct:lt;V[r*3]=Y.r,V[r*3+1]=Y.g,V[r*3+2]=Y.b}const z=new We;z.setAttribute("position",new xe(j,3)),z.setAttribute("aSeed",new xe(x,4)),z.setAttribute("aColor",new xe(V,3));const P=new ue({uniforms:{uTime:{value:0},uScrollTravel:{value:0},uScrollVelocity:{value:0},uStage:{value:0},uPixelRatio:{value:t},uPointer:{value:new qe(0,0,0,1.6)},uOpacity:{value:1}},vertexShader:or,fragmentShader:sr,transparent:!0,depthWrite:!1,blending:we}),he=new bt(z,P);he.frustumCulled=!1,o.add(he);const ae=a?28:48,ce=a?16:28,W=[];for(let r=0;r<ae;r+=1){const g=r/ae*Math.PI*2+(n()-.5)*.35,R=4.6+n()*6.8;W.push(new me(Math.cos(g)*R*1.15,-4+n()*8.4,-9.6+Math.sin(g)*R*.45))}const y=[],B=[],_=[],Z=new Int32Array(ae);let q=0;for(let r=0;r<ae&&q<ce;r+=1)for(let g=r+1;g<ae&&q<ce;g+=1){if(Z[r]>=1||Z[g]>=1)continue;const R=W[r].distanceTo(W[g]);if(R>1.7&&R<3.6){Z[r]+=1,Z[g]+=1,q+=1;const Y=n(),X=n()>.35?ct:lt;y.push(W[r].x,W[r].y,W[r].z,W[g].x,W[g].y,W[g].z),B.push(Y,Y),_.push(X.r,X.g,X.b,X.r,X.g,X.b)}}const A=new We;A.setAttribute("position",new Fe(y,3)),A.setAttribute("aPhase",new Fe(B,1)),A.setAttribute("aColor",new Fe(_,3));const L=new ue({uniforms:{uTime:{value:0},uStage:{value:0},uScrollProgress:{value:0},uPointer:{value:new qe(0,0,0,1.6)},uOpacity:{value:1}},vertexShader:lr,fragmentShader:Gt,transparent:!0,depthWrite:!1,blending:we}),E=new Ot(A,L);E.frustumCulled=!1,o.add(E);const C=a?5:8,N=36,M=[],H=[],ie=[],oe=[];for(let r=0;r<C;r+=1){const g=r/Math.max(1,C-1),R=-2.2+g*5.2+(n()-.5)*.6,Y=-11+n()*6.8,X=16.5,J=r%3===0?ct:lt;for(let de=0;de<N;de+=1){const Ae=de/N,Ie=(de+1)/N,$e=(Ae-.5)*X+.8,Ce=(Ie-.5)*X+.8,Me=R+Math.sin(Ae*Math.PI*1.5+r)*.35,Te=R+Math.sin(Ie*Math.PI*1.5+r)*.35;M.push($e,Me,Y,Ce,Te,Y),H.push(Ae,Ie),ie.push(g,g),oe.push(J.r,J.g,J.b,J.r,J.g,J.b)}}const Q=new We;Q.setAttribute("position",new Fe(M,3)),Q.setAttribute("aAlong",new Fe(H,1)),Q.setAttribute("aThread",new Fe(ie,1)),Q.setAttribute("aColor",new Fe(oe,3));const G=new ue({uniforms:{uTime:{value:0},uScrollTravel:{value:0},uScrollVelocity:{value:0},uStage:{value:0},uPointer:{value:new qe(0,0,0,1.6)},uProjectAccent:{value:new re(9558258)},uOpacity:{value:1}},vertexShader:cr,fragmentShader:Gt,transparent:!0,depthWrite:!1,blending:we}),Se=new Ot(Q,G);return Se.frustumCulled=!1,o.add(Se),{group:o,update:r=>{const g=r.scrollProgress*6,R=r.reducedMotion||r.isNarrow?0:r.pointerActive;p.uniforms.uTime.value=r.time,p.uniforms.uScrollProgress.value=r.scrollProgress,p.uniforms.uScrollVelocity.value=r.scrollVelocity,p.uniforms.uStage.value=g,p.uniforms.uPixelRatio.value=r.pixelRatio,p.uniforms.uPointer.value.set(r.pointerNdcX,r.pointerNdcY,R,r.aspect),p.uniforms.uOpacity.value=.94*r.qualityScale,S.uniforms.uTime.value=r.time,S.uniforms.uScrollProgress.value=r.scrollProgress,S.uniforms.uScrollVelocity.value=r.scrollVelocity,S.uniforms.uScrollTravel.value=r.scrollTravel,S.uniforms.uStage.value=g,S.uniforms.uPixelRatio.value=r.pixelRatio,S.uniforms.uPointer.value.set(r.pointerNdcX,r.pointerNdcY,R,r.aspect),S.uniforms.uProjectFocus.value.set(r.projectBiasX,r.projectBiasY,1),S.uniforms.uProjectAccent.value.copy(r.projectAccent),S.uniforms.uOpacity.value=.92*r.qualityScale,P.uniforms.uTime.value=r.time,P.uniforms.uScrollTravel.value=r.scrollTravel,P.uniforms.uScrollVelocity.value=r.scrollVelocity,P.uniforms.uStage.value=g,P.uniforms.uPixelRatio.value=r.pixelRatio,P.uniforms.uPointer.value.set(r.pointerNdcX,r.pointerNdcY,R,r.aspect),P.uniforms.uOpacity.value=(r.isNarrow?.72:1)*r.qualityScale,L.uniforms.uTime.value=r.time,L.uniforms.uStage.value=g,L.uniforms.uScrollProgress.value=r.scrollProgress,L.uniforms.uPointer.value.set(r.pointerNdcX,r.pointerNdcY,R,r.aspect),L.uniforms.uOpacity.value=r.qualityScale,G.uniforms.uTime.value=r.time,G.uniforms.uScrollTravel.value=r.scrollTravel,G.uniforms.uScrollVelocity.value=r.scrollVelocity,G.uniforms.uStage.value=g,G.uniforms.uPointer.value.set(r.pointerNdcX,r.pointerNdcY,R,r.aspect),G.uniforms.uProjectAccent.value.copy(r.projectAccent),G.uniforms.uOpacity.value=(r.isNarrow?.65:1)*r.qualityScale},dispose:()=>{h.dispose(),p.dispose(),f.dispose(),S.dispose(),z.dispose(),P.dispose(),A.dispose(),L.dispose(),Q.dispose(),G.dispose()}}}const Pe=[{pos:[-1.45,.42,8.5],look:[-1.15,-.2,-4],fov:44,bank:0},{pos:[-2.05,4.15,7.2],look:[.35,1.35,-7],fov:46,bank:-.018},{pos:[2.55,1.48,9],look:[-.25,.1,-5.2],fov:48,bank:.03},{pos:[1.85,.55,10.4],look:[-.85,.15,-6],fov:44,bank:-.044},{pos:[.25,-.45,16.2],look:[0,-.05,-6.5],fov:50,bank:.016},{pos:[-.75,-.55,13],look:[-.35,-.15,-5],fov:46,bank:0},{pos:[-.25,.85,7.6],look:[.3,-2.65,-5.2],fov:44,bank:0}],Ne={aura:{ringRotY:.18,ringTiltZ:-.24,camBiasX:-.25,camBiasY:.12,accent:[.5686,.8471,.949]},ghost:{ringRotY:.78,ringTiltZ:.16,camBiasX:.35,camBiasY:-.15,accent:[.7765,.6549,.4824]},sentimentai:{ringRotY:-.52,ringTiltZ:-.38,camBiasX:-.42,camBiasY:-.1,accent:[.7961,.8353,.8745]},examify:{ringRotY:1.15,ringTiltZ:.28,camBiasX:.22,camBiasY:.2,accent:[.68,.86,.94]}},dt=`
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
`,mr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`,ur=`
  uniform float uTime;
  uniform float uScroll;
  uniform float uNebulaLift;
  uniform vec2 uResolution;
  varying vec2 vUv;

  ${dt}

  void main() {
    vec2 aspectUv = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec3 voidBase = vec3(0.0196, 0.0275, 0.0431);       // #05070B near-black
    vec3 deepNavy = vec3(0.0275, 0.0667, 0.1176);       // #07111E deep navy
    vec3 secondaryDepth = vec3(0.0471, 0.0941, 0.1451); // #0C1825 secondary depth
    vec3 warmTrace = vec3(0.095, 0.078, 0.058);

    vec3 samplePos = vec3(aspectUv * 1.42, uScroll * 0.78 + uTime * 0.026);
    float ribbon = fbm(samplePos + vec3(0.0, 0.32, 0.0));
    float wisp = smoothstep(0.44, 0.82, ribbon);
    float secondary = smoothstep(0.52, 0.88, fbm(samplePos * 1.65 + vec3(2.1, -1.2, 0.8)));

    float nebulaGain = 0.52 + uNebulaLift * 0.64;
    vec3 col = mix(voidBase, deepNavy, smoothstep(0.28, 0.85, ribbon) * 0.58);
    col = mix(col, secondaryDepth, wisp * nebulaGain * 0.64);
    col += warmTrace * secondary * (0.14 + uNebulaLift * 0.22);

    float vig = 1.0 - smoothstep(0.45, 1.44, length(aspectUv));
    col = mix(voidBase, col, vig);

    // Subtle 8-bit dither prevents tonal banding across dark navy gradients
    float dither = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
    col = clamp(col + dither, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`,Wt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_t=`
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uTintA;
  uniform vec3 uTintB;
  varying vec2 vUv;

  ${dt}

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float radial = 1.0 - smoothstep(0.15, 0.98, length(centered * vec2(0.85, 1.1)));
    if (radial <= 0.001) discard;

    float n1 = fbm(vec3(centered * 1.85 + vec2(uTime * 0.042, -uTime * 0.028), 1.4));
    float n2 = fbm(vec3(centered * 3.1 - vec2(uTime * 0.036, 0.4), 3.7));
    float cloud = smoothstep(0.36, 0.82, n1 * 0.68 + n2 * 0.32);

    vec3 color = mix(uTintA, uTintB, smoothstep(0.25, 0.78, n2));
    float alpha = cloud * radial * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`,pr=`
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,hr=`
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uSunDir;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  ${dt}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float NdotV = max(dot(N, V), 0.0);
    float rawSun = dot(N, L);
    float diffuse = smoothstep(-0.08, 0.65, rawSun);

    vec3 surfCoord = normalize(vLocalPos) * 2.45;
    float topo = fbm(surfCoord + vec3(0.4, -0.2, 0.8));
    float continentMask = smoothstep(0.46, 0.55, topo);
    float ridgeMask = smoothstep(0.61, 0.76, topo);

    vec3 cloudCoord = vec3(surfCoord.x * 1.65 + uTime * 0.042, surfCoord.y * 2.9, surfCoord.z * 1.65);
    float cloudNoise = fbm(cloudCoord);
    float cloudBand = smoothstep(0.49, 0.76, cloudNoise);
    float cloudShadow = smoothstep(0.51, 0.78, fbm(cloudCoord - vec3(0.09, 0.04, 0.05)));

    vec3 deepOcean = vec3(0.028, 0.068, 0.132);
    vec3 landTone = vec3(0.11, 0.165, 0.215);
    vec3 ridgeTone = vec3(0.24, 0.28, 0.32);
    vec3 cloudTone = vec3(0.84, 0.90, 0.96);

    vec3 albedo = mix(deepOcean, landTone, continentMask);
    albedo = mix(albedo, ridgeTone, ridgeMask * 0.55);
    albedo *= 1.0 - cloudShadow * 0.22;
    albedo = mix(albedo, cloudTone, cloudBand * 0.68);

    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 46.0) * (1.0 - continentMask) * (1.0 - cloudBand * 0.85);

    // Subtle nightside orbital sensor pings across darkened continents
    float nightMask = 1.0 - smoothstep(-0.18, 0.12, rawSun);
    float pingField = smoothstep(0.73, 0.88, fbm(surfCoord * 7.8));
    vec3 nightSide = vec3(0.012, 0.019, 0.034) + vec3(0.68, 0.54, 0.36) * pingField * continentMask * nightMask * 0.38;

    vec3 litSurface = mix(nightSide, albedo * (0.24 + diffuse * 0.88), diffuse);

    float terminator = exp(-pow((rawSun + 0.04) * 8.0, 2.0));
    litSurface += vec3(0.55, 0.39, 0.24) * terminator * 0.26;
    litSurface += vec3(0.95, 0.86, 0.72) * spec * diffuse * 0.34;

    float fresnel = pow(1.0 - NdotV, 4.4);
    float limbSunFactor = smoothstep(-0.35, 0.45, rawSun);
    vec3 limbColor = mix(vec3(0.57, 0.85, 0.95), vec3(0.86, 0.73, 0.54), terminator);
    litSurface += limbColor * fresnel * (0.18 + limbSunFactor * 1.18);

    gl_FragColor = vec4(litSurface, uOpacity);
  }
`,fr=`
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,xr=`
  uniform float uOpacity;
  uniform vec3 uSunDir;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float rim = pow(clamp(dot(-N, V) * 1.15, 0.0, 1.0), 3.6);
    float edgeFade = smoothstep(0.0, 0.35, dot(-N, V)) * (1.0 - smoothstep(0.35, 0.9, dot(-N, V)));
    float sunFacing = smoothstep(-0.35, 0.65, dot(N, L));

    vec3 ionCol = vec3(0.45, 0.78, 0.96);
    vec3 solarCol = vec3(0.88, 0.76, 0.58);
    vec3 scatter = mix(ionCol, solarCol, pow(sunFacing, 1.8) * 0.58);

    float alpha = (rim * 0.32 + edgeFade * 0.52) * (0.18 + sunFacing * 0.82) * uOpacity;
    gl_FragColor = vec4(scatter, alpha);
  }
`,vr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,gr=`
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  ${dt}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r < 0.36 || r > 0.96) discard;

    float angle = atan(p.y, p.x);
    float radialNorm = clamp((r - 0.36) / 0.60, 0.0, 1.0);

    float swirl = angle + 2.4 / max(r, 0.25) - uTime * 0.95;
    float filaments = fbm(vec3(cos(swirl) * 2.6, sin(swirl) * 2.6, r * 6.5 - uTime * 0.18));
    float fineRings = 0.68 + 0.32 * sin(r * 40.0 + filaments * 2.8);

    float innerEdge = smoothstep(0.36, 0.41, r);
    float outerFade = 1.0 - smoothstep(0.48, 0.95, r);
    float photonRing = exp(-pow((r - 0.395) * 20.0, 2.0)) * 0.78;
    float intensity = innerEdge * outerFade * (0.42 + 0.54 * filaments) * fineRings + photonRing;

    float doppler = 0.86 + 0.24 * clamp(-p.x / max(r, 0.01), -1.0, 1.0);

    vec3 coreWhiteGold = vec3(0.92, 0.86, 0.75);
    vec3 champagne = vec3(0.77, 0.65, 0.48);
    vec3 deepEmber = vec3(0.30, 0.20, 0.12);

    vec3 color = mix(coreWhiteGold, champagne, smoothstep(0.0, 0.42, radialNorm));
    color = mix(color, deepEmber, smoothstep(0.38, 0.92, radialNorm));
    color *= doppler * intensity * 0.94;

    float alpha = clamp(intensity * uOpacity * 0.74, 0.0, 0.68);
    gl_FragColor = vec4(color, alpha);
  }
`;function ee(a,t,n){const o=Math.max(0,Math.min(1,(n-a)/(t-a||1)));return o*o*(3-2*o)}function yr(){const{cameraProgressRef:a,scrollVelocityRef:t,scrollTravelRef:n,pointerRef:o,reducedMotion:i,activeProjectId:m,registerFrameTick:b}=ye(),T=c.useRef(null),w=c.useRef(m);w.current=m;const h=c.useRef(i);h.current=i;const p=c.useRef(null),[v,k]=c.useState(!0);return c.useEffect(()=>{const l=T.current;if(!l)return;let d=document.createElement("canvas");const s=d.getContext("webgl2",{failIfMajorPerformanceCaveat:!1})||d.getContext("webgl",{failIfMajorPerformanceCaveat:!1});if(d=null,!s){k(!1);return}k(!0);let u=!1;const f=l.clientWidth||window.innerWidth,S=l.clientHeight||window.innerHeight,D=f<768;let $=D?1.25:1.5,j=Math.min(window.devicePixelRatio||1,$),x;try{x=new Va({antialias:f>768,alpha:!1,powerPreference:"high-performance"})}catch{k(!1);return}x.setPixelRatio(j),x.setSize(f,S),x.setClearColor(329483,1),x.outputColorSpace=Ga,x.domElement.setAttribute("aria-hidden","true"),x.domElement.style.display="block",x.domElement.style.width="100%",x.domElement.style.height="100%",l.appendChild(x.domElement);const V=U=>{U.preventDefault(),k(!1)};x.domElement.addEventListener("webglcontextlost",V);const z=new Wa,P=new _a(44,f/S,.1,180);P.position.set(...Pe[0].pos);const he=new Dt(Pe.map(U=>new me(...U.pos)),!1,"centripetal",.5),ae=new Dt(Pe.map(U=>new me(...U.look)),!1,"centripetal",.5),ce=new me(.55,.58,-.6).normalize(),W=new wt(2,2),y=new ue({uniforms:{uTime:{value:0},uScroll:{value:0},uNebulaLift:{value:0},uResolution:{value:new Bt(f*j,S*j)}},vertexShader:mr,fragmentShader:ur,depthWrite:!1,depthTest:!1}),B=new be(W,y);B.frustumCulled=!1,B.renderOrder=-10,z.add(B);const _=new Ge;z.add(_);const Z=new wt(28,16),q=new ue({uniforms:{uTime:{value:0},uOpacity:{value:0},uTintA:{value:new re(792613)},uTintB:{value:new re(2640742)}},vertexShader:Wt,fragmentShader:_t,transparent:!0,depthWrite:!1,blending:we}),A=new be(Z,q);A.position.set(2.5,2.2,-14.5),A.rotation.z=-.18,_.add(A);const L=new ue({uniforms:{uTime:{value:0},uOpacity:{value:0},uTintA:{value:new re(463134)},uTintB:{value:new re(3812898)}},vertexShader:Wt,fragmentShader:_t,transparent:!0,depthWrite:!1,blending:we}),E=new be(Z,L);E.position.set(-3.2,-.8,-18),E.rotation.z=.24,_.add(E);const C=new Ge;C.position.set(6.5,-.35,-7.2),z.add(C);const N=new St(3.3,64,64),M=new ue({uniforms:{uTime:{value:0},uOpacity:{value:1},uSunDir:{value:ce}},vertexShader:pr,fragmentShader:hr,transparent:!0,depthWrite:!0}),H=new be(N,M);H.renderOrder=1,C.add(H);const ie=new St(3.52,56,56),oe=new ue({uniforms:{uOpacity:{value:1},uSunDir:{value:ce}},vertexShader:fr,fragmentShader:xr,side:$a,transparent:!0,blending:we,depthWrite:!1}),Q=new be(ie,oe);Q.renderOrder=2,C.add(Q);const G=new Ge;G.position.set(1.2,-.6,-4.4),G.rotation.set(.44,.18,-.24),z.add(G);const Se=(U,I,se)=>{const je=[];for(let Be=0;Be<160;Be+=1){const Ye=Be/160*Math.PI*2;je.push(new me(Math.cos(Ye)*U,0,Math.sin(Ye)*U*.72))}const Oe=new We().setFromPoints(je),De=new Ua({color:I,transparent:!0,opacity:se});return{geo:Oe,mat:De,mesh:new qa(Oe,De)}},ze=Se(7.4,13019003,.24),_e=Se(5.5,9558258,.18),r=Se(6.3,13358559,.14);r.mesh.rotation.set(.38,.52,.22),G.add(ze.mesh),G.add(_e.mesh),G.add(r.mesh);const g=new Ge;g.position.set(2.4,.2,-2),z.add(g);const R=new Ha(2.15,.008,10,96),Y=new Vt({color:9558258,transparent:!0,opacity:0}),X=new be(R,Y);X.rotation.set(.95,.35,.15),g.add(X);const J=new Ge;J.position.set(7,.35,-8.2),z.add(J);const de=new St(1.22,48,48),Ae=new Vt({color:0,transparent:!0,opacity:1,depthWrite:!0}),Ie=new be(de,Ae);Ie.renderOrder=3,J.add(Ie);const $e=new wt(8.4,8.4,1,1),Ce=new ue({uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:vr,fragmentShader:gr,transparent:!0,side:Ya,blending:we,depthWrite:!1}),Me=new be($e,Ce);Me.rotation.x=Math.PI*.41,Me.rotation.y=-.16,Me.renderOrder=4,J.add(Me);const Te=new be($e,Ce);Te.scale.setScalar(.54),Te.rotation.y=.24,Te.renderOrder=4,J.add(Te);const mt=dr(D,j);z.add(mt.group);const fe=new Bt(0,0);let Re=0;const Nt=new me(...Pe[0].look),At=new me,Ct=new me,Je=new me,Ke=new me;let et=Ne.aura.ringRotY,tt=Ne.aura.ringTiltZ,He=Ne.aura.camBiasX,at=Ne.aura.camBiasY;const rt=new re(...Ne.aura.accent),Mt=new re(...Ne.aura.accent),da=new re(13019003);let nt=0,ut=0,pt=1;const ht=(U,I,se)=>{const F=Math.max(0,Math.min(1,U)),je=F*(Pe.length-1),Oe=Math.min(Pe.length-2,Math.floor(je)),De=je-Oe,Be=De*De*(3-2*De),Ye=Pe[Oe],Rt=Pe[Oe+1];he.getPoint(F,Je),ae.getPoint(F,Ke);const Ue=Ne[w.current]??Ne.aura,Le=ee(.18,.3,F)*(1-ee(.4,.52,F)),le=h.current,ke=le?1:1-Math.exp(-se*9),ft=le?1:1-Math.exp(-se*7.5),pa=le?0:Math.sin(I*.34)*.16,ha=le?0:Math.cos(I*.26)*.11,fa=le?0:Math.cos(I*.29)*.06,xa=le?0:Math.sin(I*.21)*.04,xt=o.current,va=le?0:xt.nx,ga=le?0:xt.ny,ya=le?0:xt.active;fe.x=K.lerp(fe.x,va,ft),fe.y=K.lerp(fe.y,ga,ft),Re=K.lerp(Re,ya,ft),et=K.lerp(et,Ue.ringRotY,ke),tt=K.lerp(tt,Ue.ringTiltZ,ke),He=K.lerp(He,Ue.camBiasX,ke),at=K.lerp(at,Ue.camBiasY,ke),Mt.setRGB(...Ue.accent),rt.lerp(Mt,ke);const ba=(1-ee(0,.14,F))*-.45*ee(0,.1,F);At.set(Je.x+pa+fe.x*.28*Re+He*Le,Je.y+ha+fe.y*.18*Re+at*Le,Je.z+ba),Ct.set(Ke.x+fa+fe.x*.1*Re+He*.42*Le,Ke.y+xa+fe.y*.06*Re,Ke.z),P.position.lerp(At,ke),Nt.lerp(Ct,ke),P.lookAt(Nt);const wa=K.lerp(Ye.bank,Rt.bank,Be);P.rotation.z+=wa;const Lt=K.lerp(Ye.fov,Rt.fov,Be);Math.abs(P.fov-Lt)>.01&&(P.fov=K.lerp(P.fov,Lt,ke),P.updateProjectionMatrix());const Ft=l.clientWidth||window.innerWidth,Sa=l.clientHeight||window.innerHeight,te=Ft<768,ja=1-ee(.06,.155,F),Et=ee(.84,.97,F),ka=te?.56:1,vt=Math.max(ja,Et)*ka,it=ee(.55,.85,F),Pa=te?3.2:6.5,Na=te?-2.9:-.35,Aa=te?-9.5:-7.2,Ca=te?1.4:2.35,Ma=te?-10.5:-10.25,Ta=-6.2;C.visible=vt>.01,C.position.set(K.lerp(Pa,Ca,it),K.lerp(Na,Ma,it),K.lerp(Aa,Ta,it));const Ra=te?.68:1,La=te?.92:1.25;C.scale.setScalar(K.lerp(Ra,La,it)),M.uniforms.uOpacity.value=vt,oe.uniforms.uOpacity.value=vt,H.rotation.y=I*.048+F*.65;const gt=ee(.75,1,F),zt=le?0:Math.sin(I*.32)*.06;ce.set(K.lerp(.55+zt,-.18,gt),K.lerp(.58+zt*.5,.36,gt),K.lerp(-.6,-.9,gt)).normalize();const Fa=ee(.08,.17,F)*(1-ee(.24,.36,F)),Ea=ee(.56,.67,F)*(1-ee(.76,.88,F)),za=ee(.72,.83,F)*(1-ee(.89,.98,F)),ot=Math.max(Fa,Ea*.84,za*.68)*(te?.65:1);_.visible=ot>.01,q.uniforms.uOpacity.value=ot*.48,L.uniforms.uOpacity.value=ot*.38,q.uniforms.uTime.value=I,L.uniforms.uTime.value=I,y.uniforms.uNebulaLift.value=ot;const st=Math.max(1-ee(.32,.44,F),Et*.42);G.visible=st>.01,ze.mat.opacity=.25*st,_e.mat.opacity=.2*st,r.mat.opacity=.15*st,ze.mat.color.copy(rt).lerp(da,1-Le*.7),G.rotation.z=-.24+F*.42+tt*Le*.5,G.rotation.y=.18+I*.025+et*Le*.45;const It=Le*(te?.26:.48);g.visible=It>.01,Y.opacity=It*.22,Y.color.copy(rt),g.rotation.y=et+I*.14,g.rotation.z=tt*.6;const Ia=ee(.39,.5,F),Oa=1-ee(.58,.68,F),yt=Ia*Oa*(te?.32:.9);J.visible=yt>.01,J.scale.setScalar(te?.52:.88),J.position.set(te?3.4:7,te?-3.1:.35,te?-9.5:-8.2),Ae.opacity=yt,Ce.uniforms.uOpacity.value=yt,Me.rotation.z=I*.32,Te.rotation.z=-I*.24,y.uniforms.uTime.value=I,y.uniforms.uScroll.value=F,M.uniforms.uTime.value=I,Ce.uniforms.uTime.value=I,mt.update({time:I,scrollProgress:F,scrollVelocity:le?0:t.current,scrollTravel:n.current,pointerNdcX:fe.x,pointerNdcY:fe.y,pointerActive:Re,aspect:Ft/Math.max(1,Sa),pixelRatio:j,isNarrow:te,reducedMotion:le,projectBiasX:He,projectBiasY:at,projectAccent:rt,qualityScale:pt})},ma=(U,I)=>{if(!(u||document.hidden)&&(ht(a.current,I,U||1/60),x.render(z,P),!h.current&&U>0&&(nt+=1,ut+=U*1e3,nt>=60))){const se=ut/nt;if(nt=0,ut=0,se>24&&$>1){$=$>1.2?1.15:1,pt=Math.max(.75,pt-.15);const F=l.clientWidth||window.innerWidth,je=l.clientHeight||window.innerHeight;j=Math.min(window.devicePixelRatio||1,$),x.setPixelRatio(j),x.setSize(F,je),y.uniforms.uResolution.value.set(F*j,je*j)}}};p.current=()=>{u||(ht(a.current,0,1),x.render(z,P))};const Tt=()=>{var se;if(u)return;const U=l.clientWidth||window.innerWidth,I=l.clientHeight||window.innerHeight;j=Math.min(window.devicePixelRatio||1,$),P.aspect=U/I,P.updateProjectionMatrix(),x.setPixelRatio(j),x.setSize(U,I),y.uniforms.uResolution.value.set(U*j,I*j),h.current&&((se=p.current)==null||se.call(p))};window.addEventListener("resize",Tt),ht(a.current,0,1),x.render(z,P);const ua=b((U,I)=>{var se;if(h.current){(se=p.current)==null||se.call(p);return}ma(U,I)});return()=>{u=!0,p.current=null,ua(),window.removeEventListener("resize",Tt),x.domElement.removeEventListener("webglcontextlost",V),W.dispose(),y.dispose(),Z.dispose(),q.dispose(),L.dispose(),N.dispose(),M.dispose(),ie.dispose(),oe.dispose(),ze.geo.dispose(),ze.mat.dispose(),_e.geo.dispose(),_e.mat.dispose(),r.geo.dispose(),r.mat.dispose(),R.dispose(),Y.dispose(),de.dispose(),Ae.dispose(),$e.dispose(),Ce.dispose(),mt.dispose(),x.dispose(),x.domElement.parentNode===l&&l.removeChild(x.domElement)}},[a,t,n,o,b]),c.useEffect(()=>{var l;i&&((l=p.current)==null||l.call(p))},[i,m]),e.jsx("div",{ref:T,"aria-hidden":"true","data-testid":"cosmic-canvas-container",className:`fixed inset-0 z-0 pointer-events-none ${v?"":"cosmic-poster"}`})}function br(){const{reducedMotion:a,pointerRef:t}=ye(),n=c.useRef(null);return c.useEffect(()=>{const o=n.current;if(!o||a||typeof window>"u"||!window.matchMedia){o&&(o.style.opacity="0"),t.current.active=0;return}const i=window.matchMedia("(hover: hover) and (pointer: fine)");if(!i.matches){o.style.opacity="0",t.current.active=0;return}const m='a, button, input, textarea, [role="button"], [role="tab"]',b=O.quickTo(o,"x",{duration:.34,ease:"power3.out"}),T=O.quickTo(o,"y",{duration:.34,ease:"power3.out"}),w=O.quickTo(o,"opacity",{duration:.28,ease:"power2.out"});let h=!1;const p=l=>{if(l.pointerType&&l.pointerType!=="mouse"&&l.pointerType!=="pen")return;const d=l.clientX-134,s=l.clientY-134;h?(b(d),T(s)):(h=!0,O.set(o,{x:d,y:s}));const u=l.target,f=!!(u!=null&&u.closest(m));w(f?1:.78),t.current.clientX=l.clientX,t.current.clientY=l.clientY,t.current.nx=l.clientX/Math.max(1,window.innerWidth)*2-1,t.current.ny=-(l.clientY/Math.max(1,window.innerHeight))*2+1,t.current.active=1},v=()=>{w(0),t.current.active=0},k=()=>{i.matches||(O.set(o,{opacity:0}),t.current.active=0)};return window.addEventListener("pointermove",p,{passive:!0}),document.addEventListener("mouseleave",v),i.addEventListener("change",k),()=>{O.killTweensOf(o),window.removeEventListener("pointermove",p),document.removeEventListener("mouseleave",v),i.removeEventListener("change",k)}},[a,t]),a?null:e.jsx("div",{ref:n,"aria-hidden":"true","data-testid":"cursor-light",className:"cursor-light-glow"})}O.registerPlugin(Ze);pe.map(a=>a.id);pe.map(a=>({id:a.id,index:a.index,label:a.hudLabel,navLabel:a.navLabel,eyebrow:a.eyebrow}));function wr({children:a}){const{lenisRef:t,cameraProgressRef:n,scrollProgressRef:o,scrollVelocityRef:i,scrollTravelRef:m,progressBarRef:b,emitFrameTick:T,requestDemandRender:w,reducedMotion:h,setActiveStageFromController:p,setScrolledFromController:v}=ye(),k=c.useRef(null),l=c.useRef(0),d=c.useRef(!1),s=c.useRef(0),u=c.useRef(0),f=c.useRef({maxScroll:1,sectionTops:pe.map((S,D)=>D*900),anchorScrolls:pe.map((S,D)=>D*900)});return c.useEffect(()=>{var q;const S=k.current;if(!S)return;const D=()=>{const A=window.scrollY,L=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),E=[],C=[];pe.forEach((N,M)=>{const H=document.getElementById(N.id),ie=H?Math.round(H.getBoundingClientRect().top+A):M===0?0:(E[M-1]??0)+600,oe=M===0?0:Math.max((E[M-1]??0)+120,ie);E.push(oe);const Q=M===0?0:Math.min(L,Math.max(0,oe-Yt));C.push(M===0?0:Math.max((C[M-1]??0)+1,Q))}),f.current={maxScroll:L,sectionTops:E,anchorScrolls:C}},$=(A,L)=>{const{maxScroll:E,sectionTops:C}=f.current,N=window.innerHeight||900,M=Za+Math.round(Math.min(125,Math.max(56,N*.13))),H=10;if(A<=2)return 0;if(A>=E-2)return pe.length-1;const ie=A+M;let oe=0;for(let Q=1;Q<C.length;Q+=1){const G=C[Q],Se=Q<=L?G-H:G+H;if(ie>=Se)oe=Q;else break}return oe},j=A=>{const{anchorScrolls:L}=f.current,E=L.length-1;if(E<=0||A<=L[0])return 0;if(A>=L[E])return 1;for(let C=0;C<E;C+=1){const N=L[C],M=L[C+1];if(A<=M){const H=Math.max(1,M-N),ie=(A-N)/H;return(C+ie)/E}}return 1},x=(A,L=0)=>{const{maxScroll:E}=f.current,C=Math.max(0,Math.min(E,A)),N=Math.max(0,Math.min(1,C/E));o.current=N,n.current=j(C),m.current=n.current*6,s.current=Math.tanh(L/38),u.current=performance.now(),b.current&&(b.current.style.transform=`scaleX(${N})`);const M=C>40;M!==d.current&&(d.current=M,v(M));const H=$(C,l.current);H!==l.current&&(l.current=H,p(H)),h&&(i.current=0,w())};D();let V=null,z=null,P=null,he=0;h?(t.current=null,i.current=0,P=()=>{x(window.scrollY,0)},window.addEventListener("scroll",P,{passive:!0})):(V=new Xa({autoRaf:!1,lerp:.095,wheelMultiplier:1,touchMultiplier:1.15,smoothWheel:!0,infinite:!1,stopInertiaOnNavigate:!0,respectReducedMotion:!1}),t.current=V,V.on("scroll",A=>{Ze.update(),x(A.scroll,A.velocity)}),z=(A,L)=>{if(V==null||V.raf(A*1e3),typeof document<"u"&&document.hidden)return;const E=Math.min(.05,Math.max(.001,L*.001));he+=E,performance.now()-u.current>36&&(s.current*=Math.exp(-E*7.5),Math.abs(s.current)<.002&&(s.current=0));const N=1-Math.exp(-E*(Math.abs(s.current)>Math.abs(i.current)?10:4.2));i.current+=(s.current-i.current)*N,Math.abs(i.current)<.001&&s.current===0&&(i.current=0),T(E,he)},O.ticker.add(z),O.ticker.lagSmoothing(0));const ae=h?null:O.context(()=>{const A=O.utils.toArray("[data-hero-enter]",S);A.length>0&&O.fromTo(A,{opacity:.01,y:20},{opacity:1,y:0,duration:.72,stagger:.08,ease:"power3.out",clearProps:"transform,opacity"}),O.utils.toArray("[data-reveal]",S).forEach(N=>{N.getBoundingClientRect().top<window.innerHeight*.94?O.fromTo(N,{opacity:.01,y:20},{opacity:1,y:0,duration:.65,ease:"power3.out",clearProps:"transform,opacity"}):(O.set(N,{opacity:0,y:26}),Ze.create({trigger:N,start:"top 92%",once:!0,onEnter:()=>{O.to(N,{opacity:1,y:0,duration:.72,ease:"power3.out",clearProps:"transform,opacity"})}}))}),O.utils.toArray("[data-reveal-group]",S).forEach(N=>{const M=O.utils.toArray("[data-reveal-item]",N);if(M.length===0)return;N.getBoundingClientRect().top<window.innerHeight*.94?O.fromTo(M,{opacity:.01,y:18},{opacity:1,y:0,duration:.62,stagger:.075,ease:"power3.out",clearProps:"transform,opacity"}):(O.set(M,{opacity:0,y:22}),Ze.create({trigger:N,start:"top 90%",once:!0,onEnter:()=>{O.to(M,{opacity:1,y:0,duration:.65,stagger:.075,ease:"power3.out",clearProps:"transform,opacity"})}}))}),O.utils.toArray("[data-parallax]",S).forEach(N=>{O.fromTo(N,{y:18},{y:-18,ease:"none",scrollTrigger:{trigger:N,start:"top bottom",end:"bottom top",scrub:.65}})})},S),ce=()=>{D(),Ze.refresh(),x(V?V.scroll:window.scrollY,0)};let W=null;const y=()=>{W!==null&&window.clearTimeout(W),W=window.setTimeout(()=>{W=null,ce()},80)};window.addEventListener("resize",y,{passive:!0});const B=S.querySelector("main"),_=typeof ResizeObserver<"u"&&B?new ResizeObserver(y):null;_&&B&&_.observe(B);let Z=!1;return typeof document<"u"&&((q=document.fonts)!=null&&q.ready)&&document.fonts.ready.then(()=>{Z||y()}),x(window.scrollY,0),()=>{Z=!0,window.removeEventListener("resize",y),W!==null&&window.clearTimeout(W),P&&window.removeEventListener("scroll",P),_==null||_.disconnect(),ae==null||ae.revert(),z&&O.ticker.remove(z),V&&V.destroy(),t.current=null}},[t,n,o,i,m,b,T,w,h,p,v]),e.jsx("div",{ref:k,"data-scroll-root":"true",children:a})}const Sr=a=>(a.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function jr(a,t,n=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Sr(a),size:24,node:t,...n.length>0?{aliases:n}:{}}}const kr=a=>{let t="",n=!1;for(const o of a){if(o==="-"||o==="_"||o<=" "){n=t.length>0;continue}t.length===0?t+=o.toLowerCase():t+=n?o.toUpperCase():o,n=!1}return t},Pr=a=>{const t=kr(a);return t.charAt(0).toUpperCase()+t.slice(1)},kt=(...a)=>{const t=new Set;for(const n of a)if(typeof n=="string")for(const o of n.split(/\s+/))o&&t.add(o);return[...t].join(" ")},Ve={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function jt(a){return a!=null}function Nr(a,t={}){var k,l;const n=t.attributeNames??{},o=d=>n[d]??d,i=a.size??a.width??Ve.width,m=a.size??a.height??Ve.height,b=((k=a.aliases)==null?void 0:k.filter(d=>typeof d=="string"&&d.trim()!=="").map(d=>`lucide-${d}`))??[],T=[...a.name?[`lucide-${a.name}`]:[],...b],w=((l=t.className)==null?void 0:l.split(" ").filter(Boolean))??[],h=t.includeDefaultClasses===!1?kt(...w):kt("lucide",...T,...w);let p=t.strokeWidth??Ve["stroke-width"];if(t.absoluteStrokeWidth){const d=Number(p)*Number(a.size??a.width??Ve.width)/Number(t.size??t.width??Ve.width);Number.isFinite(d)&&(p=d)}return["svg",{...Object.entries(Ve).reduce((d,[s,u])=>(d[o(s)]=u,d),{}),..."color"in t&&t.color&&{[o("stroke")]:t.color},..."size"in t&&jt(t.size)&&{[o("width")]:t.size,[o("height")]:t.size},..."width"in t&&jt(t.width)&&{[o("width")]:t.width},..."height"in t&&jt(t.height)&&{[o("height")]:t.height},[o("stroke-width")]:p,...h&&{[o("class")]:h},[o("viewBox")]:`0 0 ${i} ${m}`,...t.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},a.node.map(d=>{const[s,u,f]=d,S=t.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...u}:u;return f?[s,S,f]:[s,S]})]}function Ar(a,t={}){return Nr(a,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const Cr=a=>{if(a==null||typeof a!="object")return!1;for(const t in a)if(Object.prototype.hasOwnProperty.call(a,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&a[t]!=null)return!0;return!1},Mr=c.createContext({}),Tr=()=>c.useContext(Mr),Rr=c.forwardRef(({color:a,size:t,width:n,height:o,strokeWidth:i,absoluteStrokeWidth:m,nonScalingStroke:b,className:T="",children:w,iconNode:h=[],icon:p={node:h,aliases:[],size:24},...v},k)=>{const{size:l=24,strokeWidth:d=2,absoluteStrokeWidth:s=!1,nonScalingStroke:u=!1,color:f="currentColor",className:S=""}=Tr()??{},D=!!w||Cr(v),[$,j,x=[]]=Ar(p,{color:a??f,width:n??t??l,height:o??t??l,strokeWidth:i??d,absoluteStrokeWidth:m??s,nonScalingStroke:b??u,className:kt(S,T),hasA11yProp:D,attributes:v});return c.createElement($,{ref:k,...j},[...x.map(([V,z])=>c.createElement(V,z)),...Array.isArray(w)?w:[w]])});function ne(a,t=[],n=[]){const o=typeof a=="string"?jr(a,t,n):a,i=c.forwardRef(({className:m,...b},T)=>c.createElement(Rr,{ref:T,icon:o,className:m,...b}));return o.name&&(i.displayName=Pr(o.name)),i}const Xt={name:"arrow-down-right",size:24,node:[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]]};Xt.node;const Lr=ne(Xt),Zt={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};Zt.node;const ge=ne(Zt),Qt={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};Qt.node;const Fr=ne(Qt),Jt={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Jt.node;const $t=ne(Jt),Kt={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};Kt.node;const Er=ne(Kt),ea={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};ea.node;const zr=ne(ea),ta={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};ta.node;const Ir=ne(ta),aa={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};aa.node;const Ht=ne(aa),ra={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};ra.node;const na=ne(ra),ia={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};ia.node;const Or=ne(ia),oa={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]};oa.node;const Dr=ne(oa),sa={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};sa.node;const Br=ne(sa),la={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};la.node;const Vr=ne(la);function Gr(){const{stages:a,activeStage:t,scrolled:n,menuOpen:o,setMenuOpen:i,navigateTo:m}=ye(),b=c.useRef(null),T=c.useRef(null),w=c.useRef(null),h=c.useRef(!1),p=c.useRef(!0),v=c.useCallback(l=>{p.current=l,i(!1)},[i]);c.useEffect(()=>{const l=h.current;h.current=o,o&&!l?requestAnimationFrame(()=>{var d;(d=w.current)==null||d.focus({preventScroll:!0})}):!o&&l&&p.current&&requestAnimationFrame(()=>{var d;(d=b.current)==null||d.focus({preventScroll:!0})})},[o]),c.useEffect(()=>{if(!o)return;const l=s=>{if(s.key==="Escape"){s.preventDefault(),v(!0);return}if(s.key==="Tab"){const u=T.current,f=b.current;if(!u)return;const S=Array.from(u.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')),D=f?[f,...S]:S;if(D.length===0)return;const $=D[0],j=D[D.length-1],x=document.activeElement;s.shiftKey&&(x===$||!D.includes(x))?(s.preventDefault(),j.focus()):!s.shiftKey&&(x===j||!D.includes(x))&&(s.preventDefault(),$.focus())}},d=()=>{window.innerWidth>=1024&&v(!1)};return window.addEventListener("keydown",l),window.addEventListener("resize",d),()=>{window.removeEventListener("keydown",l),window.removeEventListener("resize",d)}},[o,v]);const k=(l,d,s)=>{if(!d.startsWith("#"))return;l.preventDefault();const u=d.slice(1);if(s&&v(!1),m(u),s){const f=document.getElementById(u);f&&(f.hasAttribute("tabindex")||f.setAttribute("tabindex","-1"),f.focus({preventScroll:!0}))}};return e.jsxs(e.Fragment,{children:[e.jsx("header",{className:`fixed top-0 left-0 right-0 z-[70] transition-colors duration-300 ${o?"orbital-header-menu-open":n?"orbital-header-scrolled":"bg-transparent border-b border-transparent"}`,children:e.jsxs("div",{className:"orbital-frame flex items-center justify-between h-16 gap-4",children:[e.jsxs("a",{href:"#intro",onClick:l=>k(l,"#intro",!1),className:"inline-flex items-center gap-3 min-h-[44px] whitespace-nowrap text-[var(--ink-primary)] hover:text-[var(--accent-solar)] no-underline group shrink-0",children:[e.jsx("span",{"aria-hidden":"true",className:"w-2 h-2 rounded-full bg-[var(--accent-solar)] transition-transform duration-300 group-hover:scale-125 shrink-0"}),e.jsx("span",{className:"font-medium tracking-[-0.01em] text-[0.95rem]",children:"Himansh Sharma"}),e.jsx("span",{className:"hidden xl:inline font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]",children:"Orbital Archive"})]}),e.jsxs("nav",{"aria-label":"Primary navigation",className:"hidden lg:flex items-center gap-5 xl:gap-7",children:[Ut.map(l=>{const d=t===l.stageIndex;return e.jsxs("a",{href:`#${l.id}`,onClick:s=>k(s,`#${l.id}`,!1),"aria-current":d?"location":void 0,className:`relative inline-flex items-center min-h-[44px] whitespace-nowrap text-[0.875rem] tracking-[0.01em] no-underline ${d?"text-[var(--ink-primary)] font-medium":"text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"}`,children:[l.navLabel,e.jsx("span",{"aria-hidden":"true",className:`absolute left-0 right-0 bottom-2 h-[1px] bg-[var(--accent-solar)] transition-transform duration-300 origin-left ${d?"scale-x-100":"scale-x-0"}`})]},l.id)}),e.jsxs("a",{href:"/Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 min-h-[44px] pl-3 border-l border-[var(--line-hair)] whitespace-nowrap text-[0.875rem] text-[var(--accent-solar)] hover:text-[#ebd2aa] no-underline",children:[e.jsx("span",{children:"Resume"}),e.jsx(ge,{className:"w-3.5 h-3.5","aria-hidden":"true"})]})]}),e.jsxs("button",{ref:b,type:"button",onClick:()=>{o?v(!0):i(!0)},"aria-expanded":o,"aria-controls":"mobile-orbital-menu","aria-label":o?"Close navigation menu":"Open navigation menu",className:"lg:hidden inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-2 text-[var(--ink-primary)] hover:text-[var(--accent-solar)]",children:[e.jsx("span",{className:"font-telemetry text-[0.75rem] tracking-[0.12em] uppercase",children:o?"Close":"Index"}),o?e.jsx(Vr,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(Or,{className:"w-4 h-4","aria-hidden":"true"})]})]})}),o&&e.jsxs("div",{ref:T,id:"mobile-orbital-menu",role:"dialog","aria-modal":"true","aria-label":"Mobile Navigation","data-lenis-prevent":!0,className:"lg:hidden fixed inset-x-0 top-16 bottom-0 z-[65] mobile-orbital-drawer px-6 py-7 overflow-y-auto overscroll-contain flex flex-col justify-between",children:[e.jsx("nav",{"aria-label":"Mobile stage links",className:"flex flex-col",children:a.map((l,d)=>{const s=t===l.stageIndex;return e.jsxs("a",{ref:d===0?w:void 0,href:`#${l.id}`,"aria-current":s?"location":void 0,onClick:u=>k(u,`#${l.id}`,!0),className:`flex items-center justify-between py-3.5 border-b border-[var(--line-hair)] no-underline min-h-[48px] transition-colors ${s?"border-b-[var(--accent-solar)]":""}`,children:[e.jsxs("div",{className:"flex items-baseline gap-4",children:[e.jsx("span",{className:"font-telemetry text-xs text-[var(--accent-solar)]",children:l.index}),e.jsx("span",{className:`font-editorial text-2xl ${s?"text-[var(--ink-primary)]":"text-[var(--ink-secondary)]"}`,children:l.navLabel}),e.jsx("span",{className:"font-telemetry text-[0.75rem] tracking-[0.1em] uppercase text-[var(--ink-muted)]",children:l.hudLabel})]}),e.jsx(ge,{className:`w-4 h-4 ${s?"text-[var(--accent-solar)]":"text-[var(--ink-muted)]"}`,"aria-hidden":"true"})]},l.id)})}),e.jsx("div",{className:"pt-6 border-t border-[var(--line-hair)] flex flex-col gap-3",children:e.jsxs("a",{href:"/Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"cta-primary w-full justify-between",children:[e.jsx("span",{children:"Download Resume (PDF)"}),e.jsx(ge,{className:"w-4 h-4","aria-hidden":"true"})]})})]})]})}function Wr(){const{stages:a,activeStage:t,activeStageMeta:n,navigateTo:o}=ye();return e.jsxs("aside",{"aria-label":"Orbital stage progress",className:"hidden xl:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 select-none",children:[e.jsxs("div",{className:"font-telemetry text-[0.75rem] tracking-[0.14em] uppercase text-[var(--ink-muted)] flex items-center gap-1","data-testid":"hud-stage-counter",children:[e.jsx("span",{className:"text-[var(--accent-solar)]",children:n.index}),e.jsx("span",{children:"/"}),e.jsx("span",{children:"07"})]}),e.jsx("nav",{"aria-label":"Jump to orbital stage",className:"flex flex-col items-end gap-1",children:a.map(i=>{const m=i.stageIndex===t;return e.jsxs("button",{type:"button",onClick:()=>o(i.id),"aria-label":`Jump to stage ${i.index}: ${i.hudLabel}`,"aria-current":m?"step":void 0,className:"group relative flex items-center justify-end py-1.5 pl-4 min-h-[28px] cursor-pointer",children:[e.jsx("span",{className:`pointer-events-none mr-3 font-telemetry text-[0.75rem] tracking-[0.1em] uppercase transition-opacity duration-200 ${m?"opacity-95 text-[var(--accent-solar)]":"opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 text-[var(--ink-muted)]"}`,children:i.hudLabel}),e.jsx("span",{"aria-hidden":"true",className:`block h-[1px] transition-all duration-300 ${m?"w-6 bg-[var(--accent-solar)]":"w-2.5 bg-[var(--line-strong)] group-hover:w-5 group-hover:bg-[var(--ink-secondary)]"}`})]},i.id)})})]})}const _r=[{label:"LinkedIn",href:"https://linkedin.com/in/himanshsharmaa"},{label:"GitHub",href:"https://github.com/himanshsharmaa"}],$r=[{index:"01",value:"20%",label:"Faster YOLOv8 Inference",context:"Astor AI"},{index:"02",value:"<200ms",label:"Multimodal Voice Latency",context:"Aura"},{index:"03",value:"35%",label:"Faster Query Resolution",context:"IBM Granite · simulated"},{index:"04",value:"70%",label:"Admin Efficiency Gain",context:"Examify"}],ve={whatsapp:"https://wa.me/917678609018?text=Hi%20Himansh%2C%20I%20came%20from%20your%20developer%20portfolio%20and%20would%20like%20to%20get%20in%20touch.",linkedin:"https://linkedin.com/in/himanshsharmaa",github:"https://github.com/himanshsharmaa",email:"himanshsharma046@gmail.com",phone:"+91 7678609018"};Ut.map(a=>({label:a.navLabel,href:`#${a.id}`,stageIndex:a.stageIndex}));function Ee({stageId:a,className:t="mb-4"}){const{activeStage:n}=ye(),o=Qa[a],i=n===o.stageIndex;return e.jsx("p",{"data-stage-eyebrow":o.id,"data-stage-active":i?"true":"false",className:`stage-eyebrow ${i?"stage-eyebrow-active":""} ${t}`,children:e.jsx("span",{children:o.eyebrow})})}function Hr(){const{navigateTo:a}=ye();return e.jsxs("section",{id:"intro","aria-labelledby":"hero-heading",className:"relative z-10 min-h-[100svh] flex flex-col justify-between pt-20 pb-7 sm:pt-32 sm:pb-12",children:[e.jsx("div",{className:"orbital-frame my-auto",children:e.jsxs("div",{className:"max-w-2xl xl:max-w-3xl hero-copy-scrim rounded-sm py-2 sm:py-4 pr-3",children:[e.jsx("div",{"data-hero-enter":!0,children:e.jsx(Ee,{stageId:"intro",className:"mb-4 sm:mb-6"})}),e.jsxs("h1",{id:"hero-heading","data-hero-enter":!0,className:"font-editorial text-[length:var(--text-hero)] leading-[0.98] text-[var(--ink-primary)]",children:[e.jsx("span",{className:"block",children:"Himansh Sharma"}),e.jsxs("span",{className:"block mt-1.5 text-[0.82em] leading-[1.03] text-[var(--ink-primary)]",children:["Building ",e.jsx("em",{className:"font-editorial-italic text-[var(--accent-solar)]",children:"applied AI"})," systems."]})]}),e.jsx("p",{"data-hero-enter":!0,className:"mt-5 sm:mt-7 max-w-[54ch] text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.6]",children:"Focused on real-time computer vision, low-latency voice agents, RAG pipelines, and full-stack software engineered for production clarity."}),e.jsxs("div",{"data-hero-enter":!0,className:"mt-6 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4",children:[e.jsxs("a",{href:"#projects",onClick:t=>{t.preventDefault(),a("projects")},className:"cta-primary",children:[e.jsx("span",{children:"Enter Orbital Archive"}),e.jsx(Lr,{className:"w-4 h-4","aria-hidden":"true"})]}),e.jsxs("a",{href:"/Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"cta-secondary",children:[e.jsx("span",{children:"Download Resume"}),e.jsx(ge,{className:"w-4 h-4","aria-hidden":"true"})]}),e.jsxs("div",{className:"flex items-center gap-4 sm:gap-5 pl-1 sm:pl-3 text-[0.875rem] text-[var(--ink-muted)]",children:[_r.map(t=>e.jsxs("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx("span",{children:t.label}),e.jsx(ge,{className:"w-3.5 h-3.5","aria-hidden":"true"})]},t.label)),e.jsxs("a",{href:`mailto:${ve.email}`,className:"inline-flex items-center gap-1.5 min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx(na,{className:"w-3.5 h-3.5","aria-hidden":"true"}),e.jsx("span",{className:"hidden sm:inline",children:"Email"})]})]})]})]})}),e.jsx("div",{className:"relative mt-6 sm:mt-14 hero-metrics-scrim",children:e.jsx("div",{className:"orbital-frame",children:e.jsx("div",{className:"hairline-t pt-4 sm:pt-6 pb-2 grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-3.5 sm:gap-y-6",children:$r.map(t=>e.jsxs("div",{"data-hero-enter":!0,className:"flex flex-col gap-0.5 sm:gap-1",children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"font-editorial text-xl sm:text-3xl text-[var(--ink-primary)] tracking-tight",children:t.value}),e.jsx("span",{className:"font-telemetry text-[0.75rem] tracking-[0.12em] text-[var(--ink-muted)]",children:t.index})]}),e.jsx("p",{className:"text-[0.82rem] sm:text-[0.875rem] text-[var(--ink-secondary)] font-medium leading-snug",children:t.label}),e.jsx("span",{className:"font-telemetry text-[0.75rem] text-[var(--ink-muted)]",children:t.context})]},t.index))})})})]})}const Yr=[{index:"01",domain:"Computer Vision & Edge Inference",summary:"Fine-tuning YOLOv8 and OpenCV pipelines across thousands of annotated frames to lower latency while raising detection precision.",proof:"Astor AI · +20% inference speed across 5,000+ images"},{index:"02",domain:"Voice Agents & Applied LLM Workflows",summary:"Orchestrating Whisper STT, Llama 2, IBM Granite, and Edge-TTS with parallel affect signals for sub-200ms interactive voice loops.",proof:"Aura (<200ms loop) · IBM Granite (35% faster simulated resolution)"},{index:"03",domain:"Full-Stack & Spatial Web Architecture",summary:"Connecting Python FastAPI, SQLite/MySQL schemas, and RBAC portals with responsive Three.js/WebGL frontends designed from first principles.",proof:"Keplor Tech · Examify (+70% admin result-processing gain)"}];function Ur(){return e.jsx("section",{id:"about","aria-labelledby":"about-heading",className:"relative z-10 py-24 sm:py-32",children:e.jsx("div",{className:"orbital-frame",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 hero-copy-scrim rounded-sm py-2 pr-3","data-reveal":!0,children:[e.jsx(Ee,{stageId:"about",className:"mb-5"}),e.jsx("h2",{id:"about-heading",className:"font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]",children:"Engineering clarity from model weights to deployed interfaces."}),e.jsxs("p",{className:"mt-6 text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.7] max-w-[50ch]",children:["I work across the practical gap between model research and user-facing software. Across internships at"," ",e.jsx("span",{className:"text-[var(--ink-primary)] font-medium",children:"Astor AI"}),","," ",e.jsx("span",{className:"text-[var(--ink-primary)] font-medium",children:"Keplor Tech"}),", and"," ",e.jsx("span",{className:"text-[var(--ink-primary)] font-medium",children:"IBM / Edunet Foundation"}),", I have tuned real-time vision pipelines, shipped FastAPI inference APIs, and led WebGL frontend execution."]}),e.jsxs("div",{className:"mt-8 pt-6 hairline-t grid grid-cols-2 gap-6 text-[0.875rem]",children:[e.jsxs("div",{children:[e.jsx("span",{className:"block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]",children:"Education"}),e.jsx("span",{className:"mt-1 block text-[var(--ink-primary)] font-medium",children:"B.Tech CSE · IKGPTU"}),e.jsx("span",{className:"block text-[var(--ink-muted)] text-xs",children:"Expected June 2027"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]",children:"Focus Domain"}),e.jsx("span",{className:"mt-1 block text-[var(--ink-primary)] font-medium",children:"AI Systems & CV"}),e.jsx("span",{className:"block text-[var(--ink-muted)] text-xs",children:"Hybrid / Remote Ready"})]})]})]}),e.jsx("div",{className:"lg:col-span-7 flex flex-col","data-reveal-group":!0,children:Yr.map((a,t)=>e.jsxs("article",{"data-reveal-item":!0,className:`py-7 ${t===0?"hairline-t":""} hairline-b grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline`,children:[e.jsx("div",{className:"sm:col-span-2",children:e.jsx("span",{className:"font-telemetry text-xs tracking-[0.14em] text-[var(--accent-solar)]",children:a.index})}),e.jsxs("div",{className:"sm:col-span-10",children:[e.jsx("h3",{className:"font-editorial text-[length:var(--text-h3)] text-[var(--ink-primary)]",children:a.domain}),e.jsx("p",{className:"mt-2.5 text-[0.95rem] text-[var(--ink-secondary)] leading-[1.65] max-w-[56ch]",children:a.summary}),e.jsx("p",{className:"mt-3 font-telemetry text-[0.75rem] text-[var(--accent-ion)]",children:a.proof})]})]},a.index))})]})})})}const qr=[{id:"all",label:"All Archive"},{id:"ai-cv",label:"AI & Computer Vision"},{id:"systems",label:"Agents & NLP"},{id:"fullstack",label:"Full-Stack Web"}],Xe=[{id:"aura",code:"ORB-01",category:"ai-cv",categoryLabel:"AI & Computer Vision",year:"2026",title:"Aura",subtitle:"Voice-Based Multimodal AI Companion",problem:"Sequential speech-to-text, LLM reasoning, and speech synthesis add turn-taking lag while discarding visual affect cues.",solution:"Coordinated Whisper STT and Edge-TTS with parallel OpenCV and DeepFace emotion inference feeding context-aware Llama 2 prompts.",description:"Built a low-latency multimodal AI assistant integrating Whisper STT, Llama 2, and Edge-TTS alongside parallel OpenCV/DeepFace facial-emotion recognition for context-aware responses with sub-200ms latency.",impact:"Sub-200ms Latency",stack:["Python","Whisper","Llama 2","Edge-TTS","OpenCV","DeepFace"],githubUrl:null,demoUrl:null,architectureNodes:["Audio Capture -> Whisper STT","Parallel Vision Frame -> OpenCV + DeepFace","Emotion-Conditioned Context -> Llama 2","Streaming Prosody Output -> Edge-TTS (<200ms)"]},{id:"ghost",code:"ORB-02",category:"systems",categoryLabel:"Autonomous Audit Agent",year:"2026",title:"Ghost Data Deletion Audit Agent",subtitle:"Autonomous Compliance Verification Agent",problem:"Manual erasure checks across related SQL tables and log exports risk missed foreign-key residue and compliance blind spots.",solution:"Automated relational SQLite dependency traversal paired with Pandas log scanning to emit deterministic audit verification reports.",description:"Developed an autonomous data deletion compliance agent to trace and validate record removal across multi-table SQL schemas and system logs, generating automated audit verification reports. Benchmarked against multi-stage compliance test suites during Orchestrate'26 (24-hour national AI hackathon).",impact:"Orchestrate'26 National Competitor",stack:["Python","SQLite","Pandas","Automated Log & Schema Parsing"],githubUrl:null,demoUrl:null,architectureNodes:["Deletion Request Trigger + Entity Key","Foreign-Key Dependency Traversal (SQLite)","System Log & Orphan Residue Sweep (Pandas)","Deterministic Verification Ledger & Report"]},{id:"sentimentai",code:"ORB-03",category:"systems",categoryLabel:"NLP Analytics Pipeline",year:"2025",title:"SentimentAI",subtitle:"Full-Stack NLP Analytics Platform",problem:"Rule-only lexicons miss contextual phrasing while standalone notebooks lack persistent API inference and trend history.",solution:"Paired DistilBERT contextual classification with VADER lexicon scoring behind async FastAPI routes and SQLite persistence.",description:"Engineered an end-to-end sentiment analysis web application combining transformer-based DistilBERT and VADER NLP pipelines with FastAPI REST endpoints and SQLite persistence for real-time text scoring.",impact:"Real-Time Dual NLP Pipeline",stack:["Python","FastAPI","DistilBERT","VADER","SQLite","JavaScript"],githubUrl:"https://github.com/himanshsharmaa/SentimentAI",demoUrl:null,architectureNodes:["Text Normalization & Tokenization","Dual Scoring: DistilBERT Context + VADER Lexicon","FastAPI Async Inference Router","SQLite History & Live Trend Persistence"]},{id:"examify",code:"ORB-04",category:"fullstack",categoryLabel:"Full-Stack Assessment System",year:"2025",title:"Examify",subtitle:"Full-Stack Online Examination Portal",problem:"Manual test coordination and physical grading delay results while complicating role isolation across admins, proctors, and students.",solution:"Engineered a PHP and MySQL examination portal with role-based access control, timed exam state, and automated score computation.",description:"Engineered a scalable examination platform with secure role-based access control (RBAC) and automated evaluation pipelines, increasing administrative result-processing efficiency by 70%.",impact:"+70% Admin Efficiency",stack:["PHP","JavaScript","MySQL","Tailwind CSS"],githubUrl:"https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify",demoUrl:null,imageSrc:"/images/project/Examify.png",architectureNodes:["Role-Based Auth: Admin, Proctor & Candidate","Timed Assessment State & Anti-Replay Checks","Automated Result Grading Engine (PHP + MySQL)","Instant Exportable Marksheet & Cohort Analytics"]}];function Xr({project:a}){return a.imageSrc?e.jsxs("figure",{className:"relative w-full aspect-[16/9] bg-[#13262F] border border-[var(--line-hair)] overflow-hidden group",children:[e.jsx("img",{src:a.imageSrc,alt:`${a.title}: ${a.subtitle} interface screen capture`,className:"w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]",loading:"lazy"}),e.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05070B]/90 via-[#05070B]/45 to-transparent"}),e.jsxs("figcaption",{className:"absolute bottom-2.5 left-4 right-4 flex items-center justify-between font-telemetry text-[0.75rem] tracking-[0.1em] uppercase text-[var(--ink-secondary)]",children:[e.jsx("span",{children:"Verified Production Capture"}),e.jsx("span",{className:"text-[var(--accent-solar)]",children:a.code})]})]}):e.jsxs("div",{className:"relative w-full aspect-[16/10] bg-[#070B12] border border-[var(--line-hair)] overflow-hidden p-5 sm:p-7 flex flex-col justify-between","aria-label":`${a.title} system architecture diagram`,children:[e.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 640 400",className:"w-full h-full block",preserveAspectRatio:"xMidYMid meet",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`lineGrad-${a.id}`,x1:"0",y1:"0",x2:"1",y2:"0",children:[e.jsx("stop",{offset:"0%",stopColor:"#84CEEE",stopOpacity:"0.25"}),e.jsx("stop",{offset:"50%",stopColor:"#D4AF7A",stopOpacity:"0.85"}),e.jsx("stop",{offset:"100%",stopColor:"#84CEEE",stopOpacity:"0.35"})]}),e.jsxs("radialGradient",{id:`halo-${a.id}`,cx:"50%",cy:"50%",r:"50%",children:[e.jsx("stop",{offset:"0%",stopColor:"#D4AF7A",stopOpacity:"0.16"}),e.jsx("stop",{offset:"100%",stopColor:"#05070B",stopOpacity:"0"})]})]}),e.jsx("circle",{cx:"320",cy:"200",r:"158",fill:"none",stroke:"rgba(218,229,240,0.08)",strokeDasharray:"3 6"}),e.jsx("circle",{cx:"320",cy:"200",r:"102",fill:"none",stroke:"rgba(212,175,122,0.12)"}),e.jsx("line",{x1:"36",y1:"200",x2:"604",y2:"200",stroke:"rgba(218,229,240,0.08)"}),e.jsx("circle",{cx:"320",cy:"200",r:"95",fill:`url(#halo-${a.id})`}),a.id==="aura"&&e.jsxs("g",{children:[e.jsx("path",{d:"M 96 118 C 190 118, 225 180, 292 192",fill:"none",stroke:`url(#lineGrad-${a.id})`,strokeWidth:"1.5"}),e.jsx("path",{d:"M 96 282 C 190 282, 225 220, 292 208",fill:"none",stroke:"#84CEEE",strokeOpacity:"0.65",strokeWidth:"1.5"}),e.jsx("path",{d:"M 358 200 C 425 200, 465 200, 534 200",fill:"none",stroke:"#D4AF7A",strokeWidth:"1.75"}),e.jsxs("g",{transform:"translate(52, 96)",children:[e.jsx("rect",{width:"128",height:"44",rx:"2",fill:"#0B111C",stroke:"rgba(132,206,238,0.45)"}),e.jsx("text",{x:"12",y:"19",fill:"#84CEEE",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"AUDIO STREAM"}),e.jsx("text",{x:"12",y:"34",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"Whisper STT"})]}),e.jsxs("g",{transform:"translate(52, 260)",children:[e.jsx("rect",{width:"128",height:"44",rx:"2",fill:"#0B111C",stroke:"rgba(132,206,238,0.45)"}),e.jsx("text",{x:"12",y:"19",fill:"#84CEEE",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"VISION AFFECT"}),e.jsx("text",{x:"12",y:"34",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"OpenCV / DeepFace"})]}),e.jsxs("g",{transform:"translate(262, 168)",children:[e.jsx("rect",{width:"116",height:"64",rx:"2",fill:"#101826",stroke:"#D4AF7A"}),e.jsx("text",{x:"14",y:"25",fill:"#D4AF7A",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"REASONING"}),e.jsx("text",{x:"14",y:"45",fill:"#F3F6FA",fontSize:"14",fontFamily:"Zodiak, serif",children:"Llama 2 Context"})]}),e.jsxs("g",{transform:"translate(466, 174)",children:[e.jsx("rect",{width:"124",height:"52",rx:"2",fill:"#0B111C",stroke:"rgba(212,175,122,0.55)"}),e.jsx("text",{x:"12",y:"21",fill:"#D4AF7A",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"<200MS VOICE"}),e.jsx("text",{x:"12",y:"39",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"Edge-TTS Out"})]})]}),a.id==="ghost"&&e.jsxs("g",{children:[e.jsx("path",{d:"M 140 120 L 260 120 L 320 180 L 430 180",fill:"none",stroke:"#84CEEE",strokeOpacity:"0.65",strokeWidth:"1.5"}),e.jsx("path",{d:"M 140 280 L 260 280 L 320 220 L 430 220",fill:"none",stroke:"#D4AF7A",strokeWidth:"1.5"}),e.jsxs("g",{transform:"translate(44, 96)",children:[e.jsx("rect",{width:"136",height:"48",rx:"2",fill:"#0B111C",stroke:"rgba(132,206,238,0.45)"}),e.jsx("text",{x:"12",y:"20",fill:"#84CEEE",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"SCHEMA TRACE"}),e.jsx("text",{x:"12",y:"36",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"SQLite FK Graph"})]}),e.jsxs("g",{transform:"translate(44, 256)",children:[e.jsx("rect",{width:"136",height:"48",rx:"2",fill:"#0B111C",stroke:"rgba(212,175,122,0.45)"}),e.jsx("text",{x:"12",y:"20",fill:"#D4AF7A",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"LOG PARSER"}),e.jsx("text",{x:"12",y:"36",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"Pandas Residue Scan"})]}),e.jsxs("g",{transform:"translate(244, 170)",children:[e.jsx("rect",{width:"144",height:"60",rx:"2",fill:"#101826",stroke:"#D4AF7A"}),e.jsx("text",{x:"14",y:"24",fill:"#D4AF7A",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"AUDIT AGENT"}),e.jsx("text",{x:"14",y:"43",fill:"#F3F6FA",fontSize:"13",fontFamily:"Zodiak, serif",children:"Deletion Verifier"})]}),e.jsxs("g",{transform:"translate(454, 170)",children:[e.jsx("rect",{width:"140",height:"60",rx:"2",fill:"#0B111C",stroke:"rgba(218,229,240,0.35)"}),e.jsx("text",{x:"12",y:"24",fill:"#B2C0CE",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"ORCHESTRATE'26"}),e.jsx("text",{x:"12",y:"43",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"Compliance Report"})]})]}),a.id==="sentimentai"&&e.jsxs("g",{children:[e.jsx("path",{d:"M 164 200 L 236 132 L 380 132 L 456 200",fill:"none",stroke:"#84CEEE",strokeOpacity:"0.65",strokeWidth:"1.5"}),e.jsx("path",{d:"M 164 200 L 236 268 L 380 268 L 456 200",fill:"none",stroke:"#D4AF7A",strokeWidth:"1.5"}),e.jsxs("g",{transform:"translate(44, 174)",children:[e.jsx("rect",{width:"122",height:"52",rx:"2",fill:"#0B111C",stroke:"rgba(218,229,240,0.35)"}),e.jsx("text",{x:"12",y:"21",fill:"#8D9FB0",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"INGEST"}),e.jsx("text",{x:"12",y:"38",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"Text Payload"})]}),e.jsxs("g",{transform:"translate(236, 104)",children:[e.jsx("rect",{width:"150",height:"54",rx:"2",fill:"#101826",stroke:"rgba(132,206,238,0.5)"}),e.jsx("text",{x:"12",y:"22",fill:"#84CEEE",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"TRANSFORMER"}),e.jsx("text",{x:"12",y:"40",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"DistilBERT Context"})]}),e.jsxs("g",{transform:"translate(236, 240)",children:[e.jsx("rect",{width:"150",height:"54",rx:"2",fill:"#101826",stroke:"rgba(212,175,122,0.55)"}),e.jsx("text",{x:"12",y:"22",fill:"#D4AF7A",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"LEXICON"}),e.jsx("text",{x:"12",y:"40",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"VADER Polarity"})]}),e.jsxs("g",{transform:"translate(456, 172)",children:[e.jsx("rect",{width:"140",height:"56",rx:"2",fill:"#0B111C",stroke:"#D4AF7A"}),e.jsx("text",{x:"12",y:"22",fill:"#D4AF7A",fontSize:"10",fontFamily:"IBM Plex Mono, monospace",children:"FASTAPI + DB"}),e.jsx("text",{x:"12",y:"40",fill:"#F3F6FA",fontSize:"12",fontFamily:"Switzer, sans-serif",children:"SQLite Scoring"})]})]})]}),e.jsxs("div",{className:"pt-3 border-t border-[var(--line-hair)] flex items-center justify-between font-telemetry text-[0.75rem] tracking-[0.1em] uppercase text-[var(--ink-muted)]",children:[e.jsx("span",{children:"System Architecture Schematic"}),e.jsx("span",{className:"text-[var(--accent-solar)]",children:a.code})]})]})}function Zr(){const{activeProjectId:a,setActiveProjectId:t,reducedMotion:n}=ye(),[o,i]=c.useState("all"),[m,b]=c.useState(!1),T=c.useRef(null),w=c.useRef(!1);c.useEffect(()=>{if(!w.current){w.current=!0;return}const s=T.current;!s||n||O.fromTo(s,{opacity:.12,y:12},{opacity:1,y:0,duration:.42,ease:"power3.out",clearProps:"transform,opacity"})},[a,n]);const h=c.useMemo(()=>o==="all"?Xe:Xe.filter(s=>s.category===o),[o]),p=c.useMemo(()=>{const s=h.findIndex(u=>u.id===a);return s>=0?s:0},[h,a]),v=h[p]??Xe[0],k=s=>{i(s);const u=s==="all"?Xe:Xe.filter(f=>f.category===s);u.length>0&&!u.some(f=>f.id===a)&&t(u[0].id),b(!1)},l=s=>{if(h.length<=1)return;const u=(p+s+h.length)%h.length;t(h[u].id),b(!1)},d=["lg:translate-y-2","lg:translate-y-0","lg:translate-y-0","lg:translate-y-2"];return e.jsx("section",{id:"projects","aria-labelledby":"projects-heading",className:"relative z-10 py-24 sm:py-32",children:e.jsxs("div",{className:"orbital-frame",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 hairline-b","data-reveal":!0,children:[e.jsxs("div",{children:[e.jsx(Ee,{stageId:"projects",className:"mb-4"}),e.jsx("h2",{id:"projects-heading",className:"font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]",children:"Selected Systems"})]}),e.jsx("div",{role:"tablist","aria-label":"Filter projects by engineering category",className:"flex flex-wrap items-center gap-2 sm:gap-5",children:qr.map(s=>{const u=o===s.id;return e.jsxs("button",{role:"tab",type:"button","aria-selected":u,onClick:()=>k(s.id),className:`relative min-h-[44px] px-2 text-[0.875rem] cursor-pointer ${u?"text-[var(--accent-solar)] font-medium":"text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"}`,children:[s.label,e.jsx("span",{"aria-hidden":"true",className:`absolute left-2 right-2 bottom-2 h-[1px] bg-[var(--accent-solar)] transition-transform duration-300 origin-left ${u?"scale-x-100":"scale-x-0"}`})]},s.id)})})]}),e.jsxs("div",{className:"relative pt-6 pb-8 hairline-b",children:[e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 1200 64",preserveAspectRatio:"none",className:"hidden lg:block w-full h-14 pointer-events-none",children:e.jsx("path",{d:"M 20 52 Q 600 -10 1180 52",fill:"none",stroke:"rgba(218, 229, 240, 0.18)",strokeWidth:"1"})}),e.jsx("div",{"data-reveal-group":!0,className:"relative lg:-mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch",onKeyDown:s=>{s.key==="ArrowRight"?(s.preventDefault(),l(1)):s.key==="ArrowLeft"&&(s.preventDefault(),l(-1))},children:h.map((s,u)=>{const f=s.id===v.id;return e.jsxs("button",{type:"button","data-reveal-item":!0,onClick:()=>{t(s.id),b(!1)},"aria-current":f?"true":void 0,className:`group flex flex-col justify-between text-left py-3 px-1.5 min-h-[96px] border-b transition-all duration-300 cursor-pointer ${d[u%d.length]} ${f?"border-[var(--accent-solar)] opacity-100":"border-[var(--line-hair)] opacity-70 hover:opacity-100 hover:border-[var(--line-strong)]"}`,children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between font-telemetry text-[0.75rem] tracking-[0.12em] uppercase",children:[e.jsxs("span",{className:"inline-flex items-center gap-2",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full transition-colors ${f?"bg-[var(--accent-solar)] shadow-[0_0_8px_rgba(212,175,122,0.85)]":"bg-[var(--line-strong)] group-hover:bg-[var(--ink-secondary)]"}`}),e.jsx("span",{className:f?"text-[var(--accent-solar)]":"text-[var(--ink-muted)]",children:s.code})]}),e.jsx("span",{className:"text-[var(--ink-muted)]",children:s.year})]}),e.jsx("div",{className:"mt-2 font-editorial text-[1.15rem] xl:text-[1.22rem] leading-[1.24] text-[var(--ink-primary)] group-hover:text-[var(--accent-solar)]",children:s.title})]}),e.jsx("div",{className:"mt-2 text-xs leading-snug text-[var(--ink-muted)]",children:s.impact})]},s.id)})})]}),e.jsxs("div",{ref:T,className:"pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start",children:[e.jsxs("div",{className:"lg:col-span-7",children:[e.jsx("div",{"data-parallax":!0,children:e.jsx(Xr,{project:v})}),e.jsxs("div",{className:"mt-4 flex items-center justify-between",children:[e.jsxs("span",{className:"font-telemetry text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]",children:["Archive Item ",String(p+1).padStart(2,"0")," /"," ",String(h.length).padStart(2,"0")]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>l(-1),"aria-label":"Previous project in orbital archive",className:"inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[var(--line-hair)] text-[var(--ink-secondary)] hover:border-[var(--accent-solar)] hover:text-[var(--accent-solar)] cursor-pointer",children:e.jsx(zr,{className:"w-4 h-4","aria-hidden":"true"})}),e.jsx("button",{type:"button",onClick:()=>l(1),"aria-label":"Next project in orbital archive",className:"inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[var(--line-hair)] text-[var(--ink-secondary)] hover:border-[var(--accent-solar)] hover:text-[var(--accent-solar)] cursor-pointer",children:e.jsx(Ir,{className:"w-4 h-4","aria-hidden":"true"})})]})]})]}),e.jsxs("div",{className:"lg:col-span-5 orbital-plate rounded-sm p-6 sm:p-7 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3 font-telemetry text-xs tracking-[0.12em] uppercase text-[var(--accent-solar)]",children:[e.jsx("span",{children:v.code}),e.jsx("span",{className:"text-[var(--ink-muted)]",children:"·"}),e.jsx("span",{className:"text-[var(--ink-muted)]",children:v.categoryLabel})]}),e.jsx("h3",{className:"mt-3 font-editorial text-3xl sm:text-4xl text-[var(--ink-primary)] leading-tight",children:v.title}),e.jsx("p",{className:"mt-1.5 text-[0.95rem] text-[var(--ink-muted)]",children:v.subtitle}),e.jsx("p",{className:"mt-4 text-[0.95rem] text-[var(--ink-secondary)] leading-[1.65]",children:v.description}),e.jsxs("dl",{className:"mt-5 pt-4 hairline-t space-y-3.5 text-[0.9rem]",children:[e.jsxs("div",{children:[e.jsx("dt",{className:"font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--accent-ion)]",children:"Problem"}),e.jsx("dd",{className:"mt-1 text-[var(--ink-secondary)] leading-[1.55]",children:v.problem})]}),e.jsxs("div",{className:"pt-3 hairline-t",children:[e.jsx("dt",{className:"font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--accent-solar)]",children:"Solution"}),e.jsx("dd",{className:"mt-1 text-[var(--ink-secondary)] leading-[1.55]",children:v.solution})]})]}),e.jsxs("div",{className:"mt-5 pt-4 hairline-t flex items-baseline justify-between gap-4",children:[e.jsx("span",{className:"font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]",children:"Verified Outcome"}),e.jsx("span",{className:"text-sm font-medium text-[var(--accent-solar)] text-right",children:v.impact})]}),e.jsxs("div",{className:"mt-4 pt-4 hairline-t",children:[e.jsx("span",{className:"block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2",children:"Technologies"}),e.jsx("p",{className:"text-[0.9rem] text-[var(--ink-primary)] leading-relaxed",children:v.stack.join(" · ")})]}),e.jsxs("div",{className:"mt-4 pt-4 hairline-t",children:[e.jsxs("button",{type:"button",onClick:()=>b(s=>!s),"aria-expanded":m,className:"flex w-full items-center justify-between min-h-[44px] text-left text-sm text-[var(--ink-primary)] hover:text-[var(--accent-solar)] cursor-pointer",children:[e.jsx("span",{className:"font-medium",children:"Technical Architecture · Pipeline Layers"}),e.jsx(Er,{className:`w-4 h-4 transition-transform duration-300 ${m?"rotate-180":""}`,"aria-hidden":"true"})]}),m&&e.jsx("ol",{className:"mt-2.5 space-y-2 pb-2 pl-0 list-none",children:v.architectureNodes.map((s,u)=>e.jsxs("li",{className:"flex items-baseline gap-3 text-sm text-[var(--ink-secondary)]",children:[e.jsxs("span",{className:"font-telemetry text-xs text-[var(--accent-ion)]",children:["0",u+1]}),e.jsx("span",{children:s})]},s))})]})]}),v.githubUrl?e.jsx("div",{className:"mt-6 pt-4 hairline-t",children:e.jsxs("a",{href:v.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"cta-secondary w-full sm:w-auto justify-between",children:[e.jsx("span",{children:"Inspect Source on GitHub"}),e.jsx(ge,{className:"w-4 h-4","aria-hidden":"true"})]})}):e.jsxs("div",{className:"mt-6 pt-4 hairline-t flex items-center justify-between text-xs font-telemetry text-[var(--ink-muted)]",children:[e.jsx("span",{children:"Links & Repository"}),e.jsx("span",{children:"Available on Technical Walkthrough"})]})]})]},v.id)]})})}const Pt=[{id:"experience",label:"Experience",items:[{year:"Feb 2026 – Jul 2026 | Hybrid",title:"AI/ML Intern",company:"Astor AI",bullets:["Engineered real-time object detection pipelines for U.N.C.L.E. Software by fine-tuning YOLOv8 models across 5,000+ annotated images, accelerating inference speed by 20% and improving video stream evaluation metrics (mAP).","Deployed production computer vision workflows within an Agile SDLC using Python, OpenCV, and TensorFlow to reliably detect traffic vulnerabilities and vulnerable road users."]},{year:"Aug 2025 – Jan 2026 | Remote",title:"AI Software Developer Intern",company:"Keplor Tech",bullets:["Architected and deployed full-stack web applications and automated AI inference workflows using Python, FastAPI, and React.js, owning database schema design, REST API development, and cloud deployment.","Engineered high-performance frontend interfaces integrating 3D WebGL/Three.js rendering and asynchronous API pipelines to optimize load latency and user conversion metrics."]},{year:"Jul 2025 – Aug 2025 | Virtual",title:"AI & Cloud Intern",company:"IBM / Edunet Foundation",bullets:["Architected and deployed a Digital Financial Literacy AI Agent using IBM Granite and IBM Cloud, managing domain-specific prompt engineering, NLP pipeline optimization, and production cloud hosting.","Engineered interactive conversational workflows for real-time financial education, reducing simulated query resolution time by 35%."]},{year:"May 2025 – May 2026 | Full-Time (On-Campus)",title:"Media Team Head",company:"GeeksforGeeks Student Chapter (IKGPTU)",bullets:["Led technical outreach and motion-graphics production for university tech symposiums, growing organic social engagement by 45% and driving 500+ student registrations across 3 campus hackathons."]}]},{id:"education",label:"Education",items:[{year:"Expected June 2027",title:"B.Tech, Computer Science & Engineering",company:"Punjab Technical University (Main Campus)",bullets:["Jalandhar, Punjab"]},{year:"2021 – 2024",title:"Diploma, Computer Science & Engineering",company:"Government Polytechnic, Nilokheri",bullets:["Karnal, Haryana"]}]},{id:"certifications",label:"Hackathons & Certifications",items:[{year:"Oct 2026",title:"Orchestrate'26 (AI Hackathon) · National Competitor",company:"",bullets:["Architected autonomous backend verification workflows for Ghost Data Deletion Audit and benchmarked agent reliability against multi-stage compliance test suites in a 24-hour national sprint."]},{year:"Jul 2025",title:"Artificial Intelligence: GenAI, RAG, LangChain & LLMs",company:"IBM",bullets:[]},{year:"Jul 2025",title:"Cloud Fundamentals: Cloud, Deployment Models & IBM Cloud Services",company:"IBM",bullets:[]},{year:"Feb 2024",title:"Machine Learning Foundations",company:"Amazon Web Services (AWS)",bullets:[]},{year:"Jan 2023",title:"Programming in C and Python",company:"Delhi Institute of Computer Science (DICS)",bullets:[]}]}];function Qr(){const a=Pt.find(i=>i.id==="experience"),t=Pt.find(i=>i.id==="education"),n=(a==null?void 0:a.items)??[],o=(t==null?void 0:t.items)??[];return e.jsx("section",{id:"experience","aria-labelledby":"experience-heading",className:"relative z-10 py-24 sm:py-32",children:e.jsx("div",{className:"orbital-frame",children:e.jsxs("div",{className:"max-w-2xl lg:max-w-[42rem] hero-copy-scrim rounded-sm py-2 pr-3","data-reveal":!0,children:[e.jsx(Ee,{stageId:"experience",className:"mb-4"}),e.jsx("h2",{id:"experience-heading",className:"font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]",children:"Experience & Academic Foundations"}),e.jsx("p",{className:"mt-4 text-[length:var(--text-body)] text-[var(--ink-secondary)] max-w-[54ch]",children:"Production ML deployments, AI workflow engineering, and technical leadership across industry and campus teams."}),e.jsxs("div",{className:"mt-12",children:[e.jsx("h3",{className:"font-telemetry text-xs tracking-[0.14em] uppercase text-[var(--accent-solar)] mb-4",children:"Industry & Leadership"}),e.jsx("div",{className:"hairline-t","data-reveal-group":!0,children:n.map(i=>e.jsxs("article",{"data-reveal-item":!0,className:"py-7 hairline-b grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors duration-200 hover:bg-[#080D15]/70 md:-mx-4 md:px-4",children:[e.jsx("div",{className:"md:col-span-4",children:e.jsx("p",{className:"font-telemetry text-[0.78rem] text-[var(--ink-muted)] leading-relaxed",children:i.year})}),e.jsxs("div",{className:"md:col-span-8",children:[e.jsxs("div",{className:"flex flex-wrap items-baseline gap-x-2.5 gap-y-1",children:[e.jsx("h4",{className:"font-editorial text-xl text-[var(--ink-primary)]",children:i.title}),e.jsx("span",{className:"text-[var(--ink-muted)]","aria-hidden":"true",children:"·"}),e.jsx("span",{className:"text-[0.95rem] font-medium text-[var(--accent-solar)]",children:i.company})]}),i.bullets.length>0&&e.jsx("ul",{className:"mt-3 space-y-2.5 list-none pl-0",children:i.bullets.map(m=>e.jsxs("li",{className:"relative pl-4 text-[0.93rem] text-[var(--ink-secondary)] leading-[1.65]",children:[e.jsx("span",{"aria-hidden":"true",className:"absolute left-0 top-[0.62rem] w-1.5 h-[1px] bg-[var(--accent-ion)]"}),m]},m))})]})]},`${i.company}-${i.year}`))})]}),e.jsxs("div",{className:"mt-14",children:[e.jsx("h3",{className:"font-telemetry text-xs tracking-[0.14em] uppercase text-[var(--accent-solar)] mb-4",children:"Education"}),e.jsx("div",{className:"hairline-t","data-reveal-group":!0,children:o.map(i=>e.jsxs("article",{"data-reveal-item":!0,className:"py-6 hairline-b grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline",children:[e.jsx("div",{className:"md:col-span-4",children:e.jsx("p",{className:"font-telemetry text-[0.78rem] text-[var(--ink-muted)]",children:i.year})}),e.jsxs("div",{className:"md:col-span-8",children:[e.jsx("h4",{className:"font-editorial text-xl text-[var(--ink-primary)]",children:i.title}),e.jsxs("p",{className:"mt-1 text-[0.92rem] text-[var(--ink-secondary)]",children:[i.company,i.bullets[0]?` · ${i.bullets[0]}`:""]})]})]},`${i.company}-${i.year}`))})]})]})})})}const Jr=[{title:"Languages & Databases",items:["Python","C++","C","JavaScript (ES6+)","SQL","MySQL","SQLite","MongoDB","PHP"]},{title:"AI/ML & Computer Vision",items:["PyTorch","TensorFlow","Scikit-learn","NumPy","Pandas","OpenCV","DeepFace","YOLOv8","Model Fine-Tuning"]},{title:"Generative AI & AI Systems",items:["LangChain","RAG","OpenAI APIs","Llama 2","IBM Granite","Whisper","Edge-TTS","Prompt Engineering"]},{title:"Full-Stack, Cloud & DevOps",items:["FastAPI","MERN","Three.js / WebGL","Tailwind CSS","Git","Debian","AWS","Agile SDLC","RBAC","Docker"]}];function Kr(){return e.jsx("section",{id:"skills","aria-labelledby":"skills-heading",className:"relative z-10 py-24 sm:py-32",children:e.jsxs("div",{className:"orbital-frame",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 hairline-b","data-reveal":!0,children:[e.jsxs("div",{className:"lg:col-span-6",children:[e.jsx(Ee,{stageId:"skills",className:"mb-4"}),e.jsx("h2",{id:"skills-heading",className:"font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]",children:"Technical Instrumentation"})]}),e.jsx("div",{className:"lg:col-span-6 lg:self-end",children:e.jsx("p",{className:"text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.65] max-w-[52ch]",children:"Production tools spanning model fine-tuning, conversational AI orchestration, low-level languages, and full-stack cloud delivery."})})]}),e.jsx("div",{"data-reveal-group":!0,children:Jr.map((a,t)=>e.jsxs("div",{"data-reveal-item":!0,className:"py-8 hairline-b grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start",children:[e.jsxs("div",{className:"md:col-span-4 flex items-baseline gap-3",children:[e.jsx("span",{className:"font-telemetry text-xs tracking-[0.14em] text-[var(--accent-solar)]",children:String(t+1).padStart(2,"0")}),e.jsx("h3",{className:"font-editorial text-2xl text-[var(--ink-primary)]",children:a.title})]}),e.jsx("ul",{className:"md:col-span-8 flex flex-wrap gap-x-6 gap-y-2.5 list-none pl-0",children:a.items.map(n=>e.jsxs("li",{className:"text-[0.98rem] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors flex items-center gap-2",children:[e.jsx("span",{"aria-hidden":"true",className:"w-1 h-1 rounded-full bg-[var(--accent-ion)] opacity-75"}),e.jsx("span",{children:n})]},n))})]},a.title))})]})})}function en(){const a=Pt.find(i=>i.id==="certifications"),t=(a==null?void 0:a.items)??[],n=t[0],o=t.slice(1);return e.jsx("section",{id:"recognition","aria-labelledby":"recognition-heading",className:"relative z-10 py-24 sm:py-32",children:e.jsxs("div",{className:"orbital-frame",children:[e.jsxs("div",{className:"mb-10","data-reveal":!0,children:[e.jsx(Ee,{stageId:"recognition",className:"mb-4"}),e.jsx("h2",{id:"recognition-heading",className:"font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]",children:"Competitive Milestones & Certifications"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start",children:[n&&e.jsxs("article",{"data-reveal":!0,className:"lg:col-span-5 orbital-plate rounded-sm p-6 sm:p-7 border-t-[var(--line-solar)] border-b-[var(--line-solar)]",children:[e.jsxs("span",{className:"font-telemetry text-xs tracking-[0.14em] uppercase text-[var(--accent-solar)]",children:["Featured Competition · ",n.year]}),e.jsx("h3",{className:"mt-3 font-editorial text-2xl sm:text-3xl text-[var(--ink-primary)] leading-snug",children:n.title}),n.bullets.map(i=>e.jsx("p",{className:"mt-4 text-[0.95rem] text-[var(--ink-secondary)] leading-[1.68]",children:i},i))]}),e.jsx("div",{className:"lg:col-span-7 hairline-t","data-reveal-group":!0,children:o.map(i=>e.jsxs("article",{"data-reveal-item":!0,className:"py-5 hairline-b grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline",children:[e.jsx("span",{className:"sm:col-span-3 font-telemetry text-xs text-[var(--ink-muted)]",children:i.year}),e.jsxs("div",{className:"sm:col-span-9 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-6 gap-y-1.5",children:[e.jsx("h3",{className:"text-[1rem] font-medium text-[var(--ink-primary)] leading-snug",children:i.title}),i.company&&e.jsx("span",{className:"font-telemetry text-xs text-[var(--accent-solar)] shrink-0",children:i.company})]})]},`${i.title}-${i.year}`))})]})]})})}function tn(){const[a,t]=c.useState("idle"),[n,o]=c.useState(""),[i,m]=c.useState(null),b=async(w,h)=>{try{await navigator.clipboard.writeText(h),m(w),window.setTimeout(()=>m(null),2200)}catch{}},T=async w=>{w.preventDefault();const h=w.currentTarget,p=new FormData(h),v=String(p.get("name")??"").trim(),k=String(p.get("email")??"").trim(),l=String(p.get("message")??"").trim();if(!v||!k||!l){t("error"),o("Please complete your name, email, and project or role message.");return}t("submitting"),o("");try{(await fetch("https://formspree.io/f/xwpbardz",{method:"POST",body:p,headers:{Accept:"application/json"}})).ok?(t("success"),h.reset()):(t("error"),o("Delivery failed. Please email himanshsharma046@gmail.com directly."))}catch{t("error"),o("Network unreachable. Use direct email or WhatsApp alongside this form.")}};return e.jsx("section",{id:"contact","aria-labelledby":"contact-heading",className:"relative z-10 py-28 sm:py-36",children:e.jsx("div",{className:"orbital-frame",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start",children:[e.jsxs("div",{className:"lg:col-span-6","data-reveal":!0,children:[e.jsx(Ee,{stageId:"contact",className:"mb-4"}),e.jsxs("h2",{id:"contact-heading",className:"font-editorial text-[length:var(--text-h2)] leading-[1.06] text-[var(--ink-primary)]",children:["Let's build intelligent"," ",e.jsx("em",{className:"font-editorial-italic text-[var(--accent-solar)]",children:"production systems"}),"."]}),e.jsx("p",{className:"mt-5 text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.68] max-w-[48ch]",children:"Open to AI/ML Engineering roles, applied computer vision or RAG product collaborations, and full-stack system architecture inquiries."}),e.jsxs("div",{className:"mt-10 hairline-t","data-reveal-group":!0,children:[e.jsxs("div",{"data-reveal-item":!0,className:"py-4 hairline-b flex items-center justify-between gap-2 min-w-0",children:[e.jsxs("a",{href:`mailto:${ve.email}`,className:"inline-flex items-center gap-2.5 min-h-[44px] min-w-0 text-[0.84rem] sm:text-[0.95rem] text-[var(--ink-primary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx(na,{className:"w-4 h-4 text-[var(--accent-solar)] shrink-0","aria-hidden":"true"}),e.jsx("span",{className:"truncate",children:ve.email})]}),e.jsx("button",{type:"button",onClick:()=>b("email",ve.email),"aria-label":"Copy email address",className:"inline-flex items-center gap-1.5 min-h-[44px] px-3 font-telemetry text-xs text-[var(--ink-muted)] hover:text-[var(--accent-solar)] cursor-pointer shrink-0",children:i==="email"?e.jsxs(e.Fragment,{children:[e.jsx($t,{className:"w-3.5 h-3.5 text-[var(--accent-ion)]","aria-hidden":"true"}),e.jsx("span",{className:"text-[var(--accent-ion)]",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ht,{className:"w-3.5 h-3.5","aria-hidden":"true"}),e.jsx("span",{children:"Copy"})]})})]}),e.jsxs("div",{"data-reveal-item":!0,className:"py-4 hairline-b flex items-center justify-between gap-4",children:[e.jsxs("a",{href:`tel:${ve.phone.replace(/\s+/g,"")}`,className:"inline-flex items-center gap-3 min-h-[44px] text-[var(--ink-primary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx(Dr,{className:"w-4 h-4 text-[var(--accent-solar)] shrink-0","aria-hidden":"true"}),e.jsx("span",{className:"font-telemetry text-sm",children:ve.phone})]}),e.jsx("button",{type:"button",onClick:()=>b("phone",ve.phone),"aria-label":"Copy phone number",className:"inline-flex items-center gap-1.5 min-h-[44px] px-3 font-telemetry text-xs text-[var(--ink-muted)] hover:text-[var(--accent-solar)] cursor-pointer shrink-0",children:i==="phone"?e.jsxs(e.Fragment,{children:[e.jsx($t,{className:"w-3.5 h-3.5 text-[var(--accent-ion)]","aria-hidden":"true"}),e.jsx("span",{className:"text-[var(--accent-ion)]",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ht,{className:"w-3.5 h-3.5","aria-hidden":"true"}),e.jsx("span",{children:"Copy"})]})})]}),e.jsxs("div",{"data-reveal-item":!0,className:"py-5 flex flex-wrap items-center gap-x-7 gap-y-2",children:[e.jsxs("a",{href:ve.whatsapp,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx("span",{children:"WhatsApp"}),e.jsx(ge,{className:"w-3.5 h-3.5","aria-hidden":"true"})]}),e.jsxs("a",{href:ve.linkedin,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx("span",{children:"LinkedIn"}),e.jsx(ge,{className:"w-3.5 h-3.5","aria-hidden":"true"})]}),e.jsxs("a",{href:ve.github,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline",children:[e.jsx("span",{children:"GitHub"}),e.jsx(ge,{className:"w-3.5 h-3.5","aria-hidden":"true"})]}),e.jsxs("a",{href:"/Resume.pdf",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--accent-solar)] hover:text-[#ebd2aa] no-underline",children:[e.jsx("span",{children:"Resume PDF"}),e.jsx(ge,{className:"w-3.5 h-3.5","aria-hidden":"true"})]})]})]})]}),e.jsx("div",{className:"lg:col-span-6","data-reveal":!0,children:e.jsxs("form",{action:"https://formspree.io/f/xwpbardz",method:"POST",onSubmit:T,noValidate:!0,className:"contact-form-scrim p-6 sm:p-8 space-y-6 rounded-sm",children:[e.jsx("input",{type:"hidden",name:"_subject",value:"Portfolio Inquiry - Himansh Sharma"}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"contact-name",className:"block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2",children:"Your Name"}),e.jsx("input",{id:"contact-name",name:"name",type:"text",required:!0,autoComplete:"name",placeholder:"Recruiter or Collaborator Name",className:"w-full min-h-[44px] bg-transparent border-b border-[var(--line-strong)] px-1 py-2.5 text-base sm:text-[0.95rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-solar)] focus:outline-none"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"contact-email",className:"block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2",children:"Email Address"}),e.jsx("input",{id:"contact-email",name:"email",type:"email",required:!0,autoComplete:"email",placeholder:"name@company.com",className:"w-full min-h-[44px] bg-transparent border-b border-[var(--line-strong)] px-1 py-2.5 text-base sm:text-[0.95rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-solar)] focus:outline-none"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"contact-message",className:"block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2",children:"Project or Opportunity Details"}),e.jsx("textarea",{id:"contact-message",name:"message",rows:4,required:!0,placeholder:"Share role scope, AI pipeline goals, or engineering inquiry...",className:"w-full bg-transparent border-b border-[var(--line-strong)] px-1 py-2.5 text-base sm:text-[0.95rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-solar)] focus:outline-none resize-y"})]}),a==="error"&&e.jsx("p",{role:"alert",className:"text-sm text-[#F3B09D]",children:n}),a==="success"&&e.jsx("p",{role:"status",className:"text-sm text-[var(--accent-ion)]",children:"Message transmitted. Thank you, I will respond shortly."}),e.jsx("div",{className:"pt-1",children:e.jsxs("button",{type:"submit",disabled:a==="submitting",className:"cta-primary w-full sm:w-auto disabled:opacity-60",children:[e.jsx("span",{children:a==="submitting"?"Transmitting...":"Send Inquiry"}),e.jsx(Br,{className:"w-4 h-4","aria-hidden":"true"})]})})]})})]})})})}function an(){const{reducedMotion:a,toggleReducedMotion:t,activeStageMeta:n,returnToTop:o}=ye();return e.jsx("footer",{className:"relative z-10 hairline-t orbital-footer-surface",children:e.jsxs("div",{className:"orbital-frame py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.82rem] text-[var(--ink-muted)]",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-1",children:[e.jsx("span",{className:"text-[var(--ink-primary)] font-medium",children:"Himansh Sharma"}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:"The Orbital Archive"}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{className:"font-telemetry text-xs",children:"© 2026"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-x-5 gap-y-2",children:[e.jsxs("button",{type:"button",onClick:t,"aria-pressed":!a,title:"Toggle orbital motion and smooth-wheel trajectory","data-testid":"footer-stage-status",className:"inline-flex items-center min-h-[44px] font-telemetry text-[0.75rem] tracking-[0.1em] uppercase text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] cursor-pointer",children:["Stage ",n.index," / 07 · ",a?"Motion: Reduced":"Trajectory: Active"]}),e.jsxs("button",{type:"button",onClick:o,className:"inline-flex items-center gap-1.5 min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] cursor-pointer",children:[e.jsx("span",{children:"Return to Zenith"}),e.jsx(Fr,{className:"w-3.5 h-3.5","aria-hidden":"true"})]})]})]})})}function rn(){const{progressBarRef:a}=ye(),t=typeof window<"u"&&window.location.pathname!=="/"&&window.location.pathname!=="/index.html";return e.jsxs("div",{className:"relative min-h-screen bg-transparent text-[var(--ink-primary)] selection:bg-[var(--accent-solar)] selection:text-[var(--bg-void)]",children:[e.jsx("a",{href:"#intro",className:"skip-link",children:"Skip to content"}),e.jsx("div",{"aria-hidden":"true",className:"scroll-progress-track",children:e.jsx("div",{ref:a,className:"scroll-progress-fill"})}),e.jsx(yr,{}),e.jsx(br,{}),e.jsx(Gr,{}),e.jsx(Wr,{}),t&&e.jsx("div",{role:"region","aria-label":"Route notice",className:"relative z-40 pt-20 orbital-frame",children:e.jsxs("div",{className:"py-3 px-4 border border-[var(--line-solar)] bg-[#080D15]/90 flex flex-wrap items-center justify-between gap-3 text-sm",children:[e.jsxs("span",{children:["Requested coordinate"," ",e.jsx("code",{className:"font-telemetry text-[var(--accent-solar)]",children:window.location.pathname})," was not mapped. Showing primary Orbital Archive."]}),e.jsx("a",{href:"/",className:"font-telemetry text-xs uppercase text-[var(--accent-solar)] underline",children:"Reset Path"})]})}),e.jsxs(wr,{children:[e.jsxs("main",{id:"main-content",children:[e.jsx(Hr,{}),e.jsx(Ur,{}),e.jsx(Zr,{}),e.jsx(Qr,{}),e.jsx(Kr,{}),e.jsx(en,{}),e.jsx(tn,{})]}),e.jsx(an,{})]})]})}function nn(){return e.jsx(Ja,{children:e.jsx(rn,{})})}const ca=document.getElementById("root");if(!ca)throw new Error("Root element not found.");Da.createRoot(ca).render(e.jsx(Ba.StrictMode,{children:e.jsx(nn,{})}));
