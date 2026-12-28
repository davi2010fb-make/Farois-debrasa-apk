function adorna(b,u,tipo,k){const cor={bruta:0x45424f,corredora:0xa86a50,sentinela:0x707786}[tipo];
if(b.traverse)b.traverse(m=>{if(m.material&&m.material.emissive&&m.material.emissive.getHex()===0&&m.material.color.g<.55&&m.material.color.b>=m.material.color.r){m.material.color.set(cor);m.material.flatShading=true}});
const g=(m,c=0x3399cc)=>{m.material.emissive.set(c);return m};
if(tipo==='corredora'){g(add(b,ball(.24),0xffd27a,0,3.02,.78,1.3,1,.5),0xcc6600);add(b,ball(.09),0x22141a,0,3.02,.9);
for(const d of[-1,1]){add(b,new T.ConeGeometry(.12,1.3,8),0xc98a62,d*.55,3.75,-.15).rotation.set(-.5,0,-d*.45);for(let i=0;i<3;i++)add(u.arms[d<0?0:1].userData.knee,new T.ConeGeometry(.07,.45,6),0xf0dcc0,(i-1)*.14,-.95,.35).rotation.x=1.9}
for(let i=0;i<6;i++)g(add(b,new T.OctahedronGeometry(.22-i*.025),0xffa050,Math.sin(i)*.15,1.5-i*.16,-.8-i*.3,.7,1,1.6),0x993300)}
if(tipo==='bruta'){add(b,cyl(.1,.18,1.5,8),0x5a3b28,-.8,3.75,-.5).rotation.z=.25;for(const [x,y,r] of[[-1.05,4.55,.55],[-.6,4.8,.42],[-1.35,4.2,.35]])add(b,stone(r,.5),0x5f9236,x,y,-.5);
for(let i=0;i<12;i++)add(b,ring(.16,.045),0x8a8578,-1.1+i*.2,2.75-Math.sin(i/11*3.14)*1.1,.95).rotation.y=i%2*1.2;
const m=u.arms[1].userData.knee;add(m,stone(.75,.55),0x35323e,0,-.95,.1);for(let i=0;i<7;i++)add(m,new T.ConeGeometry(.14,.55,6),0xd8cfc0,Math.cos(i)*.62,-.95+Math.sin(i*2)*.45,Math.sin(i)*.62).rotation.set(Math.sin(i)*1.57,0,-Math.cos(i)*1.57)}
if(tipo==='sentinela'){for(let i=0;i<14;i++){const a=i*2.4;add(b,ball(.09,8),0x7fae4a,Math.cos(a)*.9,2.75+Math.sin(a*3)*.12,Math.sin(a)*.5,1.6,.35,1.6)}
for(let i=0;i<4;i++)add(b,cyl(.025,.025,.25,6),0xe8e0cc,-.95+i*.13,3.08,-.1);for(let i=0;i<4;i++)add(b,ball(.07,8),i%2?0xffffff:0xff7a9a,-.95+i*.13,3.24,-.1,1,.6,1);
for(let i=0;i<5;i++)g(add(b,box(.04,.2+i%2*.12,.02),0x8fd8ff,-.32+i*.16,1.62+(i%3)*.07,.83)).rotation.z=(i-2)*.4;if(k%2)add(b,stone(.2),0x555c6a,.55,3.55,.1)}}
const GOLD_=0xe8b04a,beacons=[],foes=[];
for(let i=0;i<5;i++){const a=i*1.2566+.5;let r=1200,x,z;do{x=Math.cos(a)*r;z=Math.sin(a)*r;r-=8}while(H(x,z)<5&&r>60);
const y=H(x,z),b=new T.Group();b.position.set(x,y,z);S.add(b);
add(b,lathe([[0,0],[5,0],[4.8,.8],[4,1],[0,1]]),0x7b7266,0,0,0);
for(let k=0;k<22;k++){const q=k*.2856;add(b,stone(.65,.5),k%3?0x8a8174:0x6d675e,Math.cos(q)*4.5,.8,Math.sin(q)*4.5,1.1,.8,1)}
add(b,lathe([[2.9,1],[2.45,2.5],[2.15,5],[1.95,8],[1.85,11],[2.1,12.3],[0,12.3]]),0xe6dac0,0,0,0);
for(const [h,r] of[[3.6,2.34],[7.2,2.04],[10.6,1.9]]){add(b,new T.CylinderGeometry(r-.03,r+.05,1.1,28,1,true),0xa8432f,0,h,0);for(const d of[-.55,.55])add(b,ring(r+(d<0?.05:-.01),.07),0xd9cbb0,0,h+d,0).rotation.x=1.57}
add(b,box(1.3,1.9,.5),0x4a2f22,0,1.95,2.62);add(b,cyl(.65,.65,.5),0x4a2f22,0,2.9,2.62).rotation.x=1.57;add(b,ring(.74,.14),0x8a8174,0,2.9,2.9);add(b,ball(.09),0xe8b04a,.35,2,2.9);
for(const [h,z] of[[5.3,2.2],[8.8,1.98]]){add(b,box(.55,.8,.2),0xffd166,0,h,z).material.emissive.set(0x885500);add(b,box(.75,.13,.4),0x7b7266,0,h-.47,z);add(b,box(.06,.8,.24),0x3a3440,0,h,z);add(b,ring(.34,.07),0x7b7266,0,h+.4,z,1,.6,1)}
add(b,lathe([[0,12.2],[2,12.2],[2.8,12.6],[2.8,12.9],[0,12.9]]),0x5b5560,0,0,0);add(b,ring(2.65,.08),0x3a3440,0,14,0).rotation.x=1.57;
for(let k=0;k<16;k++){const q=k*.3927;add(b,cyl(.05,.05,1.1,8),0x3a3440,Math.cos(q)*2.65,13.45,Math.sin(q)*2.65);if(k%2===0)add(b,cyl(.07,.07,2.6,8),0x3a3440,Math.cos(q)*1.75,14.2,Math.sin(q)*1.75)}
add(b,lathe([[2.3,15.4],[2.1,15.6],[1.6,16.5],[.7,17.1],[.15,17.3],[0,17.3]]),0x26324f,0,0,0);add(b,ball(.3),0xe8b04a,0,17.5,0);add(b,cyl(.03,.06,1.2,8),0xe8b04a,0,18.1,0);
const top=part(b,new T.OctahedronGeometry(2),0x3a3f55,0,14,0);top.userData.fica=true;
const ray=new T.Mesh(new T.CylinderGeometry(1,1,160,8,1,true),new T.MeshBasicMaterial({color:0x8fd8ff,transparent:true,opacity:.35,fog:false}));ray.position.y=94;b.add(ray);
beacons.push({x,y,z,top,ray,lit:false});
for(let k=0;k<3+i;k++){const f=new T.Group(),q=k*6.283/(3+i);S.add(f);
ink=true;const body=new T.Group();f.add(body);const rock=(r,c,px,py,pz,sx,sy,sz)=>add(body,stone(r),c,px,py,pz,sx,sy,sz),glow=m=>{m.material.emissive.set(0x3399cc);return m};
rock(.9,0x6b7280,0,2.05,-.05,1.25,1,.9);rock(.5,0x7d8494,-.38,2.2,.5,1,1,.55);rock(.5,0x7d8494,.38,2.2,.5,1,1,.55);rock(.42,0x4a505d,0,1.55,.1,1.3,.7,1);rock(.52,0x555c6a,0,1.15,0,1.15,.75,.95);
rock(.46,0x808798,0,3,.25,1,.92,1);rock(.3,0x555c6a,0,3.22,.5,1.5,.35,.8);rock(.27,0x555c6a,0,2.75,.56,1.3,.6,1);
for(const d of[-1,1]){rock(.62,0x737a88,d*1.12,2.48,0);rock(.3,0x808798,d*1.5,2.7,.1);rock(.45,0x5d7a4a,d*1.1,2.93,-.05,1.2,.4,1.1);glow(add(body,ball(.075),0xbfeaff,d*.18,3.05,.68,1.4,.65,1));add(body,lathe([[0,0],[.15,0],[.11,.25],[.05,.55],[0,.72]]),0xc9bda0,d*.32,3.28,.05).rotation.z=-d*.6}
for(const [px,py,h] of[[-.4,2.6,.9],[.05,2.85,1.25],[.45,2.45,.75],[.2,2.2,.5]])glow(add(body,new T.ConeGeometry(.15,h,6),0x8fd8ff,px,py,-.75)).rotation.x=-.85;
glow(add(body,ball(.22,8),0x8fd8ff,0,2.05,.82,1,1.35,.6));glow(add(body,ring(.34,.035),0x8fd8ff,0,2.05,.8));rock(.45,0x5d7a4a,-.3,2.7,-.35,1.3,.45,1.2);
f.userData={legs:[-.42,.42].map(s=>limb(body,s,1,.85,.25,0x4a505d,0x59606e)),arms:[-1.25,1.25].map(a=>{const g=limb(body,a,2.3,1.35,.27,0x59606e,0x6b7280),k=g.userData.knee;add(g,stone(.36),0x737a88,0,-.45,0);add(k,stone(.42),0x666d7a,0,-.62,.08,1,1.15,1);for(const x of[-.22,0,.22])add(k,capsule(.1,.06,.25),0x4a505d,x,-.9,.22).rotation.x=-.4;return g})};
ink=false;f.position.set(x+Math.cos(q)*12,0,z+Math.sin(q)*12);f.position.y=H(f.position.x,f.position.z);
const nome_=k%5===4?'bruta':k%3===2?'corredora':'sentinela',tipo=TIPOS[nome_];adorna(body,f.userData,nome_,k);f.scale.setScalar(tipo.escala);if(nome_==="corredora"){f.scale.x*=.72;f.scale.z*=.82}foes.push({m:f,body,b:i,tipo,hp:tipo.hp,cool:0,home:f.position.clone()})}}
