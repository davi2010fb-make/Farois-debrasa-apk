function input(dt){const k=c=>keys[c]?1:0;
In.x=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft');In.y=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown');
In.jump=!!keys.Space||tJump;In.run=!!(keys.ShiftLeft||keys.ShiftRight);
if(joy){const x=(joy.lx-joy.x)/55,y=(joy.y-joy.ly)/55;if(Math.hypot(x,y)>.15){In.x=x;In.y=y;if(Math.hypot(x,y)>1.3)In.run=true}}
let pads=[];try{pads=navigator.getGamepads()}catch(e){}
for(const p of pads){if(!p)continue;const d=v=>Math.abs(v||0)>.18?v:0,b=i=>!!(p.buttons[i]&&p.buttons[i].pressed);
if(d(p.axes[0])||d(p.axes[1])){In.x=d(p.axes[0]);In.y=-d(p.axes[1])}
yaw-=d(p.axes[2])*(1+opt.sens*.8)*dt;pitch+=d(p.axes[3])*1.6*dt;In.jump=In.jump||b(0)&&!perto_;if(on&&b(0)&&!prev[0]&&perto_)falar();In.run=In.run||b(5)||b(7);
if(b(6)&&!prev[6])lancar();if(b(12)&&!prev[12])acender();if(b(1)&&!padB)dodge();padB=b(1);atkT=b(2)||(atkT&&!padX);if(b(2)&&!padX)hit();if(on){if(b(4)&&!prev[4])mira();if(b(3)&&!prev[3]){pause();bag()}if(b(13)&&!prev[13])use('maca')}padX=b(2);
const tap=i=>b(i)&&!prev[i],v=p.axes[1]>.5?1:p.axes[1]<-.5?-1:0;
if(tap(9)&&mode==='play'&&!shot)on?pause():play();else if(tap(0)&&shot)skip();else if((tap(1)||tap(9))&&shot)pula();else if(tap(0)&&conversa)proxima();else if(!on&&!shot&&!conversa){if(tap(13)||(v===1&&prev.v!==1))nav(1);if(tap(12)||(v===-1&&prev.v!==-1))nav(-1);if(tap(0)&&document.activeElement&&document.activeElement.click)document.activeElement.click()}
prev=p.buttons.map(x=>x.pressed);prev.v=v;break}
pitch=Math.max(-.1,Math.min(1.1,pitch))}
P.position.set(0,H(0,0),0);
