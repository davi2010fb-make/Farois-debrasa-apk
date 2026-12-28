// Campos: vila, moinho, pomar e mirante (modelos do Blender em 04c e 04d)
const vilaMat=materialPBR({vertexColors:true,side:T.DoubleSide,emissive:0x0a0705});
const genteMat=materialPBR({vertexColors:true,side:T.DoubleSide,emissive:0x0c0806},{liso:true,recorta:false});
// o que acende e o que é metal em cada conjunto de modelos
const JANELA=[0xffd98a,.75],LAMPIAO=[0xffc861,1.1],POSTE=[0xffd070,1.1],RUNA=[0x8fd8ff,.9];
const LUZES={casaA:{luz:[JANELA,LAMPIAO]},casaB:{luz:[JANELA,LAMPIAO]},moinho:{luz:[JANELA]},poste:{luz:[POSTE]},torre:{},poco:{},barraca:{},pas:{ouro:[0xe6b04a]},
vespaCorpo:{luz:[[0xff5a3c,.5]]},escEscudo:{ouro:[0xe6b04a]},anciaCorpo:{luz:[RUNA,[0x8fd8ff,.9]]},anciaBraco:{ouro:[0xe6b04a]},menir:{luz:[RUNA]},cuspCabeca:{luz:[[0xffe08a,.7],[0xffb347,.9]]},escCorpo:{luz:[[0xffb347,.9]]},
portao:{luz:[RUNA]},raizCabeca:{luz:[RUNA]},raizCoracao:{},cogumelo:{}};
const geos={};
function geo(dados,nome,esc){return geos[nome]||(geos[nome]=(()=>{const bin=s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer},d=dados[nome],g=new T.BufferGeometry();
g.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(new Int16Array(bin(d[0])),v=>v/esc),3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(bin(d[1])),3,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(bin(d[2])),3,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin(d[3])),1));g.computeBoundingSphere();return marcar(g,LUZES[nome])})())}
function obra(par,nome,x=0,y=0,z=0,ry=0){const m=new T.Mesh(geo(VILA,nome,1500),vilaMat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;m.userData.fica=1;par.add(m);return m}
const solidos=[],escalaveis=[],macasChao=[];
const paraCentro=(x,z)=>Math.atan2(-x,-z);
function bloco(l,x,z,hw,hd,a,alt){solidos.push({x:l.x+x,z:l.z+z,hw,hd,a,top:l.y+alt})}
function colidir(p){for(const s of solidos){const dx=p.x-s.x,dz=p.z-s.z;if(Math.abs(dx)>10||Math.abs(dz)>10||p.y>s.top)continue;
const c=Math.cos(s.a),n=Math.sin(s.a),u=dx*c-dz*n,v=dx*n+dz*c;
if(s.hd===0){const d=Math.hypot(dx,dz),r=s.hw+.45;if(d<r&&d>.01){p.x=s.x+dx/d*r;p.z=s.z+dz/d*r}continue}
const eu=s.hw+.45-Math.abs(u),ev=s.hd+.45-Math.abs(v);if(eu<=0||ev<=0)continue;let nu=u,nv=v;if(eu<ev)nu=Math.sign(u||1)*(s.hw+.45);else nv=Math.sign(v||1)*(s.hd+.45);
p.x=s.x+nu*c+nv*n;p.z=s.z-nu*n+nv*c}}
const vilaL=MAPA[0],pomarL=MAPA[1],miraL=MAPA[2];let pas,bandeira;
{const l=vilaL,g=l.g;
for(const [n,x,z] of PLANTA){const a=n==='moinho'?0:paraCentro(x,z);obra(g,n,x,0,z,a);
if(n==='moinho')solidos.push({x:l.x+x,z:l.z+z,hw:4.7,hd:0,a:0,top:l.y+17});else bloco(l,x,z,n==='casaA'?4.6:5.3,n==='casaA'?4.1:3.9,a,n==='casaA'?9:10)}
pas=obra(g,'pas',-4,12.1,-26.3);
obra(g,'poco');solidos.push({x:l.x,z:l.z,hw:2,hd:0,a:0,top:l.y+1.3});
for(const [x,z] of[[11,-9],[-12,-8]]){const a=paraCentro(x,z);obra(g,'barraca',x,0,z,a);bloco(l,x,z,2.6,1.6,a,4.5)}
for(const [x,z] of[[8,9],[-9,8],[15,-1],[-16,0],[5,-14],[-9,-18]]){obra(g,'poste',x,0,z,paraCentro(x,z)-1.57);solidos.push({x:l.x+x,z:l.z+z,hw:.2,hd:0,a:0,top:l.y+4})}
for(const [x,z,r] of[[8,-31,0],[11.5,-27,1.7],[-15,-31,.8]]){obra(g,'feno',x,0,z,r);solidos.push({x:l.x+x,z:l.z+z,hw:1.6,hd:0,a:0,top:l.y+2.4})}
const n=62,cg=geo(VILA,'cerca',1500),im=new T.InstancedMesh(cg,vilaMat,n),o=new T.Object3D();let k=0;
for(let i=0;i<n;i++){const a=i*6.283/n;if(i%16<2)continue;o.position.set(Math.sin(a)*43.5+Math.cos(a)*2.2,0,Math.cos(a)*43.5-Math.sin(a)*2.2);o.rotation.y=a;o.updateMatrix();im.setMatrixAt(k++,o.matrix);bloco(l,Math.sin(a)*43.5,Math.cos(a)*43.5,2.2,.2,a,1.7)}
im.count=k;cg.boundingSphere=new T.Sphere(V(0,1,0),50);im.userData.fica=1;g.add(im)}
{const l=pomarL,g=l.g,mg=geo(VILA,'macieira',1500),ms=geo(VILA,'macas',1500),pos=[];
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=i*11+(j&1)*3,z=j*11;if(Math.hypot(x-9,z-9)<6||(i<-0&&j<-0))continue;pos.push([x,z])}
for(const G of[mg,ms]){const im=new T.InstancedMesh(G,vilaMat,pos.length),o=new T.Object3D();pos.forEach(([x,z],i)=>{o.position.set(x,H(l.x+x,l.z+z)-l.y,z);o.rotation.y=i*2.3;o.updateMatrix();im.setMatrixAt(i,o.matrix)});G.boundingSphere=new T.Sphere(V(0,4,0),45);im.castShadow=true;im.userData.fica=1;g.add(im)}
for(const [x,z] of pos)solidos.push({x:l.x+x,z:l.z+z,hw:.5,hd:0,a:0,top:l.y+5});
obra(g,'casaA',-19,0,-19,.78);bloco(l,-19,-19,4.6,4.1,.78,9);obra(g,'feno',-9,0,-24);solidos.push({x:l.x-9,z:l.z-24,hw:1.6,hd:0,a:0,top:l.y+2.4});
const red=new T.MeshLambertMaterial({color:0xe0402f,emissive:0x551008});
pos.filter((_,i)=>i%2===0).slice(0,8).forEach(([x,z])=>{const m=new T.Mesh(new T.SphereGeometry(.28,10,8),red);m.position.set(x+2.2,.3,z+1.4);m.userData.fica=1;g.add(m);macasChao.push({m,x:l.x+x+2.2,z:l.z+z+1.4,volta:0})})}
{const l=miraL,g=l.g;obra(g,'torre');escalaveis.push([l.x,l.z,3.35,l.y+13.55]);bandeira=obra(g,'bandeira',0,20.4,-1.6)}
// ---------- moradores ----------
let quest=0,perto_=null,conversa=null;
function morador(id,nome,x,z,falas,esc=1){const g=new T.Group();vilaL.g.add(g);g.position.set(x,0,z);g.scale.setScalar(esc);
const peca_=(par,p,px,py)=>{const h=new T.Group();h.position.set(px,py,0);par.add(h);const m=new T.Mesh(geo(MORADORES,id+p,4096),genteMat);m.castShadow=true;m.userData.fica=1;h.add(m);return h};
const corpo=new T.Group();g.add(corpo);peca_(corpo,'corpo',0,0);const cab=peca_(corpo,'cabeca',0,2.61);cab.scale.setScalar(.86);
return{nome,g,corpo,cab,pernas:[peca_(g,'pernaE',-.18,1.44),peca_(g,'pernaD',.18,1.44)],bracos:[peca_(corpo,'bracoE',-.48,2.35),peca_(corpo,'bracoD',.48,2.35)],falas,casa:[x,z],f:x}}
const MORA=[
morador('nilda','Dona Nilda',11,-5,()=>quest===0?['Você deve ser o guardião! Minhas maçãs ficaram todas no Pomar Velho.','Traga 5 maçãs para mim e eu separo um elixir e umas brasas para você.']:quest===1?inv.maca>=5?(inv.maca-=5,inv.elixir+=1,em+=25,quest=2,save(),['Maçãs fresquinhas! Aqui está o combinado: um elixir e 25 brasas.']):['Faltam maçãs: preciso de 5 e você tem '+inv.maca+'. Elas caem das árvores no Pomar Velho.']:['A feira voltou a ter cheiro de torta. Obrigada, guardião.']),
morador('bento','Seu Bento, o moleiro',-4,-23,()=>beacons.some(b=>b.lit)?['Vi a luz daqui de cima! As pás até giram mais leves.','Ainda faltam '+beacons.filter(b=>!b.lit).length+' faróis. Do alto de um farol aceso o vento leva você longe.']:['Meu moinho mói no escuro desde que os faróis apagaram.','Antes de subir num farol, vença as sentinelas em volta dele. Golpeie três vezes seguidas: o último bate mais forte.']),
morador('lia','Lia',5,5,()=>['Eu vi você correndo! Sabia que dá para escalar a torre do Mirante?','Sobe, pula lá de cima e aperta pulo de novo. A asa abre!'],.72),
morador('tome','Tomé',13,16,()=>['Cuidado com as galinhas, elas não gostam de gente apressada.','Aquelas pedras andando perto dos faróis? Esquive bem na hora do golpe e elas ficam tontas.']),
morador('cida','Vó Cida',-17,7,()=>(hp=maxHp(),st=maxSt(),['Senta um pouco, menino. Toma um caldo quente.','Pronto, corações cheios. Volte quando precisar.']))];
const galinhas=[...Array(6)].map((_,i)=>{const x=15+Math.sin(i*2.1)*4,z=18+Math.cos(i*3.3)*4,m=obra(vilaL.g,'galinha',x,0,z,i);return{m,casa:[x,z],t:i,alvo:[x,z]}});
function falar(){const n=perto_;if(!n||!on)return;const falas=n.falas();if(n===MORA[0]&&quest===0){quest=1;save()}on=false;conversa={n,falas,i:0};$('talk').style.display='none';mostrar();$('dlg').style.display='block'}
function mostrar(){const d=$('dlg').children;d[0].textContent=conversa.n.nome;d[1].textContent=conversa.falas[conversa.i];sfx(420+Math.random()*80,.07,'sine')}
function proxima(){if(!conversa)return;if(++conversa.i<conversa.falas.length){mostrar();return}fimConversa();if(mode==='play'){on=true;for(const k in keys)keys[k]=false}}
function fimConversa(){conversa=null;$('dlg').style.display='none';$('talk').style.display='none'}
$('dlg').onclick=proxima;$('talk').onclick=falar;
addEventListener('keydown',e=>{if(e.repeat)return;if(conversa&&(e.code==='Space'||e.code==='KeyE'||e.code==='Enter'))proxima();else if(e.code==='KeyE'&&mode==='play')falar()});
function vidaVila(dt,p){const t=clock.elapsedTime;
for(const a of macasChao){if(a.volta>0){if((a.volta-=dt)<=0)a.m.visible=true}else if(Math.hypot(p.x-a.x,p.z-a.z)<1.8){inv.maca++;a.m.visible=false;a.volta=90;toast('Maçã colhida: '+inv.maca)}}
perto_=null;let md=3.6;
if(vilaL.g.visible){for(const n of MORA){const d=Math.hypot(p.x-vilaL.x-n.g.position.x,p.z-vilaL.z-n.g.position.z);if(d<md){md=d;perto_=n}}}
$('talk').style.display=perto_&&on?'block':'none';if(perto_)$('talk').textContent='💬 Falar com '+perto_.nome.split(',')[0]}
// animação roda também durante as conversas e na tela de título
function animaVila(dt){const t=clock.elapsedTime,p=P.position;pas.rotation.z=t*.55;bandeira.rotation.y=Math.sin(t*1.7)*.35;
if(!vilaL.g.visible)return;const px=p.x-vilaL.x,pz=p.z-vilaL.z;
MORA.forEach((n,i)=>{const q=n.g.position,d=Math.hypot(px-q.x,pz-q.z);let andando=0,ry=n.g.rotation.y,alvo;
if(i===2&&d>5&&!conversa){const a=t*.55;const nx=Math.cos(a)*5.5,nz=Math.sin(a)*5.5;alvo=Math.atan2(nx-q.x,nz-q.z);q.x+=(nx-q.x)*Math.min(1,dt*2);q.z+=(nz-q.z)*Math.min(1,dt*2);andando=1}
else alvo=d<8?Math.atan2(px-q.x,pz-q.z):Math.atan2(-n.casa[0],-n.casa[1]);
n.g.rotation.y+=Math.atan2(Math.sin(alvo-ry),Math.cos(alvo-ry))*Math.min(1,dt*5);
const s=Math.sin(t*9)*andando,fala=conversa&&conversa.n===n;
n.pernas[0].rotation.x=s*.6;n.pernas[1].rotation.x=-s*.6;n.corpo.position.y=Math.sin(t*2+i)*.018+Math.abs(s)*.08;
n.bracos[0].rotation.x=-s*.6+Math.sin(t*1.6+i)*.05;n.bracos[0].rotation.z=-.08;
n.bracos[1].rotation.x=fala?-.9+Math.sin(t*5)*.25:s*.6+Math.sin(t*1.3+i)*.05;n.bracos[1].rotation.z=!fala&&d<8&&d>3.6&&i!==2&&(t+i*3)%9<1.6?2.5+Math.sin(t*12)*.25:.08;
n.cab.rotation.x=fala?Math.sin(t*6)*.07:0;n.cab.rotation.z=Math.sin(t*.8+i*2)*.04});
for(const h of galinhas){const q=h.m.position,d=Math.hypot(px-q.x,pz-q.z);if((h.t-=dt)<0||d<3){h.t=2+Math.random()*3;h.alvo=d<3?[q.x+(q.x-px)*2,q.z+(q.z-pz)*2]:[h.casa[0]+Math.random()*5-2.5,h.casa[1]+Math.random()*5-2.5]}
const dx=h.alvo[0]-q.x,dz=h.alvo[1]-q.z,l=Math.hypot(dx,dz),v=d<3?5:1.1;if(l>.2){q.x+=dx/l*v*dt;q.z+=dz/l*v*dt;h.m.rotation.y=Math.atan2(dx,dz);h.m.rotation.x=0;q.y=Math.abs(Math.sin(t*14+h.t))*.1}else{q.y=0;h.m.rotation.x=Math.max(0,Math.sin(t*5+h.casa[0]))*.6}
const r=Math.hypot(q.x-15,q.z-18);if(r>9){q.x=15+(q.x-15)/r*9;q.z=18+(q.z-18)/r*9}}}
