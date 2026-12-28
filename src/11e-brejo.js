// Brejo: Vila Palafita, Poço dos Sussurros, Cais Afundado, a lanterna e a Senhora do Lodo
const vilaP=MAPA[12],pocoL=MAPA[13],caisL=MAPA[14];
let brejo={l:0,s:0,b:0,i:0},acesa=false,escuro=0;
const RUNA_V=[0xbfff70,.9];
Object.assign(LUZES,{palafita:{luz:[[0xffd98a,.8],[0xffc861,1.1]]},lampiaoB:{luz:[[0xffc861,1.1]]},totem:{luz:[RUNA_V]},braseiro:{luz:[[0x8fd8ff,.7]]},lodoCabeca:{luz:[RUNA_V]},senhoraCabeca:{luz:[RUNA_V]},senhoraCorpo:{luz:[RUNA_V]},lanterna:{luz:[[0xffc861,1.3]],ouro:[0x6a5a30]}});
function peca4(par,nome,x=0,y=0,z=0,ry=0){const m=new T.Mesh(geo(BREJOD,nome,500),vilaMat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;m.userData.fica=1;par.add(m);return m}
const luzP=new T.PointLight(0xffc873,0,34,1.4);S.add(luzP);const hemi=S.children.find(o=>o.isHemisphereLight);
const gira2=(x,z,a)=>[x*Math.cos(a)+z*Math.sin(a),-x*Math.sin(a)+z*Math.cos(a)];
const chao=(l,x,z)=>H(l.x+x,l.z+z)-l.y;
// passarela: peças de 4 m com piso onde dá para andar
function ponte(l,x0,z0,x1,z1,y=.65){const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/3.9),a=Math.atan2(x1-x0,z1-z0);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n,base=Math.max(chao(l,x,z),0)+y-(l===vilaP?.0:.45);peca4(l.g,'passarela',x,l===vilaP?y:base,z,a);plataformas.push({x:l.x+x,z:l.z+z,r:2.6,top:l.y+(l===vilaP?y:base)})}}
function enfeites(l,n,rMin,rMax,semente){for(let i=0;i<n;i++){const a=i*2.399+semente,r=rMin+(rMax-rMin)*hash(i,semente),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<4)continue;const tipo=i%5===0?'mangue':i%3===0?'vitoria':'juncos';
peca4(l.g,tipo,x,tipo==='vitoria'?Math.max(.03-l.y,chao(l,x,z)):chao(l,x,z),z,i);if(tipo==='mangue')solidos.push({x:l.x+x,z:l.z+z,hw:1,hd:0,a:0,top:l.y+9})}}
// ---- Vila Palafita ----
{const l=vilaP,g=l.g,Y=.65;
ponte(l,0,38,0,-22);ponte(l,-4,6,4,6);ponte(l,-4,2,4,2);ponte(l,-4,10,4,10);
for(const[hx,hz]of[[-15,8],[15,-2],[-13,-17],[16,18]]){const a=Math.atan2(-hx,6-hz),porta=gira2(0,8,a),base=Y-.1;
peca4(g,'palafita',hx,base,hz,a);ponte(l,hx+porta[0],hz+porta[1],0,hz+porta[1]*.6+6*.4);
const[cx,cz]=gira2(0,-.4,a);solidos.push({x:l.x+hx+cx,z:l.z+hz+cz,hw:3.3,hd:2.3,a,top:l.y+base+10.4});
for(let i=0;i<9;i++){const[x,z]=gira2(0,6.6-i*.34,a);plataformas.push({x:l.x+hx+x,z:l.z+hz+z,r:.95,top:l.y+base+.3+i*.46})}
for(const px of[-2.6,0,2.6]){const[x,z]=gira2(px,3,a);plataformas.push({x:l.x+hx+x,z:l.z+hz+z,r:1.5,top:l.y+base+4.2})}}
for(const[x,z]of[[2.3,30],[-2.3,16],[2.3,-4],[-2.3,-18],[5,9],[-5,3]])peca4(g,'lampiaoB',x,Y,z,x<0?0:3.14);
enfeites(l,46,9,48,3)}
// degraus de espírito: só existem na luz da lanterna
const degraus=[];const espiritoM=new T.MeshBasicMaterial({color:0xbfff70,transparent:true,opacity:.75});
[[4,-24,2.4],[8,-26,4.6],[5,-30,6.8],[0,-30,9]].forEach(([x,z,y])=>{const m=new T.Mesh(geo(BREJOD,'vitoria',500),espiritoM);m.position.set(vilaP.x+x,vilaP.y+y,vilaP.z+z);m.userData.fica=1;m.visible=false;S.add(m);const q={x:vilaP.x+x,z:vilaP.z+z,r:2,top:-999,alto:vilaP.y+y+.2,m};degraus.push(q);plataformas.push(q)});
const semente=new T.Mesh(new T.OctahedronGeometry(.8),new T.MeshBasicMaterial({color:0xbfff70}));semente.position.set(vilaP.x,vilaP.y+10.6,vilaP.z-30);S.add(semente);
// moradora
const jurema={nome:'Mãe Jurema, a benzedeira',g:new T.Group(),falas:()=>brejo.b?['O brejo voltou a cantar. Ouve os sapos? Fazia anos.']:brejo.l?['Essa luz... é a lanterna do Poço. Com ela você enxerga o que o brejo esconde.','Atrás da vila há degraus que só a luz mostra. E no Cais, a Senhora teme os quatro braseiros acesos.']:['Aqui ninguém anda sem luz, menino. Os afogados acordam e os sussurros confundem.','A lanterna antiga está num baú no Poço dos Sussurros, guardada por três afogados.']};
jurema.g.position.set(-2.5,.65,8.5);vilaP.g.add(jurema.g);
{const p_=(p,x,y)=>{const m=new T.Mesh(geo(MORADORES,'cida'+p,4096),vilaMat);m.position.set(x,y,0);m.castShadow=true;m.userData.fica=1;jurema.g.add(m);return m};p_('corpo',0,0);p_('cabeca',0,2.25).scale.setScalar(1.22);p_('pernaE',-.2,1.1);p_('pernaD',.2,1.1);p_('bracoE',-.52,1.99);p_('bracoD',.52,1.99)}
// ---- Poço dos Sussurros ----
{const l=pocoL,g=l.g;peca4(g,'pocoVelho',0,chao(l,0,0),0);solidos.push({x:l.x,z:l.z,hw:3.8,hd:0,a:0,top:l.y+2.4});
for(let i=0;i<6;i++){const a=i*1.047+.5,x=Math.cos(a)*15,z=Math.sin(a)*15;peca4(g,'totem',x,chao(l,x,z),z,-a-1.57);solidos.push({x:l.x+x,z:l.z+z,hw:.9,hd:0,a:0,top:l.y+chao(l,x,z)+4})}
enfeites(l,40,19,38,11)}
const bauL=(()=>{const x=pocoL.x,z=pocoL.z+9,g=new T.Group();g.position.set(x,H(x,z),z);S.add(g);add(g,box(2.4,1.3,1.7),0x3a4a30,0,.65,0);const tampa=add(g,box(2.5,.5,1.8),0xbfff70,0,1.55,0);tampa.userData.fica=1;tampa.material.emissive.set(0x3a6a10);return{g,tampa,x,z}})();
// ---- Cais Afundado ----
const braseiros=[];const chamaM=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
{const l=caisL,g=l.g;ponte(l,0,38,0,22);
[[-13,-13],[13,-13],[13,13],[-13,13]].forEach(([x,z])=>{const h=chao(l,x,z);peca4(g,'braseiro',x,h,z);solidos.push({x:l.x+x,z:l.z+z,hw:1,hd:0,a:0,top:l.y+h+2.5});const c=new T.Mesh(geo(BREJOD,'chama',500),chamaM);c.position.set(l.x+x,l.y+h+2.3,l.z+z);c.userData.fica=1;c.visible=false;S.add(c);braseiros.push({x:l.x+x,z:l.z+z,y:l.y+h+2.3,c,on:false})});
for(const[x,z,a]of[[-27,6,.5],[26,-10,2.4],[8,-29,1.2]]){peca4(g,'barco',x,chao(l,x,z)-.3,z,a).rotation.z=.22;solidos.push({x:l.x+x,z:l.z+z,hw:1.6,hd:3.4,a,top:l.y+chao(l,x,z)+2})}
for(let i=0;i<12;i++){const a=i*.524+.26,x=Math.cos(a)*24,z=Math.sin(a)*24;if(z>16&&Math.abs(x)<8)continue;peca4(g,i%3?'totem':'lampiaoB',x,chao(l,x,z),z,-a-1.57);solidos.push({x:l.x+x,z:l.z+z,hw:.6,hd:0,a:0,top:l.y+chao(l,x,z)+3.6})}
enfeites(l,34,27,38,23)}
// ---- inimigos ----
Object.assign(TIPOS,{afogado:{hp:6,v:2.6,dano:14,escala:1,brasas:7,alt:4},fatuo:{hp:3,v:4.6,dano:9,escala:1,brasas:5,alt:2},senhora:{hp:34,v:0,dano:20,escala:1.1,brasas:110,alt:11}});
monta.afogado=b=>{peca4(b,'lodoCorpo');const cab=junta(b,0,2.5,.1);peca4(cab,'lodoCabeca');return{cab,bracos:[-1,1].map(s=>{const a=junta(b,s*1,2.3,0);peca4(a,'lodoBraco');return a})}};
monta.fatuo=b=>{const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.1,depthWrite:false,side:T.DoubleSide}),m=new T.Mesh(geo(BREJOD,'fatuo',500),mat);m.userData.fica=1;b.add(m);return{mat,m,visto:false}};
monta.senhora=b=>{peca4(b,'senhoraCorpo');const cab=junta(b,0,6.6,0);peca4(cab,'senhoraCabeca');return{cab,bracos:[-1,1].map(s=>{const a=junta(b,s*1.7,5.6,0);peca4(a,'senhoraBraco').scale.x=s;return a})}};
const iluminado=f=>acesa&&Math.hypot(P.position.x-f.m.position.x,P.position.z-f.m.position.z)<17;
IA.afogado=(f,dt,d,p)=>{const q=f.m.position,u=f.partes,alvo=f.stun>0?q:d<24?p:f.home,td=Math.hypot(alvo.x-q.x,alvo.z-q.z);
f.sai=Math.max(0,Math.min(1,(f.sai||0)+(d<20?dt*1.4:-dt*.5)));const fora=f.sai>.9;
if(fora&&td>.3&&!(f.wind>0))olhaPara(f,alvo.x,alvo.z,dt,3);const anda=fora&&td>2.6&&!(f.wind>0)&&!(f.stun>0);if(anda){q.x+=(alvo.x-q.x)/td*f.tipo.v*dt;q.z+=(alvo.z-q.z)/td*f.tipo.v*dt}q.y=Math.max(H(q.x,q.z),-.6);
if(fora&&d<3.6&&f.cool<=0&&!(f.wind>0)&&!(f.stun>0)){f.wind=.6;sfx(95,.3,'sine')}if(f.wind>0&&(f.wind-=dt)<=0){f.cool=1.7;if(d<3.9&&Math.abs(p.y-q.y)<3)ferir(f.tipo.dano)}
f.body.position.y=-2.4*(1-f.sai)+(anda?Math.abs(Math.sin(f.t*5))*.14:0);f.body.rotation.z=anda?Math.sin(f.t*5)*.08:0;
u.bracos.forEach((a,i)=>{const alvoA=f.wind>0?-2.6:f.cool>1.2?-.7:-.35+Math.sin(f.t*3+i*3)*.3;a.rotation.x+=(alvoA-a.rotation.x)*Math.min(1,dt*(f.cool>1.2?20:8))});u.cab.rotation.z=f.stun>0?Math.sin(f.t*9)*.3:Math.sin(f.t*1.2)*.12};
IA.fatuo=(f,dt,d,p)=>{const q=f.m.position,u=f.partes,v=iluminado(f);u.mat.opacity+=((v?.95:.08)-u.mat.opacity)*Math.min(1,dt*6);
if(v&&!u.visto){u.visto=true;sfx(980,.4,'sine')}
const alvo=f.stun>0?q:d<22?p:f.home,td=Math.hypot(alvo.x-q.x,alvo.z-q.z)||1;olhaPara(f,p.x,p.z,dt,5);const gira=td<5&&alvo===p?.9:0;
if(td>2.2){q.x+=((alvo.x-q.x)/td+(alvo.z-q.z)/td*gira)*f.tipo.v*dt*(v?.75:1);q.z+=((alvo.z-q.z)/td-(alvo.x-q.x)/td*gira)*f.tipo.v*dt*(v?.75:1)}
q.y=Math.max(H(q.x,q.z),0)+2+Math.sin(f.t*2.6)*.35;u.m.rotation.z=Math.sin(f.t*3)*.18;if(d<2.4&&f.cool<=0&&Math.abs(p.y+1.5-q.y)<2.4){f.cool=2.2;ferir(f.tipo.dano)}};
let brasaT=8;
IA.senhora=(f,dt,d,p)=>{const u=f.partes,longe=Math.hypot(p.x-caisL.x,p.z-caisL.z),dentro=longe<22,furia=f.hp<f.tipo.hp/2?1.5:1,tonta=f.solta>0;
f.stun=0;if(tonta&&(f.solta-=dt)<=0){apagar(4);toast('A Senhora apagou os braseiros!')}
const gemer=tonta?.45:0;f.body.rotation.x+=(gemer-f.body.rotation.x)*Math.min(1,dt*4);f.body.position.y=Math.sin(f.t*1.3)*.18;
if(dentro&&!tonta){olhaPara(f,p.x,p.z,dt,2);if(f.cool<=0){f.vez=(f.vez||0)+1;if(f.vez%3===0){f.wind=1;f.cool=3.4/furia;sfx(62,.9,'sawtooth')}else{atira(f,p);f.cool=1.9/furia}}
if((brasaT-=dt)<0){brasaT=11/furia;const l=braseiros.filter(b=>b.on);if(l.length&&l.length<4){const b=l[0];b.on=false;faisca(b.x,b.y+.6,b.z,12,0x6a7a80);toast('Um braseiro se apagou')}}}
else if(!dentro&&longe>55){f.hp=f.tipo.hp;apagar(4)}
if(f.wind>0&&(f.wind-=dt)<=0)solta2(f);
u.bracos.forEach((a,i)=>{const s=i?1:-1,alvo=tonta?.3:f.wind>0?-2.7:Math.sin(f.t*1.5+i*2)*.2-.2;a.rotation.x+=(alvo-a.rotation.x)*Math.min(1,dt*6);a.rotation.z=s*(tonta?.15:.55)});
u.cab.rotation.x=tonta?.4:Math.sin(f.t*.9)*.05;u.cab.rotation.z=Math.sin(f.t*(tonta?3:.7))*(tonta?.15:.06)};
// onda de lama (pule por cima)
const lama=new T.Mesh(new T.RingGeometry(.84,1,48),new T.MeshBasicMaterial({color:0x9ad060,transparent:true,side:T.DoubleSide,depthWrite:false}));lama.rotation.x=-Math.PI/2;lama.visible=false;S.add(lama);let raioL=0,lBate=false;
function solta2(f){lama.position.copy(f.m.position);lama.position.y=Math.max(H(f.m.position.x,f.m.position.z),0)+.4;raioL=3;lBate=false;lama.visible=true;treme=.5;puff(f.m.position,12);sfx(55,.8,'sawtooth')}
const poeB=(n,l,x,z)=>poe(n,l.x+x,l.z+z);
const guardasL=[[-9,4],[10,6],[0,-12]].map(([x,z])=>poeB('afogado',pocoL,x,z));
[[vilaP,-24,-4],[vilaP,26,6],[vilaP,6,-36],[pocoL,-22,-14],[pocoL,24,-6],[caisL,-20,20],[caisL,22,8]].forEach(([l,x,z])=>poeB('fatuo',l,x,z));
[[vilaP,-28,26],[caisL,-22,-18],[caisL,20,-22]].forEach(([l,x,z])=>poeB('afogado',l,x,z));
const senhora=poe('senhora',caisL.x,caisL.z-2);
for(const f of foes)if(f.nome in{afogado:1,fatuo:1,senhora:1})f.barra=barraVida();
// lanterna que flutua junto do herói
const lanterna=new T.Mesh(geo(BREJOD,'lanterna',500),vilaMat);lanterna.userData.fica=1;lanterna.visible=false;lanterna.scale.setScalar(1.15);S.add(lanterna);
function acender(){if(!on||mode!=='play')return;if(!brejo.l){toast('Você ainda não tem a lanterna');return}acesa=!acesa;sfx(acesa?700:300,.35,'sine');sfx(acesa?1050:200,.3,'sine')}
function apagar(n){for(const b of braseiros.slice(0,n))b.on=false}
function bloqueiaBrejo(f){if(f.nome==='fatuo'&&!iluminado(f)){if(poupado<=0){toast('O golpe atravessa o espírito. Use a luz');poupado=7}return true}
if(f.nome==='senhora'&&!(f.solta>0)){faisca(P.position.x,P.position.y+2,P.position.z,5,0x9ad060);sfx(150,.1,'sine');if(poupado<=0){toast('A lama a protege. Acenda os quatro braseiros com a lanterna');poupado=8}return true}return false}
function morreSenhora(){brejo.b=1;acesa=true;upg.vida=Math.min(5,(upg.vida||0)+1);hp=maxHp();lama.visible=false;raioL=0;for(const b of braseiros)b.on=true;save();
cine(quedaChefe(senhora,'Senhora do Lodo vencida','+1 CORAÇÃO','A lama se desfaz em água limpa. O Brejo parou de sussurrar.'),play)}
function aplicaBrejo(){acesa=false;brasaT=8;raioL=0;lama.visible=false;bauL.tampa.rotation.x=brejo.l?-1.9:0;senhora.hp=brejo.b?0:senhora.tipo.hp;senhora.m.visible=!brejo.b;senhora.solta=0;senhora.body.rotation.x=0;for(const b of braseiros)b.on=!!brejo.b;semente.visible=false;for(const f of foes)if(f.nome==='afogado')f.sai=0;
$('lan').classList.toggle('tem',!!brejo.l)}
function vidaBrejo(dt,p){const perto=(l,r)=>Math.hypot(p.x-l.x,p.z-l.z)<r;
if(!(brejo.i&1)&&perto(vilaP,70)){brejo.i|=1;save();cine(visita(vilaP.x,vilaP.z,'Vila Palafita','BREJO DOS SUSSURROS','Aqui as casas andam em pernas de pau.','No Brejo, quem anda sem luz não volta.'),play);return}
if(!brejo.l&&Math.hypot(p.x-bauL.x,p.z-bauL.z)<3.2){if(guardasL.every(f=>f.hp<=0)){brejo.l=1;acesa=true;save();aplicaBrejo();acesa=true;cine(ganhaItem(bauL,'Lanterna dos Sussurros','A Lanterna dos Sussurros!','Toque em Lanterna (tecla L, ou seta para cima no controle) para afastar a escuridão.',formaLanterna),play);return}else if(toastT<=0)toast('O baú está preso: vença os três afogados')}
if(!(brejo.i&2)&&!brejo.b&&perto(caisL,21)){brejo.i|=2;save();cine(entradaChefe(senhora,'Senhora do Lodo','RAINHA DO BREJO',brejo.l?'Com a lanterna acesa, golpeie os quatro braseiros.':'Sem uma luz, nada a atinge. Procure no Poço.'),play);return}
for(const q of degraus)q.top=acesa&&brejo.l?q.alto:-999;
if(acesa&&!brejo.s&&p.distanceTo(semente.position)<3.2){brejo.s=1;upg.folego=Math.min(5,(upg.folego||0)+1);st=maxSt();toast('Semente dos Sussurros: mais fôlego');save()}
braseiros.forEach(b=>{if(b.on||swing<=.2||Math.hypot(p.x-b.x,p.z-b.z)>3.8||Math.abs(p.y+1.5-b.y)>3.5)return;if(!acesa){if(toastT<=0)toast('O braseiro pede o fogo da lanterna');return}b.on=true;faisca(b.x,b.y+.8,b.z,18,0xffb040);sfx(392,.6);sfx(523,.6);
const n=braseiros.filter(x=>x.on).length;if(n===4&&senhora.hp>0){senhora.solta=8;senhora.wind=0;treme=.6;toast('A luz a enfraqueceu! Ataque agora')}else toast('Braseiro aceso: '+n+' de 4')});
if(raioL>0){raioL+=15*dt;lama.scale.setScalar(raioL);lama.material.opacity=Math.max(0,1-raioL/22);if(!lBate&&Math.abs(Math.hypot(p.x-lama.position.x,p.z-lama.position.z)-raioL)<1.2&&p.y-lama.position.y<.9)lBate=ferir(senhora.tipo.dano);if(raioL>22){raioL=0;lama.visible=false}}
if(senhora.hp>0&&perto(caisL,22)){$('chefe').style.display='block';$('chefe').firstElementChild.textContent='Senhora do Lodo';$('chefe').lastElementChild.firstElementChild.style.width=Math.max(0,senhora.hp/senhora.tipo.hp*100)+'%'}
if(jurema&&vilaP.g.visible&&Math.hypot(p.x-vilaP.x-jurema.g.position.x,p.z-vilaP.z-jurema.g.position.z)<3.6){perto_=jurema;$('talk').style.display=on?'block':'none';$('talk').textContent='💬 Falar com Mãe Jurema'}}
function animaBrejo(dt){const t=clock.elapsedTime,p=shot?shot.p:P.position,k=Math.min(1,dt*1.5);
escuro+=((mode!=='title'&&biome(p.x,p.z)===4?1:0)-escuro)*k;hemi.intensity=.75-.33*escuro;sun.intensity=1-.68*escuro;dusk.value=escuro;S.fog.near=90-70*escuro;S.fog.far=rad*SZ*.95*(1-escuro)+200*escuro;
const vivo=acesa&&mode!=='title';luzP.intensity+=((vivo?.35+escuro*.6:0)-luzP.intensity)*Math.min(1,dt*7);
const a=P.rotation.y;lanterna.position.set(P.position.x+Math.cos(a)*1.3+Math.sin(a)*.2,P.position.y+3.3+Math.sin(t*2.4)*.12,P.position.z-Math.sin(a)*1.3+Math.cos(a)*.2);lanterna.rotation.y=t*.8;lanterna.visible=acesa&&mode!=='title';
luzP.position.copy(lanterna.position);luzP.position.y+=.4;if(acesa){luzP.intensity*=1+Math.sin(t*13)*.006}
for(const q of degraus){const v=q.top>-999;q.m.visible=v;}espiritoM.opacity=.6+Math.sin(t*3)*.15;semente.visible=acesa&&!brejo.s&&Math.hypot(semente.position.x-p.x,semente.position.z-p.z)<120;semente.rotation.y=t*2;
for(const b of braseiros){b.c.visible=b.on;if(b.on){b.c.scale.set(1+Math.sin(t*11+b.x)*.08,1+Math.sin(t*8+b.z)*.18,1+Math.cos(t*9)*.08);b.c.rotation.y=t*2}}
bauL.g.visible=Math.hypot(bauL.x-p.x,bauL.z-p.z)<130}
$('lan').onpointerdown=acender;addEventListener('keydown',e=>{if(eh(e,'lanterna')&&!e.repeat)acender()});
