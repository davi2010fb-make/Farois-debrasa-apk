// ===== interface: menus, configurações, controles ajustáveis, inventário e guia =====
const salvaOpt=()=>store.set('fb-opt',opt);
// ---------- controles ----------
const ACOES=[ // id, nome, tecla, botão do controle (null = não muda)
['frente','Andar para frente','KeyW',null],['tras','Andar para trás','KeyS',null],['esq','Andar para a esquerda','KeyA',null],['dir','Andar para a direita','KeyD',null],
['correr','Correr','ShiftLeft',5],['pular','Pular / planar','Space',0],['golpe','Golpear','KeyJ',2],['esquiva','Esquivar','KeyK',1],['mira','Travar a mira','KeyQ',4],
['falar','Falar','KeyE',null],['gancho','Gancho','KeyF',6],['lanterna','Lanterna','KeyL',12],['maca','Comer maçã','KeyH',13],['elixir','Beber elixir','KeyR',15],['arco','Atirar com o arco','KeyV',7],['bomba','Lançar bomba','KeyB',8],['bolsa','Abrir inventário','KeyI',3],['pausa','Pausar','KeyP',9]];
opt.teclas=opt.teclas||{};opt.botoes=opt.botoes||{};opt.pos=opt.pos||{};
for(const [k,v] of Object.entries({dif:1,ui:1,objetivo:1,fps:0,tremor:1,vibra:1,res:2,campo:1,brilho:1,invx:0,invy:0,tam:1,opac:2,canhoto:0}))if(opt[k]===undefined)opt[k]=v;
const tec=a=>opt.teclas[a]||ACOES.find(x=>x[0]===a)[2];
const bot=a=>opt.botoes[a]??ACOES.find(x=>x[0]===a)[3];
const eh=(e,a)=>e.code===tec(a);
const nomeTecla=c=>({Space:'Espaço',ShiftLeft:'Shift',ShiftRight:'Shift direito',ControlLeft:'Ctrl',AltLeft:'Alt',Enter:'Enter',Tab:'Tab',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'}[c]||c.replace(/^Key|^Digit/,'').replace('Numpad','Num '));
const nomeBotao=i=>['A ✕','B ○','X □','Y △','LB / L1','RB / R1','LT / L2','RT / R2','Select','Start','Analógico esq.','Analógico dir.','↑ no direcional','↓ no direcional','← no direcional','→ no direcional'][i]||'Botão '+i;
let esperando=null; // ação esperando uma tecla ou botão novo
function guarda_(tipo,a,valor){const mapa=tipo==='tecla'?opt.teclas:opt.botoes,atual=tipo==='tecla'?tec:bot,antigo=atual(a);
for(const [o,, , pb] of ACOES)if(o!==a&&atual(o)===valor&&(tipo==='tecla'||pb!==null))mapa[o]=antigo; // troca em vez de duplicar
mapa[a]=valor;salvaOpt()}
addEventListener('keydown',e=>{if(!esperando)return;e.preventDefault();e.stopImmediatePropagation();const w=esperando;esperando=null;
if(e.code!=='Escape'&&w.tipo==='tecla')guarda_('tecla',w.a,e.code);w.volta()},true);
// ---------- botões de toque ----------
const TOQUE={atk:[22,24,80,'Golpe'],jmp:[112,18,66,'Pulo'],dg:[106,96,60,'Esquiva'],lk:[24,118,50,'Mira'],eat:[20,178,50,'Maçã'],elx:[80,178,50,'Elixir'],gan:[186,70,62,'Gancho'],lan:[186,142,62,'Lanterna'],arco:[186,8,60,'Arco'],bombaB:[252,30,56,'Bomba']};
const tamToque=id=>Math.round(TOQUE[id][2]*[.8,1,1.2,1.4][opt.tam]);
function centroToque(id){const [r,b]=TOQUE[id],s=tamToque(id),p=opt.pos[id];if(p)return[p.x*innerWidth,p.y*innerHeight];
const k=[.8,1,1.2,1.4][opt.tam],dx=r*k+s/2;return[opt.canhoto?dx:innerWidth-dx,innerHeight-(b*k+s/2)]}
function aplicaToque(){for(const id in TOQUE){const e=$(id);if(!e||!e.style)continue;const s=tamToque(id),[x,y]=centroToque(id);
Object.assign(e.style,{width:s+'px',height:s+'px',left:(x-s/2)+'px',top:(y-s/2)+'px',right:'auto',bottom:'auto',opacity:[.4,.65,.85,1][opt.opac]})}}
addEventListener('resize',aplicaToque);
function editarToque(volta){menu('Posição dos botões','',[]);$('msg').style.display='none';const ed=$('editor');ed.innerHTML='';ed.style.display='block';
const barra=document.createElement('div');barra.className='barra';barra.innerHTML='<span>Arraste os botões para onde quiser</span>';ed.append(barra);
for(const [t,f] of [['Restaurar',()=>{opt.pos={};salvaOpt();aplicaToque();editarToque(volta)}],['Pronto',()=>{ed.style.display='none';salvaOpt();aplicaToque();volta()}]]){const b=document.createElement('button');b.textContent=t;b.onclick=f;barra.append(b)}
for(const id in TOQUE){const d=document.createElement('div'),s=tamToque(id);let [x,y]=centroToque(id);d.className='bola';d.textContent=TOQUE[id][3];
const poe=()=>Object.assign(d.style,{width:s+'px',height:s+'px',left:(x-s/2)+'px',top:(y-s/2)+'px'});poe();
d.onpointerdown=e=>{d.setPointerCapture(e.pointerId);const ox=x-e.clientX,oy=y-e.clientY;d.onpointermove=m=>{x=Math.max(s/2,Math.min(innerWidth-s/2,m.clientX+ox));y=Math.max(s/2,Math.min(innerHeight-s/2,m.clientY+oy));poe();opt.pos[id]={x:x/innerWidth,y:y/innerHeight}}};
d.onpointerup=d.onpointercancel=()=>d.onpointermove=null;ed.append(d)}}
// ---------- aparência ----------
let fovBase=0;
function aplicaTela(){if(!fovBase)fovBase=C.fov;C.fov=fovBase+[-8,0,9][opt.campo];C.updateProjectionMatrix&&C.updateProjectionMatrix();
const b=[.85,1,1.15,1.3][opt.brilho];R.domElement.style.filter=b===1?'':`brightness(${b})`;
document.documentElement.style.setProperty&&document.documentElement.style.setProperty('--ui',[.85,1,1.2][opt.ui]);$('fps').style.display=opt.fps?'block':'none';aplicaToque()}
// ---------- menus ----------
const ICONES={Con:'▶',Nov:'✚',Jog:'💾',Gui:'📖',Cfg:'⚙',Vol:'↩',Inv:'🎒',Mis:'📜',Mel:'✨',Via:'🧭',Ges:'👋',Cen:'🎬',Sal:'💾',Apa:'🗑',Res:'↺',Vid:'❤',Fôl:'💨',For:'💪',Tel:'🏠'};
let voltar_=null; // para o botão B do controle e a tecla Esc nos submenus
function menu(t,x,list,o={}){on=false;const tit=t==='Faróis de Brasa';document.body.className='';$('msg').className=(tit?'titulo':'painel')+(o.largo?' largo':'');$('joy').style.display='none';
$('stats').innerHTML=mode==='play'&&o.stats?[`❤ ${Math.ceil(Math.max(0,hp)/20)}/${maxHp()/20}`,`🔥 ${em} brasas`,`🗼 ${beacons.filter(b=>b.lit).length}/5`,`🗺 ${found.size}/18`].map(v=>'<span>'+v+'</span>').join(''):'';
$('ttl').textContent=t;$('txt').textContent=x;const box=$('btns');box.innerHTML='';box.className=o.classe||'';voltar_=null;
const abas=$('abas');abas.innerHTML='';for(const [nome,fn,ativa] of o.abas||[]){const b=document.createElement('button');b.textContent=nome;b.className=ativa?'ativa':'';b.onclick=()=>{sfx(520,.08);fn()};abas.append(b)}
for(const item of list){const it=Array.isArray(item)?{t:item[0],f:item[1]}:item,b=document.createElement(it.f||it.aj?'button':'div');
if(it.html)b.innerHTML=it.html;else{b.textContent=it.t;if(b.dataset)b.dataset.i=ICONES[it.t.slice(0,3)]||'◆'}
b.className=it.cls||'';if(it.f||it.aj)b.onclick=e=>{audio();sfx(520,.1);if(it.aj){const r=b.getBoundingClientRect();it.aj(e&&e.clientX&&e.clientX<r.left+r.width*.7?-1:1)}else it.f()};
b.aj=it.aj;if(it.t==='Voltar'){voltar_=it.f;b.className='voltar'}box.append(b)}
$('msg').style.display='flex';$('pz').style.display=$('hud').style.display=$('bg').style.display='none';
const foco=o.foco!==undefined?box.children[o.foco]:box.firstChild;foco&&foco.focus&&foco.focus({preventScroll:o.foco===undefined});$('card').scrollTop=o.rola||0}
const resumoSave=d=>`${d.lit.length} de 5 faróis · ${clockText(d.time)}`;
function title(){mode='title';shot=null;$('cap').style.display='none';const u=store.get('fb-ult'),d=u&&store.get('fb-'+u);
menu('Faróis de Brasa','A ilha apagou. Cinco faróis esperam por você.',[...(d?[{html:`<b>▶ Continuar</b><small>Jogo ${u} · ${resumoSave(d)}</small>`,f:()=>load(u),cls:'grande'}]:[]),[d?'Jogos salvos':'Jogar',slots],{html:'<span class="ic2">⚙</span>Configurações',f:()=>options(title)},['Guia do guardião',()=>guia(title)]])}
function slots(){menu('Seus jogos','Escolha um espaço.',[...[1,2,3].map(n=>{const d=store.get('fb-'+n);return{html:`<b>Jogo ${n}</b><small>${d?resumoSave(d):'vazio — começar uma nova aventura'}</small>`,f:()=>d?saved(n):load(n),cls:'grande'}}),['Voltar',title]])}
function saved(n){menu('Jogo '+n,resumoSave(store.get('fb-'+n)),[['Continuar',()=>load(n)],['Apagar e começar de novo',()=>menu('Apagar o jogo '+n+'?','Isso não pode ser desfeito.',[['Voltar',()=>saved(n)],['Apagar e começar de novo',()=>{store.set('fb-'+n,null);load(n)}]])],['Voltar',slots]])}
// ---------- configurações ----------
let abaCfg='jogo',voltaCfg=title;
function options(back,foco,rola){voltaCfg=back||voltaCfg;
const linha=(nome,chave,vals,apos)=>({html:`<span>${nome}</span><em><i>◀</i> ${vals[opt[chave]]} <i>▶</i></em>`,cls:'linha',aj:d=>{opt[chave]=(opt[chave]+d+vals.length)%vals.length;salvaOpt();aplicaTela();apos&&apos();refaz()}});
const acao=(nome,f,dica='')=>({html:`<span>${nome}</span><em>${dica} ›</em>`,cls:'linha',f});
const refaz=()=>{const l=[...$('btns').children],i=l.indexOf(document.activeElement);options(null,i<0?undefined:i,$('card').scrollTop)};
const detalhes=()=>{quality();gx=1e9;for(const [key,k] of chunks){drop(k);chunks.delete(key)}};
const nao=['não','sim'],vol=['desligado','▮','▮▮','▮▮▮','▮▮▮▮','▮▮▮▮▮'];
const ABAS={
jogo:[linha('Dificuldade','dif',['tranquila','normal','difícil']),linha('Tamanho da interface','ui',['pequeno','normal','grande']),linha('Mostrar objetivo na tela','objetivo',nao),linha('Tremor da tela','tremor',nao),linha('Vibração','vibra',nao),linha('Contador de FPS','fps',nao)],
video:[linha('Qualidade dos detalhes','detail',['baixa','média','alta'],detalhes),linha('Resolução','res',['econômica','média','nítida'],quality),linha('Efeitos visuais','fx',['desligados','ligados']),linha('Brilho','brilho',['escuro','normal','claro','muito claro']),linha('Campo de visão','campo',['fechado','normal','aberto']),acao('Tela cheia',()=>{const d=document;try{d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen()}catch(e){}})],
audio:[linha('Música','music',vol),linha('Efeitos','sfx',vol),linha('Sons do ambiente','amb',vol),acao('Testar o som',()=>{sfx(523,.3,'sine');setTimeout(()=>sfx(784,.45,'sine'),120)})],
controles:[linha('Velocidade da câmera','sens',['lenta','suave','normal','rápida']),linha('Inverter câmera na horizontal','invx',nao),linha('Inverter câmera na vertical','invy',nao),acao('Teclas do teclado',()=>remapear('tecla')),acao('Botões do controle',()=>remapear('botao')),linha('Tamanho dos botões na tela','tam',['pequeno','normal','grande','enorme']),linha('Transparência dos botões','opac',['muito','média','pouca','nenhuma']),linha('Lado dos botões','canhoto',['direita','esquerda'],()=>{opt.pos={};salvaOpt();aplicaToque()}),acao('Mudar posição dos botões',()=>editarToque(()=>options()))]};
const nomes={jogo:'Jogo',video:'Vídeo',audio:'Áudio',controles:'Controles'};
menu('Configurações','Toque à esquerda ou à direita de uma linha para mudar.',[...ABAS[abaCfg],['Voltar',voltaCfg]],{largo:true,classe:'linhas',foco,rola,abas:Object.keys(nomes).map(k=>[nomes[k],()=>{abaCfg=k;options()},k===abaCfg])})}
function remapear(tipo,foco,rola){const volta=()=>options(),lista=ACOES.filter(a=>tipo==='tecla'||a[3]!==null);
menu(tipo==='tecla'?'Teclas do teclado':'Botões do controle',tipo==='tecla'?'Escolha uma ação e aperte a nova tecla. Esc cancela. As setas também andam.':'Escolha uma ação e aperte o novo botão do controle. Andar e olhar ficam nos analógicos.',
[...lista.map(([a,nome],i)=>({html:`<span>${nome}</span><em class="tecla">${tipo==='tecla'?nomeTecla(tec(a)):nomeBotao(bot(a))}</em>`,cls:'linha',f:()=>{const b=$('btns').children[i];b.lastElementChild.textContent='aperte…';const r=$('card').scrollTop;esperando={tipo,a,volta:()=>remapear(tipo,i,r),desde:performance.now()}}})),
['Restaurar o padrão',()=>{opt[tipo==='tecla'?'teclas':'botoes']={};salvaOpt();remapear(tipo)}],['Voltar',()=>{esperando=null;volta()}]],{largo:true,classe:'linhas',foco,rola})}
// ---------- inventário ----------
const cartao=(icone,nome,qtd,desc,acao,f)=>({html:`<i class="ic">${icone}</i><b>${nome}${qtd===null?'':' <u>x'+qtd+'</u>'}</b><small>${desc}</small>${acao?'<em>'+acao+'</em>':''}`,cls:'cartao'+(qtd===0?' vazio':''),f});
function bag(foco){const volta=i=>()=>{bag(i)};const usa=(k,i)=>()=>{use(k);bag(i)};
menu('Inventário','',[cartao('🍎','Maçã',inv.maca,'Cura 2 corações.','Comer',usa('maca',0)),
cartao('🧪','Elixir de Brasa',inv.elixir,'Por 30 s o fôlego não acaba e os golpes batem mais forte.','Beber',usa('elixir',1)),
cartao('🥧','Torta de maçã',inv.torta||0,'Enche toda a vida.','Comer',usa('torta',2)),
cartao('🍲','Ensopado',inv.ensopado||0,'Enche a vida e protege por 60 s.','Comer',usa('ensopado',3)),
cartao('🏹','Flechas',inv.flecha||0,`Atire com ${nomeTecla(tec('arco'))} ou o botão do arco.`,'',volta(4)),
cartao('💣','Bombas',inv.bomba||0,`Lance com ${nomeTecla(tec('bomba'))}. Quebram rochas rachadas.`,'',volta(5)),
cartao('🌼','Materiais',null,`Flores ${inv.flor||0} · Cogumelos ${inv.cogumelo||0} · Minério ${inv.minerio||0} · Peixes ${inv.peixe||0}. Cozinhe numa fogueira.`,'',volta(6)),
...amuletos.map((k,i)=>cartao(AMULETOS[k][0],AMULETOS[k][1],null,AMULETOS[k][2],equip===k?'✓ Usando':'Usar',()=>{equipar(k);bag(7+i)})),
cartao('🔥','Brasas',null,`${em} guardadas. Trocam-se por melhorias.`,'Ver melhorias',shop),
cartao('🔱','Cajado do guardião',null,'Golpeie três vezes para o combo. Segure para o giro.','',volta(0)),
cartao('🪽','Asa de planar',null,'Aperte pular no ar para abrir e fechar.','',volta(0)),
...(mata.g?[cartao('⚓','Gancho',null,'Puxa você até os anéis azuis.','',volta(7))]:[]),
...(brejo.l?[cartao('🏮','Lanterna',null,'Acende braseiros e revela espíritos.','',volta(8))]:[]),
['Voltar',back_]],{largo:true,stats:true,classe:'cartoes',foco})}
// ---------- guia ----------
let abaGuia='jogar';
function guia(volta){const card=(ic,n,d)=>cartao(ic,n,null,d,'');
const PAG={
jogar:()=>[card('🗼','Objetivo','Acenda os cinco faróis. Vença as sentinelas perto de cada um e chegue à porta.'),card('🏃','Andar e correr',`Teclado: ${['frente','esq','tras','dir'].map(a=>nomeTecla(tec(a))).join(' ')}, ${nomeTecla(tec('correr'))} corre. Celular: arraste no lado livre da tela. Controle: analógico.`),card('🪽','Pular e planar',`${nomeTecla(tec('pular'))} ou ${nomeBotao(bot('pular'))}. No ar, aperte de novo para abrir a asa.`),card('⚔','Lutar',`${nomeTecla(tec('golpe'))} ou ${nomeBotao(bot('golpe'))}. Três golpes fazem combo. Segure para o giro.`),card('💨','Esquivar',`${nomeTecla(tec('esquiva'))} ou ${nomeBotao(bot('esquiva'))}. Na hora do golpe inimigo, atordoa.`),card('🧗','Escalar','Ande contra árvores, faróis e encostas. A barrinha verde é o fôlego.'),card('🏹','Arco e bombas',`${nomeTecla(tec('arco'))} atira, ${nomeTecla(tec('bomba'))} lança bomba. Bombas abrem rochas rachadas.`),card('🔥','Fogueiras','Descanse para curar e salvar, e cozinhe com o que colheu.'),card('🎣','Pesca','Perto da água, pesque. Puxe quando aparecer o aviso.'),card('🛕','Santuários','Guardam amuletos. Há um colosso vigiando.')],
inimigos:()=>[card('🗿','Sentinelas','Pedras que acordam quando você chega perto. Esquive no golpe e revide.'),card('🛡','Escudeiras','O golpe de frente não passa. Dê a volta, use o giro ou ataque do alto.'),card('👻','Fogos-fátuos','Só podem ser feridos sob a luz da lanterna.'),card('🌳','Guardião das Raízes','A casca é dura. Use o gancho no anel acima dele.'),card('🪲','Besouros de brasa','Correm até você e explodem. Acerte antes ou esquive.'),card('🏹','Arqueiros de ossos','Mantêm distância. O golpe rebate as flechas deles.'),card('🗿','Colossos','Pancada com onda de choque: pule na hora.'),card('🔴','Sentinelas rubras','Mais fortes, com prêmio melhor.'),card('🐸','Senhora do Lodo','Acenda os quatro braseiros para quebrar a proteção.')],
lugares:()=>MAPA.map((l,i)=>found.has(i)||i===0?card('📍',l.nome,'Descoberto. Dá para viajar até aqui pelo menu de pausa.'):card('❔','Lugar desconhecido','Explore a ilha para descobrir.'))};
const nomes={jogar:'Como jogar',inimigos:'Inimigos',lugares:'Lugares'};
menu('Guia do guardião','',[...PAG[abaGuia](),['Voltar',volta]],{largo:true,classe:'cartoes',abas:Object.keys(nomes).map(k=>[nomes[k],()=>{abaGuia=k;guia(volta)},k===abaGuia])})}
