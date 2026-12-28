// grama com vento, partículas do bioma
const gm=sway(toon({vertexColors:true,side:T.DoubleSide}),'max(position.y,0.)*.22',true);
const touceira=(()=>{const P=[],N=[],C=[];const v=(p,c)=>{P.push(...p);N.push(0,1,0);C.push(c,c,c)};
for(let i=0;i<7;i++){const q=i*2.4,r=i?.08+.05*(i%4):0,x=Math.cos(q)*r,z=Math.sin(q)*r,h=.55+.55*hash(i,7),w=.045,dx=Math.cos(q*1.7),dz=Math.sin(q*1.7),t=.16+.2*hash(i,3),sx=-dz*w,sz=dx*w;
const a0=[x-sx,0,z-sz],a1=[x+sx,0,z+sz],m0=[x+dx*t*.35-sx*.7,h*.6,z+dz*t*.35-sz*.7],m1=[x+dx*t*.35+sx*.7,h*.6,z+dz*t*.35+sz*.7],p=[x+dx*t,h,z+dz*t];
v(a0,.55);v(a1,.55);v(m1,.95);v(a0,.55);v(m1,.95);v(m0,.95);v(m0,.95);v(m1,.95);v(p,1.25)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g})();
const grass=new T.InstancedMesh(touceira,gm,16000),go=new T.Object3D(),gc=new T.Color();grass.frustumCulled=false;grass.receiveShadow=true;S.add(grass);
const flowers=new T.InstancedMesh(tree([[cy(.015,.025,.5),0,.25,0x6a9a40],...[0,1,2,3,4].map(i=>{const g=new T.SphereGeometry(.075,6,3);g.scale(1,.22,.6);g.translate(.085,0,0);g.rotateY(i*1.2566);return[g,0,.52,0xffffff]}),[new T.SphereGeometry(.04,6,4),0,.55,0xffcc33]]),gm,900);flowers.frustumCulled=false;S.add(flowers);
// poeira: manchas macias em vez de bolinhas
const bola=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,2,16,16,15);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,32,32);return new T.CanvasTexture(c)})();
const puffs=[...Array(20)].map(()=>{const m=new T.Sprite(new T.SpriteMaterial({map:bola,color:0xe9d6b0,transparent:true,depthWrite:false}));m.visible=false;m.userData.t=1;S.add(m);return m});
let pn=0,step_=0,wasAir=false,squash=0;
function puff(p,k){for(let i=0;i<k;i++){const m=puffs[pn++%20];m.position.set(p.x+(Math.random()-.5),p.y+.2,p.z+(Math.random()-.5));m.userData.t=0;m.visible=true}}
// borboletas com asas recortadas, corpo e dobradiça
const flies=(()=>{const asa=d=>{const f=new T.Shape();f.moveTo(0,.02);f.bezierCurveTo(.05,.2,.24,.24,.23,.11);f.bezierCurveTo(.22,.03,.12,.01,.09,0);f.bezierCurveTo(.19,-.03,.17,-.16,.08,-.14);f.bezierCurveTo(.03,-.13,.01,-.06,0,-.02);const g=new T.ShapeGeometry(f,6);g.scale(d,1,1);g.rotateX(1.5708);return g},
asas=[asa(1),asa(-1)],corpo=new T.CylinderGeometry(.018,.012,.22,5);corpo.rotateX(1.5708);const escuro=new T.MeshBasicMaterial({color:0x2a2018});
return[...Array(10)].map((_,i)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:[0xffe066,0x9fd8ff,0xffa14a,0xffffff][i%4],side:T.DoubleSide});for(const d of asas){const p=new T.Group();p.add(new T.Mesh(d,m));g.add(p)}g.add(new T.Mesh(corpo,escuro));g.scale.setScalar(.8);S.add(g);return g})})();
let gx=1e9,gz=1e9;const cells=new Map();
// segunda camada, rala e larga, que leva o capim até longe sem ele surgir na frente do jogador
const gmLonge=sway(toon({vertexColors:true,side:T.DoubleSide}),'max(position.y,0.)*.18',true,'smoothstep(34.,50.,dh)*(1.-smoothstep(88.,124.,dh))');
const moita=(()=>{const P=[],N=[],C=[];for(let i=0;i<4;i++){const q=i*1.7,x=Math.cos(q)*.35,z=Math.sin(q)*.35,h=.7+.4*hash(i,11),dx=Math.cos(q*2.3),dz=Math.sin(q*2.3),w=.13;
for(const[p,c]of[[[x+dz*w,0,z-dx*w],.62],[[x-dz*w,0,z+dx*w],.62],[[x+dx*.25,h,z+dz*.25],1.2]]){P.push(...p);N.push(0,1,0);C.push(c,c,c)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g})();
const longe=new T.InstancedMesh(moita,gmLonge,11000);longe.frustumCulled=false;S.add(longe);
let lx=1e9,lz=1e9;const celas2=new Map();
const LIMPO=new Set(); // quadrados sem capim, para os itens aparecerem
const COR_CAPIM=[0x9ccc55,0x4f8a3c,0xc9a050,0xdfe8ee,0x7a8a45,0x6a4a40];
const temCapim=(x,z,y,bm,i,j)=>!(LIMPO.has(Math.round(x/1.3)+','+Math.round(z/1.3))||trilha(x,z)||posto(x,z,-10)||(lugar(x,z)&&(lugar(x,z).b>1||terra(x,z)))||y<1.5||y>60||((bm===2||bm===5)&&hash(i,j+7)<.93));
function semeiaLonge(p){const R1=[0,100,128][opt.detail];if(!R1){longe.count=0;return}if(Math.hypot(p.x-lx,p.z-lz)<5)return;lx=p.x;lz=p.z;let n=0;const step=2.3;if(celas2.size>50000)celas2.clear();
for(let i=Math.floor((lx-R1)/step);i*step<lx+R1;i++)for(let j=Math.floor((lz-R1)/step);j*step<lz+R1&&n<11000;j++){const x=(i+hash(i,j))*step,z=(j+hash(j,i))*step,d=Math.hypot(x-lx,z-lz);if(d>R1||d<26)continue;const key=i*65536+j;let c=celas2.get(key);if(c===undefined){const bm=biome(x,z),y=H(x,z);celas2.set(key,c=temCapim(x,z,y,bm,i,j)?[bm,y]:null)}if(!c)continue;
go.position.set(x,c[1]-.05,z);go.rotation.y=i+j*2;go.scale.setScalar(.8+noise(x/7,z/7)*.8);go.updateMatrix();longe.setMatrixAt(n,go.matrix);gc.setHex(COR_CAPIM[c[0]]);longe.setColorAt(n++,gc)}
longe.count=n;longe.instanceMatrix.needsUpdate=true;if(longe.instanceColor)longe.instanceColor.needsUpdate=true}
function sow(p){const step=[0,1.2,.85][opt.detail];if(!step){grass.count=flowers.count=0;return}if(Math.hypot(p.x-gx,p.z-gz)<2.5)return;gx=p.x;gz=p.z;let n=0,fn=0;const R0=53;if(cells.size>60000)cells.clear();
for(let i=Math.floor((gx-R0)/step);i*step<gx+R0;i++)for(let j=Math.floor((gz-R0)/step);j*step<gz+R0&&n<16000;j++){const x=(i+hash(i,j))*step,z=(j+hash(j,i))*step;if(Math.hypot(x-gx,z-gz)>R0)continue;const key=step+','+i+','+j;let cell=cells.get(key);if(!cell)cells.set(key,cell=[biome(x,z),H(x,z)]);const bm=cell[0],y=cell[1];if(!temCapim(x,z,y,bm,i,j))continue;
go.position.set(x,y,z);go.rotation.y=i+j;go.scale.setScalar(.6+noise(x/7,z/7)*.9);go.updateMatrix();grass.setMatrixAt(n,go.matrix);if(fn<900&&(bm<2||bm===3)&&hash(i+3,j)<(bm?.02:.05)){go.scale.setScalar(.8+hash(i,j));go.updateMatrix();flowers.setMatrixAt(fn,go.matrix);gc.setHex([0xffffff,0xff7a9a,0xffd23f,0x8fb8ff][Math.floor(hash(j+1,i)*4)]);flowers.setColorAt(fn++,gc)}gc.setHex(COR_CAPIM[bm]);grass.setColorAt(n++,gc)}
grass.count=n;flowers.count=fn;flowers.instanceMatrix.needsUpdate=true;if(flowers.instanceColor)flowers.instanceColor.needsUpdate=true;grass.instanceMatrix.needsUpdate=true;if(grass.instanceColor)grass.instanceColor.needsUpdate=true}
const dust=new Float32Array(600),dg=new T.BufferGeometry(),da=new T.BufferAttribute(dust,3);dg.setAttribute('position',da);
for(let i=0;i<600;i++)dust[i]=(hash(i,9)-.5)*60;
const dm=new T.PointsMaterial({size:.4,map:bola,transparent:true,depthWrite:false,opacity:.9}),motes=new T.Points(dg,dm);motes.frustumCulled=false;S.add(motes);
const tone=new T.Color();
function ambient(p,dt){const bm=biome(p.x,p.z);wind.value+=dt;sow(p);semeiaLonge(p);tone.setHex(BIO[bm][3]);S.fog.color.lerp(tone,dt);S.background.lerp(tone,dt);horizon.value.lerp(tone,dt);dm.color.setHex(BIO[bm][4]);
const fall=bm===3?-6:bm===5?4:0;for(let i=0;i<600;i+=3){dust[i]+=(bm===2?14:1)*dt;dust[i+1]+=(fall+Math.sin(wind.value+i)*.6)*dt;if(dust[i]>30)dust[i]-=60;if(dust[i+1]>18)dust[i+1]-=20;if(dust[i+1]<-2)dust[i+1]+=20}
da.needsUpdate=true;motes.position.copy(p);soundscape(bm,p,dt)}
const sea=new T.Mesh(new T.PlaneGeometry(2000,2000),new T.MeshPhongMaterial({color:0x2f7f95,transparent:true,opacity:.85,shininess:90,specular:0xffc890}));sea.rotation.x=-Math.PI/2;S.add(sea);
