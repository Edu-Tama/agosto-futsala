/* Lee la jugada · lecturas de juego de la semana. Las jugadas NO están aquí: llegan del servidor con el código de cada jugadora. */
const Lecturas=(()=>{
"use strict";
/* Modo vista: solo lectura. Lo que se toque se queda en este móvil hasta cerrar la app */
const ST=store;let VT=ST.get('vista',null);
(()=>{const v=location.hash.match(/^#v=([a-z0-9]{12})$/i);if(v){VT={k:v[1].toLowerCase(),j:VT&&VT.j||''};ST.set('vista',VT);history.replaceState(null,'',location.pathname+location.search)}else if(/^#k=[a-z0-9]{12}$/i.test(location.hash)&&VT){VT=null;ST.set('vista',null)}})();
return montar(VT?(()=>{const d={};return{get:(k,x)=>k==='objno'?ST.get('vobj',false):k in d?d[k]:x,set:(k,v)=>{k==='objno'?v&&ST.set('vobj',true):d[k]=v}}})():ST);
function montar(store){
const U='https://hvxqmsmapmxcjyhuxoij.supabase.co/rest/v1/rpc/',K='sb_publishable_cQCQKEDkxKMc8vfX56IYfg_QzKbM6ER';
const E=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i),A=()=>$('lx'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const red=async(f,b)=>{const r=await fetch(U+f,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw Error(r.status);return r.json()};
const SIM={asis:{},rpe:{},fic:{}};
const rpc=async(f,b)=>{if(!VT)return red(f,b);
 if(f==='jug_responder')return true;
 if(f==='jug_marcar'){SIM[b.p_tipo][b.p_id]={v:b.p_tipo==='rpe'?+b.p_valor:b.p_valor,...(b.p_motivo?{m:b.p_motivo}:{})};return true}
 if(f==='jug_ficha_guardar'){const h=new Date().toLocaleDateString('sv');if(b.p_tipo==='bien')SIM.fic.molestia=null;else SIM.fic[b.p_tipo]={...b.p_datos,desde:h};return true}
 await barra();const d=await red('jug_ver',{p_clave:VT.k,p_que:f,p_como:VT.j});
 if(d&&f==='jug_inicio')for(const t of['asis','rpe'])Object.assign(d.mias[t],SIM[t]);
 if(d&&f==='jug_ficha')Object.assign(d,SIM.fic);return d};
let bar=null;
function barra(){return bar=bar||(async()=>{let L;try{L=await red('jug_ver',{p_clave:VT.k,p_que:'lista'})}catch(e){bar=null;throw e}
 if(!L){ST.set('vista',null);location.reload();throw 0}
 if(!L.includes(VT.j)){VT.j=L[0];ST.set('vista',VT)}
 const d=document.createElement('div');d.id='vb';d.innerHTML=`<label for="vs">Ves la app de</label><select id="vs">${L.map(n=>`<option${n===VT.j?' selected':''}>${E(n)}</option>`).join('')}</select><button id="vx">Salir</button><small>Modo vista. Nada de lo que toques se envía.</small>`;
 document.querySelector('main').before(d);$('vs').onchange=()=>{VT.j=$('vs').value;ST.set('vista',VT);location.reload()};$('vx').onclick=()=>{ST.set('vista',null);location.reload()}})()}
let M=null,S=[],D=null,i=0,P={},R=[],raf=0,tm=0,t0=0,voz=['',''],jugando=false,cargando=false;
const clave=()=>VT?VT.k:store.get('clave','');
/* El enlace personal trae el código tras #k= : se guarda y se quita de la barra */
(()=>{const m=location.hash.match(/^#k=([a-z0-9]{12})$/i);if(m){store.set('clave',m[1].toLowerCase());store.set('lec',null);store.set('bib',null);store.set('por',null);store.set('foto',null);store.set('grada',0);store.set('fic',null);store.set('objno',false);store.set('ini',null);history.replaceState(null,'',location.pathname+location.search)}})();
const pos=v=>typeof v[0]==='string'?[v[1],v[2]]:v;
const head=n=>`<div id="h"><b>${E(n)}</b><div class="pt">${S.map((_,k)=>`<i style="background:${R[k]?['var(--rojoBg)','var(--ambar)','var(--verde-cl)'][R[k].n]:k===i&&n!=='Tu resumen'?'var(--tinta)':''}"></i>`).join('')}</div></div>`;
function field(s){const L='fill="none" stroke="#ffffffb0" stroke-width=".14"';
 return `<svg id="f" viewBox="${s.tr?'-1.2 -2.2 23.6 18.4':`-0.6 ${s.v-.8} 21.2 ${s.v?25:27.5}`}" role="img" aria-label="${E(s.k)}" style="${s.tr?`height:min(calc(100dvh - 440px),74vw);min-height:200px`:``}"><rect x="0" y="0" width="20" height="40" ${L}/><path d="M0 20H20M2.5 0A6 6 0 0 0 8.5 6H11.5A6 6 0 0 0 17.5 0M2.5 40A6 6 0 0 1 8.5 34H11.5A6 6 0 0 1 17.5 40" ${L}/><circle cx="10" cy="20" r="3" ${L}/><path d="M8.5 0V-.6H11.5V0M8.5 40V40.6H11.5V40" ${L} style="stroke-width:.3"/>
 <g><circle cx="10" cy="1.2" r="1" fill="#7a2730"/>${s.g?"":'<circle cx="10" cy="38.8" r="1" fill="#E9B44C"/>'}</g><g id="mk"></g>${Object.entries(s.p).filter(e=>e[0]!=='b').sort((a,b)=>'dnr'.indexOf(a[0][0])-'dnr'.indexOf(b[0][0])).map(([k,v])=>`<g id="t_${k}">${k==='r'?'<circle r="1.65" fill="none" stroke="#fff" stroke-width=".22"/>':''}<circle r="1.18" fill="${k==='r'?'#fff':k[0]==='n'?'#7FD1A6':'#D63A46'}"/><text fill="${k[0]==='d'?'#fff':'#0B1220'}">${k==='r'?'TÚ':k[0]==='n'?E(v[3]||v[0].slice(0,2)):k===s.pv?'P':''}</text>${k[0]==='n'?`<text y="1.95" fill="#fff" style="font-size:1.05px">${E(v[0])}</text>`:''}</g>`).join('')}<circle id="t_b" r=".48" fill="#fff" stroke="#0B1220" stroke-width=".14"/></svg>`}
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

/* Mi semana: citas, RPE y un dato suyo. Si el servidor aún no lo tiene, no aparece. */
const F=(d,o)=>new Date(d+'T00:00').toLocaleDateString('es-ES',o),may=s=>s[0].toUpperCase()+s.slice(1);
const ahora=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return[`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`,`${z(d.getHours())}:${z(d.getMinutes())}`]};
async function cargarM(){try{const d=await rpc('jug_inicio',{p_clave:clave()});if(!d||!d.eventos)return;M=d;store.set('ini',d);punto();if($('ini'))pintaM()}catch(e){}}
function pendRpe(){const[h,t]=ahora(),fin=Object.fromEntries(M.eventos.filter(e=>e.tipo==='entreno').map(e=>[e.id,e.fin||'23:59']));return(M.rpe||[]).filter(x=>!M.mias.rpe[x]&&(x<h||(x===h&&t>=(fin[x]||'23:59')))).pop()}
let nov='',nmo='',ntx='',masab=false;const MOT=['Trabajo','Estudios','Familia','Enferma','Viaje'];
function cita(e){const a=M.mias.asis[e.id]||{},p=e.tipo==='partido',cab=`<h2>${p?`Partido ${e.casa?'contra':'en la pista de'} ${E(e.rival)}`:'Entreno'}</h2><p>${may(F(e.fecha,{weekday:'long',day:'numeric',month:'long'}))}${e.hora?`, ${E(e.hora)}`:''}</p>${e.campo?`<p class="pl"><span>${E(e.campo)}</span>${p?`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.campo)}" target="_blank" rel="noopener">Cómo llegar</a>`:''}</p>`:''}`;
 let r;if(e.susp)r='<p class="mt8"><b>Suspendido. Ese día no hay entreno.</b></p>';
 else if(p)r=`<div class="ch" style="margin:12px 0 0">${[['si','Voy'],['no','No puedo'],['duda','No lo sé']].map(([v,x])=>`<button class="b" data-v="${v}" data-e="${E(e.id)}" aria-pressed="${a.v===v}">${x}</button>`).join('')}</div>`;
 else if(nov===e.id)r=`<p class="mt8"><b>¿Por qué no puedes?</b> Si quieres decirlo.</p><div class="zo">${MOT.map(x=>`<button class="b" data-mo="${x}" aria-pressed="${nmo===x}">${x}</button>`).join('')}</div><input id="nmt" class="in" maxlength="120" aria-label="O cuéntalo tú" placeholder="O cuéntalo tú" value="${E(ntx)}"><button class="b go" data-nok="${E(e.id)}">Avisar de que no voy</button><button class="lk" data-nca>Cancelar, sí que voy</button>`;
 else if(a.v==='no')r=`<div class="vi no"><b>No vienes</b>${a.m?`<span>${E(a.m)}</span>`:''}</div><button class="b" style="text-align:center" data-v="si" data-e="${E(e.id)}">Al final sí voy</button>`;
 else if(M.les&&a.v!=='si')r=`<div class="vi no"><b>No te esperamos</b><span>Estás lesionada. Si vas a venir, dilo.</span></div><button class="b" style="text-align:center" data-v="si" data-e="${E(e.id)}">Voy a ir</button>`;
 else r=`<div class="vi"><b>✓ Contamos contigo</b></div><button class="b" style="text-align:center" data-no="${E(e.id)}">No puedo ir</button>`;
 return`<div class="card ct">${cab}${r}</div>`}
function pintaM(){const c=$('ini');if(!c||!M)return;const[h,t]=ahora(),R1=pendRpe(),V=M.eventos.filter(e=>e.fecha>h||(e.fecha===h&&t<(e.fin||e.hora||'23:59'))),pr=V.findIndex(e=>e.tipo==='entreno'&&!e.susp),LS=V.filter((e,k)=>e.tipo==='entreno'&&k>pr&&pr>=0),SU=V.filter((e,k)=>e.susp&&(pr<0||k<pr)),VV=V.filter((e,k,L)=>!LS.includes(e)&&!e.susp&&(e.tipo==='entreno'||L.findIndex(x=>x.tipo==='partido')===k));
 c.innerHTML=''
 +(R1?`<div class="card"><h2>¿Cómo de duro fue el entreno del ${F(R1,{weekday:'long'})}?</h2><div class="rp" role="group" aria-label="Del 1 al 10">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button class="b" data-r="${n}" data-f="${E(R1)}">${n}</button>`).join('')}</div><p class="sub rl"><span>1, muy suave</span><span>10, no podía más</span></p></div>`:'')
 +(SU.length?`<div class="card ct"><p><b>Sin entreno:</b> ${SU.map(e=>F(e.fecha,{weekday:'long',day:'numeric'})).join(', ').replace(/, ([^,]*)$/,' y $1')}.</p></div>`:'')+VV.map(cita).join('')+(LS.length?`<details class="mas"${masab?' open':''}><summary>Los siguientes entrenos</summary>${LS.map(cita).join('')}</details>`:'')
 +'<p class="sub mt8" id="mm" role="status"></p>';
 const marca=async(tipo,id,v,b,mo)=>{const g=b.parentNode,antes=M.mias[tipo][id];g.querySelectorAll('button').forEach(x=>{x.disabled=true;x.setAttribute('aria-pressed',x===b)});let ok=false;try{ok=await rpc('jug_marcar',{p_clave:clave(),p_tipo:tipo,p_id:id,p_valor:v,...(mo?{p_motivo:mo}:{})})===true}catch(e){}
  if(ok){M.mias[tipo][id]={v:tipo==='rpe'?+v:v,...(mo?{m:mo}:{})};nov='';nmo='';ntx='';store.set('ini',M);punto()}if(!$('ini'))return;pintaM();if(tipo==='asis'){const z=[...document.querySelectorAll('#ini [data-e],#ini [data-no],#ini [data-nok]')].find(x=>[x.dataset.e,x.dataset.no,x.dataset.nok].includes(id));if(z)z.closest('.ct').append($('mm'))}$('mm').textContent=ok?(tipo==='rpe'?'Apuntado. Gracias.':v==='no'?'Avisados. Si cambia algo, dilo aquí.':'Apuntado. Puedes cambiarlo cuando quieras.'):'No se ha guardado. Comprueba la conexión y prueba otra vez.'};
 c.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>marca('rpe',b.dataset.f,b.dataset.r,b));c.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>marca('asis',b.dataset.e,b.dataset.v,b));
 const abre=x=>{nov=x;pintaM()};if($('nmt'))$('nmt').oninput=()=>{ntx=$('nmt').value};c.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>{nmo='';ntx='';abre(b.dataset.no)});c.querySelectorAll('[data-nca]').forEach(b=>b.onclick=()=>abre(''));c.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{nmo=nmo===b.dataset.mo?'':b.dataset.mo;abre(nov)});
 c.querySelectorAll('[data-nok]').forEach(b=>b.onclick=()=>{const t=[nmo,ntx.trim()].filter(Boolean).join('. ');marca('asis',b.dataset.nok,'no',b,t)});const de=c.querySelector('.mas');if(de)de.ontoggle=()=>{masab=de.open};
 const q=$('lj');if(q)q.textContent='Lee la jugada'}
function parar(){cancelAnimationFrame(raf);clearInterval(tm);jugando=false}
function fin(){const T=S.length,ok=R.filter(r=>r.n===2).length,w=R.map((r,k)=>[r.n,k]).sort((a,b)=>a[0]-b[0])[0],g=k=>k===0?'Tama y Julia':0;
 A().innerHTML=head('Tu resumen')+`<h2 class="big">${ok===T?'Todas a la primera':ok>T/2?'Buena lectura':'Hoy has aprendido algo'}, ${E(D.jugadora)}</h2><p>${ok} de ${T} a la primera.</p>
 <div class="card" style="background:#164a31;border-color:var(--verde)"><h2>Tu misión contra ${E(D.rival)}</h2><p style="font-size:19px;font-weight:600;margin-top:8px">${E(S[w[1]].mi)}</p></div>
 <div class="card">${S.map((s,k)=>`<div class="rw"><span>${E(s.k)}</span><b style="color:${['#ff8a93','var(--ambar)','var(--verde-cl)'][R[k].n]}">${['Arriesgada','Vale','La mejor'][R[k].n]}</b></div>`).join('')}</div>
 ${D.enviada?'<p class="sub">Ya enviaste las de esta semana. Esto era un repaso y no se envía.</p>':`<div class="card"><h2>Ahora tú</h2><p class="mt8">¿Tienes claro tu papel en el equipo?</p><div class="ch" data-g="0">${['Sí','A medias','No mucho'].map(x=>`<button class="b" data-x="${x}">${x}</button>`).join('')}</div><p>¿Quieres que hablemos?</p><div class="ch" data-g="1" style="margin-bottom:0">${['Todo bien','Un rato','Esta semana'].map(x=>`<button class="b" data-x="${x}">${x}</button>`).join('')}</div><p class="sub mt8">Puedes dejarlas sin contestar.</p></div>
 <button class="b go" id="en">Enviar</button><p class="sub mt8" id="em">Lo verán Tama y Julia, nadie más: tus lecturas y estas dos respuestas.</p>`}
 <button class="b mt8" id="vo" style="text-align:center">Volver</button>`;
 document.querySelectorAll('.lx [data-g] button').forEach(b=>b.onclick=()=>{const g=b.parentNode,k=+g.dataset.g,q=voz[k]===b.dataset.x;voz[k]=q?'':b.dataset.x;g.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',!q&&z===b))});
 $('vo').onclick=()=>{parar();inicio();cargarM()};
 if($('en'))$('en').onclick=async()=>{const b=$('en');b.disabled=true;b.textContent='Enviando…';try{const r=await rpc('jug_responder',{p_clave:clave(),p_semana:D.semana,p_datos:{r:R.map((r,k)=>({id:S[k].id,n:r.n,o:r.k,s:Math.round(r.s*10)/10})),papel:voz[0],hablar:voz[1]}});if(r!==true)throw 0;D.enviada=true;store.set('lec',D);b.textContent='Enviado';$('em').textContent='Gracias. Nos vemos en la pista.'}catch(e){b.disabled=false;b.textContent='Enviar';$('em').textContent='No se ha podido enviar. Comprueba la conexión y prueba otra vez.'}};
 scrollTo(0,0)}
function pedirCodigo(msg){A().innerHTML=`<div class="card"><span class="tag">Tu equipo</span><h2 class="mt8">Entra con tu código</h2><p class="mt8">Tama te ha pasado un enlace personal. Ábrelo, o pégalo aquí si ya tienes la app en la pantalla de inicio.</p><input id="cd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu enlace o código" placeholder="Enlace o código" style="width:100%;min-height:52px;font-size:17px;border-radius:12px;border:1px solid var(--linea);background:var(--card2);padding:0 14px;margin:14px 0 10px"><button class="b go" id="ce">Entrar</button><p class="sub mt8" id="cm">${E(msg||'Solo te lo pedirá una vez en este móvil.')}</p></div>`;
 $('ce').onclick=()=>{const vv=$('cd').value.trim().match(/#v=([a-z0-9]{12})$/i);if(vv){ST.set('vista',{k:vv[1].toLowerCase(),j:''});location.reload();return}const m=$('cd').value.trim().match(/([a-z0-9]{12})$/i);if(!m){$('cm').textContent='Ese código no está completo. Cópialo entero desde el mensaje.';return}store.set('clave',m[1].toLowerCase());store.set('lec',null);store.set('bib',null);store.set('por',null);store.set('foto',null);store.set('grada',0);store.set('fic',null);store.set('objno',false);D=null;M=null;H=null;G=null;store.set('ini',null);cargar(true);cargarM()}}
/* Si una compañera de la jugada es ella misma, se cambia por otra */
const ELENCO=['Raquel','Coro','Sofi','Carmen','Clara','Lucía'];
const propia=j=>{let t=JSON.stringify(j);if(!t.includes(D.jugadora))return j;const o=ELENCO.find(n=>!t.includes(n));return o?JSON.parse(t.split(D.jugadora).join(o)):j};
function inicio(){S=(D.jugadas||[]).map(propia);i=0;R=[];voz=['',''];
 if(!S.length){A().innerHTML=`<div id="ini"></div><div class="card centrado"><h2>Hola, ${E(D.jugadora)}</h2><p class="mt8">Esta semana no hay jugadas para ti. Cuando estén, aparecerán aquí.</p></div>`;pintaM();return}
 A().innerHTML=`<div id="h"><b>Semana de ${E(D.rival)}</b><span class="tag">${E(D.jornada)}</span></div><div id="ini"></div><h2 class="big" id="lj">Lee la jugada, ${E(D.jugadora)}</h2><p>${S.length} jugadas del partido que viene. Se paran y decides tú. Tres minutos.</p><div style="margin-top:12px">${field({...S[0],k:'Pista'})}</div><button class="b go mt" id="st">${D.enviada?'Repasarlas':'Empezar'}</button><p class="sub mt8"><b>Tú eres la blanca.</b> Tus compañeras, las verdes. Ellas, las rojas; la P es su pívot.</p><p class="sub mt8">${D.enviada?'Ya las has enviado. Puedes repasarlas cuando quieras.':'No es un examen ni decide quién juega. Sirve para que en el partido ya lo hayas visto.'}</p>`;
 P={};for(const k in S[0].p)P[k]=pos(S[0].p[k]);put();$('f').style.height='calc(100dvh - 470px)';$('f').style.minHeight='190px';$('st').onclick=()=>{jugando=true;start()};pintaM()}
async function cargar(){if(cargando)return;cargando=true;try{const d=await rpc('jug_leer',{p_clave:clave()});if(!d){store.set('clave','');store.set('lec',null);store.set('bib',null);store.set('por',null);store.set('foto',null);store.set('grada',0);store.set('fic',null);store.set('objno',false);D=null;if(A())pedirCodigo('Ese código no funciona. Pídele a Tama el tuyo.');return}
  const cambia=JSON.stringify(d)!==JSON.stringify(D);D=d;store.set('lec',d);if(!nombre())store.set('nombre',d.jugadora);if(A()&&!jugando&&cambia)inicio()}
 catch(e){if(A()&&!D)A().innerHTML='<div class="card"><h2>Sin conexión</h2><p class="mt8">Conéctate una vez para descargar las jugadas de la semana. Después podrás verlas sin cobertura.</p></div>'}finally{cargando=false}}
function render(m){parar();m.innerHTML='<div class="lx" id="lx"></div>';if(!clave())return pedirCodigo();M=M||store.get('ini',null);H=H||store.get('por',null);D=D||store.get('lec',null);if(D)inicio();else A().innerHTML='<p class="sub mt">Cargando tus jugadas…</p>';cargar();cargarM()}
/* Biblioteca de estrategia: también llega del servidor con su código, nunca está en este archivo */
let B=null,Bf=null,Bv=0,Br='',lento=false;
const Q=()=>$('lb'),fam=()=>B.jugadas.find(x=>x.id===Bf);
const miRol=f=>{const p=Object.keys(f.rol).find(k=>B.papel&&f.rol[k].p===B.papel);return p||''};
async function cargarB(){try{const d=await rpc('jug_biblioteca',{p_clave:clave()});if(!d||!d.jugadas)throw 0;const c=JSON.stringify(d)!==JSON.stringify(B);B=d;store.set('bib',d);if(Q()&&!Bf&&c)lista()}
 catch(e){if(Q()&&!B)Q().innerHTML='<div class="card"><h2>No se han podido cargar</h2><p class="mt8">Comprueba la conexión y vuelve a entrar. Después las podrás ver sin cobertura.</p></div>'}}
function lista(){cancelAnimationFrame(raf);Bf=null;const g=(t,x)=>{const L=B.jugadas.filter(j=>j.t===t);return L.length?`<h2 class="mt">${x}</h2><div class="card bl">${L.map(j=>{const r=miRol(j);return`<button data-j="${E(j.id)}"><span><b>${E(j.n)}</b><small>${r?'Tú: '+E(j.rol[r].n[0].toLowerCase()+j.rol[r].n.slice(1)):j.vars.length+' opciones'}</small></span><i aria-hidden="true">›</i></button>`}).join('')}</div>`:''};
 Q().innerHTML=`<h2 class="big" style="margin-top:16px">Jugadas</h2><p>Nuestra estrategia, siempre a mano.</p>${g('corner','Córners')}${g('banda','Saques de banda')}<p class="sub mt8">De momento, las del lado derecho.</p>`;
 Q().querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{Bf=b.dataset.j;Bv=0;Br=miRol(fam());ficha();scrollTo(0,0)})}
function ficha(){cancelAnimationFrame(raf);const f=fam(),v=f.vars[Bv],p={},tr={};
 for(const k in v.tr){const n=k===Br?'r':k,[,x,y]=v.tr[k][0];tr[n]=v.tr[k];p[n]=n[0]==='n'?['',x,y,k[1]]:[x,y]}
 const s={k:f.n+', '+v.n,v:0,p,tr,t0:v.t0,t1:v.t1};
 Q().innerHTML=`<div class="bh"><button class="b" id="bv" aria-label="Volver a la lista">‹</button><h2 class="big">${E(f.n)}</h2><span class="tag">${f.t==='corner'?'Córner':'Banda'}</span></div>
 <div class="br" role="group" aria-label="Qué haces tú">${Object.entries(f.rol).map(([k,r])=>`<button class="b" data-r="${k}" aria-pressed="${k===Br}">${E(r.n)}</button>`).join('')}</div>
 <button class="b bs" id="bn" aria-label="Opción ${Bv+1} de ${f.vars.length}. Ver la siguiente"><span><small>${v.si?'Si '+E(v.si):'Otra opción'}</small>${E(v.n)}</span><em>${Bv+1} de ${f.vars.length} ›</em></button>${field(s)}
 <div class="two"><button class="b" id="bo">Verla otra vez</button><button class="b" id="bl" aria-pressed="${lento}">Más despacio</button></div>
 ${Br?`<div class="card bt"><h2>Tu trabajo</h2><p class="mt8">${E(f.rol[Br].h)}</p></div>`:'<p class="sub mt8">Toca arriba lo que haces tú y te verás en blanco.</p>'}
 <div class="card"><h2>A quién hay que mirar</h2><p class="mt8">${E(f.lee)}</p><div class="o" style="margin-top:12px">${f.vars.map((x,k)=>`<button class="b" data-w="${k}" aria-pressed="${k===Bv}">${x.si?`<small>Si ${E(x.si)}</small>`:'<small>Otra opción</small>'}${E(x.n)}</button>`).join('')}</div></div>`;
 P={};for(const k in p)P[k]=pos(p[k]);put();const fig=$('f');
 const ve=()=>{poner(s,s.t0);setTimeout(()=>{if($('f')===fig)corre(s,s.t0,s.t1+.2,lento?.5:1,()=>{})},450)};
 $('bv').onclick=()=>{lista();scrollTo(0,0)};$('bo').onclick=ve;$('bn').onclick=()=>{Bv=(Bv+1)%f.vars.length;ficha()};$('bl').onclick=()=>{lento=!lento;$('bl').setAttribute('aria-pressed',lento);ve()};
 Q().querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{Br=Br===b.dataset.r?'':b.dataset.r;ficha()});
 Q().querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{Bv=+b.dataset.w;ficha();scrollTo(0,0)});ve()}
function corre(s,a,b,vel,done){cancelAnimationFrame(raf);if(calm){poner(s,b);return done()}let z=0;const go=t=>{z=z||t;const x=Math.min(b,a+(t-z)/1000*ritmo(s)*vel);poner(s,x);x<b?raf=requestAnimationFrame(go):done()};raf=requestAnimationFrame(go)}
function biblioteca(m){parar();m.innerHTML='<div class="lx" id="lb"></div>';
 if(!clave()){Q().innerHTML='<div class="card"><h2>Entra primero con tu enlace</h2><p class="mt8">Abre el enlace personal que te ha pasado Tama, o pégalo en la pestaña Semana. Solo hace falta una vez.</p></div>';return}
 B=B||store.get('bib',null);Bf=null;if(B)lista();else Q().innerHTML='<p class="sub mt">Cargando las jugadas…</p>';cargarB()}
/* Portada: frase, objetivo del equipo, lo próximo, el equipo y lo suyo. Llega con su código */
let H=null;
const LADO=[.33,.66,1],CAM='M26 292H232C318 292 318 196 232 196H108C22 196 22 100 108 100H314';
/* El camino: la pelota avanza hacia los tres premios */
function camino(o){const v=o.puntos,m=o.metas,k=m.findIndex(x=>v<x.p),s=k<0?null:m[k],f=k<0?1:(k?LADO[k-1]:0)+(LADO[k]-(k?LADO[k-1]:0))*(v-(k?m[k-1].p:0))/(s.p-(k?m[k-1].p:0)),d=s?s.p-v:0,w=Math.floor(d/3),r=d%3;
 return{f,h:`<svg id="cam" viewBox="0 36 340 286" role="img" aria-label="${v} puntos. ${m.map(x=>x.p+' puntos: '+E(x.n)).join('. ')}"><defs><radialGradient id="luz" cx=".34" cy=".26" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#04120b" stop-opacity=".6"/></radialGradient></defs><path d="${CAM}" class="c0"/><path d="${CAM}" class="c1" id="cv"/>${m.map((x,i)=>`<g class="es ${v>=x.p?'si':''}" data-f="${LADO[i]}"><circle r="21"/><text class="ep" y="1">${x.p}</text></g>`).join('')}${m.map((x,i)=>`<text class="en" data-l="${LADO[i]}">${E(x.n)}</text>`).join('')}<g id="bo"><ellipse cy="21" rx="15" ry="4" fill="#000" opacity=".35"/><circle r="20" fill="#fff"/><g id="gi"><path d="M0.0 -13.4L6.3 -14.3L7.2 -18.7A20 20 0 0 0 -7.2 -18.7L-6.3 -14.3ZM12.7 -4.1L15.5 1.6L20.0 1.0A20 20 0 0 0 15.5 -12.6L11.6 -10.4ZM7.9 10.8L3.2 15.3L5.2 19.3A20 20 0 0 0 16.8 10.9L13.5 7.8ZM-7.9 10.8L-13.5 7.8L-16.8 10.9A20 20 0 0 0 -5.2 19.3L-3.2 15.3ZM-12.7 -4.1L-11.6 -10.4L-15.5 -12.6A20 20 0 0 0 -20.0 1.0L-15.5 1.6Z" fill="#164a31"/><path d="M0.0 -7.2L6.8 -2.2L4.2 5.8L-4.2 5.8L-6.8 -2.2Z" fill="#164a31"/><path d="M0.0 -7.2L0.0 -13.4M0.0 -13.4L6.3 -14.3L11.6 -10.4L12.7 -4.1M6.8 -2.2L12.7 -4.1M12.7 -4.1L15.5 1.6L13.5 7.8L7.9 10.8M4.2 5.8L7.9 10.8M7.9 10.8L3.2 15.3L-3.2 15.3L-7.9 10.8M-4.2 5.8L-7.9 10.8M-7.9 10.8L-13.5 7.8L-15.5 1.6L-12.7 -4.1M-6.8 -2.2L-12.7 -4.1M-12.7 -4.1L-11.6 -10.4L-6.3 -14.3L-0.0 -13.4" fill="none" stroke="#8fa39a" stroke-width="1.1" stroke-linejoin="round"/></g><circle r="20" fill="url(#luz)"/><circle r="20" fill="none" stroke="#0B1220" stroke-width="1.2"/></g></svg><p class="fa">${s?`<b>${d===1?'Falta 1 punto':`Faltan ${d} puntos`}</b> para el ${['primer','segundo','tercer'][k]} premio. ${[w?w+(w>1?' victorias':' victoria'):'',r?r+(r>1?' empates':' empate'):''].filter(Boolean).join(' y ')}.`:'<b>¡Los tres premios son vuestros!</b>'}</p>`}}
function mueveCamino(f){const c=$('cv');if(!c)return;const L=c.getTotalLength(),pon=(n,p)=>n.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
 document.querySelectorAll('#cam .es').forEach(n=>pon(n,c.getPointAtLength(L*n.dataset.f)));document.querySelectorAll('#cam .en').forEach((n,i)=>{const p=c.getPointAtLength(L*n.dataset.l);n.setAttribute('x',i===0?p.x-31:i===1?p.x+31:336);n.setAttribute('y',p.y+(i===2?-31:7));n.style.textAnchor=i===1?'start':'end'});
 const pinta=u=>{c.style.strokeDasharray=`${L*u} ${L}`;const p=c.getPointAtLength(L*u);$('bo').setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);$('gi').setAttribute('transform',`rotate(${(L*u*2.6).toFixed(0)})`)};
 if(calm)return pinta(f);pinta(0);alVer($('cam'),()=>{let z=0;const go=t=>{if(!$('cv'))return;z=z||t;const u=Math.min(1,(t-z)/1600);pinta(f*(1-(1-u)**3));u<1&&requestAnimationFrame(go)};requestAnimationFrame(go)})}
const alVer=(n,f)=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();f()}},{threshold:.5});o.observe(n)};
/* La grada: un asiento por cada vez que una viene a entrenar */
let visto=null;
function grada(g){if(visto===null){visto=store.get('grada',0);store.set('grada',g.v)}const nu=visto&&g.v>visto?g.v-visto:0,uu=g.u;g={...g,u:nu||uu};const C=40,F=Math.ceil(g.x/C),q=i=>{const c=i%C,r=F-1-Math.floor(i/C);return`M${c*8+1} ${r*10+1}h6v5q0 2-2 2h-2q-2 0-2-2z`};let a='',b='',u='';for(let i=0;i<g.x;i++){if(i<g.v-(g.u||0))a+=q(i);else if(i<g.v)u+=q(i);else b+=q(i)}
 return`<div class="gr"><div class="ml"><b>La grada</b><span><b>${g.v}</b> de ${g.x}</span></div><svg viewBox="0 0 320 ${F*10}" role="img" aria-label="${g.v} asientos llenos de ${g.x}"><path d="${b}" fill="#26324B"/><path d="${a}" fill="var(--verde-cl)"/><path d="${u}" fill="var(--ambar)" class="ul"/></svg><p>Cada vez que una viene a entrenar, se llena un asiento.${nu?` <span style="color:var(--ambar)">En amarillo, los ${nu} nuevos desde la última vez que entraste.</span>`:uu?` <span style="color:var(--ambar)">En amarillo, las ${uu} del último entreno.</span>`:''} ${g.n?`Si la llenáis: <b>${E(g.n)}</b>.`:''}</p></div>`}
/* El recuerdo: el marcador vuelve a pasar gol a gol */
let hv='';
function recuerdo(h){const n=h.goles.length;return`<section class="hero" id="he"><p>Hola, ${E(H.jugadora)}</p><div class="ft"><img id="hf" alt="Foto del equipo de la semana"><h2>${E(h.t)}</h2></div><button class="sc" id="sc" aria-label="Ver otra vez cómo acabó: ${h.ini[0]+n} a ${h.ini[1]}"><span><i>Villaverde</i><b id="s1">${h.ini[0]+n}</b></span><em>-</em><span><i>${E(h.r)}</i><b>${h.ini[1]}</b></span></button><ol>${h.goles.map(g=>`<li>${E(g)}</li>`).join('')}</ol><div class="fi" id="fi"><strong>${E(h.fin)}</strong>${H.tu?`<span>${E(H.tu)}</span>`:''}</div></section>`}
function revive(h){const e=$('he');if(!e||calm||!h.goles.length)return;const L=[...e.querySelectorAll('li')],s=$('s1');clearTimeout(tm);e.classList.add('ya');L.forEach(x=>x.classList.remove('on'));$('fi').classList.remove('on');s.textContent=h.ini[0];let k=0;
 const paso=()=>{if($('he')!==e)return;if(k<L.length){L[k].classList.add('on');s.textContent=h.ini[0]+ ++k;s.classList.remove('gol');void s.offsetWidth;s.classList.add('gol');tm=setTimeout(paso,850)}else{$('fi').classList.add('on');papelillos(e)}};tm=setTimeout(paso,1100)}
function papelillos(e){const c=document.createElement('div');c.className='pp';c.setAttribute('aria-hidden','true');c.innerHTML=Array.from({length:34},(_,i)=>`<i style="left:${(i*37)%100}%;background:${['#7FD1A6','#fff','#E9B44C','#FF5A5A'][i%4]};animation-delay:${(i*53)%600}ms;--g:${(i*97)%720-360}deg;--x:${(i*29)%60-30}px"></i>`).join('');e.append(c);setTimeout(()=>c.remove(),3400)}
const num=L=>`<div class="nm">${L.map(([v,t])=>`<div><b>${E(v)}</b><span>${E(t)}</span></div>`).join('')}</div>`;
function pintaH(){const c=$('lp');if(!c||!H)return;const q=H.equipo,o=H.meta,k=o&&camino(o);
 c.innerHTML=(H.historia?recuerdo(H.historia):`<h2 class="big" style="margin-top:16px">Hola, ${E(H.jugadora)}</h2>`)
 +(o?`<section class="ob"><h2 class="tt">A por los tres premios</h2>${k.h}</section>${grada(o.grada)}`:'')
 +(q?`<div class="card"><h2>El equipo</h2>${num(q.n)}<div class="fm" role="img" aria-label="Últimos partidos: ${q.forma.map(x=>({V:'victoria',E:'empate',D:'derrota'}[x])).join(', ')}">${q.forma.map(x=>`<i class="${x}">${x}</i>`).join('')}<span>Los últimos ${q.forma.length}</span></div></div>`:'')
 ;
 if(k)mueveCamino(k.f);if(H.historia){$('sc').onclick=()=>revive(H.historia);traeFoto();if(hv!==H.historia.t){hv=H.historia.t;revive(H.historia)}}}
const $f={v:'',b:''};
/* La foto pesa: solo se baja cuando cambia */
async function traeFoto(){const v=H&&H.historia&&H.historia.foto;if(!v)return;const f=store.get('foto',null);if(f&&f.ver===v)return ponFoto(f.j);try{const d=await rpc('jug_foto',{p_clave:clave()});if(d&&d.j&&/^data:image\/jpeg;base64,/.test(d.j)){store.set('foto',d);ponFoto(d.j)}}catch(e){}}
const ponFoto=j=>{const i=$('hf');if(i&&i.src!==j){i.src=j;i.parentNode.classList.add('con')}};
/* Mi ficha: su objetivo, sus números, cómo le sientan los entrenos y sus molestias */
let G=null,mz='',mg=0,cam=false;
const OBJ={dec:['Decidir mejor con el balón','Pasar, conducir o tirar en el momento justo'],gol:['Marcar más','Llegar al área y acabar la jugada'],mov:['Moverme mejor en el 4-0','Saber cuándo entrar, salir y arrastrar'],fis:['Aguantar el ritmo','Llegar entera al final del partido'],def:['Defender y volver rápido','Que no me ganen la espalda'],pie:['Jugar mejor con el pie','Sacar al equipo de la presión'],uno:['Ganar los mano a mano','Salir a tiempo y achicar'],voz:['Hablar más y ordenar','Que la defensa me oiga siempre']},
 ZON=['Tobillo','Pie','Gemelo','Rodilla','Isquio','Cuádriceps','Aductor','Cadera','Espalda','Hombro','Mano','Otra'],GRA=['','Me molesta, pero puedo entrenar','Me limita','No puedo entrenar'],
 opc=()=>H&&H.gk?['pie','uno','voz']:['dec','gol','mov','fis','def'],dias=d=>Math.floor((Date.now()-new Date(d+'T00:00'))/864e5);
const listaObj=k=>opc().map(x=>`<button class="b ob1" data-ob="${x}" aria-pressed="${x===k}"><b>${OBJ[x][0]}</b><small>${OBJ[x][1]}</small></button>`).join('');
async function cargarG(){try{const d=await rpc('jug_ficha',{p_clave:clave()});if(!d)return;G=d;store.set('fic',d);pregunta();pintaYo()}catch(e){}}
async function guardaG(t,d,msg){let ok=false;try{ok=await rpc('jug_ficha_guardar',{p_clave:clave(),p_tipo:t,p_datos:d})===true}catch(e){}if(ok){await cargarG()}const x=$('gm');if(x)x.textContent=ok?msg:'No se ha guardado. Comprueba la conexión y prueba otra vez.';return ok}
/* La primera vez que entra, una sola pregunta. Puede dejarla para luego */
function pregunta(){const c=$('lp');if(!c||!G||!H||G.objetivo||store.get('objno',false)||$('pg'))return;const d=document.createElement('div');d.id='pg';d.className='pg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','pgt');
 d.innerHTML=`<div><h2 class="tt" id="pgt">${E(H.jugadora)}, ¿en qué quieres mejorar?</h2><p>Elige una cosa. La puedes cambiar cuando quieras.</p>${listaObj('')}<button class="b" id="pgn" style="text-align:center;margin-top:14px;background:none">Ahora no</button><p class="sub mt8" id="gm" role="status"></p></div>`;c.append(d);
 const fuera=()=>{store.set('objno',true);d.remove()};$('pgn').onclick=fuera;d.querySelectorAll('[data-ob]').forEach(b=>b.onclick=async()=>{b.setAttribute('aria-pressed',true);if(await guardaG('objetivo',{k:b.dataset.ob},''))fuera();else b.setAttribute('aria-pressed',false)})}
function pintaYo(){const c=$('mf');if(!c||!H)return;const o=G&&G.objetivo,mo=G&&G.molestia,viejo=o&&dias(o.desde)>=30,R=H.rpe||[];
 c.innerHTML=`<h2 class="big" style="margin-top:16px">${E(H.jugadora)}</h2>`
 +(G?`<div class="card bt"><h2>Quiero mejorar en</h2>${o&&!cam?`<p style="font-size:22px;margin-top:6px">${OBJ[o.k]?OBJ[o.k][0]:''}</p>${viejo?`<p style="font-weight:400;font-size:16px;margin-top:8px">Llevas un mes con esto. ¿Sigues?</p><div class="two" style="margin-top:12px"><button class="b" id="osi">Sí, sigo</button><button class="b" id="oca">Cambiar</button></div>`:`<button class="lk" id="oca">Cambiar</button>`}`:`<div class="o" style="margin-top:12px">${listaObj(o&&o.k)}</div>`}</div>`:'')
 +(H.yo&&H.yo.length?`<div class="card yo"><h2>Tu temporada</h2>${num(H.yo)}</div>`:'')
 +(R.length?`<div class="card"><h2>Cómo te sientan los entrenos</h2><div class="rb" role="img" aria-label="${R.map(([f,v])=>F(f,{day:'numeric',month:'long'})+': '+v).join('. ')}">${R.map(([f,v])=>`<div><b>${v}</b><i style="height:${v*8}px"></i><span>${F(f,{day:'numeric',month:'numeric'})}</span></div>`).join('')}</div><p class="sub mt8">Lo que marcaste después de cada uno: 1, muy suave; 10, no podías más. No hay nota buena ni mala.</p></div>`:'')
 +(G?`<div class="card"><h2>Tengo una molestia</h2>${mo?`<p class="mt8" style="font-size:18px"><b>${E(mo.zona)}.</b> ${GRA[mo.g]}</p>${mo.nota?`<p>${E(mo.nota)}</p>`:''}<p class="sub mt8">Avisado el ${F(mo.desde,{day:'numeric',month:'long'})}.</p><button class="b go" id="mb" style="margin-top:12px">Ya estoy bien</button>`
  :`<div class="zo" role="group" aria-label="Dónde">${ZON.map(z=>`<button class="b" data-z="${z}" aria-pressed="${z===mz}">${z}</button>`).join('')}</div>${mz?`<div class="o" style="margin-top:14px">${[1,2,3].map(g=>`<button class="b" data-g3="${g}" aria-pressed="${g===mg}">${GRA[g]}</button>`).join('')}</div>`:''}${mz&&mg?`<input id="mn" maxlength="140" aria-label="Algo más, si quieres" placeholder="Algo más, si quieres"><button class="b go" id="mv">Avisar a Tama y Julia</button>`:''}`}<p class="sub mt8">Solo lo ven Tama y Julia, y se borra cuando digas que estás bien. Si te preocupa, que te lo mire un médico o un fisio.</p></div>`:'')
 +'<p class="sub mt8" id="gm" role="status"></p>';
 const q=(i,f)=>{const b=$(i);if(b)b.onclick=f};q('oca',()=>{cam=true;pintaYo()});q('osi',()=>guardaG('objetivo',{k:o.k},'Seguimos con ello.'));q('mb',()=>guardaG('bien',{},'Nos alegramos.'));
 c.querySelectorAll('[data-ob]').forEach(b=>b.onclick=async()=>{cam=false;await guardaG('objetivo',{k:b.dataset.ob},'Apuntado.')});c.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{mz=mz===b.dataset.z?'':b.dataset.z;mg=mz?mg:0;pintaYo()});c.querySelectorAll('[data-g3]').forEach(b=>b.onclick=()=>{mg=+b.dataset.g3;pintaYo()});
 q('mv',async()=>{const d={zona:mz,g:mg,nota:$('mn').value.trim()};$('mv').disabled=true;if(await guardaG('molestia',d,'Avisados. Gracias por decirlo.')){mz='';mg=0}else $('mv').disabled=false})}
/* Un punto en Semana si le queda algo por contestar */
function punto(){const b=document.querySelector('nav [data-v=hoy]');if(!b)return;let p=false;if(M){const[h]=ahora();p=!!pendRpe()||M.eventos.some(e=>e.tipo==='partido'&&e.fecha>=h&&!M.mias.asis[e.id]&&M.eventos.find(x=>x.tipo===e.tipo&&!x.susp&&x.fecha>=h)===e)}b.classList.toggle('av',p);b.setAttribute('aria-label',p?'Semana, tienes algo por contestar':'Semana')}
function miFicha(m){if(!clave())return render(m);parar();m.innerHTML='<div class="lx" id="mf"><p class="sub mt">Cargando…</p></div>';H=H||store.get('por',null);G=G||store.get('fic',null);cam=false;pintaYo();cargarH();cargarG()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&clave()&&($('lp')||$('mf')))cargarH()});
async function cargarH(){try{const d=await rpc('jug_portada',{p_clave:clave()});if(!d||!d.v)return;const c=JSON.stringify(d)!==JSON.stringify(H);H=d;store.set('por',d);if(c&&!$('pg'))pintaH();if(c)pintaYo()}catch(e){}}
function portada(m){if(!clave())return render(m);parar();m.innerHTML='<div class="lx" id="lp"><p class="sub mt">Cargando…</p></div>';M=M||store.get('ini',null);H=H||store.get('por',null);pintaH();punto();cargarH().then(cargarG);cargarM()}
return{render,parar,biblioteca,portada,miFicha};
}
})();
