// texturas PBR: geradas aqui, projetadas em três eixos (os modelos não têm UV)
const FX=(()=>{try{const o=JSON.parse(localStorage.getItem('fb-opt'))||{};return{detalhe:o.detail??1,ligado:o.fx!==0}}catch(e){return{detalhe:1,ligado:true}}})();
const texDetalhe=(()=>{const N=128,d=new Uint8Array(N*N*4);
const val=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u*=u*(3-2*u);v*=v*(3-2*v);const h=(a,b)=>hash((a%p+p)%p+p*7,(b%p+p)%p);return h(i,j)*(1-u)*(1-v)+h(i+1,j)*u*(1-v)+h(i,j+1)*(1-u)*v+h(i+1,j+1)*u*v};
const fbm=(x,y,p)=>val(x*p,y*p,p)*.55+val(x*p*2,y*p*2,p*2)*.3+val(x*p*4,y*p*4,p*4)*.15;
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,k=(y*N+x)*4;
let d1=9,d2=9;const cx=u*5,cy=v*5;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const i=Math.floor(cx)+a,j=Math.floor(cy)+b,ii=(i+5)%5,jj=(j+5)%5,e=Math.hypot(cx-i-hash(ii,jj),cy-j-hash(jj+9,ii));if(e<d1){d2=d1;d1=e}else if(e<d2)d2=e}
const pedra=Math.min(1,(d2-d1)*3)*.6+fbm(u,v,8)*.4,veio=.5+.5*Math.sin((u*14+fbm(u,v,4)*3.5)*6.2832),madeira=veio*.55+fbm(u*3%1,v,8)*.45;
d[k]=pedra*255;d[k+1]=madeira*255;d[k+2]=fbm(u,v,16)*255;d[k+3]=255}
const t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
// céu usado como ambiente dos materiais (reflexo suave nos metais e nas sombras)
const ambiente=(()=>{if(FX.detalhe===0)return null;const c=new T.Scene();c.add(new T.Mesh(new T.SphereGeometry(10,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 d;void main(){vec3 c=d.y>0.?mix(vec3(.95,.78,.62),vec3(.28,.52,.85),pow(d.y,.55)):mix(vec3(.55,.48,.36),vec3(.2,.2,.14),-d.y);c+=vec3(3.,2.2,1.3)*pow(max(dot(d,normalize(vec3(-1.,.45,.4))),0.),90.);gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'})));
const p=new T.PMREMGenerator(R),t=p.fromScene(c,.02).texture;p.dispose();return t})();
// base: material comum (detalhe baixo) ou PBR; "chao" não tem atributos por vértice
function materialPBR(o,{chao=false,recorta=true,liso=false}={}){
if(FX.detalhe===0){const m=new T.MeshLambertMaterial(o);if(recorta&&!chao)m.onBeforeCompile=vazar;return m}
const m=new T.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0,envMap:ambiente,envMapIntensity:.32},o));
m.onBeforeCompile=sh=>{if(recorta&&!chao)vazar(sh);sh.uniforms.tDet={value:texDetalhe};
sh.vertexShader=(chao?'':'attribute vec4 pbr;\n')+'varying vec4 vPbr;varying vec3 vOb;varying vec3 vNo;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPbr='+(chao?'vec4(.94,0.,0.,3.)':'pbr')+';vOb='+(chao?'(modelMatrix*vec4(position,1.)).xyz':'position')+';vNo='+(chao?'vec3(0.,1.,0.)':'normal')+';');
sh.fragmentShader='uniform sampler2D tDet;varying vec4 vPbr;varying vec3 vOb;varying vec3 vNo;\n'+sh.fragmentShader
.replace('#include <color_fragment>',`#include <color_fragment>
vec3 pw=pow(abs(normalize(vNo)+1e-5),vec3(4.));pw/=dot(pw,vec3(1.));
float esc=${chao?'.16':'.55'};
vec3 tx=texture2D(tDet,vOb.zy*esc).rgb*pw.x+texture2D(tDet,vOb.xz*esc).rgb*pw.y+texture2D(tDet,vOb.xy*esc).rgb*pw.z;
float cam=floor(vPbr.w+.5),alt,forca,mancha;
if(cam<.5){alt=tx.r;forca=.34;mancha=.3;}else if(cam<1.5){alt=tx.g;forca=.2;mancha=.26;}else if(cam<2.5){alt=tx.b;forca=.1;mancha=.12;}
else{float verde=smoothstep(.0,.06,diffuseColor.g-diffuseColor.r);alt=mix(tx.r,tx.b,verde);forca=mix(.055,.13,verde);mancha=mix(.12,.2,verde);alt=mix(mix(tx.r,tx.b,.4),tx.b,verde);
diffuseColor.rgb*=.9+.2*texture2D(tDet,vOb.xz*.017).b;}
${liso?'mancha*=.2;forca*=.2;':''}
diffuseColor.rgb*=1.+(alt-.5)*mancha;`)
.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(vPbr.x+(.5-alt)*.25,.12,1.);')
.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vPbr.y;')
.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 gx=cross(sy,normal),gy=cross(normal,sx);float det=dot(sx,gx);
vec3 gr=sign(det)*(dFdx(alt)*gx+dFdy(alt)*gy)*forca*(1.-smoothstep(25.,70.,length(vViewPosition)));normal=normalize(abs(det)*normal-gr);}`)
.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vPbr.z;')};
if(chao){const antes=m.onBeforeCompile;m.onBeforeCompile=sh=>{antes(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.15;')}}
m.customProgramCacheKey=()=>'pbr'+chao+recorta+liso;return m}
ground=materialPBR({vertexColors:true,flatShading:true,envMapIntensity:.06},{chao:true});
// decide, pela cor de cada vértice, se ele é pedra, madeira, tecido, ouro ou luz
function marcar(g,{luz=[],ouro=[]}={}){const c=g.attributes.color,n=c.count,a=new Float32Array(n*4);
const razao=h=>{const r=h>>16&255,v=h>>8&255,b=h&255,m=Math.max(r,v,b);return[r/m,v/m,b/m]},L=luz.map(([h,f])=>[razao(h),f]),O=ouro.map(razao);
for(let i=0;i<n;i++){const r=c.getX(i),v=c.getY(i),b=c.getZ(i),mx=Math.max(r,v,b)||1,mn=Math.min(r,v,b),sat=(mx-mn)/mx,q=[r/mx,v/mx,b/mx],igual=x=>Math.abs(q[0]-x[0])+Math.abs(q[1]-x[1])+Math.abs(q[2]-x[2])<.035;
let rug=.86,met=0,emi=0,cam=2;const l=L.find(([x])=>igual(x));
if(l&&mx>.25){emi=l[1];rug=.5}else if(O.some(igual)&&mx>.3){rug=.34;met=.75}else if(sat<.24){cam=mx>.78?2:0;rug=cam?.9:.82}else if(r>v&&v>b&&mx<.62){cam=1;rug=.74}else if(r>v*1.7&&mx>.45){cam=2;rug=.62}
a.set([rug,met,emi,cam],i*4)}g.setAttribute('pbr',new T.BufferAttribute(a,4));return g}
