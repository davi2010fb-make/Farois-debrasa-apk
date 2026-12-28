// ===== arco, bombas, coleta, pesca, fogueiras, amuletos, postos e inimigos novos =====
Object.assign(LUZES,{eqAmuleto:{luz:[[0x8fd8ff,.9]],ouro:OURO_},eqOmbro:{ouro:OURO_},eqCostas:{ouro:OURO_},colMinerio:{luz:[[0x7fd8ff,.6]]},rochaRachada:{luz:[[0xffb347,.7]]},besouroCorpo:{luz:[[0xff6a20,.9],[0xffd166,.8]]},arqCorpo:{luz:[[0xff6a20,.9]]},colCorpo:{luz:[[0xff6a20,.9]]},flecha:{luz:[[0xffb347,.9]]}});
[0xffd166,0xa4d44a,0xe6b04a,0x8fd8ff,0xbfff70,0xff6a20].forEach((c,i)=>{LUZES['torre'+i]={luz:[[c,.9]],ouro:OURO_};LUZES['santuario'+i]={luz:[[c,.9]],ouro:OURO_}});
function peca6(par,nome,x=0,y=0,z=0,ry=0,mat=vilaMat){const m=new T.Mesh(geo(NOVOSD,nome,500),mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=true;m.userData.fica=1;par.add(m);return m}
const pertoMat=materialPBR({vertexColors:true,side:T.DoubleSide,emissive:0x0c0806},{recorta:false,liso:true});
// ---------- equipamento visível no herói ----------
peca6(rig,'eqCostas',0,0,0,0,pertoMat);peca6(rig,'eqOmbro',0,0,0,0,pertoMat);const amuletoVis=peca6(rig,'eqAmuleto',0,0,0,0,pertoMat);amuletoVis.visible=false;
const arcoVis=peca6(arms[0].userData.knee,'arcoMao',0,-.62,.12,0,pertoMat);arcoVis.visible=false;
Object.assign(P_,{atira:po({ry:.55,rx:.02,la:[-1.55,.05,-.05],ra:[-1.45,.55,-2.25],c:[0,-.5],le:[-.25,.1],ld:[.2,.05],s:.5}),
armaB:po({rx:-.2,ry:-.4,ra:[-3,.35,-.9],la:[-1.2,.3,-.4],le:[-.4,.4],ld:[.25,.2]}),soltaB:po({rx:.3,ry:.4,ra:[-.9,.1,-.1],la:[.3,.4,-.4],le:[-.6,.5],ld:[.35,.3]}),
vara:po({rx:.08,la:[-1,.05,-.9],ra:[-1.15,.05,-.6],c:[.2,0]}),puxa:po({rx:-.25,la:[-1.9,.1,-1.1],ra:[-2.1,.1,-.8],c:[-.2,0],le:[-.35,.4],ld:[.25,.2]})});
PACOTE.atirar={d:.55,k:[[0,'atira'],[.3,'atira'],[.55,'parado']]};PACOTE.arremessar={d:.6,k:[[0,'armaB'],[.22,'soltaB'],[.6,'parado']]};PACOTE.pescar={d:30,k:[[0,'parado'],[.5,'vara'],[30,'vara']]};PACOTE.fisgar={d:1.1,k:[[0,'vara'],[.3,'puxa'],[.8,'puxa'],[1.1,'parado']]};
// ---------- amuletos ----------
const AMULETOS={folego:['🍃','Amuleto do Vento','O fôlego gasta bem menos.'],brasa:['🔥','Amuleto da Brasa','Golpes, flechas e bombas causam mais dano.'],casca:['🪨','Amuleto da Casca','Você recebe menos dano.'],sorte:['🍀','Amuleto da Sorte','Colhe e ganha o dobro de materiais.']};
let amuletos=[],equip=null,abertos=new Set,caldoT=0,stAntes=0;
function equipar(k){equip=equip===k?null:k;amuletoVis.visible=!!equip;save()}
const ganha=(k,n)=>{inv[k]=(inv[k]||0)+n*(equip==='sorte'?2:1)};
// ---------- flechas e bombas ----------
const flechas=[...Array(8)].map(()=>{const g=new T.Group();peca6(g,'flecha',0,0,0,0,pertoMat);g.visible=false;S.add(g);return{g,v:V(0,0,0),t:0,alvo:null}});
const bombas=[...Array(4)].map(()=>{const g=new T.Group();peca6(g,'bomba',0,0,0,0,pertoMat);g.visible=false;S.add(g);return{g,v:V(0,0,0),t:0}});
let tArco=0,tBomba=0;
const alvoDe=(alcance,abertura)=>{if(lock)return lock;let m=null,md=alcance;for(const f of foes){if(f.hp<=0)continue;const dx=f.m.position.x-P.position.x,dz=f.m.position.z-P.position.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,dz)-(Math.atan2(-Math.sin(yaw),-Math.cos(yaw)));if(d<md&&Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<abertura){md=d;m=f}}return m};
const meio=f=>f.m.position.y+f.tipo.alt*f.tipo.escala*.45;
function atirar(){if(!on||mode!=='play'||tArco>0||climb||pesca)return;if(!(inv.flecha>0))return toast('Sem flechas. Faça mais numa fogueira');const s=flechas.find(s=>!s.g.visible);if(!s)return;
tArco=.55;inv.flecha--;const f=alvoDe(45,.6);P.rotation.y=f?Math.atan2(f.m.position.x-P.position.x,f.m.position.z-P.position.z):yaw+3.1416;faz('atirar');
s.alvo=f;s.g.position.set(P.position.x+Math.sin(P.rotation.y),P.position.y+2.3,P.position.z+Math.cos(P.rotation.y));
if(f)s.v.set(f.m.position.x-s.g.position.x,meio(f)-s.g.position.y,f.m.position.z-s.g.position.z).normalize().multiplyScalar(48);else s.v.set(Math.sin(P.rotation.y)*48,(.35-pitch)*18,Math.cos(P.rotation.y)*48);
s.t=1.4;s.g.visible=true;sfx(520,.09,'triangle')}
function lancarBomba(){if(!on||mode!=='play'||tBomba>0||climb||pesca)return;if(!(inv.bomba>0))return toast('Sem bombas. Faça mais numa fogueira');const s=bombas.find(s=>!s.g.visible);if(!s)return;
tBomba=1;inv.bomba--;const f=alvoDe(22,.7);const a=f?Math.atan2(f.m.position.x-P.position.x,f.m.position.z-P.position.z):yaw+3.1416;P.rotation.y=a;faz('arremessar');
const d=f?Math.min(22,Math.hypot(f.m.position.x-P.position.x,f.m.position.z-P.position.z)):11;s.g.position.set(P.position.x,P.position.y+2.8,P.position.z);s.v.set(Math.sin(a)*d/.9,9,Math.cos(a)*d/.9);s.t=1.25;s.g.visible=true;sfx(200,.15,'sine')}
function explode(q){puff(q,22);faisca(q.x,q.y+1,q.z,36,0xff8a30);sfx(52,.8,'sawtooth');treme=Math.max(treme,.5);
for(const f of foes)if(f.hp>0&&Math.hypot(q.x-f.m.position.x,q.z-f.m.position.z)<7&&Math.abs(q.y-f.m.position.y)<6)hurt(f,4+lv('forca'),5,true);
if(Math.hypot(q.x-P.position.x,q.z-P.position.z)<3.5)ferir(8);
for(const r of rochas)if(!abertos.has(r.id)&&Math.hypot(q.x-r.x,q.z-r.z)<6.5){abertos.add(r.id);ganha('flecha',8);ganha('bomba',1);ganha('minerio',2);em+=8;toast('Colhido: tesouro da rocha (flechas, bomba, minério e brasas)');save()}}
// ---------- coleta ----------
const COLETA={flor:['colFlor','Flor de brasa'],cogumelo:['colCogumelo','Cogumelo'],minerio:['colMinerio','Minério azul']};
const nos=[];
// brilho que flutua sobre o que dá para colher
const brilho=cor=>{const s=new T.Sprite(new T.SpriteMaterial({map:bola,color:cor,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));s.scale.setScalar(1.1);S.add(s);return s};
const limpa=(x,z)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)LIMPO.add((Math.round(x/1.3)+a)+','+(Math.round(z/1.3)+b))};
const BRILHO_DE={flor:0xff9a3a,cogumelo:0xff6a5a,minerio:0x5ac8ff};
// o item colhido voa até o herói
const voos=[...Array(5)].map(()=>{const s=brilho(0xffffff);s.visible=false;return{s,t:1,de:V(0,0,0)}});let vv=0;
function voa(x,y,z,cor){const v=voos[vv++%5];v.de.set(x,y,z);v.t=0;v.s.material.color.setHex(cor);v.s.visible=true}
function semeia(x,z,tipos,n,r,seed){for(let i=0;i<n;i++){const a=seed+i*2.4,q=r*(.75+hash(i,seed|0)*.35),px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q,y=H(px,pz);if(y<.3)continue;const tipo=tipos[i%tipos.length],m=peca6(S,COLETA[tipo][0],px,y-.05,pz,a,pertoMat);m.scale.setScalar(2.1);limpa(px,pz);nos.push({x:px,z:pz,y,tipo,m,luz:brilho(BRILHO_DE[tipo]),volta:0})}}
const DO_BIOMA=[['flor','cogumelo'],['cogumelo','flor'],['minerio','flor'],['minerio'],['cogumelo','flor'],['minerio']];
MAPA.forEach((l,i)=>semeia(l.x,l.z,DO_BIOMA[l.b],5,Math.min(34,l.raio*.8),i*1.7));
const talo=new T.MeshLambertMaterial({color:0x5a3a1e}),folha=new T.MeshLambertMaterial({color:0x4f9a3a,side:T.DoubleSide});
for(const a of macasChao){a.m.scale.set(1.35,1.25,1.35);const c=new T.Mesh(new T.CylinderGeometry(.025,.035,.2,5),talo);c.position.y=.32;c.rotation.z=.25;const f=new T.Mesh(new T.CircleGeometry(.12,8),folha);f.scale.y=.5;f.position.set(.11,.34,0);f.rotation.z=.6;a.m.add(c,f);a.m.position.y=.42;limpa(a.x,a.z);a.luz=brilho(0xff5a4a)}
// ---------- postos: acampamentos e santuários de cada bioma ----------
const fogueiras=[],rochas=[],santuarios=[],grupos=[];
const solido=(x,z,hw,hd,a,top)=>solidos.push({x,z,hw,hd,a,top});
function predio(g,p,nome,dx,dz,ry=0,col){const x=p.x+dx,z=p.z+dz,y=H(x,z),dados=[OBRAD,BREJOD,VILA].find(d=>d[nome]);if(!dados)return;
if(dados===VILA)obra(g,nome,dx,y-p.y,dz,ry);else{const m=new T.Mesh(geo(dados,nome,500),vilaMat);m.position.set(dx,y-p.y,dz);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;m.userData.fica=1;g.add(m)}
if(col)solido(x,z,col[0],col[1],ry,y+col[2])}
function fogueira(g,p,dx,dz){predio(g,p,'fogueira',dx,dz,0,[1.3,0,.6]);fogueiras.push({x:p.x+dx,z:p.z+dz,y:H(p.x+dx,p.z+dz)})}
function torre(g,p,dx,dz){const x=p.x+dx,z=p.z+dz,y=H(x,z);peca6(g,'torre'+p.b,dx,y-p.y,dz);escalaveis.push([x,z,2.3,y+7.45]);plataformas.push({x,z,r:2.2,top:y+7.45})}
const CASAS=[ // o que cada bioma monta em volta da fogueira: [peça, x, z, giro, colisão]
[['casaA',-13,-6,1.2,[4.4,4,9]],['casaB',13,-7,-1.2,[5,3.8,10]],['barraca',9,9,-2.3,[2.4,1.5,4.5]],['feno',-10,9,0,[1.6,0,2.4]],['poste',-4,7,0]],
[['cabana',-13,-5,1.571,[4.2,3.4,8]],['tendaA',12,-5,-1.571,[2.6,2,4]],['lenha',-9,9,.4,[2.2,1,2.2]],['totem',8,9,3.6,[.8,0,4]],['lampiaoB',-4,8,0]],
[['tendaA',-11,-3,1.571,[2.6,2,4]],['tendaB',11,-3,-1.571,[2.6,2,4]],['tendaB',-6,-12,.6,[2.6,2,4]],['jarros',7,9,0,[1,0,1.6]],['jarros',-9,8,2,[1,0,1.6]]],
[['cabana',0,-14,0,[4.2,3.4,8]],['tendaNeve',-12,0,1.571,[2.2,2.4,3]],['tendaNeve',12,0,-1.571,[2.2,2.4,3]],['lenha',-8,10,0,[2.2,1,2.2]],['menirGelo',9,10,3.14,[1,0,5.6]]],
[['palafita',-13,-6,1.2],['totem',11,-6,-1,[.8,0,4]],['lampiaoB',9,8,0],['lampiaoB',-9,8,0],['lenha',8,-12,.8,[2.2,1,2.2]]],
[['muralha',0,-15,0,[4.2,1,8]],['tendaB',-12,-3,1.571,[2.6,2,4]],['tendaA',12,-3,-1.571,[2.6,2,4]],['piraCinza',-7,9,0,[1.4,0,4.2]],['piraCinza',7,9,0,[1.4,0,4.2]]]];
const DOM={1:'sorte',2:'casca',3:'folego',5:'brasa'};
const bauAm=[];
POSTOS.forEach((p,id)=>{const g=new T.Group();g.position.set(p.x,p.y,p.z);S.add(g);grupos.push({g,p});
if(!p.k){fogueira(g,p,0,0);torre(g,p,13,8);for(const c of CASAS[p.b])predio(g,p,...c);
const rx=p.x-15,rz=p.z+12,ry=H(rx,rz),m=peca6(g,'rochaRachada',-15,ry-p.y-.2,12);rochas.push({id:'r'+id,x:rx,z:rz,m});semeia(p.x,p.z,DO_BIOMA[p.b],3,19,id)}
else{const y=H(p.x,p.z);peca6(g,'santuario'+p.b,0,y-p.y,0);for(const[r,h]of[[5,.15],[4.1,.45],[3.2,.75]])plataformas.push({x:p.x,z:p.z,r,top:y+h});
for(const sx of[-1,1])for(const sz of[-1,1])solido(p.x+sx*2.3,p.z+sz*2.3,.45,0,0,y+5);fogueira(g,p,0,11);semeia(p.x,p.z,DO_BIOMA[p.b],4,13,id*3);santuarios.push({id:'s'+id,p,x:p.x,z:p.z,am:DOM[p.b]})}});
// uma fogueira na vila, para aprender a cozinhar logo no começo
{const x=vilaL.x-7,z=vilaL.z+15,y=H(x,z);peca5(S,'fogueira',x,y,z);solido(x,z,1.3,0,0,y+.6);fogueiras.push({x,z,y})}
// ---------- cozinha ----------
const RECEITAS=[['torta','🥧','Torta de maçã','Enche toda a vida.',{maca:3},1],['ensopado','🍲','Ensopado do guardião','Enche a vida e protege por 60 s.',{cogumelo:2,peixe:1},1],
['elixir','🧪','Elixir de Brasa','30 s de fôlego sem fim e golpes fortes.',{flor:3,cogumelo:1},1],['bomba','💣','Bombas (2)','Explodem rochas rachadas e inimigos.',{minerio:2,flor:1},2],['flecha','🏹','Flechas (8)','Para o arco.',{minerio:1,flor:1},8]];
const NOMES_ITEM={maca:['maçã','maçãs'],cogumelo:['cogumelo','cogumelos'],peixe:['peixe','peixes'],flor:['flor','flores'],minerio:['minério','minérios']};
const tem=c=>Object.entries(c).every(([k,n])=>(inv[k]||0)>=n);
function cozinhar(foco){menu('Fogueira','Vida e fôlego recuperados, jogo salvo. O que vai preparar?',[...RECEITAS.map(([k,ic,nome,desc,custo,n],i)=>cartao(ic,nome,inv[k]||0,desc+' Pede '+Object.entries(custo).map(([a,q])=>`${q} ${NOMES_ITEM[a][q>1?1:0]} (tem ${inv[a]||0})`).join(' e ')+'.',tem(custo)?'Preparar':'Faltam ingredientes',()=>{if(tem(custo)){for(const[a,q]of Object.entries(custo))inv[a]-=q;inv[k]=(inv[k]||0)+n;save();sfx(523,.3,'sine')}cozinhar(i)})),['Voltar',()=>{play()}]],{largo:true,classe:'cartoes',foco})}
function descansar(){hp=maxHp();st=maxSt();tired=false;save();cozinhar()}
// ---------- pesca ----------
let pesca=null;const boia=new T.Mesh(new T.SphereGeometry(.22,8,6),new T.MeshBasicMaterial({color:0xff4a3a}));boia.visible=false;S.add(boia);
function aguaPerto(){const p=P.position;if(p.y>H(p.x,p.z)+.6||p.y>3)return null;for(const d of[4,6,8])for(const a of[P.rotation.y,P.rotation.y+.7,P.rotation.y-.7]){const x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(H(x,z)<-.9)return{x,z,a}}return null}
function pescar(){const w=aguaPerto();if(!w)return;P.rotation.y=w.a;pesca={...w,t:2+Math.random()*4,fisga:0,de:P.position.clone()};boia.position.set(w.x,-.75,w.z);boia.visible=true;faz('pescar');sfx(300,.2,'sine')}
function puxar(){if(!pesca)return;if(pesca.fisga>0){ganha('peixe',1);toast('Colhido: um peixe! ('+inv.peixe+')');faz('fisgar');faisca(pesca.x,0,pesca.z,14,0x8fd8ff)}else{toast('Puxou cedo demais');ato=null}pesca=null;boia.visible=false}
// ---------- botão do que dá para fazer aqui ----------
let contexto=null;
function achaContexto(){const p=P.position;if(!on||mode!=='play'||perto_||conversa)return null;
if(pesca)return{t:pesca.fisga>0?'❗ PUXE!':'🎣 Puxar a linha',f:puxar};
if(fogueiras.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<3.6&&Math.abs(p.y-q.y)<3))return{t:'🔥 Descansar e cozinhar',f:descansar};
const s=santuarios.find(q=>q.am&&!amuletos.includes(q.am)&&Math.hypot(p.x-q.x,p.z-q.z)<3.6);if(s)return{t:'✨ Pegar o amuleto',f:()=>{amuletos.push(s.am);equip=s.am;amuletoVis.visible=true;save();faz('abrirBau');faisca(s.x,p.y+3,s.z,40,0xffd98a);toast('Missão concluída: '+AMULETOS[s.am][1]+' equipado')}};
return aguaPerto()?{t:'🎣 Pescar',f:pescar}:null}
$('acao').onclick=()=>{audio();if(contexto)contexto.f()};
addEventListener('keydown',e=>{if(e.repeat||mode!=='play'||!on||shot)return;if(eh(e,'arco'))atirar();if(eh(e,'bomba'))lancarBomba();if(eh(e,'falar')&&contexto&&!perto_&&!conversa)contexto.f()});
$('arco').onpointerdown=atirar;$('bombaB').onpointerdown=lancarBomba;
// ---------- inimigos novos ----------
Object.assign(TIPOS,{besouro:{hp:2,v:7.5,dano:18,escala:1,brasas:4,alt:2.2},arqueiro:{hp:4,v:4.2,dano:9,escala:1.05,brasas:6,alt:3.8},colosso:{hp:20,v:2.6,dano:26,escala:1.2,brasas:30,alt:5.6}});
const iaBesouro=(f,dt,d,p)=>{const q=f.m.position,u=f.partes;let anda=false;
if(f.wind>0){f.wind-=dt;u.corpo.scale.setScalar(1+Math.abs(Math.sin(f.wind*28))*.22);if(f.wind<=0){explode(V(q.x,q.y,q.z));if(d<4.5)ferir(f.tipo.dano);f.hp=0;f.die=.7}return}
if(f.stun>0){u.corpo.rotation.z=2.6;return}u.corpo.rotation.z=0;u.corpo.scale.setScalar(1);
const alvo=d<28?p:f.home,dx=alvo.x-q.x,dz=alvo.z-q.z,td=Math.hypot(dx,dz);if(td>1.5){olhaPara(f,alvo.x,alvo.z,dt,5);q.x+=dx/td*f.tipo.v*(alvo===p?1:.4)*dt;q.z+=dz/td*f.tipo.v*(alvo===p?1:.4)*dt;anda=true}
q.y=H(q.x,q.z);if(d<3.2&&Math.abs(p.y-q.y)<3){f.wind=.85;sfx(880,.2,'square')}
u.pernas.forEach((l,i)=>l.rotation.y=(i%2?1:-1)*(anda?Math.sin(f.t*18+i*2)*.45:0));u.corpo.position.y=.9+(anda?Math.abs(Math.sin(f.t*18))*.1:0)};
const iaArqueiro=(f,dt,d,p)=>{const q=f.m.position,u=f.partes;let anda=false;
if(d<36){olhaPara(f,p.x,p.z,dt,5);const dx=(p.x-q.x)/(d||1),dz=(p.z-q.z)/(d||1);let mx=0,mz=0;
if(!(f.stun>0)){if(d<10){mx=-dx;mz=-dz}else if(d>21){mx=dx;mz=dz}else{const l=Math.sin(f.t*.7)>0?1:-1;mx=-dz*l*.6;mz=dx*l*.6}
if(!(f.wind>0)){q.x+=mx*f.tipo.v*dt;q.z+=mz*f.tipo.v*dt;anda=true}
if(f.cool<=0&&!(f.wind>0)){f.wind=.85;f.vez=(f.vez||0)+1}if(f.wind>0&&(f.wind-=dt)<=0){atira(f,p);f.cool=f.vez%3===0?.35:2.1}}}
q.y=H(q.x,q.z);const puxando=f.wind>0;u.arco.rotation.x=puxando?0:.5;u.bracoE.rotation.x=puxando?-1.55:-.3;u.bracoD.rotation.x=puxando?-1.3:0;u.arco.position.z=puxando?.95:.45;u.arco.position.y=puxando?2.45:1.6;
u.pernas.forEach((l,i)=>l.rotation.x=anda?Math.sin(f.t*9+i*3.14)*.5:0);f.body.rotation.x=f.stun>0?.4:0};
const iaColosso=(f,dt,d,p)=>{const q=f.m.position,u=f.partes,luta=Math.hypot(p.x-f.home.x,p.z-f.home.z)<32,alvo=f.stun>0?q:luta?p:f.home,td=Math.hypot(alvo.x-q.x,alvo.z-q.z);let anda=false;
if(f.wind>0){f.wind-=dt;if(f.wind<=0){solta(f);f.cool=2.4}}else{if(td>.5)olhaPara(f,alvo.x,alvo.z,dt,2.4);if(td>4.5&&!(f.stun>0)){q.x+=(alvo.x-q.x)/td*f.tipo.v*dt;q.z+=(alvo.z-q.z)/td*f.tipo.v*dt;anda=true}if(luta&&d<9&&f.cool<=0&&!(f.stun>0)){f.wind=1.2;sfx(80,.6,'square')}}
q.y=H(q.x,q.z);const sobe=f.wind>0?-2.8*Math.min(1,(1.2-f.wind)/.9):f.cool>1.8?.4:null;
u.bracos.forEach((a,i)=>a.rotation.x+=((sobe??(anda?Math.sin(f.t*4+i*3.14)*.35:0))-a.rotation.x)*Math.min(1,dt*(f.cool>1.8?18:6)));u.pernas.forEach((l,i)=>l.rotation.x=anda?Math.sin(f.t*4+i*3.14)*.4:0)};
const MONTA2={besouro:b=>{const corpo=junta(b,0,.9,0);peca6(corpo,'besouroCorpo',0,-.9,0,0,bichoMat);const pernas=[];for(const s of[-1,1])for(const z of[.5,0,-.55]){const j=junta(b,s*.5,.75,z),m=peca6(j,'besouroPerna',0,0,0,0,bichoMat);m.scale.x=s;pernas.push(j)}return{corpo,pernas}},
arqueiro:b=>{peca6(b,'arqCorpo',0,0,0,0,bichoMat);const bracoE=junta(b,.42,2.55,0),bracoD=junta(b,-.42,2.55,0);peca6(bracoE,'arqBraco',0,0,0,0,bichoMat);peca6(bracoD,'arqBraco',0,0,0,0,bichoMat);const arco=junta(b,.42,1.6,.45);peca6(arco,'arqArco',0,0,0,0,bichoMat);return{bracoE,bracoD,arco,pernas:[-.2,.2].map(x=>{const j=junta(b,x,1.3,0);peca6(j,'arqPerna',0,0,0,0,bichoMat);return j})}},
colosso:b=>{peca6(b,'colCorpo',0,0,0,0,bichoMat);return{bracos:[-1,1].map(s=>{const a=junta(b,s*1.95,3.7,0);peca6(a,'colBraco',0,0,0,0,bichoMat);return a}),pernas:[-.65,.65].map(x=>{const j=junta(b,x,1.55,0);peca6(j,'colPerna',0,0,0,0,bichoMat);return j})}}};
const IA2={besouro:iaBesouro,arqueiro:iaArqueiro,colosso:iaColosso};
function nasce(nome,x,z){const f=novoFoe(nome,x,z,MONTA2[nome],IA2[nome]);f.barra=barraVida();return f}
POSTOS.forEach(p=>{if(p.k){nasce('colosso',p.x,p.z-13);nasce('arqueiro',p.x-13,p.z-2);nasce('arqueiro',p.x+13,p.z-2)}else if(p.b){nasce('besouro',p.x-6,p.z+34);nasce('besouro',p.x+7,p.z+38);nasce('arqueiro',p.x+24,p.z-18)}});
// sentinelas rubras: uma por farol, mais fortes e com prêmio melhor
{const vermelho=new T.Color(0xd0402a);for(let b=0;b<5;b++){const f=foes.find(f=>f.b===b&&f.nome==='sentinela');if(!f)continue;f.elite=true;f.tipo={...f.tipo,hp:f.tipo.hp*2+2,dano:f.tipo.dano+6,brasas:f.tipo.brasas*4,escala:f.tipo.escala*1.22};f.hp=f.tipo.hp;f.m.scale.multiplyScalar(1.22);
f.body.traverse(o=>{if(o.material&&o.material.color){o.material=o.material.clone();o.material.color.lerp(vermelho,.55)}})}}
// ---------- quadro a quadro ----------
function mecanicas(dt,p){tArco-=dt;tBomba-=dt;caldoT-=dt;
if(equip==='folego'&&st<stAntes)st+=(stAntes-st)*.45;stAntes=st;
arcoVis.visible=!!ato&&ato.nome==='atirar';
for(const s of flechas){if(!s.g.visible)continue;const g=s.g.position;s.t-=dt;if(s.alvo&&s.alvo.hp>0){const d=V(s.alvo.m.position.x-g.x,meio(s.alvo)-g.y,s.alvo.m.position.z-g.z).normalize().multiplyScalar(48);s.v.lerp(d,Math.min(1,dt*8))}else s.v.y-=9*dt;
g.addScaledVector(s.v,dt);s.g.rotation.set(-Math.atan2(s.v.y,Math.hypot(s.v.x,s.v.z)),Math.atan2(s.v.x,s.v.z),0,'YXZ');
for(const f of foes){if(f.hp<=0)continue;const q=f.m.position;if(Math.hypot(g.x-q.x,g.z-q.z)<1.1+f.tipo.escala*(f.nome==='colosso'||f.nome==='ancia'?1.8:.5)&&g.y>q.y-.5&&g.y<q.y+f.tipo.alt*f.tipo.escala+.8){hurt(f,2+lv('forca'),1.2);s.t=0;break}}
if(s.t<=0||g.y<H(g.x,g.z))s.g.visible=false}
for(const s of bombas){if(!s.g.visible)continue;const g=s.g.position;s.t-=dt;s.v.y-=22*dt;g.addScaledVector(s.v,dt);const chao_=Math.max(H(g.x,g.z),-.8)+.34;if(g.y<chao_){g.y=chao_;s.v.y=Math.abs(s.v.y)*.3;s.v.x*=.5;s.v.z*=.5}s.g.rotation.x+=dt*7;s.g.scale.setScalar(s.t<.5&&Math.sin(s.t*40)>0?1.3:1);if(s.t<=0){s.g.visible=false;explode(g.clone())}}
for(const v of voos){if(!v.s.visible)continue;v.t+=dt*3;const k=Math.min(1,v.t);v.s.position.set(v.de.x+(p.x-v.de.x)*k,v.de.y+(p.y+2.2-v.de.y)*k+Math.sin(k*3.14)*1.6,v.de.z+(p.z-v.de.z)*k);v.s.scale.setScalar(1.2-k*.7);if(k>=1)v.s.visible=false}
for(const n of nos){const d=Math.hypot(p.x-n.x,p.z-n.z);if(n.volta>0){n.volta-=dt;n.m.visible=n.luz.visible=false;continue}n.m.visible=n.luz.visible=d<130;if(d<130){const k=Math.sin(time*3+n.x);n.luz.position.set(n.x,n.y+1.25+k*.18,n.z);n.luz.scale.setScalar(.8+k*.18)}if(d<1.9&&Math.abs(p.y-n.y)<2.5){ganha(n.tipo,1);n.volta=150;n.m.visible=n.luz.visible=false;voa(n.x,n.y+1,n.z,BRILHO_DE[n.tipo]);sfx(n.tipo==='minerio'?880:660,.09,'sine');faisca(n.x,n.y+.6,n.z,8,0xffd98a);toast(`Colhido: ${COLETA[n.tipo][1]} (${inv[n.tipo]})`)}}
for(const a of macasChao){const v=a.m.visible&&Math.hypot(p.x-a.x,p.z-a.z)<130;a.luz.visible=v;if(v)a.luz.position.set(a.x,H(a.x,a.z)+1.3+Math.sin(time*3+a.z)*.18,a.z)}
for(const r of rochas)r.m.visible=!abertos.has(r.id);
for(const g of grupos)g.g.visible=Math.hypot(p.x-g.p.x,p.z-g.p.z)<[330,480,640][opt.detail];
for(const g of grupos)if(!abertos.has('p'+g.p.id)&&Math.hypot(p.x-g.p.x,p.z-g.p.z)<28){abertos.add('p'+g.p.id);cartaz(g.p.nome,g.p.k?'SANTUÁRIO DESCOBERTO':'ACAMPAMENTO DESCOBERTO')}
for(const f of foes){f.alerta-=dt;if(f.hp>0){f.pago=false}else if(!f.pago&&f.die>0){f.pago=true;ganha('minerio',f.elite||f.nome==='colosso'?3:Math.random()<.5?1:0);ganha('flecha',f.elite||f.nome==='colosso'?6:2);if(f.elite||f.nome==='colosso')ganha('bomba',1)}}
if(pesca){if(Math.hypot(p.x-pesca.de.x,p.z-pesca.de.z)>.8||!ato){pesca=null;boia.visible=false}else{if(pesca.fisga>0){pesca.fisga-=dt;boia.position.y=-1.1+Math.sin(time*30)*.1;if(pesca.fisga<=0){toast('O peixe escapou');pesca.t=2+Math.random()*3}}else{boia.position.y=-.75+Math.sin(time*3)*.06;if((pesca.t-=dt)<=0){pesca.fisga=1.1;sfx(700,.12,'sine')}}}}
contexto=achaContexto();const b=$('acao');b.style.display=contexto?'block':'none';if(contexto&&b.textContent!==contexto.t)b.textContent=contexto.t;
$('arco').innerHTML='<big>🏹</big>'+(inv.flecha||0);$('bombaB').innerHTML='<big>💣</big>'+(inv.bomba||0)}
