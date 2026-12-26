/* Lee la jugada · lecturas de juego de la semana. Las jugadas NO están aquí: llegan del servidor con el código de cada jugadora. */
const Lecturas=(()=>{
"use strict";
const U='https://hvxqmsmapmxcjyhuxoij.supabase.co/rest/v1/rpc/',K='sb_publishable_cQCQKEDkxKMc8vfX56IYfg_QzKbM6ER';
const E=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i),A=()=>$('lx'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rpc=async(f,b)=>{const r=await fetch(U+f,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw Error(r.status);return r.json()};
let S=[],D=null,i=0,P={},R=[],raf=0,tm=0,t0=0,voz=['',''],jugando=false,cargando=false;
const clave=()=>store.get('clave','');
/* El enlace personal trae el código tras #k= : se guarda y se quita de la barra */
(()=>{const m=location.hash.match(/^#k=([a-z0-9]{12})$/i);if(m){store.set('clave',m[1].toLowerCase());store.set('lec',null);history.replaceState(null,'',location.pathname+location.search)}})();
const pos=v=>typeof v[0]==='string'?[v[1],v[2]]:v;
const head=n=>`<div id="h"><b>${E(n)}</b><div class="pt">${S.map((_,k)=>`<i style="background:${R[k]?['var(--rojoBg)','var(--ambar)','var(--verde-cl)'][R[k].n]:k===i&&n!=='Tu resumen'?'var(--tinta)':''}"></i>`).join('')}</div></div>`;
function field(s){const L='fill="none" stroke="#ffffffb0" stroke-width=".14"';
 return `<svg id="f" viewBox="${s.tr?'-1.2 -2.2 23.6 18.4':`-0.6 ${s.v-.8} 21.2 ${s.v?25:27.5}`}" role="img" aria-label="${E(s.k)}" style="${s.tr?`height:min(calc(100dvh - 440px),74vw);min-height:200px`:``}"><rect x="0" y="0" width="20" height="40" ${L}/><path d="M0 20H20M2.5 0A6 6 0 0 0 8.5 6H11.5A6 6 0 0 0 17.5 0M2.5 40A6 6 0 0 1 8.5 34H11.5A6 6 0 0 1 17.5 40" ${L}/><circle cx="10" cy="20" r="3" ${L}/><path d="M8.5 0V-.6H11.5V0M8.5 40V40.6H11.5V40" ${L} style="stroke-width:.3"/>
 <g><circle cx="10" cy="1.2" r="1" fill="#7a2730"/>${s.g?"":'<circle cx="10" cy="38.8" r="1" fill="#E9B44C"/>'}</g><g id="mk"></g>${Object.entries(s.p).filter(e=>e[0]!=='b').sort((a,b)=>'dnr'.indexOf(a[0][0])-'dnr'.indexOf(b[0][0])).map(([k,v])=>`<g id="t_${k}">${k==='r'?'<circle r="1.65" fill="none" stroke="#fff" stroke-width=".22"/>':''}<circle r="1.18" fill="${k==='r'?'#fff':k[0]==='n'?'#7FD1A6':'#D63A46'}"/><text fill="${k[0]==='d'?'#fff':'#0B1220'}">${k==='r'?'TÚ':k[0]==='n'?E(v[0].slice(0,2)):k===s.pv?'P':''}</text>${k[0]==='n'?`<text y="1.95" fill="#fff" style="font-size:1.05px">${E(v[0])}</text>`:''}</g>`).join('')}<circle id="t_b" r=".48" fill="#fff" stroke="#0B1220" stroke-width=".14"/></svg>`}
const put=()=>{for(const k in P){const e=$('t_'+k);if(e)e.setAttribute('transform',`translate(${P[k][0].toFixed(2)} ${P[k][1].toFixed(2)})`)}};
function play(st,done){cancelAnimationFrame(raf);let n=0;const nx=()=>{if(n>=st.length)return done&&done();const[d,m]=st[n++],f={...P};if(calm){Object.assign(P,m);put();return setTimeout(nx,350)}let z=0;
 const go=t=>{z=z||t;const u=Math.min(1,(t-z)/(d*1.25)),e=u<.5?2*u*u:1-2*(1-u)**2;for(const k in m)P[k]=[f[k][0]+(m[k][0]-f[k][0])*e,f[k][1]+(m[k][1]-f[k][1])*e];put();u<1?raf=requestAnimationFrame(go):nx()};raf=requestAnimationFrame(go)};nx()}
/* Recorridos de los vídeos: lista de [segundo,x,y] por ficha */
const en=(p,t)=>{let a=p[0];for(const b of p){if(b[0]>=t&&b[0]>a[0]){const u=Math.max(0,(t-a[0])/(b[0]-a[0]));return[a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}a=b}return[a[1],a[2]]};
const poner=(s,t)=>{for(const k in s.tr)P[k]=en(s.tr[k],t);put()};
const ritmo=s=>Math.max(1,(s.t1-s.t0)/6);
function pelicula(s,a,b,done){cancelAnimationFrame(raf);if(calm){poner(s,b);return setTimeout(done,350)}let z=0;const go=t=>{z=z||t;const x=Math.min(b,a+(t-z)/1000*ritmo(s));poner(s,x);x<b?raf=requestAnimationFrame(go):done()};raf=requestAnimationFrame(go)}
const parada=s=>{if(s.tr)return poner(s,s.fz);P={};for(const k in s.p)P[k]=pos(s.p[k]);for(const x of s.s)Object.assign(P,x[1]);put()};
const consecuencia=(s,o,done)=>s.tr&&o[1]===2?pelicula(s,s.fz,s.t1+.2,done):play(o[3],done);
/* Tras fallar: la jugada entera, bien hecha, con ella marcada en blanco */
function ver(){const s=S[i],o=s.o.find(x=>x[1]===2);$('mk').innerHTML='';$('q').innerHTML='<b>Así es la jugada</b>';$('z').innerHTML='';$('f').scrollIntoView({block:'nearest'});
 const fin=()=>{if(!$('f')||S[i]!==s)return;$('q').innerHTML=`<b>${E(o[0])}</b>`;$('z').innerHTML=`<div class="vd v2" role="status"><b>La mejor lectura</b>${E(o[4])}</div><div class="two"><button class="b" id="re">Verla otra vez</button><button class="b go" id="nx">${i<S.length-1?'Siguiente':'Terminar'}</button></div>`;$('re').onclick=ver;$('nx').onclick=sigue;$('nx').scrollIntoView({block:'nearest'})};
 if(s.tr){poner(s,s.t0);setTimeout(()=>{if($('f')&&S[i]===s)pelicula(s,s.t0,s.t1+.2,fin)},500)}else{P={};for(const k in s.p)P[k]=pos(s.p[k]);put();setTimeout(()=>{if($('f')&&S[i]===s)play(s.s.concat(o[3]),fin)},500)}}
const sigue=()=>{if(++i<S.length)start();else fin()};
function start(){const s=S[i];clearInterval(tm);A().innerHTML=head(s.k)+field(s)+`<div id="q"><b>Mira la jugada…</b></div><div id="tb" aria-hidden="true"><i></i></div><div id="z" style="margin-top:9px"></div>`;
 P={};for(const k in s.p)P[k]=pos(s.p[k]);put();if(s.tr)poner(s,s.t0);scrollTo(0,0);setTimeout(()=>{if($('f')&&S[i]===s)s.tr?pelicula(s,s.t0,s.fz,ask):play(s.s,ask)},600)}
function ask(){const s=S[i];$('q').innerHTML=`<b>${E(s.q)}</b>`;
 $('mk').innerHTML=s.o.map((o,k)=>`<g data-o="${k}" transform="translate(${o[2]})" style="cursor:pointer"><circle r="2.2" fill="transparent"/><circle r="1.25" fill="#E9B44C" fill-opacity=".92"/><text fill="#0B1220">${'ABC'[k]}</text></g>`).join('');
 $('z').innerHTML=`<div class="o">${s.o.map((o,k)=>`<button class="b" data-o="${k}"><em>${'ABC'[k]}</em>${E(o[0])}</button>`).join('')}</div>`;
 t0=performance.now();clearInterval(tm);const bar=$('tb').firstChild;tm=setInterval(()=>{const u=(performance.now()-t0)/8000;bar.style.width=Math.max(0,100-u*100)+'%';if(u>=1){clearInterval(tm);$('q').innerHTML='<b>En el partido ya habría pasado. Elige igualmente.</b>'}},80);
 document.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>pick(+e.dataset.o))}
function pick(k){const s=S[i],o=s.o[k],sg=(performance.now()-t0)/1000;clearInterval(tm);if(!R[i])R[i]={n:o[1],k,s:sg};$('mk').innerHTML='';$('q').innerHTML=`<b>${E(o[0])}</b>`;$('z').innerHTML='';consecuencia(s,o,()=>verdict(o))}
function verdict(o){const best=o[1]===2;$('z').innerHTML=`<div class="vd v${o[1]}" role="status"><b>${['Arriesgada','Vale, pero hay algo mejor','La mejor lectura'][o[1]]}</b>${E(o[4])}</div><div class="two"><button class="b" id="re">${best?'Verla otra vez':'Probar otra'}</button><button class="b go" id="nx">${!best?'Ver la jugada':i<S.length-1?'Siguiente':'Terminar'}</button></div>`;
 $('re').onclick=()=>{const s=S[i];parada(s);$('z').innerHTML='';best?consecuencia(s,o,()=>verdict(o)):ask()};
 $('nx').onclick=best?sigue:ver;$('nx').scrollIntoView({block:'nearest'})}

function parar(){cancelAnimationFrame(raf);clearInterval(tm);jugando=false}
function fin(){const T=S.length,ok=R.filter(r=>r.n===2).length,w=R.map((r,k)=>[r.n,k]).sort((a,b)=>a[0]-b[0])[0],g=k=>k===0?'Edu y Julia':0;
 A().innerHTML=head('Tu resumen')+`<h2 class="big">${ok===T?'Todas a la primera':ok>T/2?'Buena lectura':'Hoy has aprendido algo'}, ${E(D.jugadora)}</h2><p>${ok} de ${T} a la primera.</p>
 <div class="card" style="background:#164a31;border-color:var(--verde)"><h2>Tu misión contra ${E(D.rival)}</h2><p style="font-size:19px;font-weight:600;margin-top:8px">${E(S[w[1]].mi)}</p></div>
 <div class="card">${S.map((s,k)=>`<div class="rw"><span>${E(s.k)}</span><b style="color:${['#ff8a93','var(--ambar)','var(--verde-cl)'][R[k].n]}">${['Arriesgada','Vale','La mejor'][R[k].n]}</b></div>`).join('')}</div>
 ${D.enviada?'<p class="sub">Ya enviaste las de esta semana. Esto era un repaso y no se envía.</p>':`<div class="card"><h2>Ahora tú</h2><p class="mt8">¿Tienes claro tu papel en el equipo?</p><div class="ch" data-g="0">${['Sí','A medias','No mucho'].map(x=>`<button class="b" data-x="${x}">${x}</button>`).join('')}</div><p>¿Quieres que hablemos?</p><div class="ch" data-g="1" style="margin-bottom:0">${['Todo bien','Un rato','Esta semana'].map(x=>`<button class="b" data-x="${x}">${x}</button>`).join('')}</div><p class="sub mt8">Puedes dejarlas sin contestar.</p></div>
 <button class="b go" id="en">Enviar</button><p class="sub mt8" id="em">Lo verán Edu y Julia, nadie más: tus lecturas y estas dos respuestas.</p>`}
 <button class="b mt8" id="vo" style="text-align:center">Volver</button>`;
 document.querySelectorAll('.lx [data-g] button').forEach(b=>b.onclick=()=>{const g=b.parentNode,k=+g.dataset.g,q=voz[k]===b.dataset.x;voz[k]=q?'':b.dataset.x;g.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',!q&&z===b))});
 $('vo').onclick=()=>{parar();inicio()};
 if($('en'))$('en').onclick=async()=>{const b=$('en');b.disabled=true;b.textContent='Enviando…';try{const r=await rpc('jug_responder',{p_clave:clave(),p_semana:D.semana,p_datos:{r:R.map((r,k)=>({id:S[k].id,n:r.n,o:r.k,s:Math.round(r.s*10)/10})),papel:voz[0],hablar:voz[1]}});if(r!==true)throw 0;D.enviada=true;store.set('lec',D);b.textContent='Enviado';$('em').textContent='Gracias. Nos vemos en la pista.'}catch(e){b.disabled=false;b.textContent='Enviar';$('em').textContent='No se ha podido enviar. Comprueba la conexión y prueba otra vez.'}};
 scrollTo(0,0)}
function pedirCodigo(msg){A().innerHTML=`<div class="card"><span class="tag">Tu equipo</span><h2 class="mt8">Entra con tu código</h2><p class="mt8">Edu te ha pasado un enlace personal. Ábrelo, o pégalo aquí si ya tienes la app en la pantalla de inicio.</p><input id="cd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu enlace o código" placeholder="Enlace o código" style="width:100%;min-height:52px;font-size:17px;border-radius:12px;border:1px solid var(--linea);background:var(--card2);padding:0 14px;margin:14px 0 10px"><button class="b go" id="ce">Entrar</button><p class="sub mt8" id="cm">${E(msg||'Solo te lo pedirá una vez en este móvil.')}</p></div>`;
 $('ce').onclick=()=>{const m=$('cd').value.trim().match(/([a-z0-9]{12})$/i);if(!m){$('cm').textContent='Ese código no está completo. Cópialo entero desde el mensaje.';return}store.set('clave',m[1].toLowerCase());store.set('lec',null);D=null;cargar(true)}}
/* Si una compañera de la jugada es ella misma, se cambia por otra */
const ELENCO=['Raquel','Coro','Sofi','Carmen','Clara','Lucía'];
const propia=j=>{let t=JSON.stringify(j);if(!t.includes(D.jugadora))return j;const o=ELENCO.find(n=>!t.includes(n));return o?JSON.parse(t.split(D.jugadora).join(o)):j};
function inicio(){S=(D.jugadas||[]).map(propia);i=0;R=[];voz=['',''];
 if(!S.length){A().innerHTML=`<div class="card centrado"><h2>Hola, ${E(D.jugadora)}</h2><p class="mt8">Esta semana no hay jugadas para ti. Cuando estén, aparecerán aquí.</p></div>`;return}
 A().innerHTML=`<div id="h"><b>Semana de ${E(D.rival)}</b><span class="tag">${E(D.jornada)}</span></div><h2 class="big">Lee la jugada, ${E(D.jugadora)}</h2><p>${S.length} jugadas del partido que viene. Se paran y decides tú. Tres minutos.</p><div style="margin-top:12px">${field({...S[0],k:'Pista'})}</div><button class="b go mt" id="st">${D.enviada?'Repasarlas':'Empezar'}</button><p class="sub mt8"><b>Tú eres la blanca.</b> Tus compañeras, las verdes. Ellas, las rojas; la P es su pívot.</p><p class="sub mt8">${D.enviada?'Ya las has enviado. Puedes repasarlas cuando quieras.':'No es un examen ni decide quién juega. Sirve para que en el partido ya lo hayas visto.'}</p>`;
 P={};for(const k in S[0].p)P[k]=pos(S[0].p[k]);put();$('f').style.height='calc(100dvh - 470px)';$('f').style.minHeight='190px';$('st').onclick=()=>{jugando=true;start()}}
async function cargar(){if(cargando)return;cargando=true;try{const d=await rpc('jug_leer',{p_clave:clave()});if(!d){store.set('clave','');store.set('lec',null);D=null;if(A())pedirCodigo('Ese código no funciona. Pídele a Edu el tuyo.');return}
  const cambia=JSON.stringify(d)!==JSON.stringify(D);D=d;store.set('lec',d);if(!nombre())store.set('nombre',d.jugadora);if(A()&&!jugando&&cambia)inicio()}
 catch(e){if(A()&&!D)A().innerHTML='<div class="card"><h2>Sin conexión</h2><p class="mt8">Conéctate una vez para descargar las jugadas de la semana. Después podrás verlas sin cobertura.</p></div>'}finally{cargando=false}}
function render(m){parar();m.innerHTML='<div class="lx" id="lx"></div>';if(!clave())return pedirCodigo();D=D||store.get('lec',null);if(D)inicio();else A().innerHTML='<p class="sub mt">Cargando tus jugadas…</p>';cargar()}
return{render,parar};
})();
