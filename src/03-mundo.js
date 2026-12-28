let ground;const SZ=128,leaf=folhagemMat('.22'),pedraMat=folhagemMat(0),cy=(a,b,h)=>new T.CylinderGeometry(a,b,h,5,1,true),co=(r,h)=>new T.ConeGeometry(r,h,7,1,true),orb=r=>new T.SphereGeometry(r,7,5),W=0x5a3b28,
TREES=[[[cy(.3,.5,3),0,-1.8,W],[orb(2.2),0,.8,0x8cc63f],[orb(1.6),1.4,0,0x5b8c36],[orb(1.5),-1.2,1.6,0x79ab48]],
[[cy(.3,.5,6.4),0,-3.1,W],[co(2.6,3.4),0,0,0x1f4228],[co(2,3),0,1.7,0x2a5433],[co(1.3,2.6),0,3.3,0x386a40]],
[[cy(.55,.6,5),0,-.6,0x4f7a45],[cy(.3,.3,1.8),1,0,0x5d8a50],[cy(.3,.3,1.4),-1,.9,0x5d8a50],[orb(.55),0,1.9,0x5d8a50]],
[[cy(.3,.5,3),0,-1.8,W],[co(2.3,3),0,0,0x3f6658],[co(1.7,2.6),0,1.6,0xcfdde6],[co(1,2.2),0,3,0xffffff]],
[[cy(.25,.8,6),0,-.2,0x4a4032],[cy(.1,.2,3),.9,2,0x4a4032],[orb(1.3),-.8,2.6,0x66703c],[orb(.9),1.6,3.2,0x66744a]],
[[cy(.15,.55,6),0,-.2,0x1c1718],[cy(.06,.16,2.6),.8,1.8,0x1c1718],[cy(.06,.14,2),-.6,.8,0x1c1718],[orb(.25),.1,2.9,0xff6a20]]].map(tree),chunks=new Map(),leafStill=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
// versão distante dos pinheiros: tronco e duas copas
const tronco=(h,y)=>[new T.CylinderGeometry(.3,.45,h,3,1,true),0,y,0x4a3222],copa=(r,h,y,c)=>[new T.ConeGeometry(r,h,5,1,true),0,y,c],
LONGE={1:tree([tronco(6.4,-3.1),copa(2.7,3.8,.4,0x1f4a30),copa(1.8,3.2,2.6,0x2f6a44)]),3:tree([tronco(3,-1.8),copa(2.3,3.4,.3,0x3f6658),copa(1.4,3,2.3,0xdde8ee)])};
function build(cx,cz,res){const g=new T.PlaneGeometry(1,1,res+2,res+2),pos=g.attributes.position,col=[],c=new T.Color(),ox=cx*SZ,oz=cz*SZ,w=res+3;
for(let i=0;i<pos.count;i++){const a=i%w,b=Math.floor(i/w),u=Math.min(res,Math.max(0,a-1)),v=Math.min(res,Math.max(0,b-1)),x=ox+u/res*SZ,z=oz+v/res*SZ,y=H(x,z),skirt=a===0||b===0||a===w-1||b===w-1;
pos.setXYZ(i,x,skirt?y-8:y,z);const q=zone(x,z),k=(noise(x/9,z/9)-.5)*.12,bm=biome(x,z),hi=bm!==3&&y>60?0x8a7a70:0;const tr=trilha(x,z)||terra(x,z);for(let n=0;n<3;n++)col.push(tr&&y>.5?k+rgb(bm===3?0xb9c4d0:0xb08d5e)[n]:k+(y<1.5&&bm!==3?rgb(0xe8c88a)[n]:hi?rgb(hi)[n]:mix(q,j=>rgb(BIO[j][1])[n])))}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeBoundingSphere();
const mesh=new T.Mesh(g,ground);mesh.receiveShadow=true;const k={mesh,res,trees:null};
if(res>=8){const mx=ox+SZ/2,mz=oz+SZ/2,base=FLORA[biome(mx,mz)][0],sp=base*[1.6,1.2,1][opt.detail],lod=res===48?(opt.detail>0?0:1):res>=24?1:2,o=new T.Object3D(),lotes={};k.trunks=[];
for(let j=Math.ceil(oz/sp);j*sp<oz+SZ;j++)for(let i=Math.ceil(ox/sp);i*sp<ox+SZ;i++){const x=(i+(j&1)*.5)*sp+(hash(i,j)-.5)*3,z=j*sp+(hash(j,i)-.5)*3,y=H(x,z),bm=biome(x,z),[,esc,alt,regra]=FLORA[bm];if(y<(bm===4?-1:2.5)||y>75||!regra(x,z)||trilha(x,z)||posto(x,z,6)||lugar(x,z,6)||beacons.some(q=>Math.hypot(x-q.x,z-q.z)<48)||Math.hypot(x-ARENA.x,z-ARENA.z)<36||(res===12&&(i+j&1)))continue;
const e=esc*(.82+hash(i*3,j)*.4),nome=ESPECIES[bm][noise(x/55+3,z/55)>.62?1:0],l=lotes[nome]||(lotes[nome]=[]);if(l.length>=220)continue;o.position.set(x,y-.25,z);o.scale.set(e,e*alt,e);o.rotation.y=i*1.7+j*2.3;o.updateMatrix();l.push(o.matrix.clone());k.trunks.push([x,z,.45*e,y+TOPO[bm]*e*alt])}
k.trees=Object.entries(lotes).map(([nome,l])=>{const t=floraCopia(nome+lod),m=new T.InstancedMesh(t,leaf,l.length);l.forEach((q,i)=>m.setMatrixAt(i,q));m.castShadow=res===48&&opt.detail>0;m.receiveShadow=res===48;m.customDepthMaterial=floraSombra;t.boundingSphere=new T.Sphere(V(mx,H(mx,mz)+18,mz),175);S.add(m);return m})}
if(res>=24&&opt.detail>0){const mx=ox+SZ/2,mz=oz+SZ/2,bm=biome(mx,mz),o=new T.Object3D(),l=[],poe_=(x,z,e,ry)=>{const y=H(x,z);if(y<1||y>68||posto(x,z,2)||lugar(x,z,2)||l.length>=60)return;o.position.set(x,y-.15*e,z);o.scale.set(e,e*(.8+hash(x|0,z|0)*.4),e);o.rotation.y=ry;o.updateMatrix();l.push(o.matrix.clone())};
// marcos ao longo das trilhas, alternando os lados
TRILHAS.forEach(([c,n])=>{for(let t=20;t<1250;t+=22){const lado=(t/22&1)?1:-1,d=-Math.sin(t/60)*6+lado*6.6,x=c*t+n*d,z=n*t-c*d;if(x>=ox&&x<ox+SZ&&z>=oz&&z<oz+SZ){poe_(x,z,.75,t);poe_(x+c*1.3,z+n*1.3,.38,t*2)}}});
// afloramentos onde o terreno é íngreme
for(let x=ox+8;x<ox+SZ;x+=16)for(let z=oz+8;z<oz+SZ;z+=16){if(Math.hypot(H(x+3,z)-H(x-3,z),H(x,z+3)-H(x,z-3))>5&&!trilha(x,z)){poe_(x,z,2.4,x+z);poe_(x+2.6,z+1,1.3,x);poe_(x-1.5,z+2.4,.8,z)}}
if(l.length){const g2=floraCopia('pedra'+bm),r=new T.InstancedMesh(g2,pedraMat,l.length);l.forEach((q,i)=>r.setMatrixAt(i,q));r.receiveShadow=true;r.castShadow=res===48;g2.boundingSphere=new T.Sphere(V(mx,H(mx,mz),mz),150);k.rocks=r;S.add(r)}}
S.add(mesh);return k}
function drop(k){if(k.rocks){S.remove(k.rocks);k.rocks.dispose&&k.rocks.dispose()}S.remove(k.mesh);k.mesh.geometry.dispose();for(const t of k.trees||[]){S.remove(t);t.dispose&&t.dispose()}}
let center='',queue=[];
function stream(p,budget){const cx=Math.floor(p.x/SZ),cz=Math.floor(p.z/SZ),id=cx+','+cz;
if(id!==center){center=id;queue=[];const keep=new Set();
for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++){const d=Math.hypot(i,j);if(d>rad+.3)continue;const key=(cx+i)+','+(cz+j),res=d<1.5?48:d<4.3?24:12;keep.add(key);
const old=chunks.get(key);if(!old||old.res!==res)queue.push({key,x:cx+i,z:cz+j,res,d})}
for(const [key,k] of chunks)if(!keep.has(key)){drop(k);chunks.delete(key)}
queue.sort((a,b)=>a.d-b.d)}
while(budget-->0&&queue.length){const q=queue.shift(),old=chunks.get(q.key);chunks.set(q.key,build(q.x,q.z,q.res));if(old)drop(old)}}
