function input(dt){const k=c=>keys[c]?1:0;
In.x=k(tec('dir'))+k('ArrowRight')-k(tec('esq'))-k('ArrowLeft');In.y=k(tec('frente'))+k('ArrowUp')-k(tec('tras'))-k('ArrowDown');
In.jump=!!keys[tec('pular')]||tJump;In.run=!!(keys[tec('correr')]||keys.ShiftRight);
if(joy){const x=(joy.lx-joy.x)/55,y=(joy.y-joy.ly)/55;if(Math.hypot(x,y)>.15){In.x=x;In.y=y;if(Math.hypot(x,y)>1.3)In.run=true}}
let pads=[];try{pads=navigator.getGamepads()}catch(e){}
for(const p of pads){if(!p)continue;const d=v=>Math.abs(v||0)>.18?v:0,b=i=>!!(p.buttons[i]&&p.buttons[i].pressed),tap=i=>b(i)&&!prev[i],v=p.axes[1]>.5?1:p.axes[1]<-.5?-1:0,h=p.axes[0]>.5?1:p.axes[0]<-.5?-1:0;
if(esperando){if(esperando.tipo==='botao'&&performance.now()-esperando.desde>250){const i=p.buttons.findIndex((x,i)=>x.pressed&&!prev[i]);if(i>=0){const w=esperando;esperando=null;guarda_('botao',w.a,i);w.volta()}}}
else{if(d(p.axes[0])||d(p.axes[1])){In.x=d(p.axes[0]);In.y=-d(p.axes[1])}
yaw-=d(p.axes[2])*(1+opt.sens*.8)*dt*(opt.invx?-1:1);pitch+=d(p.axes[3])*1.6*dt*(opt.invy?-1:1);
const B=a=>b(bot(a)),T=a=>tap(bot(a));
In.jump=In.jump||B('pular')&&!perto_&&!contexto;In.run=In.run||B('correr')||(b(7)&&!ACOES.some(a=>a[3]!==null&&bot(a[0])===7));
if(on){if(T('pular')&&perto_)falar();else if(T('pular')&&contexto)contexto.f();if(T('arco'))atirar();if(T('bomba'))lancarBomba();if(T('gancho'))lancar();if(T('lanterna'))acender();if(T('esquiva'))dodge();if(T('golpe'))hit();if(T('mira'))mira();if(T('maca'))use('maca');if(T('elixir'))use('elixir')}
atkT=B('golpe')||(atkT&&!padX);padX=B('golpe');
if(T('bolsa')&&on){pause();bag()}else if(T('pausa')&&mode==='play'&&!shot)on?pause():play();
else if(tap(0)&&shot)skip();else if((tap(1)||tap(9))&&shot)pula();else if(tap(0)&&conversa)proxima();
else if(!on&&!shot&&!conversa){if(tap(13)||(v===1&&prev.v!==1))nav(1);if(tap(12)||(v===-1&&prev.v!==-1))nav(-1);const a=document.activeElement;
if(a&&a.aj){if(tap(14)||(h===-1&&prev.h!==-1))a.aj(-1);if(tap(15)||(h===1&&prev.h!==1))a.aj(1)}
if(tap(0)&&a&&a.click)a.click();if(tap(1)&&voltar_)voltar_()}}
prev=p.buttons.map(x=>x.pressed);prev.v=v;prev.h=h;break}
pitch=Math.max(-.1,Math.min(1.1,pitch))}
P.position.set(0,H(0,0),0);
