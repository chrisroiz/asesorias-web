/* ==========================================================
   Asesorías · código compartido
   Todo queda dentro del objeto A. No usa librerías ni build,
   así que las páginas abren con doble clic (file://).
   ========================================================== */
'use strict';
const A=(()=>{
/* ---------- 1. Calendario (única fuente de fechas y títulos) ---------- */
const CAPS=[
 {id:'m1',mat:'mat',n:'M1',t:'Triángulos y teorema de Pitágoras',s:'Clasificación, suma de ángulos, Pitágoras y SOH CAH TOA',iso:'2026-12-16',d:'Mié 16 dic 2026',h:'8 a 9 pm',f:'m1-triangulos-pitagoras.html'},
 {id:'m2',mat:'mat',n:'M2',t:'Ley de senos',s:'Deducción, casos ALA y LAA, caso ambiguo LLA',iso:'2026-12-17',d:'Jue 17 dic 2026',h:'6 a 7 pm',f:'m2-ley-de-senos.html'},
 {id:'b1',mat:'bio',n:'B1',t:'La química de la vida',s:'Bioelementos, agua y biomoléculas',iso:'2026-12-18',d:'Vie 18 dic 2026',h:'1 a 2 pm',f:'b1-quimica-de-la-vida.html'},
 {id:'m3',mat:'mat',n:'M3',t:'Ley de cosenos',s:'Deducción, casos LAL y LLL, cuándo usar senos o cosenos',iso:'2026-12-21',d:'Lun 21 dic 2026',h:'12 a 1 pm',f:'m3-ley-de-cosenos.html'},
 {id:'b2',mat:'bio',n:'B2',t:'Carbohidratos y lípidos',s:'Azúcares, enlace glucosídico, ácidos grasos y membranas',iso:'2026-12-22',d:'Mar 22 dic 2026',h:'6 a 8 pm',f:'b2-carbohidratos-lipidos.html'},
 {id:'m4',mat:'mat',n:'M4',t:'Distancia entre dos puntos y punto medio',s:'Perímetros y tipo de triángulo en el plano',iso:'2026-12-23',d:'Mié 23 dic 2026',h:'6 a 7 pm',f:'m4-distancia-punto-medio.html'},
 {id:'b3',mat:'bio',n:'B3',t:'Proteínas, ácidos nucleicos y la célula',s:'Aminoácidos, ADN y ARN, teoría celular, procariotas y eucariotas',iso:'2026-12-28',d:'Lun 28 dic 2026',h:'6 a 8 pm',f:'b3-proteinas-acidos-nucleicos.html'},
 {id:'m5',mat:'mat',n:'M5',t:'Inclinación, pendiente y colinealidad',s:'Ángulo de inclinación y pendiente por dos puntos',iso:'2026-12-29',d:'Mar 29 dic 2026',h:'6 a 7 pm',f:'m5-pendiente-inclinacion.html'},
 {id:'m6',mat:'mat',n:'M6',t:'Paralelas, perpendiculares y punto-pendiente',s:'Condiciones de pendientes y primera ecuación de la recta',iso:'2026-12-30',d:'Mié 30 dic 2026',h:'6 a 7 pm',f:'m6-paralelas-punto-pendiente.html'},
 {id:'m7',mat:'mat',n:'M7',t:'Formas de la ecuación de la recta',s:'Ordinaria, general, conversiones y recta por dos puntos',iso:'2027-01-04',d:'Lun 4 ene 2027',h:'6 a 7 pm',f:'m7-formas-de-la-recta.html'},
 {id:'b4',mat:'bio',n:'B4',t:'Célula animal y célula vegetal',s:'Componentes celulares, funciones y diferencias',iso:'2027-01-05',d:'Mar 5 ene 2027',h:'6 a 7 pm',f:'b4-celula.html'},
 {id:'m8',mat:'mat',n:'M8',t:'Gráficas de la recta y repaso general',s:'Intersecciones, forma ordinaria y simulacro del parcial',iso:'2027-01-07',d:'Jue 7 ene 2027',h:'6 a 7 pm',f:'m8-graficas-repaso.html'}];
const CARP={mat:'matematicas',bio:'biologia'},COLOR={mat:'var(--azul)',bio:'var(--verde)'};

/* ---------- 2. Utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=s=>typeof s==='string'?$(s):s;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';
/* S crea un elemento SVG; T crea un texto SVG */
function S(tag,at,p){const e=document.createElementNS(NS,tag);for(const k in at)if(at[k]!=null)e.setAttribute(k,at[k]);if(p)p.appendChild(e);return e}
function T(p,x,y,t,at={}){const e=S('text',{x,y,...at},p);e.textContent=t;return e}
/* f: número con decimales fijos y signo menos tipográfico. nf: entero si lo es */
const f=(n,d=2)=>{const s=Number(n).toFixed(d);return /^-0(\.0+)?$/.test(s)?s.slice(1):s.replace('-','−')};
const nf=(v,d=2)=>Math.abs(v-Math.round(v))<1e-9?String(Math.round(v)).replace('-','−').replace(/^−0$/,'0'):f(v,d);
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[ri(0,a.length-1)];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
const limpia=svg=>{svg.innerHTML='';return S('g',{},svg)};
/* Lee "3.5", "3,5", "−2" o una fracción "3/4" */
function leeNum(s){s=String(s).trim().replace(/[−–]/g,'-').replace(/,/g,'.').replace(/\s+/g,'');
  const m=s.match(/^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/);if(m)return +m[2]===0?NaN:m[1]/m[2];
  return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)?parseFloat(s):NaN}

/* ---------- 3. Progreso del alumno (solo en este dispositivo) ---------- */
const prog={todo(){try{return JSON.parse(localStorage.getItem('asesorias'))||{}}catch(e){return{}}},
  guarda(id,ok,n){try{const p=prog.todo(),v=p[id];if(!v||ok/n>=v.ok/v.n)p[id]={ok,n};localStorage.setItem('asesorias',JSON.stringify(p))}catch(e){}}};

/* ---------- 4. Encabezado, pestañas y pie de cada capítulo ---------- */
function ruta(){const V=$$('.view');if(!V.length)return;
  let t=document.getElementById(location.hash.slice(1));if(!t||!t.closest('.view'))t=V[0];
  const v=t.closest('.view');V.forEach(x=>x.hidden=x!==v);
  $$('.top nav a').forEach(a=>{const on=a.getAttribute('href')==='#'+v.id;a.classList.toggle('on',on);if(on)a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.offsetLeft-20});
  const P=$$('.parte',v);let p=null;
  if(P.length){p=t.closest('.parte')||P[0];P.forEach(x=>x.hidden=x!==p);$$('.sub a',v).forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+p.id))}
  return t!==v&&t!==p?t:null}
function capitulo(id){const i=CAPS.findIndex(c=>c.id===id),C=CAPS[i],H=CAPS.filter(c=>c.mat===C.mat),k=H.indexOf(C);
  document.body.classList.add(C.mat);
  const h=document.createElement('header');h.className='top';
  h.innerHTML=`<div class="in"><a class="btn" href="index.html">Índice</a><nav aria-label="Partes del capítulo"><a href="#introduccion">Introducción</a><a href="#desarrollo">Desarrollo</a><a href="#analisis">Análisis de lo aprendido</a></nav><button class="btn" id="fs" type="button">Pantalla completa</button></div>`;
  document.body.prepend(h);
  const p=document.createElement('footer');p.className='foot';
  p.innerHTML=`<div class="in">${H[k-1]?`<a class="btn" href="${H[k-1].f}">Capítulo anterior: ${H[k-1].n}</a>`:'<span></span>'}<a class="btn" href="index.html">Volver al índice</a>${H[k+1]?`<a class="btn" href="${H[k+1].f}">Capítulo siguiente: ${H[k+1].n}</a>`:'<span></span>'}</div>`;
  document.body.append(p);
  $('#fs').onclick=()=>{const d=document;try{(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen())?.catch?.(()=>{})}catch(e){}};
  addEventListener('hashchange',()=>{const t=ruta();t?t.scrollIntoView():scrollTo(0,0)});ruta()}

/* Lista de capítulos para la portada (mat = null) y los índices */
function indice(sel,mat){const hoy=new Date(),iso=`${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`;
  const L=CAPS.filter(c=>!mat||c.mat===mat),sig=L.find(c=>c.iso>=iso),pr=prog.todo(),b=mat?'':null;
  el(sel).innerHTML=L.map(c=>{const q=pr[c.id];return`<li><a class="capit" style="--c:${COLOR[c.mat]}" href="${b===null?CARP[c.mat]+'/':''}${c.f}"><span class="num">${c.n}</span><span class="tit">${c.t}<small>${c.s}</small></span><span class="cuando"><b>${c.d}</b>${c.h}<br>${c===sig?'<span class="pill sig">Sigue</span> ':''}${q?`<span class="pill">Quiz: ${q.ok} de ${q.n}</span>`:''}</span></a></li>`}).join('')}

/* ---------- 5. Animación paso a paso ----------
   HTML: <div class="anim" id="x" data-vb="0 0 600 400" data-l="descripción"><ol class="steps">…</ol></div>
   draw(svg,i,nw): dibuja el paso i; nw(k) da la clase de "recién aparecido" */
function animador(sel,draw,ms=4200){const root=el(sel),ol=$('.steps',root),items=$$('li',ol),n=items.length,iz=document.createElement('div');
  iz.innerHTML=`<div class="fig"><svg viewBox="${root.dataset.vb}" role="img" aria-label="${root.dataset.l}"></svg></div><div class="ctr"><button class="btn" data-a="prev" type="button">Anterior</button><button class="btn pri" data-a="next" type="button">Siguiente</button><button class="btn" data-a="play" type="button">Reproducir</button><span class="mut st-n" aria-live="polite"></span></div>`;
  root.prepend(iz);
  const svg=$('svg',iz),prev=$('[data-a=prev]',iz),next=$('[data-a=next]',iz),play=$('[data-a=play]',iz);let i=0,tm=null;
  const show=()=>{draw(limpia(svg),i,k=>i===k?'nw':null);items.forEach((li,j)=>li.className=j<i?'done':j===i?'cur':'todo');$('.st-n',iz).textContent=`Paso ${i+1} de ${n}`;prev.disabled=i===0;next.disabled=i===n-1};
  const stop=()=>{clearInterval(tm);tm=null;play.textContent='Reproducir'},go=j=>{i=Math.max(0,Math.min(n-1,j));show()};
  prev.onclick=()=>{stop();go(i-1)};next.onclick=()=>{stop();go(i+1)};items.forEach((li,j)=>li.onclick=()=>{stop();go(j)});
  play.onclick=()=>{if(tm)return stop();if(i===n-1)go(0);play.textContent='Pausar';tm=setInterval(()=>{if(i>=n-1)stop();else go(i+1)},ms)};show()}

/* ---------- 6. Ejemplo resuelto que se revela ----------
   HTML: <div class="wex" id="x" data-vb="…" data-l="…"><ol class="wsteps">…</ol></div>  draw(g,k): k = pasos visibles */
function ejemplo(sel,draw){const root=el(sel),ol=$('.wsteps',root),lis=$$('li',ol),de=document.createElement('div');let svg=null,k=1;
  if(draw){const fg=document.createElement('div');fg.className='fig';fg.innerHTML=`<svg viewBox="${root.dataset.vb}" role="img" aria-label="${root.dataset.l}"></svg>`;root.prepend(fg);svg=$('svg',fg)}else root.style.gridTemplateColumns='minmax(0,1fr)';
  ol.replaceWith(de);de.append(ol);de.insertAdjacentHTML('beforeend','<div class="row"><button class="btn pri" data-a="next" type="button">Siguiente paso</button><button class="btn" data-a="all" type="button">Mostrar todo</button><button class="btn" data-a="reset" type="button">Reiniciar</button></div>');
  const nx=$('[data-a=next]',de),show=nw=>{lis.forEach((li,j)=>{li.classList.toggle('todo',j>=k);li.classList.toggle('nw',nw&&j===k-1)});if(draw)draw(limpia(svg),k);nx.disabled=k>=lis.length};
  nx.onclick=()=>{if(k<lis.length){k++;show(true)}};$('[data-a=all]',de).onclick=()=>{k=lis.length;show(false)};$('[data-a=reset]',de).onclick=()=>{k=1;show(false)};show(false)}

/* ---------- 7. Ejercicios con revisión ----------
   ex = {txt, vb, draw(g), campos:[{l,u,a,tipo:'num'|'sel'|'txt',ops,ph}], pista, sol:[…], mal}
   num: a es el número correcto · sel: a es el índice en ops · txt: a es el texto (o lista de textos válidos) */
let exN=0;
const norm=s=>String(s).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]/g,'');
const casi=(v,a)=>Math.abs(v-a)<=Math.max(.02,Math.abs(a)*.005);
function campoHTML(c,id){const t=c.tipo||'num';return`<span class="campo"><label for="${id}">${c.l}</label>${t==='sel'?`<select id="${id}"><option value="">Elige</option>${c.ops.map((o,j)=>`<option value="${j}">${o}</option>`).join('')}</select>`:`<input type="text" id="${id}" autocomplete="off" ${t==='num'?'inputmode="text"':'class="largo" autocapitalize="characters" spellcheck="false"'}${c.ph?` placeholder="${c.ph}"`:''}>`}${c.u?`<span>${c.u}</span>`:''}</span>`}
/* null = vacío o ilegible; true / false = correcto o no */
function campoOk(c,e){const t=c.tipo||'num';if(e.value.trim()==='')return null;
  if(t==='sel')return +e.value===c.a;if(t==='txt')return[].concat(c.a).some(x=>norm(x)===norm(e.value));
  const v=leeNum(e.value);return isNaN(v)?null:casi(v,c.a)}
const campoTxt=c=>{const t=c.tipo||'num';return`${c.l.replace(/[:=]\s*$/,'').trim()}${t==='num'?' = ':': '}${t==='sel'?c.ops[c.a]:t==='txt'?[].concat(c.a)[0]:(c.r||nf(c.a))}${c.u&&c.u!=='°'?' '+c.u:c.u||''}`};
function tarjeta(ex,num){const a=document.createElement('article');a.className='ex';const b='ex'+(++exN)+'-';
  a.innerHTML=`<div class="ex-h"><span class="ex-n">${num}</span><p>${ex.txt}</p></div>${ex.draw?`<svg viewBox="${ex.vb}" role="img" aria-label="Figura del ejercicio"></svg>`:''}<div class="ex-in">${ex.campos.map((c,i)=>campoHTML(c,b+i)).join('')}<button class="btn pri" data-a="chk" type="button">Revisar</button></div><p class="fb" aria-live="polite"></p><div class="row"><button class="btn" data-a="hint" type="button">Pista</button><button class="btn" data-a="sol" type="button">Ver solución</button></div><p class="hint" hidden>${ex.pista}</p><ol class="sol" hidden>${ex.sol.map(s=>`<li>${s}</li>`).join('')}</ol>`;
  if(ex.draw)ex.draw(limpia($('svg',a)));
  const inp=ex.campos.map((c,i)=>$('#'+b+i,a)),fb=$('.fb',a);let tries=0;a._ex=ex;
  const chk=()=>{const r=ex.campos.map((c,i)=>campoOk(c,inp[i]));
    if(r.includes(null)){fb.className='fb no';fb.textContent=ex.campos.some(c=>(c.tipo||'num')==='num')?'Escribe un número en cada espacio (puedes usar fracciones, como 3/4).':'Completa tu respuesta antes de revisar.';return}
    tries++;const ok=r.every(Boolean);fb.className='fb '+(ok?'ok':'no');
    if(ok)fb.textContent='Correcto. '+ex.campos.map(campoTxt).join('; ')+'.';
    else{const m=r.map((x,i)=>x?null:ex.campos[i].l.replace(/[:=]\s*$/,'').trim()).filter(Boolean);
      fb.textContent=(r.length>1?`Revisa: ${m.join(', ')}. `:'Todavía no. ')+(tries>=2?'Pide una pista o mira la solución paso a paso.':(ex.mal||'Revisa tus operaciones y vuelve a intentarlo.'))}};
  $('[data-a=chk]',a).onclick=chk;inp.forEach(x=>x.onkeydown=e=>{if(e.key==='Enter')chk()});
  $('[data-a=hint]',a).onclick=()=>{const h=$('.hint',a);h.hidden=!h.hidden};$('[data-a=sol]',a).onclick=()=>{const h=$('.sol',a);h.hidden=!h.hidden};return a}
/* nuevo: función que devuelve un ejercicio aleatorio */
function ejercicios(sel,lista,nuevo){const root=el(sel),box=document.createElement('div');box.className='exs';
  if(nuevo){let r=0;const w=document.createElement('div');w.className='row';w.style.marginBottom='16px';w.innerHTML='<button class="btn pri" data-nuevo type="button">Ejercicio aleatorio nuevo</button>';root.append(w);
    $('button',w).onclick=()=>{const c=tarjeta(nuevo(),'R'+(++r));box.prepend(c);c.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});$('input,select',c)?.focus({preventScroll:true})}}
  root.append(box);lista.forEach((x,i)=>box.append(tarjeta(x,i+1)))}

/* ---------- 8. Relacionar (menús) ----------  pares: [[texto, respuesta]] */
function relacionar(sel,pares,{ops,ph='Elige una opción'}={}){const root=el(sel),O=ops||shuffle([...new Set(pares.map(p=>p[1]))]);
  root.innerHTML=`<div class="match"></div><div class="row" style="margin-top:14px"><button class="btn pri" data-a="chk" type="button">Revisar</button><button class="btn" data-a="rst" type="button">Reiniciar</button><span class="fb" aria-live="polite"></span></div>`;
  const M=$('.match',root),fb=$('.fb',root);root._pares=pares;
  const draw=()=>{M.innerHTML=pares.map(([q])=>`<div class="sc"><p>${q}</p><select aria-label="${ph}"><option value="">${ph}</option>${O.map(o=>`<option>${o}</option>`).join('')}</select><small></small></div>`).join('');fb.textContent=''};
  $('[data-a=chk]',root).onclick=()=>{let ok=0;$$('.sc',M).forEach((c,i)=>{const v=$('select',c).value,g=v===pares[i][1];if(g)ok++;c.className='sc '+(v===''?'':g?'ok':'no');$('small',c).textContent=v===''?'':g?'Correcto.':'Respuesta: '+pares[i][1]+'.'});fb.className='fb '+(ok===pares.length?'ok':'');fb.textContent=`${ok} de ${pares.length} correctas`};
  $('[data-a=rst]',root).onclick=draw;draw()}

/* ---------- 9. Clasificar (botones) ----------  items: [[nombre, clave, explicación]]  cats: [[clave, botón, frase]] */
function clasificar(sel,items,cats){const root=el(sel);root.innerHTML='<div class="sort"></div><div class="row" style="margin-top:14px"><button class="btn" type="button">Reiniciar</button><span class="fb" aria-live="polite"></span></div>';
  const box=$('.sort',root),fb=$('.fb',root);let n=0,ok=0;root._items=items;
  const draw=()=>{n=ok=0;box.innerHTML=items.map(([t],i)=>`<div class="it" data-i="${i}"><b>${t}</b><div class="ch">${cats.map(([k,l])=>`<button data-v="${k}" type="button">${l}</button>`).join('')}</div><small aria-live="polite"></small></div>`).join('');fb.textContent=''};
  box.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const it=b.closest('.it');if(it.dataset.done)return;it.dataset.done=1;const[,c,w]=items[+it.dataset.i],g=b.dataset.v===c,C=cats.find(x=>x[0]===c);n++;if(g)ok++;
    it.classList.add(g?'ok':'no');b.classList.add('sel');$$('button',it).forEach(x=>x.disabled=true);$('small',it).textContent=(g?'Correcto. ':(C[2]||'Es '+C[1].toLowerCase())+'. ')+w;
    fb.className='fb'+(n===items.length?' ok':'');fb.textContent=`Aciertos: ${ok} de ${n}`+(n===items.length?'. Terminaste.':'')};
  $('.row .btn',root).onclick=draw;draw()}

/* ---------- 10. Juego de rondas sin fin ----------
   gen() → {txt, draw(g), ops:[…], c, why} */
function juego(sel,gen,{vb='0 0 520 340',otro='Otro',l='Figura del juego'}={}){const root=el(sel);root.classList.add('game','box');
  root.innerHTML=`<div>${root.innerHTML}<p class="g-txt"></p><div class="choice"></div><p class="fb" aria-live="polite"></p><div class="row"><button class="btn pri g-next" type="button">${otro}</button><span class="score"></span></div></div><div class="fig"><svg viewBox="${vb}" role="img" aria-label="${l}"></svg></div>`;
  let ok=0,n=0;const nuevo=()=>{const q=gen();root._q=q;$('.g-txt',root).innerHTML=q.txt;q.draw(limpia($('svg',root)));const fb=$('.fb',root);fb.className='fb';fb.textContent='';
    const ch=$('.choice',root);ch.innerHTML=q.ops.map((o,i)=>`<button type="button" data-j="${i}">${o}</button>`).join('');
    ch.onclick=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled)return;const g=+b.dataset.j===q.c;n++;if(g)ok++;$$('button',ch).forEach((x,j)=>{x.disabled=true;if(j===q.c)x.className='ok'});if(!g)b.className='no';fb.className='fb '+(g?'ok':'no');fb.innerHTML=(g?'Correcto. ':'No. ')+q.why;if(q.tras)q.tras(limpia($('svg',root)));/* dibujo que revela la respuesta */$('.score',root).textContent=`Aciertos: ${ok} de ${n}`}};
  $('.g-next',root).onclick=nuevo;nuevo()}

/* ---------- 11. Quiz final ----------  QZ: [{q, o:[…], c: índice correcto, e: explicación}] */
function quiz(id,QZ,msgs=['Excelente: dominas el tema.','Muy bien. Repasa las preguntas que fallaste.','Vas bien, pero conviene repasar el desarrollo.','Vale la pena repasar el desarrollo y volver a intentarlo.']){const root=$('#quiz'),box=document.createElement('div');root.append(box);root._qz=QZ;let z;
  const start=()=>{z={i:0,ok:0,miss:[]};show()};
  function show(){const N=QZ.length;
    if(z.i>=N){const p=z.ok/N,m=msgs[p>=.9?0:p>=.7?1:p>=.5?2:3];prog.guarda(id,z.ok,N);
      box.innerHTML=`<div class="box"><p class="mut" style="margin:0">Resultado</p><p class="res">${z.ok} / ${N}</p><p class="lead">${m}</p>${z.miss.length?`<p><b>Para repasar:</b></p><ul class="lista">${z.miss.map(j=>`<li>${j+1}. ${QZ[j].q}</li>`).join('')}</ul>`:''}<button class="btn pri" data-re type="button">Repetir el quiz</button></div>`;$('[data-re]',box).onclick=start;return}
    const Q=QZ[z.i],ord=shuffle(Q.o.map((_,j)=>j));
    box.innerHTML=`<p class="mut" style="margin:0">Pregunta ${z.i+1} de ${N}. Aciertos: ${z.ok}</p><div class="prog"><i style="width:${z.i/N*100}%"></i></div><p class="qq">${Q.q}</p><div class="opts">${ord.map(j=>`<button type="button" data-j="${j}">${Q.o[j]}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="row"><button class="btn pri" data-nx type="button" hidden>${z.i===N-1?'Ver resultado':'Siguiente pregunta'}</button></div>`;
    $('.opts',box).onclick=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled)return;const j=+b.dataset.j,ok=j===Q.c;if(ok)z.ok++;else z.miss.push(z.i);
      $$('.opts button',box).forEach(x=>{x.disabled=true;if(+x.dataset.j===Q.c)x.className='ok';else if(x===b)x.className='no'});const fb=$('.fb',box);fb.className='fb '+(ok?'ok':'no');fb.innerHTML=(ok?'Correcto. ':'Incorrecto. ')+Q.e;const nx=$('[data-nx]',box);nx.hidden=false;nx.focus({preventScroll:true})};
    $('[data-nx]',box).onclick=()=>{z.i++;show();root.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}}
  start()}

/* Recorre un control deslizante de forma automática */
function barrer(inp,fn,val,ms=6500){if(RM){inp.value=val(.35);fn();return}const t0=performance.now();const st=n=>{const p=Math.min(1,(n-t0)/ms);inp.value=val(p);fn();if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}

return{CAPS,$,$$,RM,S,T,f,nf,ri,pick,shuffle,limpia,leeNum,capitulo,indice,animador,ejemplo,tarjeta,campoHTML,campoOk,campoTxt,ejercicios,relacionar,clasificar,juego,quiz,barrer,prog};
})();
