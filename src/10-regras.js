function update(dt){const p=P.position;let len=Math.hypot(In.x,In.y);if(len>1){In.x/=len;In.y/=len;len=1}
const jp=In.jump&&!jumpPrev;jumpPrev=In.jump;if(st<=0)tired=true;if(st>=maxSt())tired=false;
if(gancho(dt,p)||climbing(p,dt,len,jp))len=-1;
const run=len>.1&&In.run&&!tired&&len>.1,swim=H(p.x,p.z)<-.8,speed=len<0?0:dash>0?32:swim?4:gliding?(In.y<0?10:17):run?12:climb?3:5.5;dash-=dt;
let dx=-Math.sin(yaw)*In.y+Math.cos(yaw)*In.x,dz=-Math.cos(yaw)*In.y-Math.sin(yaw)*In.x;
if(gliding&&len>=0&&len<.1){dx=Math.sin(P.rotation.y);dz=Math.cos(P.rotation.y);len=1}
const acl=Math.min(1,dt*(dash>0?30:11));vel.x+=(dx*speed-vel.x)*acl;vel.z+=(dz*speed-vel.z)*acl;p.x=Math.max(-3900,Math.min(3900,p.x+vel.x*dt));p.z=Math.max(-3900,Math.min(3900,p.z+vel.z*dt));
if(dash>0&&len<.1){p.x+=Math.sin(P.rotation.y)*speed*dt;p.z+=Math.cos(P.rotation.y)*speed*dt}
let turn=0;if(len>.1){const da_=Math.atan2(dx,dz)-P.rotation.y;turn=Math.atan2(Math.sin(da_),Math.cos(da_));if(!lock&&spin<=0)P.rotation.y+=turn*Math.min(1,dt*(gliding?2.5:12))}bank+=((gliding?-turn*.7:0)-bank)*Math.min(1,dt*5);
let floor=Math.max(H(p.x,p.z),-.8);if(perch){if(Math.hypot(p.x-perch[0],p.z-perch[1])<perch[2]+1.2&&p.y>=perch[3]-.5)floor=perch[3];else perch=null}
const ground=!climb&&p.y<=floor+.3&&vy<=0;
if(ground&&jp)vy=13;else if(len>=0&&!ground&&!climb&&jp&&!tired){gliding=!gliding;sfx(gliding?500:300,.25,'sine')}if(ground||tired||climb)gliding=false;
if(!climb&&!puxa)vy-=30*dt;else vy=0;const glide=gliding&&vy<2;
if(glide){vy=Math.max(vy,In.y<0?-1.8:-3.2);for(const b of beacons)if(b.lit&&Math.hypot(p.x-b.x,p.z-b.z)<16&&p.y<b.y+75)vy=14}
wing.visible=glide;p.y+=vy*dt;if(p.y<floor||(ground&&vy<0)){p.y=floor;vy=0}
for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const c=chunks.get((Math.floor(p.x/SZ)+a)+','+(Math.floor(p.z/SZ)+b));if(c&&c.trunks)for(const [tx,tz,r] of c.trunks){const ex=p.x-tx,ez=p.z-tz,d=Math.hypot(ex,ez);if(d<r+.5&&d>.01&&!(perch&&perch[0]===tx)){p.x=tx+ex/d*(r+.5);p.z=tz+ez/d*(r+.5)}}}
for(const q of plataformas)if(p.y>=q.top-.7&&p.y<q.top+40&&q.top>floor&&Math.hypot(p.x-q.x,p.z-q.z)<q.r){floor=q.top;if(p.y<=floor+.02&&vy<0){p.y=floor;vy=0}}if(!puxa)colidir(p);if(p.y<floor){p.y=floor;if(vy<0)vy=0}airborne=p.y>floor+1.2;if(slam&&!airborne){slam=false;puff(p,14);sfx(60,.5,'sawtooth');for(const f of foes)if(f.hp>0&&Math.hypot(p.x-f.m.position.x,p.z-f.m.position.z)<8)hurt(f,2+lv('forca'),5,true)}
slow-=dt;const fdt=dt*(slow>0?.3:1);
elixirT-=dt;if(elixirT>0){st=maxSt();tired=false}st=Math.max(0,Math.min(maxSt(),st+(glide?-9:run?-9:climb?(len<0?-9:-14):ground?26:0)*dt));
const striking=swing>.25;swing-=dt;spin-=dt;
if(atkT||keys[tec('golpe')])charge+=dt;else{if(charge>.6&&!tired&&spin<=0){spin=.5;st-=30;sfx(300,.5,'sawtooth');puff(p,10);for(const f of foes)if(f.hp>0&&Math.hypot(p.x-f.m.position.x,p.z-f.m.position.z)<7)hurt(f,2+lv('forca'),5,true)}charge=0}
if(lock){const q=lock.m.position,a=Math.atan2(q.x-p.x,q.z-p.z);if(lock.hp<=0||Math.hypot(q.x-p.x,q.z-p.z)>35)lock=null;else{P.rotation.y=a;const e_=a+Math.PI-yaw;yaw+=Math.atan2(Math.sin(e_),Math.cos(e_))*Math.min(1,dt*4)}}
mark.visible=!!lock;if(lock){mark.position.copy(lock.m.position);mark.position.y+=6*lock.tipo.escala;mark.rotation.y+=dt*4}
world(p,dt);
for(const f of foes){if(f.hp<=0)continue;f.m.visible=Math.hypot(p.x-f.m.position.x,p.z-f.m.position.z)<120;if(!f.m.visible)continue;const q=f.m.position,d=Math.hypot(p.x-q.x,p.z-q.z);
f.stun-=fdt;if(f.ia){f.t+=fdt;f.cool-=fdt;f.body.scale.lerp(V(1,1,1),.15);f.ia(f,fdt,d,p);const dy=Math.abs(p.y+1.4-q.y-(f.nome==='vespa'?0:1.6));if(d<3.4+(f.nome==='ancia'?2:f.tipo.escala)&&dy<(f.nome==='ancia'?5:3)&&striking&&f.last!==swingId()){f.last=swingId();hurt(f,(combo===2?2:1)+lv('forca'),combo===2?4:1.5)}continue}const tgt=f.stun>0?q:d<(f.alerta>0?70:35)?p:f.home,tx=tgt.x-q.x,tz=tgt.z-q.z,td=Math.hypot(tx,tz);
if(td>.3){const r_=Math.atan2(tx,tz)-f.m.rotation.y;f.m.rotation.y+=Math.atan2(Math.sin(r_),Math.cos(r_))*Math.min(1,dt*7)}if(td>2.4&&!(f.wind>0)){q.x+=tx/td*f.tipo.v*fdt;q.z+=tz/td*f.tipo.v*fdt}
if(d<5&&f.cool>.1&&!(f.stun>0)&&!(f.wind>0)){const l=Math.sin(f.home.x+time*.6)>0?1:-1;q.x+=-(p.z-q.z)/(d||1)*l*f.tipo.v*.6*fdt;q.z+=(p.x-q.x)/(d||1)*l*f.tipo.v*.6*fdt}q.y=H(q.x,q.z);f.cool-=fdt;f.body.scale.lerp(V(1,1,1),.15);
if(d<3.5+f.tipo.escala&&striking&&f.last!==swingId()){f.last=swingId();hurt(f,(combo===2?2:1)+lv('forca'),combo===2?4:1.5)}
if(d<3&&f.cool<=0&&!(f.wind>0)&&!(f.stun>0))f.wind=.5;if(f.wind>0&&(f.wind-=fdt)<=0){f.cool=1;if(d<3.5&&Math.abs(p.y-q.y)<3){if(dash>0){f.stun=1.8;slow=.8;st=maxSt();sfx(880,.5)}else ferir(f.tipo.dano)}}}
let near=null,nd=1e9,lit=0;
beacons.forEach((b,i)=>{b.top.rotation.y+=dt;if(b.lit){lit++;return}const d=Math.hypot(p.x-b.x,p.z-b.z),left=foes.filter(f=>f.b===i&&f.hp>0).length;
if(d<nd){nd=d;near={b,left}}
if(d<7&&!left){paint(b,true);hp=maxHp();em+=20;[392,494,587].forEach(f=>sfx(f,1.2));save();if(beacons.some(q=>!q.lit))cine(FILME.farol(i,b),play)}});
if(near){const a=Math.atan2(near.b.x-p.x,near.b.z-p.z)-Math.atan2(-Math.sin(yaw),-Math.cos(yaw)),dir=['↑','←','↓','→'][((Math.round(a/1.5708)%4)+4)%4];
$('obj').textContent=`🗼 ${lit}/5  ${dir} ${Math.round(nd)} m  🔥 ${em}`+(nd<40&&near.left?`  ⚔ ${near.left}`:'')+(slow>0?'  Esquiva perfeita!':'')}
hud(p,dt);vidaVila(dt,p);combate(dt,p);vidaMata(dt,p);vidaBrejo(dt,p);mecanicas(dt,p);
time+=dt;if((auto+=dt)>10){auto=0;save()}if(hp<=0||lit===5)end()}
let swings=0,was=0;function swingId(){return swings}
