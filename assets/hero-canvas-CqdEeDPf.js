import{A as e,F as t,N as n,O as r,P as i,T as a,_ as o,d as s,f as ee,k as c,m as te,n as ne,o as l,p as re,r as u,u as ie,v as ae,w as oe,x as se}from"./three.module-zcbYOKML.js";import{n as ce}from"./index-yU7nBxpR.js";var d={dark:{blue:3900150,purple:0xa855f7,orange:0xf97316,opacity:.9},light:{blue:1981066,purple:8266446,orange:0xc2410c,opacity:.92}};function f(e=`dark`){return d[e]||d.dark}var p=`
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,m=`
  precision highp float;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uBlue;
  uniform vec3 uPurple;
  uniform vec3 uOrange;
  varying vec3 vLocalPos;

  float gyroid(vec3 p) {
    return dot(sin(p), cos(p.yzx));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * gyroid(p);
      p = p.yzx * 1.93 + vec3(1.7, -2.3, 1.3) + vec3(0.45 * v);
      a *= 0.52;
    }
    return v;
  }

  void main() {
    float t = mod(uTime, 1000.0);
    vec3 p = vLocalPos * 2.1;

    vec3 warp = vec3(
      fbm(p + vec3(t * 0.35, -t * 0.25, t * 0.20)),
      fbm(p.yzx + vec3(-t * 0.28, t * 0.38, -t * 0.22) + vec3(4.2, -1.5, 2.7)),
      fbm(p.zxy + vec3(t * 0.22, t * 0.31, -t * 0.34) + vec3(-3.1, 5.4, -2.2))
    );
    vec3 q = p + warp * 0.85;

    float n1 = fbm(q + vec3(t * 0.22, 0.0, -t * 0.16));
    float n2 = fbm(q.yzx + vec3(3.4, -2.1, 1.9) - vec3(0.0, t * 0.24, t * 0.18));
    float n3 = fbm(q.zxy + vec3(-2.7, 3.8, -4.1) + vec3(-t * 0.19, t * 0.15, 0.0));

    float wB = pow(0.5 + 0.5 * sin(n1 * 2.3 + 0.4), 2.1) + 0.02;
    float wP = pow(0.5 + 0.5 * sin(n2 * 2.3 + 2.5), 2.1) + 0.02;
    float wO = pow(0.5 + 0.5 * sin(n3 * 2.3 + 4.6), 2.1) + 0.02;
    float wSum = wB + wP + wO;

    vec3 color = (uBlue * wB + uPurple * wP + uOrange * wO) / wSum;
    gl_FragColor = vec4(color, uOpacity);
    #include <colorspace_fragment>
  }
`;function le(e=`dark`){let t=f(e);return new c({uniforms:{uTime:{value:0},uOpacity:{value:t.opacity},uBlue:{value:new l(t.blue)},uPurple:{value:new l(t.purple)},uOrange:{value:new l(t.orange)}},vertexShader:p,fragmentShader:m,transparent:!0,depthWrite:!1,toneMapped:!1})}function ue(e,t=`dark`){if(!e?.uniforms)return;let n=f(t);e.uniforms.uBlue.value.setHex(n.blue),e.uniforms.uPurple.value.setHex(n.purple),e.uniforms.uOrange.value.setHex(n.orange),e.uniforms.uOpacity.value=n.opacity}var h={dark:{core:0xe8655a,particles:2712319,particlesAlt:0xe8655a},light:{core:0xd44e43,particles:1657041,particlesAlt:0xd44e43}};function g(c){if(!c)return null;let l={destroyed:!1},d=c.clientWidth||600,p=c.clientHeight||600,m=0,g=0,_=0,v=0,y=()=>Math.min(window.devicePixelRatio,window.innerWidth<=768?1.5:2),b=new i({alpha:!0,antialias:!0});b.setSize(d,p),b.setPixelRatio(y()),b.setClearColor(0,0),c.appendChild(b.domElement);let x=new r,S=new se(50,d/p,.1,100);S.position.set(0,0,6);function C(){return document.documentElement.getAttribute(`data-theme`)||`dark`}function w(){return h[C()]||h.dark}let de=w(),T=new ie;x.add(T);let E=new s(1.22,1),D=new t(E),O=le(C()),k=new te(D,O);T.add(k);let A=new e(.8,16,16),j=new ae({color:f(C()).purple,transparent:!0,opacity:.07}),fe=new o(A,j);T.add(fe);let M=new u,N=new Float32Array(540);for(let e=0;e<180;e++){let t=e/180*Math.PI*2+(Math.random()-.5)*.7,n=1.6+Math.random()*2.2,r=(Math.random()-.5)*2.4;N[e*3]=Math.cos(t)*n,N[e*3+1]=Math.sin(t)*n*Math.cos(r)+(Math.random()-.5)*.35,N[e*3+2]=Math.sin(r)*n*.85+(Math.random()-.5)*.7}M.setAttribute(`position`,new ne(N,3));let P=new a({color:de.particles,size:.046,transparent:!0,opacity:.55,sizeAttenuation:!0}),F=new oe(M,P);x.add(F);let pe=[1.67,1.94].map((e,t)=>{let r=Array.from({length:128},(t,r)=>{let i=r*Math.PI/64;return new n(e*Math.cos(i),e*Math.sin(i),0)}),i=new re(new u().setFromPoints(r),new ee({color:t?9791454:4618471,transparent:!0,opacity:.42}));return i.rotation.set(1.21+t*.15,0,t),T.add(i),i}),I=!1,L,R=matchMedia(`(prefers-reduced-motion: reduce)`);function z(){cancelAnimationFrame(L),I&&!document.hidden&&(L=requestAnimationFrame(Z))}let B=new IntersectionObserver(([e])=>{I=e.isIntersecting,z()});B.observe(c),document.addEventListener(`visibilitychange`,z),R.addEventListener(`change`,z);let V=0,H=0,U=0,W=0,G=1,K=0;function q(e){if(_=(e.clientX/window.innerWidth-.5)*2,v=(e.clientY/window.innerHeight-.5)*2,c){let t=c.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=Math.hypot(e.clientX-n,e.clientY-r),a=t.width*.9;H=Math.max(0,Math.min(1,1-i/a))}}function J(){_=0,v=0,H=0}window.addEventListener(`pointermove`,q,{passive:!0}),document.addEventListener(`mouseleave`,J,{passive:!0});let Y=new MutationObserver(()=>{let e=C(),t=w();ue(O,e),j.color.setHex(f(e).purple),P.color.setHex(t.particles),z()});Y.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]}),b.domElement.style.opacity=`0`;function me(e=0){ce.to(b.domElement,{opacity:1,duration:1.2,delay:e,ease:`power2.out`})}let X=performance.now();function Z(){if(l.destroyed)return;R.matches||(L=requestAnimationFrame(Z));let e=performance.now();if(!R.matches&&(e-X<16||document.querySelector(`.resume-modal.is-open,.mobile-drawer.is-active`)))return;let t=Math.min((e-X)/1e3,.1);X=e;let n=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(m+=(_-m)*.06,g+=(v-g)*.06,V+=(H-V)*.08,n)k.rotation.y+=.15*t,F.rotation.y+=.08*t;else{let n=(.32+V*.72)*t;pe.forEach((t,r)=>{t.rotation.z+=n,t.rotation.y=Math.sin(e*32e-5+r*3)*.56}),k.rotation.y+=n,k.rotation.x+=n*.5,F.rotation.y+=(.14+V*.22)*t,F.rotation.x=-g*.12;let r=m*.85,i=-g*.65,a=1+V*.12,o=V;U+=(i-U)*.07,W+=(r-W)*.07,G+=(a-G)*.08,K+=(o-K)*.08,T.rotation.x=U,T.rotation.y=W,T.rotation.z=m*.15,T.scale.set(G,G,G);let s=f(C());O.uniforms.uTime.value=e*.001,O.uniforms.uOpacity.value=s.opacity+K*.25,j.opacity=.07+K*.14,S.position.x=m*.35,S.position.y=-g*.25,S.lookAt(0,0,0)}b.render(x,S)}z();function Q(){if(!c||l.destroyed)return;let e=c.clientWidth,t=c.clientHeight;e<=0||t<=0||(d=e,p=t,S.aspect=e/t,S.updateProjectionMatrix(),b.setSize(e,t),b.setPixelRatio(y()))}let $=new ResizeObserver(()=>{Q(),z()});return $.observe(c),window.addEventListener(`resize`,Q),{fadeIn:me,destroy(){l.destroyed=!0,cancelAnimationFrame(L),B.disconnect(),R.removeEventListener(`change`,z),document.removeEventListener(`visibilitychange`,z),Y.disconnect(),$.disconnect(),window.removeEventListener(`pointermove`,q),document.removeEventListener(`mouseleave`,J),window.removeEventListener(`resize`,Q),E.dispose(),D.dispose(),O.dispose(),A.dispose(),j.dispose(),M.dispose(),P.dispose(),b.dispose(),b.domElement.parentNode&&b.domElement.parentNode.removeChild(b.domElement)}}}export{g as initHeroCanvas};