const $=s=>document.querySelector(s),pc=x=>(x*100).toFixed(2)+'%',f4=x=>x.toFixed(4);
const COL={G:'#34d399',A:'#fbbf24',C:'#f87171',P:'#60a5fa'},KEY='markov_obs_v1',KE='markov_esc_v1';
let obs=[],S={modo:'base',est:'',q:'',e0:'G',n0:1000,h:6,al:.5,x:8,msg:''};
const guardar=()=>localStorage.setItem(KEY,JSON.stringify(obs));
const clasif=(d,c)=>c==='C'||c==='P'?c:d>0?'A':'G';
const toCSV=()=>'id_credito,mes_corte,dias_atraso,causal_cierre,estado\n'+obs.map(o=>[o.id,o.mes,o.dias,o.causal,o.estado].join(',')).join('\n');
const fromCSV=t=>t.trim().split(/\r?\n/).slice(1).filter(Boolean).map(l=>{const[a,b,c,d]=l.split(',');const ca=(d||'').trim();return{id:a.trim(),mes:b.trim(),dias:+c,causal:ca,estado:clasif(+c,ca)}});
const Pact=()=>S.modo==='base'?BASE:estimar(obs).P;
const tabla=(h,r)=>`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(f=>`<tr>${f.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const matT=(M,fn=pc,mx=1)=>tabla(['','G','A','C','P'],M.map((r,i)=>[`<b style="color:${COL[E[i]]}">${E[i]}</b>`,...r.map(x=>`<span class="hm" style="--a:${mx?x/mx:0}">${fn(x)}</span>`)]));
const card=(t,b)=>`<div class="card"><h3>${t}</h3>${b}</div>`;
const msgH=()=>{const m=S.msg;S.msg='';return m?`<div class="msg ${m[0]=='!'?'er':'ok'}">${m.slice(1)}</div>`:''};
const head=(t,s)=>`<h2>${t}</h2><p class="sub">${s}</p>${msgH()}`;
const lab=(t,h)=>`<label>${t}${h}</label>`;
const sel=(k,o,r)=>`<select onchange="S.${k}=this.value;ir('${r}')">${o.map(x=>`<option ${S[k]==x?'selected':''}>${x}</option>`).join('')}</select>`;
const num=(k,r,st='')=>`<input type="number" ${st} value="${S[k]}" onchange="S.${k}=+this.value;ir('${r}')">`;
const XS='xmlns="http://www.w3.org/2000/svg"',grid=(w,h,p)=>[0,1,2,3,4].map(k=>{const y=h-30-k/4*(h-50);return`<line x1="${p}" x2="${w-10}" y1="${y}" y2="${y}" stroke="#ffffff1a"/><text x="${p-6}" y="${y+4}" text-anchor="end" fill="#94a3b8" font-size="11">${k*25}%</text>`}).join('');
const leg=s=>`<div class="lg">${s.map(x=>`<span><i style="background:${x.c}"></i>${x.n}</span>`).join('')}</div>`;
const wrap=(svg,s)=>`<div class="ch">${svg}${leg(s)}<button class="btn s" onclick="png(this)">⬇ Descargar PNG</button></div>`;
function linea(lb,se,w=640,h=260){const p=42,X=i=>p+i*(w-p-12)/(lb.length-1||1),Y=v=>h-30-Math.min(1,v)*(h-50);
 let s=`<svg ${XS} viewBox="0 0 ${w} ${h}" width="100%">${grid(w,h,p)}`;
 lb.forEach((l,i)=>{if(lb.length<=13||i%10==0)s+=`<text x="${X(i)}" y="${h-10}" text-anchor="middle" fill="#94a3b8" font-size="11">${l}</text>`});
 se.forEach(a=>s+=`<polyline pathLength="1" fill="none" stroke="${a.c}" stroke-width="3" stroke-linejoin="round" class="ln" points="${a.d.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`);
 return wrap(s+'</svg>',se)}
function barras(cat,se,w=640,h=260){const p=42,gw=(w-p-12)/cat.length,bw=gw/(se.length+1),Y=v=>h-30-Math.min(1,v)*(h-50);
 let s=`<svg ${XS} viewBox="0 0 ${w} ${h}" width="100%">${grid(w,h,p)}`;
 cat.forEach((c,i)=>{s+=`<text x="${p+i*gw+gw/2}" y="${h-10}" text-anchor="middle" fill="#94a3b8" font-size="12">${c}</text>`;
  se.forEach((a,k)=>{const v=a.d[i],x=p+i*gw+bw*(k+.5);s+=`<rect class="bar" style="animation-delay:${k*.12}s" x="${x}" y="${Y(v)}" width="${bw}" height="${h-30-Y(v)}" rx="5" fill="${a.c}"/><text x="${x+bw/2}" y="${Y(v)-5}" text-anchor="middle" fill="#e8ecff" font-size="10">${(v*100).toFixed(1)}%</text>`})});
 return wrap(s+'</svg>',se)}
function dona(vals){const r=52,C=2*Math.PI*r,t=vals.reduce((a,b)=>a+b,0)||1;let o=0,s=`<svg ${XS} viewBox="0 0 160 160" width="190"><circle cx="80" cy="80" r="${r}" fill="none" stroke="#ffffff10" stroke-width="22"/>`;
 vals.forEach((v,i)=>{const l=v/t*C;s+=`<circle cx="80" cy="80" r="${r}" fill="none" stroke="${COL[E[i]]}" stroke-width="22" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-o}" transform="rotate(-90 80 80)"/>`;o+=l});
 return wrap(s+`<text x="80" y="86" text-anchor="middle" fill="#e8ecff" font-size="20" font-weight="700">${vals.reduce((a,b)=>a+b,0)}</text></svg>`,E.map(e=>({n:e,c:COL[e]})))}
function png(b){const s=b.parentElement.querySelector('svg'),vb=s.viewBox.baseVal,c=document.createElement('canvas'),im=new Image();c.width=vb.width*2;c.height=vb.height*2;
 im.onload=()=>{const g=c.getContext('2d');g.fillStyle='#0b1020';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);const a=document.createElement('a');a.href=c.toDataURL();a.download='grafico.png';a.click()};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(s))}
const descargar=(n,t)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=n;a.click()};
const col=(M,j)=>M.map(v=>v[j]),rg=n=>[...Array(n).keys()];
const rowsT=r=>r.map(o=>[o.id,o.mes,o.dias,o.causal||'—',`<b style="color:${COL[o.estado]}">${o.estado}</b>`]);
const V={
cartera(){const ms=[...new Set(obs.map(o=>o.mes))].sort();if(S.mes===undefined)S.mes=ms[ms.length-1]||'';
 const rows=obs.filter(o=>(!S.mes||o.mes===S.mes)&&(!S.est||o.estado===S.est)&&(!S.q||o.id.toLowerCase().includes(S.q.toLowerCase())));
 const c=E.map(e=>rows.filter(o=>o.estado===e).length),t=rows.length;
 return head('Cartera de créditos','Consulta por mes, estado o identificador. La suma de los estados siempre coincide con el total seleccionado.')+
 `<div class="ctl">${lab('Mes de corte',`<select onchange="S.mes=this.value;ir('cartera')"><option value="">Todos</option>${ms.map(m=>`<option ${S.mes==m?'selected':''}>${m}</option>`).join('')}</select>`)}${lab('Estado',`<select onchange="S.est=this.value;ir('cartera')"><option value="">Todos</option>${E.map(e=>`<option ${S.est==e?'selected':''}>${e}</option>`).join('')}</select>`)}${lab('Crédito',`<input value="${S.q}" placeholder="CR001" onchange="S.q=this.value;ir('cartera')">`)}</div>
 <div class="kpis"><div class="kpi" style="--k:#7c5cff"><b>${t}</b><span>Total</span></div>${E.map((e,i)=>`<div class="kpi" style="--k:${COL[e]}"><b>${c[i]}</b><span>${e} · ${t?pc(c[i]/t):'0%'}</span></div>`).join('')}</div>
 <div class="g2">${card('Composición',dona(c))}${card('Observaciones ('+t+', se muestran 40)',tabla(['Crédito','Mes','Días','Causal','Estado'],rowsT(rows.slice(0,40))))}</div>`},
registro(){return head('Registro de observaciones','Cada observación se valida (formato, duplicados y estados absorbentes) y se guarda en el navegador. Exporta o importa CSV con el formato del documento.')+
 card('Nueva observación',`<div class="ctl">${lab('Crédito','<input id="fi" placeholder="CR001">')}${lab('Mes de corte','<input id="fm" type="month">')}${lab('Días de atraso','<input id="fd" type="number" min="0" value="0">')}${lab('Causal de cierre','<select id="fc"><option value="">Sin cierre</option><option>C</option><option>P</option></select>')}<button class="btn" onclick="agregar()">Guardar observación</button></div>
 <div class="ctl"><button class="btn s" onclick="descargar('observaciones.csv',toCSV())">⬇ Exportar CSV</button><label>Importar CSV<input type="file" accept=".csv" onchange="importar(this)"></label><button class="btn s" onclick="localStorage.clear();location.reload()">Restablecer datos de demostración</button></div><p class="sub">${obs.length} observaciones guardadas. La causal de cierre tiene prioridad sobre los días de atraso.</p>`)+
 card('Últimas observaciones',tabla(['Crédito','Mes','Días','Causal','Estado'],rowsT(obs.slice(-12).reverse())))},
matriz(){const es=estimar(obs),P=Pact(),err=validarMatriz(P);
 return head('Matriz de transición','Filas = estado actual, columnas = estado del mes siguiente. Orden fijo: G, A, C, P.')+
 `<div class="ctl">${lab('Origen de la matriz',`<select onchange="S.modo=this.value;ir('matriz')"><option value="base" ${S.modo=='base'?'selected':''}>Matriz base (docente)</option><option value="hist" ${S.modo=='hist'?'selected':''}>Estimada con historial</option></select>`)}</div>
 ${err.length?`<div class="msg er">${err.join('<br>')}</div>`:'<div class="msg ok">Matriz válida: filas suman 1 (tolerancia '+TOL+').</div>'}
 <div class="g2">${card('Probabilidades p_ij',matT(P))}${card('Conteos n_ij del historial',matT(es.n,x=>x,Math.max(1,...es.n.flat())))}</div>
 ${card('Origen de cada fila (historial)',tabla(['Estado','Transiciones de salida','Origen'],E.map((e,i)=>[e,es.tot[i],es.orig[i]])))}
 ${card('Probabilidades estimadas por fila',barras(['G','A'],E.map((e,j)=>({n:'→ '+e,c:COL[e],d:[es.P[0][j],es.P[1][j]]}))))}`},
proyeccion(){const P=Pact(),h=S.h;if(!(Number.isInteger(h)&&h>=0&&S.n0>0))return head('Proyección','')+'<div class="msg er">El horizonte debe ser un entero ≥ 0 y N₀ mayor que 0.</div>'+V._pc();
 const p=proy(E.map(e=>+(e===S.e0)),P,h),st=Math.ceil(p.length/8),pick=a=>a.filter((_,t)=>t%st==0);
 return head('Proyección','v_h = v₀·Pʰ (probabilidades) y E_h = N₀·v_h (cantidades esperadas, no observadas). Matriz usada: '+(S.modo=='base'?'base':'estimada')+'.')+V._pc()+
 `<div class="g2">${card('Evolución de v_h',tabla(['Mes',...E],p.map((v,t)=>[t,...v.map(f4)])))}${card('Cantidades esperadas E_h (N₀='+S.n0+')',tabla(['Mes',...E],p.map((v,t)=>[t,...v.map(x=>(x*S.n0).toFixed(1))])))}</div>
 ${card('Probabilidades mes a mes',linea(rg(p.length),E.map((e,j)=>({n:e,c:COL[e],d:col(p,j)}))))}${card('Castigados y pagados (probabilidad)',barras(pick(rg(p.length)).map(t=>'mes '+t),[{n:'Castigado',c:COL.C,d:pick(col(p,2))},{n:'Pagado',c:COL.P,d:pick(col(p,3))}]))}`},
_pc(){return`<div class="ctl">${lab('Estado inicial',sel('e0',E,'proyeccion'))}${lab('Créditos iniciales N₀',num('n0','proyeccion','min="1"'))}${lab('Horizonte h (meses)',num('h','proyeccion','min="0" step="1"'))}</div>`},
largo(){const P=Pact(),a=absorb(P),al=S.al,pi=[0,0,al,1-al],d=Math.max(...vmul(pi,P).map((x,i)=>Math.abs(x-pi[i]))),G=proy([1,0,0,0],P,60),A=proy([0,1,0,0],P,60),sr=g=>[{n:'Castigado',c:COL.C,d:col(g,2)},{n:'Pagado',c:COL.P,d:col(g,3)},{n:'Al día',c:COL.G,d:col(g,0)},{n:'Atrasado',c:COL.A,d:col(g,1)}];
 return head('Análisis de largo plazo','Con dos estados absorbentes NO existe una distribución estacionaria única: hay infinitas y dependen del estado inicial.')+
 `<div class="msg nt">Forma general: <b>π = (0, 0, α, 1−α)</b> con 0 ≤ α ≤ 1. Cada π cumple πP = π. La distribución final a la que converge un crédito depende de dónde empieza.</div>
 ${card('Comprobación de πP = π',`<div class="ctl">${lab('α = '+al.toFixed(2),`<input type="range" min="0" max="1" step=".01" value="${al}" oninput="S.al=+this.value;ir('largo')">`)}</div><p class="sub">π = (${pi.map(x=>x.toFixed(2)).join(', ')}) · suma = ${pi.reduce((a,b)=>a+b,0).toFixed(2)} · todas ≥ 0 · máx|πP−π| = ${d.toExponential(2)} → <b class="${d<TOL?'up':'bad'}">${d<TOL?'cumple':'no cumple'}</b> (tol. ${TOL})</p>`)}
 <div class="g2">${card('Convergencia desde G',linea(rg(61),sr(G)))}${card('Convergencia desde A',linea(rg(61),sr(A)))}</div>
 ${card('Límite a 60 meses vs. absorción exacta',tabla(['Inicio','C (60 m)','C (B)','P (60 m)','P (B)'],[['G',f4(G[60][2]),f4(a.B[0][0]),f4(G[60][3]),f4(a.B[0][1])],['A',f4(A[60][2]),f4(a.B[1][0]),f4(A[60][3]),f4(a.B[1][1])]]))}`},
absorbentes(){const a=absorb(Pact()),m=(M,r,c)=>tabla(['',...c],M.map((f,i)=>[`<b>${r[i]}</b>`,...f.map(f4)]));
 return head('Estados absorbentes','Transitorios: G, A. Absorbentes: C, P. P = [Q R; 0 I], N = (I−Q)⁻¹, B = N·R, t = N·1.')+
 `<div class="g2">${card('Q (transitorios → transitorios)',m(a.Q,['G','A'],['G','A']))}${card('R (transitorios → absorbentes)',m(a.R,['G','A'],['C','P']))}</div><div class="g2">${card('N = (I−Q)⁻¹ (visitas esperadas)',m(a.N,['G','A'],['G','A']))}${card('B = N·R (probabilidades finales)',m(a.B,['G','A'],['C','P']))}</div>
 ${card('Tiempo esperado hasta el cierre t = N·1',tabla(['Inicio','Meses','Σ fila de B'],[['G',f4(a.t[0]),f4(a.B[0][0]+a.B[0][1])],['A',f4(a.t[1]),f4(a.B[1][0]+a.B[1][1])],['C o P (ya cerrado)','0 meses · prob. 1 de seguir igual','—']]))}
 ${card('Desenlace final',barras(['Desde G','Desde A'],[{n:'Castigo final',c:COL.C,d:[a.B[0][0],a.B[1][0]]},{n:'Pago final',c:COL.P,d:[a.B[0][1],a.B[1][1]]}]))}`},
estrategia(){const x=S.x;if(!(x>=0&&x<=BASE[1][2]*100+1e-9))return head('Estrategia de regularización','')+`<div class="msg er">No se pueden trasladar ${x} pp: A→C solo tiene ${(BASE[1][2]*100).toFixed(0)} pp.</div>`+V._ec();
 const M=modif(BASE,1,2,0,x),a0=absorb(BASE),a1=absorb(M),nm=['Castigo acumulado a 6 meses','Castigo final','Pago final','Meses esperados hasta el cierre'],
 ind=(P,a,i)=>{const v=[0,0,0,0];v[i]=1;return[proy(v,P,6)[6][2],a.B[i][0],a.B[i][1],a.t[i]]},
 tb=i=>{const b=ind(BASE,a0,i),s=ind(M,a1,i);return tabla(['Indicador','Base','Estrategia','Diferencia Δ'],nm.map((n,k)=>k<3?[n,pc(b[k]),pc(s[k]),`<b class="${(s[k]-b[k]<0)==(k!=2)?'up':'dn'}">${((s[k]-b[k])*100).toFixed(2)} pp</b>`]:[n,b[k].toFixed(3),s[k].toFixed(3),`<b class="dn">${(s[k]-b[k]).toFixed(3)} meses</b>`]))},
 c12=(P,i)=>{const v=[0,0,0,0];v[i]=1;return col(proy(v,P,12),2)},two=i=>linea(rg(13),[{n:'Base',c:COL.C,d:c12(BASE,i)},{n:'Estrategia',c:COL.G,d:c12(M,i)}]);
 return head('Estrategia de regularización','Se trasladan '+x+' puntos porcentuales de A→C hacia A→G. La matriz base nunca se modifica.')+V._ec()+
 `<div class="g2">${card('Matriz base',matT(BASE))}${card('Matriz modificada',matT(M))}</div>
 <div class="g2">${card('Créditos que empiezan en G',tb(0))}${card('Créditos que empiezan en A',tb(1))}</div>
 <div class="g2">${card('Castigo acumulado desde G (12 meses)',two(0))}${card('Castigo acumulado desde A (12 meses)',two(1))}</div>
 ${card('Probabilidades finales',barras(['Castigo desde G','Pago desde G','Castigo desde A','Pago desde A'],[{n:'Base',c:'#7c5cff',d:[a0.B[0][0],a0.B[0][1],a0.B[1][0],a0.B[1][1]]},{n:'Estrategia',c:'#22d3ee',d:[a1.B[0][0],a1.B[0][1],a1.B[1][0],a1.B[1][1]]}]))}
 <div class="msg nt">Lectura: la estrategia baja el castigo, pero <b>aumenta</b> el tiempo hasta el cierre, porque los créditos regularizados permanecen más meses en el sistema. Es una simulación académica, no una garantía real.</div>`},
_ec(){const esc=JSON.parse(localStorage.getItem(KE)||'[]');return`<div class="ctl">${lab('Puntos porcentuales A→C → A→G',num('x','estrategia','min="0" step="1"'))}<button class="btn" onclick="gEsc()">Guardar escenario</button><button class="btn s" onclick="descargar('escenarios.csv','id_escenario,nombre_escenario,transicion_origen,transicion_destino,puntos_porcentuales,fecha_creacion\\n'+JSON.parse(localStorage.getItem(KE)||'[]').map(e=>[e.id,e.n,'A->C','A->G',e.x,e.f].join(',')).join('\\n'))">⬇ escenarios.csv</button></div>${esc.length?`<p class="sub">Guardados: ${esc.map(e=>e.n+' ('+e.x+' pp)').join(' · ')}</p>`:''}`},
pruebas(){const T=[],t=(n,f)=>{let r;try{r=f()}catch(e){r=false}T.push([n,r])},ab=absorb(BASE);
 t('h=0 devuelve v₀',()=>proy([.3,.7,0,0],BASE,0)[0].join()==='0.3,0.7,0,0');
 t('h=1 desde G = fila G de P',()=>proy([1,0,0,0],BASE,1)[1].every((x,i)=>Math.abs(x-BASE[0][i])<TOL));
 t('v₆ iterado coincide con v₀·P⁶ (potencia de matriz)',()=>{const a=proy([1,0,0,0],BASE,6)[6],b=pot(BASE,6)[0];return a.every((x,i)=>Math.abs(x-b[i])<TOL)});
 t('Castigo final desde G ≈ 0.3932',()=>Math.abs(ab.B[0][0]-.3932)<5e-5);
 t('Castigo final desde A ≈ 0.5097',()=>Math.abs(ab.B[1][0]-.5097)<5e-5);
 t('Meses hasta cierre: G ≈ 8.2524, A ≈ 6.0680',()=>Math.abs(ab.t[0]-8.2524)<5e-4&&Math.abs(ab.t[1]-6.068)<5e-4);
 t('Filas de B suman 1',()=>ab.B.every(r=>Math.abs(r[0]+r[1]-1)<TOL));
 t('Estrategia: fila A = (0.40, 0.40, 0.10, 0.10) y base intacta',()=>{const M=modif(BASE,1,2,0,8);return M[1].every((x,i)=>Math.abs(x-[.4,.4,.1,.1][i])<TOL)&&BASE[1][2]===.18});
 t('Estimación manual: 8 G→G y 2 G→A ⇒ 0.80 / 0.20',()=>{const o=[];for(let i=0;i<10;i++)o.push({id:'X'+i,mes:'2026-01',estado:'G'},{id:'X'+i,mes:'2026-02',estado:i<8?'G':'A'});const e=estimar(o);return Math.abs(e.P[0][0]-.8)<TOL&&Math.abs(e.P[0][1]-.2)<TOL});
 t('Salto enero→marzo no cuenta como transición',()=>estimar([{id:'Z',mes:'2026-01',estado:'G'},{id:'Z',mes:'2026-03',estado:'G'}]).tot[0]===0);
 t('Entrada inválida produce mensajes',()=>validar({id:'',mes:'2026-13',dias:-1,causal:'X'},[]).length>=4);
 t('Duplicado crédito+mes se rechaza',()=>validar({id:'A',mes:'2026-01',dias:0,causal:''},[{id:'A',mes:'2026-01',estado:'G'}]).length===1);
 t('Crédito en C no vuelve a G',()=>validar({id:'A',mes:'2026-02',dias:0,causal:''},[{id:'A',mes:'2026-01',estado:'C'}]).length===1);
 t('Matriz base válida (filas suman 1)',()=>validarMatriz(BASE).length===0);
 t('Persistencia: guardar y recuperar',()=>{localStorage.setItem('__t','1');const r=localStorage.getItem('__t')==='1';localStorage.removeItem('__t');return r});
 return head('Pruebas del capítulo 15','Se ejecutan en tu navegador con el núcleo real. Tolerancia numérica: '+TOL+'.')+card('Resultados',tabla(['Prueba','Resultado'],T.map(([n,r])=>[n,r?'<b class="up">✔ Pasa</b>':'<b class="bad">✘ Falla</b>'])))}
};
const NAV=[['cartera','Cartera'],['registro','Registro'],['matriz','Matriz de transición'],['proyeccion','Proyecciones'],['largo','Largo plazo'],['absorbentes','Estados absorbentes'],['estrategia','Estrategia'],['pruebas','Pruebas']];
function ir(n){$('#vista').innerHTML=V[n]();$('#nav').innerHTML=NAV.map(([k,l])=>`<button class="${k==n?'on':''}" onclick="ir('${k}')">${l}</button>`).join('')}
function agregar(){const o={id:$('#fi').value.trim(),mes:$('#fm').value,dias:parseInt($('#fd').value),causal:$('#fc').value},e=validar(o,obs);
 if(e.length){S.msg='!'+e.join('<br>');return ir('registro')}o.estado=clasif(o.dias,o.causal);obs.push(o);guardar();S.msg='✔ Guardada: '+o.id+' en '+o.mes+' → '+o.estado;ir('registro')}
function importar(i){const f=i.files[0];if(!f)return;f.text().then(t=>{let a=0,r=0;fromCSV(t).forEach(o=>{if(validar(o,obs).length)r++;else{obs.push(o);a++}});guardar();S.msg=(r?'!':'✔ ')+a+' importadas, '+r+' rechazadas (duplicadas o inválidas).';ir('registro')})}
function gEsc(){const e=JSON.parse(localStorage.getItem(KE)||'[]');e.push({id:'ESC'+(e.length+1),n:'Regularización '+(e.length+1),x:S.x,f:new Date().toISOString().slice(0,10)});localStorage.setItem(KE,JSON.stringify(e));S.msg='✔ Escenario guardado.';ir('estrategia')}
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.card');document.querySelectorAll('.card').forEach(k=>{if(k!==c)k.style.transform=''});if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateX(${-y*4}deg) rotateY(${x*5}deg) translateZ(6px)`});
(async()=>{const g=localStorage.getItem(KEY);if(g)obs=JSON.parse(g);else{try{obs=fromCSV(await(await fetch('data/observaciones.csv')).text());guardar()}catch(e){obs=[];S.msg='!No se pudieron cargar los datos de demostración. Abre el proyecto con Live Server o importa data/observaciones.csv.'}}ir('cartera')})();
