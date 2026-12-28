const mem={};const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const opt=Object.assign({music:2,sfx:3,amb:2,detail:1,sens:2,fx:1},store.get('fb-opt'));
let AC,slot=1,kills=0,time=0,shot=null,mode='title',rad=6,auto=0,note=0;
// todo som entra e sai suave (sem estalo); ondas ásperas passam por um filtro
function beep(f,d,v,type='triangle'){if(!AC||!v||AC.state!=='running')return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.04,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+d+.015);g.gain.linearRampToValueAtTime(0,t+d+.035);
let fim=g;if(type==='square'||type==='sawtooth'){o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f*.45),t+d);if(d<.5){const n=ruidoBuf(),r=AC.createBufferSource(),bp=AC.createBiquadFilter(),rg=AC.createGain();r.buffer=n;bp.type='bandpass';bp.frequency.value=Math.max(300,f*5);bp.Q.value=.8;rg.gain.setValueAtTime(v*.05,t);rg.gain.exponentialRampToValueAtTime(.0005,t+.09);r.connect(bp);bp.connect(rg);rg.connect(AC.destination);r.start(t);r.stop(t+.1)}const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.max(500,f*3);g.connect(lp);fim=lp}o.connect(g);fim.connect(AC.destination);o.start(t);o.stop(t+d+.05)}
let ruido_=null;
function ruidoBuf(){if(ruido_)return ruido_;ruido_=AC.createBuffer(1,AC.sampleRate*.2,AC.sampleRate);const d=ruido_.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return ruido_}
// passo: um chiado curto e abafado no lugar do bip
let chiado_=null;
function passoSom(){if(!AC||!opt.sfx||AC.state!=='running')return;if(!chiado_){chiado_=AC.createBuffer(1,Math.floor(AC.sampleRate*.12),AC.sampleRate);const a=chiado_.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
const t=AC.currentTime,s=AC.createBufferSource(),lp=AC.createBiquadFilter(),g=AC.createGain();s.buffer=chiado_;s.playbackRate.value=.85+Math.random()*.3;lp.type='lowpass';lp.frequency.value=380+Math.random()*160;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(opt.sfx*.03,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+.1);s.connect(lp);lp.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+.11)}
const sfx=(f,d,t)=>beep(f,d,opt.sfx,t);
function audio(){try{if(!AC){AC=new AudioContext();setInterval(musica,300)}AC.resume()}catch(e){}}
// música: acordes longos, melodia dedilhada em frases com pausas, eco e um tambor quando há luta
let eco=null,passo_=0,nota_=2;
function ecoa(){if(eco)return eco;const e=AC.createDelay(1),r=AC.createGain(),lp=AC.createBiquadFilter();e.delayTime.value=.45;r.gain.value=.32;lp.frequency.value=1800;e.connect(lp);lp.connect(r);r.connect(e);r.connect(AC.destination);return eco=e}
function notaM(f,dur,vol,ataque,tipo='sine',comEco){const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+ataque);g.gain.exponentialRampToValueAtTime(.0002,t+dur);o.connect(g);g.connect(AC.destination);if(comEco)g.connect(ecoa());o.start(t);o.stop(t+dur+.05)}
const ACORDES=[[130.8,196,329.6],[110,164.8,261.6],[87.3,174.6,261.6],[98,146.8,293.7]],ESCALA=[261.6,293.7,329.6,392,440,523.3,587.3,659.3];
function musica(){if(!AC||AC.state!=='running'||!opt.music)return;const v=opt.music/3*.05,i=passo_++,c=ACORDES[(i>>4)%4];
if(i%16===0)c.forEach((f,k)=>notaM(f,5.2,v*(k?.45:.7),1.4,'triangle'));
const frase=(i>>5)%3!==2;if(frase&&i%2===0&&Math.random()<(i%8===0?.95:.5)){nota_=Math.max(0,Math.min(7,nota_+[-2,-1,-1,1,1,2][Math.random()*6|0]));notaM(ESCALA[nota_],1.3,v*.8,.008,'triangle',true);notaM(ESCALA[nota_]*2,.5,v*.18,.005,'sine')}
if(mode==='play'&&foes.some(f=>f.hp>0&&f.m.visible&&Math.hypot(f.m.position.x-P.position.x,f.m.position.z-P.position.z)<14)){if(i%2===0)notaM(i%8===0?82:65,.22,v*1.8,.004);if(i%4===2)notaM(c[0]*2,.3,v*.5,.01,'sawtooth')}}
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
let air,sea_,gain,sgain,chirp=0;
// pássaro: trinados que deslizam de tom, cada canto diferente; sapo: coaxar grave e tremido
function passarinho(f,v){if(!v||AC.state!=='running')return;let t=AC.currentTime;const base=f*(.85+Math.random()*.4),n=2+Math.random()*4|0;for(let i=0;i<n;i++){const o=AC.createOscillator(),g=AC.createGain(),d=.05+Math.random()*.07;o.frequency.setValueAtTime(base*(1+Math.random()*.25),t);o.frequency.exponentialRampToValueAtTime(base*(.8+Math.random()*.6),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.006,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d+.02+Math.random()*.05}}
function coaxa(v){for(let i=0;i<5;i++)setTimeout(()=>beep(140+Math.random()*20,.035,v*.7,'sawtooth'),i*45)}
function soundscape(bm,p,dt){if(!AC)return;try{if(!air){const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=buf.getChannelData(0);for(let i=0,l=0;i<d.length;i++){l=(l+.04*(Math.random()*2-1))*.99;d[i]=l*2.5}
const loop=f=>{const src=AC.createBufferSource(),lp=AC.createBiquadFilter(),g=AC.createGain();src.buffer=buf;src.loop=true;lp.frequency.value=f;g.gain.value=0;src.connect(lp);lp.connect(g);g.connect(AC.destination);src.start();return{lp,g}};air=loop(400);sea_=loop(900)}
const v=opt.amb/3,t=clock.elapsedTime;air.g.gain.value=v*[.06,.04,.14,.18,.04,.12][bm]*(1+.4*Math.sin(t*.4));air.lp.frequency.value=[400,300,800,1100,250,180][bm];
sea_.g.gain.value=v*Math.max(0,1-Math.max(0,H(p.x,p.z))/12)*.2*(.6+.4*Math.sin(t*.9));
if((chirp-=dt)<0){chirp=.3+Math.random()*2.5;const f={0:2400,1:1800,4:3900,5:60}[bm];if(f){if(bm===5)beep(f+Math.random()*30,.8,opt.amb*.35,'sine');else if(bm===4)coaxa(opt.amb);else passarinho(f,opt.amb)}}}catch(e){}}
function quality(){const d=opt.detail,res=[.65,.82,1][opt.res??2];rad=[4,5,7][d];S.fog.far=rad*SZ*.95;sun.castShadow=d>0;R.setPixelRatio(Math.min(devicePixelRatio,[.8,1.25,1.75][d])*res);size();center=''}
function play(){mode='play';on=true;document.body.className='jogando';atkT=tJump=false;joy=look=null;shot=null;$('msg').style.display=$('cap').style.display='none';$('pz').style.display=$('hud').style.display=$('bg').style.display='block';for(const k in keys)keys[k]=false}
const clockText=t=>Math.floor(t/60)+' min '+Math.floor(t%60)+' s';
function paint(b,l){b.lit=l;b.top.material.color.set(l?0xffb347:0x3a3f55);b.top.material.emissive.set(l?0xaa5500:0);b.ray.material.color.set(l?0xffc060:0x8fd8ff)}
function load(n){slot=n;const d=store.get('fb-'+n),lit=d?d.lit:[];kills=d?d.kills:0;time=d?d.time:0;upg=Object.assign({},d&&d.upg);elixirT=0;caldoT=0;pesca=null;inv=Object.assign({maca:2,elixir:1,torta:0,flecha:15,bomba:3,cogumelo:0,flor:0,minerio:0,peixe:0,ensopado:0},d&&d.inv);amuletos=[...(d&&d.am||[])];equip=(d&&d.eq)||null;amuletoVis.visible=!!equip;abertos=new Set(d&&d.ab);for(const n of nos)n.volta=0;chests=new Set(d&&d.cx);quest=(d&&d.qm)||0;anciaMorta=!!(d&&d.an);mata=Object.assign({g:0,r:0,b:0,i:0},d&&d.mt);brejo=Object.assign({l:0,s:0,b:0,i:0},d&&d.br);mata.c=[...(d&&d.mt&&d.mt.c||[0,0,0])];raioOnda=0;onda.visible=false;invul=0;for(const s of tiros)s.m.visible=false;fimConversa();found=new Set(d&&d.fd);vistos.clear();((d&&d.vi)||[]).forEach(x=>vistos.add(x));ato=null;hpAntes=0;done=new Set(d&&d.cl);climb=perch=lock=null;gliding=tired=false;em=(d&&d.em)||0;hp=maxHp();st=maxSt();slam=false;slow=0;vy=0;swing=dash=0;
const x=d?d.x:MAPA[0].x,z=d?d.z:MAPA[0].z+10;P.position.set(x,H(x,z),z);beacons.forEach((b,i)=>paint(b,lit.includes(i)));
for(const f of foes){f.hp=lit.includes(f.b)?0:f.tipo.hp;f.stun=0;f.m.visible=f.hp>0;f.m.position.copy(f.home);f.die=f.wind=0;f.body.rotation.x=0;f.body.scale.set(1,1,1);f.cool=1;f.bote=f.corre=0;if(f===ancia&&anciaMorta){f.hp=0;f.m.visible=false}}
aplicaMata();aplicaBrejo();if(d)play();else cine(FILME.abertura(),play)}
function save(){store.set('fb-ult',slot);store.set('fb-'+slot,{am:amuletos,eq:equip,ab:[...abertos],vi:[...vistos],v:3,mt:mata,br:brejo,an:anciaMorta,qm:quest,inv,cx:[...chests],fd:[...found],cl:[...done],em,upg,lit:beacons.map((b,i)=>b.lit?i:-1).filter(i=>i>=0),kills,time,x:P.position.x,z:P.position.z})}
function shop(){menu('Melhorias',`Você tem ${em} brasas.`,Object.entries(SKILLS).map(([k,sk])=>{const n=lv(k),c=sk.custo*(n+1);return[n<sk.max?`${sk.nome} ${n}/${sk.max}: ${c} brasas`:`${sk.nome}: no máximo`,()=>{if(n<sk.max&&em>=c){em-=c;upg[k]=n+1;if(k==='vida')hp=maxHp();save()}shop()}]}).concat([['Voltar',()=>{on=true;pause()}]]),{stats:true})}
function gestos(){menu('Gestos','O guardião também sabe se expressar.',Object.entries(NOMES_GESTO).map(([k,n])=>[n,()=>{play();faz(k)}]).concat([['Voltar',()=>{on=true;pause()}]]),{classe:'grade',largo:true})}
function cenas(){const rever=f=>()=>{const volta=()=>{play();save()};cine(f(),volta)};menu('Cenas','Reveja os momentos da história.',[['Abertura',rever(FILME.abertura)],...beacons.map((b,i)=>b.lit&&[FALA_FAROL[i][0],rever(()=>FILME.farol(i,b))]).filter(Boolean),['Voltar',()=>{on=true;pause()}]],{classe:'grade',largo:true})}
function pause(){if(mode!=='play'||!on)return;save();menu('Pausa',`${kills} sentinelas vencidas em ${clockText(time)}.`,[['Continuar',play],['Inventário',()=>bag()],['Viajar',viajar],['Missões',log],['Melhorias',shop],['Guia',()=>guia(()=>{on=true;pause()})],['Gestos',gestos],['Cenas',cenas],['Cfg',()=>options(()=>{on=true;pause()})],['Salvar e sair',title]].map(([t,f])=>t==='Cfg'?{html:'<span class="ic2">⚙</span>Configurações',f}:[t,f]),{stats:true,classe:'grade'})}
 // viagem rápida para os lugares já descobertos
function viajar(){const ir=l=>()=>{const x=l===MAPA[0]?l.x:l.x+(l.b===1||l.b===4?0:14),z=l===MAPA[0]?l.z+10:l.z+Math.min(l.raio-4,l===MAPA[5]?34:30);P.position.set(x,H(x,z),z);vel.set(0,0,0);vy=0;climb=perch=puxa=null;gliding=false;yaw=0;gx=1e9;stream(P.position,60);play();save()};
menu('Viajar','Escolha um lugar já descoberto.',MAPA.map((l,i)=>[l.nome,ir(l),i]).filter(([,,i])=>i===0||found.has(i)).map(([n,f])=>[n,f]).concat([['Voltar',()=>{on=true;pause()}]]),{classe:'grade',largo:true})}
$('pz').onclick=pause;addEventListener('blur',pause);
addEventListener('keydown',e=>{if(shot&&(e.code==='Escape'||eh(e,'pausa'))){pula();return}if(e.code==='Escape'&&!on&&voltar_){voltar_();return}if(e.code==='Escape'||eh(e,'pausa')){if(mode==='play')on?pause():play()}else if(shot&&(e.code==='Space'||e.code==='Enter'))skip();
else if(!on&&(e.code==='ArrowDown'||e.code==='ArrowUp')){e.preventDefault();nav(e.code==='ArrowDown'?1:-1)}else if(!on&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){const a=document.activeElement;if(a&&a.aj)a.aj(e.code==='ArrowLeft'?-1:1)}});
function nav(d){const l=[...$('btns').children].filter(b=>b.onclick);if(l.length)l[(l.indexOf(document.activeElement)+d+l.length)%l.length].focus()}
function end(){mode='end';const won=hp>0,n=beacons.filter(b=>b.lit).length;
const show=()=>{mode='end';menu(won?'A ilha acordou':'A brasa enfraqueceu',`${n} de 5 faróis, ${kills} sentinelas, ${clockText(time)}.`,[[won?'Jogar de novo':'Voltar ao último save',()=>{if(won)store.set('fb-'+slot,null);load(slot)}],['Tela de título',title]])};
if(won){save();cine(FILME.final(),show)}else cine(FILME.queda(),show)}
let prev=[];
