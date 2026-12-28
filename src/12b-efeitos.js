// ---- efeitos de tela: brilho, luz volumétrica, correção de cor, reflexo da água e instanciamento ----
// instanciamento: peças iguais de um mesmo lugar viram um único desenho
function instanciar(g){const lotes=new Map();for(const m of g.children){if(!m.isMesh||m.isInstancedMesh||m.children.length||m.userData.vivo||!m.visible)continue;const k=m.geometry.uuid+m.material.uuid;(lotes.get(k)||lotes.set(k,[]).get(k)).push(m)}
for(const l of lotes.values()){if(l.length<2)continue;const im=new T.InstancedMesh(l[0].geometry,l[0].material,l.length);l.forEach((m,i)=>{m.updateMatrix();im.setMatrixAt(i,m.matrix);g.remove(m)});im.castShadow=l[0].castShadow;im.receiveShadow=l[0].receiveShadow;im.frustumCulled=false;im.userData.fica=1;g.add(im)}}
pas.userData.vivo=bandeira.userData.vivo=portao.userData.vivo=1;for(const h of galinhas)h.m.userData.vivo=1;
for(const l of MAPA)instanciar(l.g);for(const g of S.children)if(g.userData.arena)instanciar(g);
const PW=()=>R.getDrawingBufferSize(new T.Vector2());
const alvo=(w,h,prof)=>{const t=new T.WebGLRenderTarget(w,h,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:!!prof});if(prof){t.depthTexture=new T.DepthTexture(w,h);t.depthTexture.type=T.UnsignedIntType}return t};
let rtCena=null,rtA,rtB,rtRaios,tam='';
const quadro=new T.Mesh(new T.PlaneGeometry(2,2)),tela=new T.Scene(),camTela=new T.OrthographicCamera(-1,1,1,-1,0,1);quadro.frustumCulled=false;tela.add(quadro);
const passe=(frag,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vUv;'+frag});
const pClaro=passe(`uniform sampler2D tCena;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.)*2.-1.,floor(float(i)/2.)*2.-1.);vec3 c=texture2D(tCena,vUv+o*px).rgb;
float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=(mx-mn)/(mx+.001);s+=c*smoothstep(.86,1.,mx)*smoothstep(.4,.75,sat);}gl_FragColor=vec4(s*.25,1.);}`,{tCena:{value:null},px:{value:new T.Vector2()}});
const pBorra=passe(`uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vUv).rgb*.227;s+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;s+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.07;gl_FragColor=vec4(s,1.);}`,{t:{value:null},d:{value:new T.Vector2()}});
// raios de sol: só o céu brilha; o que está na frente faz sombra no ar
const pRaios=passe(`uniform sampler2D tProf;uniform vec2 sol;uniform float aspecto;void main(){vec2 p=vUv,d=(sol-vUv)/28.;float s=0.,peso=1.;
p+=d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);
for(int i=0;i<28;i++){float ceu=step(.99999,texture2D(tProf,p).r);vec2 q=(p-sol)*vec2(aspecto,1.);s+=ceu*peso*smoothstep(.55,0.,length(q));peso*=.95;p+=d;}gl_FragColor=vec4(vec3(s/15.),1.);}`,{tProf:{value:null},sol:{value:new T.Vector2()},aspecto:{value:1}});
const pFinal=passe(`uniform sampler2D tCena,tProf,tBrilho,tRaios;uniform vec2 px;uniform vec3 corSol,tinta,solVista;uniform float forcaRaios,fov,aspecto,perto,longe,neblina,tempo;
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){
 vec3 c=texture2D(tCena,vUv).rgb;
 {float l=lum(c),a=lum(texture2D(tCena,vUv+vec2(-1.,-1.)*px).rgb),b=lum(texture2D(tCena,vUv+vec2(1.,-1.)*px).rgb),e=lum(texture2D(tCena,vUv+vec2(-1.,1.)*px).rgb),f=lum(texture2D(tCena,vUv+vec2(1.,1.)*px).rgb);
  float mn=min(l,min(min(a,b),min(e,f))),mx=max(l,max(max(a,b),max(e,f)));
  if(mx-mn>max(.05,mx*.12)){vec2 dir=vec2(-((a+b)-(e+f)),(a+e)-(b+f));float r=max((a+b+e+f)*.03,.0078);dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+r),-6.,6.)*px;
   vec3 m=.5*(texture2D(tCena,vUv-dir*.17).rgb+texture2D(tCena,vUv+dir*.17).rgb);c=m;}}
 float z=texture2D(tProf,vUv).r,dist=2.*perto*longe/(longe+perto-(z*2.-1.)*(longe-perto));
 vec3 raio=normalize(vec3((vUv*2.-1.)*vec2(fov*aspecto,fov),-1.));float rumo=max(dot(raio,solVista),0.);
 float ar=1.-exp(-min(dist,400.)*neblina);
 c+=corSol*(pow(rumo,8.)*.1+pow(rumo,2.)*.02)*ar*step(z,.99999);
 c+=texture2D(tRaios,vUv).r*corSol*forcaRaios;
 c+=texture2D(tBrilho,vUv).rgb*.7;c=mix(c,.82+.18*(1.-exp(-(c-.82)/.18)),step(.82,c));
 c*=tinta*.96;
 c=mix(c,c*c*(3.-2.*c),.22);
 c=mix(vec3(lum(c)),c,1.08);
 c+=vec3(-.008,.0,.018)*(1.-smoothstep(0.,.45,lum(c)));
 vec2 v=vUv-.5;c*=1.-dot(v,v)*.42;
 c+=(fract(sin(dot(gl_FragCoord.xy+tempo,vec2(12.9,78.2)))*43758.5)-.5)/255.;
 gl_FragColor=vec4(c,1.);}`,{tCena:{value:null},tProf:{value:null},tBrilho:{value:null},tRaios:{value:null},px:{value:new T.Vector2()},corSol:{value:new T.Color(0xffd29a)},tinta:{value:V(1,1,1)},solVista:{value:V(0,0,-1)},forcaRaios:{value:0},fov:{value:.6},aspecto:{value:1},perto:{value:.5},longe:{value:900},neblina:{value:.008},tempo:{value:0}});
function preparaAlvos(){const s=PW(),id=s.x+'x'+s.y;if(id===tam)return;tam=id;[rtCena,rtA,rtB,rtRaios].forEach(t=>t&&t.dispose());
const q=[Math.max(2,s.x>>2),Math.max(2,s.y>>2)];rtCena=alvo(s.x,s.y,true);rtA=alvo(...q);rtB=alvo(...q);rtRaios=alvo(...q);pFinal.uniforms.px.value.set(1/s.x,1/s.y);pClaro.uniforms.px.value.set(1/s.x,1/s.y)}
const passa=(m,destino)=>{quadro.material=m;R.setRenderTarget(destino);R.render(tela,camTela)};
// ---- reflexo planar na água ----
const rtEspelho=alvo(8,8,false);rtEspelho.depthBuffer=true;const camE=new T.PerspectiveCamera();const matTex=new T.Matrix4();
const agua=new T.ShaderMaterial({transparent:true,fog:false,uniforms:{tRefl:{value:rtEspelho.texture},matTex:{value:matTex},tDet:{value:texDetalhe},tempo:{value:0},temRefl:{value:0},horizonte:horizon,nevoa:{value:S.fog.color},perto:{value:90},longe:{value:520},dirSol:{value:V(-.89,.4,.36).normalize()}},
vertexShader:'uniform mat4 matTex;varying vec4 vRef;varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vRef=matTex*w;gl_Position=projectionMatrix*viewMatrix*w;}',
fragmentShader:`uniform sampler2D tRefl,tDet;uniform float tempo,temRefl,perto,longe;uniform vec3 horizonte,nevoa,dirSol;varying vec4 vRef;varying vec3 vW;
void main(){vec2 p=vW.xz;float a=texture2D(tDet,p*.045+tempo*vec2(.018,.011)).b,b=texture2D(tDet,p*.11-tempo*vec2(.013,.024)).b,c=texture2D(tDet,p*.11+tempo*vec2(.031,-.009)).b,d=texture2D(tDet,p*.045-tempo*vec2(.012,-.016)).b;
vec3 n=normalize(vec3((a-d)*.55+(b-.5)*.3,1.,(c-d)*.55+(a-.5)*.3));vec3 olho=cameraPosition-vW;float dist=length(olho);olho/=dist;
float fr=.06+.94*pow(1.-max(dot(olho,n),0.),4.);
vec3 refl=mix(horizonte,vec3(.3,.55,.85),.35);if(temRefl>0.)refl=mix(refl,texture2DProj(tRefl,vRef+vec4(n.x*vRef.w*.045,n.z*vRef.w*.045,0.,0.)).rgb,temRefl);
vec3 fundo=mix(vec3(.07,.26,.3),vec3(.16,.47,.5),a);vec3 cor=mix(fundo,refl,clamp(fr+.18,0.,.92));
cor+=vec3(1.,.82,.55)*pow(max(dot(reflect(-olho,n),dirSol),0.),180.)*1.4;
float f=smoothstep(perto,longe,dist);gl_FragColor=vec4(mix(cor,nevoa,f),mix(.86,1.,max(fr,f)));}`});
sea.material=agua;
let temAgua=false,vez=0,semAgua=0,forcaRefl=0;
function procuraAgua(p){if(vez++%20)return;let ha=H(p.x,p.z)<1;for(const d of[18,40,70,110,170,240,330,430])for(let k=0;k<16&&!ha;k++)ha=H(p.x+Math.cos(k*.3927)*d,p.z+Math.sin(k*.3927)*d)<-.3;
if(ha){temAgua=true;semAgua=0}else if(++semAgua>12)temAgua=false}
function espelho(){const y=sea.position.y,s=PW();if(C.position.y<y+.3)return false;
const w=Math.max(2,Math.round(s.x/(FX.detalhe===2?2:3))),h=Math.max(2,Math.round(s.y/(FX.detalhe===2?2:3)));if(rtEspelho.width!==w||rtEspelho.height!==h)rtEspelho.setSize(w,h);
const d=V(0,0,-1).applyQuaternion(C.quaternion);camE.position.set(C.position.x,2*y-C.position.y,C.position.z);camE.up.set(0,1,0).applyQuaternion(C.quaternion);camE.up.y*=-1;
const alvo_=V(C.position.x+d.x,2*y-(C.position.y+d.y),C.position.z+d.z);camE.lookAt(alvo_);camE.far=C.far;camE.updateMatrixWorld();camE.projectionMatrix.copy(C.projectionMatrix);
matTex.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(camE.projectionMatrix).multiply(camE.matrixWorldInverse);
// corta tudo que está abaixo da água (plano oblíquo)
const pl=new T.Plane(V(0,1,0),-y+.05).applyMatrix4(camE.matrixWorldInverse),cp=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),pm=camE.projectionMatrix.elements,q=new T.Vector4((Math.sign(cp.x)+pm[8])/pm[0],(Math.sign(cp.y)+pm[9])/pm[5],-1,(1+pm[10])/pm[14]);
cp.multiplyScalar(2/cp.dot(q));pm[2]=cp.x;pm[6]=cp.y;pm[10]=cp.z+1;pm[14]=cp.w;
const esconde=[sea,grass,longe,flowers,motes],antes=esconde.map(o=>o.visible),auto_=R.shadowMap.autoUpdate;esconde.forEach(o=>o.visible=false);R.shadowMap.autoUpdate=false;sky.position.copy(camE.position);
R.setRenderTarget(rtEspelho);R.render(S,camE);R.setRenderTarget(null);esconde.forEach((o,i)=>o.visible=antes[i]);R.shadowMap.autoUpdate=auto_;sky.position.copy(C.position);return true}
const TINTAS=[[1.03,1,.95],[.95,1.03,.99],[1.06,1,.9],[.95,.99,1.07],[.96,1.02,.93],[1.08,.95,.92]];
let semEspelho=false;
function desenhar(dt){const liga=opt.fx!==0,foco=shot?shot.p:P.position;agua.uniforms.tempo.value+=dt;agua.uniforms.longe.value=S.fog.far;agua.uniforms.perto.value=S.fog.near;
procuraAgua(foco);const quer=liga&&FX.detalhe>0&&!semEspelho&&temAgua;forcaRefl=Math.max(0,Math.min(1,forcaRefl+(quer?dt:-dt)*.8));
agua.uniforms.temRefl.value=forcaRefl>0&&espelho()?forcaRefl:0;
if(!liga||opt.detail===0){R.setRenderTarget(null);R.render(S,C);return}
preparaAlvos();R.setRenderTarget(rtCena);R.render(S,C);
C.updateMatrixWorld();const dirS=V(-1,.35,.4).normalize(),vista=dirS.clone().transformDirection(C.matrixWorldInverse),u=pFinal.uniforms;
// brilho
pClaro.uniforms.tCena.value=rtCena.texture;passa(pClaro,rtA);
for(let i=1;i<=2;i++){pBorra.uniforms.t.value=rtA.texture;pBorra.uniforms.d.value.set(i/rtA.width,0);passa(pBorra,rtB);pBorra.uniforms.t.value=rtB.texture;pBorra.uniforms.d.value.set(0,i/rtA.height);passa(pBorra,rtA)}
// raios, só com o sol à frente
let f=Math.max(0,Math.min(1,(-vista.z-.25)*2));if(f>0){const s=C.position.clone().addScaledVector(dirS,500).project(C);pRaios.uniforms.sol.value.set(s.x*.5+.5,s.y*.5+.5);pRaios.uniforms.aspecto.value=C.aspect;pRaios.uniforms.tProf.value=rtCena.depthTexture;passa(pRaios,rtRaios)}
const bm=biome(foco.x,foco.z);u.tinta.value.lerp(V(...TINTAS[bm]),Math.min(1,dt*2));u.tCena.value=rtCena.texture;u.tProf.value=rtCena.depthTexture;u.tBrilho.value=rtA.texture;u.tRaios.value=rtRaios.texture;
u.forcaRaios.value=f*(bm===1?.5:.28)*(1-dusk.value);u.solVista.value.copy(vista);u.fov.value=Math.tan(C.fov*Math.PI/360);u.aspecto.value=C.aspect;u.perto.value=C.near;u.longe.value=C.far;u.neblina.value=[.006,.014,.007,.01,.02,.012][bm];u.tempo.value=(u.tempo.value+dt*7)%100;
passa(pFinal,null)}
