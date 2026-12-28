const SZ=128,ground=new T.MeshLambertMaterial({vertexColors:true,flatShading:true}),leaf=sway(new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}),'max(position.y+1.,0.)*.05'),cy=(a,b,h)=>new T.CylinderGeometry(a,b,h,5,1,true),co=(r,h)=>new T.ConeGeometry(r,h,7,1,true),orb=r=>new T.SphereGeometry(r,7,5),W=0x5a3b28,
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
if(res>=16){const mx=ox+SZ/2,mz=oz+SZ/2,bm=biome(mx,mz),[base,esc,alt,regra]=FLORA[bm],sp=base*[1.6,1.2,1][opt.detail],t=(res<48&&LONGE[bm]||res===48&&opt.detail===2&&HI[bm]||TREES[bm]).clone(),m=new T.InstancedMesh(t,leaf,220),o=new T.Object3D();let n=0;k.trunks=[];
for(let j=Math.ceil(oz/sp);j*sp<oz+SZ;j++)for(let i=Math.ceil(ox/sp);i*sp<ox+SZ&&n<220;i++){const x=(i+(j&1)*.5)*sp+(hash(i,j)-.5)*3,z=j*sp+(hash(j,i)-.5)*3,y=H(x,z);if(y<(bm===4?-1:2.5)||y>75||!regra(x,z)||trilha(x,z)||lugar(x,z,6)||beacons.some(q=>Math.hypot(x-q.x,z-q.z)<48)||Math.hypot(x-ARENA.x,z-ARENA.z)<36)continue;
const e=esc*(.85+hash(i*3,j)*.35);o.position.set(x,y+(bm===1?4.9:2.8)*e*alt,z);o.scale.set(e,e*alt,e);o.rotation.y=i+j*2;o.updateMatrix();m.setMatrixAt(n++,o.matrix);k.trunks.push([x,z,.45*e,y+(bm===1?6.7:4.6)*e*alt])}
m.count=n;m.castShadow=res===48&&opt.detail===2;t.boundingSphere=new T.Sphere(V(mx,H(mx,mz)+15,mz),170);k.trees=m;S.add(m)}
if(res===48&&opt.detail>0){const g2=deco.clone(),r=new T.InstancedMesh(g2,leafStill,24),o=new T.Object3D();let n=0;for(let i=0;i<24;i++){const x=ox+hash(cx*13+i,cz+4)*SZ,z=oz+hash(cz*17+i,cx+8)*SZ,y=H(x,z);if(y<2||y>60||lugar(x,z))continue;o.position.set(x,y,z);o.rotation.y=i*2;o.scale.setScalar(.5+hash(i,cx*3+cz)*1.3);o.updateMatrix();r.setMatrixAt(n++,o.matrix)}
r.count=n;r.receiveShadow=true;g2.boundingSphere=new T.Sphere(V(ox+SZ/2,H(ox+SZ/2,oz+SZ/2),oz+SZ/2),150);k.rocks=r;S.add(r)}
S.add(mesh);return k}
function drop(k){if(k.rocks){S.remove(k.rocks);k.rocks.geometry.dispose();k.rocks.dispose&&k.rocks.dispose()}S.remove(k.mesh);k.mesh.geometry.dispose();if(k.trees){S.remove(k.trees);k.trees.geometry.dispose();k.trees.dispose&&k.trees.dispose()}}
let center='',queue=[];
function stream(p,budget){const cx=Math.floor(p.x/SZ),cz=Math.floor(p.z/SZ),id=cx+','+cz;
if(id!==center){center=id;queue=[];const keep=new Set();
for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++){const d=Math.hypot(i,j);if(d>rad+.3)continue;const key=(cx+i)+','+(cz+j),res=d<1.5?48:d<3.5?16:8;keep.add(key);
const old=chunks.get(key);if(!old||old.res!==res)queue.push({key,x:cx+i,z:cz+j,res,d})}
for(const [key,k] of chunks)if(!keep.has(key)){drop(k);chunks.delete(key)}
queue.sort((a,b)=>a.d-b.d)}
while(budget-->0&&queue.length){const q=queue.shift(),old=chunks.get(q.key);chunks.set(q.key,build(q.x,q.z,q.res));if(old)drop(old)}}
