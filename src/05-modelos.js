function part(parent,geo,c,x,y,z){const m=new T.Mesh(geo,mat(c));m.castShadow=true;m.position.set(x,y,z);parent.add(m);return m}
const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n),ball=(r,n=11)=>new T.SphereGeometry(r,n,8),ring=(r,t)=>new T.TorusGeometry(r,t,6,20),
lathe=pts=>new T.LatheGeometry(pts.map(q=>new T.Vector2(q[0],q[1])),18);
function add(par,geo,c,x,y,z,sx=1,sy=1,sz=1){const m=part(par,geo,c,x,y,z);m.scale.set(sx,sy,sz);return m}
function stone(r,amt=.35){const g=new T.SphereGeometry(r,10,7),p=g.attributes.position,a=p.array;
for(let i=0;i<p.count*3;i+=3){const u=a[i]/r,v=a[i+1]/r,w=a[i+2]/r,k=1+(noise(u*2.4+w*1.7+5,v*2.4-w)-.5)*amt+(noise(u*6+w*5,v*6)-.5)*amt*.35;a[i]*=k;a[i+1]*=k;a[i+2]*=k}g.computeVertexNormals();return g}
const capsule=(a,b,h)=>lathe([[0,-h-b*.8],[b*.75,-h-b*.55],[b,-h],[(a+b)*.54,-h*.6],[a*1.08,-h*.25],[a,0],[a*.75,a*.55],[0,a*.8]]);
function limb(par,x,y,len,w,c,foot){const g=new T.Group();g.position.set(x,y,0);par.add(g);add(g,capsule(w*1.15,w*.82,len/2),c,0,0,0);
const k=new T.Group();k.position.set(0,-len/2,0);g.add(k);add(k,capsule(w*.82,w*.62,len*.4),c,0,0,0);add(k,lathe([[0,-.2],[w*.95,-.18],[w*.85,.02],[w*1.08,.1],[0,.1]]),foot,0,-len*.34,0);add(k,ring(w*.98,w*.13),0xe8b04a,0,-len*.27,0).rotation.x=1.57;
add(k,ball(w),foot,0,-len/2,w*.55,1.12,.8,1.65);add(k,ball(w*.55),foot,w*.6,-len/2+w*.25,w*.7);g.userData.knee=k;return g}
// peças do herói modeladas no Blender (dados em 04b)
function peca(par,d,esc=4096){const bin=s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer};
const p=new Int16Array(bin(d[0])),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(p,v=>v/esc),3));
g.setAttribute('normal',new T.BufferAttribute(new Int8Array(bin(d[1])),3,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(bin(d[2])),3,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin(d[3])),1));marcar(g,{ouro:[0xe6b04a]});
const m=new T.Mesh(g,materialPBR({vertexColors:true,side:T.DoubleSide,emissive:0x0c0806},{recorta:false,liso:true}));m.castShadow=true;m.userData.fica=1;par.add(m);return m}
function membro(par,x,y,len,alto,baixo){const g=new T.Group();g.position.set(x,y,0);par.add(g);peca(g,alto);const k=new T.Group();k.position.set(0,-len/2,0);g.add(k);peca(k,baixo);g.userData.knee=k;return g}
const P=new T.Group();S.add(P);
const GOLD=0xe8b04a,LEATHER=0x5a3b28;
const legs=[[-.22,'E'],[.22,'D']].map(([x,l])=>membro(P,x,1.58,1.43,HEROI['coxa'+l],HEROI['canela'+l])),arms=[[-.5,'E'],[.5,'D']].map(([x,l])=>membro(P,x,2.48,1.14,HEROI['braco'+l],HEROI['ante'+l]));
peca(P,HEROI.tronco);
const head=new T.Group();head.position.set(0,2.83,0);P.add(head);head.scale.setScalar(.82);peca(head,HEROI.cabeca);
const olhos=new T.Group();olhos.position.y=.48;head.add(olhos);peca(olhos,HEROI.palpebra);olhos.visible=false;
const lamp=new T.Group();lamp.position.set(-.45,1.77,.2);P.add(lamp);add(lamp,cyl(.012,.012,.2,6),LEATHER,0,-.1,0);add(lamp,new T.ConeGeometry(.13,.1,6),0x3a3440,0,-.22,0);
add(lamp,ball(.085),0xffc35a,0,-.34,0,1,1.2,1).material.emissive.set(0xbb6600);for(let i=0;i<4;i++)add(lamp,box(.018,.22,.018),0x3a3440,Math.cos(i*1.57)*.1,-.34,Math.sin(i*1.57)*.1);add(lamp,cyl(.11,.09,.05,6),0x3a3440,0,-.47,0);
const tails=[];let link=P;for(let i=0;i<5;i++){const g=new T.Group();g.position.set(i?0:.2,i?-.19:2.68,i?0:-.38);link.add(g);peca(g,HEROI.cachecol).scale.set(1.7-i*.2,1,2.4-i*.3);tails.push(g);link=g}
const cape=new T.Group();cape.position.set(0,2.6,-.3);P.add(cape);
// a capa é um pano: cada altura dobra um pouco mais que a de cima e ondula com o movimento
const capaM=peca(cape,HEROI.capa),capaG=capaM.geometry,capa0=capaG.attributes.position.array.slice(),CURVA=new Float32Array(26),QUEDA=2.05;capaM.frustumCulled=false;
function pano(base,curva,onda,t){let y=0,z=0;const passo=QUEDA/12;for(let i=0;i<=12;i++){CURVA[i*2]=y;CURVA[i*2+1]=z;const k=(i+.5)/12,a=Math.min(1.5,base+curva*k*k)+Math.sin(t*9-k*6)*onda*k;y-=Math.cos(a)*passo;z-=Math.sin(a)*passo}
const p=capaG.attributes.position,v=p.array;for(let i=0;i<v.length;i+=3){const d=Math.max(0,Math.min(.999,-capa0[i+1]/QUEDA))*12,j=d|0,f=d-j,k=d/12;
v[i]=capa0[i]+Math.sin(t*7-k*5+capa0[i]*3)*onda*.25*k;v[i+1]=CURVA[j*2]+(CURVA[j*2+2]-CURVA[j*2])*f;v[i+2]=capa0[i+2]+CURVA[j*2+1]+(CURVA[j*2+3]-CURVA[j*2+1])*f}p.needsUpdate=true}
const staff=new T.Group();staff.position.set(.74,1.7,.3);P.add(staff);add(staff,lathe([[0,-1],[.05,-.98],[.06,0],[.075,.2],[.06,.5],[.065,1.2],[.1,1.5],[0,1.52]]),LEATHER,0,0,0);for(const h of[-.95,-.1,.02,.14,1.35])add(staff,ring(.075,.025),GOLD,0,h,0).rotation.x=1.57;
add(staff,ring(.3,.045),GOLD,0,1.78,0);for(const x of[-.2,.2])add(staff,capsule(.02,.08,.3),GOLD,x,1.62,0).rotation.z=x*2.6;
const gem=add(staff,ball(.19,6),0xffb347,0,1.78,0,.85,1.35,.85);gem.material.emissive.set(0xcc5500);
const wing=new T.Group();wing.position.set(0,3.05,-.55);wing.visible=false;P.add(wing);for(const d of[-1,1]){for(let i=0;i<9;i++){const q=add(wing,ball(.45),i%2?0xffe2b0:0xf4c678,d*(.5+i*.34),.3+i*.06,-.1-i*.045,.42,.05,1.6-i*.11);q.rotation.z=d*.18;q.rotation.y=d*i*.07}add(wing,capsule(.07,.04,2.9),LEATHER,d*.2,.34,.3).rotation.z=d*1.74}
ink=false;const rig=new T.Group();for(const c of (P.children||[]).slice())rig.add(c);P.add(rig);
function gait(l,ph,S,duty,lift,hipH,L,w,lean){let z,y=0;ph%=1;if(ph<duty)z=S*(.5-ph/duty);else{const u=(ph-duty)/(1-duty);z=S*(smooth(u)-.5);y=.28*Math.sin(u*Math.PI)}
z*=w;const dy=Math.max(.2,hipH-y*w-lift),a=Math.acos(Math.min(.999,Math.hypot(z,dy)/(2*L)));l.rotation.x=-(Math.atan2(z,dy)+a)-lean;l.userData.knee.rotation.x=2*a}
const TIPOS={sentinela:{hp:3,v:4,dano:10,escala:1,brasas:2},corredora:{hp:2,v:6.5,dano:6,escala:.7,brasas:3},bruta:{hp:7,v:2.8,dano:22,escala:1.5,brasas:8}};
const SKILLS={vida:{nome:'Vida',max:5,custo:8},folego:{nome:'Fôlego',max:5,custo:6},forca:{nome:'Força',max:3,custo:15}};
let upg={},em=0,combo=0,lastHit=-9,slam=false,airborne=false,slow=0;const lv=k=>upg[k]||0,maxHp=()=>100+lv('vida')*20,maxSt=()=>100+lv('folego')*20;
arms[1].userData.knee.add(staff);staff.position.set(.035,-.56,.11);
