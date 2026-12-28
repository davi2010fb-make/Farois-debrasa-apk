// Mata: Árvore-Mãe, gancho, clareira dos cogumelos, ruínas e o Guardião das Raízes
const arvoreL=MAPA[3],clarL=MAPA[4],ruinaL=MAPA[5];
let mata={g:0,c:[0,0,0],r:0,b:0,i:0},puxa=null,alvoG=null;
const ancoras=[],plataformas=[],pulos=[];
function peca3(par,nome,x=0,y=0,z=0,ry=0){const m=new T.Mesh(geo(MATAD,nome,500),vilaMat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=true;m.userData.fica=1;par.add(m);return m}
const anelG=new T.TorusGeometry(.75,.14,8,20),luzG=new T.MeshBasicMaterial({color:0x8fd8ff}),luzA=new T.MeshBasicMaterial({color:0xffd23f});
function ancora(x,y,z){const m=new T.Mesh(anelG,luzG);m.position.set(x,y,z);S.add(m);const a={x,y,z,m,ativa:true};ancoras.push(a);return a}
// ---- Árvore-Mãe ----
{const l=arvoreL,g=l.g;peca3(g,'arvore');solidos.push({x:l.x,z:l.z,hw:5.7,hd:0,a:0,top:l.y+38});
[[0,10],[2.3,18],[4.4,27]].forEach(([q,h])=>{plataformas.push({x:l.x+Math.sin(q)*10.5,z:l.z+Math.cos(q)*10.5,r:4.1,top:l.y+h});ancora(l.x+Math.sin(q)*13.6,l.y+h+3.2,l.z+Math.cos(q)*13.6)});}
const bauG=(()=>{const l=arvoreL,x=l.x-14,z=l.z+14,g=new T.Group();g.position.set(x,H(x,z),z);S.add(g);add(g,box(2.4,1.3,1.7),0x5a3b28,0,.65,0);const tampa=add(g,box(2.5,.5,1.8),0x8fd8ff,0,1.55,0);tampa.userData.fica=1;tampa.material.emissive.set(0x1a5a80);return{g,tampa,x,z}})();
const premio=new T.Mesh(new T.OctahedronGeometry(.8),new T.MeshBasicMaterial({color:0x6ee04a}));S.add(premio);premio.position.set(arvoreL.x+Math.sin(4.4)*9.4,arvoreL.y+28.6,arvoreL.z+Math.cos(4.4)*9.4);
const guardasA=[['vespa',-22,20],['vespa',-6,24],['escudeira',-18,8]].map(([n,x,z])=>poe(n,arvoreL.x+x,arvoreL.z+z));
// ---- clareira: cogumelos que quicam ----
{const l=clarL,g=l.g;[[0,0,1.5],[13,6,1],[-11,10,.85],[4,-15,1.15],[-15,-7,.7],[17,-9,.75]].forEach(([x,z,e])=>{const m=peca3(g,'cogumelo',x,H(l.x+x,l.z+z)-l.y,z,x);m.scale.setScalar(e);solidos.push({x:l.x+x,z:l.z+z,hw:1*e,hd:0,a:0,top:l.y+2.8*e});pulos.push({x:l.x+x,z:l.z+z,r:2.9*e,top:l.y+4.4*e})});
ancora(l.x,l.y+19,l.z);}
// ---- ruínas: três cristais em pilares e a arena ----
const cristais=[];let portao,raiz;
{const l=ruinaL,g=l.g,RA=24,N=19;
for(let i=1;i<N;i++){const a=i*6.283/N,x=Math.sin(a)*RA,z=Math.cos(a)*RA,m=peca3(g,'muro',x,-.2,z,a);m.scale.x=1.02;solidos.push({x:l.x+x,z:l.z+z,hw:4.2,hd:.8,a,top:l.y+14})}
portao=peca3(g,'portao',0,0,RA);portao.solido={x:l.x,z:l.z+RA,hw:4.1,hd:.6,a:0,top:l.y+14};solidos.push(portao.solido);peca3(g,'arco',0,0,RA+.4).scale.set(1.25,1.15,1);
for(const s of[-1,1])solidos.push({x:l.x+s*4.6,z:l.z+RA,hw:.9,hd:1,a:0,top:l.y+9});
peca3(g,'arco',-3,0,40,.4);
[[-31,12],[31,12],[0,-33]].forEach(([x,z])=>{const h=H(l.x+x,l.z+z)-l.y;peca3(g,'pilar',x,h,z);solidos.push({x:l.x+x,z:l.z+z,hw:1.4,hd:0,a:0,top:l.y+h+11});plataformas.push({x:l.x+x,z:l.z+z,r:2.3,top:l.y+h+12});
const k=Math.hypot(x,z);ancora(l.x+x+x/k*2.6,l.y+h+15,l.z+z+z/k*2.6);const c=new T.Mesh(geo(MATAD,'cristal',500),new T.MeshBasicMaterial({color:0x3a4a60}));c.position.set(l.x+x,l.y+h+13.3,l.z+z);S.add(c);cristais.push(c)});}
// ---- chefe ----
Object.assign(TIPOS,{raiz:{hp:30,v:0,dano:20,escala:1,brasas:90,alt:11}});
const coracaoMat=new T.MeshBasicMaterial({color:0xff6a4a});
monta.raiz=b=>{peca3(b,'raizCorpo');const coracao=new T.Mesh(geo(MATAD,'raizCoracao',500),coracaoMat);coracao.position.set(0,4.7,2.15);coracao.userData.fica=1;b.add(coracao);const cab=junta(b,0,7.6,0);peca3(cab,'raizCabeca');
return{coracao,cab,bracos:[-1,1].map(s=>{const a=junta(b,s*2.7,6.2,0);peca3(a,'raizBraco').scale.x=s;return a})}};
const espinhos=[...Array(9)].map(()=>{const g=new T.Group();S.add(g);peca3(g,'espinho');g.visible=false;const aviso=new T.Mesh(new T.RingGeometry(1.2,1.9,28),new T.MeshBasicMaterial({color:0xff5a3c,side:T.DoubleSide,transparent:true,depthWrite:false}));aviso.rotation.x=-Math.PI/2;aviso.visible=false;S.add(aviso);return{g,aviso,t:0,viva:false,bateu:false}});
function brota(x,z,atraso){const e=espinhos.find(e=>!e.viva);if(!e)return;const y=H(x,z);e.viva=true;e.t=-atraso;e.bateu=false;e.g.position.set(x,y-4,z);e.aviso.position.set(x,y+.25,z)}
const ancoraR=ancora(ruinaL.x,ruinaL.y+14,ruinaL.z);ancoraR.ativa=false;
IA.raiz=(f,dt,d,p)=>{const u=f.partes,longe=Math.hypot(p.x-ruinaL.x,p.z-ruinaL.z),dentro=longe<23,furia=f.hp<f.tipo.hp/2?1.5:1,tonto=f.stun>0;
f.body.rotation.x+=((tonto?.42:0)-f.body.rotation.x)*Math.min(1,dt*5);u.coracao.scale.setScalar(tonto?1.25+Math.sin(f.t*9)*.12:.85+Math.sin(f.t*2)*.05);coracaoMat.color.set(tonto?0xffe08a:0xb03a2a);
if(dentro&&!tonto){olhaPara(f,p.x,p.z,dt,1.6);if(f.cool<=0){f.vez=(f.vez||0)+1;f.cool=3/furia;if(f.vez%3===0){atira(f,p);f.cool=1.6/furia}else{const n=furia>1?5:3;for(let i=0;i<n;i++)brota(p.x+(i?Math.cos(i*2.4)*4.5:0),p.z+(i?Math.sin(i*2.4)*4.5:0),.1+i*.22);sfx(80,.7,'sawtooth')}}}
else if(!dentro&&longe>60)f.hp=f.tipo.hp;
const bate=!tonto&&f.cool>2.2/furia;u.bracos.forEach((a,i)=>{const s=i?1:-1,alvo=tonto?.3:bate?-2.2:Math.sin(f.t*1.4+i*2)*.15;a.rotation.x+=(alvo-a.rotation.x)*Math.min(1,dt*6);a.rotation.z=s*(tonto?.15:.45)});
u.cab.rotation.x=tonto?.5:Math.sin(f.t*1.1)*.06;u.cab.rotation.z=tonto?Math.sin(f.t*3)*.12:0};
raiz=poe('raiz',ruinaL.x,ruinaL.z);
for(const f of[...guardasA,raiz])f.barra=barraVida();
// ---- gancho ----
const corda=new T.Mesh(new T.CylinderGeometry(.07,.07,1,5),luzG);corda.visible=false;S.add(corda);
const miraG=new T.Mesh(new T.TorusGeometry(1.25,.09,8,24),luzA);miraG.visible=false;S.add(miraG);
function melhorAncora(){if(!mata.g)return null;const p=P.position;let best=null,nota=1e9;const fx=-Math.sin(yaw),fz=-Math.cos(yaw);
for(const a of ancoras){if(!a.ativa)continue;const dx=a.x-p.x,dz=a.z-p.z,dh=Math.hypot(dx,dz),d=Math.hypot(dh,a.y-p.y);if(d>34||d<3.5)continue;const frente=dh<2?1:(dx*fx+dz*fz)/dh;if(frente<.2)continue;const n=d*(2-frente);if(n<nota){nota=n;best=a}}return best}
function lancar(){if(!on||puxa||climb)return;const a=alvoG||melhorAncora();if(!a)return;puxa={a,t:0};gliding=false;perch=null;sfx(820,.25,'square');sfx(300,.5,'sawtooth')}
function chegou(p,a){puxa=null;corda.visible=false;vy=11;if(a===ancoraR){raiz.stun=6;treme=.7;faisca(a.x,a.y-2,a.z,24,0x8fd8ff);toast('O Guardião tombou! Acerte o coração');
const q=raiz.m.position;p.x=q.x+Math.sin(raiz.m.rotation.y)*5.2;p.z=q.z+Math.cos(raiz.m.rotation.y)*5.2;p.y=H(p.x,p.z);vy=0;P.rotation.y=raiz.m.rotation.y+3.1416}
else{const q=plataformas.find(q=>Math.hypot(a.x-q.x,a.z-q.z)<7&&a.y>q.top&&a.y-q.top<5);if(q){const k=Math.hypot(a.x-q.x,a.z-q.z)||1;p.x=q.x+(a.x-q.x)/k*1.2;p.z=q.z+(a.z-q.z)/k*1.2;p.y=q.top+.6;vy=2}}}
function gancho(dt,p){if(!puxa)return false;const a=puxa.a;puxa.t+=dt;const d=V(a.x-p.x,a.y-1.2-p.y,a.z-p.z),l=d.length(),passo=34*dt*Math.min(1,puxa.t*5);
vel.set(0,0,0);vy=0;P.rotation.y=Math.atan2(d.x,d.z);if(l<=passo+.6||puxa.t>2){p.y=Math.max(p.y,a.y-1.2);chegou(p,a)}else p.addScaledVector(d,passo/l);return true}
addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&mode==='play')lancar()});
function morreRaiz(){mata.b=1;upg.folego=Math.min(5,(upg.folego||0)+1);st=maxSt();for(const e of espinhos){e.viva=false;e.g.visible=e.aviso.visible=false}ancoraR.ativa=false;save();
cine(quedaChefe(raiz,'Guardião vencido','FÔLEGO +1','As raízes se soltam. A Mata volta a respirar.'),play)}
// o que mostrar conforme o save
function aplicaMata(){puxa=null;corda.visible=false;bauG.tampa.rotation.x=mata.g?-1.9:0;premio.visible=!mata.r;cristais.forEach((c,i)=>c.material.color.set(mata.c[i]?0x8fd8ff:0x3a4a60));
const aberto=mata.c.every(Boolean);portao.position.y=aberto?-6.4:0;portao.solido.top=aberto?-999:ruinaL.y+14;raiz.hp=mata.b?0:raiz.tipo.hp;raiz.m.visible=!mata.b;raiz.stun=0;raiz.body.rotation.x=0;ancoraR.ativa=false;for(const e of espinhos){e.viva=false;e.g.visible=e.aviso.visible=false}}
function vidaMata(dt,p){const t=clock.elapsedTime;
for(const c of pulos)if(vy<=0&&Math.abs(p.y-c.top)<.9&&Math.hypot(p.x-c.x,p.z-c.z)<c.r){p.y=c.top+.2;vy=24;gliding=false;squash=-.3;sfx(260,.3,'sine');sfx(390,.3,'sine')}
if(!(mata.i&1)&&Math.hypot(p.x-arvoreL.x,p.z-arvoreL.z)<75){mata.i|=1;save();cine(visita(arvoreL.x,arvoreL.z,'A Árvore-Mãe','MATA CERRADA','A Árvore-Mãe. Dizem que ela é mais velha que o primeiro farol.','Ela guarda o que os guardiões antigos usavam para ir de galho em galho.'),play);return}
if(!mata.g&&Math.hypot(p.x-bauG.x,p.z-bauG.z)<3.2){if(guardasA.every(f=>f.hp<=0)){mata.g=1;save();aplicaMata();cine(ganhaItem(bauG,'Gancho de Luz','Você encontrou o Gancho de Luz!','Perto de um anel azul, toque em Gancho (tecla F, ou L2 no controle).',formaGancho),play);return}else if(toastT<=0)toast('O baú está preso: vença os guardiões da árvore')}
if(!mata.r&&p.distanceTo(premio.position)<3.2){mata.r=1;premio.visible=false;upg.vida=Math.min(5,(upg.vida||0)+1);hp=maxHp();toast('Semente da Árvore-Mãe: +1 coração');save()}
cristais.forEach((c,i)=>{if(mata.c[i]||swing<=.2||Math.hypot(p.x-c.position.x,p.z-c.position.z)>3.6||Math.abs(p.y+1.5-c.position.y)>3)return;mata.c[i]=1;faisca(c.position.x,c.position.y,c.position.z,20,0x8fd8ff);[523,659,784].forEach((n,k)=>setTimeout(()=>sfx(n,.8),k*110));save();aplicaMata();
if(mata.c.every(Boolean))cine(visita(ruinaL.x,ruinaL.z+24,'O portão se abre','RUÍNAS DA MATA','Os três cristais acenderam.','O portão das ruínas se abriu. Algo se mexe lá dentro.'),play);else toast('Cristal aceso: '+mata.c.filter(Boolean).length+' de 3')});
const dentro=Math.hypot(p.x-ruinaL.x,p.z-ruinaL.z)<21;
if(dentro&&!mata.b&&!(mata.i&2)){mata.i|=2;cine(entradaChefe(raiz,'Guardião das Raízes','SENHOR DA MATA','A casca é dura demais: puxe a copa dele com o gancho e acerte o coração.'),play);return}
for(const e of espinhos){if(!e.viva)continue;e.t+=dt;e.aviso.visible=e.t>0&&e.t<.8;e.aviso.material.opacity=.4+.5*Math.sin(t*20)**2;e.g.visible=e.t>.8;const sobe=e.t<.8?0:e.t<1.6?Math.min(1,(e.t-.8)*8):1-(e.t-1.6)*3;e.g.position.y=H(e.g.position.x,e.g.position.z)-4+4*Math.max(0,sobe);
if(!e.bateu&&e.t>.8&&e.t<1.3&&Math.hypot(p.x-e.g.position.x,p.z-e.g.position.z)<1.9&&p.y-e.aviso.position.y<3)e.bateu=ferir(raiz.tipo.dano);if(e.t>2){e.viva=false;e.g.visible=false}}
ancoraR.ativa=dentro&&raiz.stun<=0&&raiz.hp>0&&mata.g===1;
if(raiz.hp>0&&dentro){$('chefe').style.display='block';$('chefe').firstElementChild.textContent='Guardião das Raízes';$('chefe').lastElementChild.firstElementChild.style.width=Math.max(0,raiz.hp/raiz.tipo.hp*100)+'%'}else $('chefe').firstElementChild.textContent='Sentinela Anciã';
alvoG=melhorAncora();miraG.visible=!!alvoG&&!puxa;if(alvoG){miraG.position.set(alvoG.x,alvoG.y,alvoG.z);miraG.lookAt(C.position);miraG.scale.setScalar(1+Math.sin(t*7)*.08)}$('gan').classList.toggle('tem',!!alvoG)}
function animaMata(dt){const t=clock.elapsedTime,p=P.position;for(const a of ancoras){a.m.visible=a.ativa&&Math.abs(a.x-p.x)<90&&Math.abs(a.z-p.z)<90;if(a.m.visible)a.m.rotation.y=t*2}ancoraR.m.scale.setScalar(1.5);
premio.rotation.y=t*2;premio.visible=!mata.r&&Math.hypot(premio.position.x-p.x,premio.position.z-p.z)<150;cristais.forEach((c,i)=>{c.rotation.y=t*(mata.c[i]?1.6:.4);c.visible=Math.hypot(c.position.x-p.x,c.position.z-p.z)<200});bauG.g.visible=Math.hypot(bauG.x-p.x,bauG.z-p.z)<130;
if(puxa){const a=puxa.a,o=V(p.x,p.y+2,p.z),d=V(a.x-o.x,a.y-o.y,a.z-o.z),l=d.length();corda.visible=true;corda.position.copy(o).addScaledVector(d,.5);corda.scale.set(1,l,1);corda.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}else corda.visible=false}
