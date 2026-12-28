for(const l of MAPA){const g=new T.Group();g.position.set(l.x,H(l.x,l.z),l.z);S.add(g);const R_=l.raio*.6;
const roda=(n,fn,r=R_)=>{for(let i=0;i<n;i++){const a=i*6.283/n;fn(Math.cos(a)*r,Math.sin(a)*r,a,i)}};
if(l.b===92){add(g,cyl(1.5,4,34,4),0xe9c98a,0,17,0);add(g,new T.ConeGeometry(2.4,4,4),0xe8b04a,0,36,0);roda(10,(x,z,a,i)=>add(g,cyl(1.6,1.9,6+i%3*4),0xd4a96a,x,3+i%3*2,z))}
if(l.b===93){add(g,new T.OctahedronGeometry(6),0xbfeaff,0,10,0,.7,2,.7);roda(9,(x,z,a)=>add(g,box(3,12,2),0xaebfd4,x,6,z).rotation.y=-a)}
if(l.b===9)roda(5,(x,z,a)=>{for(const p of[-2.5,2.5])for(const q of[-2.5,2.5])add(g,cyl(.35,.35,7),0x4a3a28,x+p,3.5,z+q);add(g,box(7.5,.6,7.5),0x6b5436,x,7,z);add(g,box(5,4,5),0x7a6444,x,9.3,z);add(g,new T.ConeGeometry(5,4,6),0x66744a,x,13.3,z)});
if(l.b===95){add(g,new T.TorusGeometry(9,2.5,5,10),0x3a2f36,0,1,0).rotation.x=1.57;add(g,cyl(7,7,.6,10),0xff6a20,0,.6,0).material.emissive.set(0xaa3300);roda(11,(x,z,a,i)=>add(g,new T.ConeGeometry(2.5,10+i%4*5,5),0x2a2228,x,5+i%4*2.5,z))}
l.g=g}
