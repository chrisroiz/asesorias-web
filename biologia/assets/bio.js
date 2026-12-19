/* ==========================================================
   Biología · dibujos que se usan en varios capítulos
   Depende de compartido/base.js (objeto A). Todo queda en B.
   ========================================================== */
'use strict';
const B=(()=>{
const{$,$$,S,T}=A;
/* Texto corto: txt(g,x,y,'texto',tamaño,color,peso) */
const txt=(g,x,y,s,fs=16,c='var(--ink)',w=400,an)=>T(g,x,y,s,{'font-size':fs,fill:c,'font-weight':w,style:an?`text-anchor:${an}`:null});
const lin=(g,x1,y1,x2,y2,c='var(--ink)',w=4,at={})=>S('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w,'stroke-linecap':'round',...at},g);
/* Flecha recta con punta */
function flecha(g,x1,y1,x2,y2,c='var(--mut)',w=3,at={}){const a=Math.atan2(y2-y1,x2-x1),k=11,h=S('g',at,g);lin(h,x1,y1,x2,y2,c,w);
  S('path',{d:`M${x2-k*Math.cos(a-.5)} ${y2-k*Math.sin(a-.5)}L${x2} ${y2}L${x2-k*Math.cos(a+.5)} ${y2-k*Math.sin(a+.5)}`,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},h);return h}
/* Molécula de agua con ángulo de 104.5° */
function agua(g,x,y,rot=0,sc=1,cls){const w=S('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${sc})`},g),n=S('g',{class:cls||null},w);
  const a=104.5/2*Math.PI/180,d=46,h1=[-Math.sin(a)*d,Math.cos(a)*d],h2=[Math.sin(a)*d,Math.cos(a)*d];
  for(const h of[h1,h2])S('line',{x1:0,y1:0,x2:h[0],y2:h[1],stroke:'var(--h)','stroke-width':10},n);
  S('circle',{cx:0,cy:0,r:30,fill:'var(--o)'},n);for(const h of[h1,h2])S('circle',{cx:h[0],cy:h[1],r:18,fill:'var(--h)'},n);
  T(n,0,7,'O',{'font-size':20,fill:'var(--bg)','font-weight':600});for(const h of[h1,h2])T(n,h[0],h[1]+6,'H',{'font-size':15,fill:'var(--bg)','font-weight':600})}
/* Polígono regular (hexágono = azúcar de 6 lados, pentágono = de 5) */
function poli(g,x,y,r,n,at={}){const p=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI-Math.PI/2;p.push((x+r*Math.cos(a)).toFixed(1)+','+(y+r*Math.sin(a)).toFixed(1))}return S('polygon',{points:p.join(' '),...at},g)}
/* Anillos en proyección de Haworth. sub: {1:['arriba','abajo'],…}. No se dibujan los H unidos a carbono */
const PIR={O:[38,-34],1:[80,0],2:[38,34],3:[-38,34],4:[-80,0],5:[-38,-34]},FUR={O:[0,-42],1:[68,-8],2:[40,38],3:[-40,38],4:[-68,-8]};
function haworth(g,x,y,tipo,sub,{col='var(--p1)',num=false,sc=1,marca={}}={}){const P=tipo==='pir'?PIR:FUR,K=tipo==='pir'?[1,2,3,4,5]:[1,2,3,4],h=S('g',{transform:`translate(${x} ${y}) scale(${sc})`},g);
  S('polygon',{points:['O',...K].map(k=>P[k].join(',')).join(' '),fill:col,'fill-opacity':.12,stroke:col,'stroke-width':3,'stroke-linejoin':'round'},h);
  const bajo=tipo==='pir'?[1,2,3,4]:[1,2,3,4];S('polyline',{points:bajo.map(k=>P[k].join(',')).join(' '),fill:'none',stroke:col,'stroke-width':6,'stroke-linejoin':'round','stroke-linecap':'round'},h);
  for(const k of K){const[a,b]=sub[k]||[],[px,py]=P[k];for(const[t,s]of[[a,-1],[b,1]])if(t){S('line',{x1:px,y1:py,x2:px,y2:py+s*22,stroke:'var(--ink)','stroke-width':2.5},h);
      const m=marca[k+(s<0?'a':'b')];txt(h,px+(t.length>3?(px<0?-12:12):0),py+(s<0?-27:38),t,15,m||'var(--ink)',m?600:500)}
    if(num){const lado=Math.abs(px)>60;txt(h,px*(lado?.79:.72),lado?(tipo==='pir'?4:8):py*.62+(py>0?5:4),(num[k]||k),11,'var(--mut)')}}
  S('circle',{cx:P.O[0],cy:P.O[1],r:11,fill:'var(--card)'},h);txt(h,P.O[0],P.O[1]+6,'O',16,'var(--o)',600);return h}
const GLU={1:['','OH'],2:['','OH'],3:['OH',''],4:['','OH'],5:['CH₂OH','']};
/* Lista de datos: {etiqueta: valor} */
const fichas=o=>Object.entries(o).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
/* Botones de selección única: llama a fn(clave) al tocar uno */
function elegir(sel,ops,fn){const r=$(sel);r.innerHTML=ops.map(([k,t],i)=>`<button class="btn${i?'':' on'}" data-k="${k}" type="button">${t}</button>`).join('');r.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;$$('.btn',r).forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.k)};fn(ops[0][0])}
return{txt,lin,flecha,agua,poli,haworth,GLU,fichas,elegir}})();
