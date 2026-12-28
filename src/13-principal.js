// a sombra anda de texel em texel: sem isso as bordas "fervem" enquanto o jogador caminha
const SOL_D=V(-100,45,40),SOL_X=V(0,1,0).cross(SOL_D).normalize(),SOL_Y=SOL_D.clone().normalize().cross(SOL_X),SOL_P=V(0,0,0);
function prendeSol(p){const t=120/(sun.shadow.mapSize.x||1024);SOL_P.copy(p);for(const e of[SOL_X,SOL_Y]){const d=SOL_P.dot(e);SOL_P.addScaledVector(e,Math.round(d/t)*t-d)}sun.position.copy(SOL_P).add(SOL_D);sun.target.position.copy(SOL_P)}
// junta as malhas de cada grupo (ou osso) que usam o mesmo tipo de material
function assar(no){for(const c of no.children.slice())if(c.isGroup||c.isMesh&&c.children.length)assar(c);
const lotes={};for(const m of no.children){if(!m.isMesh||m.isInstancedMesh||m.children.length||m.userData.fica||!m.material.isMeshLambertMaterial)continue;const q=m.material;(lotes[q.emissive.getHex()+'_'+q.side+'_'+q.flatShading]||=[]).push(m)}
for(const l of Object.values(lotes)){if(l.length<2)continue;const P_=[],N_=[],U_=[],C_=[];
for(const m of l){m.updateMatrix();const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix),a=g.attributes,c=m.material.color,n=a.position.count;
for(let i=0;i<n*3;i++){P_.push(a.position.array[i]);N_.push(a.normal.array[i])}for(let i=0;i<n*2;i++)U_.push(a.uv?a.uv.array[i]:0);for(let i=0;i<n;i++)C_.push(c.r,c.g,c.b);no.remove(m)}
const g=new T.BufferGeometry();[['position',P_,3],['normal',N_,3],['uv',U_,2],['color',C_,3]].forEach(([k,v,t])=>g.setAttribute(k,new T.Float32BufferAttribute(v,t)));
const b=l[0].material,mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,map:b.map,emissive:b.emissive,side:b.side,flatShading:b.flatShading}));mesh.castShadow=true;no.add(mesh)}}
for(const c of S.children.slice())if(c.isGroup)assar(c);
quality();aplicaTela();title();
(function loop(){requestAnimationFrame(loop);devolve();const dt=Math.min(clock.getDelta(),.05);input(dt);
animaVila(dt);if(swing>was)swings++;if(trava>0)trava-=dt;if(on)update(trava>0?dt*.12:dt);was=swing;
const p=P.position;stream(shot?shot.p:p,shot?6:2);
const gone=Math.min(1,Math.hypot(p.x-last.x,p.z-last.z));last.copy(p);const spd=gone/(dt||1),mv=sm.m+=(Math.min(1,spd/1.5)-sm.m)*Math.min(1,dt*12),r_=sm.r+=(Math.min(1,Math.max(0,(spd-5.5)/6.5))-sm.r)*Math.min(1,dt*6),S_=.9+.1*r_,duty=.5-.25*r_;
const floor_=Math.max(H(p.x,p.z),-.8),air_=p.y>floor_+.6||dash>0,before=walk;if(!air_)walk=(walk+gone*duty/S_)%1;
const ease=(o,v,k=14,ax='x')=>{const u=o.userData,key='v'+ax,n=Math.ceil(dt*120)||1,h=dt/n;let vel_=u[key]||0,r=o.rotation[ax];for(let i=0;i<n;i++){vel_+=((v-r)*k*k-1.7*k*vel_)*h;r+=vel_*h}u[key]=vel_;o.rotation[ax]=r},t_=clock.elapsedTime,lean=mv*(.05+.1*r_);
rig.position.y=-.14*mv+.06*Math.abs(Math.sin(walk*6.283))*mv+Math.sin(t_*2.2)*.015*(1-mv);ease(rig,lean);rig.position.z=-1.58*Math.sin(rig.rotation.x);
const pose=climb?1:gliding?2:spin>0?3:0;legs.forEach((l,i)=>{if(pose)return;if(air_){ease(l,i?.35:-.6);ease(l.userData.knee,i?.6:1.1);return}const ph=walk+i*.5,f_=(i?.25:-.25),wx=p.x+Math.cos(P.rotation.y)*f_,wz=p.z-Math.sin(P.rotation.y)*f_,lift=Math.max(-.1,Math.min(.3,H(wx,wz)-floor_))*(floor_>-.8?1:0);gait(l,ph,S_,duty,lift,1.43+rig.position.y,.715,mv,rig.rotation.x)});
const t=1-Math.max(0,swing)/.4,sw=Math.cos(walk*6.283)*(.5+.5*r_)*mv;
arms.forEach((a,i)=>{if(pose)return;const hitting=i&&swing>0;ease(a,hitting?(t<.3?-2.8:t<.6?-.5:0):air_?-.7:(i?sw*.35:-sw)+Math.sin(t_*1.7+i*3)*.04,hitting?30:14);ease(a.userData.knee,hitting?(t<.3?-1:-.1):-.25-.8*r_)});
const hold=-(arms[1].rotation.x+arms[1].userData.knee.rotation.x+rig.rotation.x);
ease(staff,swing>0?(t<.3?-.3:t<.6?2:1.2):air_?hold+1.2:hold+.1+r_*.7,swing>0?30:18);
ease(rig,swing>0?(t<.3?-.45:t<.7?.45:0):sw*.12,22,'y');
if(!air_&&mv>.8&&(before<.5)!==(walk<.5)){if(r_>.5)puff(p,2);passoSom()}
if(wasAir&&!air_){squash=.25;puff(p,6)}if(!wasAir&&air_)squash=-.18;wasAir=air_;squash*=Math.exp(-9*dt);
P.scale.set(1+squash*.6,1-squash,1+squash*.6);hero.value.copy(p);
for(const m of puffs){if(!m.visible)continue;const u=m.userData;u.t+=dt*2.2;m.scale.setScalar((.6+u.t*1.6)*.75);m.position.y+=dt;m.material.opacity=.55*(1-u.t);if(u.t>=1)m.visible=false}
const bz=biome(p.x,p.z);flies.forEach((g,i)=>{g.visible=bz<2;const a=t_*.3+i*2.1,x=p.x+Math.sin(a)*(6+i),z=p.z+Math.cos(a*1.3)*(5+i);g.position.set(x,H(x,z)+1.5+Math.sin(t_*2+i)*.6,z);g.rotation.y=Math.atan2(Math.cos(a)*(6+i),-Math.sin(a*1.3)*1.3*(5+i));const bate=.25+Math.sin(t_*19+i)*.95;g.children[0].rotation.z=bate;g.children[1].rotation.z=-bate});
ease(head,swing>0?.15:-rig.rotation.x*.7+Math.sin(t_*1.3)*.03,10);ease(head,-rig.rotation.y*.8+(mv<.1&&swing<=0?Math.sin(t_*.45)*Math.max(0,Math.sin(t_*.21))*.75:0),9,'y');
olhos.visible=(t_%3.7)<.13||((t_+.3)%9.1)<.1;
tails.forEach((g,i)=>ease(g,(i?-.01:.25+mv*.35+r_*.3)+Math.sin(t_*8-i*.9)*(.05+mv*.13),13-i));
arms.forEach((a,i)=>{const d=i?1:-1,c=Math.sin(cph)*d;ease(a,pose===1?-2.5+c*.5:pose===2?-2.9:pose===3?-1.3:a.rotation.x,16);ease(a,pose===3?d*1.3:pose===2?d*.35:0,12,'z');if(pose)ease(a.userData.knee,pose===1?-.7-c*.4:-.15)});
if(pose)legs.forEach((l,i)=>{const c=Math.sin(cph)*(i?-1:1);ease(l,pose===1?-.6-c*.5:pose===2?.35+Math.sin(t_*5+i)*.08:(i?.4:-.4));ease(l.userData.knee,pose===1?1+c*.6:.4)});
ease(rig,bank,9,'z');if(spin>0)P.rotation.y+=dt*13;
ease(lamp,Math.sin(walk*12.566)*.35*mv+lean,7,'z');ease(lamp,-vy*.02-mv*.3,6);
const capaV=sm.c=(sm.c||0)+((mv*.5+r_*.5+(air_?.8:0))-(sm.c||0))*Math.min(1,dt*5);ease(cape,.03,8);pano(.08+capaV*.3,capaV*.75,.025+capaV*.13,t_);
for(const f of foes){if(!f.m.visible)continue;const u=f.m.userData,b=f.body,q=f.m.position;
if(f.die>0){f.die-=dt;if(f.die<=0)f.m.visible=false;const k=.7-f.die;b.rotation.x=-k*2.2;b.position.y=-k*k*4;if(f.die<=0)f.m.visible=false;continue}
if(f.ia)continue;if(!u.last)u.last=q.clone();const g_=Math.min(1,Math.hypot(q.x-u.last.x,q.z-u.last.z));u.last.copy(q);const w=Math.min(1,g_/(dt||1)/1.5);u.ph=((u.ph||f.b*.2)+g_*.55/.7)%1;
b.position.y=-.1+.05*Math.abs(Math.sin(u.ph*6.283))*w+Math.sin(t_*1.6+f.b)*.03*(1-w);b.rotation.z=Math.sin(u.ph*6.283)*.07*w;ease(b,f.wind>0?-.2:f.cool>.6?.35:.08*w,12);
u.legs.forEach((l,i)=>gait(l,u.ph+i*.5,.7,.55,0,.85+b.position.y,.425,w,b.rotation.x));
u.arms.forEach((a,i)=>{const arm=f.wind>0?-2.6:f.cool>.6?-.5:Math.cos(u.ph*6.283+i*Math.PI)*.45*w;ease(a,arm,f.cool>.6?28:9);ease(a.userData.knee,f.wind>0?-.9:-.25,9)})}
if(Math.hypot(p.x-aim.x,p.z-aim.z)>20)aim.copy(p);const ch=Math.min(1,dt*14);aim.x+=(p.x-aim.x)*ch;aim.z+=(p.z-aim.z)*ch;aim.y+=(p.y-aim.y)*Math.min(1,dt*8);
const fx_=shot?shot.p:p,ve=[330,480,640][opt.detail];for(const l of MAPA)l.g.visible=Math.hypot(l.x-fx_.x,l.z-fx_.z)<ve;for(const b of baus)b.g.visible=Math.hypot(b.x-fx_.x,b.z-fx_.z)<170;
const cp=Math.cos(pitch),sx=Math.cos(yaw)*1.8,sz=-Math.sin(yaw)*1.8;
C.position.set(aim.x+sx+Math.sin(yaw)*cp*dist,aim.y+3+Math.sin(pitch)*dist,aim.z+sz+Math.cos(yaw)*cp*dist);
C.position.y=Math.max(C.position.y,H(C.position.x,C.position.z)+1.5,1);C.lookAt(aim.x+sx,aim.y+2.6,aim.z+sz);
cam(dt);animaCombate(dt);animaMata(dt);animaBrejo(dt);ambient(shot?shot.p:p,dt);sea.position.set(p.x,Math.sin(clock.elapsedTime*.8)*.035,p.z);
prendeSol(p);animaCinema(dt);gatilhos();
acc+=dt;if(++frames===90){const fps=frames/acc;if(fps<26)semEspelho=true;if(fps<40&&ratio>.7){ratio-=.2;R.setPixelRatio(ratio);size()}$('fps').textContent=Math.round(fps)+' fps';frames=acc=0}
desenhar(dt)})();
