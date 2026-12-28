/*! Liquid Glass UI (https://github.com/bilalgursen/liquid-glass), collected for this page: engine, dom-snapshot, glass-layer
MIT License

Copyright (c) 2026 Bilal Abdullah Gürşen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


`frosted` is the regular material of moerat's Liquid Glass (https://github.com/unzoid/liquid-glass,
`core/material.ts` and its shaders at 918891d): the numbers below are its own, taken as they
stand, and so is the way the engine draws them (`faceGlass` in engine.ts). It builds on
ktiays's UiUi and IPR. Do not tune them casually. Its notice:

  MIT License
  Copyright (c) 2026 Glass HQ
  Copyright (c) 2026 unzoid
  Copyright (c) 2026 ktiays (UiUi)
  Copyright (c) 2025-2026 ktiays (IPR)
  Copyright (c) 2024-Present ktiays (Respring)

  Permission is hereby granted, free of charge, to any person obtaining a copy of this software
  and associated documentation files (the "Software"), to deal in the Software without
  restriction, including without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
  Software is furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all copies or
  substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
  BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
  DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
(()=>{var Qo=[],On=a=>({current:a});var Bo=a=>{Qo.push(a)};var Zr=a=>({v:a,Provider:({children:t})=>t}),es=a=>a.v;var mr="fragment",to=(a,t)=>({type:a,props:t}),ts=to,Qr=new Set;function Zo(a,t){if(Array.isArray(a))return a.forEach(d=>Zo(d,t));if(!a||typeof a!="object")return;let{type:u,props:f}=a;if(typeof u=="function")return Zo(u(f),t);if(u===mr)return Zo(f.children,t);if(u==="style"){if(Qr.has(f.href))return;Qr.add(f.href);let d=document.createElement("style");return d.textContent=f.children,void document.head.append(d)}let c=document.createElement(u);for(let[d,x]of Object.entries(f.style??{}))c.style[d]=typeof x=="number"&&d!=="zIndex"?x+"px":x;c.setAttribute("aria-hidden","true"),f.ref&&(f.ref.current=c),t.push(c)}function ns(a,t,u){Qo=[];let f=[];Zo({type:t,props:u},f),a.prepend(...f);let c=Qo;Qo=[],c.forEach(d=>d())}function dn(a,t,{omega:u,zeta:f},c){let d=a.x-t;if(f>.9995){let v=a.v+u*d,w=Math.exp(-u*c);a.x=t+(d+v*c)*w,a.v=(a.v-u*v*c)*w}else{let v=u*Math.sqrt(1-f*f),w=(a.v+f*u*d)/v,b=Math.exp(-f*u*c),g=Math.cos(v*c),R=Math.sin(v*c),T=(d*g+w*R)*b;a.x=t+T,a.v=b*v*(w*g-d*R)-f*u*T}let x=Math.max(1,Math.abs(t)),S=Math.abs(a.x-t)<5e-4*x&&Math.abs(a.v)<.005*x;return S&&(a.x=t,a.v=0),!S}var Po={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ee={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},br={...Po,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Vs={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},as={...Po,stack:3.5,hold:.5},Ri={...br,stack:as.stack,hold:as.hold},vt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Tn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Te={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Un={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function gr(a){return Un.on?Math.min(Math.max(Un.reach*a,Un.reachMin),Math.max(Un.reachMin,Un.reachMax)):0}var Rn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},pr=new WeakSet;var ss=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function os(a,t,u=.55){return t>0?Math.sign(a)*t*(1-1/(Math.abs(a)*u/t+1)):0}var Ge=(a,t,u)=>a+(t-a)*u,I=(a,t=0,u=1)=>Math.max(t,Math.min(u,a)),Sn=(a,t,u)=>{let f=I((u-a)/(t-a));return f*f*(3-2*f)},Na=(a,t,u)=>[Ge(a[0],t[0],u),Ge(a[1],t[1],u),Ge(a[2],t[2],u)],is=a=>`rgb(${Math.round(a[0]*255)} ${Math.round(a[1]*255)} ${Math.round(a[2]*255)})`,Ys=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function xr(a){for(let t=a;t;t=t.parentElement){let u=getComputedStyle(t).backgroundColor;if(Ys(u))return u}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var no=120,rs=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],js=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ks=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Js=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function Qs(){let a=document.createElement("canvas"),t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let u=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},f=t.getExtension("KHR_parallel_shader_compile"),c=u(t.VERTEX_SHADER,js);if(!c)return null;let d=0;t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);let x=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},S=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},v=e=>{let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),S(e),e&&t.generateMipmap(t.TEXTURE_2D),n},w={clear:x(),face:x()},b=(e,n,r,s)=>e.tex&&e.w===n&&e.h===r?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),S(s),t.texStorage2D(t.TEXTURE_2D,s?Math.floor(Math.log2(Math.max(n,r)))+1:1,t.RGBA8,n,r),e.w=n,e.h=r,!0),g=(e,n,r,s,i=r,l=w.clear)=>{let o=n.width,p=n.height;if(b(e,o,p,r)&&(s=null),s&&l.ctx){let m=Math.min(o,Math.max(l.canvas.width,s.w)),F=Math.min(p,Math.max(l.canvas.height,s.h));(l.canvas.width!==m||l.canvas.height!==F)&&(l.canvas.width=m,l.canvas.height=F),s={x:Math.min(s.x,o-m),y:Math.min(s.y,p-F),w:m,h:F};let G=l.ctx;G.globalCompositeOperation="copy",G.imageSmoothingEnabled=!1,G.drawImage(n,s.x,s.y,s.w,s.h,0,0,s.w,s.h),t.texSubImage2D(t.TEXTURE_2D,0,s.x,p-s.y-s.h,t.RGBA,t.UNSIGNED_BYTE,l.canvas)}else s=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n);return i&&t.generateMipmap(t.TEXTURE_2D),s??null},R=x(),T=x();if(!R.ctx||!T.ctx)return null;let P=12,z=new Map,te=0,ne=(e,n)=>{let r=x();return r.canvas.width=e,r.canvas.height=n,r},ie=(e,n,r,s,i)=>{let l=`${e}x${n}|${r}x${s}`,o=z.get(l);if(!o){if(z.size>=P){let p="",m=1/0;for(let[G,H]of z)H.used<m&&([p,m]=[G,H.used]);let F=z.get(p);for(let G of F?[F.back,F.front]:[])G&&(G.canvas.width=G.canvas.height=0);z.delete(p)}z.set(l,o={back:ne(e,n),front:null,used:0,of:i})}return r&&!o.front&&(o.front=ne(r,s)),o.used=++te,o},xe={most:2},se=(e,n)=>{let r=e.refraction;if(!r||e.blob?.material||I(r.blurMix??1)<1)return 0;let s=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n;return s>0?I(Math.floor(Math.log2(s*.8)-.5),0,xe.most):0},Le=(e,n,r)=>{let s=e.refraction;return s.tab?!0:r||e.face||e.frame||(s.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(s.radial??0)>0||(s.bezel?.depth??0)>0?!1:Math.max(s.blurCenter,s.blurEdge)+Math.log2(Math.max(e.unit*n/2.27,.001))<-.01},y=new Map,X=x();if(!X.ctx)return null;let B=[],$=new Map,j=.5,et=new Set,be=.25,Ce=2,Y=document.createElement("canvas"),fe=Y.getContext("2d",{willReadFrequently:!0}),Mt=e=>{if(!fe)return null;let n=Math.max(1,Math.round(e.width*be)),r=Math.max(1,Math.round(e.height*be));return(Y.width<n||Y.height<r)&&(Y.width=Math.max(Y.width,n),Y.height=Math.max(Y.height,r)),fe.globalCompositeOperation="copy",fe.imageSmoothingQuality="high",fe.drawImage(e,0,0,e.width,e.height,0,0,n,r),fe.getImageData(0,0,n,r).data},tt=(e,n)=>{if(e.length!==n.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-n[r])>Ce)return!0;return!1},we,ae=()=>{if(we!==void 0)return we;we=null;let e=u(t.FRAGMENT_SHADER,Ks),n=t.createProgram(),r=t.createFramebuffer();return!e||!n||!r?null:(t.attachShader(n,c),t.attachShader(n,e),t.bindAttribLocation(n,d,"a"),t.linkProgram(n),we={program:n,at:null,fbo:r,sure:!1})},qe=()=>{let e=ae();if(!e||e.sure)return!!e;if(t.getProgramParameter(e.program,t.LINK_STATUS)){t.useProgram(e.program),t.uniform1i(t.getUniformLocation(e.program,"uWas"),4),t.uniform1i(t.getUniformLocation(e.program,"uNext"),5),e.at=t.getUniformLocation(e.program,"uMix");let n={tex:null,w:0,h:0};t.activeTexture(t.TEXTURE5),b(n,1,1,!1),t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n.tex,0),e.sure=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;for(let r of[t.TEXTURE4,t.TEXTURE5])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,Ue.front);e.sure&&(t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3)),t.deleteTexture(n.tex),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(oa?.program??null)}return e.sure||(we=null),e.sure},ye=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},N=(e,n)=>{if(!qe())return ye(e);let r=we;t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),b(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,r.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),t.viewport(0,0,e.w,e.h),t.useProgram(r.program),t.uniform4f(r.at,e.dx,e.dy,n,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(oa?.program??null),t.generateMipmap(t.TEXTURE_2D)},Se=400,Fe=2e3,Ae=!1,Oe=!1,Ue={back:v(!0),front:v(!1)};for(let e of[t.TEXTURE1,t.TEXTURE2,t.TEXTURE3])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,Ue.front);let hn=t.createTexture();t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,hn),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,3),t.activeTexture(t.TEXTURE0);let Ve=120,O={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let mn={area:15e4,sigma:5,texel:2.5,most:3},_={tex:null,fbo:null,w:0,h:0,broken:!1},At=(e,n)=>{if(_.broken)return!1;if(_.tex&&_.w>=e&&_.h>=n)return!0;let r=Math.max(_.w,e),s=Math.max(_.h,n);_.tex&&t.deleteTexture(_.tex),_.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,_.tex),S(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,r,s);let i=!_.fbo;return _.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,_.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,_.tex,0),i&&(_.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null),_.w=r,_.h=s,!_.broken},U={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},Q=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],$t=511,qt=U.face|U.tab|U.frame,xa=e=>f?e|(e&qt?U.face:U.lit)|(e&U.frame?U.lit:0)|(e&U.bend?U.pass:0):e&qt?$t:$t&~qt,kn=U.drops|U.blob|U.near,Bt=new Map,Et=new Map,oa=null,Ua=e=>{let n=0;for(;e;e&=e-1)n++;return n},pt=e=>{let n=Bt.get(e);if(n)return n;let r=u(t.FRAGMENT_SHADER,Js.replace(`
`,`
${Q.map((l,o)=>e&1<<o?`#define ${l}
`:"").join("")}`)),s=t.createProgram();if(!r||!s)return;t.attachShader(s,c),t.attachShader(s,r),t.bindAttribLocation(s,d,"a"),t.linkProgram(s);let i={parts:e,started:s,shader:r};return Bt.set(e,i),i},an=e=>!f||!!t.getProgramParameter(e,f.COMPLETION_STATUS_KHR),nt=e=>e.ready!==void 0||an(e.started),co=e=>{if(e.ready!==void 0)return e.ready;if(!t.getProgramParameter(e.started,t.LINK_STATUS))return t.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[c,e.shader].map(r=>t.getShaderInfoLog(r)).join(" ")),e.ready=null;Et.clear();let n=e.started;return t.useProgram(n),t.uniform1i(t.getUniformLocation(n,"uBack"),0),t.uniform1i(t.getUniformLocation(n,"uFront"),1),t.uniform1i(t.getUniformLocation(n,"uAround"),2),t.uniform1i(t.getUniformLocation(n,"uFrostPic"),3),t.uniform1i(t.getUniformLocation(n,"uKeptPic"),6),oa=e.ready={program:n,at:new Map,held:new Map,frostPassAt:t.getUniformLocation(n,"uFrostPass"),frostPassHeld:0,keptAt:t.getUniformLocation(n,"uKept"),reads:!1,origin:t.getUniformLocation(n,"uAt"),warm:!1}},Pt=(e,n)=>{let r,s=1/0;for(let i of Bt.values()){if((i.parts&e)!==e||(i.parts^e)&U.face||!n(i))continue;let l=16*Ua(i.parts&~e&kn)+Ua(i.parts&~e);l<s&&([r,s]=[i,l])}return r},Cn=e=>(e.sync&&t.getSyncParameter(e.sync,t.SYNC_STATUS)===t.SIGNALED&&(t.deleteSync(e.sync),e.sync=null,Et.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),In=e=>{let n=Et.get(e);if(n)return n;let r=Pt(e,i=>!!i.ready&&Cn(i))??Pt(e,i=>!!i.ready);for(;!r?.ready&&(r=Pt(e,i=>i.ready===void 0&&an(i.started))??Pt(e,i=>i.ready===void 0)??(Bt.has(e)?void 0:pt(e)),!!r);)co(r);let s=r?.ready??(e&qt?In(xa(e&~qt)):null);return s&&(Et.set(e,s),f&&jt(e)),s},ra=e=>{oa!==e&&(oa=e,t.useProgram(e.program))},M=(e,n)=>{let r=e.refraction,s=r&&!e.blob?.material?Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n:0,i=s>=mn.sigma&&4*e.hx*e.hy*n*n>=mn.area?Math.min(mn.most,Math.floor(s/mn.texel)):0;return i>=2?i:0},Ln=(e,n,r)=>{let s=e.refraction,i=0;e.face&&(i|=U.face),s?.tab&&(i|=U.tab),e.frame&&(i|=U.frame);let l=e.face?.bezel??0,o=l>0&&(e.face?.share??1)>=1;return!(o&&e.face?.kitLight===void 0)&&!(l>0&&(s?.tab?.lift??0)>0)&&(i|=U.lit),!o&&((s?.radial??0)>0||(s?.bezel?.depth??0)>0)&&(i|=U.bend),r&&(i|=U.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(i|=U.drops),e.blob&&(i|=U.blob),n&&(i|=U.near),xa(i)},Vt=[$t,$t&~qt],on=new Set,sa=!1,bt=[],oe={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},_n=0,za=!1,Ia=e=>!!Pt(e,n=>n.ready!==null&&!(n.parts&~e&kn)),ia=e=>{let n=co(e);if(n){ra(n);for(let r of[t.TEXTURE2,t.TEXTURE1,t.TEXTURE0])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,Ue.front);t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),n.warm=!0,Et.clear()}},pn=0,wa=0,_a=e=>{let{pointerType:n,buttons:r}=e;e.type==="pointermove"&&n==="mouse"&&!r?wa=performance.now():pn=performance.now()},ya=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],la=e=>{for(let n of ya)e?window.addEventListener(n,_a,{passive:!0,capture:!0}):window.removeEventListener(n,_a,{capture:!0})},rn=e=>Vt.includes(e.parts),ua=0,fo=()=>{let e=[...Bt.values()].filter(n=>n.sync||n.ready!==null&&!n.ready?.warm&&(ua<oe.tries||!rn(n)));return e.find(n=>n.sync)??e.find(n=>!rn(n)&&nt(n))??e.find(n=>!rn(n))??e[0]},sn=()=>f?Vt.filter(e=>!Bt.has(e)):[],Yt=()=>[...Je.keys()].some(e=>e.visible),ho=!1,_o=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0),mo,Xn=0,po=0,Xa=!1,St=()=>{if(Me||Yt())return;if(_n){if(!za||!bt.length)return;clearTimeout(_n)}_n=0;let e=fo();if(e!==mo&&([mo,Xn]=[e,performance.now()]),Xa!==!!e&&la(Xa=!!e),!e&&!bt.length&&!sn().length)return;let n=()=>{if(_n=0,Me)return la(!1);if(Yt())return;if(document.hidden)return document.addEventListener("visibilitychange",St,{once:!0});we&&!we.sure&&an(we.program)&&qe();let s=sn();if(bt.length){for(let i of bt.splice(0))Ia(i)||pt(i);t.flush()}else if(s.length&&[...Bt.values()].every(nt))s.forEach(pt),t.flush();else{let i=performance.now(),l=fo();if(l?.sync)Cn(l);else if(l&&nt(l)){po||=i;let o=i-(rn(l)?Math.max(pn,wa):pn)>oe.calm;o&&i-Xn>oe.calm&&!xn&&!_o()?ia(l):rn(l)?ua+=o?1:0:(o&&i-Xn>oe.most||!Wa()&&i-po<oe.load&&!xn&&i-pn>oe.wait)&&ia(l)}}St()};za=!bt.length&&!!e&&rn(e)&&!e.sync&&nt(e);let r=oe.calm+Math.max(pn,wa,Xn)-performance.now();_n=window.setTimeout(()=>{za=!1,typeof requestIdleCallback=="function"?requestIdleCallback(n,{timeout:1e3}):n()},za?r>0?r+oe.wait:oe.last:oe.wait)},jt=e=>{!bt.includes(e)&&!Ia(e)&&bt.push(e),St()},Hn=e=>xa(e.reduce((n,r)=>n|U[r],0)),Ha=(e=["face","tab","lit"],n=!1)=>{let r=Hn(e);if(n)return jt(r);on.add(r),!sa&&(sa=!0,queueMicrotask(()=>{sa=!1;let s=[...on];if(on.clear(),!Me){for(let i of[U.face,0]){let l=s.filter(p=>(p&U.face)===i),o=l.reduce((p,m)=>p|m,0);l.length&&!Pt(o,p=>p.ready!==null)&&pt(o)}ee.fade>0&&ae(),t.flush(),f&&s.forEach(jt),St()}}))},ln={most:2e4,after:5e3},Je=new Map,Wn=new Map,va=!1,$n=!1,bo=e=>{e.type==="pointerdown"&&(va=!0);let n=e.target;if(n instanceof Node&&[...Je.keys()].some(r=>Ye(r)?.contains(n))&&($n=!0,pe()),va&&!Je.size)for(let r of["pointerdown","keydown"])window.removeEventListener(r,bo,{capture:!0})};for(let e of["pointerdown","keydown"])window.addEventListener(e,bo,{passive:!0,capture:!0});let Wa=()=>va||navigator.userActivation?.hasBeenActive!==!1,Xo=e=>{if(!f||Wa()||e.parts?.includes("frame"))return!1;let n=performance.getEntriesByType("navigation")[0];return!n?.loadEventEnd||performance.now()-n.loadEventEnd<ln.after},Ma=e=>Pt(e,n=>!!n.ready&&Cn(n))??Pt(e,n=>n.ready!==null),K=e=>Je.get(e)?.need??Hn(e.parts),$a=e=>{let n=Ma(e);return!!n&&!Cn(n)},Tt=()=>[...Je.keys()].some(e=>e.visible&&$a(K(e))),ir=(e,n)=>{let r=Je.get(e);return!r||!e.visible?!1:(r.since||=n||1,!$n&&($a(K(e))||Tt())&&n-r.since<ln.most?!0:(Je.delete(e),Wn.set(e,r),Yt()||St(),!1))},Ho=(e,n)=>{let r=Wn.get(e);return!r||(Wn.delete(e),$n||performance.now()-r.since>=ln.most)||(!Ma(n)&&pt(n)&&t.flush(),!$a(n)&&!Tt())?!1:(r.need=n,Je.set(e,r),e.dirty=!0,pe(),!0)},qa=({at:e,program:n},r)=>(e.has(r)||e.set(r,t.getUniformLocation(n,r)),e.get(r)??null),ct=[],un=[],at=[],E=(e,n,r,s,i)=>{un.push(e),at.push(r===void 0?1:s===void 0?2:i===void 0?3:4),ct.push(n,r??0,s??0,i??0)},Wo=e=>{let{held:n}=e;for(let r=0;r<un.length;r++){let s=r*4,i=ct[s],l=ct[s+1],o=ct[s+2],p=ct[s+3],m=n.get(un[r]);if(m&&m[0]===i&&m[1]===l&&m[2]===o&&m[3]===p)continue;m?[m[0],m[1],m[2],m[3]]=[i,l,o,p]:n.set(un[r],m=[i,l,o,p]);let F=qa(e,un[r]);F&&(at[r]===1?t.uniform1f(F,i):at[r]===2?t.uniform2f(F,i,l):at[r]===3?t.uniform3f(F,i,l,o):t.uniform4f(F,i,l,o,p))}},Ea=new WeakMap,ot=new Set,ze={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Fn=[],L={x:0,y:0,row:0},le=[],re=0,ve=0,Be=null,Re=!1,Qe=!1,ft=e=>{e.canvas.shows={}},Gt=()=>{for(let{v:e,x:n,y:r,w:s,h:i,only:l}of Fn){delete e.canvas.settle,ft(e),e.ctx.clearRect(0,0,s,i);for(let o of l)e.ctx.drawImage(a,n+o.x,a.height-r-i+o.y,o.w,o.h,o.x,o.y,o.w,o.h)}Fn.length=0,L.x=L.y=L.row=0},An=(e,n)=>{Re||=e>a.width||n>a.height,a.width!==e&&(a.width=e),a.height!==n&&(a.height=n)},Dt=(e,n=ze.step)=>Math.ceil(e/n)*n,Kt=(e,n)=>An(Math.max(a.width,Dt(e)),Math.max(a.height,Dt(n))),Nt=(e,n=1,r=a.width,s=ze.step)=>{let i=0,l=r;for(let F=0;F<e.length;F+=2)i+=e[F]*e[F+1]*n,l=Math.max(l,e[F]);l=Dt(Math.max(l,Math.min(ze.side,Math.sqrt(i))),s);let o=0,p=0,m=0;for(let F=0;F<e.length*n;F+=2){let G=F%e.length;o+e[G]>l&&(p+=m,o=m=0),o+=e[G],m=Math.max(m,e[G+1])}return{w:l,h:Math.min(p+m,ze.side,Math.floor(ze.most/l/s)*s)}},Va=()=>{let e=[...ot].filter(s=>s.visible&&Ea.get(s)?.clear===!1).map(({canvas:s})=>({w:s.width,h:s.height,b:s.getBoundingClientRect()})),n=[],r=0;for(;e.length;){let s=e.splice(-1),i=0;for(let{w:l,h:o,b:p}of s){i+=l*o;for(let m=e.length;m--;){let F=e[m].b;F.left<p.right&&F.right>p.left&&F.top<p.bottom&&F.bottom>p.top&&s.push(...e.splice(m,1))}}i<=r||(r=i,n=s.flatMap(({w:l,h:o})=>[l+l%2,o+o%2]))}return n},cn=(e,n)=>{let r=e+e%2,s=n+n%2;if(le.push(r,s),L.x+r>a.width&&(L.y+=L.row,L.x=L.row=0),r>a.width||L.y+s>a.height){if(Fn.length&&(Gt(),++re>1&&!Ae)){let{w:l,h:o}=Nt(le,2);Kt(l,o)}L.x=L.y=L.row=0,Kt(r,s)}Fn.length||t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR]);let i={x:L.x,y:L.y};return L.x+=r,L.row=Math.max(L.row,s),i},Ya=e=>{Gt(),re&&e&&(Be=Nt(le)),Re&&!e&&(Qe=!0),Re=!1,ve=re?ve+1:0,Be&&ve>=ze.patience&&(Kt(Be.w,Be.h),Be=null),re=le.length=0},Rt=0,Jt=()=>{if(Rt=0,Me||xn)return;let e=2,n=2,r=new Set;for(let{canvas:s}of ot)e=Math.max(e,s.width),n=Math.max(n,s.height),r.add(`${s.width}x${s.height}`);if(Qe&&ot.size){let s=Nt(Va(),1,e,ze.fit),i=Dt(Math.max(n,s.h),ze.fit);(!(s.w<=a.width&&i<=a.height)||s.w*i<a.width*a.height*(1-ze.spare))&&An(s.w,i)}else Be&&Kt(Be.w,Be.h);Be=null,Qe=Re=!1,(!ot.size||a.width*a.height>ze.most&&Dt(e)*Dt(n)<=ze.most)&&An(Dt(e),Dt(n));for(let[s,i]of z)if(!r.has(i.of)){for(let l of[i.back,i.front])l&&(l.canvas.width=l.canvas.height=0);z.delete(s)}for(let[s,i]of y)Ea.get(s)?.clear&&(t.deleteTexture(i.back.tex),t.deleteTexture(i.front.tex),y.delete(s));for(let s of ce.keys())xt(s);for(let s of $.values())if(!s.since)for(let i of[s.was,s.next])t.deleteTexture(i.tex),i.tex=null,i.w=i.h=0;if(!ot.size){for(let s of[w.clear,w.face,X])s.canvas.width=s.canvas.height=1;Y.width=Y.height=1,_.tex&&t.deleteTexture(_.tex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Ue.front),_.tex=null,_.w=_.h=0}},qn=()=>{Rt||(Rt=window.setTimeout(Jt,ze.rest))},Ot=window.matchMedia("(prefers-reduced-motion: reduce)"),Me=!1,ja=document.createElement("canvas");ja.width=ja.height=1;let ca=ja.getContext("2d",{willReadFrequently:!0}),lr=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,fa=new Map,go=e=>{if(!ca)return[1,1,1,1];let n=lr.test(e)&&!/currentcolor/i.test(e),r=n?fa.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];let s=document.createElement("span");s.style.color=e,document.body.appendChild(s);let i=getComputedStyle(s).color;s.remove(),ca.clearRect(0,0,1,1),ca.fillStyle=i,ca.fillRect(0,0,1,1);let[l,o,p,m]=ca.getImageData(0,0,1,1).data;return n&&(fa.size>400&&fa.clear(),fa.set(e,[l/255,o/255,p/255,m/255])),[l/255,o/255,p/255,m/255]},ue={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},Ee={x:0,y:0,over:null,id:-1},gt=new Map,Ie=!1,Ye=e=>e.canvas.parentElement,xo=e=>!!e.blob&&Math.abs(Ee.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(Ee.y-(e.sy+e.blob.y))<=e.blob.hy,wo=(e,n)=>{if((Math.abs(Ee.x-n.sx)>n.hx||Math.abs(Ee.y-n.sy)>n.hy)&&!xo(n))return!1;if(n.free)return!0;let r=Ye(e);return!!r&&Ee.over instanceof Node&&r.contains(Ee.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},$o=e=>{let n=Ye(e);for(let[r,s]of gt){let i=Ye(r);if(r!==e&&!s.free&&r.visible&&n&&i&&i!==n&&n.contains(i)&&wo(r,s))return!1}return!0},qo=e=>{let n=gt.get(e);return!n||e.follows||n.free||n.lent||n.press||n.key||ue.mix>0||$.get(e)?.due?!1:!(Ee.over instanceof Node&&Ye(e)?.contains(Ee.over))},_e=(e,n,r)=>{let s=gt.get(e);if(!s)return!1;let i=s.press||s.key,l=vt.on&&i?vt.press:0;if(r){let o=s.glow.x!==l;return s.glow.x=l,s.glow.v=0,o}return dn(s.glow,l,i?{omega:2*Math.PI/Math.max(vt.rise,.01),zeta:I(1-vt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(vt.fade,.01),zeta:1},n)},Sa=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",rt=new Map,st=(e,n=!1)=>{if(n)return{...st(e),...Vs};if(e<=0)return Po;if(e>=1)return br;let r={...Po};for(let s of Object.keys(r))r[s]=Ge(Po[s],br[s],e);return r},Ta=(e,n,r,s,i,l=!1,o=!1)=>{let p=Ye(e);if(!p)return null;let m=rt.get(e);m||rt.set(e,m={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let F=p.getBoundingClientRect();m.glow.x<.08&&(m.spread.x=m.spread.v=0),m.x=n===void 0?0:I(n-(F.left+F.width/2),-F.width/2,F.width/2),m.y=r===void 0?0:I(r-(F.top+F.height/2),-F.height/2,F.height/2),m.choice=!!s,m.halo=l,m.brief=o,m.height=(s??i??p).offsetHeight,m.small=s?0:1-Sn(2,2.4,(i??p).offsetWidth/Math.max(m.height,1));let G=st(m.small,m.brief),H=e.button===!0?1:e.flash??1;return m.level=Math.min(Math.max(m.glow.x,0)+(s?G.select:H),G.stack*H),m.hold=G.hold,pe(),m},yo=(e,n,r)=>{let s=rt.get(e);if(!s)return!1;if(r){let F=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,F}let i=s.by!==-1||s.key||s.hold>0,l=s.hold>0;s.hold=Math.max(0,s.hold-n);let o=st(s.small,s.brief),p=dn(s.glow,i?s.level:0,{omega:i?o.riseSpeed:o.fadeSpeed,zeta:1},n),m=dn(s.spread,i||s.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},n);return l||p||m&&s.glow.x>.004},vo=e=>{let n=rt.get(e);if(!n||n.glow.x<=.004)return;let r=st(n.small,n.brief),s=Math.max(.5,e.grow??1),i=I(n.spread.x),l=n.choice?r.selectReach+r.selectSpread*i:r.reach+r.spread*i;return{x:n.x/s,y:n.y/s,r:n.height*l,amount:Math.max(0,n.glow.x)*r.amount,blob:1,halo:n.halo?{around:"body",amount:r.halo}:void 0}},Ut=new Map,da=e=>{let n=Ut.get(e);return n||Ut.set(e,n={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),n},ha=(e,n)=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2-n.x.x,y:r.top+r.height/2-n.y.x}},Mo=(e,n)=>{n.by=null,e.held=!1},Eo=(e,n,r)=>{let s=Ut.get(e);if(!s&&e.grow===void 0)return!1;let i=Ye(e);if(!i)return!1;let l=s??da(e);l.by&&(e.pull!==!0||!Te.on)&&Mo(e,l);let o=1,p=1,m=!1;if(r)l.x.x=l.x.v=l.y.x=l.y.v=l.driftX=l.driftY=0;else if(l.by||l.x.x!==0||l.y.x!==0||l.x.v!==0||l.y.v!==0||l.driftX!==0||l.driftY!==0){let W=Math.max(i.offsetWidth,1),We=Math.max(i.offsetHeight,1),ge=Math.max(W,We),Pe=ge<=Te.smallUntil,wn=0,Lt=0,he=l.by;if(he){let J=ha(i,l),Dn=Pe?he.nowX-he.x-(J.x-he.cx):he.nowX-I(he.nowX,J.x-W/2,J.x+W/2),Za=Pe?he.nowY-he.y-(J.y-he.cy):he.nowY-I(he.nowY,J.y-We/2,J.y+We/2),pa=Pe?Te.smallReach+Te.smallReachPerPx*ge:Math.min(Te.reachMax,Te.reach+Te.reachPerPx*ge);wn=os(Dn,pa,Te.resistance),Lt=os(Za,pa,Te.resistance),n>0&&(l.driftX+=((J.x-he.lastX)/n-l.driftX)*Math.min(1,n*Te.driftIn),l.driftY+=((J.y-he.lastY)/n-l.driftY)*Math.min(1,n*Te.driftIn)),he.lastX=J.x,he.lastY=J.y}else l.driftX=Math.abs(l.driftX)<1?0:l.driftX*Math.exp(-n*Te.driftOut),l.driftY=Math.abs(l.driftY)<1?0:l.driftY*Math.exp(-n*Te.driftOut);let ht=he?{omega:2*Math.PI/(Te.follow+Te.followPerPx*he.size),zeta:1}:{omega:2*Math.PI/Te.release,zeta:1-Te.releaseBounce},Ke=dn(l.x,wn,ht,n),yn=dn(l.y,Lt,ht,n),nn=Pe?Te.smallStretchMax:Te.stretchMax,Jn=(J,Dn,Za)=>Math.min(nn,Te.stretch*Math.abs(J.x)/Dn+Te.stretchPerSpeed*Math.abs(J.v)+Te.stretchPerDrift*Math.abs(Za)),Aa=Jn(l.x,W,l.driftX),Ft=Jn(l.y,We,l.driftY);o=(1+Aa)/Math.sqrt(1+Ft),p=(1+Ft)/Math.sqrt(1+Aa),m=!!he||Ke||yn||l.driftX!==0||l.driftY!==0}let F=Math.abs(l.x.x)>.01||Math.abs(l.y.x)>.01,G=`${l.x.x.toFixed(3)}px`,H=`${l.y.x.toFixed(3)}px`,C=F?l.own?`calc(${l.own[0]} + ${G}) calc(${l.own[1]??"0px"} + ${H})`:`${G} ${H}`:"",A=e.grow??1,k=Math.abs(o-1)<1e-4&&Math.abs(p-1)<1e-4,D=k?A===1?"":A.toFixed(4):`${(A*o).toFixed(5)} ${(A*p).toFixed(5)}`;(C!==l.moved||D!==l.scaled)&&(m=!0),C!==l.moved&&(i.style.translate=l.moved=C),D!==l.scaled&&(i.style.scale=l.scaled=D);let q=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return q.x=F?l.x.x:0,q.y=F?l.y.x:0,q.sx=k?1:o,q.sy=k?1:p,m},Ka=e=>{let n=ue.x-e.screenX,r=ue.y-e.screenY,s=Math.hypot(n,r),i=e.cursorLight||e.face?.follow?ue.mix:0;return{aim:i>0&&s>.5?Math.round(Math.atan2(r,n)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:i}},Vo=(e,n)=>{let r=vt.on&&n.pointerLight!==!1?I(e.glow.x):0;if(r<=0)return null;let s=.2126*n.surface[0]+.7152*n.surface[1]+.0722*n.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(n.hx,n.hy),l=I(vt.size*2*i,vt.sizeMin,Math.max(vt.sizeMin,vt.sizeMax));return[e.x,e.y,l,r*I(Ge(vt.strengthDark,vt.strength,Sn(.25,.6,s)))]},Z=4,Ja=Array.from({length:Z},(e,n)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${n}]`)),Qa=Array.from({length:Z},(e,n)=>`uNearPair[${n}]`),Vn=Ja[0].length*4+2,So=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*I((1-(e.face?.kitLight??e.refraction.frost))/.4):0,Yo=e=>{let n=e.reflection?I(e.reflection.height*ee.reach,ee.reachMin,Math.max(ee.reachMin,ee.reachMax)):0;return{deep:Math.max(.01,ee.depth)*Math.max(1,Math.min(e.hx,e.hy,n||1/0)),reach:So(e)>0&&e.reflection?n:0,soft:Math.max(0,ee.soft)*n}},To=28,Ro=new Set,zt=new Map,ko=new Set,Ra=!1,me=(e,n)=>{let r=Ye(e);if(!r||!n||n.width<2||n.height<2)return null;let s=n.scale&&n.scale>0?n.scale:1,i=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)),l=n.refraction?(n.band??0)*n.unit:0;return{v:e,m:n,host:r,g:s,sx:n.screenX,sy:n.screenY,x:n.screenX+n.bodyX*s,y:n.screenY,hx:Math.max(n.hx,.5*n.unit)*s,hy:Math.max(n.hy,.5*n.unit)*s,r:i*s,fr:Math.min(Math.max(i,l),Math.max(0,Math.min(n.hx,n.hy)-.5))*s,rest:no*n.unit*s,du:n.unit*s}},It=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,Xe=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Qt=(e,n,r,s,i)=>{let l=1/e.du,o=n.m,p=o.refraction,m=o.border?Math.max(0,o.borderWidth??1):0,F=o.border??o.color;i.push((n.x-e.sx)*l,(n.y-e.sy)*l,n.hx*l,n.hy*l),i.push(n.r*l,n.fr*l,Math.max(r*l,.001),Math.max(o.bevel,2)*n.du*l),i.push(o.color[0],o.color[1],o.color[2],p?I(p.frost):0),i.push(F[0],F[1],F[2],m>0?I(o.borderAlpha??1):0),i.push((p?.refract??0)*n.du*l,p?1:0,m*n.g*l,Ka(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*n.du*l,o.shadowOffset*n.du*l,n.du*l);let G=Yo(o),H=So(e.m);i.push(G.deep*n.g*l,G.reach*n.g*l,G.soft*n.g*l,H>0?So(o)/H:0);let C=o.glow??vo(n.v);C?i.push((n.sx+C.x*n.g-e.sx)*l,(n.sy+C.y*n.g-e.sy)*l,C.r*n.g*l,Math.max(0,C.amount)):i.push(0,0,1,0);let A=gt.get(n.v),k=A?Vo(A,o):null;k?i.push((n.sx+k[0]*n.g-e.sx)*l,(n.sy+k[1]*n.g-e.sy)*l,k[2]*n.g*l,k[3]):i.push(0,0,1,0);let[D,q]=[Xe(e.host),Xe(n.host)];i.push((D!==q?q>D:e.host.compareDocumentPosition(n.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,s)},Zt=e=>{let n=[],r=new Set;for(let o of ot){if(o.button!==!0||!o.visible)continue;r.add(o);let p=e.get(o);p===void 0&&e.set(o,p=o.lens(!1));let m=me(o,p);m&&n.push(m)}ko=r;let s=new Set,i=new Set,l=new Set;for(let o of n){let p=[];for(let A of n){if(A===o)continue;let k=gr(Math.min(o.rest,A.rest));if(k<=0)continue;let D=Math.max(Math.abs(A.x-o.x)-o.hx-A.hx,Math.abs(A.y-o.y)-o.hy-A.hy);if(D>=Math.max(k,To)||It(o)!==It(A)||o.host.contains(A.host)||A.host.contains(o.host))continue;if(D<To){let W=Ln(o.m,!0,!1);Ro.has(W)||(Ro.add(W),jt(W))}let q=k*(1-Sn(.5,1,D/k));q>.05&&p.push({b:A,gap:D,k:q,join:(1-Sn(k/4,k/2,D))*I(Un.light)})}p.sort((A,k)=>A.gap-k.gap);let m=p.length?Je.get(o.v):void 0;m&&(m.need=Ln(o.m,!0,M(o.m,Math.min(window.devicePixelRatio||1,2))>0),!Ma(m.need)&&pt(m.need)&&t.flush());let F=[],G=[];for(let{b:A,k,join:D}of p.slice(0,Z))Qt(o,A,k,D,F),G.push(A.host);let H=zt.get(o.v);((H?.length??0)!==F.length||F.some((A,k)=>A!==H[k]))&&s.add(o.v),F.length?(zt.set(o.v,F),l.add(o.v)):zt.delete(o.v);let C=o.v.near??[];(C.length!==G.length||G.some(A=>!C.includes(A)))&&(o.v.near=G.length?G:void 0,i.add(o.v))}for(let o of[...zt.keys()])l.has(o)||(zt.delete(o),s.add(o));return{changed:s,regrouped:i}},en={grain:32,most:.85},bn=(e,n,r,s,i,l)=>{let o=n.refraction;if(!o?.part||l||o.tab||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length||e.button===!0&&Un.on&&zt.get(e)?.length)return null;let p=n.unit,m=o.magnify>=0?1:1/(1+o.magnify),F=Math.max(n.hx,p/2)+2,G=Math.max(n.hy,p/2)+2,H=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*p,C=Math.log2(Math.max(p*r/2.27,.001)),A=Math.max(o.blurCenter,o.blurEdge)+C;if(n.face){let Pe=Math.max(0,n.face.frost??0);H=Math.max(H,Math.max(16,Math.min(F,G)/2)+2.5*Pe),A=Math.max(A,Math.log2(Math.max(Pe*.8*r,1))-.5,Math.max(C,0)+1.4)}let k=2**(Math.ceil(Math.max(A,0))+2)+4,D=(Pe,wn,Lt)=>{let he=Math.max(0,Math.floor(I(Pe*r,0,Lt)-k)),ht=Math.min(Lt,Math.ceil(I(wn*r,0,Lt)+k)),Ke=Math.min(Lt,Math.ceil((ht-he)/en.grain)*en.grain);return[Math.max(0,Math.min(he,Lt-Ke)),Ke]},[q,W]=D(n.cx+Math.min(0,m*(n.bodyX-F))-H,n.cx+Math.max(0,m*(n.bodyX+F))+H,s),[We,ge]=D(n.cy-m*G-H,n.cy+m*G+H,i);return W*ge<en.most*s*i?{x:q,y:We,w:W,h:ge}:null},_t=(e,n)=>!e||!!n&&e.x<=n.x&&e.y<=n.y&&e.x+e.w>=n.x+n.w&&e.y+e.h>=n.y+n.h,je={pad:3,most:.85},V=(e,n,r,s,i,l)=>{if(i||l||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,p=Math.max(e.hx/o,.5),m=Math.max(e.hy/o,.5),F=p,G=m,H=m;if(e.face){let ge=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;F=p+ge,G=m+ge,H=m+ge}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let ge=e.shadowSoftness,Pe=e.shadowOffset;if(!(ge>0)||!Number.isFinite(Pe))return null;F=Math.max(F,p+1.5*ge),G=Math.max(G,m+Math.max(0,ge-Pe,1.5*ge-1.6*Pe)),H=Math.max(H,m+Math.max(0,ge+Pe,1.5*ge+1.6*Pe))}let C=o*n,A=(e.cx+e.bodyX)/o,k=e.cy/o,D=Math.max(0,Math.floor((A-F)*C)-je.pad),q=Math.min(r,Math.ceil((A+F)*C)+je.pad),W=Math.max(0,Math.floor((k-G)*C)-je.pad),We=Math.min(s,Math.ceil((k+H)*C)+je.pad);return q>D&&We>W&&(q-D)*(We-W)<je.most*r*s?{x:D,y:W,w:q-D,h:We-W}:null},gn=(e,n,r)=>{let s=(i,l,o)=>I(Math.round(i*r),l,l+o);return e.map(i=>{let l=s(i.x,n.x,n.w),o=s(i.y,n.y,n.h);return{x:l,y:o,w:s(i.x+i.w,n.x,n.w)-l,h:s(i.y+i.h,n.y,n.h)-o}}).filter(i=>i.w>0&&i.h>0)},it={after:3,most:25e5},ce=new Map,dt=t.createFramebuffer(),kt=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...Ja.flatMap(e=>e.filter(n=>/Glow|Light/.test(n)))]),Yn=new Set([...Ja.flatMap(e=>e.filter(n=>/Look/.test(n)))]),fn=e=>{if(e.length!==ct.length)return!1;for(let n=0;n<un.length;n++){let r=n*4;if(!(e[r]===ct[r]&&e[r+1]===ct[r+1]&&e[r+2]===ct[r+2]&&(e[r+3]===ct[r+3]||Yn.has(un[n])))&&!kt.has(un[n]))return!1}return!0},xt=e=>{let n=ce.get(e);n&&(t.bindFramebuffer(t.FRAMEBUFFER,dt),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,null,0,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,hn),t.deleteTexture(n.tex),ce.delete(e))},de=(e,n,r,s,i,l)=>{let o=l>0||!!n.blob||(n.droplet?.r??0)>0||!!n.droplets?.length,p=Math.max(n.hx,n.unit/2),m=Math.max(n.hy,n.unit/2),F=q=>Math.max(0,2*Math.floor(q/2)-2),G=o?0:F((n.cx+n.bodyX-p)*r),H=o?0:F(i-(n.cy+m)*r),C=(o?s:Math.min(s,Math.ceil((n.cx+n.bodyX+p)*r)+2))-G,A=(o?i:Math.min(i,Math.ceil(i-(n.cy-m)*r)+2))-H;if(!(C>0&&A>0))return;let k=ce.get(e);if(k&&(k.w!==C||k.h!==A))xt(e);else if(k)return k.x=G,k.y=H,k;let D=C*A;for(let q of ce.values())D+=q.w*q.h;if(!(D>it.most))return k={tex:t.createTexture(),x:G,y:H,w:C,h:A,colours:0},t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,k.tex),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,C,A,3),ce.set(e,k),k},Bn=(e,n,r,s,i=!1,l=!1)=>{if(Me)return;e.canvas.settle&&Gt();let o=s!==void 0?s:e.lens(n),p=Ea.get(e);if(p||Ea.set(e,p={sent:[],box:"",still:0}),!o||o.width<2||o.height<2){p.clear||(ft(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),p.clear=!0,p.sent.length=0;return}if(!e.parts&&!$n&&Yt())return $n=e.dirty=!0,pe();let m=Math.min(window.devicePixelRatio||1,2);if(Wn.has(e)&&Ho(e,Ln(o,e.button===!0&&!!zt.get(e)?.length,M(o,m)>0)))return;let F=`${o.left}|${o.top}|${o.width}|${o.height}`;if(F!==p.box){p.box=F;let h=e.canvas.style;h.left=`${o.left}px`,h.top=`${o.top}px`,h.width=`${o.width}px`,h.height=`${o.height}px`}let G=Math.max(2,Math.round(o.width*m)),H=Math.max(2,Math.round(o.height*m));(e.canvas.width!==G||e.canvas.height!==H)&&(ft(e),e.canvas.width=G,e.canvas.height=H,p.sent.length=0);let C=o.unit,A=o.refraction,k=!0,D,q,W=!1,We=!!A&&A.front!==!1&&A.paint.length>1,ge=se(o,m),Pe=A?.part?bn(e,o,m,G,H,ge):null;if(A){D=y.get(e),D||y.set(e,D={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let h=performance.now(),Ne=D.w===G&&D.h===H&&D.skip===ge,ut=_t(D.held,Pe);ue.active&&Math.abs(ue.x-o.screenX)<=o.width/2+O.reach&&Math.abs(ue.y-o.screenY)<=o.height/2+O.reach&&(D.near=h);let Ht=l&&h-D.near>O.after;if(k=!r&&Ne&&ut&&(i||Ht||h-D.at<Ve),!k){let Mn=ge?Math.max(2,Math.ceil(G/2**ge)):G,En=ge?Math.max(2,Math.ceil(H/2**ge)):H,$e=ie(Mn,En,We?G:0,We?H:0,`${G}x${H}`);$e.back.ctx.setTransform(1,0,0,1,0,0),$e.back.ctx.clearRect(0,0,Mn,En),ge?$e.back.ctx.setTransform(Mn/o.width,0,0,En/o.height,0,0):$e.back.ctx.setTransform(m,0,0,m,0,0),We&&$e.front&&($e.front.ctx.setTransform(1,0,0,1,0,0),$e.front.ctx.clearRect(0,0,G,H),$e.front.ctx.setTransform(m,0,0,m,0,0));let Ao=Ne&&ut&&(!We||!!D.front.tex&&D.front.w===G&&D.front.h===H),Da=A.paint($e.back.ctx,($e.front??T).ctx,Ao);k=(Da===!1||Da==="same")&&Ne&&ut,Da==="same"&&(D.at=h),k||(q=$e,W=We&&!(Ao&&Da==="back"),D.w=G,D.h=H,D.skip=ge,D.at=h)}}ct.length=un.length=at.length=0;let wn=A?I((1-(o.face?.kitLight??A.frost))/.4):0,Lt=o.strength*Math.max(0,o.tune?.mirror??1)*wn,he=!!o.face&&o.face.kitLight===void 0,ht=he||Lt>.001?o.reflection:void 0;if(n&&o.reflection&&!ht){let h=$.get(e);h&&(h.due=!0)}let Ke,yn=!1,nn,Jn=-1;if(ht){let h=$.get(e);h||(ee.fade>0&&ae(),$.set(e,h={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),nn=h;let Ne=h,ut=I(ht.height*ee.reach,he?84:ee.reachMin,Math.max(ee.reachMin,ee.reachMax,he?84:0)),Ht=Math.max(2,Math.ceil((o.width+2*ut)*j)),Mn=Math.max(2,Math.ceil((o.height+2*ut)*j)),En=performance.now();if((n||ht.live&&r||h.w!==Ht||h.h!==Mn||h.reach!==ut)&&(h.due=!0),!(h.due&&h.w&&e.around==="moving"&&!ht.live)){if(h.due&&h.w&&Ae&&!ht.live&&En-h.at<Fe)h.busy=!0;else if(h.due&&h.w&&En-h.at<Se)h.timer||(h.timer=window.setTimeout(()=>{Ne.timer=0,$.get(e)===Ne&&(e.repaint=!0,pe())},Se-(En-h.at)));else if(h.due){h.due=!1,(X.canvas.width!==Ht||X.canvas.height!==Mn)&&(X.canvas.width=Ht,X.canvas.height=Mn);let $e=X.ctx;$e.setTransform(1,0,0,1,0,0),$e.clearRect(0,0,Ht,Mn),$e.setTransform(j,0,0,j,ut*j,ut*j),ht.paint($e,ut),Ke=h,h.since&&En-h.since>=h.over&&ye(h);let Ao=Math.max(0,ht.live?Math.min(ee.fade,Se):ee.fade),Da=h.pic.tex!==null&&h.w===Ht&&h.h===Mn&&h.reach===ut,hr=Ao>0?Mt(X.canvas):null;Da&&hr&&h.glance&&tt(hr,h.glance)&&ae()?(yn=!0,h.since=En,h.over=Ao,h.even=!!ht.live,h.dx=(o.left-h.left)*j/Ht,h.dy=-(o.top-h.top)*j/Mn):Da||(h.since=0),h.glance=hr,h.w=Ht,h.h=Mn,h.at=En,h.left=o.left,h.top=o.top,h.reach=ut,B.push(h),k=!1}}if(h.since){k=!1;let $e=(En-h.since)/h.over;Jn=$e>=1?1:h.even?$e:.5-.5*Math.cos(Math.PI*$e),$e<1&&et.add(e)}E("uAroundBox",(h.left-o.left-h.reach)/C,(h.top-o.top-h.reach)/C,h.w/j/C,h.h/j/C),E("uAroundScale",j*C),E("uReach",ut/C)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",A?1:0),E("uRefract",A?.refract??0),E("uMag",A?.magnify??0),E("uDisp",A?.dispersion??0),E("uBlurCenter",A?.blurCenter??0),E("uBlurEdge",A?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(C*m/2.27,.001))),E("uFrost",A?.frost??0),E("uBackSkip",ge),E("uFrostBlur",Math.max(0,A?.blur??0)/C),E("uFrostMix",I(A?.blurMix??1));let Aa=Math.max(0,A?.radial??0);E("uRadial",Aa&&Aa*window.innerWidth/C,Aa&&Aa*window.innerHeight/C);let Ft=A?.bezel&&A.bezel.depth>0?A.bezel:void 0;E("uBezel",Ft?Ft.depth/C:0,Ft?Ft.bend/C:0,Ft?I(Ft.zoom??1,.25,8):1,Ft?Math.max(0,Ft.split??0):0),E("uBezelShine",Ft?I(Ft.shine??0):0);let J=o.face;if(J||A?.tab||o.frame){let h=o.frame;E("uFrame",h?.shine??0,h?.sheen??0,h?.hairline??0,h?.hairlineCap??0),E("uFrameOn",I(h?.body??0),h?1:0),E("uTab",A?.tab?.lift??0,A?.tab?.size??0,A?.tab?.zoom??1,A?.tab?.dark?1:0),E("uFace",J?.lift??0,J?.gain??0,J?.curve??0,J?.saturation??0),E("uFaceBend",J?.bezel??0,J?.pull??0,I(J?.dim??0),J?.gamma??1),E("uFaceLight",J?.shine??0,J?.sheen??0,J?.hairline??0,J?.hairlineCap??0),E("uFaceMore",I(J?.share??1),Math.max(0,J?.frost??A?.blur??0)/C,Math.max(1,J?.spread??3)/C);let Ne=J?.tint;E("uFaceTint",Ne?.color[0]??0,Ne?.color[1]??0,Ne?.color[2]??0,I(Ne?.alpha??0)),E("uFaceMade",J?.split??0,J?.squircle?1:I(h?.body??0)),E("uFaceAim",J?.kitLight!==void 0?-1:(J?.follow??0)*Ka(o).mix),E("uFaceCast",J?.shadow.y??0,J?.shadow.sigma??1,J?.shadow.alpha??0,A?.tab?.px??1)}E("uCssPx",1/C),E("uSize",G,H),E("uRoom",Math.max(0,o.room?.x??0)*m,Math.max(0,o.room?.top??0)*m),E("uUnit",C*m),E("uDevicePx",1/(C*m)),E("uCenter",o.cx/C,o.cy/C),E("uHalf",Math.max(o.hx/C,.5),Math.max(o.hy/C,.5));let Dn=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/C);E("uRadius",Dn);let Za=A?Ft?Ft.depth/C:o.band??0:0;E("uBand",Za);let pa=h=>Math.min(Math.max(h,Za),Math.max(0,(Math.min(o.hx,o.hy)-.5)/C));E("uFieldRadius",pa(Dn));let[zr,Ir,_r,Xr]=o.corners?o.corners.map(h=>Math.max(0,Math.min(h,o.hx-.5,o.hy-.5)/C)):[Dn,Dn,Dn,Dn];E("uCorners",zr,Ir,_r,Xr),E("uFieldCorners",pa(zr),pa(Ir),pa(_r),pa(Xr)),E("uBodyX",o.bodyX/C),E("uDrop",(o.droplet?.x??0)/C,(o.droplet?.r??0)/C,(o.droplet?.k??0)/C);let eo=o.droplets,Hr=eo?Math.min(rs.length,eo.length):0;E("uDropCount",Hr);for(let h=0;h<Hr;h++)E(rs[h],eo[h].x/C,eo[h].y/C,eo[h].r/C,eo[h].k/C);let mt=o.blob;E("uBlob",(mt?.x??0)/C,(mt?.y??0)/C,(mt?.hx??0)/C,(mt?.hy??0)/C),E("uBlobShape",(mt?.r??0)/C,(mt?.k??0)/C),E("uBlobNeck",(mt?.neck?.x??0)/C,(mt?.neck?.w??0)/C),E("uBlobFade",mt?.fade?.amount??0,mt?.fade?.reach??.5);let Nn=mt?.material;E("uBlobMat",I(Nn?.frost??0),Math.max(0,Nn?.blur??0)/C,Math.max(.05,Nn?.bendCurve??1.6),.35*Math.max(.05,Nn?.bendDepth??1)),E("uBlobLine",Math.max(0,Nn?.borderWidth??0)/C,I(Nn?.borderAlpha??0),Nn?1:0,I(Nn?.borderShade??1));let cr=Nn?.color??o.color;E("uBlobLook",cr[0],cr[1],cr[2],Math.max(0,Nn?.saturation??o.tune?.saturation??1)),E("uBevel",Math.max(o.bevel,2));let vn=o.tune??{};E("uRim",.55*o.strength*(vn.rim??1)),E("uCaustic",.08*o.strength*(vn.caustic??1)),E("uInner",.1*o.strength*(vn.inner??1)),E("uTopRefl",.3*o.strength*(vn.reflection??1)),E("uTopBase",.02*o.strength*(vn.reflection??1)),E("uRimWidth",Math.max(.05,vn.rimWidth??1)),E("uFresnel",.02*(vn.fresnel??1));let Wr=o.reflection?I(o.reflection.height*ee.reach,ee.reachMin,Math.max(ee.reachMin,ee.reachMax)):0,$s=Math.max(.01,ee.depth)*Math.max(1,Math.min(o.hx,o.hy,Wr||1/0))/C;E("uMirror",I(ee.line)*Lt,ee.band*Lt,$s,I(ee.dim)),E("uSoft",Math.max(0,ee.soft)*Wr/C);let fr=Math.max(ee.near+ee.mid+ee.far,.001);E("uSeen",ee.near/fr,ee.mid/fr,ee.far/fr,Math.max(0,ee.gain)),E("uBounce",Math.max(0,ee.bounce),I(ee.tint)*wn),E("uFall",Math.max(.05,ee.fall)),E("uUnder",Math.max(0,ee.under),Math.max(ee.under+.001,ee.underFull)),E("uBendCurve",Math.max(.05,vn.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,vn.bendDepth??1)),E("uSaturation",Math.max(0,vn.saturation??1)),E("uFrostEdge",Math.max(.05,vn.frostEdge??1)),E("uShadow",o.shadow*o.strength),E("uShadowSoft",o.shadowSoftness),E("uShadowOffset",o.shadowOffset),E("uShadowFlush",o.shadowFlush?1:0),E("uSurface",...o.surface),E("uColor",...o.color),E("uEdgeClear",o.edgeClear),E("uBorder",...o.border??o.color);let dr=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;E("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+dr)/C:0),E("uOutline",...o.outline?.color??o.color,dr?I(o.outline.alpha):0),E("uOutlineWidth",dr/C),E("uBorderAlpha",I(o.borderAlpha??1));let{aim:$r,mix:qs}=Ka(o);E("uLightDir",Math.cos($r),Math.sin($r)),E("uLightMix",qs);let Qn=o.glow??vo(e);E("uGlow",(Qn?.x??0)/C,(Qn?.y??0)/C,(Qn?.r??0)/C,Math.max(0,Qn?.amount??0)),E("uGlowHalo",Qn?.halo?Qn.halo.around==="blob"&&mt?2:1:0,I(Qn?.halo?.amount??0)),E("uGlowBlob",I(Qn?.blob??1));let ke=gt.get(e),ba=o.lightOf&&o.lightOf!==e?gt.get(o.lightOf):void 0;if(ke&&(ke.lent=!!ba),ba)ke={...ba,x:ba.x+ba.sx-ba.bodyX-o.screenX,y:ba.y+ba.sy-o.screenY};else if(vt.on&&o.pointerLight!==!1){if(!ke){let Ne=Ye(e);ke={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ne&&getComputedStyle(Ne).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},gt.set(e,ke)}ke.sx=o.screenX+o.bodyX,ke.sy=o.screenY,ke.hx=o.hx,ke.hy=o.hy,ke.bodyX=o.bodyX,ke.blob=mt?{x:mt.x,y:mt.y,hx:mt.hx,hy:mt.hy}:null;let h=ke.press||Ee.id!==-1&&wo(e,ke)&&$o(e);h!==ke.press&&(Ie=!0,h&&(ke.x=Ee.x-o.screenX,ke.y=Ee.y-o.screenY,ke.onBlob=xo(ke)&&(Math.abs(Ee.x-ke.sx)>ke.hx||Math.abs(Ee.y-ke.sy)>ke.hy))),ke.press=h}let Fo=ke?Vo(ke,o):null;Fo?E("uLight",Fo[0]/C,Fo[1]/C,Fo[2]/C,Fo[3]):E("uLight",0,0,1,0);let ga=e.button===!0&&Un.on?zt.get(e):void 0,Ba=ga?Math.min(Z,ga.length/Vn):0;E("uNearCount",Ba),Ba&&E("uNearFade",Math.max(.01,Un.lightFade));for(let h=0;h<Ba;h++){let Ne=Ja[h];for(let ut=0;ut<Ne.length;ut++){let Ht=h*Vn+ut*4;E(Ne[ut],ga[Ht],ga[Ht+1],ga[Ht+2],ga[Ht+3])}E(Qa[h],ga[h*Vn+Vn-2],ga[h*Vn+Vn-1])}for(let h of o.shows??[])E("uShows",h.x,h.y,h.w,h.h);if(k&&p.sent.length===ct.length&&ct.every((h,Ne)=>h===p.sent[Ne]))return;p.still=!q&&o.face&&o.face.bezel>0&&(o.face.share??1)>=1&&!((A?.tab?.lift??0)>0)&&fn(p.sent)?p.still+1:0,p.sent=ct.slice(),p.clear=!1;let Pa=cn(G,H);t.activeTexture(t.TEXTURE0);let Jo=!!A&&!Le(o,m,Ba);D&&q?D.held=g(D.back,q.back.canvas,!0,Pe,Jo,o.face?w.face:w.clear):t.bindTexture(t.TEXTURE_2D,D?.back.tex??Ue.back),D?.back.tex&&(Jo&&!q&&!D.levels&&(t.generateMipmap(t.TEXTURE_2D),p.still=0),(Jo||q)&&(D.levels=Jo)),t.activeTexture(t.TEXTURE1),D&&q?.front&&W?g(D.front,q.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,We&&D?.front.tex||Ue.front),Ke&&yn?([Ke.pic,Ke.was]=[Ke.was,Ke.pic],t.activeTexture(t.TEXTURE5),g(Ke.next,X.canvas,!0)):Ke&&(t.activeTexture(Ke.since?t.TEXTURE5:t.TEXTURE2),g(Ke.since?Ke.next:Ke.pic,X.canvas,!0)),nn?.since&&(Jn>=1?ye(nn):N(nn,Jn)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,nn?.pic.tex||Ue.back);let Zn=M(o,m),qr=Zn?Math.ceil(G/Zn)+1:0,Vr=Zn?Math.ceil(H/Zn)+1:0,Yr=Zn>0&&At(qr,Vr),De=In(Ln(o,Ba>0,Yr));if(!De)return Ur(t.isContextLost()?void 0:null);ra(De),Wo(De);let jr=ce.get(e);jr&&!p.still&&(jr.colours=0);let Xt=p.still>=it.after&&De.keptAt?de(e,o,m,G,H,Ba):void 0,Ga=Xt?.colours===3;if(De.reads&&!Ga&&(t.uniform3f(De.keptAt,0,0,0),De.reads=!1),Yr&&!Ga){let h=1/(Zn*_.w),Ne=1/(Zn*_.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Ue.front),t.bindFramebuffer(t.FRAMEBUFFER,_.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,qr,Vr),t.uniform4f(De.frostPassAt,1,Zn,h,Ne),t.uniform2f(De.origin,0,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,_.tex),t.uniform4f(De.frostPassAt,2,Zn,h,Ne),De.frostPassHeld=2}else De.frostPassHeld&&(t.uniform4f(De.frostPassAt,0,1,0,0),De.frostPassHeld=0);Xt&&!Ga&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,hn),t.bindFramebuffer(t.FRAMEBUFFER,dt),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,Xt.tex,0,Xt.colours++),t.viewport(-Xt.x,-Xt.y,G,H),t.uniform3f(De.keptAt,Xt.colours,Xt.x,Xt.y),t.uniform2f(De.origin,-Xt.x,-Xt.y),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),De.reads=!0),(Ga||De.reads)&&(Ga&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,Xt.tex)),t.uniform3f(De.keptAt,Ga?4:0,Xt?.x??0,Xt?.y??0),De.reads=Ga);let Kr=V(o,m,G,H,Ba,!!Qn?.halo)??{x:0,y:0,w:G,h:H},Jr=o.shows?gn(o.shows,Kr,m):[Kr];t.uniform2f(De.origin,Pa.x,Pa.y),t.viewport(Pa.x,Pa.y,G,H),t.enable(t.SCISSOR_TEST);for(let h of Jr)t.scissor(Pa.x+h.x,Pa.y+H-h.y-h.h,h.w,h.h),t.drawArrays(t.TRIANGLES,0,3);t.disable(t.SCISSOR_TEST),De.warm=!0,Fn.push({v:e,...Pa,w:G,h:H,only:Jr}),e.canvas.settle=Gt,e.drawn?.()},wt=new WeakSet,lt=(...e)=>{try{Bn(...e)}catch(n){wt.has(e[0])||console.error("[liquid-glass] a glass could not be drawn",n),wt.add(e[0]);let r=[w.clear.canvas,w.face.canvas,X.canvas,Y];for(let s of z.values())for(let i of[s.back,s.front])i&&r.push(i.canvas);for(let s of r)s.width=s.height=0;w.clear=x(),w.face=x(),X=x(),Y=document.createElement("canvas"),fe=Y.getContext("2d",{willReadFrequently:!0}),z.clear()}},yt=new Set,Co=e=>{let n=!1;for(let r of[...yt])r(e)?n=!0:yt.delete(r);return n},Pn=!1,jn=0,ka=e=>{let n=jn?Math.min((e-jn)/1e3,.03333333333333333):.016666666666666666;jn=e,Pn=Co(n),Pn?requestAnimationFrame(ka):jn=0},Lo=()=>{Pn||!yt.size||(Pn=!0,requestAnimationFrame(ka))},xn=0,Ca=0,jo=e=>{if(xn=0,Me)return;for(let k of Je.keys()){let D=k.visible?Ma(K(k)):void 0;D?.ready===void 0&&D&&nt(D)&&ia(D)}Wn.clear();let n=Ca?Math.min((e-Ca)/1e3,1/30):1/60;Ca=e;let r=Ot.matches,s=ue.active&&!r?1:0,i=ue.mix;ue.mix+=(s-ue.mix)*Math.min(1,n*6),Math.abs(ue.mix-s)<.002&&(ue.mix=s);let l=ue.moved||ue.mix!==i,o=ue.slid;ue.moved=ue.slid=!1;let p=ue.mix!==s;Ae=Oe||p,Co(n)&&(p=Ae=!0);let m=Un.on;if(!m&&zt.size){for(let k of zt.keys())k.near=void 0,k.dirty=!0;zt.clear()}let F=[],G=!1,H=!1,C=Ra;Ra=!1;for(let k of ot){if(Je.size&&ir(k,e)){k.visible&&(H=!0);continue}let D=k.step(n,r),q=Eo(k,n,r),W=D||q,We=_e(k,n,r),ge=yo(k,n,r),Pe=We||ge;(W||Pe)&&(p=Ae=!0);let wn=m&&k.button===!0;wn&&k.visible!==ko.has(k)&&(C=!0);let Lt=et.delete(k);if(!k.visible)continue;let he=k.repaint===!0;if(k.around==="changed"){let yn=$.get(k);yn&&G?H=!0:(k.around=void 0,yn&&(G=Lt=yn.due=!0))}let ht=o&&!l&&qo(k),Ke=l||o&&!ht;if(ht&&wn&&(C=!0),W||Pe||k.dirty||he||Ke||Lt){let yn=!(W||Pe||k.dirty||he||Ke),nn=k.dirty;k.dirty=!1,k.repaint=!1;let Jn=!(W||Pe||nn||he);if(wn?F.push({v:k,refresh:nn,repaint:W||nn||he,kept:yn,lightOnly:Jn}):lt(k,nn,W||nn||he,void 0,yn,Jn),Me)return}}if(m&&(F.length||C)){let k=new Map;for(let W of F)k.set(W.v,W.v.lens(W.refresh));let{changed:D,regrouped:q}=Zt(k);for(let W of F)lt(W.v,W.refresh,W.repaint||q.has(W.v),k.get(W.v),W.kept,W.lightOnly&&!D.has(W.v)&&!q.has(W.v));for(let W of D)W.visible&&!Je.has(W)&&!F.some(We=>We.v===W)&&lt(W,!1,q.has(W),k.get(W))}if(Ya(p),Ie&&(p=!0),Ie=!1,p)for(let k of B)k.busy=!0;if(B.length=0,Oe=p,p)pe();else{xn||(Ca=0);let k=!1;for(let[D,q]of $)q.busy&&(q.busy=!1,q.due=!0,q.at=0,D.repaint=!0,k=!0);k&&pe()}(et.size||H)&&pe(),xn||qn();let A=Je.size>0&&Yt();ho&&!A&&St(),ho=A},pe=()=>{!xn&&!Me&&(xn=requestAnimationFrame(jo))},He=()=>{for(let e of ot)e.dirty=!0;pe()},Ct=120,Ze={at:0,timer:0,boxes:new Set,beside:new Set},ma=()=>{let e=Ct-(performance.now()-Ze.at);if(e>1){Ze.timer=window.setTimeout(ma,e);return}Ze.timer=0,Ze.boxes.clear();let n=!1;for(let r of Ze.beside)ot.has(r)&&(r.around="changed",n=!0);Ze.beside.clear(),n&&pe()};window.addEventListener("scroll",e=>{let n=e.target instanceof Element?e.target:null;if(!(!n||!$.size)){if(!Ze.boxes.has(n)){Ze.boxes.add(n);let r;for(let[s,i]of $){if(!s.visible||!i.w||Ze.beside.has(s)||n.contains(s.canvas))continue;r??=n.getBoundingClientRect();let l=s.canvas.getBoundingClientRect();r.right>l.left-i.reach&&r.left<l.right+i.reach&&r.bottom>l.top-i.reach&&r.top<l.bottom+i.reach&&(Ze.beside.add(s),s.around="moving")}}Ze.at=e.timeStamp,Ze.timer||(Ze.timer=window.setTimeout(ma,Ct))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(ue.x=e.clientX,ue.y=e.clientY,ue.active=!0,ue.moved=!0,pe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ue.active=!1,ue.moved=!0,pe()}),window.addEventListener("pointerdown",e=>{if(!Te.on||e.button!==0||Ot.matches||!(e.target instanceof Node)||pr.has(e))return;let n=null,r=null;for(let l of ot){let o=Ye(l);if(!(l.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ut.get(l)?.by)return;(!r||r.contains(o))&&(n=l,r=o)}}if(!n||!r)return;let s=da(n);if(!s.moved){let l=getComputedStyle(r).translate;s.own=!l||l==="none"?null:l.split(" ")}let i=ha(r,s);s.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(r.offsetWidth,r.offsetHeight)},s.driftX=s.driftY=0,n.held=!0,pe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let n of Ut.values())n.by?.id===e.pointerId&&(n.by.nowX=e.clientX,n.by.nowY=e.clientY,pe())},{passive:!0,capture:!0});let Ko=e=>{for(let[n,r]of Ut)r.by?.id===e.pointerId&&(Mo(n,r),pe())};window.addEventListener("pointerup",Ko,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ko,{passive:!0,capture:!0});let La=()=>{ue.moved=!0,pe()};window.addEventListener("pointermove",e=>{!vt.on||e.pointerId!==Ee.id||(Ee.x=e.clientX,Ee.y=e.clientY,Ee.over=e.target,ue.slid=!0,pe())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!vt.on||e.button!==0||pr.has(e)||(Ee.x=e.clientX,Ee.y=e.clientY,Ee.over=e.target,Ee.id=e.pointerId,La())},{passive:!0,capture:!0});let Fa=e=>{if(e.pointerId===Ee.id){Ee.id=-1,Ee.over=null;for(let n of gt.values())n.press=!1;La()}};window.addEventListener("pointerup",Fa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Fa,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||pr.has(e)||!(e.target instanceof Node))return;let n=e.target instanceof Element?e.target.closest(Sa):null,r=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,s=null,i=null;for(let o of ot){let p=Ye(o);!p||p.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??p).contains(e.target):!r||o.choices===!1||!o.visible||!p.contains(r))||(!i||i.contains(p))&&(s=o,i=p)}let l=s&&Ta(s,e.clientX,e.clientY,s.button===!0||s.flash?void 0:r??void 0);l&&(l.by=e.pointerId)},{passive:!0,capture:!0});let Kn=e=>{for(let n of rt.values())n.by===e.pointerId&&(n.by=-1,pe())};window.addEventListener("pointerup",Kn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Kn,{passive:!0,capture:!0});let Gn=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&e.repeat)return;if(!n){for(let p of rt.values())p.key=!1;return pe()}let r=document.activeElement;if(!r)return;let s=r.closest(Sa),i=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,l=null,o=null;for(let p of ot){let m=Ye(p);if(!(!m||m.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(p.button===!0){if(!r.contains(p.canvas))continue;let F=Ta(p);F&&(F.key=!0)}else i&&p.choices!==!1&&p.visible&&m.contains(i)&&(!o||o.contains(m))&&(l=p,o=m)}if(l&&i){let p=i.getBoundingClientRect(),m=Ta(l,p.left+p.width/2,p.top+p.height/2,i);m&&(m.key=!0)}pe()};window.addEventListener("keydown",Gn,!0),window.addEventListener("keyup",Gn,!0),window.addEventListener("focusout",()=>{for(let e of rt.values())e.key=!1;pe()},!0);let tn=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&(!vt.on||e.repeat))return;let r=document.activeElement;for(let[s,i]of gt){let l=n&&!i.free&&!!r&&r.contains(s.canvas);l&&!i.key&&!i.press&&(i.x=i.bodyX,i.y=0),i.key=l}pe()};window.addEventListener("keydown",tn,!0),window.addEventListener("keyup",tn,!0),window.addEventListener("focusout",()=>{for(let e of gt.values())e.key=!1;pe()},!0),new MutationObserver(He).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(He).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",He),window.addEventListener("resize",He,{passive:!0});let Dr=new WeakSet,Nr=()=>{let e=x();return e.canvas.width=e.canvas.height=1,e},ur=Nr(),Or=null;Go=e=>{if(Dr.has(e))return!0;let n=t.getParameter(t.ACTIVE_TEXTURE);t.activeTexture(t.TEXTURE7),Or||t.bindTexture(t.TEXTURE_2D,Or=t.createTexture());try{return ur.ctx.drawImage(e,0,0,1,1,0,0,1,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,ur.canvas),!t.isContextLost()}catch{return ur=Nr(),!1}finally{t.activeTexture(n)}};let Ur=e=>{if(!Me){Me=!0,Go=null;for(let{v:n}of Fn)delete n.canvas.settle;Fn.length=0;for(let n of ot)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of Ut){let s=Ye(n);n.held=!1,s&&r.moved&&(s.style.translate=""),s&&r.scaled&&(s.style.scale="")}Ut.clear(),Lo(),er=e}};a.addEventListener("webglcontextlost",()=>Ur(void 0));for(let e of Zs.splice(0))Ha(e,!0);return f||Ha([]),{prepare:Ha,add:e=>{ot.add(e),Dr.add(e.canvas),Ra=!0,e.parts&&(Ha(e.parts),Xo(e)&&Je.set(e,{since:0})),pe()},remove:e=>{e.canvas.settle&&Gt(),delete e.canvas.shows,ot.delete(e),qn(),Je.delete(e)&&St(),gt.delete(e),rt.delete(e),e.button===!0&&(Ra=!0,pe()),zt.delete(e),ko.delete(e),e.near=void 0;let n=Ut.get(e);if(n){Ut.delete(e),e.held=!1;let i=Ye(e);i&&n.moved&&(i.style.translate=""),i&&n.scaled&&(i.style.scale="")}let r=$.get(e);r&&($.delete(e),et.delete(e),clearTimeout(r.timer),t.deleteTexture(r.pic.tex),t.deleteTexture(r.was.tex),t.deleteTexture(r.next.tex)),xt(e);let s=y.get(e);s&&(y.delete(e),t.deleteTexture(s.back.tex),t.deleteTexture(s.front.tex))},wake:pe,light:(e,n)=>{e.button===!0||n?.press?Ta(e,void 0,void 0,void 0,n?.on,n?.press===!0&&e.button!==!0,n?.brief):Ta(e,void 0,void 0,n?.on??Ye(e)??void 0,void 0,!1,n?.brief)},lit:e=>(rt.get(e)?.glow.x??0)>.004||(gt.get(e)?.glow.x??0)>.004,drive:e=>(yt.add(e),Me?Lo():pe(),()=>{yt.delete(e)}),awaits:e=>[...Je.keys()].some(n=>n.visible&&Ye(n)===e),resolveColor:go}}var er,Go=null,Zs=[];function tr(){return typeof window>"u"?null:(er===void 0&&(er=Qs()),er)}var ei=["TopLeft","TopRight","BottomRight","BottomLeft"];function ls(a,t,u){let f=a.borderRadius;if(f&&!f.includes("%")&&!f.includes(" ")&&!f.includes("/"))return Math.min(parseFloat(f)||0,t/2,u/2);let c=a.borderTopLeftRadius;return!c.includes("%")&&!c.includes(" ")&&c===a.borderTopRightRadius&&c===a.borderBottomRightRadius&&c===a.borderBottomLeftRadius?Math.min(parseFloat(c)||0,t/2,u/2):ei.map(d=>{let[x="0",S=x]=a[`border${d}Radius`].split(" ");return{x:Math.max(0,Oa(x,t)),y:Math.max(0,Oa(S,u))}})}var ys=a=>typeof a=="number"?a>0:a.some(t=>t.x>0&&t.y>0),ti=(a,t)=>typeof a=="number"?Math.max(0,a-t):a.map(u=>({x:Math.max(0,u.x-t),y:Math.max(0,u.y-t)})),io=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function ta(a,t){let u=[],f=0,c=0;for(let d=0;d<a.length;d++){let x=a[d];x==="("?f++:x===")"?f--:x===t&&f===0&&(u.push(a.slice(c,d)),c=d+1)}return u.push(a.slice(c)),u.map(d=>d.trim()).filter(Boolean)}var Oa=(a,t)=>a.endsWith("%")?t*parseFloat(a)/100:parseFloat(a)||0;function ao(a,t){if(!a)return t/2;let u=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(a);return u?t*Number(u[1])/100+(u[2]==="-"?-1:1)*Number(u[3]):/^-?[\d.]/.test(a)?Oa(a,t):a==="left"||a==="top"?0:a==="right"||a==="bottom"?t:t/2}function Er(a,t,u){let[f,c,d,x]=ta(a," ");return x?[f==="right"?t-ao(c,t):ao(c,t),d==="bottom"?u-ao(x,u):ao(x,u)]:((f==="top"||f==="bottom"||c==="left"||c==="right")&&([f,c]=[c,f]),[ao(f,t),ao(c,u)])}var us=new WeakMap,Do=null;function ro(a,t=""){let u=a instanceof HTMLCanvasElement;if(u&&Go)return Go(a);let f=u?void 0:us.get(a);if(f&&f.key===t)return f.ok;let c=!1;try{Do??=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0}),Do&&(Do.drawImage(a,0,0,1,1),Do.getImageData(0,0,1,1),c=!0)}catch{Do=null}return u||us.set(a,{key:t,ok:c}),c}var wr=new WeakMap;function Sr(a,t){if(a.complete)return a.naturalWidth>0;if(!t)return!1;let u=wr.get(a);if(!u){let f=u=new Set;wr.set(a,f),a.addEventListener("load",()=>{wr.delete(a),f.forEach(c=>c())},{once:!0})}return u.add(t),!1}var ni=a=>{try{let t=new URL(a,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},nr=new Map;function vs(a){let t=nr.get(a);return t||(nr.size>200&&nr.clear(),t=new Image,ni(a)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=a,nr.set(a,t)),t}function cs(a,t,u,f,c,d,x){let S=x.objectFit,v=c.w,w=c.h;if(S!=="fill"){let T=Math.min(c.w/u,c.h/f),P=S==="cover"?Math.max(c.w/u,c.h/f):S==="none"?1:S==="scale-down"?Math.min(1,T):T;v=u*P,w=f*P}let[b,g]=Er(x.objectPosition,c.w-v,c.h-w),R=ys(d)||v>c.w+.5||w>c.h+.5;R&&(a.save(),a.beginPath(),a.roundRect(c.x,c.y,c.w,c.h,d),a.clip()),a.drawImage(t,c.x+b,c.y+g,v,w),R&&a.restore()}var fs=new WeakMap,ds=!1;function ai(a,t,u,f,c,d){if(ds)return;let x=`${u}|${d}|${Math.round(f.w)}x${Math.round(f.h)}`,S=fs.get(t);if(!S||S.key!==x){let v=t.cloneNode(!0),w=[t,...t.querySelectorAll("*")],b=[v,...v.querySelectorAll("*")];w.forEach((R,T)=>{let P=getComputedStyle(R),z=b[T];z.removeAttribute("class"),z.style.fill=P.fill,z.style.stroke=P.stroke,z.style.animation="none"}),v.setAttribute("xmlns","http://www.w3.org/2000/svg"),v.setAttribute("width",String(f.w)),v.setAttribute("height",String(f.h)),v.style.color=u;let g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(v))}`,S={key:x,image:g},fs.set(t,S),t.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Ss.add(g)}Sr(S.image,c)&&(ro(S.image)?a.drawImage(S.image,f.x,f.y,f.w,f.h):ds=!0)}function hs(a,t){let u=[];for(let f of a){let c=ta(f," "),d=[];for(;c.length&&/^-?[\d.]+(%|px)$/.test(c[c.length-1]);)d.unshift(c.pop());if(!c.length)continue;let x=c.join(" ").replace(/currentcolor/gi,t);d.length||u.push({color:x,at:null,px:!1});for(let S of d)u.push({color:x,at:parseFloat(S),px:S.endsWith("px")})}return u.length>1?u:null}function Ms(a,t){let u=/^url\((['"]?)(.*)\1\)$/.exec(a);if(u)return{kind:"url",src:u[2]};let f=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(a);if(!f)return null;let c=!!f[1],d=ta(f[3],","),x=d[0]??"",S=x.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),v=S===""&&x!=="";if(f[2]==="linear"){let P=Math.PI,z="",te=v;if(/^to\s/.test(S)){let ie=/top/.test(S)?"t":/bottom/.test(S)?"b":"",xe=/left/.test(S)?"l":/right/.test(S)?"r":"";ie&&xe?z=ie+xe:P={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[ie||xe]??Math.PI,te=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(S)){let ie=parseFloat(S);P=S.endsWith("turn")?ie*Math.PI*2:S.endsWith("grad")?ie*Math.PI/200:S.endsWith("rad")?ie:ie*Math.PI/180,te=!0}let ne=hs(te?d.slice(1):d,t);return ne&&{kind:"linear",repeating:c,stops:ne,angle:P,corner:z}}let w=v||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(S),[b="",g="center"]=w?S.split(/\s*\bat\s+/):[],R=b.match(/-?[\d.]+(px|%)/g)??[],T=hs(w?d.slice(1):d,t);return T&&{kind:"radial",repeating:c,stops:T,circle:/circle/.test(b)||R.length===1,extent:/(closest|farthest)-(side|corner)/.exec(b)?.[0]??"farthest-corner",size:R,at:g}}var ar=new Map;function oi(a){let t=a.backgroundImage,u=/currentcolor/i.test(t)?`${t}|${a.color}`:t,f=ar.get(u);return f||(ar.size>300&&ar.clear(),f=ta(t,",").map(c=>Ms(c,a.color)),ar.set(u,f)),f}function ms(a){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(a);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let u=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(a);return u?`${u[1]} / 0)`:a}function ps(a,t,u,f=1){let c=a.map(b=>b.at===null?null:b.px?b.at/Math.max(t,1e-6):b.at/100);c[0]===null&&(c[0]=0),c[c.length-1]===null&&(c[c.length-1]=1);for(let b=1;b<c.length;b++){if(c[b]===null){let g=b;for(;c[g]===null;)g++;let R=c[b-1],T=Math.max(c[g],R);for(let P=b;P<g;P++)c[P]=R+(T-R)*(P-b+1)/(g-b+1)}c[b]=Math.max(c[b],c[b-1])}let d=[];a.forEach((b,g)=>{let R=c[g],T=a[g-1],P=a[g+1],z=!io(b.color),te=z&&!!T&&io(T.color),ne=z&&!!P&&io(P.color);te&&d.push([R,ms(T.color)]),ne&&d.push([R,ms(P.color)]),!te&&!ne&&d.push([R,b.color])});let x=d[0][0],S=d[d.length-1][0],v=S-x;if(u&&v>1e-4){let b=Math.floor(-x/v),g=Math.ceil((f-x)/v)-b;if(g>200)return null;let R=d;d=[];for(let T=b;T<b+g;T++)for(let[P,z]of R)d.push([P+T*v,z]);x+=b*v,S=x+g*v}let w=Math.max(S-x,.02/Math.max(t,1e-6));return{from:x,to:x+w,stops:d.map(([b,g])=>[Math.min(1,Math.max(0,(b-x)/w)),g])}}var bs=(a,t)=>{for(let[u,f]of t)na(u),na(f),a.addColorStop(u,f)};function Es(a,t,u,f){if(t.kind==="linear"){let P=t.angle;if(t.corner){let y=Math.atan2(f,u);P={tr:y,br:Math.PI-y,bl:Math.PI+y,tl:-y}[t.corner]??y}let z=Math.sin(P),te=Math.cos(P),ne=Math.abs(u*z)+Math.abs(f*te),ie=ps(t.stops,ne,t.repeating);if(!ie)return;let xe=y=>u/2+z*ne*(y-.5),se=y=>f/2-te*ne*(y-.5),Le=a.createLinearGradient(xe(ie.from),se(ie.from),xe(ie.to),se(ie.to));bs(Le,ie.stops),a.fillStyle=Le,a.fillRect(0,0,u,f);return}let[c,d]=Er(t.at,u,f),x=[Math.abs(c),Math.abs(u-c)],S=[Math.abs(d),Math.abs(f-d)],v=t.extent.startsWith("closest")?Math.min:Math.max,w=v(...x),b=v(...S);if(t.size.length?(w=Oa(t.size[0],u),b=t.size[1]?Oa(t.size[1],f):w):t.circle?w=b=t.extent.endsWith("corner")?Math.hypot(w,b):v(w,b):t.extent.endsWith("corner")&&(w*=Math.SQRT2,b*=Math.SQRT2),w<.01||b<.01)return;let g=ps(t.stops,w,t.repeating,Math.hypot(Math.max(...x)/w,Math.max(...S)/b));if(!g)return;let R=Math.max(0,w*g.from),T=a.createRadialGradient(0,0,R,0,0,Math.max(w*g.to,R+.001));bs(T,g.stops),a.save(),a.translate(c,d),a.scale(1,b/w),a.fillStyle=T,a.fillRect(-c,-d*w/b,u,f*w/b),a.restore()}function ri(a,t,u,f,c){let d=oi(t),x=ta(t.backgroundSize,","),S=ta(t.backgroundPosition,","),v=ta(t.backgroundRepeat,",");for(let w=d.length-1;w>=0;w--){let b=d[w];if(!b)continue;let g=null,R=u.w,T=u.h;if(b.kind==="url"){if(g=vs(b.src),!Sr(g,c)||!ro(g))continue;R=g.naturalWidth,T=g.naturalHeight}let P=x[w%x.length]??"auto";if(P==="cover"||P==="contain"){let be=(P==="cover"?Math.max:Math.min)(u.w/R,u.h/T);R*=be,T*=be}else{let[be="auto",Ce="auto"]=ta(P," "),Y=R/T;be!=="auto"&&(R=Oa(be,u.w)),Ce!=="auto"&&(T=Oa(Ce,u.h)),g&&be!=="auto"&&Ce==="auto"&&(T=R/Y),g&&be==="auto"&&Ce!=="auto"&&(R=T*Y)}if(!(R>=.5&&T>=.5))continue;let[z,te]=Er(S[w%S.length]??"0% 0%",u.w-R,u.h-T),ne=v[w%v.length]??"repeat",[ie,xe=ie]=ne.split(" "),se=ne!=="repeat-y"&&ie!=="no-repeat",Le=ne!=="repeat-x"&&xe!=="no-repeat",y=u.x+z,X=u.y+te,B=se?Math.floor((f.x-y)/R):0,$=se?Math.floor((f.x+f.w-y-.01)/R):0,j=Le?Math.floor((f.y-X)/T):0,et=Le?Math.floor((f.y+f.h-X-.01)/T):0;if(!(($-B+1)*(et-j+1)>400))try{for(let be=j;be<=et;be++)for(let Ce=B;Ce<=$;Ce++)a.save(),a.translate(y+Ce*R,X+be*T),g?a.drawImage(g,0,0,R,T):Es(a,b,R,T),a.restore()}catch{a.restore()}}}var so,Mr=a=>{a.restore(),so=void 0};function si(a,t,u,f,c,d,x,S){let v=t.textContent??"",w=v.replace(/\s+/g," ").trim();if(!w)return;S.selectNodeContents(t);let b=[...S.getClientRects()].filter(se=>se.width>.5);if(!b.some(x))return;let g=u.textTransform;g==="uppercase"?w=w.toLocaleUpperCase(d):g==="lowercase"?w=w.toLocaleLowerCase(d):g==="capitalize"&&(w=w.replace(/(^|\s)(\S)/g,(se,Le,y)=>Le+y.toUpperCase()));let R=u.direction==="rtl";a.direction=R?"rtl":"ltr",a.textAlign="left",a.fillStyle=u.color,a.textBaseline="alphabetic";let T=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,P=u.letterSpacing;if(so?.font!==T||so.spacing!==P){a.font=T,"letterSpacing"in a&&(a.letterSpacing=P==="normal"?"0px":P);let se=a.measureText("Hgİş");so={font:T,spacing:P,ascent:se.fontBoundingBoxAscent,descent:se.fontBoundingBoxDescent,space:a.measureText(" ").width}}let{ascent:z,descent:te,space:ne}=so,ie=w.split(" "),xe=0;return b.forEach((se,Le)=>{let y="";if(Le===b.length-1)y=ie.slice(xe).join(" ");else for(;xe<ie.length;){let $=y?`${y} ${ie[xe]}`:ie[xe];if(y&&a.measureText($).width>se.width+1)break;y=$,xe++}if(!y||!x(se))return;let X=Le===0&&!R&&/^\s/.test(v)&&se.width-a.measureText(y).width>ne*.5?ne:0,B=se.top-c+(se.height-(z+te))/2+z;a.fillText(y,se.left-f+X,B)}),b}var ea;function ii(a,t,u,f){let c=a.getTransform(),d=c.a,x=c.d,S=Math.max(0,Math.floor(t.x*d+c.e)),v=Math.max(0,Math.floor(t.y*x+c.f)),w=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*d+c.e))-S,b=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*x+c.f))-v;if(w<1||b<1)return;let g=Math.ceil(f*d*3);ea??=document.createElement("canvas"),ea.width=w+2*g,ea.height=b+2*g;let R=ea.getContext("2d");R&&(R.imageSmoothingEnabled=!1,R.drawImage(a.canvas,S,v,w,b,g,g,w,b),R.drawImage(ea,g,g,1,b,0,g,g,b),R.drawImage(ea,g+w-1,g,1,b,g+w,g,g,b),R.drawImage(ea,0,g,w+2*g,1,0,0,w+2*g,g),R.drawImage(ea,0,g+b-1,w+2*g,1,0,g+b,w+2*g,g),a.save(),a.beginPath(),a.roundRect(t.x,t.y,t.w,t.h,u),a.clip(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.clearRect(S,v,w,b),a.filter=`blur(${f*d}px)`,a.drawImage(ea,S-g,v-g),a.restore())}function li(a,t){let u=a.maskImage||a.webkitMaskImage;if(!u||u==="none"||!u.includes("gradient(")||ta(u,",").length!==1)return null;let f=a.maskSize||"auto",c=a.maskPosition||"0% 0%";if(f!=="auto"&&f!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(c))return null;let x=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(u)?t.w:t.h,S=u.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(w,b,g,R)=>`${x*Number(b)/100+(g==="-"?-1:1)*Number(R)}px`);if(S.includes("calc("))return null;let v=Ms(S,a.color);return v&&v.kind!=="url"?v:null}var ui=[],yr=0;function ci(a,t,u,f){let c=a.getTransform(),d=Math.max(0,Math.floor(t.x*c.a+c.e)),x=Math.max(0,Math.floor(t.y*c.d+c.f)),S=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*c.a+c.e))-d,v=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*c.d+c.f))-x;if(S<1||v<1)return;let w=ui[yr]??=[document.createElement("canvas"),document.createElement("canvas")],b=w.map(T=>(T.width=S,T.height=v,T.getContext("2d"))),[g,R]=b;if(!g||!R)return void f();g.drawImage(a.canvas,d,x,S,v,0,0,S,v),a.save(),a.beginPath(),a.rect(t.x,t.y,t.w,t.h),a.clip(),yr++;try{f()}finally{yr--,Mr(a)}R.drawImage(a.canvas,d,x,S,v,0,0,S,v);try{for(let[T,P]of[[g,"destination-out"],[R,"destination-in"]])T.globalCompositeOperation=P,T.setTransform(c.a,0,0,c.d,c.e-d+t.x*c.a,c.f-x+t.y*c.d),Es(T,u,t.w,t.h),T.setTransform(1,0,0,1,0,0),T.globalCompositeOperation="source-over"}catch{return}a.save(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.filter="none",a.clearRect(d,x,S,v),a.drawImage(w[0],d,x),a.globalCompositeOperation="lighter",a.drawImage(w[1],d,x),a.restore()}var zn,lo=0,Tr=!1,na=a=>{zn&&(zn[lo]!==a&&(zn[lo]=a,Tr=!1),lo++)},Ss=new WeakSet,gs=a=>typeof a!="object"||a===null||Ss.has(a)?a:Array.isArray(a)?JSON.stringify(a):a instanceof CanvasGradient?"gradient":a.shows??NaN,or,fi;function di(){let a={};for(let[t,{value:u,get:f,set:c}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof u=="function"?a[t]=(...d)=>{na(t);for(let x of d)na(gs(x));return u.apply(or,d)}:f&&Object.defineProperty(a,t,{get:()=>f.call(or),set:d=>{na(t),na(gs(d)),c?.call(or,d)}});return a}function Ts(a,t){return zn&&(zn.length=0),or=a,zn=t,lo=0,Tr=!0,na(document.documentElement.lang),document.fonts?.forEach(u=>{na(u),na(u.status)}),fi??=di()}function Rs(){let a=Tr&&zn?.length===lo;return zn&&(zn.length=lo),zn=void 0,a}function hi(a,t,u){let f=t!=="static",c=(f||u)&&a.zIndex!=="auto"&&parseInt(a.zIndex,10)||0;return c?[c<0?0:3,c]:[f||a.opacity!=="1"||a.transform!=="none"||a.filter!=="none"||a.isolation==="isolate"||(a.backdropFilter||"none")!=="none"?2:1,0]}function mi(a,t){if(!a||a==="none")return null;let u=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(a);if(u){let z=new Path2D;return z.addPath(new Path2D(u[1]),new DOMMatrix().translate(t.x,t.y)),z}let f=/^inset\((.*)\)$/s.exec(a);if(!f)return null;let[c,d=""]=f[1].split(/\s+round\s+/),x=(z,te)=>z.endsWith("%")?parseFloat(z)/100*te:parseFloat(z)||0,S=c.trim().split(/\s+/),v=x(S[0],t.h),w=x(S[1]??S[0],t.w),b=x(S[2]??S[0],t.h),g=x(S[3]??S[1]??S[0],t.w),R=Math.max(0,t.w-g-w),T=Math.max(0,t.h-v-b),P=new Path2D;return P.roundRect(t.x+g,t.y+v,R,T,Math.min(d?x(d.trim().split(/\s+/)[0],Math.min(R,T)):0,R/2,T/2)),P}var pi=["Top","Right","Bottom","Left"],oo=(a,t)=>[2*a[0]-t[0],2*a[1]-t[1]],xs=a=>a.width<=0||a.height<=0||a.width<=1&&a.height<=1,vr;function bi(a){if(vr?.of===a)return vr.is;let t;try{t=Intl.getCanonicalLocales(a)[0]}catch{}return vr={of:a,is:t},t}var ws=4;function Rr(a,t,u){let{origin:f,region:c,pinnedIn:d,skip:x,onStale:S,cacheKey:v=document.documentElement.className,found:w,seen:b}=u,g=f.left,R=f.top,T=[],P=y=>!c||y.right>c.left&&y.left<c.right&&y.bottom>c.top&&y.top<c.bottom,z=bi(document.documentElement.lang),te=document.createRange();so=void 0;let ne=y=>{let X=b?.get(y);if(X)return X.rect;let B=y.getBoundingClientRect();return b?.set(y,{rect:B}),B},ie=y=>{let X=b?.get(y);return X?X.style??=getComputedStyle(y):getComputedStyle(y)},xe=(y,X,B=!1,$=ie(y),j="",et)=>{if(x?.(y))return;let be=$.display;if(be==="none"||$.visibility==="hidden")return;let Ce=X*Number($.opacity);if(Ce<.01)return;if(j==="fixed"||j==="sticky"){T.push({element:y,opacity:X}),w?.pinned.push(y);return}let Y=()=>{let ae=[];if($.contentVisibility==="hidden")return;let qe=y instanceof HTMLDetailsElement&&!y.open?y.querySelector(":scope > summary"):void 0;for(let ye of y.childNodes){if(qe!==void 0&&ye!==qe)continue;if(!(ye instanceof Element)){ye.nodeType===Node.TEXT_NODE&&/\S/.test(ye.nodeValue??"")&&ae.push({node:ye,childStyle:null,position:"",layer:1,z:0});continue}let N=ne(ye),Se=xs(N)||!P(N),Fe=N.width>0||N.height>0;if(Se&&Fe&&!w)continue;let Ae=ie(ye),Oe=Ae.position;Se&&Oe!=="fixed"&&Oe!=="sticky"&&(Fe||Ae.display!=="contents")||ae.push({node:ye,childStyle:Ae,position:Oe,rect:N,layer:1,z:0})}if(ae.length>1){let ye=/flex|grid/.test(be);for(let N of ae)N.childStyle&&([N.layer,N.z]=hi(N.childStyle,N.position,ye));ae.sort((N,Se)=>N.layer-Se.layer||N.z-Se.z)}for(let{node:ye,childStyle:N,position:Se,rect:Fe}of ae)if(N)xe(ye,Ce,!1,N,Se,Fe);else{a.globalAlpha=Ce;let Ae=si(a,ye,$,g,R,z,P,te),Oe=w?.within;Oe&&!w.text&&Ae&&io($.color)&&(w.text=Ae.some(Ue=>Math.min(Ue.right,Oe.right)-Math.max(Ue.left,Oe.left)>ws&&Math.min(Ue.bottom,Oe.bottom)-Math.max(Ue.top,Oe.top)>ws))}};if(be==="contents"){Y();return}let fe=et??ne(y);if(xs(fe)||!P(fe))return;let Mt=$.backgroundImage;if(w){if(B)w.touched=!0;else if(!w.loose){let ae=y.style;w.loose=$.animationName!=="none"||Mt!=="none"&&$.backgroundAttachment.includes("fixed")||!!ae&&!!(ae.transform||ae.translate||ae.rotate||ae.scale)}}let tt={x:fe.left-g,y:fe.top-R,w:fe.width,h:fe.height},we=mi($.clipPath,tt);we&&(a.save(),a.clip(we));try{let ae=li($,tt);ae?ci(a,tt,ae,()=>Le(y,$,Mt,fe,tt,Ce,Y,be==="inline")):Le(y,$,Mt,fe,tt,Ce,Y,be==="inline")}finally{we&&Mr(a)}},se=(y,X,B,$)=>{let j=y.backgroundColor,et=io(j),be=X!=="none",Ce=(et||be)&&y.backgroundClip!=="text";if(Ce&&et&&(a.beginPath(),a.roundRect(B.x,B.y,B.w,B.h,$()),a.fillStyle=j,a.fill()),Ce&&be){let Y={...B};c&&(Y.x=Math.max(B.x,c.left-g),Y.y=Math.max(B.y,c.top-R),Y.w=Math.min(B.x+B.w,c.right-g)-Y.x,Y.h=Math.min(B.y+B.h,c.bottom-R)-Y.y);let fe=y.backgroundAttachment.includes("fixed")?{x:-g,y:-R,w:innerWidth,h:innerHeight}:B;a.save(),a.beginPath(),a.roundRect(B.x,B.y,B.w,B.h,$()),a.clip(),ri(a,y,fe,Y,S),a.restore()}if(y.borderWidth!=="0px"){let Y=pi.map(N=>({width:parseFloat(y[`border${N}Width`])||0,line:y[`border${N}Style`],color:y[`border${N}Color`]})),[fe,Mt,tt,we]=Y.map(N=>N.width),ae=Y.every(N=>N.width===fe&&N.line===Y[0].line&&N.color===Y[0].color),qe=[[B.x,B.y],[B.x+B.w,B.y],[B.x+B.w,B.y+B.h],[B.x,B.y+B.h]],ye=[[B.x+we,B.y+fe],[B.x+B.w-Mt,B.y+fe],[B.x+B.w-Mt,B.y+B.h-tt],[B.x+we,B.y+B.h-tt]];Y.forEach(({width:N,line:Se,color:Fe},Ae)=>{if(!(!(N>0)||Se==="none"||!io(Fe)||ae&&Ae>0)){if(a.save(),a.beginPath(),ae)a.roundRect(B.x+N/2,B.y+N/2,B.w-N,B.h-N,ti($(),N/2));else{let[Oe,Ue,hn,Ve]=[qe[Ae],qe[(Ae+1)%4],ye[(Ae+1)%4],ye[Ae]];ys($())&&(a.roundRect(B.x,B.y,B.w,B.h,$()),a.clip(),a.beginPath());for(let[_,At]of[oo(Oe,Ve),oo(Ue,hn),oo(hn,Ue),oo(Ve,Oe)])a.lineTo(_,At);a.clip(),a.beginPath();let O=[(Oe[0]+Ve[0])/2,(Oe[1]+Ve[1])/2],mn=[(Ue[0]+hn[0])/2,(Ue[1]+hn[1])/2];a.moveTo(...oo(O,mn)),a.lineTo(...oo(mn,O))}a.lineWidth=N,a.strokeStyle=Fe,a.setLineDash(Se==="dashed"?[4,3]:[]),a.stroke(),a.restore()}})}},Le=(y,X,B,$,j,et,be,Ce)=>{let Y,fe=()=>Y??=ls(X,$.width,$.height),Mt=/blur\(([\d.]+)px\)/.exec(X.backdropFilter);Mt&&ii(a,j,fe(),Number(Mt[1])),a.globalAlpha=et;let tt=Ce?y.getClientRects():void 0;if(tt&&tt.length>1){let ae=(X.boxDecorationBreak||X.getPropertyValue("-webkit-box-decoration-break"))==="clone",qe=X.direction==="rtl",ye=0;for(let Se of tt)ye+=Se.width;let N=0;for(let Se of tt){let Fe={x:Se.left-g,y:Se.top-R,w:Se.width,h:Se.height};a.save(),a.beginPath(),a.rect(Fe.x,Fe.y,Fe.w,Fe.h),a.clip(),ae||(Fe.x-=qe?ye-N-Se.width:N,Fe.w=ye),N+=Se.width;let Ae;se(X,B,Fe,()=>Ae??=ls(X,Fe.w,Fe.h)),a.restore()}}else se(X,B,j,fe);if(y instanceof SVGSVGElement){ai(a,y,X.color,j,S,v);return}if(y instanceof HTMLCanvasElement){y.settle?.(),y.width&&y.height&&ro(y)&&a.drawImage(y,j.x,j.y,j.w,j.h);return}if(y instanceof HTMLImageElement){let ae=y.currentSrc||y.src;if(!ae)return;let qe=y.complete&&y.naturalWidth&&ro(y,ae)?y:vs(ae);Sr(qe,S)&&ro(qe,ae)&&cs(a,qe,qe.naturalWidth,qe.naturalHeight,j,fe(),X);return}if(y instanceof HTMLVideoElement){y.readyState>=2&&y.videoWidth&&ro(y,y.currentSrc)&&cs(a,y,y.videoWidth,y.videoHeight,j,fe(),X);return}if(!y.firstChild)return;let we=y!==t&&X.overflow!=="visible"&&y!==document.body&&y!==document.documentElement;we&&(a.save(),a.beginPath(),a.roundRect(j.x,j.y,j.w,j.h,fe()),a.clip()),be(),we&&Mr(a)};xe(t,1);for(let y=0;y<T.length;y++){if(d){let X=ne(T[y].element);if(!(X.right>d.left&&X.left<d.right&&X.bottom>d.top&&X.top<d.bottom))continue}xe(T[y].element,T[y].opacity,!0)}a.globalAlpha=1}function ks(a,t,u,f,c){Rr(a,t,{...c,origin:u,region:{left:u.left-f,top:u.top-f,right:u.left+u.width+f,bottom:u.top+u.height+f}})}var No={frosted:.29,clear:.55,hold:.35,fade:.5},kr={dim:.35,busy:.25,frost:3},Cs={text:1.5,light:.5},Cr={reading:.03,dim:.06,frost:1},uo=16,Ls=384,Oo=(a,t,u)=>{let f=Math.min(1,Math.max(0,(u-a)/(t-a)));return f*f*(3-2*f)},Fs=a=>Oo(.1,.4,a.detail),Wt;function As(a,t,u,f){Wt===void 0&&(Wt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));let c=Math.max(2,Math.min(Ls,Math.round(t.w/u))),d=Math.max(2,Math.min(Ls,Math.round(t.h/u)));if(!Wt)return null;(Wt.canvas.width<c||Wt.canvas.height<d)&&(Wt.canvas.width=Math.max(Wt.canvas.width,c),Wt.canvas.height=Math.max(Wt.canvas.height,d)),Wt.fillStyle=f,Wt.fillRect(0,0,c,d),Wt.drawImage(a,t.x,t.y,t.w,t.h,0,0,c,d);let x;try{x=Wt.getImageData(0,0,c,d).data}catch{return Wt=void 0,null}let S=(z,te)=>{let ne=(Math.min(d-1,te)*c+Math.min(c-1,z))*4;return(.2126*x[ne]+.7152*x[ne+1]+.0722*x[ne+2])/255},v=0,w=0,b=0,g=0;for(let z=0;z<uo;z++)for(let te=0;te<uo;te++){let ne=Math.abs(Math.sin(te*12.9898+z*78.233)*43758.5453)%1,ie=Math.abs(Math.sin(te*39.3468+z*11.135)*43758.5453)%1,xe=Math.floor((te+ne)/uo*c),se=Math.floor((z+ie)/uo*d),Le=S(xe,se);g+=Math.abs((S(xe+1,se)+S(xe+2,se))/2-Le)+Math.abs((S(xe,se+1)+S(xe,se+2))/2-Le),v+=Le,w+=Le*Le,b+=Le>=.6?1:0}let R=uo*uo,T=Math.min(2,Math.max(1,1/u)),P=v/R;return{luma:P,contrast:Math.min(1,2*Math.sqrt(Math.max(0,w/R-P*P))),bright:b/R,detail:Math.min(1,2*g*T/R)}}var Lr=a=>{let t=Fs(a);return{dim:kr.dim*Oo(.3,.75,Math.max(a.luma,2*a.bright))+kr.busy*t*Oo(.03,.2,a.bright),frost:kr.frost*t}},Fr=(a,t)=>t==="light"?a.luma<.6||a.contrast>.32?"dark":"light":a.luma>.7&&a.contrast<.22?"light":"dark";function Bs(a,t){let u=null,f=null,c=t?"dark":"light",d=t?1:0,x=0,S=v=>{if(!u)return!0;if(!a)return Object.keys(v).some(g=>Math.abs(v[g]-u[g])>Cr.reading);let[w,b]=[Lr(u),Lr(v)];return Fr(v,c)!==Fr(u,c)||Math.abs(b.dim-w.dim)>=Cr.dim||Math.abs(b.frost-w.frost)>=Cr.frost};return{read:v=>S(v)?(u=v,!0):!1,step:(v,w)=>{if(!u)return!1;let b=!f,g=!1;if(!f||w)f=u;else if(f!==u){let R=1-Math.exp(-Math.min(v,.1)/(a?No.clear:No.frosted)),T={...f};for(let P of Object.keys(T))T[P]+=(u[P]-T[P])*R;g=Object.keys(T).some(P=>Math.abs(T[P]-u[P])>.004),f=g?T:u}if(a){let R=Fr(u,c);x=R===c?0:x+v,R!==c&&(b||w||x>=No.hold)&&(c=R,x=0);let T=c==="dark"?1:0;d=b||w?T:d<T?Math.min(T,d+v/No.fade):Math.max(T,d-v/No.fade),g||=d!==T||x>0}return g},tone:()=>a&&u?c:null,apply:(v,w=null)=>{if(!f)return;let b=Fs(f);if(a){let T=Lr(f);v.frost=Math.max(v.frost??0,Math.round(T.frost/1.5)*1.5);let P=w?w==="light"?1:0:d;v.dim=T.dim*P*P*(3-2*P);return}let g=Math.round(b*12)/64;v.lift=v.lift*(1-g)+((w?w==="light":t)?0:g),v.gain*=1-g,v.curve*=1-g,v.saturation*=1-g;let R=f.luma*(1-b)*(1-Oo(.1,.4,f.contrast));v.shadow={...v.shadow,alpha:Math.min(1,v.shadow.alpha*(1+Cs.text*b)*(1-Cs.light*Oo(.6,.95,R)))}}}}var gi=Zr(null);function Ps(a,t="liquid"){let u=es(gi);return a??u??t}var aa={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Uo={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function Br(a,t){if(t<.45)return null;let u=.2126*a[0]+.7152*a[1]+.0722*a[2];return u<.52?"light":u>.78?"dark":null}function Gs(a,t=1){let{shine:u,sheen:f,hairline:c,hairlineCap:d}=a?aa.dark:aa.light;return{shine:u,sheen:f,hairline:c,hairlineCap:d,body:t}}var Ar={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function Ds(a,t,u,f,c=!1,d=.5){let x=f?aa.dark:aa.light,S=Math.max(1,Math.min(t,u)),v=I((S-64)/96),{control:w,panel:b,floating:g,floatingDark:R}=aa.shadow,T=a==="hybrid",P=a==="clear",z=a==="frosted"?I(d)-.5:0,te=1-(f?.3:.5)*z;return{...z?{...x,lift:f?x.lift:I(x.lift*(1+.5*z)),gain:x.gain*te,curve:x.curve*te,saturation:x.saturation*(1-.4*z)}:x,...z?{frost:aa.frost*(1+.8*z)}:void 0,...P?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Uo.split}:void 0,...T&&f?Ar.dark:void 0,shine:x.shine*(T?Ar.shine:1),...P?f?Uo.dark:Uo.light:void 0,dark:f,follow:T&&!f?Ar.follow:void 0,...T&&f?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,S*(P?Uo.bezel:.25)),pull:Math.min(P?Uo.pull:1,120/S),shadow:c?f?R:g:{y:Ge(w.y,b.y,v),sigma:Ge(w.sigma,b.sigma,v),alpha:Ge(w.alpha,b.alpha,v)}}}var Ns=1.08,xi=1.04,Os=.08,wi=6,yi=.25,Us=new WeakMap;var zs=new WeakMap;var zo={tint:.85,blur:3,in:14,out:7,after:500},vi=200,Is=.16,_s=.15,rr={x:24,y:20},Io={amount:.5,in:30,out:5,even:4,back:12},sr={after:120,apart:50},Xs=0,Hs=0;function Mi(a,t){let u=()=>{let f=Math.max(Xs,Hs+sr.after)-performance.now();if(f>0)return a(window.setTimeout(u,f));Xs=performance.now()+sr.apart,a(0),t()};a(window.setTimeout(u,sr.after))}var Pr=24,Gr=128,Ei=`
${ss}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function Si(){return to("style",{href:"liquid-glass",precedence:"default",children:Ei})}function Ws({material:a="clear",droplet:t="none",tint:u,blur:f,backdrop:c,live:d=!1,slack:x=0,except:S,trigger:v,disabled:w=!1,swell:b=!0,flash:g=0,pulse:R,pulseHold:T,pull:P=!0,restHeight:z,optics:te,surface:ne,darkSurface:ie,look:xe,floating:se=!1}){let Le=Ps(ne==="clear"?void 0:ne),y=ne==="clear"?ne:Le,X=a==="clear"&&y!=="liquid"?y:null,B=X&&(ie??X),$=X==="frosted"||X==="clear"?xe:void 0,j=$?.amount??.5,et=$?.color??"",be=!!$?.adaptive,Ce=!!$,Y=u??.6,fe=f??0,Mt=!X&&u===void 0&&f===void 0&&te?.dark?.tint===void 0,tt=On(null),we=On(t);we.current=t;let ae=Math.max(0,typeof x=="number"?x:x.x??0),qe=Math.max(0,typeof x=="number"?x:x.y??0),ye=typeof x=="object"&&!!x.fixedWidth,N=On({tint:Y,blur:fe,covers:Mt,optics:te,restHeight:z,surfaced:X,surfacedDark:B,floating:se,amount:j,dye:et,adaptive:be,squircle:Ce});N.current={tint:Y,blur:fe,covers:Mt,optics:te,restHeight:z,surfaced:X,surfacedDark:B,floating:se,amount:j,dye:et,adaptive:be,squircle:Ce};let Se=On(null);Bo(()=>Se.current?.(),[t,Y,fe,Mt,te,z,X,B,se,j,et,be,Ce]);let Fe=On(null),Ae=On(T);Ae.current=T;let Oe=On(null),Ue=On(t);Bo(()=>{let Ve=Ue.current;Ue.current=t,Ve!==t&&Ve!=="none"&&t!=="none"&&Oe.current?.()},[t]);let hn=On(R);return Bo(()=>{Object.is(hn.current,R)||(hn.current=R,Fe.current?.())},[R]),Bo(()=>{let Ve=tt.current,O=Ve?.parentElement,mn=Ve?.getContext("2d"),_=w?null:tr();if(!Ve||!O||!mn||!_)return;let At=a==="clear",U=0,Q=0,$t=!1,qt=null,xa=null,kn=[1,1,1],Bt=[[1,1,1],[1,1,1]],Et=null,oa=1,Ua=null,pt=!1,an,nt=1,co=!1,Pt=!1,Cn=!1,In=!1,ra=!1,M={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Ln={x:0,v:0},Vt={x:0,v:0},on={x:0,v:0},sa={x:1,v:0},bt={x:0,v:0},oe=[],_n=[],za=(L,le,re,ve)=>{let Be=`${le.toFixed(1)}|${re.toFixed(3)}|${ve.toFixed(3)}`;if(_n[L]===Be)return;_n[L]=Be;let Re=oe[L].el.style;Re.setProperty("--glass-drop-x",`${le.toFixed(1)}px`),Re.setProperty("--glass-drop-size",re.toFixed(3)),Re.setProperty("--glass-drop-out",ve.toFixed(3))},Ia=0,ia=0,pn=0,wa=0,_a=[],ya=0,la=0,rn=0,ua=!1,fo=()=>{ua=!1,In?(Vt.v+=rr.x,on.v+=rr.y):rn=Is},sn=0,Yt=0,ho="",_o="",mo="",Xn=0,po=L=>{ho!==L&&(ho=L,L?O.style.setProperty("--glass-bend",L):O.style.removeProperty("--glass-bend"))},Xa=()=>1+2*wi/Math.max(U,1),St=0,jt=null,Hn=0,Ha=L=>{L||jt===null?(clearTimeout(Hn),Hn=0,jt===null&&(St=L?1:0),jt!==(L?1:0)&&(L||jt!==null)&&(K.dirty=!0),jt=L?1:0,L&&_.wake()):jt&&!Hn&&(Hn=window.setTimeout(()=>{Hn=0,jt=0,_.wake()},zo.after))},ln=null,Je="",Wn=0,va=0,$n=null,bo="",Wa=!1,Xo=L=>{clearTimeout(va);let le=performance.now(),re=Wn+vi-le;if(re>0){va=window.setTimeout(()=>Xo(L),re);return}Wn=le;let ve=`${M.changes}|${L.x}|${L.y}|${U}|${Q}|${L.a}|${L.d}|${M.fill}`;ln&&ve!==bo&&(bo=ve,$n=As(M.canvas,{x:L.x,y:L.y,w:U*L.a,h:Q*L.d},L.a,M.fill)),!(!$n||!ln?.read($n))&&(Wa=!0,K.dirty=!0,_.wake())},Ma=()=>{let L=an&&Br(an.color,an.alpha),le=L?L==="light"?"dark":"light":ln?.tone()??(pt?"dark":"light");O.dataset.glassTone!==le&&(O.dataset.glassTone=le)},K={canvas:Ve,ctx:mn,dirty:!0,visible:!1,button:b,flash:g,pull:P&&b,grow:1,step:(L,le)=>{let re=jt??0,ve=St!==re;ve&&(St+=(re-St)*Math.min(1,L*(re?zo.in:zo.out)),(le||Math.abs(re-St)<.004)&&(St=re,K.dirty=!0));let Be=!!ln?.step(L,le);if(ln&&(Be||Wa)&&(Ma(),K.dirty=!0),Wa=Be,le){Ln.x=Vt.x=on.x=Ln.v=Vt.v=on.v=0,bt.x=$t&&we.current==="apart"?1:0,bt.v=0;for(let Ot of _a)Ot.x=bt.x,Ot.v=0;return ya=bt.x?0:1,Yt=In?1:0,la=rn=sn=0,ua=!1,po(""),sa.x=1,K.grow=1,nt!==1&&(K.dirty=!0),nt=1,!1}let Re=la>0;la=Math.max(0,la-L);let Qe=rn>0;rn=Math.max(0,rn-L);let ft=In||Re||Qe?1:0,Gt=Cn||b&&K.held===!0||Re,An=Gt?Math.min(Ns,Xa()):ft?Math.min(xi,Xa()):1,Dt=dn(Ln,Gt?1:0,Tn.press,L),Kt=dn(Vt,ft,Tn.hoverX,L),Nt=dn(on,ft,Tn.hoverY,L),Va=dn(sa,An,Tn.press,L),cn=we.current==="apart"&&K.visible&&!Cn,Ya=oe.length>0,Rt=$t?dn(bt,cn?1:0,Ya?cn?Tn.budBody:Tn.budIn:cn?Tn.dropletOut:Tn.dropletIn,L):!1;wa=Ya&&cn?wa+L:0;for(let Ot=0;Ot<oe.length;Ot++){let Me=cn&&wa>=Rn.wait+(Ot?Rn.lead+(Ot-1)*Rn.stagger:0);(dn(_a[Ot]??={x:0,v:0},Me?1:0,Me?Tn.budOut:Tn.budIn,L)||cn&&!Me)&&(Rt=!0)}ya=I(ya+(cn?-1:1)*L*12),ua&&(cn||bt.x<_s)&&fo(),sn=I(sn+((Re?1:0)-sn)*Math.min(1,L*(Re?Io.in:Io.out))),!Re&&sn<.004&&(sn=0),Yt=I(Yt+(ft-Yt)*Math.min(1,L*(ft>Yt?Io.even:Io.back)));let Jt=sn*Io.amount*2*Os;po(sn?`${(1+Jt*(Vt.x-Yt)*Q/Math.max(U,1)).toFixed(4)} ${(1+Jt*(on.x-Yt)).toFixed(4)}`:""),K.grow=sa.x;let qn=1-nt>.004;return nt=qn?nt+(1-nt)*Math.min(1,L*14):1,Dt||Kt||Nt||Va||Rt||Re||Qe||ua||sn>0||qn||ve||Be||At&&d&&K.visible},lens:L=>{if(L){U=O.offsetWidth,Q=O.offsetHeight;let me=getComputedStyle(O),It=V=>V.endsWith("%")?Math.min(U,Q)*parseFloat(V)/100:parseFloat(V)||0,Xe=It(me.borderTopLeftRadius);qt=Xe>=Math.min(U,Q)/2-.5?null:Xe;let Qt=[Xe,It(me.borderTopRightRadius),It(me.borderBottomRightRadius),It(me.borderBottomLeftRadius)];xa=qt!==null&&Qt.some(V=>Math.abs(V-Xe)>.01)?Qt:null;let Zt=$t,en=we.current==="none"?[]:[...O.children].filter(V=>V.hasAttribute("data-glass-drop"));$t=en.length>0;let bn=en.length===1?en[0].dataset.glassDrop:"",_t=bn==="above"||bn==="beside";oe=en.length>1||_t?en.map(V=>({x:V.offsetLeft+O.clientLeft+V.offsetWidth/2-U/2,y:V.offsetTop+O.clientTop+V.offsetHeight/2-Q/2,r:V.offsetWidth/2,el:V})).sort((V,gn)=>V.x-gn.x).slice(0,4):[],_n.length=0,Ia=oe.length>1?Math.max(0,U/2-(oe[0].x-oe[0].r-Math.max(0,oe[1].x-oe[1].r-oe[0].x-oe[0].r))):0,ia=bn==="above"?Math.max(0,-Q/2-(oe[0].y-oe[0].r)):0,pn=bn!=="beside"?0:oe[0].x<0?-Math.max(0,-U/2-(oe[0].x-oe[0].r)):Math.max(0,oe[0].x+oe[0].r-U/2),$t!==Zt&&_.wake();let je=_.resolveColor(xr(O.parentElement));if(kn=[je[0],je[1],je[2]],At){let V=N.current.optics,gn=.2126*kn[0]+.7152*kn[1]+.0722*kn[2],it=V?.tintColor||getComputedStyle(O).getPropertyValue("--glass-tint").trim()||(gn>.5?"":V?.dark?.tintColor??""),ce=it?_.resolveColor(it):null,dt=ce?[ce[0],ce[1],ce[2]]:gn>.5?[1,1,1]:[0,0,0];pt=(.2126*dt[0]+.7152*dt[1]+.0722*dt[2]>.5?"light":"dark")==="dark";let{dye:Yn,adaptive:fn,surfaced:xt}=N.current,de=Yn?_.resolveColor(Yn):null;an=de?{color:[de[0],de[1],de[2]],alpha:de[3]}:void 0;let Bn=fn?`${xt}:${pt}`:"";Bn!==Je&&(Je=Bn,ln=Bn?Bs(xt==="clear",pt):null,Bn&&(M.stale=!0),Wn=0),Ma(),Bt=[dt,dt];let wt=pt?{...V,...V?.dark}:V,lt=wt?.borderColor&&(wt.borderAlpha??0)>0?_.resolveColor(wt.borderColor):null;Et=lt?[[lt[0],lt[1],lt[2]],[lt[0],lt[1],lt[2]]]:null,oa=lt?I((wt?.borderAlpha??0)*lt[3]):1;let yt=(wt?.outlineAlpha??0)>0?_.resolveColor(wt?.outlineColor||"#000000"):null;Ua=yt?{color:[yt[0],yt[1],yt[2]],alpha:I((wt?.outlineAlpha??0)*yt[3])}:null,nt=1,Pt=!0}else{let V="glassReady"in O.dataset,gn=O.style.transition;O.style.transition="none",V&&delete O.dataset.glassReady;let it=getComputedStyle(O),ce=_.resolveColor(it.backgroundColor),dt=it.borderTopStyle==="solid"&&parseFloat(it.borderTopWidth)||0,kt=_.resolveColor(it.borderTopColor),Yn=it.backgroundImage!=="none"||it.borderTopStyle!=="solid"&&it.borderTopStyle!=="none";V&&(O.dataset.glassReady="",getComputedStyle(O).backgroundColor),O.style.transition=gn;let fn=Na(kn,[ce[0],ce[1],ce[2]],ce[3]),xt=dt>0&&kt[3]>.02?Na(fn,[kt[0],kt[1],kt[2]],kt[3]):null;co=Yn||ce[3]<.02&&!xt;let de=Pt?Na(Bt[0],Bt[1],nt):fn,Bn=Pt&&Et?Na(Et[0],Et[1],nt):xt??fn,wt=Pt&&(de.some((lt,yt)=>Math.abs(lt-fn[yt])>.004)||!!Et!=!!xt);Bt=[de,fn],Et=xt?[Bn,xt]:null,nt=wt?0:1,Pt=!0,wt&&_.wake()}}if(U<2||Q<2)return null;if(co)return ra&&(ra=!1,delete O.dataset.glassReady),null;let le=I(Ln.x,-.12,1.15),re=Math.max(.5,sa.x),ve=Ge(1,Math.min(Ns,Xa()),le)/re,Be=Q*Os/re,Re=oe.length>0,Qe=$t?I(bt.x,0,Re?1.2:1.06):0,ft=Re?Ia*Qe:Q*(1+yi)*Qe,Gt=ia*(1-Qe),An=Math.abs(pn)*(1-Qe),Dt=Math.sign(pn),Kt=Math.max(1,N.current.restHeight??Q),Nt=Q/2*ve+Be*on.x,Va=(U/2-Q/2)*ve+Be*Ge(Vt.x-on.x,Vt.x*.5,Sn(0,.15,Qe)),cn=Re?Math.ceil((oe[oe.length-1].x-(U/2-Ia))*Rn.overshoot)+2:0,Ya=Math.max(U/2*ve+Be*Vt.x,!Re&&Qe>.001?Va+Nt:0),Rt=K.pulled?.sx??1,Jt=K.pulled?.sy??1,qn=Xn>0?Xn:Rt===1&&Jt===1?0:Math.max(U,Q)<=Te.smallUntil?Te.smallStretchMax:Te.stretchMax,Ot=b?Math.ceil(gr(Q)/4)+3:0,Me=N.current.optics,ja=(Me?.shadow??1)>0,ca=(b?34:34*.6)*Math.max(.05,Me?.shadowSoftness??1)*1.5,lr=((b?22:22*.5)*Math.max(0,Me?.shadowOffset??1)*1.6+ca)/no,fa=ja&&(Me?.shadowSoftness??1)>1?Math.ceil(Kt*ca/no)+8:0,go=Me?.bendMode!=="bezel"?0:Me.bendDepth===void 0?Math.min(.3*Math.min(U,Q),36):I(Me.bendDepth)*Math.min(U,Q)/2,ue=go>0?{depth:go,bend:(Me?.refraction??2)*.5*go,zoom:Me?.zoom,split:.2*Math.max(0,Me?.dispersion??.6),shine:Me?.rimShine}:void 0,Ee=ue&&ue.bend<0?Math.ceil(-ue.bend)+2:0,gt=pt?N.current.surfacedDark:N.current.surfaced,Ie=gt&&gt!=="liquid"?Ds(gt,U,Kt,pt,N.current.floating,N.current.amount):void 0;Ie&&N.current.squircle&&(Ie.squircle=!0,Ie.tint=an,ln?.apply(Ie,an&&Br(an.color,an.alpha)));let Ye=Ie?Math.ceil(2.5*Math.max(aa.frost,Ie.frost??0,Ie.shadow.sigma))+2:0,xo=!Ie&&Me?.frame?Gs(pt):void 0,wo=xo?ye?14:26:0,$o=me=>Math.max(8,Ye,wo,Math.ceil(Ya*(1+me)-U/2+2),Ot,cn,fa,Ee,pn?Math.ceil(Math.abs(pn))+10:0),qo=me=>Math.max(10,Ye,wo,Math.ceil(Nt*(1+me)-Q/2+2),Ot,Math.ceil(fa/3),Ee,ia?Math.ceil(ia)+10:0),_e=$o(qn),Sa=qo(qn),rt=Math.max(Ie?Ye+Ie.shadow.y:ja?Math.round(Kt*Math.max(.8,lr+.08)+4)+(fa?8:0):Sa,Ee),st=Sa+(ae>0||qe>0?(Pr-(Math.ceil(Q)+Sa+rt)%Pr)%Pr:0),Ta=qn?{x:_e-$o(0),top:Sa-qo(0)}:void 0,yo=ae>0&&!ye?(Gr-(Math.ceil(U)+2*_e)%Gr)%Gr:0,vo=`${_e+U/2}px ${st+Q/2}px`,Ut=Rt===1&&Jt===1?"":`${(1/Rt).toFixed(6)} ${(1/Jt).toFixed(6)}`;(Ut!==_o||Ut&&vo!==mo)&&(Ve.style.transformOrigin=mo=vo,Ve.style.scale=_o=Ut);let da=O.getBoundingClientRect(),ha=I(Ln.x),Mo=Kt/no,Eo=Ge(no*.42,62,ha),Ka=qt===null?999:qt*(Nt/(Q/2)),Vo=xa?xa.map(me=>me*(Nt/(Q/2))):void 0,{optics:Z,covers:Ja}=N.current,Qa=Ja||Ie?.kitLight!==void 0?St:0,Vn=Qa?Ge(N.current.tint,Math.max(N.current.tint,zo.tint),Qa):N.current.tint,So=Qa?Ge(N.current.blur,Math.max(N.current.blur,zo.blur),Qa):N.current.blur,Yo=I(pt?Z?.dark?.tint??Vn:Vn);Ie?.kitLight!==void 0&&(Ie.kitLight=Yo);let To=Math.max(I(Z?.light??1,0,3),1e-4),Ro=Q*.34*Jt*Sn(0,.15,Qe)*(1-Sn(.8,1,Qe)),zt=Math.hypot(Nt*Jt,ft*ve*Rt/2)-Nt*Jt,ko=Re?oe.flatMap((me,It)=>{let Xe=Math.min(_a[It]?.x??0,1+Rn.overshoot),Qt=Ge(Rn.seed,1,Sn(0,Math.min(1,Rn.grown+It*Rn.grownStep),Xe)),Zt=Ge(Ge(oe[0].x,me.x,I(Rn.from)),me.x,Xe);if(za(It,Zt-me.x,Qt,I(Xe)),Xe<=.001)return[];let en=Kt*Rn.softness*Sn(0,.15,Xe)*(1-Sn(.8,1,Xe));return[{x:Zt,y:me.y+Gt/2,r:me.r*Qt,k:en*(1-.6*ya)}]}):void 0,Ra=L?new Map:void 0;return{left:-_e-O.clientLeft,top:-st-O.clientTop,width:U+2*_e+yo,height:Q+st+rt,room:Ta,unit:Mo,cx:_e+U/2,cy:st+Q/2-Gt/2,hx:((U/2-ft/2)*ve+Be*Vt.x)*Rt+An/2,hy:Nt*Jt+Gt/2,radius:Ka,corners:Vo,bodyX:-ft/2*ve*Rt+Dt*An/2,droplets:ko,droplet:!Re&&Qe>.001?{x:Va*Rt,r:Nt*Jt,k:Ge(Ro,Math.min(Ro,4*zt),ya)}:void 0,bevel:(qt===null?Eo:Math.min(Eo,Ka/Mo*1.2))*Math.max(.05,Z?.bevel??1),band:qt===null||$t?void 0:Eo*.35*Math.max(.05,Z?.bendDepth??1),face:Ie,frame:xo,shadow:.12*Ge(.55,1,ha)*Math.max(0,Z?.shadow??1)/To,shadowSoftness:34*Ge(.6,1,ha)*Math.max(.05,Z?.shadowSoftness??1),shadowOffset:22*Ge(.5,1,ha)*Math.max(0,Z?.shadowOffset??1),shadowFlush:Z?.shadowFlush,strength:To,tune:Z&&{rim:Z.rim,rimWidth:Z.rimWidth,fresnel:Z.fresnel,inner:Z.inner,reflection:Z.reflection,caustic:Z.caustic,mirror:Z.mirror,bendCurve:Z.bendCurve,bendDepth:Z.bendDepth,saturation:Z.saturation,frostEdge:Z.frostEdge},color:Na(Bt[0],Bt[1],nt),border:Et?Na(Et[0],Et[1],nt):void 0,borderAlpha:At?oa:void 0,borderWidth:At?Z?.borderWidth:void 0,outline:At&&Ua?{...Ua,width:Math.max(0,Z?.outlineWidth??1)}:void 0,surface:kn,edgeClear:.2,cursorLight:Z?.cursorLight??!0,pointerLight:Z?.pointerLight??!0,reflection:At?{height:Kt,live:d,paint:(me,It)=>{let Xe=O.getBoundingClientRect(),Qt={left:Xe.left+(Xe.width-U)/2-_e,top:Xe.top+(Xe.height-Q)/2-st,width:U+2*_e+yo,height:Q+st+rt};ks(me,(c?O.closest(c):null)??document.body,Qt,It,{skip:Zt=>Zt===O||Zt.hasAttribute("data-glass-skip")||!!S&&Zt.matches(S),onStale:Tt,seen:Ra})}}:void 0,refraction:At?{front:!1,paint:(me,It,Xe)=>{me.translate(_e,st);let Qt=is(kn),Zt=Qt!==M.fill;M.fill=Qt;let en=(c?O.closest(c):null)??document.body,bn=O.getBoundingClientRect(),_t=bn.left+(bn.width-U)/2,je=bn.top+(bn.height-Q)/2,V=me.canvas,gn=`${V.width}:${V.height}:${Math.round(_t*2)}:${Math.round(je*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,it=performance.now();M.ctx||(M.ctx=M.canvas.getContext("2d"));let ce={left:_t-_e,top:je-st,right:_t+U+_e,bottom:je+Q+rt},dt=_t-M.lx+scrollX-M.sx,kt=je-M.ly+scrollY-M.sy,Yn=M.pinned.filter(He=>{let Ct=He.getBoundingClientRect();return Ct.width>0&&Ct.height>0&&Ct.right>ce.left&&Ct.left<ce.right&&Ct.bottom>ce.top&&Ct.top<ce.bottom}),fn=scrollX===M.sx&&scrollY===M.sy?Yn.every(He=>M.painted.includes(He)):M.rigid&&!Yn.length&&!M.pins.some(He=>He.right>dt-_e&&He.left<dt+U+_e&&He.bottom>kt-st&&He.top<kt+Q+rt),xt=!d&&fn&&M.size===`${V.width}:${V.height}`&&Math.abs(dt)<.05&&Math.abs(kt)<.05,de=me.getTransform(),Bn=gn!==M.key,wt=!d&&M.ex+M.ey>0&&fn&&de.a===M.a&&de.d===M.d&&dt-_e>M.box.left-.05&&kt-st>M.box.top-.05&&dt+U+_e<M.box.right+.05&&kt+Q+rt<M.box.bottom+.05,lt=M.scrolled;M.scrolled=!1,M.near!==K.near&&(M.near=K.near,M.stale=!0);let yt=it-M.at>(d?12:120),Co=xt&&lt,Pn=!1,jn=!!M.ctx&&(M.stale||(wt?Zt:Bn&&!xt||yt&&!Co));if(clearTimeout(M.timer),M.timer=0,M.ctx&&jn){M.stale=!1,M.key=gn,M.at=it,M.size=`${V.width}:${V.height}`,M.lx=_t,M.ly=je,M.sx=scrollX,M.sy=scrollY;let He=d?0:ae,Ct=d?0:qe,Ze=Math.round(He*de.a),ma=Math.round(Ct*de.d);M.ex=Ze,M.ey=ma,M.a=de.a,M.d=de.d,M.e=de.e,M.f=de.f,M.box={left:-_e-He,top:-st-Ct,right:U+_e+He,bottom:Q+rt+Ct};let Ko={left:ce.left-He,top:ce.top-Ct,right:ce.right+He,bottom:ce.bottom+Ct};(M.canvas.width!==V.width+2*Ze||M.canvas.height!==V.height+2*ma)&&(M.canvas.width=V.width+2*Ze,M.canvas.height=V.height+2*ma);let La=M.others<4||M.taken%24<2;M.taken++,La||(M.notes.length=0);let Fa=La?Ts(M.ctx,M.notes):M.ctx;Fa.setTransform(1,0,0,1,0,0),Fa.clearRect(0,0,M.canvas.width,M.canvas.height),Fa.setTransform(de.a,de.b,de.c,de.d,de.e+Ze,de.f+ma);let Kn={pinned:[],touched:!1,loose:!1,text:!1,within:{left:_t,top:je,right:_t+U,bottom:je+Q}};Rr(Fa,en,{origin:{left:_t,top:je},region:Ko,pinnedIn:ce,skip:Gn=>Gn===O||Gn.hasAttribute("data-glass-skip")||!!K.near?.includes(Gn)||!!S&&Gn.matches(S),onStale:()=>{M.stale=!0,K.dirty=!0,_.wake()},found:Kn,seen:Ra}),Pn=La&&Rs(),La&&(M.others=Pn?0:M.others+1),Pn||M.changes++,(N.current.covers||N.current.surfaced==="hybrid")&&Ha(Kn.text),ln&&Xo({x:de.e+Ze,y:de.f+ma,a:de.a,d:de.d}),M.pinned=Kn.pinned,M.rigid=!Kn.loose,M.painted=[],M.pins=[];for(let Gn of Kn.touched?Kn.pinned:[]){let tn=Gn.getBoundingClientRect();tn.width>0&&tn.height>0&&tn.right>ce.left&&tn.left<ce.right&&tn.bottom>ce.top&&tn.top<ce.bottom&&(M.painted.push(Gn),M.pins.push({left:tn.left-_t,top:tn.top-je,right:tn.right-_t,bottom:tn.bottom-je}))}}let ka=wt&&!jn,Lo=ka?-Math.round(M.ex+M.a*dt+M.e-de.e):-M.ex,xn=ka?-Math.round(M.ey+M.d*kt+M.f-de.f):-M.ey,Ca=`${V.width}:${V.height}:${Lo}:${xn}`,jo=Ca!==M.read;M.read=Ca;let pe=Zt||jo||jn&&!Pn;return(pe||!Xe)&&(me.fillStyle=Qt,me.fillRect(-_e,-st,U+2*_e+yo,Q+st+rt),me.save(),me.setTransform(1,0,0,1,0,0),me.drawImage(M.canvas,Lo,xn),me.restore()),(ka?!xt||!lt&&it-M.at>sr.after:Co&&yt&&!jn)&&Mi(He=>M.timer=He,()=>{M.stale=!0,K.repaint=!0,_.wake()}),ka&&jo&&(Hs=it),pe||Pn&&"same"},refract:Ge(44,37,ha)*Math.max(0,Z?.refraction??1),magnify:Math.max(0,Z?.magnify??0),dispersion:Math.max(0,Z?.dispersion??.12),blurCenter:Math.max(0,Z?.clearBlur??.35),blurEdge:Math.max(0,Z?.clearBlurEdge??2.2),frost:Ie?0:Yo,blur:Ie?Ie.frost??aa.frost:So,blurMix:Z?.frostMix,radial:Z?.bendMode==="radial"?.065*Math.max(0,Z?.refraction??1):void 0,bezel:ue}:void 0,screenX:da.left+da.width/2,screenY:da.top+da.height/2,scale:da.width/Math.max(U*Rt,.001)}},drawn:()=>{ra||(ra=!0,O.dataset.glassReady="")},lost:()=>{delete O.dataset.glassReady,ra||delete O.dataset.glassTone,K.grow=1}},$a=()=>O.matches(":disabled, [aria-disabled='true']"),Tt=()=>{K.dirty=!0,_.wake()};Se.current=Tt,Oe.current=()=>{!b||O.matches(":disabled")||($t&&we.current==="merged"&&bt.x>=_s?ua=!0:fo(),Tt())},Fe.current=()=>{!b||O.matches(":disabled")||(In&&(Vt.v+=rr.x,on.v+=rr.y),la=Math.max(0,Ae.current??Is),_.light(K),Tt())},Us.set(O,()=>{_.light(K),Tt()}),zs.set(O,(L,le,re)=>{Xn!==re&&(K.dirty=!0),Xn=re,K.pulled={x:0,y:0,sx:L,sy:le},K.repaint=!0,_.wake()});let ir=()=>{Us.delete(O),zs.delete(O)},Ho=()=>{!b||$a()||(Cn=!0,_.wake())},qa=()=>{Cn=!1,_.wake()},ct=L=>{!b||L.pointerType!=="mouse"||$a()||(In=!0,Tt())},un=()=>{Cn=!1,In=!1,Tt()},at=(v?O.closest(v):null)??O;at!==O&&(K.pressArea=at),at.addEventListener("pointerdown",Ho),at.addEventListener("pointerup",qa),at.addEventListener("pointercancel",qa),at.addEventListener("pointerenter",ct),at.addEventListener("pointerleave",un);let E=new IntersectionObserver(L=>{let le=L[L.length-1];K.visible=le.isIntersecting;let{width:re,height:ve}=le.boundingClientRect;At&&K.parts&&!K.parts.includes("pass")&&re*ve*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&_.prepare(K.parts=[...K.parts,"pass"]),Tt()});E.observe(O);let Wo=new ResizeObserver(Tt);Wo.observe(O),O.addEventListener("glass-measure",Tt);let Ea=new MutationObserver(Tt);Ea.observe(O,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let ot=L=>{let le=L.target instanceof Element?L.target:null;if(!le)M.scrolled=!0;else if(le.contains(O))M.stale=!0;else{let re=le.getBoundingClientRect(),ve=Ve.getBoundingClientRect();if(!(re.right>ve.left&&re.left<ve.right&&re.bottom>ve.top&&re.top<ve.bottom))return}K.repaint=!0,_.wake()};At&&addEventListener("scroll",ot,{passive:!0,capture:!0});let ze=[];if(At){let{surfaced:L,surfacedDark:le,optics:re,squircle:ve,restHeight:Be}=N.current,Re=!1;if(L==="hybrid"){let[Gt,An,Dt]=_.resolveColor(xr(O.parentElement));Re=.2126*Gt+.7152*An+.0722*Dt<=.5}let Qe=Re?le:L,ft=!!Qe&&Qe!=="liquid";ft?ze.push("face"):re?.frame&&ze.push("frame"),ft&&Re&&ze.push("lit"),!ft&&re?.bendMode&&re.bendMode!=="edge"&&ze.push("bend"),(ve||re?.frame||re?.bendMode||Be!==void 0)&&ze.push("pass")}let Fn=we.current==="merged"&&!!O.querySelector(':scope > :is([data-glass-drop="beside"], [data-glass-drop="above"])');return K.parts=we.current==="apart"||Fn?[...ze,"drops"]:ze,_.add(K),we.current==="merged"&&!Fn&&_.prepare([...ze,"drops"],!0),()=>{_.remove(K),clearTimeout(M.timer),clearTimeout(Hn),clearTimeout(va),mn.clearRect(0,0,Ve.width,Ve.height),E.disconnect(),Wo.disconnect(),O.removeEventListener("glass-measure",Tt),Ea.disconnect(),removeEventListener("scroll",ot,{capture:!0}),at.removeEventListener("pointerdown",Ho),at.removeEventListener("pointerup",qa),at.removeEventListener("pointercancel",qa),at.removeEventListener("pointerenter",ct),at.removeEventListener("pointerleave",un),delete O.dataset.glassReady,delete O.dataset.glassTone,O.style.removeProperty("--glass-bend");for(let L of oe)for(let le of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])L.el.style.removeProperty(le);Ve.style.scale="",Se.current=null,Fe.current=null,Oe.current=null,ir()}},[a,c,d,ae,qe,ye,S,v,w,b,g,P]),ts(mr,{children:[to(Si,{}),to("canvas",{ref:tt,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}tr()&&(document.documentElement.classList.add("glass"),document.querySelectorAll("[data-glass]").forEach(a=>{a.setAttribute("data-glass-host","");let t=a.dataset.glass;ns(a,Ws,t==="tinted"?{material:"tinted",pull:!1}:{surface:t,pull:!1})}));})();
