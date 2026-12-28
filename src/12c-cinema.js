// ===== animações e cinema: poses do herói, pacotes de movimentos, moradores, inimigos e cutscenes =====
const BASE_={y:0,z:0,rx:0,ry:0,rz:0,la:[0,.06,-.22],ra:[-.1,.08,-.3],le:[0,0],ld:[0,0],c:[0,0],s:.1};
const po=o=>Object.assign({},BASE_,o),P_={
 parado:po({}),
 joelho:po({y:-.72,rx:.12,le:[-1.5,1.55],ld:[.1,1.55],la:[-.6,.1,-.7],ra:[-.7,.05,-.5],c:[.45,0],s:-.1}),
 cabisbaixo:po({y:-.04,rx:.14,c:[.55,0],la:[.05,.04,-.1],ra:[-.1,.05,-.2]}),
 ergue:po({y:.02,rx:-.12,ra:[-2.85,.18,-.12],la:[.25,.55,-.35],c:[-.42,0],le:[-.18,.1],ld:[.2,.05],s:0}),
 firme:po({y:-.14,rx:.12,le:[-.45,.5],ld:[.28,.35],ra:[-.85,.2,-.75],la:[-.55,.35,-1.1],s:.85}),
 olhaE:po({ry:.2,c:[-.05,.95]}),olhaD:po({ry:-.2,c:[-.05,-.95]}),olhaCima:po({rx:-.08,c:[-.6,0],la:[-.1,.15,-.2]}),
 estica:po({rx:-.2,la:[-2.9,.45,-.1],ra:[-2.7,.4,-.2],c:[-.35,0],s:1.2}),
 ombros:po({rx:.05,la:[-.25,.3,-1.3],ra:[-.2,.25,-.9],c:[.15,.3]}),
 lanterna:po({y:-.05,rx:.1,c:[.5,.5],la:[-.75,.25,-1.35],ry:.1}),
 pensa:po({c:[.18,-.2],ra:[-.2,.05,-.3],la:[-.75,.05,-2.15]}),
 aquece:po({y:-.34,rx:.32,le:[-.95,1.3],ld:[-.55,1.2],la:[-1.1,.15,-.5],ra:[-1,.15,-.6],c:[.12,0],s:-.2}),
 acenaA:po({la:[-2.6,.55,-.5],c:[-.08,.15]}),acenaB:po({la:[-2.6,1,-.95],c:[-.08,.15]}),
 vivaA:po({y:-.18,le:[-.5,.95],ld:[-.5,.95],la:[-1.2,.3,-1.4],ra:[-1.2,.3,-1.4],c:[.1,0]}),
 vivaB:po({y:.45,rx:-.14,le:[-.35,.7],ld:[.15,1],la:[-2.95,.35,-.1],ra:[-2.95,.3,-.1],c:[-.4,0],s:0}),
 reverencia:po({rx:.75,c:[.25,0],la:[-.55,.05,-1.5],ra:[.35,.45,-.15],le:[-.75,.1],ld:[-.4,.05],s:.9}),
 sentado:po({y:-1.36,rx:-.14,le:[-1.45,.12],ld:[-1.62,.55],la:[.55,.35,-.1],ra:[-.45,.25,-.7],c:[-.05,0],s:.5}),
 dancaA:po({y:-.14,ry:.55,rz:.1,le:[-.5,.8],ld:[.1,.2],la:[-2.4,.4,-.7],ra:[-.6,.9,-.9],c:[0,-.4]}),
 dancaB:po({y:-.14,ry:-.55,rz:-.1,le:[.1,.2],ld:[-.5,.8],ra:[-2.4,.4,-.7],la:[-.6,.9,-.9],c:[0,.4]}),
 comeA:po({la:[-.9,.05,-2.05],c:[.2,0]}),comeB:po({la:[-.95,.05,-2.3],c:[-.15,0]}),
 item:po({y:.02,rx:-.1,la:[-2.95,.22,-.25],ra:[-2.95,.22,-.25],c:[-.38,0],le:[-.12,.08],ld:[.14,.05],s:1.5}),
 pouso:po({y:-.62,rx:.42,le:[-1.25,1.7],ld:[-.1,1.55],la:[-.5,.75,-.6],ra:[-.9,.2,-.4],c:[-.25,0],s:-.3}),
 tonto:po({y:-.12,rx:-.3,rz:.12,la:[.4,.7,-.4],ra:[.25,.55,-.5],le:[-.55,.6],ld:[.15,.2],c:[-.25,.3]}),
 caido:po({y:-1.16,rx:1.48,la:[-1.6,.8,-.5],ra:[-2.3,.6,-.3],le:[0,.2],ld:[.05,.5],c:[-.3,.6],s:1.4}),
 // golpes: preparo e chegada de cada um dos três
 g1a:po({ry:-.85,rx:.06,y:-.12,ra:[-1.35,1.15,-.55],la:[-.4,.5,-1],le:[.3,.3],ld:[-.45,.5],s:1.25}),
 g1b:po({ry:.95,rx:.2,y:-.2,ra:[-1.45,-.35,-.25],la:[.3,.7,-.4],le:[-.6,.6],ld:[.35,.3],s:1.55}),
 g2a:po({ry:.9,rx:.05,y:-.1,ra:[-1.7,-.55,-.9],la:[-.3,.4,-.8],le:[-.45,.5],ld:[.3,.3],s:1.3}),
 g2b:po({ry:-.9,rx:.18,y:-.18,ra:[-1.2,1.05,-.15],la:[.2,.6,-.5],le:[.35,.35],ld:[-.55,.6],s:1.55}),
 g3a:po({rx:-.4,y:.3,ra:[-3.1,.1,-.6],la:[-2.8,.2,-.9],le:[-.6,1.2],ld:[.2,.9],c:[-.3,0],s:-.4}),
 g3b:po({rx:.55,y:-.5,ra:[-.75,.05,-.1],la:[-.8,.15,-.3],le:[-1.15,1.45],ld:[.35,.9],c:[-.25,0],s:1.9}),
 giro:po({y:-.22,rx:.14,ra:[-1.45,1.25,-.1],la:[-1,1.2,-.3],le:[-.5,.7],ld:[.25,.5],s:1.55}),
 mergulho:po({rx:.5,ra:[-2.2,.15,-.2],la:[-2,.25,-.4],le:[-.9,1.5],ld:[-.5,1.7],s:2.6}),
 bola:po({rx:0,le:[-1.9,2.1],ld:[-1.8,2.1],la:[-1.1,.1,-1.7],ra:[-1,.1,-1.5],c:[.5,0],s:1.4})};
// pacotes: [instante, pose]
const PACOTE={
 olhar:{d:4.6,k:[[0,'parado'],[.8,'olhaE'],[1.8,'olhaE'],[2.8,'olhaD'],[3.8,'olhaD'],[4.6,'parado']]},
 espreguica:{d:3.4,k:[[0,'parado'],[1,'estica'],[2.2,'estica'],[2.8,'ombros'],[3.4,'parado']]},
 lanterna:{d:3.6,k:[[0,'parado'],[.8,'lanterna'],[2.6,'lanterna'],[3.6,'parado']]},
 pensar:{d:4,k:[[0,'parado'],[.7,'pensa'],[2,'olhaCima'],[3,'pensa'],[4,'parado']]},
 aquecer:{d:3.2,k:[[0,'parado'],[.6,'aquece'],[1.1,'parado'],[1.7,'aquece'],[2.2,'parado'],[2.7,'firme'],[3.2,'parado']]},
 cajado:{d:3,k:[[0,'parado'],[.5,'firme'],[1.1,'g1b'],[1.7,'g2b'],[2.3,'firme'],[3,'parado']]},
 acenar:{d:2.6,k:[[0,'parado'],[.45,'acenaA'],[.75,'acenaB'],[1.05,'acenaA'],[1.35,'acenaB'],[1.65,'acenaA'],[2,'acenaB'],[2.6,'parado']]},
 comemorar:{d:2.4,k:[[0,'parado'],[.3,'vivaA'],[.65,'vivaB'],[1,'vivaA'],[1.35,'vivaB'],[1.8,'ergue'],[2.4,'parado']]},
 reverencia:{d:2.8,k:[[0,'parado'],[.8,'reverencia'],[1.9,'reverencia'],[2.8,'parado']]},
 sentar:{d:9,k:[[0,'parado'],[.9,'sentado'],[8,'sentado'],[9,'parado']]},
 dancar:{d:5.2,k:[[0,'parado'],[.4,'dancaA'],[.9,'dancaB'],[1.4,'dancaA'],[1.9,'dancaB'],[2.4,'vivaA'],[2.8,'vivaB'],[3.2,'dancaB'],[3.7,'dancaA'],[4.2,'dancaB'],[4.6,'ergue'],[5.2,'parado']]},
 comer:{d:1.5,k:[[0,'parado'],[.3,'comeA'],[.55,'comeB'],[.8,'comeA'],[1.05,'comeB'],[1.5,'parado']]},
 pouso:{d:.7,k:[[0,'pouso'],[.25,'pouso'],[.7,'parado']]},
 dano:{d:.5,k:[[0,'parado'],[.1,'tonto'],[.3,'tonto'],[.5,'parado']]},
 abrirBau:{d:2.2,k:[[0,'parado'],[.45,'joelho'],[1.1,'joelho'],[1.6,'item'],[2.2,'parado']]}};
const NOMES_GESTO={acenar:'Acenar',comemorar:'Comemorar',reverencia:'Reverência',sentar:'Sentar',dancar:'Dançar',espreguica:'Espreguiçar',cajado:'Treinar com o cajado',pensar:'Pensar'};
const mistura=(a,b,k)=>{const r={};for(const n in BASE_)r[n]=Array.isArray(a[n])?a[n].map((v,i)=>v+(b[n][i]-v)*k):a[n]+(b[n]-a[n])*k;return r};
function qAnim(nome,t){const a=PACOTE[nome].k;let i=0;while(i<a.length-2&&t>a[i+1][0])i++;return mistura(P_[a[i][1]],P_[a[i+1][1]],smooth((t-a[i][0])/(a[i+1][0]-a[i][0]||1)))}
// veste uma pose por cima da animação procedural (devolvida no início do quadro seguinte)
const guardado=[];
function devolve(){while(guardado.length){const[o,k,v]=guardado.pop();o[k]=v}}
function muda(o,k,v,w){guardado.push([o,k,o[k]]);o[k]+=(v-o[k])*w}
function veste(q,w=1){muda(rig.position,'y',q.y+1.58*(1-Math.cos(q.rx)),w);muda(rig.position,'z',q.z-1.58*Math.sin(q.rx),w);muda(rig.rotation,'x',q.rx,w);muda(rig.rotation,'y',q.ry,w);muda(rig.rotation,'z',q.rz,w);
[q.la,q.ra].forEach((a,i)=>{const b=arms[i];muda(b.rotation,'x',a[0],w);muda(b.rotation,'z',a[1]*(i?1:-1),w);muda(b.userData.knee.rotation,'x',a[2],w)});
[q.le,q.ld].forEach((a,i)=>{muda(legs[i].rotation,'x',a[0],w);muda(legs[i].userData.knee.rotation,'x',a[1],w)});
muda(head.rotation,'x',q.c[0],w);muda(head.rotation,'y',q.c[1],w);muda(staff.rotation,'x',-(q.ra[0]+q.ra[2]+q.rx)+q.s,w)}
// ---------- ações durante o jogo ----------
let ato=null,quieto=0,hpAntes=100,arAlto=0,ultimoGolpe=0,swAntes=0,vyAntes=0;
function faz(nome){ato={nome,t:0}}
function animaHeroi(dt){if(mode!=='play'||shot)return;const t=clock.elapsedTime;
if(hp<hpAntes-1)faz('dano');hpAntes=hp;
if(airborne)arAlto=Math.min(arAlto,vy);else{if(arAlto<-17&&!slam)faz('pouso');arAlto=0}
const parado=on&&!airborne&&!climb&&!gliding&&swing<=0&&dash<=0&&Math.hypot(vel.x,vel.z)<.4&&!conversa;
if(ato&&!['dano','pouso','comer','abrirBau','atirar','arremessar','fisgar'].includes(ato.nome)&&!parado&&on)ato=null;
quieto=parado&&!ato?quieto+dt:0;if(quieto>7){quieto=0;const l=['olhar','espreguica','lanterna','pensar','aquecer','cajado'];faz(l[Math.floor(Math.random()*l.length)])}
if(ato){ato.t+=dt;const p=PACOTE[ato.nome];if(ato.t>=p.d)ato=null;else veste(qAnim(ato.nome,ato.t),Math.min(1,ato.t*6,(p.d-ato.t)*5))}
if(swing>swAntes+.05)ultimoGolpe=combo;swAntes=swing;
if(spin>0){veste(P_.giro,Math.min(1,(.5-spin)*8,spin*8))}
else if(slam){veste(P_.mergulho)}
else if(swing>0){const k=1-swing/.4,n=ultimoGolpe+1,a=P_['g'+n+'a'],b=P_['g'+n+'b'];const q=k<.28?a:mistura(a,b,smooth((k-.28)/.32));veste(q,k<.28?smooth(k/.28):k>.8?1-smooth((k-.8)/.2):1)}
else if(dash>0){const k=1-dash/.28,a=k*6.283,h=1.5;veste(P_.bola,Math.min(1,k*4,(1-k)*4));muda(rig.rotation,'x',a,1);muda(rig.position,'y',h-h*Math.cos(a)-.45*Math.sin(k*3.1416),1);muda(rig.position,'z',-h*Math.sin(a),1)}}
// ---------- moradores com ocupação ----------
let plateia=0;
function animaGente(dt){if(!vilaL.g.visible)return;const t=clock.elapsedTime,px=P.position.x-vilaL.x,pz=P.position.z-vilaL.z;
MORA.forEach((n,i)=>{const d=Math.hypot(px-n.g.position.x,pz-n.g.position.z),fala=conversa&&conversa.n===n,[be,bd]=n.bracos;n.corpo.rotation.set(0,0,0);
if(plateia===1){be.rotation.x=-.2;bd.rotation.x=-2.3+Math.sin(t*2+i)*.08;n.cab.rotation.x=-.45;return}
if(plateia===2){const s=Math.abs(Math.sin(t*5+i*1.3));n.corpo.position.y=s*.3;be.rotation.x=bd.rotation.x=-2.8;be.rotation.z=-.5-s*.3;bd.rotation.z=.5+s*.3;n.cab.rotation.x=-.25;return}
if(fala){const g=Math.sin(t*3.1),f=Math.floor(t/2.2)%3;bd.rotation.x=f===0?-1.1+g*.25:f===1?-.4:-.9;be.rotation.x=f===1?-1.2+g*.3:f===2?-.9:-.1;be.rotation.z=f===2?-.5:-.1;bd.rotation.z=f===2?.5:.1;n.corpo.rotation.y=g*.08;return}
if(d<8)return;const c=t+i*2.3;
if(i===0){const s=Math.sin(c*2.2);n.corpo.rotation.x=.22+Math.max(0,Math.sin(c*.7))*.18;be.rotation.x=-.9-s*.35;bd.rotation.x=-.9+s*.35;n.cab.rotation.x=.25}
else if(i===1){const k=(c*1.4)%2,h=k<1.5?smooth(k/1.5):1-smooth((k-1.5)/.18);bd.rotation.x=-.5-h*1.9;be.rotation.x=-.8;n.corpo.rotation.x=.3-h*.3;n.cab.rotation.x=.2}
else if(i===2){const s=Math.abs(Math.sin(t*5.5));n.corpo.position.y=s*.22;be.rotation.z=-1.1-s*.5;bd.rotation.z=1.1+s*.5;be.rotation.x=bd.rotation.x=0}
else if(i===3){const k=(c%2.6)/2.6,s=k<.5?smooth(k*2):1-smooth(k*2-1);bd.rotation.x=-.3-s*1.2;bd.rotation.z=.1+Math.sin(k*9)*.5*s;be.rotation.x=-.7;be.rotation.z=.15;n.corpo.rotation.y=Math.sin(c*.9)*.3;n.cab.rotation.x=.3}
else{be.rotation.x=-1.05+Math.sin(c*3)*.18;bd.rotation.x=-1.05+Math.cos(c*3)*.18;be.rotation.z=.18+Math.cos(c*3)*.1;bd.rotation.z=-.18+Math.sin(c*3)*.1;n.corpo.rotation.x=.16;n.cab.rotation.x=.3+Math.sin(c*.6)*.06}})}
// ---------- inimigos: despertar, desmoronar ----------
const cacos=[...Array(60)].map(()=>{const m=new T.Mesh(stone(.3,.6),new T.MeshLambertMaterial({color:0x6b7280,flatShading:true}));m.visible=false;S.add(m);return{m,v:V(0,0,0),t:0,chao:0}});let nc=0;
function desmorona(p,n,e=1,cor=0x6b7280){for(let i=0;i<n;i++){const c=cacos[nc++%60];c.m.visible=true;c.m.material.color.set(cor);c.m.position.set(p.x+(Math.random()-.5)*e,p.y+(1+Math.random()*2)*e,p.z+(Math.random()-.5)*e);c.m.scale.setScalar((.4+Math.random())*e);c.v.set(Math.random()*8-4,3+Math.random()*7,Math.random()*8-4);c.t=1.8+Math.random();c.chao=H(p.x,p.z)+.15}}
function animaInimigos(dt){for(const c of cacos){if(!c.m.visible)continue;c.t-=dt;if(c.t<0){c.m.visible=false;continue}c.v.y-=22*dt;c.m.position.addScaledVector(c.v,dt);if(c.m.position.y<c.chao){c.m.position.y=c.chao;c.v.set(c.v.x*.5,-c.v.y*.35,c.v.z*.5)}c.m.rotation.x+=c.v.z*dt;c.m.rotation.z-=c.v.x*dt;if(c.t<.4)c.m.scale.multiplyScalar(.9)}
for(const f of foes){const chefe=f.nome==='ancia'||f.nome==='raiz'||f.nome==='senhora';
if(f.die>0){if(!f.caiu){f.caiu=1;desmorona(f.m.position,chefe?26:9,f.tipo.escala*(chefe?1.3:1))}continue}f.caiu=0;
if(f.hp<=0||chefe||mode!=='play')continue;const d=Math.hypot(P.position.x-f.m.position.x,P.position.z-f.m.position.z);
if(d>70){f.acordado=0;f.sono=0;continue}
if(!f.acordado&&d<32){f.acordado=1;f.sono=1.1;puff(f.m.position,10);sfx(95,.5,'sawtooth')}
if(!f.acordado){muda(f.body.rotation,'x',.5,1);muda(f.body.position,'y',f.body.position.y-.55,1)}
else if(f.sono>0){f.sono-=dt;const k=1-f.sono/1.1,u=f.partes||f.m.userData;muda(f.body.position,'y',f.body.position.y-(1-smooth(k*1.6))*.55,1);muda(f.body.rotation,'x',(1-smooth(k*1.5))*.5-Math.sin(Math.max(0,k-.45)*5.7)*.3,1);f.cool=Math.max(f.cool,.3);
if(u.arms)u.arms.forEach((a,i)=>{muda(a.rotation,'x',-2.2*Math.sin(Math.max(0,k-.3)*4.4),1)})}}}
// ---------- pássaros ----------
const passaros=[...Array(14)].map((_,i)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:0x2a2a38,side:T.DoubleSide});const asas=[-1,1].map(s=>{const geo_=new T.BufferGeometry();geo_.setAttribute('position',new T.Float32BufferAttribute([0,0,.18,s*.9,0,-.08,0,0,-.2],3));const a=new T.Mesh(geo_,m);g.add(a);return a});S.add(g);return{g,asas,f:i}});
function animaPassaros(){const t=clock.elapsedTime,p=shot?shot.p:P.position,bm=biome(p.x,p.z),some=bm===4||bm===5||dusk.value>.5;
for(const b of passaros){const i=b.f,band=i<7?0:1,a=t*(band?-.11:.14)+band*3+ (i%7)*.035,r=38+band*26+(i%3)*2;b.g.visible=!some;b.g.position.set(p.x+Math.sin(a)*r+(i%7)*.7,p.y+19+band*8+Math.sin(t*.7+i)*1.2+Math.abs(i%7-3)*.3,p.z+Math.cos(a)*r);b.g.rotation.y=a+(band?-1.57:1.57);b.asas.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*9+i)*.55)}}
// ================= direção das cutscenes =================
let filme=null,noite=0;const vistos=new Set();
const em3=v=>V(v[0],v[1],v[2]);
const no=(x,z,y=0)=>[x,H(x,z)+y,z];
const perto3=(c,dx,dz,y=0)=>[c.x+dx,H(c.x+dx,c.z+dz)+y,c.z+dz];
function relH(frente,lado,y){const a=P.rotation.y,p=P.position;return[p.x+Math.sin(a)*frente+Math.cos(a)*lado,p.y+y,p.z+Math.cos(a)*frente-Math.sin(a)*lado]}
function orbita(c,r0,r1,h0,h1,a0,a1,olha=6){return k=>{const a=a0+(a1-a0)*k,r=r0+(r1-r0)*k;return[[c.x+Math.sin(a)*r,c.y+h0+(h1-h0)*k,c.z+Math.cos(a)*r],[c.x,c.y+olha,c.z]]}}
const trilho=(de,ate,ol,ol2)=>k=>[de.map((v,i)=>v+(ate[i]-v)*k),ol.map((v,i)=>v+((ol2||ol)[i]-v)*k)];
// os planos do herói são calculados quando o plano começa (depois de ele ser posicionado)
const noHeroi=(a,b,c,d)=>{let f;const g=k=>{f=f||trilho(relH(...a),relH(...b),relH(...c),relH(...(d||c)));return f(k)};g.zera=()=>f=null;return g};
function cine(lista,done,extra={}){on=false;mode='cine';document.body.className='cena';ato=null;fimConversa();
for(const id of['joy','msg','pz','hud','bg','chefe','talk'])$(id).style.display='none';$('cap').style.display='block';$('cine').style.display='block';
const guarda={pos:P.position.clone(),rot:P.rotation.y,asa:wing.visible,luzes:beacons.map(b=>b.lit)};wing.visible=false;
filme={fila:lista.slice(),done,guarda,extra};proximoPlano()}
function proximoPlano(){const f=filme;if(!f)return;if(shot&&shot.fim)shot.fim();const c=f.fila.shift();if(!c)return acabaFilme();
const s=Array.isArray(c)?planoSimples(c):c;if(s.ini)s.ini();if(s.cam&&s.cam.zera)s.cam.zera();
shot=Object.assign({t:0,d:5,next:proximoPlano},s);shot.p=s.p||em3(s.cam(.5)[1]);if(shot.p.clone)shot.p=shot.p.clone();
$('cap').innerHTML=(s.quem?'<b>'+s.quem+'</b>':'')+'<span></span>';$('cap').style.opacity=s.txt?1:0;shot.letras=0;
const ti=$('titulo');ti.className='';if(s.titulo){ti.innerHTML='<h2>'+s.titulo+'</h2>'+(s.sub?'<p>'+s.sub+'</p>':'');void ti.offsetWidth;ti.className='ve'}else ti.innerHTML='';
$('veu').style.transition='none';$('veu').style.opacity=1;void $('veu').offsetWidth;$('veu').style.transition='opacity .6s';$('veu').style.opacity=0}
function planoSimples([alvo,txt]){const q=alvo.top?V(alvo.x,alvo.y,alvo.z):alvo.clone(),a=Math.random()*6;return{p:q,txt,cam:orbita(q,34,24,22,13,a,a+.9,6)}}
function acabaFilme(){const f=filme,g=f.guarda;filme=null;shot=null;noite=0;plateia=0;item3.visible=false;fachos.visible=false;
P.position.copy(g.pos);P.rotation.y=g.rot;wing.visible=false;beacons.forEach((b,i)=>{paint(b,g.luzes[i]);b.ray.scale.y=1;b.ray.position.y=94});
if(f.extra.fim)f.extra.fim();$('cine').style.display='none';$('cap').style.display='none';$('titulo').className='';$('titulo').innerHTML='';f.done()}
// toque: completa a legenda; outro toque avança. "Pular" corre o resto (os efeitos de cada plano continuam valendo)
const skip=()=>{if(!shot||shot.t<.35)return;if(shot.txt&&shot.letras<shot.txt.length){shot.letras=shot.txt.length;return}proximoPlano()};
function pula(){let n=0;while(filme&&n++<40)proximoPlano()}
function cam(dt){if(!shot){if(mode==='title'){const a=clock.elapsedTime*.08,v=MAPA[0];C.position.set(v.x+Math.sin(a)*70,v.y+34,v.z+Math.cos(a)*70);C.lookAt(v.x,v.y+6,v.z)}sky.position.copy(C.position);return}shot.t+=dt;const k=Math.min(1,shot.t/shot.d),[pos,olha]=shot.cam(smooth(k*.85+k*k*.15));
C.position.set(...pos);C.position.y=Math.max(C.position.y,H(C.position.x,C.position.z)+(shot.rente?.4:1.6),.6);C.lookAt(...olha);sky.position.copy(C.position);
if(shot.txt){shot.letras=Math.min(shot.txt.length,shot.letras+dt*42);const e=$('cap').querySelector?$('cap').querySelector('span'):null;if(e)e.textContent=shot.txt.slice(0,Math.floor(shot.letras))}
if(shot.t>shot.d)proximoPlano()}
// objeto que o herói ergue, e fachos de luz em volta
const item3=new T.Group();item3.visible=false;S.add(item3);const item3luz=new T.MeshBasicMaterial({color:0x8fd8ff});
const fachos=new T.Group();fachos.visible=false;S.add(fachos);for(let i=0;i<10;i++){const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(.22,5),new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));m.position.y=2.9;g.add(m);g.rotation.z=i*.628;fachos.add(g)}
function animaCinema(dt){const t=clock.elapsedTime;animaHeroi(dt);animaGente(dt);animaInimigos(dt);animaPassaros();
if(conversa&&!shot){const n=conversa.n,q=n.g.getWorldPosition(V(0,0,0)),p=P.position,dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz)||1,lado=conversa.i%2?1:-1;
P.rotation.y=Math.atan2(dx,dz);C.position.set(q.x-dx/l*5.2-dz/l*2.2*lado,q.y+3.5,q.z-dz/l*5.2+dx/l*2.2*lado);C.lookAt(q.x,q.y+2.5,q.z);hero.value.copy(C.position)}
if(!shot)return;const s=shot,k=Math.min(1,s.t/s.d);hero.value.copy(C.position);
if(s.pose)veste(s.pose(s.t,k));if(s.faz)s.faz(s.t,k,dt);
if(noite>0){const n=noite;hemi.intensity+=(.2-hemi.intensity)*n;sun.intensity+=(.16-sun.intensity)*n;dusk.value+=(1-dusk.value)*n;S.fog.color.lerp(COR_NOITE,n*.9);S.background.lerp(COR_NOITE,n*.9);horizon.value.lerp(COR_NOITE,n*.9)}
if(item3.visible){item3.rotation.y+=dt*2.4;item3.position.set(P.position.x,P.position.y+4.35+Math.sin(t*3)*.08,P.position.z);fachos.position.copy(item3.position);fachos.lookAt(C.position);fachos.children.forEach((g,i)=>{g.rotation.z=i*.628+t*.5;g.scale.setScalar(.7+.3*Math.sin(t*4+i*2))})}}
const COR_NOITE=new T.Color(0x151c38);
function cartaz(nome,sub){const e=$('lugar');e.innerHTML='<h3>'+nome+'</h3>'+(sub?'<p>'+sub+'</p>':'');e.className='';void e.offsetWidth;e.className='ve'}
