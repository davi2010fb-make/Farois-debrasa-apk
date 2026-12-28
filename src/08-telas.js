const mem={};const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const opt=Object.assign({music:2,sfx:3,amb:2,detail:1,sens:2,fx:1},store.get('fb-opt'));
let AC,slot=1,kills=0,time=0,shot=null,mode='title',rad=6,auto=0,note=0;
function beep(f,d,v,type='triangle'){if(!AC||!v)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v*.04,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
const sfx=(f,d,t)=>beep(f,d,opt.sfx,t);
function audio(){try{if(!AC){AC=new AudioContext();setInterval(()=>{const n=[220,261.6,293.7,329.6,392,440];beep(n[(note*3+(note>>2))%6],1.6,opt.music*.6,'sine');if(note++%8===0)beep(110,4,opt.music*.7,'sine')},520)}AC.resume()}catch(e){}}
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
let air,sea_,gain,sgain,chirp=0;
function soundscape(bm,p,dt){if(!AC)return;try{if(!air){const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=buf.getChannelData(0);for(let i=0,l=0;i<d.length;i++){l=(l+.04*(Math.random()*2-1))*.99;d[i]=l*2.5}
const loop=f=>{const src=AC.createBufferSource(),lp=AC.createBiquadFilter(),g=AC.createGain();src.buffer=buf;src.loop=true;lp.frequency.value=f;g.gain.value=0;src.connect(lp);lp.connect(g);g.connect(AC.destination);src.start();return{lp,g}};air=loop(400);sea_=loop(900)}
const v=opt.amb/3,t=clock.elapsedTime;air.g.gain.value=v*[.06,.04,.14,.18,.04,.12][bm]*(1+.4*Math.sin(t*.4));air.lp.frequency.value=[400,300,800,1100,250,180][bm];
sea_.g.gain.value=v*Math.max(0,1-Math.max(0,H(p.x,p.z))/12)*.2*(.6+.4*Math.sin(t*.9));
if((chirp-=dt)<0){chirp=.3+Math.random()*2.5;const f={0:2400,1:1800,4:3900,5:60}[bm];if(f){beep(f+Math.random()*400,bm===5?.8:.09,opt.amb*.35,'sine');if(bm!==5)setTimeout(()=>beep(f*1.25,.08,opt.amb*.3,'sine'),110)}}}catch(e){}}
function quality(){const d=opt.detail;rad=[4,5,7][d];S.fog.far=rad*SZ*.95;sun.castShadow=d>0;R.setPixelRatio(Math.min(devicePixelRatio,[.8,1.25,1.75][d]));size();center=''}
const ICONES={Jog:'▶',Opç:'⚙',Con:'🎮',Vol:'↩',Inv:'🎒',Mis:'📜',Mel:'✨',Sal:'💾',Sav:'💾',Apa:'🗑',Mús:'🎵',Efe:'🔔',Amb:'🌿',Det:'🔍',Câm:'🎥',Maç:'🍎',Eli:'🧪',Vid:'❤',Fôl:'💨',For:'💪',Tel:'🏠'};
function menu(t,x,list){on=false;const tit=t==='Faróis de Brasa';document.body.className='';$('msg').className=tit?'titulo':'painel';$('joy').style.display='none';
$('stats').innerHTML=mode==='play'?[`❤ ${Math.ceil(Math.max(0,hp)/20)}/${maxHp()/20}`,`🔥 ${em} brasas`,`🗼 ${beacons.filter(b=>b.lit).length}/5`,`🗺 ${found.size}/18`,`🍎 ${inv.maca}`].map(v=>'<span>'+v+'</span>').join(''):'';$('ttl').textContent=t;$('txt').textContent=x;const box=$('btns');box.innerHTML='';
for(const [label,fn] of list){const b=document.createElement('button');b.textContent=label;if(b.dataset){b.dataset.i=label.startsWith('Continuar')?'▶':ICONES[label.slice(0,3)]||'◆';b.style.animationDelay=box.children.length*.05+'s'}b.onclick=()=>{audio();sfx(520,.1);fn()};box.append(b)}
$('msg').style.display='flex';$('pz').style.display=$('hud').style.display=$('bg').style.display=$('wheel').style.display='none';box.firstChild&&box.firstChild.focus()}
function play(){mode='play';on=true;document.body.className='jogando';atkT=tJump=false;joy=look=null;shot=null;$('msg').style.display=$('cap').style.display='none';$('pz').style.display=$('hud').style.display=$('bg').style.display=$('wheel').style.display='block';for(const k in keys)keys[k]=false}
const title=()=>{mode='title';shot=null;$('cap').style.display='none';menu('Faróis de Brasa','A ilha apagou. Cinco faróis esperam por você.',[['Jogar',slots],['Opções',()=>options(title)],['Controles',help]])};
const help=()=>menu('Controles','Teclado: WASD anda, Shift corre, Espaço pula e plana, J ou clique golpeia (três seguidos fazem um combo; no ar, investida), esquiva na hora do golpe atordoa, K esquiva, Esc pausa, Q mira, H come maçã, I abre a bolsa. Pulo no ar abre e fecha a asa. L acende a lanterna e F usa o gancho. Ande contra árvores, faróis e encostas para escalar. Segure o golpe para o giro. Controle: analógicos, A pula, X golpeia, B esquiva, RB corre, Start pausa. Toque: arraste à esquerda para andar e à direita para olhar.',[['Voltar',title]]);
const clockText=t=>Math.floor(t/60)+' min '+Math.floor(t%60)+' s';
function slots(){menu('Saves','Escolha um espaço.',[1,2,3].map(n=>{const d=store.get('fb-'+n);return[d?`Save ${n}: ${d.lit.length} de 5 faróis, ${clockText(d.time)}`:`Save ${n}: novo jogo`,()=>d?saved(n):load(n)]}).concat([['Voltar',title]]))}
function saved(n){menu('Save '+n,'O que fazer com este save?',[['Continuar',()=>load(n)],['Apagar e começar de novo',()=>{store.set('fb-'+n,null);load(n)}],['Voltar',slots]])}
function options(back){const names=['desligado','baixo','médio','alto'],item=(label,key,vals,max)=>[`${label}: ${vals[opt[key]]}`,()=>{opt[key]=(opt[key]+1)%max;store.set('fb-opt',opt);quality();gx=1e9;for(const [key,k] of chunks){drop(k);chunks.delete(key)}options(back)}];
menu('Opções','Toque para trocar.',[item('Música','music',names,4),item('Efeitos','sfx',names,4),item('Ambiente','amb',names,4),item('Detalhes','detail',['baixo','médio','alto'],3),item('Efeitos visuais','fx',['desligados','ligados'],2),item('Câmera','sens',['lenta','suave','normal','rápida'],4),['Voltar',back]])}
function paint(b,l){b.lit=l;b.top.material.color.set(l?0xffb347:0x3a3f55);b.top.material.emissive.set(l?0xaa5500:0);b.ray.material.color.set(l?0xffc060:0x8fd8ff)}
function load(n){slot=n;const d=store.get('fb-'+n),lit=d?d.lit:[];kills=d?d.kills:0;time=d?d.time:0;upg=Object.assign({},d&&d.upg);inv=Object.assign({maca:2,elixir:1},d&&d.inv);chests=new Set(d&&d.cx);quest=(d&&d.qm)||0;anciaMorta=!!(d&&d.an);mata=Object.assign({g:0,r:0,b:0,i:0},d&&d.mt);brejo=Object.assign({l:0,s:0,b:0,i:0},d&&d.br);mata.c=[...(d&&d.mt&&d.mt.c||[0,0,0])];raioOnda=0;onda.visible=false;invul=0;for(const s of tiros)s.m.visible=false;fimConversa();found=new Set(d&&d.fd);done=new Set(d&&d.cl);climb=perch=lock=null;gliding=tired=false;em=(d&&d.em)||0;hp=maxHp();st=maxSt();slam=false;slow=0;vy=0;swing=dash=0;
const x=d?d.x:MAPA[0].x,z=d?d.z:MAPA[0].z+10;P.position.set(x,H(x,z),z);beacons.forEach((b,i)=>paint(b,lit.includes(i)));
for(const f of foes){f.hp=lit.includes(f.b)?0:f.tipo.hp;f.stun=0;f.m.visible=f.hp>0;f.m.position.copy(f.home);f.die=f.wind=0;f.body.rotation.x=0;f.body.scale.set(1,1,1);f.cool=1;f.bote=f.corre=0;if(f===ancia&&anciaMorta){f.hp=0;f.m.visible=false}}
aplicaMata();aplicaBrejo();if(d)play();else cine([[beacons[0],'Numa noite sem lua, os faróis da ilha se apagaram.'],[P.position,'Só restou um guardião, com um cajado e uma brasa.'],[beacons[0],'Siga a luz azul. Vença as sentinelas. Acenda os cinco.']],play)}
function save(){store.set('fb-'+slot,{v:3,mt:mata,br:brejo,an:anciaMorta,qm:quest,inv,cx:[...chests],fd:[...found],cl:[...done],em,upg,lit:beacons.map((b,i)=>b.lit?i:-1).filter(i=>i>=0),kills,time,x:P.position.x,z:P.position.z})}
function shop(){menu('Melhorias',`Você tem ${em} brasas.`,Object.entries(SKILLS).map(([k,sk])=>{const n=lv(k),c=sk.custo*(n+1);return[n<sk.max?`${sk.nome} ${n}/${sk.max}: ${c} brasas`:`${sk.nome}: no máximo`,()=>{if(n<sk.max&&em>=c){em-=c;upg[k]=n+1;if(k==='vida')hp=maxHp();save()}shop()}]}).concat([['Voltar',()=>{on=true;pause()}]]))}
function cine(list,done){on=false;mode='cine';document.body.className='';$('joy').style.display='none';$('msg').style.display=$('pz').style.display=$('hud').style.display=$('bg').style.display=$('wheel').style.display='none';$('cap').style.display='block';
const next=()=>{const c=list.shift();if(!c){shot=null;done();return}shot={p:c[0].top?V(c[0].x,c[0].y,c[0].z):c[0],t:0,next};$('cap').textContent=c[1]+' (toque para avançar)'};next()}
const skip=()=>{if(shot&&shot.t>.4)shot.next()};$('cap').onclick=skip;R.domElement.addEventListener('pointerdown',skip);
function pause(){if(mode!=='play'||!on)return;save();menu('Pausa',`${kills} sentinelas vencidas em ${clockText(time)}.`,[['Continuar',play],['Inventário',bag],['Viajar',viajar],['Missões',log],['Melhorias',shop],['Opções',()=>options(()=>{on=true;pause()})],['Salvar e sair',title]])}
 // viagem rápida para os lugares já descobertos
function viajar(){const ir=l=>()=>{const x=l===MAPA[0]?l.x:l.x+(l.b===1||l.b===4?0:14),z=l===MAPA[0]?l.z+10:l.z+Math.min(l.raio-4,l===MAPA[5]?34:30);P.position.set(x,H(x,z),z);vel.set(0,0,0);vy=0;climb=perch=puxa=null;gliding=false;yaw=0;gx=1e9;stream(P.position,60);play();save()};
menu('Viajar','Escolha um lugar já descoberto.',MAPA.map((l,i)=>[l.nome,ir(l),i]).filter(([,,i])=>i===0||found.has(i)).map(([n,f])=>[n,f]).concat([['Voltar',()=>{on=true;pause()}]]))}
$('pz').onclick=pause;addEventListener('blur',pause);
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(mode==='play')on?pause():play()}else if(shot&&(e.code==='Space'||e.code==='Enter'))skip();
else if(!on&&(e.code==='ArrowDown'||e.code==='ArrowUp'))nav(e.code==='ArrowDown'?1:-1)});
function nav(d){const l=[...$('btns').children];if(l.length)l[(l.indexOf(document.activeElement)+d+l.length)%l.length].focus()}
function end(){mode='end';const won=hp>0,n=beacons.filter(b=>b.lit).length;
const show=()=>{mode='end';menu(won?'A ilha acordou':'A brasa enfraqueceu',`${n} de 5 faróis, ${kills} sentinelas, ${clockText(time)}.`,[[won?'Jogar de novo':'Voltar ao último save',()=>{if(won)store.set('fb-'+slot,null);load(slot)}],['Tela de título',title]])};
if(won){save();cine([[beacons[4],'A última brasa sobe ao céu.'],[P.position,'E a ilha volta a enxergar o mar.']],show)}else show()}
function cam(dt){if(shot){shot.t+=dt;const a=shot.t*.25,q=shot.p;C.position.set(q.x+Math.sin(a)*34,q.y+20,q.z+Math.cos(a)*34);C.position.y=Math.max(C.position.y,H(C.position.x,C.position.z)+4);C.lookAt(q.x,q.y+7,q.z);if(shot.t>5)shot.next()}
else if(mode==='title'){const a=clock.elapsedTime*.08;const v=MAPA[0];C.position.set(v.x+Math.sin(a)*70,v.y+34,v.z+Math.cos(a)*70);C.lookAt(v.x,v.y+6,v.z)}sky.position.copy(C.position)}
let prev=[];
