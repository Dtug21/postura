'use strict';
var $=function(s){return document.querySelector(s)};
var KEY='pyr1';
var db=load();
function load(){try{var d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1)return d}catch(e){}return {v:1,lvl:0,lvlStart:null,evals:[],ses:[]}}
function save(){localStorage.setItem(KEY,JSON.stringify(db))}
function hoy(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function dias(a,b){return Math.round((new Date(b||hoy())-new Date(a))/864e5)}
function fdate(s){var d=new Date(s+'T12:00');return d.toLocaleDateString('es-CL',{day:'numeric',month:'short'})}
function fnum(x){return (Math.round(x*10)/10).toString().replace('.',',')}
function ic(id,c){return '<svg class="i'+(c?' '+c:'')+'"><use href="#i-'+id+'"/></svg>'}
function haptic(p){try{if(navigator.vibrate)navigator.vibrate(p||10)}catch(e){}}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1800)}
var AC;function beep(f,d){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f||880;g.gain.setValueAtTime(.18,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(d||.25));o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+(d||.25))}catch(e){}}

/* ---------- Figuras ---------- */
function figBody(P,col){
  var L=function(a,b,w){return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke-width="'+w+'"/>'};
  var far=function(k,d){return P[k]||[P[d][0]+4,P[d][1]-2]};
  var face=P.h[0]>=P.p[0]-2?1:-1;
  var foot=function(k,f){var dx=f[0]-k[0],dy=f[1]-k[1];if(Math.abs(dx)>Math.abs(dy)*.8||f[1]<124)return '';return L(f,[f[0]+9*face,f[1]+1],8)};
  var mid=[P.n[0]+(P.p[0]-P.n[0])*.45,P.n[1]+(P.p[1]-P.n[1])*.45];
  var s='<g stroke="'+col+'" stroke-linecap="round" stroke-linejoin="round" fill="none">';
  var e2=far('e2','e'),w2=far('w2','w'),k2=far('k2','k'),f2=far('f2','f');
  s+='<g opacity=".3">'+L(P.n,e2,10)+L(e2,w2,8)+L(P.p,k2,14)+L(k2,f2,11)+foot(k2,f2)+'<circle cx="'+w2[0]+'" cy="'+w2[1]+'" r="4.2" fill="'+col+'" stroke="none"/></g>';
  s+=L(P.n,mid,21)+L(mid,P.p,17)+L(P.n,P.h,8)+L(P.p,P.k,14)+L(P.k,P.f,11)+foot(P.k,P.f);
  s+=L(P.n,P.e,10)+L(P.e,P.w,8)+'<circle cx="'+P.w[0]+'" cy="'+P.w[1]+'" r="4.2" fill="'+col+'" stroke="none"/>';
  return s+'</g><circle cx="'+P.h[0]+'" cy="'+P.h[1]+'" r="11.5" fill="'+col+'"/>';
}
function easeIO(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
var JOINTS=['h','n','p','k','f','e','w','k2','f2','e2','w2'];
function lerpP(A,B,t){var r={};JOINTS.forEach(function(j){var a=A[j],b=B[j];if(a&&b)r[j]=[+(a[0]+(b[0]-a[0])*t).toFixed(1),+(a[1]+(b[1]-a[1])*t).toFixed(1)];else if(a||b)r[j]=a||b});return r}
function figLive(o,t){
  var P=o.a===o.b?o.a:lerpP(o.a,o.b,t);
  var s='<rect width="240" height="160" fill="var(--surface2)"/><line x1="0" y1="140.5" x2="240" y2="140.5" stroke="var(--sep)" stroke-width="1.5"/>'+(o.pr||'');
  if(o.band)s+='<line x1="'+P.w[0]+'" y1="'+P.w[1]+'" x2="'+o.band[0]+'" y2="'+o.band[1]+'" stroke="var(--warm)" stroke-width="3"/><rect x="'+(o.band[0]-3)+'" y="'+(o.band[1]-8)+'" width="10" height="16" rx="3" fill="var(--faint)"/>';
  s+=figBody(P,'var(--fig)');
  if(o.br){var mx=(P.n[0]+P.p[0])/2,my=(P.n[1]+P.p[1])/2,lift=10+16*t;s+='<path d="M'+(mx-18)+' '+(my-12)+' Q'+mx+' '+(my-lift-6)+' '+(mx+18)+' '+(my-12)+'" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round" opacity="'+(.25+.75*t).toFixed(2)+'"/>'}
  if(o.g){var g=typeof o.g==='string'?P[o.g]:o.g,c=o.gc==='t'?'var(--warm)':'var(--accent)',k=o.a===o.b?.6+.4*t:Math.max(.25,t);
    s+='<circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+(10+8*k).toFixed(1)+'" fill="'+c+'" opacity="'+(.3*k).toFixed(2)+'"/><circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+(4.5+2*k).toFixed(1)+'" fill="'+c+'" stroke="var(--surface2)" stroke-width="2" opacity="'+(.4+.6*k).toFixed(2)+'"/>'}
  return s;
}
function gcol(id){var o=FIGS[id];return o&&o.gc==='t'?'255,159,69':'47,211,193'}
/* Las figuras vienen en una grilla de cuadros (c columnas); gsz/gpos ubican el cuadro q. */
function gsz(m){var c=m.c||m.n,r=Math.ceil(m.n/c);return (c*100)+'% '+(r*100)+'%'}
function gpos(m,q){var c=m.c||m.n,r=Math.ceil(m.n/c),cl=q%c,rw=Math.floor(q/c);return (c>1?cl*100/(c-1):0)+'% '+(r>1?rw*100/(r-1):0)+'%'}
function f3dHTML(id,cls,tag){var m=F3D[id].h,url='figs/'+id+'_h.webp',bs=gsz(m),gl=FIGS[id]&&FIGS[id].g;
  return '<div class="photo f3d '+(cls||'')+'" data-id="'+id+'"><div class="fr a" style="background-image:url('+url+');background-size:'+bs+'"></div>'+(m.n>1?'<div class="fr b" style="background-image:url('+url+');background-size:'+bs+';opacity:0"></div>':'')+
   (gl?'<div class="glow" style="--gc:'+gcol(id)+'"></div>':'')+(m.n>1&&typeof FASES!=='undefined'&&FASES[id]?'<div class="cap"><b>1</b><span>'+FASES[id][0]+'</span></div>':'')+(tag?'<span class="tag">'+tag+'</span>':'')+'</div>'}
function set3d(el,t){var id=el.getAttribute('data-id'),m=F3D[id].h,n=m.n,x=Math.max(0,Math.min(1,t))*(n-1),i=Math.min(n-1,Math.floor(x)),f=x-i,j=Math.min(n-1,i+1);
  var pos=function(q){return gpos(m,q)};el.children[0].style.backgroundPosition=pos(i);
  var b=el.querySelector('.fr.b');if(b){b.style.backgroundPosition=pos(j);b.style.opacity=f.toFixed(3)}
  var g=el.querySelector('.glow');if(g&&m.p){var p=m.p[i]||m.p[0],q=m.p[j]||p,k=n>1?.35+.65*t:.55+.45*t;g.style.left=((p[0]+(q[0]-p[0])*f)*100)+'%';g.style.top=((p[1]+(q[1]-p[1])*f)*100)+'%';g.style.opacity=k.toFixed(3);g.style.transform='translate(-50%,-50%) scale('+(.7+.45*k).toFixed(3)+')'}}
function photo(k,tag){if(F3D[k])return f3dHTML(k,'loop3',tag);var o=FIGS[k];if(!o)return '';return '<div class="photo fig figloop" data-k="'+k+'"><svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">'+figLive(o,0)+'</svg>'+(tag?'<span class="tag">'+tag+'</span>':'')+'</div>'}
function thumb(k){if(F3D[k]){var m=F3D[k].h;return '<span class="thumb f3dthumb" style="background-image:url(figs/'+k+'_h.webp);background-size:'+gsz(m)+';background-position:'+gpos(m,m.n-1)+'"></span>'}var o=FIGS[k];return '<span class="thumb fig"><svg viewBox="0 0 240 160">'+figLive(o,1)+'</svg></span>'}
var T0=performance.now(),REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function loopT(){var ph=((performance.now()-T0)/1000)%6.4;return ph<1?0:ph<3?easeIO((ph-1)/2):ph<4.4?1:1-easeIO((ph-4.4)/2)}
function loopF(){var ph=((performance.now()-T0)/1000)%6.4;return ph<1?0:ph<3?1:ph<4.4?2:3}   /* fase del ciclo: inicio, ida, final, vuelta */
function setCap(e,f){var c=e.querySelector('.cap'),id=e.getAttribute('data-id');if(!c||c._f===f||!FASES[id])return;c._f=f;c.children[0].textContent=f+1;c.children[1].textContent=FASES[id][f]}
(function tick(){var t=REDUCE?1:loopT(),key=Math.round(t*120);
  var a=document.getElementsByClassName('figloop');for(var i=0;i<a.length;i++){var el=a[i];if(!el.offsetParent||el._k===key)continue;var o=FIGS[el.getAttribute('data-k')],svg=el.querySelector('svg');if(o&&svg){svg.innerHTML=figLive(o,t);el._k=key}}
  var c=document.getElementsByClassName('loop3'),lf=REDUCE?2:loopF();for(var q=0;q<c.length;q++){var e=c[q];if(!e.offsetParent)continue;setCap(e,lf);if(e._k===key)continue;set3d(e,t);e._k=key}
  requestAnimationFrame(tick)})();

/* ---------- Puntaje ---------- */
function val(r,k){if(k==='bridge'){var a=r.bridgeL,b=r.bridgeR;if(a==null&&b==null)return null;if(a==null)return b;if(b==null)return a;return Math.min(a,b)}return r[k]}
function score(k,v){if(v==null)return null;var T=TESTS[k];if(T.tipo==='sel')return T.sc[v];
  if(T.dir>0)return v>=T.v?2:v>=T.a?1:0;return v<=T.v?2:v<=T.a?1:0}
function zonas(r){var z={},n={};TORDER.forEach(function(k){var s=score(k,val(r,k));if(s==null)return;var zz=TESTS[k].zona;z[zz]=(z[zz]||0)+s;n[zz]=(n[zz]||0)+2});
  var out={};for(var k in z)out[k]=Math.round(z[k]/n[k]*100);return out}
function total(r){var z=zonas(r),s=0,n=0;for(var k in z){s+=z[k];n++}return n?Math.round(s/n):0}
function grado(p){return p>=75?['Leve','a']:p>=45?['Moderado','b']:['Marcado','c']}
function lastEval(){return db.evals[db.evals.length-1]}
function sesLvl(){return db.ses.filter(function(s){return s.lvl===db.lvl&&s.d>=db.lvlStart}).length}

/* Criterios de avance del nivel actual */
function criterios(){
  var L=db.lvl,C=CRIT[L];if(!C)return null;
  var ev=db.evals.length>(db.lvlEv||0)?db.evals[db.evals.length-1]:null;
  var r=ev?ev.r:{},out=[];
  var add=function(t,ok,det){out.push({t:t,ok:!!ok,det:det})};
  var n=sesLvl();add('Sesiones en este nivel',n>=C.ses,n+' de '+C.ses);
  var d=dias(db.lvlStart);add('Tiempo en el nivel',d>=C.dias,d+' de '+C.dias+' días');
  var dur=db.ses.filter(function(s){return s.lvl===L}).slice(-3);add('Últimas 3 sesiones sin "difícil"',dur.length===3&&dur.every(function(s){return s.rate!==3}),dur.length<3?'faltan sesiones':dur.every(function(s){return s.rate!==3})?'bien':'aún difíciles');
  var chk=function(k,lbl,min,less){var v=val(r,k);add(lbl+(less?' ≤ ':' ≥ ')+fnum(min)+' '+(TESTS[k].u||''),v!=null&&(less?v<=min:v>=min),v==null?'falta reevaluar':fnum(v)+' '+TESTS[k].u)};
  chk('neck','Cuello',C.neck);chk('bridge','Puente a una pierna',C.bridge);chk('plank','Plancha',C.plank);chk('bolt','Pausa de control',C.bolt);
  if(C.wall!=null)chk('wall','Nuca–pared',C.wall,1);
  if(C.pec!=null)chk('pec','Pectoral menor',C.pec,1);
  if(C.thomas!=null){var tv=r.thomas;add('Thomas: ambos muslos bajan',tv===0,tv==null?'falta reevaluar':TESTS.thomas.opts[tv])}
  if(ev&&ev.pain){var p=Math.max(ev.pain.neck||0,ev.pain.low||0);add('Dolor ≤ 3 de 10',p<=3,'máx. '+p)}
  return {list:out,ok:out.every(function(c){return c.ok}),pct:Math.round(out.filter(function(c){return c.ok}).length/out.length*100),ev:ev};
}

/* ---------- Pantallas ---------- */
var TAB='hoy';
document.querySelectorAll('.tabbar button').forEach(function(b){b.onclick=function(){go(b.getAttribute('data-tab'))}});
function go(t){TAB=t;document.querySelectorAll('.tabbar button').forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-tab')===t)});
  document.querySelectorAll('.screen').forEach(function(s){s.hidden=s.id!=='s-'+t});$('#topTitle').textContent={hoy:'Hoy',plan:'Plan',prog:'Progreso',aj:'Ajustes'}[t];window.scrollTo(0,0);render()}
window.addEventListener('scroll',function(){$('#topbar').classList.toggle('on',window.scrollY>24)},{passive:true});
function keep(box,fn){var y=window.scrollY,top=box?box.scrollTop:0,h={};
  (box||document).querySelectorAll('.levels,.seg').forEach(function(e,i){h[i]=e.scrollLeft});
  fn();
  (box||document).querySelectorAll('.levels,.seg').forEach(function(e,i){if(h[i]!=null)e.scrollLeft=h[i]});
  if(box)box.scrollTop=top;window.scrollTo(0,y)}
function render(){({hoy:rHoy,plan:rPlan,prog:rProg,aj:rAj})[TAB]()}
function nBr(it){var b=EX[it.id].br;return it.n||Math.round(it.t/(b.i+b.o+b.p))}
function dose(it){var B=EX[it.id].br;if(B){var nb=nBr(it);return nb+' respiraciones · ~'+Math.max(1,Math.round(nb*(B.i+B.o+B.p)/60))+' min'}var s=it.s>1?it.s+' × ':'';if(it.n)return s+it.n+(it.t?' × '+it.t+' s':'')+(it.l?' por lado':'');if(it.t>=120)return Math.round(it.t/60)+' min';return s+it.t+' s'+(it.l?' por lado':'')}
function minutos(L){var s=0;LV[L].r.forEach(function(it){var sets=it.s*(it.l?2:1);s+=sets*((it.n||1)*((it.t||0)+(it.n?3:0)))+sets*20});return Math.round(s/60)}
function tipoTag(t){return t==='sol'?'<span class="pill" style="color:var(--warm);background:var(--warm-soft)">Soltar</span>':t==='resp'?'<span class="pill" style="color:#3B9EEB;background:rgba(59,158,235,.13)">Respirar</span>':'<span class="pill" style="color:var(--accent);background:var(--accent-soft)">Activar</span>'}

function installCard(){var inst=navigator.standalone||matchMedia('(display-mode: standalone)').matches;if(inst||localStorage.getItem('pyr-noinst'))return '';
  return '<div class="install">'+ic('alert')+'<div><p><b>Instálala en tu iPhone</b></p><ol><li>En Safari toca Compartir.</li><li>"Agregar a inicio".</li><li>Deja activado "Abrir como app web".</li></ol></div><button id="noInst" aria-label="Cerrar">'+ic('x')+'</button></div>'}

function rHoy(){
  $('#today').textContent=new Date().toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'});
  var h=installCard();
  if(!db.lvl){
    h+='<div class="card hero"><div class="big">'+ic('spine')+'</div><h2>Primero, ¿cómo estás?</h2><p>Una evaluación de unos 15 minutos con 9 pruebas simples: cuello, hombros, cadera, glúteo, abdomen y respiración. Con eso veo qué tan marcado está el síndrome cruzado y desde qué nivel partir.</p><button class="btn press" id="startEv">Empezar evaluación</button></div>';
    h+='<div class="hdr">Qué vas a necesitar</div><div class="group plain"><div class="rowi"><div class="t"><b>Una pared y el suelo</b><span>Mejor con una colchoneta</span></div></div><div class="rowi"><div class="t"><b>Una cama firme o mesa</b><span>Para la prueba del psoas</span></div></div><div class="rowi"><div class="t"><b>Una huincha (opcional)</b><span>Si no, se estima con los dedos</span></div></div><div class="rowi"><div class="t"><b>Alguien que te ayude (opcional)</b><span>Para medir el hombro y la nuca</span></div></div></div>';
    $('#hoyBody').innerHTML=h;$('#startEv').onclick=function(){openEval()};bindInst();return}
  var L=db.lvl,C=criterios(),ev=lastEval(),dl=dias(ev.d);
  if(C&&C.ok)h+='<div class="banner" style="background:var(--green-soft)">'+ic('check')+'<div><p><b>Cumpliste todo para subir al nivel '+(L+1)+'.</b> Tu cuerpo ya está listo para más.</p><button class="btn press" id="lvUp" style="background:var(--green)">Subir de nivel</button></div></div>';
  if(dl>=21)h+='<div class="banner">'+ic('redo')+'<div><p>Tu última evaluación fue hace '+dl+' días. Reevalúate para medir tu avance y ver si ya puedes subir.</p><button class="btn warm press" id="reEv">Reevaluar</button></div></div>';
  var pct=C?C.pct:100,R=50,cf=2*Math.PI*R;
  h+='<div class="card" style="margin-top:14px"><div class="summary"><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="var(--accent-soft)" stroke-width="11"/><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="var(--accent)" stroke-width="11" stroke-linecap="round" stroke-dasharray="'+cf+'" stroke-dashoffset="'+(cf*(1-pct/100))+'"/></svg><div class="in"><b>'+pct+'%</b><span>'+(C?'para subir':'mantención')+'</span></div></div>'+
    '<div><div class="lvbadge"><i>'+L+'</i>'+LV[L].n+'</div><div class="kv" style="margin-top:10px"><div><span>Sesiones</span><b>'+sesLvl()+(C?'<small>/'+CRIT[L].ses+'</small>':'')+'</b></div><div><span>Estado</span><b class="num">'+total(ev.r)+'<small>/100</small></b></div></div></div></div>'+
    '<div class="next"><button class="go press" id="play" aria-label="Iniciar rutina">'+ic('play')+'</button><div class="t"><small>Rutina de hoy</small><b>Nivel '+L+' · '+LV[L].n+'</b><span>'+LV[L].r.length+' ejercicios · ~'+minutos(L)+' min</span></div></div></div>';
  /* semana */
  var w='',d0=new Date();for(var i=6;i>=0;i--){var d=new Date(d0);d.setDate(d0.getDate()-i);var k=d.toISOString().slice(0,10),ss=db.ses.filter(function(s){return s.d===k}).length;
    w+='<div class="col"><div class="bar"><i style="height:'+(ss?100:0)+'%"></i></div><div class="d'+(i===0?' now':'')+'">'+'DLMMJVS'[d.getDay()]+'</div></div>'}
  var wk=db.ses.filter(function(s){return dias(s.d)<7}).length;
  h+='<div class="hdr">Esta semana</div><div class="card"><div class="week7">'+w+'</div><p class="foot" style="margin:10px 0 0">'+wk+' de 4 sesiones recomendadas. Mejor día por medio, para que el cuerpo se adapte.</p></div>';
  h+='<div class="hdr">Todos los días</div><div class="group"><div class="rowi press" role="button" id="pausa"><span class="ic" style="background:var(--accent)">'+ic('wind')+'</span><div class="t"><b>Pausa activa de 2 minutos</b><span>Cada 45–60 min sentado o de pie</span></div>'+ic('chev','chev')+'</div></div>';
  h+='<p class="foot">Lo que más pesa no es la rutina, sino lo que haces las otras 23 horas: pantalla a la altura de los ojos, celular arriba, pararte seguido.</p>';
  $('#hoyBody').innerHTML=h;bindInst();
  $('#play').onclick=function(){openPlay(L)};$('#pausa').onclick=openPausa;
  if($('#reEv'))$('#reEv').onclick=function(){openEval(1)};
  if($('#lvUp'))$('#lvUp').onclick=function(){subir()};
}
function bindInst(){var b=$('#noInst');if(b)b.onclick=function(){localStorage.setItem('pyr-noinst',1);render()}}
function subir(){if(db.lvl>=4)return;db.lvl++;db.lvlStart=hoy();db.lvlEv=db.evals.length;save();haptic([20,40,20]);toast('¡Nivel '+db.lvl+': '+LV[db.lvl].n+'!');PLV=db.lvl;render()}

var PLV=0;
function rPlan(){
  if(!PLV)PLV=db.lvl||1;
  var h='<div class="levels">';for(var i=1;i<=4;i++)h+='<button class="lv'+(i===PLV?' cur':'')+' press" data-l="'+i+'" style="text-align:left"><b>'+(db.lvl&&i>db.lvl?ic('lock'):i)+'</b><div>'+LV[i].n+'</div><span>'+LV[i].sem+'</span></button>';h+='</div>';
  h+='<div class="card" style="margin-top:14px"><div class="lvbadge"><i>'+PLV+'</i>'+LV[PLV].n+(PLV===db.lvl?' · tu nivel':'')+'</div><p style="margin:8px 0 0;font-size:15px;color:var(--muted)">'+LV[PLV].meta+'</p></div>';
  if(PLV===db.lvl){var C=criterios();
    if(C){h+='<div class="hdr">Para pasar al nivel '+(PLV+1)+'</div><div class="group">';
      C.list.forEach(function(c){h+='<div class="rowi"><span class="check'+(c.ok?' on':'')+'">'+ic('check')+'</span><div class="t"><b style="font-size:16px">'+c.t+'</b><span>'+c.det+'</span></div></div>'});
      h+='</div><p class="foot">Las pruebas cuentan solo si las haces después de empezar este nivel (Hoy → Reevaluar, o en Ajustes). Si te sientes listo antes, puedes <span class="cite" id="force">subir igual</span>.</p>'}
    else h+='<p class="foot">Nivel final: es tu rutina de mantención. Hazla 3 veces por semana y sigue reevaluándote.</p>'}
  else if(db.lvl&&PLV>db.lvl)h+='<p class="foot">Se desbloquea cuando cumplas los criterios del nivel anterior. Puedes mirar los ejercicios.</p>';
  h+='<div class="hdr">Rutina · ~'+minutos(PLV)+' min</div><div class="group">';
  LV[PLV].r.forEach(function(it,i){var e=EX[it.id];h+='<div class="rowi press" role="button" data-x="'+i+'">'+thumb(e.fig)+'<div class="t"><b style="font-size:16px">'+e.n+'</b><span>'+dose(it)+(it.v?' · '+it.v:'')+'</span></div>'+ic('chev','chev')+'</div>'});
  h+='</div><div class="legend" style="margin:10px 16px"><span><i style="background:var(--accent)"></i>Activar lo inhibido</span><span><i style="background:var(--warm)"></i>Soltar lo tenso</span></div>';
  h+='<div class="hdr">Cómo funciona</div><div class="card" style="font-size:15px"><p style="margin:0 0 8px"><b>Síndrome cruzado superior:</b> pectoral y trapecio superior tensos; flexores profundos del cuello, trapecio medio e inferior, romboides y serrato inhibidos.</p><p style="margin:0 0 8px"><b>Inferior:</b> psoas y lumbar tensos; glúteo mayor y abdomen inhibidos.</p><p style="margin:0;color:var(--muted)">Cada sesión suelta lo tenso y activa lo inhibido. Los niveles suben la dificultad solo cuando las pruebas muestran que estás listo, para no compensar con los mismos músculos de siempre.</p></div>';
  $('#planBody').innerHTML=h;
  document.querySelectorAll('.lv').forEach(function(b){b.onclick=function(){PLV=+b.getAttribute('data-l');keep(null,rPlan)}});
  document.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){ficha(LV[PLV].r[+b.getAttribute('data-x')])}});
  if($('#force'))$('#force').onclick=function(){if(confirm('¿Subir al nivel '+(db.lvl+1)+' sin cumplir todos los criterios? Si algo se siente demasiado difícil, puedes volver al anterior desde Ajustes.'))subir()};
}
function ficha(it){var e=EX[it.id];
  $('#sheetBody').innerHTML='<div class="detail">'+photo(e.fig,e.zona)+'<div style="margin-top:12px">'+tipoTag(e.tipo)+'</div><h2>'+e.n+'</h2><p><b style="color:var(--ink)">'+dose(it)+'</b>'+(it.v?' · '+it.v:'')+'</p><ol>'+e.pasos.map(function(p){return '<li>'+p+'</li>'}).join('')+'</ol>'+
   '<div class="hdr" style="margin-left:0">Deberías sentir</div><p>'+e.siente+'</p><div class="hdr" style="margin-left:0">Error común</div><p>'+e.error+'</p><div class="hdr" style="margin-left:0">Por qué</div><p>'+e.por+'</p></div>';
  $('#dim').classList.add('on');$('#sheet').classList.add('open');$('#sheet .scroll').scrollTop=0}
$('#dim').onclick=function(){$('#dim').classList.remove('on');$('#sheet').classList.remove('open')};

function openPausa(){$('#sheetBody').innerHTML='<div class="detail"><h2>Pausa activa · 2 min</h2><p>De pie o sentado, donde estés.</p>'+PAUSA.map(function(p){return '<div class="rowi" style="padding-left:0">'+thumb(EX[p.id].fig)+'<div class="t"><b style="font-size:16px">'+p.txt+'</b></div></div>'}).join('')+'<button class="btn press" id="pzOk" style="margin-top:14px">Hecha</button></div>';
  $('#dim').classList.add('on');$('#sheet').classList.add('open');$('#pzOk').onclick=function(){$('#dim').onclick();toast('Bien. Repite en una hora.')}}

/* ---------- Progreso ---------- */
var PM='neck';
function rProg(){
  if(!db.evals.length){$('#progBody').innerHTML='<div class="card hero"><h2>Aún sin datos</h2><p>Haz la evaluación inicial para empezar a medir.</p></div>';return}
  var f=db.evals[0],l=lastEval(),zf=zonas(f.r),zl=zonas(l.r),h='';
  h+='<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:17px">Estado general</b><span class="pill '+grado(total(l.r))[1]+'">'+grado(total(l.r))[0]+'</span></div><div class="evo" style="margin-top:12px"><div><span>Inicio</span><b>'+total(f.r)+'</b></div><div><span>Ahora</span><b>'+total(l.r)+'</b></div><div><span>Cambio</span><b>'+delta(total(l.r)-total(f.r))+'</b></div></div>';
  for(var z in ZONAS)if(zl[z]!=null)h+='<div class="meter"><span>'+ZONAS[z]+'</span><div class="m"><i style="width:'+zl[z]+'%;background:'+(zl[z]>=75?'var(--green)':zl[z]>=45?'var(--yellow)':'var(--red)')+'"></i></div><span class="v">'+zl[z]+'</span></div>';
  h+='<p class="foot" style="margin:6px 0 0">100 = sin signos en esa zona. Barra por zona: verde bien, amarillo moderado, rojo marcado.</p></div>';
  h+='<div class="hdr">Cada prueba en el tiempo</div><div class="card"><div class="seg" style="margin-top:0">';
  ['neck','wall','pec','bridge','plank','bolt'].forEach(function(k){h+='<button aria-pressed="'+(PM===k)+'" data-m="'+k+'">'+{neck:'Cuello',wall:'Nuca',pec:'Pectoral',bridge:'Puente',plank:'Plancha',bolt:'Respiración'}[k]+'</button>'});
  h+='</div>'+chart(PM)+'<p class="foot" style="margin:8px 0 0">'+TESTS[PM].ref+'</p></div>';
  h+='<div class="hdr">Evaluaciones</div><div class="group plain">';
  db.evals.slice().reverse().forEach(function(e){var t=total(e.r);h+='<div class="rowi"><div class="t"><b style="font-size:16px">'+fdate(e.d)+' · '+t+'/100</b><span>Cuello '+(val(e.r,'neck')==null?'–':val(e.r,'neck')+' s')+' · Puente '+(val(e.r,'bridge')==null?'–':val(e.r,'bridge')+' s')+' · Plancha '+(e.r.plank==null?'–':e.r.plank+' s')+'</span></div><span class="pill '+grado(t)[1]+'">'+grado(t)[0]+'</span></div>'});
  h+='</div><div class="hdr">Sesiones</div><div class="card"><div class="kv"><div><span>Total</span><b>'+db.ses.length+'</b></div><div><span>Últimos 30 días</span><b>'+db.ses.filter(function(s){return dias(s.d)<30}).length+'</b></div></div></div>';
  $('#progBody').innerHTML=h;
  document.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){PM=b.getAttribute('data-m');keep(null,rProg)}});
}
function delta(d){return '<em class="'+(d>0?'up':d<0?'dn':'eq')+'" style="font-size:20px">'+(d>0?'+':'')+d+'</em>'}
function chart(k){var T=TESTS[k],pts=db.evals.map(function(e){return {d:e.d,v:val(e.r,k)}}).filter(function(p){return p.v!=null});
  if(!pts.length)return '<p class="foot" style="margin:14px 0">Sin mediciones de esta prueba.</p>';
  var W=300,H=150,px=28,py=16,mx=Math.max(T.v*1.2,T.a,Math.max.apply(null,pts.map(function(p){return p.v})))*1.1||1;
  var X=function(i){return pts.length===1?W/2:px+(W-px-10)*i/(pts.length-1)},Y=function(v){return H-py-(H-2*py)*v/mx};
  var s='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;margin-top:12px">';
  s+='<rect x="'+px+'" y="'+(T.dir>0?Y(mx):Y(T.v))+'" width="'+(W-px)+'" height="'+(T.dir>0?Y(T.v)-Y(mx):Y(0)-Y(T.v))+'" fill="var(--green-soft)"/>';
  s+='<line x1="'+px+'" x2="'+W+'" y1="'+Y(T.v)+'" y2="'+Y(T.v)+'" stroke="var(--green)" stroke-dasharray="4 4"/><text x="'+(W-4)+'" y="'+(Y(T.v)-4)+'" font-size="10" text-anchor="end" fill="var(--green)">meta '+fnum(T.v)+' '+T.u+'</text>';
  s+='<polyline fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" points="'+pts.map(function(p,i){return X(i)+','+Y(p.v)}).join(' ')+'"/>';
  pts.forEach(function(p,i){s+='<circle cx="'+X(i)+'" cy="'+Y(p.v)+'" r="4.5" fill="var(--accent)"/><text x="'+X(i)+'" y="'+(Y(p.v)-9)+'" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)">'+fnum(p.v)+'</text><text x="'+X(i)+'" y="'+(H-2)+'" font-size="9.5" text-anchor="middle" fill="var(--muted)">'+fdate(p.d)+'</text>'});
  return s+'<line x1="'+px+'" x2="'+W+'" y1="'+(H-py)+'" y2="'+(H-py)+'" stroke="var(--sep)"/></svg>'}

/* ---------- Ajustes ---------- */
function rAj(){
  var h='<div class="hdr">Evaluación y nivel</div><div class="group">'+
   '<div class="rowi press" role="button" id="ajEv"><span class="ic" style="background:var(--accent)">'+ic('redo')+'</span><div class="t"><b>'+(db.lvl?'Reevaluar ahora':'Hacer evaluación')+'</b><span>Recomendado cada 3–4 semanas</span></div>'+ic('chev','chev')+'</div>'+
   (db.lvl>1?'<div class="rowi press" role="button" id="ajDown"><span class="ic" style="background:var(--warm)">'+ic('minus')+'</span><div class="t"><b>Volver al nivel '+(db.lvl-1)+'</b><span>Si el actual se siente demasiado difícil o con dolor</span></div></div>':'')+'</div>';
  h+='<div class="hdr">Tus datos</div><div class="group">'+
   '<div class="rowi press" role="button" id="ajExp"><span class="ic" style="background:#3B9EEB">'+ic('chev')+'</span><div class="t"><b>Guardar respaldo</b><span>Descarga un archivo con todo</span></div></div>'+
   '<label class="rowi press" role="button"><span class="ic" style="background:#3B9EEB">'+ic('redo')+'</span><div class="t"><b>Recuperar respaldo</b><span>Desde el archivo guardado</span></div><input type="file" id="ajImp" accept=".json,application/json" hidden></label>'+
   '<div class="rowi press" role="button" id="ajDel"><span class="ic" style="background:var(--red)">'+ic('x')+'</span><div class="t"><b style="color:var(--red)">Borrar todo y empezar de cero</b></div></div></div>';
  h+='<div class="hdr">Cuándo consultar</div><div class="card" style="font-size:15px"><p style="margin:0 0 8px">Esta app no reemplaza una evaluación de kinesiología. Detén los ejercicios y consulta si tienes:</p><ul style="margin:0;padding-left:18px;color:var(--muted)"><li>Dolor que baja por el brazo o la pierna, hormigueo o pérdida de fuerza.</li><li>Dolor que empeora con los ejercicios en vez de mejorar.</li><li>Mareo, dolor de cabeza intenso o nuevo, o dolor nocturno que no cede.</li></ul><p style="margin:8px 0 0;color:var(--muted)">Molestia muscular leve el día después es normal. Dolor agudo durante un ejercicio no lo es.</p></div>';
  h+='<p class="foot">Postura y Respiración · v1 · tus datos quedan solo en este teléfono.</p>';
  $('#ajBody').innerHTML=h;
  $('#ajEv').onclick=function(){openEval(db.lvl?1:0)};
  if($('#ajDown'))$('#ajDown').onclick=function(){if(confirm('¿Volver al nivel '+(db.lvl-1)+'?')){db.lvl--;db.lvlStart=hoy();db.lvlEv=db.evals.length;save();PLV=db.lvl;toast('Nivel '+db.lvl);render()}};
  $('#ajExp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='postura-respaldo-'+hoy()+'.json';a.click()};
  $('#ajImp').onchange=function(e){var f=e.target.files[0];if(!f)return;f.text().then(function(t){try{var d=JSON.parse(t);if(d.v!==1||!Array.isArray(d.evals))throw 0;db=d;save();toast('Respaldo recuperado');render()}catch(x){toast('Ese archivo no sirve')}})};
  $('#ajDel').onclick=function(){if(confirm('¿Borrar todas tus evaluaciones y sesiones? No se puede deshacer.')){db={v:1,lvl:0,lvlStart:null,evals:[],ses:[]};save();PLV=0;go('hoy')}};
}

/* ---------- Evaluación ---------- */
var EV,ES,swT=null;
function openEval(re){
  evLast=-1;EV={re:!!re,d:hoy(),r:{},pain:{neck:0,low:0},flags:[],sit:8};
  var steps=['intro','sint'];TORDER.forEach(function(k){steps.push(k)});steps.push('res');
  ES={steps:steps,i:0,side:'L'};
  $('#ovEval').classList.add('open');document.body.classList.add('lock');evDraw();
}
function evClose(){stopSW();$('#ovEval').classList.remove('open');document.body.classList.remove('lock')}
$('#evX').onclick=function(){if(ES.steps[ES.i]==='res'||confirm('¿Salir de la evaluación? No se guardará.'))evClose()};
$('#evBack').onclick=function(){stopSW();if(ES.i>0){ES.i--;evDraw()}};
function stopSW(){if(swT){clearInterval(swT);swT=null}}
var FLAGS=['Dolor que baja por un brazo o una pierna','Hormigueo, adormecimiento o pérdida de fuerza','Golpe o lesión reciente en cuello o espalda','Dolor de noche que no cede con el reposo','Mareos o dolor de cabeza intenso y nuevo'];
var evLast=-1;
function evRe(){keep($('#evBody'),evDraw)}
function evDraw(){
  var k=ES.steps[ES.i],b='',f='',n=ES.steps.length;
  $('#evBar').style.width=(ES.i/(n-1)*100)+'%';$('#evBack').style.visibility=ES.i&&k!=='res'?'visible':'hidden';
  if(k==='intro'){
    b='<div class="step"><div class="k">'+(EV.re?'Reevaluación':'Evaluación inicial')+'</div><h2>Antes de empezar</h2><p class="d">Marca si tienes alguno de estos síntomas:</p><div class="group choice">'+FLAGS.map(function(t,i){return '<div class="rowi press" role="button" data-f="'+i+'"><span class="check'+(EV.flags.indexOf(i)>=0?' on':'')+'">'+ic('check')+'</span><div class="t"><b style="font-size:16px">'+t+'</b></div></div>'}).join('')+'</div>'+
      (EV.flags.length?'<div class="banner">'+ic('alert')+'<p>Con estos síntomas conviene que te evalúe un kinesiólogo o médico antes de entrenar. Puedes seguir con la evaluación, pero no fuerces ninguna prueba que te provoque esos síntomas.</p></div>':'')+
      '<p class="foot" style="margin:14px 0">Haz cada prueba una sola vez, sin calentar y sin forzar. Lo importante es medir siempre igual para poder comparar.</p></div>';
    f='<button class="btn press" id="evNext">Continuar</button>';
  }else if(k==='sint'){
    b='<div class="step"><div class="k">Síntomas</div><h2>¿Cuánto te duele hoy?</h2><p class="d">De 0 (nada) a 10 (el peor dolor), como en una semana normal.</p>'+
      stepper('Cuello, hombros o cabeza','pn',EV.pain.neck)+stepper('Espalda baja','pl',EV.pain.low)+stepper('Horas sentado al día','hs',EV.sit)+'</div>';
    f='<button class="btn press" id="evNext">Continuar</button>';
  }else if(k==='res'){b=resultado();f='<button class="btn press" id="evNext">'+(EV.re?'Guardar reevaluación':'Guardar y empezar')+'</button>'}
  else{var T=TESTS[k],idx=TORDER.indexOf(k)+1;
    b='<div class="step"><div class="k">Prueba '+idx+' de '+TORDER.length+' · '+ZONAS[T.zona]+'</div><h2>'+T.n+'</h2>'+photo(T.fig)+'<ol class="how" style="margin:12px 0 6px;padding-left:20px;font-size:15px;color:var(--muted)">'+T.how.map(function(x){return '<li style="margin-bottom:4px">'+x+'</li>'}).join('')+'</ol>';
    if(T.tipo==='sel')b+='<div class="group choice">'+T.opts.map(function(o,i){return '<div class="rowi press'+(EV.r[k]===i?' sel':'')+'" role="button" data-o="'+i+'"><div class="t"><b style="font-size:16px">'+o+'</b></div><svg class="i ck"><use href="#i-check"/></svg></div>'}).join('')+'</div>';
    else if(T.tipo==='num')b+=stepper('Distancia en '+T.u,'nv',EV.r[k]==null?0:EV.r[k],T.step,T.max);
    else{var key=T.lados?'bridge'+ES.side:k;
      if(T.lados)b+='<div class="seg">'+['L','R'].map(function(s){return '<button aria-pressed="'+(ES.side===s)+'" data-side="'+s+'">'+(s==='L'?'Izquierda':'Derecha')+(EV.r['bridge'+s]!=null?' · '+EV.r['bridge'+s]+' s':'')+'</button>'}).join('')+'</div>';
      b+='<div class="sw"><div class="clock num" id="clk">'+fnum(EV.r[key]||0)+'</div><button class="holdbtn" id="swS" aria-label="Mantén presionado mientras haces la prueba"><span id="hbTxt">Mantén presionado</span><small>y suelta cuando termine la prueba</small></button><button class="back" id="swR">Borrar</button></div>'}
    b+='<p class="foot" style="margin:10px 0 16px">'+T.ref+'</p></div>';
    var has=T.lados?(EV.r.bridgeL!=null&&EV.r.bridgeR!=null):EV.r[k]!=null;
    f='<button class="btn press" id="evNext"'+(has?'':' disabled')+'>Siguiente</button><button class="back" id="evSkip" style="align-self:center">No puedo hacerla ahora</button>';
  }
  $('#evBody').innerHTML=b;$('#evFoot').innerHTML=f;if(evLast!==ES.i){$('#evBody').scrollTop=0;evLast=ES.i}
  $('#evNext').onclick=evNext;if($('#evSkip'))$('#evSkip').onclick=function(){stopSW();delete EV.r[k];if(k==='bridge'){delete EV.r.bridgeL;delete EV.r.bridgeR}ES.i++;evDraw()};
  document.querySelectorAll('[data-f]').forEach(function(r){r.onclick=function(){var i=+r.getAttribute('data-f'),p=EV.flags.indexOf(i);if(p>=0)EV.flags.splice(p,1);else EV.flags.push(i);evRe()}});
  document.querySelectorAll('[data-o]').forEach(function(r){r.onclick=function(){EV.r[k]=+r.getAttribute('data-o');haptic();evRe()}});
  document.querySelectorAll('[data-side]').forEach(function(r){r.onclick=function(){stopSW();ES.side=r.getAttribute('data-side');evRe()}});
  document.querySelectorAll('.stepper').forEach(function(s){var id=s.getAttribute('data-id'),st=+s.getAttribute('data-step'),mx=+s.getAttribute('data-max');
    s.querySelectorAll('button').forEach(function(btn){btn.onclick=function(){var o=s.querySelector('output'),v=Math.max(0,Math.min(mx,+o.getAttribute('data-v')+(btn.getAttribute('data-d')==='+'?st:-st)));v=Math.round(v*10)/10;o.setAttribute('data-v',v);o.textContent=fnum(v);setStep(id,v);haptic(5)}})});
  if($('#swS')){var T2=TESTS[k],kk=T2.lados?'bridge'+ES.side:k;
    var btn=$('#swS'),t0=0,on=false;
    var down=function(e){e.preventDefault();if(on)return;on=true;try{btn.setPointerCapture(e.pointerId)}catch(x){}t0=performance.now();btn.classList.add('on');$('#hbTxt').textContent='Midiendo…';beep(880,.12);haptic(15);
      swT=setInterval(function(){$('#clk').textContent=fnum(Math.floor((performance.now()-t0)/100)/10)},100)};
    var up=function(){if(!on)return;on=false;stopSW();btn.classList.remove('on');var v=Math.round((performance.now()-t0)/1000);
      if(v<1){$('#hbTxt').textContent='Mantén presionado';$('#clk').textContent=fnum(EV.r[kk]||0);return}
      EV.r[kk]=v;beep(660);haptic(20);if(T2.lados&&EV.r[ES.side==='L'?'bridgeR':'bridgeL']==null)ES.side=ES.side==='L'?'R':'L';evRe()};
    btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
    $('#swR').onclick=function(){stopSW();delete EV.r[kk];evRe()}}
}
function stepper(lbl,id,v,st,mx){return '<div style="text-align:center;margin-top:12px"><div style="font-weight:600;font-size:15px">'+lbl+'</div><div class="stepper" data-id="'+id+'" data-step="'+(st||1)+'" data-max="'+(mx||(id==='hs'?16:10))+'"><button data-d="-" aria-label="Menos">'+ic('minus')+'</button><output data-v="'+v+'">'+fnum(v)+'</output><button data-d="+" aria-label="Más">'+ic('plus')+'</button></div></div>'}
function setStep(id,v){if(id==='pn')EV.pain.neck=v;else if(id==='pl')EV.pain.low=v;else if(id==='hs')EV.sit=v;else if(id==='nv'){EV.r[ES.steps[ES.i]]=v;$('#evNext').disabled=false}}
function evNext(){stopSW();var k=ES.steps[ES.i];
  if(TESTS[k]&&TESTS[k].tipo==='num'&&EV.r[k]==null)EV.r[k]=0;
  if(k==='res'){
    var e={d:EV.d,r:EV.r,pain:EV.pain,sit:EV.sit,flags:EV.flags};
    db.evals.push(e);
    if(!db.lvl){db.lvl=total(EV.r)>=75?2:1;db.lvlStart=hoy();db.lvlEv=db.evals.length}
    save();evClose();PLV=db.lvl;go('hoy');toast(EV.re?'Reevaluación guardada':'¡Listo! Parte en el nivel '+db.lvl);return}
  ES.i++;evDraw()}
function resultado(){var r=EV.r,z=zonas(r),t=total(r),g=grado(t),prev=EV.re&&db.evals.length?db.evals[db.evals.length-1]:null;
  var h='<div class="step res"><div class="k">Resultado</div><h2>'+(EV.re?'Tu reevaluación':'Así estás hoy')+'</h2><div class="card"><div class="lvl"><div class="n" style="background:'+(g[1]==='a'?'var(--green)':g[1]==='b'?'var(--yellow)':'var(--red)')+'">'+t+'</div><div><b style="font-size:19px">Compromiso '+g[0].toLowerCase()+'</b><div style="font-size:14px;color:var(--muted)">'+(prev?'Antes: '+total(prev.r)+' · cambio '+(t-total(prev.r)>=0?'+':'')+(t-total(prev.r)):'Puntaje de 0 a 100 (100 = sin signos)')+'</div></div></div>';
  for(var k in ZONAS)if(z[k]!=null)h+='<div class="meter"><span>'+ZONAS[k]+'</span><div class="m"><i style="width:'+z[k]+'%;background:'+(z[k]>=75?'var(--green)':z[k]>=45?'var(--yellow)':'var(--red)')+'"></i></div><span class="v">'+z[k]+'</span></div>';
  h+='</div>';
  var peor=Object.keys(z).sort(function(a,b){return z[a]-z[b]}).slice(0,2).filter(function(k){return z[k]<75});
  if(peor.length)h+='<div class="hdr" style="margin-left:0">Lo más comprometido</div><div class="card" style="font-size:15px">'+peor.map(function(k){return '<p style="margin:0 0 6px"><b>'+ZONAS[k]+'</b> · '+consejo(k)+'</p>'}).join('')+'</div>';
  if(!db.lvl)h+='<div class="hdr" style="margin-left:0">Dónde partes</div><div class="card" style="font-size:15px"><div class="lvbadge"><i>'+(t>=75?2:1)+'</i>'+LV[t>=75?2:1].n+'</div><p style="margin:8px 0 0;color:var(--muted)">'+(t>=75?'Tu base es buena: partes en el nivel 2.':'Con años de compensación conviene partir por despertar los músculos inhibidos, aunque los ejercicios parezcan fáciles. La calidad importa más que la cantidad.')+' Repetirás estas pruebas cada 3–4 semanas para saber cuándo subir.</p></div>';
  if(EV.pain.neck>=6||EV.pain.low>=6||EV.flags.length)h+='<div class="banner">'+ic('alert')+'<p>Tienes '+(EV.flags.length?'síntomas de alerta':'dolor alto')+'. Te recomiendo una evaluación de kinesiología en paralelo y avanzar sin dolor.</p></div>';
  return h+'<p class="foot" style="margin:12px 0 16px">Puntaje orientativo basado en pruebas clínicas simples (resistencia de flexores cervicales, pectoral menor, Thomas, puente y plancha). No es un diagnóstico.</p></div>'}
function consejo(k){return {cuello:'cabeza adelantada y flexores profundos débiles. Prioridad: retracción de mentón todos los días.',hombros:'pectoral corto y espalda alta rígida. Prioridad: puerta, rodillo y W→Y en la pared.',cadera:'psoas acortado. Prioridad: estocada con glúteo apretado y respiración 90/90.',gluteo:'glúteo inhibido. Prioridad: puente apretando glúteo antes de subir.',core:'abdomen débil. Prioridad: dead bug y plancha con pelvis neutra.',resp:'respiración alta, de pecho. Prioridad: respiración diafragmática a diario; es la que más alivia el cuello.'}[k]}

/* ---------- Reproductor ---------- */
var PL=null,plT=null;
function openPlay(L){PL={L:L,list:LV[L].r,i:-1,t0:Date.now()};$('#ovPlay').classList.add('open');document.body.classList.add('lock');plPre()}
function plClose(){clearInterval(plT);plT=null;$('#ovPlay').classList.remove('open');document.body.classList.remove('lock');render()}
$('#plX').onclick=function(){if(PL.i<0||PL.done||confirm('¿Terminar la rutina? No se guardará.'))plClose()};
function plPre(){$('#plTtl').textContent='Nivel '+PL.L+' · '+LV[PL.L].n;
  $('#plBody').innerHTML='<div class="pre-scroll"><div class="pre-head"><div class="pre-k">Rutina de hoy</div><h2>'+LV[PL.L].n+'</h2><p>'+PL.list.length+' ejercicios · ~'+minutos(PL.L)+' min. Muévete lento; la calidad es el ejercicio.</p></div><div class="pre-list">'+
   PL.list.map(function(it,i){var e=EX[it.id];return '<div class="pre-row"><div class="pre-n">'+(i+1)+'</div>'+thumb(e.fig)+'<div class="t"><b>'+e.n+'</b><span>'+dose(it)+'</span>'+(it.v?'<em>'+it.v+'</em>':'')+'</div></div>'}).join('')+'</div></div><div class="pre-foot"><button class="pbtn press" id="plGo">'+ic('play')+'Comenzar</button></div>';
  $('#plGo').onclick=function(){plGoto(0)}}
function plGoto(i){clearInterval(plT);plT=null;if(i>=PL.list.length)return plDone();PL.i=i;var it=PL.list[i];PL.it=it;PL.set=0;PL.sets=it.s*(it.l?2:1);PL.rep=0;PL.ph='ready';plDraw()}
function plDraw(){var it=PL.it,e=EX[it.id],R=46,cf=2*Math.PI*R;
  $('#plTtl').textContent=(PL.i+1)+' de '+PL.list.length;
  $('#plBody').innerHTML='<div class="ptrack"><i style="width:'+(PL.i/PL.list.length*100)+'%"></i></div><div class="stage img"><div class="pphoto">'+photo(e.fig)+'</div>'+
   '<div style="text-align:center"><div class="pre-k">'+(e.tipo==='sol'?'Soltar':e.tipo==='resp'?'Respirar':'Activar')+' · '+e.zona+'</div><div style="font:700 21px/1.2 var(--round);margin-top:4px">'+e.n+'</div><div class="nextup">'+dose(it)+(it.v?' · '+it.v:'')+'</div></div>'+
   '<div class="bring">'+(e.br?'<div class="orb" id="orb"></div>':'')+'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="'+R+'" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="5"/><circle id="arc" cx="50" cy="50" r="'+R+'" fill="none" stroke="#2FD3C1" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+cf+'" stroke-dashoffset="'+cf+'"/></svg><div class="in"><div class="ph" id="ph"></div><div class="sec" id="sec"></div><div class="info" id="inf"></div></div></div>'+
   '<p class="cue" id="cue"></p></div><div class="pctl"><button class="press" id="pPrev" aria-label="Anterior">'+ic('back','fill')+'</button><button class="main press" id="pMain" aria-label="Iniciar">'+ic('play','fill')+'</button><button class="press" id="pNext" aria-label="Siguiente">'+ic('skip','fill')+'</button></div>';
  $('#pPrev').onclick=function(){plGoto(Math.max(0,PL.i-1))};$('#pNext').onclick=function(){plGoto(PL.i+1)};$('#pMain').onclick=plMain;
  $('.stage .photo').onclick=function(){ficha(it)};
  if(e.br){var f3=$('.stage .f3d');if(f3){f3.classList.remove('loop3');var cp=f3.querySelector('.cap');if(cp)cp.remove()}}
  plUI()}
function sideTxt(){return PL.it.l?(PL.set%2===0?'Lado derecho':'Lado izquierdo'):''}
function plUI(){var it=PL.it,ph=PL.ph,arc=$('#arc'),cf=2*Math.PI*46,setN=it.l?Math.floor(PL.set/2)+1:PL.set+1;
  var info='Serie '+Math.min(setN,it.s)+' de '+it.s+(it.l?' · '+sideTxt():'');$('#inf').textContent=info;
  var main=$('#pMain');
  if(ph==='ready'&&EX[it.id].br){var B=EX[it.id].br;$('#ph').textContent='Respiraciones';$('#sec').textContent=nBr(it);arc.style.strokeDashoffset=cf;
    $('#cue').textContent='Toca ▶ y sigue el círculo: crece al inhalar ('+B.i+' s) y se achica al exhalar ('+B.o+' s). Suena un tono al cambiar.';main.innerHTML=ic('play','fill');return}
  if(ph==='ready'){$('#ph').textContent=it.t?'Listo':'Tu ritmo';$('#sec').textContent=it.n?it.n:it.t;arc.style.strokeDashoffset=cf;
    $('#cue').textContent=it.t?(it.n?'Toca ▶ para guiar '+it.n+' repeticiones de '+it.t+' s.':'Toca ▶ para empezar a sostener.'):'Haz '+it.n+' repeticiones lentas y toca ✓ al terminar la serie.';
    main.innerHTML=it.t?ic('play','fill'):ic('check');}
  else if(ph==='hold'||ph==='gap'||ph==='rest'){main.innerHTML=ic('skip','fill')}
}
function plMain(){var it=PL.it;
  if(PL.ph==='ready'){if(EX[it.id].br)return plBreath();if(it.t)return plRun('hold',it.t);return plSetDone()}
  if(PL.ph==='breath'){PL.stop=1;return}
  if(PL.ph==='hold'||PL.ph==='gap'){clearInterval(plT);return plSetDone()}
  if(PL.ph==='rest'){clearInterval(plT);PL.ph='ready';plUI()}}
function plRun(ph,secs){clearInterval(plT);PL.ph=ph;var t0=Date.now(),dur=secs*1000,cf=2*Math.PI*46,e=EX[PL.it.id],last=-1;
  $('#ph').textContent=ph==='hold'?(PL.it.n?'Rep '+(PL.rep+1)+'/'+PL.it.n:'Sostén'):ph==='gap'?'Suelta':'Descansa';plUI();
  if(ph==='hold')beep(880,.12);
  plT=setInterval(function(){var el=Date.now()-t0,left=Math.max(0,Math.ceil((dur-el)/1000));
    $('#sec').textContent=left;$('#arc').style.strokeDashoffset=cf*(1-Math.min(1,el/dur));
    if(ph==='hold'&&e.tipo==='resp'){var c=(el/1000)%10;$('#cue').textContent=c<4?'Inhala por la nariz… expande costillas':'Exhala lento por la boca…'}
    else $('#cue').textContent=ph==='hold'?(e.tipo==='sol'?'Respira lento y suelta en cada exhalación.':e.siente):ph==='gap'?'Relaja un momento.':'Descanso. Toca ▶▶ para seguir ya.';
    if(ph!=='gap'&&left<=3&&left>0&&left!==last){last=left;beep(520,.08)}
    if(el>=dur){clearInterval(plT);
      if(ph==='hold'){if(PL.it.n){PL.rep++;if(PL.rep<PL.it.n){beep(660);return plRun('gap',3)}}return plSetDone()}
      if(ph==='gap')return plRun('hold',PL.it.t);
      if(ph==='rest'){beep(880);haptic(30);PL.ph='ready';plUI()}}},100)}
/* Guía de respiración: el círculo y la figura crecen al inhalar y bajan al exhalar */
function plBreath(){var it=PL.it,e=EX[it.id],B=e.br,cyc=B.i+B.o+B.p,N=nBr(it),cf=2*Math.PI*46,t0=performance.now(),last='',f3=$('.stage .f3d');
  PL.ph='breath';PL.stop=0;$('#pMain').innerHTML=ic('skip','fill');var orb=$('#orb');if(orb)orb.style.transition='none';
  var cues={i:'Inhala por la nariz: abdomen y costillas hacia los lados y atrás. Hombros quietos.',o:'Exhala lento por la boca, como empañando un vidrio. Deja bajar las costillas.',p:'Pausa suave, sin aguantar.'};
  (function fr(){if(PL.ph!=='breath'||!$('#orb'))return;
    var el=(performance.now()-t0)/1000,k=Math.floor(el/cyc),x=el-k*cyc;
    if(k>=N||PL.stop){PL.stop=0;return plSetDone()}
    var ph,pr,left,sz;
    if(x<B.i){ph='i';pr=x/B.i;left=B.i-x;sz=easeIO(pr)}else if(x<B.i+B.o){ph='o';pr=(x-B.i)/B.o;left=B.i+B.o-x;sz=1-easeIO(pr)}else{ph='p';pr=(x-B.i-B.o)/B.p;left=cyc-x;sz=0}
    if(ph+k!==last){last=ph+k;if(ph==='i'){beep(523,.35);haptic(25)}else if(ph==='o'){beep(392,.45);haptic([10,40,10])}
      $('#ph').textContent={i:'Inhala',o:'Exhala',p:'Pausa'}[ph];$('#cue').textContent=cues[ph];$('#inf').textContent='Respiración '+(k+1)+' de '+N}
    $('#sec').textContent=Math.ceil(left-1e-6);$('#arc').style.strokeDashoffset=cf*(1-pr);$('#arc').style.stroke=ph==='o'?'#FF9F45':'#2FD3C1';
    if(orb){orb.style.transform='scale('+(.45+.6*sz).toFixed(3)+')';orb.style.opacity=(.18+.3*sz).toFixed(2)}
    if(f3)set3d(f3,sz);
    requestAnimationFrame(fr)})()}
function plSetDone(){clearInterval(plT);beep(990,.3);haptic([30,60,30]);PL.set++;PL.rep=0;
  if(PL.set>=PL.sets){toast('¡Listo! Siguiente');return setTimeout(function(){plGoto(PL.i+1)},600)}
  var rest=PL.it.l&&PL.set%2===1?8:EX[PL.it.id].tipo==='act'?30:15;plRun('rest',rest)}
function plDone(){PL.done=1;clearInterval(plT);$('#plTtl').textContent='';var min=Math.max(1,Math.round((Date.now()-PL.t0)/60000));
  $('#plBody').innerHTML='<div class="stage"><div class="done"><div class="big">'+ic('check')+'</div><h2>Rutina completa</h2><p>'+min+' min · nivel '+PL.L+'</p><p style="margin-bottom:12px;color:var(--player-ink)">¿Cómo se sintió?</p><div class="rpe"><button data-r="1"><span>🙂</span>Fácil</button><button data-r="2"><span>💪</span>Justo</button><button data-r="3"><span>😮‍💨</span>Difícil</button></div><p style="margin:18px 0 0;font-size:14px">Si algo te dolió (no cansancio, dolor), anótalo y baja la intensidad de ese ejercicio la próxima vez.</p></div></div>';
  document.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){db.ses.push({d:hoy(),lvl:PL.L,rate:+b.getAttribute('data-r'),min:min});save();haptic(20);toast('Sesión guardada');plClose()}})}

/* ---------- Inicio ---------- */
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
if(db.lvl)PLV=db.lvl;
render();
window.T={db:function(){return db},EX:EX,LV:LV,criterios:criterios,total:total};
