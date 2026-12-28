// combate: inimigos novos, chefe dos Campos e a resposta dos golpes
const bichoMat=materialPBR({vertexColors:true,side:T.DoubleSide,emissive:0x0d0b10});
function bicho(par,nome,x=0,y=0,z=0){const m=new T.Mesh(geo(BICHOS,nome,4096),bichoMat);m.position.set(x,y,z);m.castShadow=true;m.userData.fica=1;par.add(m);return m}
const junta=(par,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);return g};
Object.assign(TIPOS,{cuspidora:{hp:4,v:0,dano:12,escala:1,brasas:4,alt:3},vespa:{hp:2,v:6,dano:8,escala:1,brasas:3,alt:1.4},escudeira:{hp:5,v:3,dano:16,escala:1.05,brasas:6,alt:4.2},ancia:{hp:36,v:3.4,dano:24,escala:1.15,brasas:60,alt:7}});
let trava=0,treme=0,invul=0,anciaMorta=false,poupado=0;
// faíscas dos golpes
const faiscas=[...Array(36)].map(()=>{const m=new T.Mesh(new T.OctahedronGeometry(.16),new T.MeshBasicMaterial({color:0xffe9a0}));m.visible=false;m.userData={v:V(0,0,0),t:0};S.add(m);return m});let fi=0;
function faisca(x,y,z,n,cor=0xffe9a0){for(let i=0;i<n;i++){const m=faiscas[fi++%36];m.position.set(x,y,z);m.material.color.set(cor);m.userData.v.set(Math.random()*14-7,Math.random()*9,Math.random()*14-7);m.userData.t=.35;m.visible=true}}
function ferir(n){if(invul>0||dash>0)return false;hp-=n*[.5,1,1.6][opt.dif]*(equip==='casca'?.75:1)*(caldoT>0?.6:1);invul=.9;treme=.45;sfx(70,.35,'sawtooth');$('dano').style.opacity=1;setTimeout(()=>$('dano').style.opacity=0,180);try{opt.vibra&&navigator.vibrate&&navigator.vibrate(60)}catch(e){}return true}
function barraVida(){const g=new T.Group(),f=(c,z)=>{const s=new T.Sprite(new T.SpriteMaterial({color:c,depthTest:false,transparent:true,fog:false}));s.renderOrder=z;g.add(s);return s};const fundo=f(0x14101c,8),vida=f(0xff5a4a,9);fundo.scale.set(2.2,.26,1);vida.center.set(0,.5);vida.position.x=-1.04;g.visible=false;S.add(g);return{g,vida}}
function novoFoe(nome,x,z,monta,ia){const tipo=TIPOS[nome],m=new T.Group(),body=new T.Group();m.add(body);S.add(m);m.position.set(x,H(x,z),z);const partes=monta(body);m.scale.setScalar(tipo.escala);
const f={m,body,b:-1,nome,tipo,hp:tipo.hp,cool:1,home:m.position.clone(),partes,ia,t:Math.random()*9};foes.push(f);return f}
const olhaPara=(f,x,z,dt,v=7)=>{const a=Math.atan2(x-f.m.position.x,z-f.m.position.z)-f.m.rotation.y;f.m.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*v)};
// projéteis de brasa: o cajado rebate
const tiros=[...Array(8)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.34,10,8),new T.MeshBasicMaterial({color:0xff8a30}));m.visible=false;S.add(m);return{m,v:V(0,0,0),t:0,dono:null,volta:false}});
function atira(f,p){const s=tiros.find(s=>!s.m.visible);if(!s)return;s.m.position.copy(f.m.position);s.m.position.y+=2.2;const d=V(p.x-s.m.position.x,p.y+1.6-s.m.position.y,p.z-s.m.position.z);s.v.copy(d.normalize().multiplyScalar(17));s.t=3.5;s.dono=f;s.volta=false;s.m.material.color.set(0xff8a30);s.m.visible=true;sfx(240,.25,'square')}
const iaCusp=(f,dt,d,p)=>{const u=f.partes;if(d<30){olhaPara(f,p.x,p.z,dt,4);if(f.cool<=0&&!(f.wind>0)&&!(f.stun>0))f.wind=.7;if(f.wind>0&&(f.wind-=dt)<=0){f.cool=2.2;atira(f,p)}}
u.cab.rotation.x=f.wind>0?-.55:f.cool>2?.35:Math.sin(f.t*2)*.08;u.cab.rotation.z=f.stun>0?Math.sin(f.t*9)*.3:Math.sin(f.t*1.3)*.06;const s=1+(f.wind>0?.18*Math.sin((.7-f.wind)/.7*3.14):0);u.cab.scale.setScalar(s)};
const iaVespa=(f,dt,d,p)=>{const q=f.m.position,u=f.partes;u.asas.forEach((a,i)=>a.rotation.z=(i?-1:1)*Math.sin(f.t*42)*.7);let alvoY=3.4+Math.sin(f.t*3)*.4;
if(f.stun>0)alvoY=.8;else if(f.wind>0){olhaPara(f,p.x,p.z,dt);alvoY=4.6;if((f.wind-=dt)<=0){f.cool=2.4;f.bote=.55;f.rumo=V(p.x-q.x,0,p.z-q.z).normalize()}}
else if(f.bote>0){f.bote-=dt;q.x+=f.rumo.x*19*dt;q.z+=f.rumo.z*19*dt;alvoY=Math.max(1.2,p.y-H(q.x,q.z)+1.4);if(d<1.9&&ferir(f.tipo.dano))f.bote=0}
else{const alvo=d<32?p:f.home;olhaPara(f,alvo.x,alvo.z,dt);const dist_=Math.hypot(alvo.x-q.x,alvo.z-q.z);if(dist_>(alvo===p?6:1)){q.x+=(alvo.x-q.x)/dist_*f.tipo.v*dt;q.z+=(alvo.z-q.z)/dist_*f.tipo.v*dt}if(d<10&&f.cool<=0)f.wind=.55}
u.alt+=(alvoY-u.alt)*Math.min(1,dt*(f.bote>0?9:3));q.y=H(q.x,q.z)+u.alt;u.corpo.rotation.x=f.bote>0?.5:f.wind>0?-.4:.1};
const andar=(f,dt,anda,u,passo)=>{u.ph=(u.ph||0)+dt*(anda?passo:0);const s=anda?Math.sin(u.ph*6.283):0;u.pernas.forEach((l,i)=>{const a=s*(i?-1:1)*.55;l.q.rotation.x=a;l.j.rotation.x=anda?Math.max(0,-Math.cos(u.ph*6.283)*(i?-1:1))*.8:0});f.body.position.y=Math.abs(s)*.09};
const iaEscudo=(f,dt,d,p)=>{const q=f.m.position,u=f.partes,alvo=f.stun>0?q:d<30?p:f.home,td=Math.hypot(alvo.x-q.x,alvo.z-q.z);
if(td>.3&&!(f.wind>0))olhaPara(f,alvo.x,alvo.z,dt,2.6);const anda=td>3&&!(f.wind>0)&&!(f.stun>0);if(anda){q.x+=(alvo.x-q.x)/td*f.tipo.v*dt;q.z+=(alvo.z-q.z)/td*f.tipo.v*dt}q.y=H(q.x,q.z);andar(f,dt,anda,u,1.3);
if(d<4&&f.cool<=0&&!(f.wind>0)&&!(f.stun>0))f.wind=.65;if(f.wind>0&&(f.wind-=dt)<=0){f.cool=1.6;if(d<4.4&&Math.abs(p.y-q.y)<3)ferir(f.tipo.dano)}
const bate=f.wind>0?1-f.wind/.65:0;u.escudo.position.z=1.15+(f.wind>0?-.4*Math.sin(bate*1.57):f.cool>1.3?.8:0);u.escudo.rotation.x=f.stun>0?-1:0;u.braco.rotation.x=f.wind>0?-2.6*bate:f.cool>1.3?-1:-.2};
// Sentinela Anciã: pancada com onda de choque (pule), investida e vigias que ela chama
const onda=new T.Mesh(new T.RingGeometry(.86,1,48),new T.MeshBasicMaterial({color:0x8fd8ff,transparent:true,side:T.DoubleSide,depthWrite:false}));onda.rotation.x=-Math.PI/2;onda.visible=false;S.add(onda);let raioOnda=0,onBate=false;
function solta(f){onda.position.copy(f.m.position);onda.position.y+=.45;raioOnda=2;onBate=false;onda.visible=true;treme=.6;puff(f.m.position,14);sfx(48,.9,'sawtooth')}
const iaAncia=(f,dt,d,p)=>{const q=f.m.position,u=f.partes,casa=Math.hypot(p.x-f.home.x,p.z-f.home.z),luta=casa<34;const furia=f.hp<f.tipo.hp/2?1.45:1;
if(!luta&&f.hp<f.tipo.hp&&casa>60)f.hp=f.tipo.hp;const alvo=f.stun>0?q:luta?p:f.home,td=Math.hypot(alvo.x-q.x,alvo.z-q.z);
if(f.wind>0){f.wind-=dt*furia;if(f.golpe==='investida')olhaPara(f,p.x,p.z,dt,4);if(f.wind<=0){if(f.golpe==='pancada'){solta(f);f.cool=2.2/furia}else{f.corre=1.1;f.rumo=V(p.x-q.x,0,p.z-q.z).normalize()}}}
else if(f.corre>0){f.corre-=dt;q.x+=f.rumo.x*15*dt;q.z+=f.rumo.z*15*dt;if(Math.hypot(p.x-q.x,p.z-q.z)<3.4&&p.y-q.y<3&&ferir(f.tipo.dano))f.corre=0;if(Math.hypot(q.x-f.home.x,q.z-f.home.z)>26)f.corre=0;if(f.corre<=0){f.cool=1.8/furia;f.stun=1.1}}
else{if(td>.5)olhaPara(f,alvo.x,alvo.z,dt,3);if(td>4&&!(f.stun>0)){q.x+=(alvo.x-q.x)/td*f.tipo.v*furia*dt;q.z+=(alvo.z-q.z)/td*f.tipo.v*furia*dt}
if(luta&&f.cool<=0&&!(f.stun>0)){f.golpe=d<9?'pancada':'investida';f.wind=f.golpe==='pancada'?1.1:.8;sfx(f.golpe==='pancada'?90:130,.6,'square')}}
q.y=H(q.x,q.z);andar(f,dt,(td>4&&!(f.wind>0)&&!(f.stun>0))||f.corre>0,u,f.corre>0?2.4:.8*furia);
const sobe=f.golpe==='pancada'&&f.wind>0?-2.8*Math.min(1,(1.1-f.wind)/.8):f.golpe==='pancada'&&f.cool>1.6/furia?.35:f.corre>0?.7:Math.sin(u.ph*6.283)*.25;
u.bracos.forEach((a,i)=>a.rotation.x+=(sobe*(f.golpe==='pancada'||f.corre>0?1:i?-1:1)-a.rotation.x)*Math.min(1,dt*(f.cool>1.6?18:7)));f.body.rotation.x=f.stun>0?.35:f.corre>0?.3:0};
const perna2=(par,x,y,z,k,alt)=>{const q=junta(par,x,y,z);bicho(q,k+'Coxa',0,-alt*.3,0);const j=junta(q,0,-alt*.6,0);bicho(j,k+'Canela');return{q,j}};
const monta={cuspidora:b=>{bicho(b,'cuspBase');const cab=junta(b,0,1.45,0);bicho(cab,'cuspCabeca');return{cab}},
vespa:b=>{const corpo=junta(b,0,0,0);bicho(corpo,'vespaCorpo');const asas=[1,-1].map(s=>{const a=junta(corpo,s*.3,.35,.1);bicho(a,'vespaAsa').scale.x=s;return a});return{corpo,asas,alt:3.4}},
escudeira:b=>{bicho(b,'escCorpo');const braco=junta(b,1.25,2.25,0);bicho(braco,'escBraco');const b2=junta(b,-1.1,2.2,.2);bicho(b2,'escBraco').rotation.x=-.9;const escudo=junta(b,-.45,1.75,1.15);bicho(escudo,'escEscudo');
return{braco,escudo,pernas:[-.45,.45].map(x=>perna2(b,x,.98,0,'esc',.85))}},
ancia:b=>{bicho(b,'anciaCorpo');return{bracos:[-1,1].map(s=>{const a=junta(b,s*2.05,3.8,0);bicho(a,'anciaBraco');return a}),pernas:[-.72,.72].map(x=>perna2(b,x,1.62,0,'ancia',1.3))}}};
const IA={cuspidora:iaCusp,vespa:iaVespa,escudeira:iaEscudo,ancia:iaAncia};
const poe=(nome,x,z)=>novoFoe(nome,x,z,monta[nome],IA[nome]);
// encontros nos Campos, a caminho do Pomar, do Mirante e perto dos faróis
[[pomarL,[['cuspidora',44,20],['cuspidora',52,-8],['vespa',48,6]]],[miraL,[['escudeira',-42,8],['vespa',-36,-20],['vespa',-48,-6]]],[vilaL,[['cuspidora',-78,-30],['vespa',-84,-12],['escudeira',-92,-44]]]].forEach(([l,lista])=>lista.forEach(([n,x,z])=>poe(n,l.x+x,l.z+z)));
beacons.forEach((b,i)=>{if(!i)return;[['cuspidora','vespa','escudeira'][(i-1)%3],i>2?'escudeira':'vespa'].forEach((n,k)=>{const a=k*3.1+i,f=poe(n,b.x+Math.cos(a)*19,b.z+Math.sin(a)*19);f.b=i})});
// arena da Anciã, a leste da vila
const arena=ARENA;{const g=new T.Group();S.add(g);for(let i=0;i<9;i++){const a=i*.698,x=arena.x+Math.cos(a)*27,z=arena.z+Math.sin(a)*27,m=bicho(g,'menir',x,H(x,z)-.3,z);m.rotation.y=-a-1.57;solidos.push({x,z,hw:.8,hd:0,a:0,top:H(x,z)+4.5})}g.userData.arena=1}
const ancia=poe('ancia',arena.x,arena.z);
for(const f of foes){f.barra=barraVida();if(f.nome===undefined)f.nome='sentinela'}
function morreAncia(){anciaMorta=true;upg.vida=Math.min(5,(upg.vida||0)+1);hp=maxHp();toast('Sentinela Anciã vencida! +1 coração');[262,330,392,523].forEach((n,i)=>setTimeout(()=>sfx(n,1.2),i*170));save();cine(quedaChefe(ancia,'Sentinela Anciã vencida','+1 CORAÇÃO','A pedra mais velha dos Campos volta a dormir.'),play)}
function bloqueia(f,forte){if(bloqueiaBrejo(f))return true;if(f.nome==='raiz'){if(f.stun>0)return false;faisca(P.position.x,P.position.y+2,P.position.z,5,0xc9bda0);sfx(200,.08,'square');if(poupado<=0){toast('A casca é dura! Use o gancho no anel acima dele');poupado=8}return true}if(f.nome!=='escudeira'||forte||f.stun>0||f.wind<=0&&f.cool>1.3)return false;const a=Math.atan2(P.position.x-f.m.position.x,P.position.z-f.m.position.z)-f.m.rotation.y;
if(Math.cos(a)<.35)return false;faisca(f.m.position.x+Math.sin(f.m.rotation.y)*1.6,f.m.position.y+2,f.m.position.z+Math.cos(f.m.rotation.y)*1.6,7,0xbfd0ff);sfx(900,.09,'square');treme=.15;if(poupado<=0){toast('Escudo! Dê a volta, use o giro ou ataque do alto');poupado=12}return true}
function combate(dt,p){invul-=dt;poupado-=dt;
if(raioOnda>0&&onda.visible){raioOnda+=18*dt;onda.scale.setScalar(raioOnda);onda.material.opacity=Math.max(0,1-raioOnda/22);if(!onBate&&Math.abs(Math.hypot(p.x-onda.position.x,p.z-onda.position.z)-raioOnda)<1.2&&p.y-onda.position.y<.9)onBate=ferir(ancia.tipo.dano);if(raioOnda>22){onda.visible=false;raioOnda=0}}
for(const s of tiros){if(!s.m.visible)continue;s.t-=dt;s.m.position.addScaledVector(s.v,dt);const q=s.m.position,d=Math.hypot(q.x-p.x,q.z-p.z);
if(!s.volta&&swing>.1&&d<3.8&&Math.abs(q.y-p.y-1.6)<2.6){s.volta=true;const o=s.dono.m.position;s.v.set(o.x-q.x,o.y+2.1-q.y,o.z-q.z).normalize().multiplyScalar(30);s.t=2;s.m.material.color.set(0x8fd8ff);faisca(q.x,q.y,q.z,8);sfx(700,.15)}
else if(!s.volta&&d<1.1&&Math.abs(q.y-p.y-1.5)<1.9){ferir(12);s.t=0}
else if(s.volta&&s.dono.hp>0&&q.distanceTo(V(s.dono.m.position.x,s.dono.m.position.y+2,s.dono.m.position.z))<1.8){hurt(s.dono,3+lv('forca'),1,true);s.dono.stun=1.5;s.t=0}
if(s.t<=0||q.y<H(q.x,q.z)){faisca(q.x,q.y,q.z,4,0xff8a30);s.m.visible=false}}
const luta=ancia.hp>0&&Math.hypot(p.x-arena.x,p.z-arena.z)<34;$('chefe').style.display=luta?'block':'none';if(luta)$('chefe').lastElementChild.firstElementChild.style.width=Math.max(0,ancia.hp/ancia.tipo.hp*100)+'%'}
// faíscas, barras de vida e tremor rodam a cada quadro
function animaCombate(dt){for(const m of faiscas){if(!m.visible)continue;const u=m.userData;u.t-=dt;u.v.y-=26*dt;m.position.addScaledVector(u.v,dt);m.scale.setScalar(Math.max(.1,u.t*3));if(u.t<=0)m.visible=false}
for(const f of foes){const b=f.barra,ver=mode==='play'&&f.m.visible&&f.hp>0&&f.hp<f.tipo.hp&&f!==ancia;b.g.visible=ver;if(ver){b.g.position.copy(f.m.position);b.g.position.y+=(f.tipo.alt||4.2*f.tipo.escala);b.vida.scale.set(2.08*f.hp/f.tipo.hp,.18,1)}}
if(treme>0){treme=Math.max(0,treme-dt*1.8);const f_=clock.elapsedTime,a_=treme*treme*1.3*opt.tremor;C.position.x+=(Math.sin(f_*61)+Math.sin(f_*37+2))*.5*a_;C.position.y+=(Math.sin(f_*53+1)+Math.sin(f_*29))*.5*a_}
if(mode!=='play'){$('chefe').style.display='none'}}
