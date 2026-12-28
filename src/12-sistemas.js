let grab=0,climb=null,perch=null,gliding=false,jumpPrev=false,tired=false,charge=0,atkT=false,spin=0,lock=null,bank=0,cph=0,inv={maca:2,elixir:1},chests=new Set,found=new Set,done=new Set,toastT=0;
function climbing(p,dt,len,jp){
const dx=-Math.sin(yaw)*In.y+Math.cos(yaw)*In.x,dz=-Math.cos(yaw)*In.y-Math.sin(yaw)*In.x;
if(climb){const [x,z,r,top]=climb;let a=Math.atan2(p.x-x,p.z-z)+In.x*3*dt/(r+.6);p.y+=In.y*3.6*dt;cph+=dt*len*9;st-=(len>.1?12:3)*dt;
p.x=x+Math.sin(a)*(r+.55);p.z=z+Math.cos(a)*(r+.55);P.rotation.y=a+Math.PI;
if(p.y>=top){perch=climb;p.x=x;p.z=z;p.y=top;climb=null}else if(jp||st<=0){vy=jp?9:0;p.x+=Math.sin(a)*1.4;p.z+=Math.cos(a)*1.4;climb=null}else if(p.y<H(p.x,p.z))climb=null;return true}
if(len<.3)return false;
if(!tired&&!gliding){const list=beacons.map(b=>[b.x,b.z,2.7,b.y+12.6]).concat(escalaveis),c=chunks.get(Math.floor(p.x/SZ)+','+Math.floor(p.z/SZ));if(c&&c.trunks)list.push(...c.trunks);
for(const t of list){const ex=t[0]-p.x,ez=t[1]-p.z,d=Math.hypot(ex,ez);if(d<t[2]+.8&&p.y<t[3]-1&&(ex*dx+ez*dz)/(d*len||1)>.85){if((grab+=dt)>.22){climb=t;grab=0;p.y+=.3;return true}return false}}grab=0}
const sl=H(p.x+dx/len,p.z+dz/len)-H(p.x,p.z);if(sl>.85&&p.y<H(p.x,p.z)+.5){cph+=dt*9;if(tired){p.x-=dx*5*dt;p.z-=dz*5*dt}else{st-=12*dt;p.x+=dx*2.8*dt;p.z+=dz*2.8*dt}p.y=H(p.x,p.z);vy=0;P.rotation.y=Math.atan2(dx,dz);return true}
return false}
const toast=t=>{$('toast').textContent=t;$('toast').style.opacity=1;toastT=3;sfx(660,.6,'sine')};
const mark=new T.Mesh(new T.ConeGeometry(.6,1.2,4),new T.MeshBasicMaterial({color:0xffd23f}));mark.rotation.x=Math.PI;mark.visible=false;S.add(mark);
const baus=MAPA.map(l=>{const g=new T.Group(),x=l.x+9,z=l.z+9;g.position.set(x,H(x,z),z);S.add(g);add(g,box(2,1.1,1.4),0x7a4a26,0,.55,0);const lid=add(g,box(2.1,.45,1.5),0xe8b04a,0,1.3,0);lid.userData.fica=true;return{x,z,lid,g}});
const MISSOES=[['Acenda os cinco faróis',()=>beacons.filter(b=>b.lit).length,5,50],['Descubra 6 lugares',()=>found.size,6,15],['Vença 10 sentinelas',()=>kills,10,20],['Abra 5 baús',()=>chests.size,5,20],['Explore os 18 lugares',()=>found.size,18,60],['Consiga o gancho na Árvore-Mãe',()=>mata.g,1,20],['Encontre a Lanterna dos Sussurros',()=>brejo.l,1,20],['Vença a Senhora do Lodo',()=>brejo.b,1,60],['Vença o Guardião das Raízes',()=>mata.b,1,50]];
function world(p,dt){MAPA.forEach((l,i)=>{if(!found.has(i)&&Math.hypot(p.x-l.x,p.z-l.z)<l.raio){found.add(i);toast('Descobriu: '+l.nome)}});
baus.forEach((b,i)=>{const open=chests.has(i);b.lid.rotation.x+=((open?-1.9:0)-b.lid.rotation.x)*Math.min(1,dt*6);if(!open&&Math.hypot(p.x-b.x,p.z-b.z)<3){chests.add(i);inv.maca++;if(i%3===0)inv.elixir++;em+=5;toast(i%3===0?'Maçã, elixir e 5 brasas':'Maçã e 5 brasas');save()}});
MISSOES.forEach(([n,v,meta,pr],i)=>{if(!done.has(i)&&v()>=meta){done.add(i);em+=pr;toast('Missão concluída: '+n)}})}
function use(k){if(!inv[k])return toast('Você não tem esse item');if(k==='maca'){if(hp>=maxHp())return toast('Vida cheia');hp=Math.min(maxHp(),hp+40)}else{st=maxSt();tired=false}inv[k]--;sfx(520,.3,'sine')}
function hud(p,dt){const n=maxHp()/20,h=Math.max(0,hp)/20;let t='';for(let i=0;i<n;i++)t+=h>i?'♥':'♡';$('hearts').textContent=t;
const m=MISSOES.findIndex((q,i)=>!done.has(i));$('quest').textContent=quest===1?`Maçãs para Dona Nilda (${Math.min(inv.maca,5)}/5)`:m<0?'Todas as missões concluídas':`${MISSOES[m][0]} (${Math.min(MISSOES[m][1](),MISSOES[m][2])}/${MISSOES[m][2]})`;
$('eat').textContent='🍎 '+inv.maca;const J=$('joy');J.style.display=joy?'block':'none';if(joy){J.style.left=joy.x+'px';J.style.top=joy.y+'px';const k=J.firstChild,dx=joy.lx-joy.x,dy=joy.ly-joy.y,m=Math.min(1,45/(Math.hypot(dx,dy)||1));if(k&&k.style)k.style.transform=`translate(${dx*m}px,${dy*m}px)`}if((toastT-=dt)<0)$('toast').style.opacity=0;
const w=$('wheel').style,r=Math.max(0,st)/maxSt();w.opacity=r<.999?1:0;$('arc').style.strokeDasharray=r*100+' 100';$('arc').style.stroke=tired||r<.25?'#ff5a3c':'#6ee04a';
const v=V(p.x,p.y+3,p.z);if(v.project){v.project(C);w.left=((v.x+1)/2*innerWidth+34)+'px';w.top=((1-v.y)/2*innerHeight-30)+'px'}}
const back_=()=>{on=true;pause()};
function bag(){menu('Inventário',`${em} brasas. Toque em um item para usar.`,[[`Maçã x${inv.maca}: cura 2 corações`,()=>{use('maca');bag()}],[`Elixir x${inv.elixir}: enche o fôlego`,()=>{use('elixir');bag()}],['Voltar',back_]])}
function log(){menu('Missões','',MISSOES.map(([n,v,meta,pr],i)=>[`${done.has(i)?'✓ ':''}${n}: ${Math.min(v(),meta)}/${meta} (${pr} brasas)`,log]).concat([['Voltar',back_]]))}
function mira(){if(lock){lock=null;return}let bd=30;for(const f of foes){const d=Math.hypot(P.position.x-f.m.position.x,P.position.z-f.m.position.z);if(f.hp>0&&d<bd){bd=d;lock=f}}}
addEventListener('keydown',e=>{if(e.repeat||mode!=='play'||!on)return;if(e.code==='KeyQ')mira();if(e.code==='KeyH')use('maca');if(e.code==='KeyI'){pause();bag()}});
$('lk').onpointerdown=mira;$('gan').onpointerdown=()=>lancar();$('eat').onpointerdown=()=>use('maca');$('bg').onclick=()=>{if(on){pause();bag()}};
P.position.set(MAPA[0].x,MAPA[0].y,MAPA[0].z+10);
beacons.forEach((bc,i)=>{const g=new T.Group();g.position.set(bc.x,bc.y,bc.z);S.add(g);const em=(m,c)=>m.material.emissive.set(c);
for(let k=0;k<70;k++){const t=k/70,a=k*.55+i,r=2.75-t*.75,x=Math.cos(a)*r,z=Math.sin(a)*r,y=1.2+t*10;
if(i===0){add(g,ball(.24,8),k%3?0x4f8a3c:0x8cc63f,x,y,z,1,.55,1);if(k%9===0)add(g,ball(.12,8),0xff9ac0,x*1.1,y+.2,z*1.1)}
if(i===1&&k%2===0)add(g,box(.5,.16,.14),k%4?0xe9b566:0x2f8a9a,x,5.1+(k%10)*.02,z).rotation.y=-a+1.57;
if(i===2)add(g,new T.ConeGeometry(.1,.4+(k%5)*.18,8),0xd8f2ff,Math.cos(k*.09)*2.7,12.25-(k%5)*.09,Math.sin(k*.09)*2.7).rotation.x=3.14;
if(i===3)add(g,box(.09,.7+(k%4)*.35,.09),0x66744a,Math.cos(k*.09)*2.75,11.8-(k%4)*.17,Math.sin(k*.09)*2.75);
if(i===4){em(add(g,box(.07,.5,.07),0xff6a20,x,y,z),0xcc3300);if(k%5===0)add(g,new T.ConeGeometry(.2,1,6),0x2a2228,Math.cos(a)*2.9,12.9,Math.sin(a)*2.9).rotation.set(Math.sin(a)*1.2,0,-Math.cos(a)*1.2)}}});
const clock=new T.Clock();let walk=0;const sm={m:0,r:0},aim=P.position.clone();const vel=V(0,0,0);const last=P.position.clone();let acc=0,frames=0,ratio=Math.min(devicePixelRatio,1.5);stream(P.position,200);
