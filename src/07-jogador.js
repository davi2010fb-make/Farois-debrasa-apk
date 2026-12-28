const keys={},In={x:0,y:0,jump:false,run:false};let yaw=0,pitch=.35,vy=0,hp=100,st=100,swing=0,on=false,over=false,tJump=false,dash=0,dashKey=false,padB=false,dist=8,joy=null,look=null,padX=false;
const hit=()=>{if(!on||swing>.08)return;const now=performance.now()/1000;combo=now-lastHit<.9?(combo+1)%3:0;lastHit=now;swing=.4;if(airborne&&!slam){slam=true;vy=-32}sfx(180+combo*60,.15,'square')};
function hurt(f,n,push,forte){if(bloqueia(f,forte))return;const q=f.m.position,d=Math.hypot(q.x-P.position.x,q.z-P.position.z)||1;faisca(q.x,q.y+(f.nome==='vespa'?0:2),q.z,9);treme=Math.max(treme,forte?.35:.18);trava=Math.max(trava,forte?.1:.055);if(f.nome==='ancia')push=0;if(f.nome==='cuspidora'||f.nome==='raiz'||f.nome==='senhora')push=0;f.hp-=n+(elixirT>0?1:0)+(equip==='brasa'?1:0);for(const o of foes)if(o!==f&&Math.hypot(o.m.position.x-q.x,o.m.position.z-q.z)<20)o.alerta=8;f.alerta=8;f.body.scale.set(1.5,.6,1.5);q.x+=(q.x-P.position.x)/d*push/f.tipo.escala;q.z+=(q.z-P.position.z)/d*push/f.tipo.escala;sfx(120,.2,'sawtooth');if(f.hp<=0&&!(f.die>0)){f.die=.7;kills++;em+=f.tipo.brasas;faisca(q.x,q.y+1.5,q.z,20,0x8fd8ff);if(f.nome==='ancia')morreAncia();if(f.nome==='raiz')morreRaiz();if(f.nome==='senhora')morreSenhora()}}
addEventListener('keydown',e=>{keys[e.code]=true;if(eh(e,'golpe')&&!e.repeat)hit();if(e.code==='Space')e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const p={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:0};
if(e.pointerType==='touch'&&(opt.canhoto?e.clientX>innerWidth/2:e.clientX<innerWidth/2))joy=p;else look=p});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){joy.lx=e.clientX;joy.ly=e.clientY}
if(look&&e.pointerId===look.id){const dx=e.clientX-look.lx,dy=e.clientY-look.ly;yaw-=dx*(.003+opt.sens*.0015)*(opt.invx?-1:1);pitch+=dy*.004*(opt.invy?-1:1);look.moved+=Math.abs(dx)+Math.abs(dy);look.lx=e.clientX;look.ly=e.clientY}});
const up=e=>{if(joy&&e.pointerId===joy.id)joy=null;if(look&&e.pointerId===look.id){if(e.pointerType==='mouse'&&look.moved<5)hit();look=null}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

$('atk').onpointerdown=()=>{atkT=true;hit()};$('atk').onpointerup=$('atk').onpointercancel=$('atk').onpointerleave=()=>atkT=false;$('jmp').onpointerdown=e=>{$('jmp').setPointerCapture(e.pointerId);tJump=true};
$('jmp').onpointerup=$('jmp').onpointercancel=()=>tJump=false;
const dodge=()=>{if(on&&dash<=0&&st>=25){dash=.28;st-=25}};
addEventListener('keydown',e=>{if(eh(e,'esquiva')&&!e.repeat)dodge()});
addEventListener('wheel',e=>dist=Math.max(5,Math.min(16,dist+e.deltaY*.01)),{passive:true});
$('dg').onpointerdown=dodge;
