// lugares do Deserto, dos Picos e da Terra Queimada, e os cinco faróis: cada um com planta e arquitetura próprias
const AZUL_V=[0x8fd8ff,.9],JAN=[0xffd166,.8],JAN2=[0xffd98a,.8],OURO_=[0xe6b04a],BRASA_V=[0xff6a20,1],FOGO=[[0xff6a20,.9],[0xff9a30,.9],[0xff4a10,.9],[0xff8a20,1],[0xffc040,1],[0xff5a20,.9]];
for(let i=0;i<5;i++)LUZES['farol'+i]={luz:[JAN,...(i===4?[BRASA_V]:[])],ouro:OURO_};
Object.assign(LUZES,{obelisco:{ouro:OURO_},esfinge:{ouro:OURO_},pilono:{ouro:OURO_},pavilhao:{ouro:OURO_},mausoleu:{ouro:OURO_},coluna:{ouro:OURO_},menirGelo:{luz:[AZUL_V]},altarGelo:{luz:[AZUL_V]},cabana:{luz:[JAN2]},mosteiro:{luz:[JAN2],ouro:OURO_},portico:{ouro:OURO_},fogueira:{luz:FOGO},muralha:{luz:[BRASA_V]},trono:{luz:[BRASA_V],ouro:OURO_},piraCinza:{luz:FOGO},forja:{luz:FOGO},canal:{luz:[BRASA_V,[0xffc040,1]]},bauBase:{ouro:OURO_},bauTampa:{ouro:OURO_}});
function peca5(par,nome,x=0,y=0,z=0,ry=0){const m=new T.Mesh(geo(OBRAD,nome,500),vilaMat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;m.userData.fica=1;par.add(m);return m}
beacons.forEach((b,i)=>{peca5(S,'farol'+i,b.x,b.y,b.z)});
// põe uma obra no lugar, assentada no chão, com seus blocos de colisão [dx,dz,meiaLargura,meioFundo,altura]
function ergue(l,nome,x,z,ry=0,cols=[],dy=0){const y=chao(l,x,z)+dy,m=peca5(l.g,nome,x,y,z,ry);for(const[dx,dz,hw,hd,h]of cols){const[a,b]=gira2(dx,dz,ry);solidos.push({x:l.x+x+a,z:l.z+z+b,hw,hd,a:ry,top:l.y+y+h})}return m}
const redondo=(r,h)=>[[0,0,r,0,h]];
function degrau(l,x,z,r,top){plataformas.push({x:l.x+x,z:l.z+z,r,top:l.y+chao(l,x,z)+top})}
function palmeiraEm(l,x,z,e,giro){const m=new T.Mesh(floraCopia('palmeira0'),leaf);m.position.set(x,chao(l,x,z)-.2,z);m.scale.setScalar(e);m.rotation.y=giro;m.castShadow=true;m.customDepthMaterial=floraSombra;m.userData.fica=1;l.g.add(m);solidos.push({x:l.x+x,z:l.z+z,hw:.4*e,hd:0,a:0,top:l.y+chao(l,x,z)+5*e})}
// ---- Deserto de Vidro ----
{const l=MAPA[6];ergue(l,'obelisco',0,0,0,[[0,0,4.6,4.6,2.4],[0,0,2,2,26]]);
for(const[x,z,a]of[[-11,11,0],[11,11,0],[-11,-9,0],[11,-9,0]])ergue(l,'esfinge',x,z,a,[[0,0,1.8,3,4]]);
for(const z of[20,28,36,44])for(const x of[-7,7])ergue(l,z===36&&x>0?'colunaQ':'coluna',x,z,0,redondo(1.1,11));
ergue(l,'pilono',0,-26,0,[[-7.2,0,4,1.7,11],[7.2,0,4,1.7,11],[-2.7,.4,.6,1.1,8],[2.7,.4,.6,1.1,8]]);
for(const x of[-20,20])for(const z of[-16,-4,8])ergue(l,z===-4?'colunaQ':'coluna',x,z,0,redondo(1.1,10))}
{const l=MAPA[7],y=chao(l,0,0);const agua_=new T.Mesh(new T.CircleGeometry(10.5,48),new T.MeshStandardMaterial({color:0x2a93a8,roughness:.08,metalness:.1,envMap:ambiente,envMapIntensity:.8,transparent:true,opacity:.9}));agua_.rotation.x=-Math.PI/2;agua_.position.y=y+.12;agua_.userData.fica=1;l.g.add(agua_);
for(let i=0;i<22;i++){const a=i*.2856,x=Math.cos(a)*11,z=Math.sin(a)*11;const m=new T.Mesh(floraCopia('pedra2'),pedraMat);m.position.set(x,y,z);m.scale.set(.9,.6,.9);m.rotation.y=a*3;m.userData.fica=1;l.g.add(m)}
for(let i=0;i<11;i++){const a=i*.571+.28;if(Math.abs(Math.cos(a))<.35&&Math.sin(a)>0)continue;palmeiraEm(l,Math.cos(a)*15,Math.sin(a)*15,1.4+hash(i,4)*.6,a*2+3.14)}
ergue(l,'pavilhao',0,-24,0,[...[0,1,2,3,4,5,6,7].map(i=>{const a=(i+.5)*.785;return[Math.sin(a)*5.6,Math.cos(a)*5.6,.55,.55,7]})]);for(const[r,h]of[[8,.15],[7.4,.45],[6.8,.75]])degrau(l,0,-24,r,h);
[[-22,-6,'tendaA',1.57],[22,-6,'tendaB',-1.57],[-22,12,'tendaB',1.57],[22,12,'tendaA',-1.57]].forEach(([x,z,n,a])=>{ergue(l,n,x,z,a,[[0,-1,2.6,2,4]]);ergue(l,'jarros',x*.78,z+4,a,redondo(1,1.6))});
for(const x of[-6,6])for(const z of[28,38])palmeiraEm(l,x,z,1.5,x+z)}
{const l=MAPA[8];for(const x of[-18,-9,9,18])for(const z of[-6,4,14,24]){const i=(x*7+z*3+400)%5;ergue(l,i===0?'colunaQ':'coluna',x,z,0,redondo(1.1,i===0?5:11))}
ergue(l,'colunaCaida',-13.5,9,1.57,[[0,0,3.8,.8,1.5]]);ergue(l,'colunaCaida',13.5,-1,.3,[[0,0,3.8,.8,1.5]]);
ergue(l,'mausoleu',0,-24,0,[[-4.8,0,.6,3.4,7],[4.8,0,.6,3.4,7],[0,-3.4,5,.6,7],[0,-1,1,1.8,3.2]]);for(const[x,a]of[[-9,0],[9,0]])ergue(l,'esfinge',x,-17,a,[[0,0,1.8,3,4]])}
// ---- Picos Brancos ----
{const l=MAPA[9];ergue(l,'altarGelo',0,0,0,[[0,0,2.2,0,10]]);degrau(l,0,0,6,.2);degrau(l,0,0,5,.6);
for(let i=0;i<14;i++){const a=(i+.5)*.4488,x=Math.sin(a)*19,z=Math.cos(a)*19;if(Math.abs(x)<5&&z>0)continue;ergue(l,'menirGelo',x,z,a+3.14,redondo(1,5.6))}
for(const[x,z]of[[-27,-12],[27,-12],[-27,14],[27,14],[0,-30]])ergue(l,'agulha',x,z,x+z,redondo(2.4,6));
for(const x of[-6,6])for(const z of[26,36])ergue(l,'menirGelo',x,z,3.14,redondo(1,5.6))}
{const l=MAPA[10];ergue(l,'fogueira',0,0,0,redondo(1.4,.6));
for(const s of[-1,1]){ergue(l,'cabana',s*16,-4,s*-1.571,[[0,0,4.2,3.4,8]]);ergue(l,'lenha',s*16,6,0,[[0,0,2.2,1,2.2]]);ergue(l,'tendaNeve',s*11,-18,s*-.6,[[0,0,2.2,2.4,3]]);ergue(l,'tendaNeve',s*11,16,s*-2.4,[[0,0,2.2,2.4,3]])}
ergue(l,'cabana',0,-22,0,[[0,0,4.2,3.4,8]]);ergue(l,'portico',0,30,0,[[-4,0,1,1,7],[4,0,1,1,7]])}
{const l=MAPA[11];ergue(l,'mosteiro',0,-22,0,[[0,0,6,5,20]]);
ergue(l,'portico',0,14,0,[[-4,0,1,1,7],[4,0,1,1,7]]);ergue(l,'portico',0,30,0,[[-4,0,1,1,7],[4,0,1,1,7]]);
for(const s of[-1,1]){[[13,22],[17,6],[15,-10],[21,-24]].forEach(([x,z],i)=>ergue(l,'agulha',s*x,z,i*s,redondo(2.4,6)));ergue(l,'fogueira',s*9,-10,0,redondo(1.4,.6))}}
// ---- Terra Queimada ----
{const l=MAPA[15];ergue(l,'trono',0,0,0,[[0,-1.6,2.6,1.6,9]]);[[9,.55],[7.8,1.1],[6.6,1.65],[5.4,2.2],[4.2,2.75]].forEach(([r,h])=>degrau(l,0,0,r,h));
for(let i=0;i<20;i++){const a=(i+.5)*.31416,x=Math.sin(a)*27,z=Math.cos(a)*27;if(Math.abs(x)<7&&z>0)continue;ergue(l,'muralha',x,z,a,[[0,0,4.2,1,8]])}
for(const[x,z]of[[-9,29],[9,29],[-16,8],[16,8],[-16,-12],[16,-12]])ergue(l,'piraCinza',x,z,0,redondo(1.4,4.2));for(const x of[-7,7])ergue(l,'vigia',x*1.9,36,0,[[0,0,2.4,2.4,10]])}
{const l=MAPA[16];ergue(l,'forja',0,-14,0,[[0,-5,7.2,.7,7],[-7,-1,.7,4,5],[7,-1,.7,4,5],[-3.8,-4,2.2,1,14],[1.6,0,1.2,.6,2],[4.4,-2.4,1.6,.9,1.8]]);
for(const s of[-1,1]){for(const z of[-6,0,6,12])ergue(l,'canal',s*9,z,0,[[0,0,1.4,3,.55]]);ergue(l,'piraCinza',s*13,16,0,redondo(1.4,4.2));ergue(l,'muralha',s*20,-12,1.571,[[0,0,4.2,1,8]]);ergue(l,'muralha',s*20,0,1.571,[[0,0,4.2,1,8]]);ergue(l,'lenha',s*14,-6,1.571,[[0,0,2.2,1,2.2]])}}
{const l=MAPA[17];for(const z of[-12,-2,8,18,28])for(const s of[-1,1])for(const x of[9,18])ergue(l,'estrepe',s*x,z+(x>10?5:0),0,[[0,0,3.1,.8,2]]);
ergue(l,'vigia',0,-24,0,[[0,0,2.4,2.4,10]]);degrau(l,0,-24,2.6,10.3);escalaveis.push([l.x,l.z-24,2.9,l.y+chao(l,0,-24)+10.4]);
for(const s of[-1,1]){ergue(l,'vigia',s*24,-22,0,[[0,0,2.4,2.4,10]]);ergue(l,'piraCinza',s*6,-15,0,redondo(1.4,4.2))}}
// os baús especiais usam o mesmo modelo, maiores e com um anel de luz da cor do item
for(const[b,cor]of[[bauG,0x8fd8ff],[bauL,0xbfff70]]){b.g.clear();b.g.scale.setScalar(1.25);peca5(b.g,'bauBase');b.tampa=peca5(b.g,'bauTampa',0,1.05,-.7);
const anel_=new T.Mesh(new T.RingGeometry(1.6,1.85,32),new T.MeshBasicMaterial({color:cor,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}));anel_.rotation.x=-Math.PI/2;anel_.position.y=.12;anel_.userData.fica=1;b.g.add(anel_)}
// o baú especial é o centro da cena: não some quando a câmera chega perto
{const m=materialPBR({vertexColors:true,side:T.DoubleSide,emissive:0x0a0705},{recorta:false});for(const b of[bauG,bauL])b.g.traverse(o=>{if(o.material===vilaMat)o.material=m})}
