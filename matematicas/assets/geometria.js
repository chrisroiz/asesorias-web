/* ==========================================================
   Geometría · triángulos, plano cartesiano y rectas
   Depende de compartido/base.js (objeto A). Todo queda en G.
   ========================================================== */
'use strict';
const G=(()=>{
const{$,$$,S,T,f,nf,ri}=A;
/* ---------- 1. Trigonometría en grados y vectores ---------- */
const RD=Math.PI/180,sn=x=>Math.sin(x*RD),cs=x=>Math.cos(x*RD),tn=x=>Math.tan(x*RD);
const lim1=x=>Math.max(-1,Math.min(1,x)),asinD=x=>Math.asin(lim1(x))/RD,acosD=x=>Math.acos(lim1(x))/RD,atanD=x=>Math.atan(x)/RD;
const V=(x,y)=>({x,y}),add=(p,q)=>V(p.x+q.x,p.y+q.y),sub=(p,q)=>V(p.x-q.x,p.y-q.y),mul=(p,k)=>V(p.x*k,p.y*k),len=p=>Math.hypot(p.x,p.y),unit=p=>{const l=len(p)||1;return V(p.x/l,p.y/l)},mid=(p,q)=>mul(add(p,q),.5);
const pts=(...a)=>a.map(p=>p.x+','+p.y).join(' ');
const COL={A:'var(--ca)',B:'var(--cb)',C:'var(--cc)'},K3=['A','B','C'],SD=['a','b','c'],ENDS={a:['B','C'],b:['A','C'],c:['A','B']};

/* ---------- 2. Resolver triángulos ---------- */
function full(a,b,c){const A=acosD((b*b+c*c-a*a)/(2*b*c)),B=acosD((a*a+c*c-b*b)/(2*a*c));return{a,b,c,A,B,C:180-A-B}}
function solve(g){
  const ns=SD.filter(s=>g[s]!=null).length,na=K3.filter(K=>g[K]!=null).length;
  if(ns===3)return full(g.a,g.b,g.c);
  if(na>=2){let{A,B,C}=g;if(A==null)A=180-B-C;if(B==null)B=180-A-C;if(C==null)C=180-A-B;
    const k=g.a!=null?g.a/sn(A):g.b!=null?g.b/sn(B):g.c/sn(C);return{a:k*sn(A),b:k*sn(B),c:k*sn(C),A,B,C}}
  for(const s of SD){const K=s.toUpperCase(),[p,q]=SD.filter(x=>x!==s);
    if(g[K]!=null&&g[p]!=null&&g[q]!=null){const r={...g};r[s]=Math.sqrt(g[p]**2+g[q]**2-2*g[p]*g[q]*cs(g[K]));return full(r.a,r.b,r.c)}}
  const ps=SD.find(s=>g[s]!=null&&g[s.toUpperCase()]!=null),pa=ps.toUpperCase(),os=SD.find(s=>s!==ps&&g[s]!=null);
  return solve({[ps]:g[ps],[pa]:g[pa],[os.toUpperCase()]:asinD(g[os]*sn(g[pa])/g[ps])})}
const measure=P=>full(len(sub(P.B,P.C)),len(sub(P.A,P.C)),len(sub(P.A,P.B)));
const model=t=>({A:V(0,0),B:V(t.c,0),C:V(t.b*cs(t.A),t.b*sn(t.A))});
/* Encaja puntos en un dibujo de W × H */
function fit(list,W,H,pad=50){const xs=list.map(p=>p.x),ys=list.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const s=Math.min((W-2*pad)/((x1-x0)||1),(H-2*pad)/((y1-y0)||1)),ox=(W-(x1-x0)*s)/2,oy=(H-(y1-y0)*s)/2;
  const m=p=>V(ox+(p.x-x0)*s,H-oy-(p.y-y0)*s);m.s=s;return m}
const mapP=(P,m)=>({A:m(P.A),B:m(P.B),C:m(P.C)});

/* ---------- 3. Dibujar triángulos ---------- */
function arc(g,O,P1,P2,r,col,dim,cls){const u1=unit(sub(P1,O)),u2=unit(sub(P2,O)),s=add(O,mul(u1,r)),e=add(O,mul(u2,r)),cr=u1.x*u2.y-u1.y*u2.x;
  S('path',{d:`M${O.x} ${O.y}L${s.x} ${s.y}A${r} ${r} 0 0 ${cr>0?1:0} ${e.x} ${e.y}Z`,class:cls,style:`fill:${col};fill-opacity:${dim?.04:.2};stroke:${col};stroke-width:1.5;opacity:${dim?.3:1}`},g)}
/* Marca de ángulo recto en O */
function rmark(g,O,p1,p2,s=15){const u1=unit(sub(p1,O)),u2=unit(sub(p2,O)),a=add(O,mul(u1,s)),c=add(O,mul(u2,s)),b=add(a,mul(u2,s));
  S('path',{d:`M${a.x} ${a.y}L${b.x} ${b.y}L${c.x} ${c.y}`,style:'fill:none;stroke:var(--ink);stroke-width:1.6'},g)}
/* o: side{}, ang{}, names{}, known[], q[], focus, r, sw, noFill, arcs, off, nd, ad */
function drawTri(g,P,o={}){
  const cen=mul(add(add(P.A,P.B),P.C),1/3),kn=o.known,q=o.q||[],st=k=>!kn||kn.includes(k)?1:q.includes(k)?2:0,r=o.r||28;
  if(!o.noFill)S('polygon',{points:pts(P.A,P.B,P.C),class:'tfill'},g);
  for(const s of SD){const K=s.toUpperCase(),[u,v]=ENDS[s],dim=o.focus&&o.focus!==K,m=st(s);
    S('line',{x1:P[u].x,y1:P[u].y,x2:P[v].x,y2:P[v].y,'stroke-linecap':'round',style:`stroke:${m?COL[K]:'var(--mut)'};stroke-width:${o.focus===K?9:m===1?(o.sw||5):m===2?4:2.5};opacity:${dim?.2:m?1:.55}${m===1?'':';stroke-dasharray:8 7'}`},g);
    const t=o.side&&o.side[s];if(t){const mm=mid(P[u],P[v]),p=add(mm,mul(unit(sub(mm,cen)),o.off||22));T(g,p.x,p.y+6,t,{class:'sl',style:`fill:${COL[K]};opacity:${dim?.3:1}`})}}
  for(const K of K3){const[p1,p2]=K3.filter(k=>k!==K),dim=o.focus&&o.focus!==K;
    if(o.arcs!==false&&st(K))arc(g,P[K],P[p1],P[p2],r,COL[K],dim);
    const n=o.names?o.names[K]:K;if(n){const p=add(P[K],mul(unit(sub(P[K],cen)),o.nd||25));T(g,p.x,p.y+8,n,{class:'vl',style:`fill:${COL[K]};opacity:${dim?.3:1}`})}
    const t=o.ang&&o.ang[K];if(t){const bis=unit(add(unit(sub(P[p1],P[K])),unit(sub(P[p2],P[K])))),p=add(P[K],mul(bis,r+(o.ad||28)));T(g,p.x,p.y+5,t,{class:'al',style:`fill:${COL[K]};opacity:${dim?.3:1}`})}}}
function handles(g,P){for(const K of K3){const h=S('g',{'data-v':K,class:'hd'},g);S('circle',{cx:P[K].x,cy:P[K].y,r:28,class:'hit'},h);S('circle',{cx:P[K].x,cy:P[K].y,r:11,class:'dt',style:`fill:${COL[K]}`},h)}}
/* Punto del puntero en coordenadas del viewBox */
function punto(svg,e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
/* Arrastre genérico: mover(clave, punto). Cualquier elemento con data-v se puede arrastrar */
function arrastrar(svg,mover){let k=null;svg.classList.add('drag');
  svg.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-v]');if(!h)return;k=h.dataset.v;try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(k)mover(k,punto(svg,e))});
  const end=()=>{k=null};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end)}
function dragLab(svg,P,draw){const vb=svg.viewBox.baseVal;arrastrar(svg,(k,q)=>{const n={...P,[k]:V(Math.max(34,Math.min(vb.width-34,q.x)),Math.max(34,Math.min(vb.height-34,q.y)))},m=measure(n);if(Math.min(m.A,m.B,m.C)>6&&Math.min(m.a,m.b,m.c)>50){P[k]=n[k];draw()}})}
function rightAt(g,P,m){for(const K of K3)if(Math.abs(m[K]-90)<.5){const[p1,p2]=K3.filter(k=>k!==K);rmark(g,P[K],P[p1],P[p2])}}
/* Triángulo resuelto t con etiquetas L; o.under y o.over dibujan detrás y delante */
function figT(g,t,L,o={}){const vb=g.ownerSVGElement.viewBox.baseVal,M=model(t),ex=[M.A,M.B,M.C,...(o.extra?o.extra(M):[])],m=fit(ex,vb.width,vb.height,o.pad||58),P=mapP(M,m);
  if(o.under)o.under(g,P,m,M);const side={},ang={},known=[];
  for(const s of SD){if(L[s]!=null){side[s]=L[s];known.push(s)}else side[s]=(o.q||[]).includes(s)?'?':''}
  for(const K of K3){if(L[K]!=null){ang[K]=L[K];known.push(K)}else ang[K]=(o.q||[]).includes(K)?'?':''}
  drawTri(g,P,{known,q:o.q,side,ang,names:o.names});if(o.over)o.over(g,P,m,M)}

/* ---------- 4. Ejercicios de oblicuángulos (M2 y M3) ---------- */
const ORD=['A','B','C','a','b','c'];
function steps(ex){const g=ex.given,t=solve(g),k=ex.ask,L=[];const gs=SD.filter(s=>g[s]!=null),ga=K3.filter(K=>g[K]!=null),u=ex.unit?' '+ex.unit:'';
  if(k===k.toLowerCase()){const K=k.toUpperCase();
    if(ga.length>=2){const ps=gs[0],pa=ps.toUpperCase(),th=K3.find(X=>g[X]==null);
      if(th===pa||th===K)L.push(`Tercer ángulo: ${th} = 180° − ${ga.map(X=>nf(g[X])+'°').join(' − ')} = ${nf(t[th])}°.`);
      L.push(`Par completo: ${ps} = ${nf(g[ps])} con ${pa} = ${nf(t[pa])}°. Ley de senos: ${k} / sen ${K} = ${ps} / sen ${pa}.`);
      L.push(`Despeja: ${k} = ${ps} · sen ${K} / sen ${pa} = ${nf(g[ps])} · ${f(sn(t[K]),4)} / ${f(sn(t[pa]),4)}.`);
      L.push(`Resultado: <b>${k} = ${f(t[k])}${u}</b>.`)}
    else{const[p,q]=SD.filter(s=>s!==k),cr=2*g[p]*g[q]*cs(g[K]),s2=g[p]**2+g[q]**2;
      L.push(`No hay par completo y ${K} está entre ${p} y ${q}: caso LAL, ley de cosenos.`);
      L.push(`${k}² = ${p}² + ${q}² − 2${p}${q} · cos ${K} = ${nf(g[p])}² + ${nf(g[q])}² − 2(${nf(g[p])})(${nf(g[q])}) · cos ${nf(g[K])}°.`);
      L.push(`${k}² = ${nf(s2)} − ${nf(2*g[p]*g[q])}(${f(cs(g[K]),4)}) = ${nf(s2)} ${cr>=0?'−':'+'} ${f(Math.abs(cr))} = ${f(t[k]**2)}.`);
      L.push(`Raíz cuadrada: <b>${k} = √${f(t[k]**2)} = ${f(t[k])}${u}</b>.`)}}
  else{const ks=k.toLowerCase();
    if(gs.length===3){const[p,q]=SD.filter(s=>s!==ks),num=g[p]**2+g[q]**2-g[ks]**2,den=2*g[p]*g[q];
      L.push('Tienes los tres lados: caso LLL, ley de cosenos despejada para el ángulo.');
      L.push(`cos ${k} = (${p}² + ${q}² − ${ks}²) / (2${p}${q}) = (${nf(g[p]**2)} + ${nf(g[q]**2)} − ${nf(g[ks]**2)}) / ${nf(den)} = ${nf(num)} / ${nf(den)} = ${f(num/den,4)}.`);
      L.push(`${k} = cos⁻¹(${f(num/den,4)}) = <b>${f(t[k])}°</b>.${t[k]>90?' El coseno es negativo: el ángulo es obtuso.':''}`)}
    else{const pa=ga[0],ps=pa.toLowerCase(),v=g[ks]*sn(g[pa])/g[ps];
      L.push(`Par completo: ${ps} = ${nf(g[ps])} con ${pa} = ${nf(g[pa])}°. Ley de senos con los senos arriba: sen ${k} / ${ks} = sen ${pa} / ${ps}.`);
      L.push(`sen ${k} = ${ks} · sen ${pa} / ${ps} = ${nf(g[ks])} · ${f(sn(g[pa]),4)} / ${nf(g[ps])} = ${f(v,4)}.`);
      L.push(`${k} = sen⁻¹(${f(v,4)}) = <b>${f(t[k])}°</b>.`);
      L.push(g[ps]>=g[ks]?`¿Habrá otra solución? Como ${ps} ≥ ${ks}, el ángulo ${k} no puede ser mayor que ${pa}, así que 180° − ${f(t[k])}° no sirve. Solo hay un triángulo.`:`Ojo, caso ambiguo: como ${ps} &lt; ${ks}, también puede valer ${k} = 180° − ${f(t[k])}° = ${f(180-t[k])}°.`)}}
  return L}
function hintOf(ex){const g=ex.given,k=ex.ask,na=K3.filter(K=>g[K]!=null).length,ns=SD.filter(s=>g[s]!=null).length;
  if(k===k.toLowerCase())return na>=2?'Busca un par completo (un lado con su ángulo opuesto). Si te falta el tercer ángulo, recuerda que los tres suman 180°.':'No hay par completo y el ángulo conocido está entre los dos lados: usa la ley de cosenos.';
  return ns===3?'Con tres lados usa la ley de cosenos despejada: cos del ángulo = (suma de los cuadrados de los otros dos lados − cuadrado del lado opuesto) / (2 · producto de los otros dos).':'Tienes un par completo. Escribe la ley de senos con los senos arriba: sen B / b = sen A / a.'}
/* Convierte {given, ask, ctx, unit, names} en un ejercicio para A.ejercicios */
function exTri(ex){const isA=ex.ask===ex.ask.toUpperCase(),t=solve(ex.given),L={},data=ORD.filter(k=>ex.given[k]!=null).map(k=>`${k} = ${nf(ex.given[k])}${k===k.toUpperCase()?'°':''}`).join(', ');
  for(const k of ORD)if(ex.given[k]!=null)L[k]=nf(ex.given[k])+(k===k.toUpperCase()?'°':ex.unit?' '+ex.unit:'');
  return{txt:ex.ctx||`Datos: ${data}. Calcula ${isA?'el ángulo':'el lado'} ${ex.ask}.`,vb:'0 0 440 270',draw:g=>figT(g,t,L,{q:[ex.ask],names:ex.names,pad:ex.names?64:52}),
    campos:[{l:ex.ask+' =',a:t[ex.ask],u:isA?'°':(ex.unit||''),r:f(t[ex.ask])}],pista:hintOf(ex),sol:steps(ex),mal:'Revisa tus operaciones y que la calculadora esté en DEG.'}}
function randTri(law){if(law==='s')for(;;){const A=ri(25,80),B=ri(25,80),C=180-A-B;if(C<20)continue;const an={A,B,C},drop=K3[ri(0,2)],gs=SD[ri(0,2)],g={};for(const X of K3)if(X!==drop)g[X]=an[X];g[gs]=ri(5,25);return exTri({given:g,ask:SD.filter(s=>s!==gs)[ri(0,1)]})}
  if(Math.random()<.5){const ks=SD[ri(0,2)],[p,q]=SD.filter(s=>s!==ks);return exTri({given:{[p]:ri(4,15),[q]:ri(4,15),[ks.toUpperCase()]:ri(25,140)},ask:ks})}
  for(;;){const a=ri(4,16),b=ri(4,16),c=ri(4,16);if(a+b<=c+1||a+c<=b+1||b+c<=a+1)continue;return exTri({given:{a,b,c},ask:K3[ri(0,2)]})}}
/* Tarjetas con los cinco casos (data-k = datos conocidos) */
function casos(sel){const M={A:V(0,0),B:V(10,0),C:V(3.6,5.6)};for(const svg of $$(sel+' svg')){const P=mapP(M,fit([M.A,M.B,M.C],200,150,28)),g=S('g',{},svg);drawTri(g,P,{known:svg.dataset.k.split(','),r:18,sw:5,nd:16});$$('.vl',svg).forEach(t=>t.style.fontSize='16px')}}

/* ---------- 5. Plano cartesiano ----------
   plano(svg|g,{x0,x1,y0,y1}) dibuja la cuadrícula y devuelve {g, p(x,y), inv(q), s, punto, seg, recta} */
function plano(g,{x0=-10,x1=10,y0=-10,y1=10,et=2,num=true}={}){const vb=(g.ownerSVGElement||g).viewBox.baseVal,W=vb.width,H=vb.height,s=Math.min(W/(x1-x0),H/(y1-y0)),ox=(W-(x1-x0)*s)/2,oy=(H-(y1-y0)*s)/2;
  const p=(x,y)=>V(ox+(x-x0)*s,H-oy-(y-y0)*s),inv=q=>V((q.x-ox)/s+x0,(H-oy-q.y)/s+y0),L=(a,b,st)=>S('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,style:st},g);
  for(let x=Math.ceil(x0);x<=x1;x++)L(p(x,y0),p(x,y1),'stroke:var(--line);stroke-width:1;opacity:.7');
  for(let y=Math.ceil(y0);y<=y1;y++)L(p(x0,y),p(x1,y),'stroke:var(--line);stroke-width:1;opacity:.7');
  if(y0<=0&&y1>=0)L(p(x0,0),p(x1,0),'stroke:var(--mut);stroke-width:2');if(x0<=0&&x1>=0)L(p(0,y0),p(0,y1),'stroke:var(--mut);stroke-width:2');
  /* si un eje queda fuera de la vista, sus números se pegan al borde */
  const ey=Math.max(oy+4,Math.min(H-oy-22,p(0,0).y)),ex=Math.max(ox+30,Math.min(W-ox-4,p(0,0).x));
  if(num){for(let x=Math.ceil((x0+.6)/et)*et;x<x1-.4;x+=et)if(x)T(g,p(x,0).x,ey+17,nf(x),{class:'txm',style:'font-size:13px'});
    for(let y=Math.ceil((y0+.6)/et)*et;y<y1-.4;y+=et)if(y)T(g,ex-13,p(0,y).y+5,nf(y),{class:'txm',style:'font-size:13px'});
    T(g,p(x1,0).x-10,Math.max(oy+16,ey-10),'x',{class:'al',style:'fill:var(--mut)'});T(g,Math.min(W-12,ex+14),p(0,y1).y+18,'y',{class:'al',style:'fill:var(--mut)'})}
  const R={g,p,inv,s,x0,x1,y0,y1,
    /* punto con etiqueta; o: col, txt, dx, dy, key (arrastrable), cls, r */
    punto(x,y,o={}){const q=p(x,y),h=S('g',{class:(o.key?'hd ':'')+(o.cls||''),'data-v':o.key||null},g);if(o.key)S('circle',{cx:q.x,cy:q.y,r:26,class:'hit'},h);S('circle',{cx:q.x,cy:q.y,r:o.r||(o.key?11:7),class:'dt',style:`fill:${o.col||'var(--pri)'}`},h);
      if(o.txt){const tx=q.x+(o.dx??0),an=q.x>W-70?'end':q.x<70?'start':'middle';T(h,Math.max(8,Math.min(W-8,tx)),Math.max(18,Math.min(H-6,q.y+(o.dy??-18))),o.txt,{class:'al',style:`fill:${o.col||'var(--pri)'};font-weight:600;text-anchor:${an}`})}return q},
    seg(a,b,st='',cls){const u=p(a.x,a.y),v=p(b.x,b.y);return S('line',{x1:u.x,y1:u.y,x2:v.x,y2:v.y,'stroke-linecap':'round',class:cls,pathLength:/draw/.test(cls||'')?1:null,style:'stroke:var(--pri);stroke-width:4;'+st},g)},
    /* recta completa que pasa por a y b */
    recta(a,b,st='',cls){const d=unit(sub(b,a)),k=80;return R.seg(add(a,mul(d,-k)),add(a,mul(d,k)),st,cls)},
    /* recta Ax + By + C = 0 */
    general(a,b,c,st,cls){const q=mul(V(a,b),-c/(a*a+b*b));return R.recta(q,add(q,V(-b,a)),st,cls)},
    txt(x,y,t,o={}){const q=p(x,y);return T(g,q.x+(o.dx||0),q.y+(o.dy||0),t,{class:o.cls||'al',style:`fill:${o.col||'var(--ink)'};${o.st||''}`})},
    poli(ps,st,cls){return S('polygon',{points:pts(...ps.map(q=>p(q.x,q.y))),style:st||'fill:var(--pri);fill-opacity:.08',class:cls},g)}};
  return R}
/* Arrastre de puntos del plano con ajuste a la cuadrícula. P: {clave:{x,y}} */
function planoDrag(svg,P,cfg,draw,{paso=1,vale}={}){const c={x0:-10,x1:10,y0:-10,y1:10,...cfg};arrastrar(svg,(k,q)=>{const vb=svg.viewBox.baseVal,s=Math.min(vb.width/(c.x1-c.x0),vb.height/(c.y1-c.y0)),ox=(vb.width-(c.x1-c.x0)*s)/2,oy=(vb.height-(c.y1-c.y0)*s)/2;
    const aj=(v,a,b)=>Math.max(Math.ceil(a+.5),Math.min(Math.floor(b-.5),Math.round(v/paso)*paso)),n=V(aj((q.x-ox)/s+c.x0,c.x0,c.x1),aj((vb.height-oy-q.y)/s+c.y0,c.y0,c.y1));
    if(n.x===P[k].x&&n.y===P[k].y)return;if(vale&&!vale({...P,[k]:n},k))return;P[k]=n;draw()})}

/* ---------- 6. Fracciones y ecuaciones de la recta ---------- */
const mcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
/* fr: fracción reducida {n,d} con d > 0 */
const fr=(n,d=1)=>{const k=mcd(n,d)*(d<0?-1:1);return{n:n/k+0,d:d/k}};
const men=x=>String(x).replace('-','−');
const frT=q=>q.d===1?men(q.n):`${men(q.n)}/${q.d}`;                                   /* "−3/4" */
const frH=q=>q.d===1?men(q.n):`${q.n<0?'−':''}<span class="fr"><span>${Math.abs(q.n)}</span><span>${q.d}</span></span>`;
const par=x=>x<0?`(${men(nf(x))})`:nf(x);                                           /* negativos entre paréntesis */
const coef=q=>q.d===1&&Math.abs(q.n)===1?(q.n<0?'−':''):null;
/* y = mx + b, en texto (T) o HTML con colores (H) */
function ordT(m,b){const l=m.n===0?'':(coef(m)??frT(m)+(m.d>1?' ':''))+'x';return'y = '+(l?l+(b.n===0?'':(b.n<0?' − ':' + ')+frT(fr(Math.abs(b.n),b.d))):frT(b))}
function ordH(m,b){const l=m.n===0?'':`<span class="cm">${coef(m)??frH(m)}</span>x`;return'y = '+(l?l+(b.n===0?'':`${b.n<0?' − ':' + '}<span class="cn">${frH(fr(Math.abs(b.n),b.d))}</span>`):`<span class="cn">${frH(b)}</span>`)}
/* Ax + By + C = 0 con enteros, sin factor común y primer coeficiente positivo */
function genN(a,b,c){const k=mcd(mcd(a,b),c),s=a<0||(a===0&&b<0)?-1:1;return[a*s/k+0,b*s/k+0,c*s/k+0]}
function genT(a,b,c){let t='';for(const[k,v]of[[a,'x'],[b,'y'],[c,'']]){if(!k)continue;const u=Math.abs(k),n=v&&u===1?'':nf(u);t+=t?(k<0?' − ':' + ')+n+v:(k<0?'−':'')+n+v}return t+' = 0'}
/* y − y1 = m(x − x1) */
const mas=(v,x)=>x===0?v:`${v} ${x<0?'+':'−'} ${nf(Math.abs(x))}`;
const ppT=(x1,y1,m)=>`${mas('y',y1)} = ${frT(m)}(${mas('x',x1)})`;
const ppH=(x1,y1,m)=>`${mas('y',y1)} = <span class="cm">${frH(m)}</span>(${mas('x',x1)})`;
/* Datos de la recta que pasa por P con pendiente m: ordenada y forma general */
function rectaDe(x1,y1,m){const b=fr(y1*m.d-m.n*x1,m.d);return{m,b,g:genN(m.n,-m.d,m.d*y1-m.n*x1)}}
const inclin=m=>{const a=atanD(m);return a<0?a+180:a};
const PT=(n,x,y)=>`${n}(${nf(x)}, ${nf(y)})`;

return{RD,sn,cs,tn,asinD,acosD,atanD,V,add,sub,mul,len,unit,mid,pts,COL,K3,SD,ENDS,full,solve,measure,model,fit,mapP,arc,rmark,drawTri,handles,punto,arrastrar,dragLab,rightAt,figT,ORD,steps,exTri,randTri,casos,plano,planoDrag,mcd,fr,frT,frH,men,par,ordT,ordH,genN,genT,ppT,ppH,rectaDe,inclin,PT};
})();
