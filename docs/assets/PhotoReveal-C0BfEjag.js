import{r as v,j as d}from"./index-Dwnws3gV.js";import{W as G,S as W,f as I,D as q,g as B,V,b as X,h as _,i as Y,j as J,k as A,C as K,l as F}from"./three.module-B-7d83gJ.js";const Q=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Z=`
  precision highp float;

  uniform sampler2D uRobot;
  uniform sampler2D uPhoto;
  uniform vec2 uMouse;
  uniform vec2 uSize;
  uniform float uTime;
  uniform float uHover;
  uniform float uAuto;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uSize.x / max(uSize.y, 1.0);

    // distance from the pointer, in aspect-corrected frame space
    vec2 p = vec2((uv.x - uMouse.x) * aspect, uv.y - uMouse.y);
    float d = length(p);
    vec2 dir = p / max(d, 1e-4);

    float hover = uHover;
    float radius = mix(0.12, 0.32, hover);

    // soft disk with travelling rings
    float wave = sin(d * 26.0 - uTime * 2.4);
    float body = 1.0 - smoothstep(radius * 0.5, radius, d);
    float pointerMask = body * (0.55 + 0.45 * (0.5 + 0.5 * wave)) * hover;

    // no-hover devices: a slow diagonal band sweeps across and reveals him
    float sweepPos = 0.5 + 0.4 * sin(uTime * 0.45);
    float band = abs((uv.x * 0.72 + (1.0 - uv.y) * 0.28) - sweepPos);
    float sweepMask = (1.0 - smoothstep(0.0, 0.26, band)) * uAuto;

    float mask = clamp(max(pointerMask, sweepMask), 0.0, 1.0);

    // ripple displacement
    float disp = sin(d * 30.0 - uTime * 3.0) * 0.012 * (1.0 - smoothstep(0.0, 0.95, d)) * hover;
    vec2 dispUV = dir * disp;

    vec3 robot = texture2D(uRobot, uv + dispUV * 0.7).rgb;

    vec2 photoUV = uv + dispUV * 1.9;
    vec3 photo;
    photo.r = texture2D(uPhoto, photoUV + vec2(0.0018, 0.0)).r;
    photo.g = texture2D(uPhoto, photoUV).g;
    photo.b = texture2D(uPhoto, photoUV - vec2(0.0018, 0.0)).b;

    vec3 col = mix(robot, photo, mask);

    // copper rim where the reveal breaks through
    float ring = (1.0 - smoothstep(0.0, 0.035, abs(d - radius))) * hover;
    col += vec3(0.82, 0.55, 0.30) * ring * 0.16;

    // ambient sheen across the robot while the pointer is inside
    col += vec3(0.55, 0.42, 0.30) * 0.05 * (0.5 + 0.5 * wave) * hover * (1.0 - mask);

    // grade: vignette, slight warm lift, fine grain
    float vig = 1.0 - smoothstep(0.25, 1.35, length(uv - 0.5));
    col *= mix(0.78, 1.0, vig);
    col = pow(col, vec3(0.98));
    col += (hash(uv * uSize + uTime) - 0.5) * 0.012;

    gl_FragColor = vec4(col, 1.0);
  }
`;function oe({photoSrc:h,robotSrc:w,alt:g}){const b=v.useRef(null),p=v.useRef(null),[j,x]=v.useState(!1);return v.useEffect(()=>{const R=b.current,o=p.current;if(!R||!o)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){x(!0);return}let i;try{i=new G({canvas:R,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{x(!0);return}i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setClearAlpha(0);const E=new W,C=new I,a=new q(new Uint8Array([10,11,13,255]),1,1);a.needsUpdate=!0;const r={uRobot:{value:a},uPhoto:{value:a},uMouse:{value:new V(.5,.5)},uSize:{value:new V(1,1)},uTime:{value:0},uHover:{value:0},uAuto:{value:0}},P=new B({vertexShader:Q,fragmentShader:Z,uniforms:r,depthTest:!1,depthWrite:!1}),m=new X(new _(2,2),P);m.frustumCulled=!1,E.add(m);const D=new Y,T=(e,t)=>D.load(e,s=>{s.colorSpace=J,s.minFilter=A,s.magFilter=A,s.generateMipmaps=!1,r[t].value=s},void 0,()=>{});T(w,"uRobot"),T(h,"uPhoto");const l=()=>{const e=o.clientWidth,t=o.clientHeight;!e||!t||(i.setSize(e,t,!1),r.uSize.value.set(e,t))};l();const u=typeof ResizeObserver<"u"?new ResizeObserver(l):null;u?u.observe(o):window.addEventListener("resize",l);const H=window.matchMedia("(hover: hover) and (pointer: fine)").matches;r.uAuto.value=H?0:.9;let n=0,f=0;const y=e=>{const t=o.getBoundingClientRect(),s=(e.clientX-t.left)/t.width,N=(e.clientY-t.top)/t.height;r.uMouse.value.set(F.clamp(s,0,1),F.clamp(1-N,0,1))},M=e=>{y(e),n=1,e.pointerType!=="mouse"&&(window.clearTimeout(f),f=window.setTimeout(()=>{n=0},1400))},k=e=>{y(e),n=1},U=()=>{n=0};o.addEventListener("pointermove",M,{passive:!0}),o.addEventListener("pointerenter",k,{passive:!0}),o.addEventListener("pointerleave",U,{passive:!0});const O=new K;let z=0,S=!0;const L=()=>{z=window.requestAnimationFrame(L),!(!S||document.hidden)&&(r.uTime.value=O.getElapsedTime(),r.uHover.value+=(n-r.uHover.value)*.085,i.render(E,C))};let c=null;return typeof IntersectionObserver<"u"&&(c=new IntersectionObserver(e=>{e.forEach(t=>{S=t.isIntersecting})},{threshold:0}),c.observe(o)),L(),()=>{window.cancelAnimationFrame(z),window.clearTimeout(f),o.removeEventListener("pointermove",M),o.removeEventListener("pointerenter",k),o.removeEventListener("pointerleave",U),u?u.disconnect():window.removeEventListener("resize",l),c&&c.disconnect(),m.geometry.dispose(),P.dispose(),["uRobot","uPhoto"].forEach(e=>{const t=r[e].value;t&&t!==a&&t.dispose()}),a.dispose(),i.dispose()}},[h,w]),j?d.jsx("div",{ref:p,className:"relative h-full w-full",children:d.jsx("img",{src:h,alt:g,className:"h-full w-full object-cover"})}):d.jsx("div",{ref:p,className:"relative h-full w-full touch-pan-y",children:d.jsx("canvas",{ref:b,className:"block h-full w-full",role:"img","aria-label":g})})}export{oe as default};
