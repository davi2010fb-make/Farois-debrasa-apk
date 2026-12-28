// PLANTA DO MAPA: [nome, bioma, desvio do ângulo, distância, raio]
const MAPA=[['Vila das Brasas',0,1.6,150,45],['Pomar Velho',0,3.8,280,40],['Mirante do Começo',0,5.6,300,25],
['Árvore-Mãe',1,0,800,55],['Clareira dos Vaga-lumes',1,-.3,1500,40],['Ruínas na Mata',1,.3,1850,40],
['Grande Obelisco',2,0,800,55],['Oásis Azul',2,-.3,1500,45],['Cemitério de Pilares',2,.3,1850,40],
['Círculo de Gelo',3,0,800,55],['Acampamento Branco',3,-.3,1500,40],['Agulhas do Norte',3,.3,1850,40],
['Vila Palafita',4,0,800,55],['Poço dos Sussurros',4,-.3,1500,40],['Cais Afundado',4,.3,1850,40],
['Coroa de Cinzas',5,0,800,55],['Forja Antiga',5,-.3,1500,40],['Campo de Espinhos',5,.3,1850,40]].map(([nome,b,o,r,raio])=>{const a=b?(b-1)*1.2566+.5+o:o,x=Math.cos(a)*r,z=Math.sin(a)*r;return{nome,b,x,z,raio,y:nome==='Vila Palafita'?-.45:Math.max(1,H0(x,z))}});
const TRILHAS=[0,1,2,3,4].map(i=>[Math.cos(i*1.2566+.5),Math.sin(i*1.2566+.5)]);
const trilha=(x,z)=>TRILHAS.some(([c,n])=>{const t=x*c+z*n;return t>0&&t<1250&&Math.abs(x*n-z*c+Math.sin(t/60)*6)<5});
// postos entre os lugares, à beira das trilhas: um acampamento e um santuário por bioma, e dois nos Campos
const POSTOS=(()=>{const l=[],plano=(x,z)=>{const h=[[0,0],[16,0],[-16,0],[0,16],[0,-16],[11,11],[-11,-11]].map(([a,b])=>H0(x+a,z+b));return Math.min(...h)>1.6&&Math.max(...h)-Math.min(...h)<7};
const acha=(a,r,lado)=>{for(let d=0;d<260;d+=10)for(const s of[lado,-lado,lado*2,-lado*2]){const t=r+d,x=Math.cos(a)*t-Math.sin(a)*s,z=Math.sin(a)*t+Math.cos(a)*s;if(plano(x,z)&&!MAPA.some(m=>Math.hypot(x-m.x,z-m.z)<m.raio+45))return{x,z}}return null};
const poe=(q,b,k,nome)=>{if(q)l.push({...q,b,k,nome,id:l.length,y:Math.max(1.6,H0(q.x,q.z))})};
const NOMES=[['Pouso da Coruja','Santuário das Raízes'],['Parada das Caravanas','Santuário do Sol'],['Abrigo do Alpinista','Santuário do Gelo'],['Trapiche do Pescador','Santuário das Águas'],['Posto da Guarda','Santuário da Forja']];
NOMES.forEach(([c,s],i)=>{const a=i*1.2566+.5;poe(acha(a,430,34),i+1,0,c);poe(acha(a,960,40),i+1,1,s)});
poe(acha(1.13,210,0||20),0,0,'Sítio do Lenhador');poe(acha(3.64,240,20),0,0,'Sítio da Colina');return l})();
const posto=(x,z,m=0)=>POSTOS.some(p=>Math.abs(x-p.x)<30+m&&Math.abs(z-p.z)<30+m&&Math.hypot(x-p.x,z-p.z)<22+m);
const lugar=(x,z,m=0)=>MAPA.find(l=>Math.abs(x-l.x)<l.raio+m&&Math.abs(z-l.z)<l.raio+m&&Math.hypot(x-l.x,z-l.z)<l.raio+m);
// casas e construções dos Campos (posições locais); o chão é de terra só na praça e nos caminhos
const PLANTA=[['casaA',-24,-12],['casaB',-25,11],['casaB',24,-13],['casaA',25,11],['casaA',13,28],['casaB',-14,28],['moinho',-4,-32]];
function terra(x,z){if(posto(x,z,-13+noise(x/4,z/4)*3))return true;const l=lugar(x,z);if(!l)return false;if(l.b===1)return Math.hypot(x-l.x,z-l.z)<(l===MAPA[5]?22:8)+noise(x/4,z/4)*3;if(l.b===4)return Math.hypot(x-l.x,z-l.z)<l.raio-6;if(l.b!==0){const u=x-l.x,v=z-l.z;return Math.hypot(u,v)<13+noise(x/4,z/4)*3||v>0&&v<l.raio&&Math.abs(u)<4+noise(x/3,z/3)}const u=x-l.x,v=z-l.z,d=Math.hypot(u,v);
if(l!==MAPA[0])return d<7;if(d<13+noise(x/4,z/4)*3)return true;return PLANTA.some(([,a,b])=>{const t=Math.max(0,Math.min(1,(u*a+v*b)/(a*a+b*b)));return t<.82&&Math.hypot(u-a*t,v-b*t)<1.7+noise(x/3,z/3)})}
function H(x,z){let h=H0(x,z);const l=lugar(x,z,30);if(l)h+=(l.y-h)*smooth((l.raio+30-Math.hypot(x-l.x,z-l.z))/30);
for(const p of POSTOS)if(Math.abs(x-p.x)<40&&Math.abs(z-p.z)<40){const d=Math.hypot(x-p.x,z-p.z);if(d<40)h+=(p.y-h)*smooth((40-d)/18)}return h}
// arena do chefe dos Campos: procura, perto da vila, um chão seco e sem relevo forte
const ARENA=(()=>{const v=MAPA[0];for(const r of[125,145,105,170,200,230])for(let i=0;i<24;i++){const x=v.x+Math.cos(i*.2618)*r,z=v.z+Math.sin(i*.2618)*r;
if(MAPA.some(l=>Math.hypot(x-l.x,z-l.z)<l.raio+55))continue;const h=[[0,0]].concat(...[14,30].map(d=>[...Array(12)].map((_,k)=>[Math.cos(k*.5236)*d,Math.sin(k*.5236)*d]))).map(([a,b])=>H0(x+a,z+b));
if(Math.min(...h)>2.5&&Math.max(...h)-Math.min(...h)<9)return{x,z}}return{x:v.x+125,z:v.z+35}})();
const perto=(v,p)=>Math.abs(((v%p)+p)%p-p/2);
// cada bioma planta do seu jeito: [espaçamento, escala, altura, regra]
const FLORA=[[14,1.9,1.1,(x,z)=>Math.hypot(perto(x,170),perto(z,170))<48],
[11,3.1,1.35,()=>true],
[15,2,1.2,(x,z)=>MAPA.some(l=>l.b===2&&Math.abs(Math.hypot(x-l.x,z-l.z)-l.raio-22)<16)],
[12,2.6,1.25,(x,z)=>Math.sin((x+z*.6)/38)>.25],
[10,2.3,1.15,(x,z)=>Math.hypot(perto(x,75),perto(z,75))<22],
[13,2.2,1.2,(x,z)=>MAPA.some(l=>{const d=Math.hypot(x-l.x,z-l.z);return l.b===5&&d<230&&perto(d,44)<6})]];
const ramp=new T.DataTexture(new Uint8Array([120,195,255]),3,1,T.LuminanceFormat);ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
const toon=o=>new T.MeshToonMaterial(Object.assign({gradientMap:ramp},o)),mat=c=>new T.MeshLambertMaterial({color:c,map:grao});
const grao=(()=>{const cv=document.createElement('canvas');if(!cv.getContext)return null;cv.width=cv.height=128;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);
for(let i=0;i<2600;i++){const v=200+Math.random()*55|0;x.fillStyle=`rgb(${v},${v},${v-6})`;x.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*3,1)}
const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const inkMat=new T.ShaderMaterial({side:T.BackSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.032,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(.11,.07,.09,1.);}'});let ink=false;
function tree(parts){const P=[],N=[],C=[];
for(const [geo,x,y,hex] of parts){geo.translate(x,y,0);const g=geo.index?geo.toNonIndexed():geo,c=rgb(hex),a=g.attributes.position.array;
const nm=g.attributes.normal.array;for(let i=0;i<a.length;i+=3){const sh=.82+.25*(nm[i+1]||0);P.push(a[i],a[i+1],a[i+2]);C.push(c[0]*sh,c[1]*sh,c[2]*sh)}N.push(...g.attributes.normal.array)}
const out=new T.BufferGeometry();out.setAttribute('position',new T.Float32BufferAttribute(P,3));out.setAttribute('normal',new T.Float32BufferAttribute(N,3));out.setAttribute('color',new T.Float32BufferAttribute(C,3));return out}
const blob=(r,x,y,z,hex,sy=.8)=>{const g=new T.SphereGeometry(r,7,5),a=g.attributes.position.array;for(let i=0;i<a.length;i+=3){const k=1+(hash(Math.round(a[i]*9),Math.round(a[i+1]*9+a[i+2]*5))-.5)*.45;a[i]*=k;a[i+1]*=k*sy;a[i+2]*=k}g.computeVertexNormals();g.translate(0,0,z);return[g,x,y,hex]},
limbT=(x,y,rz,len,w,hex)=>{const g=new T.CylinderGeometry(w*.4,w,len,5,1,true);g.rotateZ(rz);return[g,x,y,hex]},
pine=(dark,mid,top,alto)=>[limbT(0,alto?-2:-1,0,alto?6.4:4.2,alto?.42:.5,0x4a3222),...[0,1,2,3,4].map(i=>[new T.ConeGeometry(2.7-i*.45,2,9,1,true),0,-.5+i*1.05,i<2?dark:i<4?mid:top])],
HI=[[limbT(0,-1.2,0,3.8,.55,0x6a4630),limbT(.7,.2,-.8,2,.2,0x6a4630),limbT(-.7,.4,.8,1.8,.18,0x6a4630),blob(1.7,0,1.8,0,0x8cc63f),blob(1.2,1.5,.9,.3,0x6fae3a),blob(1.2,-1.4,1.2,-.3,0xa4d44a),blob(1,.2,2.9,.4,0xc2e05a),blob(1,-.3,1,1.2,0x5fa043)],
pine(0x1f5c4a,0x2c7a58,0x4a9c66,true),null,pine(0x3f6658,0xbcd0da,0xffffff),
[limbT(0,-.4,.08,5.6,.7,0x4a4032),limbT(.9,1.7,-.9,2.4,.22,0x4a4032),limbT(-.8,2.2,.9,2,.18,0x4a4032),blob(1.2,1.8,2.4,0,0x66703c,.5),blob(1,-1.5,2.8,.2,0x66744a,.5),blob(.8,0,3.2,-.4,0x7a8448,.5)],
[limbT(0,-.4,-.06,5.6,.6,0x1c1718),limbT(.8,1.2,-1,2.2,.2,0x1c1718),limbT(-.7,.4,.9,1.7,.18,0x1c1718),limbT(.3,2.6,-.4,1.6,.14,0x241a18),blob(.2,.65,3.3,0,0xff6a20,1),blob(.16,-1.4,1,0,0xff8a30,1)]].map(t=>t&&tree(t))
function vazar(sh){sh.uniforms.hero=hero;
sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wp_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwp_=instanceMatrix*wp_;\n#endif\nvW=(modelMatrix*wp_).xyz;');
sh.fragmentShader='varying vec3 vW;uniform vec3 hero;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n{vec3 ab=hero+vec3(0.,2.,0.)-cameraPosition;float t=clamp(dot(vW-cameraPosition,ab)/dot(ab,ab),0.,1.);float d=length(vW-cameraPosition-ab*t);float k=max(smoothstep(1.4,3.6,d),step(.9,t));k=min(k,smoothstep(1.2,3.2,length(vW-cameraPosition)));if(k<fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))discard;}')}
function sway(m,amp,push,some='1.-smoothstep(36.,50.,dh)'){m.customProgramCacheKey=()=>'sway'+amp+!!push+some;m.onBeforeCompile=sh=>{sh.uniforms.wind=wind;sh.uniforms.hero=hero;if(!push)vazar(sh);sh.vertexShader='uniform float wind;'+(push?'uniform vec3 hero;':'')+'\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=instanceMatrix[3].x*.35+instanceMatrix[3].z*.2,amp=('+amp+')*(.6+.4*sin(wind*.7+ph*.25));transformed.x+=(sin(wind*2.+ph)+.35*sin(wind*4.7+ph*2.))*amp;transformed.z+=cos(wind*1.6+ph)*amp*.5;'+(push?'float dh=length(instanceMatrix[3].xz-hero.xz);transformed*='+some+';vec2 aw=instanceMatrix[3].xz-hero.xz;transformed.xz+=(vec3(aw.x,0.,aw.y)*mat3(instanceMatrix)).xz*max(0.,1.-length(aw)/1.7)*max(position.y,0.)*.8;':''))};return m}
const deco=tree([[new T.SphereGeometry(1,5,3),0,.2,0x9a98a6],[new T.SphereGeometry(.6,5,3),1,.1,0x86849a],[new T.SphereGeometry(.7,5,3),-1.1,.4,0x6fae3a],[new T.SphereGeometry(.45,5,3),-.5,.9,0xa4d44a]]);
