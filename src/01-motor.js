const T=THREE,$=id=>document.getElementById(id),V=(x,y,z)=>new T.Vector3(x,y,z);
const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0xf0a878);S.fog=new T.Fog(0xf0a878,90,520);
const C=new T.PerspectiveCamera(62,1,.5,900);
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener('resize',size);size();
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
S.add(new T.HemisphereLight(0xcfe8ff,0x6a7a48,.75));const sun=new T.DirectionalLight(0xffd6a0,1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.001;
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:300});S.add(sun,sun.target);
const wind={value:0},hero={value:V(0,0,0)},horizon={value:new T.Color(0xf0a878)},dusk={value:0};const sky=new T.Mesh(new T.SphereGeometry(850,24,12),new T.ShaderMaterial({uniforms:{horizon,wind,dusk},side:T.BackSide,depthWrite:false,fog:false,
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 horizon;uniform float wind,dusk;varying vec3 d;float r(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}void main(){float h=max(d.y,0.);vec3 c=mix(horizon,vec3(.2,.48,.86),pow(h,.55));float s=max(dot(d,normalize(vec3(-1.,.35,.4))),0.);c+=vec3(1.,.75,.4)*(pow(s,600.)+.3*pow(s,8.));vec2 q=d.xz/(h+.18)*2.2+vec2(wind*.02,0.);float k=n(q)*.6+n(q*2.3)*.28+n(q*5.1)*.12;c=mix(c,vec3(1.,.97,.93),smoothstep(.52,.68,k)*smoothstep(.02,.2,h));gl_FragColor=vec4(c,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon*(1.-.45*h),dusk*.9);}'}));S.add(sky);
const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
function noise(x,z){const i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u*=u*(3-2*u);v*=v*(3-2*v);
const a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const rgb=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
// campos, floresta, deserto, neve, pântano, vulcão
const BIO=[['Campos de Brasa',0x9ecb45,.7,0xb8dcee,0xfff0a0],['Mata Cerrada',0x3f7d45,1,0x8fae9a,0xd8ff90],['Deserto de Vidro',0xe9b566,.55,0xf2c27a,0xffdfa0],['Picos Brancos',0xe8eef5,2.1,0xbfd0e8,0xffffff],['Brejo dos Sussurros',0x66744a,.22,0x4c625a,0xbfff70],['Terra Queimada',0x4d3f4a,1.6,0x8a4a3c,0xff7a30]];
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
function zone(x,z){const d=Math.hypot(x,z)+(noise(x/200,z/200)-.5)*220,t=((Math.atan2(z,x)-.5)/1.2566+(noise(x/260+9,z/260)-.5)*.3+10)%5,i=Math.floor(t),f=smooth((t-i-.35)/.3),w=smooth((d-420)/260);
return{a:i+1,b:(i+1)%5+1,f,w}}
const biome=(x,z)=>{const q=zone(x,z);return q.w<.5?0:q.f<.5?q.a:q.b};
const mix=(q,fn)=>fn(0)*(1-q.w)+(fn(q.a)*(1-q.f)+fn(q.b)*q.f)*q.w;
function H0(x,z){const q=zone(x,z),m=Math.pow(noise(x/520+7,z/520+3),3)*70,n=noise(x/140,z/140)*30+noise(x/45,z/45)*9+noise(x/15,z/15)*2+m;const f=Math.max(0,1-Math.pow(Math.hypot(x,z)/4000,4));return n*mix(q,i=>BIO[i][2])*f-9*mix(q,i=>i===4?.35:1)}
