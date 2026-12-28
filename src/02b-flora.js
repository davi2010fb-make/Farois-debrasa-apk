// flora: textura de folhas, material e modelos (feitos no Blender) de cada bioma
const atlas=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');if(!x)return null;const r=(a,b)=>a+Math.random()*(b-a),tom=()=>{const v=r(185,255)|0;return`rgb(${v},${v},${v})`};
const folha=(cx,cy,rx,ry,a)=>{x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=tom();x.beginPath();x.moveTo(-rx,0);x.quadraticCurveTo(0,-ry*2,rx,0);x.quadraticCurveTo(0,ry*2,-rx,0);x.fill();x.strokeStyle='rgb(150,150,150)';x.lineWidth=1;x.beginPath();x.moveTo(-rx,0);x.lineTo(rx*.8,0);x.stroke();x.restore()};
const linha=(a,b,c_,d,w)=>{x.strokeStyle='rgb(140,135,130)';x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c_,d);x.stroke()};
// ramo de folhas largas (canto de cima, à esquerda)
for(let i=0;i<7;i++){const a=i*.9;linha(128,128,128+Math.cos(a)*85,128+Math.sin(a)*85,3)}
for(let i=0;i<150;i++){const a=r(0,6.28),d=Math.sqrt(Math.random())*102;folha(128+Math.cos(a)*d,128+Math.sin(a)*d,r(15,23),r(6,9),a+r(-.8,.8))}
// galho de agulhas
linha(384,6,384,250,7);for(let i=0;i<110;i++){const t=i/110,y=10+t*236,w=30+88*Math.sin(Math.min(1,t*1.15)*2.6);for(const s of[-1,1]){const x1=384+s*w*r(.65,1),y1=y+r(12,30);x.strokeStyle=tom();x.lineWidth=r(2.5,4.5);x.beginPath();x.moveTo(384,y);x.lineTo(x1,y1);x.stroke()}}
// folha de palmeira (v=0 é a base, embaixo da célula)
linha(128,510,128,262,6);for(let i=0;i<44;i++){const t=i/44,y=500-t*232,w=112*Math.sin(.35+t*2.5);for(const s of[-1,1]){x.fillStyle=tom();x.beginPath();x.moveTo(128,y);x.quadraticCurveTo(128+s*w*.6,y-22,128+s*w,y-r(16,34));x.quadraticCurveTo(128+s*w*.5,y-4,128,y-7);x.fill()}}
x.fillStyle='#fff';x.fillRect(256,256,256,256);
const t=new T.CanvasTexture(c);t.anisotropy=4;return t})();
function folhagemMat(vento){const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:atlas,alphaTest:.42});
m.onBeforeCompile=sh=>{sh.uniforms.wind=wind;sh.uniforms.hero=hero;vazar(sh);
sh.vertexShader='uniform float wind;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.35+instanceMatrix[3].z*.2;'+(vento?'float am=smoothstep(1.,9.,position.y)*'+vento+';transformed.x+=(sin(wind*1.6+ph)+.3*sin(wind*4.1+ph*2.+position.z))*am;transformed.z+=cos(wind*1.3+ph)*am*.7;':'')+'\n#endif');
// as duas faces da folha recebem a mesma luz
sh.fragmentShader=sh.fragmentShader.replace('( gl_FrontFacing ) ?','( true ) ?')};
m.customProgramCacheKey=()=>'folhagem'+vento;return m}
const flora={},floraSombra=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:atlas,alphaTest:.42});
function floraGeo(nome){return flora[nome]||(flora[nome]=(()=>{const bin=s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer},d=FLORAD[nome],g=new T.BufferGeometry(),esc=nome.startsWith('pedra')?4000:1500;
g.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(new Int16Array(bin(d[0])),v=>v/esc),3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(bin(d[1])),3,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(bin(d[2])),3,true));g.setAttribute('uv',new T.BufferAttribute(new Uint8Array(bin(d[4])),2,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin(d[3])),1));return g})())}
// cópia leve: divide os mesmos atributos, mas tem esfera própria para o recorte de câmera
function floraCopia(nome){const s=floraGeo(nome),g=new T.BufferGeometry();g.setIndex(s.index);for(const k in s.attributes)g.setAttribute(k,s.attributes[k]);return g}
// duas espécies por bioma, em bosques (a segunda aparece em manchas), e a altura de escalada
const ESPECIES=[['carvalho','betula'],['abeto','gigante'],['palmeira','acacia'],['nevado','secoNeve'],['cipreste','mangueSeco'],['carbonizada','toco']],TOPO=[4.4,6.4,5,4.6,4.6,3.6];
