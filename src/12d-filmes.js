// ===== roteiros: abertura, faróis, chefes, itens, lugares, final =====
const vilaP_=()=>V(vilaL.x,H(vilaL.x,vilaL.z),vilaL.z);
function poeHeroi(x,z,olhaX,olhaZ){P.position.set(x,H(x,z),z);P.rotation.y=Math.atan2(olhaX-x,olhaZ-z);rig.position.set(0,0,0);rig.rotation.set(0,0,0)}
const sons=(notas,passo=170,d=1.4)=>notas.forEach((n,i)=>setTimeout(()=>sfx(n,d),i*passo));
const fixa=nome=>()=>P_[nome],toca=(nome,atraso=0)=>t=>qAnim(nome,Math.max(0,Math.min(PACOTE[nome].d,t-atraso)));
const passaPose=(a,b,ini,dur)=>t=>mistura(P_[a],P_[b],smooth((t-ini)/dur));
function raioFarol(i,k){const b=beacons[i];b.ray.visible=k>.01;b.ray.scale.y=Math.max(.01,k);b.ray.position.y=14+80*k}
const FILME={};
FILME.abertura=()=>{const v=MAPA[0],c=vilaP_(),b0=beacons[0],hx=v.x,hz=v.z+10;
const apaga=(i,txt,a)=>({d:4.2,txt,p:V(beacons[i].x,beacons[i].y,beacons[i].z),ini(){noite=1;paint(beacons[i],true);this.feito=false},
cam:orbita(beacons[i],30,23,9,19,a,a+.7,13),faz(t){if(t>1.6&&!this.feito){this.feito=true;faisca(beacons[i].x,beacons[i].y+14,beacons[i].z,30,0xffb347);sfx(90,1.4,'sawtooth');treme=.5}const k=1-smooth((t-1.6)/.7);raioFarol(i,k);if(t>1.6)paint(beacons[i],false)},fim(){paint(beacons[i],false);raioFarol(i,1)}});
return[
{d:7,titulo:'Faróis de Brasa',sub:'UMA HISTÓRIA DA ILHA',txt:'Há muito tempo, cinco faróis mantinham a ilha acordada.',ini(){noite=.75;beacons.forEach(b=>paint(b,true));poeHeroi(hx,hz,b0.x,b0.z);P.visible=false},p:c,cam:orbita(c,120,70,75,32,.4,1.5,4),fim(){P.visible=true}},
{d:5.5,txt:'Enquanto eles brilhavam, ninguém temia a noite.',ini(){noite=.55;P.visible=false},p:c,cam:trilho([c.x-34,c.y+7,c.z+30],[c.x+22,c.y+5,c.z+26],[c.x,c.y+4,c.z-6]),fim(){P.visible=true}},
apaga(0,'Até que veio uma noite sem lua.',.6),
apaga(2,'Um depois do outro, eles se calaram.',2.4),
apaga(4,'E as pedras, que dormiam, começaram a andar.',4.1),
{d:6,quem:'DONA NILDA',txt:'A luz... sumiu. Quem vai subir até lá agora?',ini(){noite=.9;plateia=1;beacons.forEach(b=>paint(b,false));P.visible=false},p:c,cam:trilho(perto3(c,19,4,3.4),perto3(c,14,-1,3),perto3(c,11,-5,2.6)),fim(){plateia=0;P.visible=true}},
{d:5,txt:'Só restou um guardião.',ini(){noite=.8;poeHeroi(hx,hz,hx,hz+10)},p:c,rente:true,cam:noHeroi([6.5,-4.2,2.2],[5,-3.2,1.8],[0,0,1.5],[0,0,1.7]),pose:fixa('joelho')},
{d:6,txt:'Ele fez uma promessa diante da última brasa.',ini(){noite=.7;poeHeroi(hx,hz,hx,hz+10);this.feito=false},p:c,cam:noHeroi([4.5,-4,1.8],[6,-2,3.6],[0,0,1.9],[0,0,2.4]),pose:passaPose('joelho','parado',1.4,1.8),
faz(t){if(t>1.5&&!this.feito){this.feito=true;sons([196,247,294])}}},
{d:6,txt:'Com um cajado e uma chama, ele acordaria os cinco.',ini(){noite=.75;poeHeroi(hx,hz,hx,hz+10);this.feito=0},p:c,cam:noHeroi([6.5,1.6,1.6],[4.6,.9,2.4],[0,0,3],[0,0,3.6]),pose:passaPose('parado','ergue',.5,.9),
faz(t){if(t>1.5&&t<4.5&&(this.feito-=.016)<=0){this.feito=.3;faisca(P.position.x+Math.cos(P.rotation.y)*.8,P.position.y+5.1,P.position.z-Math.sin(P.rotation.y)*.8,9,0xffb347);sfx(400+Math.random()*300,.5,'sine')}}},
{d:7,txt:'Siga a luz azul. Vença as sentinelas. Acenda os cinco faróis.',ini(){poeHeroi(hx,hz,b0.x,b0.z);noite=.7},p:c,cam:noHeroi([-10,1.8,4.6],[-7,1,5.4],[8,0,2.5],[20,0,6]),pose:passaPose('parado','firme',1,1),faz(t){noite=.7*(1-smooth(t/5.5))}}]};
const FALA_FAROL=[['FAROL DA MATA','A luz verde-ouro atravessa as copas. Os pássaros voltam a cantar.'],['FAROL DO DESERTO','A areia brilha como vidro. As caravanas vão achar o caminho.'],['FAROL DOS PICOS','O gelo devolve a luz em mil pedaços. O frio já não assusta.'],['FAROL DO BREJO','A névoa recua. Pela primeira vez em muito tempo, dá para ver o céu.'],['FAROL DAS CINZAS','A última brasa rompe a fumaça. A terra queimada respira.']];
FILME.farol=(i,b)=>{const c=V(b.x,b.y,b.z),a=Math.atan2(P.position.x-b.x,P.position.z-b.z),dx=Math.sin(a),dz=Math.cos(a),n=beacons.filter(q=>q.lit).length;
return[
{d:4.6,p:c,titulo:FALA_FAROL[i][0],sub:n+' DE 5 FARÓIS',ini(){poeHeroi(b.x+dx*7,b.z+dz*7,b.x,b.z);paint(b,false);raioFarol(i,0);this.feito=false},rente:true,cam:trilho(no(b.x+dx*14+dz*5,b.z+dz*14-dx*5,2),no(b.x+dx*12+dz*3,b.z+dz*12-dx*3,3),[b.x,b.y+5,b.z],[b.x,b.y+13,b.z]),
pose:passaPose('parado','ergue',.4,.8),faz(t){if(t<2.2&&Math.random()<.35)faisca(b.x,b.y+2+t*5.5,b.z,3,0xffb347);if(t>2.2&&!this.feito){this.feito=true;paint(b,true);treme=.7;faisca(b.x,b.y+14,b.z,36,0xffd98a);sons([262,330,392,523,659],130)}raioFarol(i,smooth((t-2.2)/1.6))},fim(){paint(b,true);raioFarol(i,1)}},
{d:6,p:c,txt:FALA_FAROL[i][1],ini(){paint(b,true)},cam:orbita(c,15,27,17,25,a+1.2,a+3.4,12),pose:fixa('ergue')},
{d:5,p:c,txt:'Sua vida foi restaurada. O vento em volta do farol pode levar você longe.',ini(){poeHeroi(b.x+dx*7,b.z+dz*7,b.x+dx*20,b.z+dz*20)},cam:noHeroi([9,2.5,2.4],[6,-1.5,2.8],[0,0,3],[0,0,3.4]),pose:toca('comemorar',.5)}]};
// chefes: o bicho se levanta e ruge antes da luta
function ruge(f,t){const k=smooth((t-.8)/.7),cai=smooth((t-3)/.6),r=k*(1-cai);muda(f.body.rotation,'x',(1-smooth(t/1))*.45-.32*r+(r>.6?Math.sin(t*40)*.02:0),1);muda(f.body.position,'y',f.body.position.y-(1-smooth(t/1.1))*1.6,1);muda(f.body.scale,'y',1+.06*r,1);
const bs=(f.partes&&f.partes.bracos)||[];bs.forEach((a,i)=>{muda(a.rotation,'x',-2.1*r,1);muda(a.rotation,'z',(i?1:-1)*.75*r,1)})}
function entradaChefe(f,nome,sub,txt){const q=f.m.position,c=q.clone(),d=Math.hypot(P.position.x-q.x,P.position.z-q.z)||1,dx=(P.position.x-q.x)/d,dz=(P.position.z-q.z)/d,e=f.tipo.escala;
return[{d:5.2,p:c,titulo:nome,sub,rente:true,ini(){f.m.visible=true;f.m.rotation.y=Math.atan2(dx,dz);this.feito=false},cam:trilho(no(q.x+dx*16*e+dz*6,q.z+dz*16*e-dx*6,1.6),no(q.x+dx*12*e+dz*2,q.z+dz*12*e-dx*2,2.4),[q.x,q.y+2.5*e,q.z],[q.x,q.y+4.6*e,q.z]),
faz(t){ruge(f,t);if(t>1&&!this.feito){this.feito=true;sfx(60,1.8,'sawtooth');sfx(95,1.4,'square');treme=.9;puff(q,20);desmorona(q,14,1.2)}if(t>1&&t<2.8)treme=Math.max(treme,.25)}},
{d:5,p:c,txt,ini(){f.m.visible=true;P.rotation.y=Math.atan2(q.x-P.position.x,q.z-P.position.z)},cam:noHeroi([-5.5,2.6,3.2],[-3.2,1.8,3.4],[6,0,3],[9,0,3.6]),pose:passaPose('parado','firme',.2,.5),faz(t){ruge(f,t+3.6)}}]}
function quedaChefe(f,titulo,sub,txt){const q=f.m.position.clone(),c=q.clone(),e=f.tipo.escala,a=Math.random()*6;
return[{d:5.4,p:c,ini(){this.k=0;f.die=0},rente:true,cam:orbita(c,18*e,13*e,4,8,a,a+1.1,3.5*e),
faz(t,k,dt){f.m.visible=t<3.4;muda(f.body.rotation,'x',-smooth(t/1.2)*.3+smooth((t-1.8)/1.4)*1.35,1);muda(f.body.rotation,'z',t<1.8?Math.sin(t*28)*.07:0,1);muda(f.body.position,'y',-smooth((t-2.2)/1.2)*2.2,1);
if((this.k-=dt)<=0&&t<3.4){this.k=.28;faisca(q.x+Math.random()*3-1.5,q.y+2+Math.random()*4*e,q.z+Math.random()*3-1.5,12,0x8fd8ff);desmorona(q,3,e);sfx(70+Math.random()*60,.4,'sawtooth');treme=.3}},fim(){f.m.visible=false}},
{d:6,p:c,titulo,sub,txt,ini(){f.m.visible=false;poeHeroi(q.x+Math.sin(a)*7,q.z+Math.cos(a)*7,q.x+Math.sin(a)*20,q.z+Math.cos(a)*20);sons([330,392,494,659],160)},cam:noHeroi([8,3,2.2],[5.5,-1,2.6],[0,0,3],[0,0,3.6]),pose:toca('comemorar',.3)}]}
// item novo: ajoelha, abre, ergue
function ganhaItem(bau,nome,txt,dica,forma){const x=bau.x,z=bau.z;const c=V(x,H(x,z),z),a=Math.atan2(P.position.x-x,P.position.z-z),hx=x+Math.sin(a)*3,hz=z+Math.cos(a)*3;
return[{d:3.2,p:c,ini(){poeHeroi(hx,hz,x,z);bau.tampa.rotation.x=0},rente:true,cam:trilho(no(x+Math.cos(a)*7,z-Math.sin(a)*7,2.6),no(x+Math.cos(a)*5,z-Math.sin(a)*5,3.2),[x,c.y+1.2,z]),pose:passaPose('parado','joelho',.3,.8),faz(t){bau.tampa.rotation.x=-1.9*smooth((t-1.3)/.7);if(t>1.6&&Math.random()<.4)faisca(x,c.y+1.6,z,3,0xffe9a0)},ini_:0,fim(){bau.tampa.rotation.x=-1.9}},
{d:5.5,p:c,titulo:nome,sub:'ITEM NOVO',txt,ini(){poeHeroi(hx,hz,hx+Math.sin(a)*9,hz+Math.cos(a)*9);item3.clear();item3.add(forma());item3.visible=true;fachos.visible=true;sons([392,494,587,784,988],150,1.6)},cam:noHeroi([9,0,2],[6.2,.6,2.8],[0,0,3.6],[0,0,4]),pose:passaPose('joelho','item',0,.7),fim(){item3.visible=false;fachos.visible=false}},
{d:4.5,p:c,txt:dica,ini(){poeHeroi(hx,hz,hx+Math.sin(a)*9,hz+Math.cos(a)*9)},cam:noHeroi([3,4.5,4],[-4,3,3.6],[0,0,2.6],[0,0,2.8]),pose:toca('cajado',.4)}]}
const formaGancho=()=>{const g=new T.Group(),a=new T.Mesh(new T.TorusGeometry(.42,.09,10,28,4.7),item3luz),b=new T.Mesh(new T.ConeGeometry(.14,.4,10),item3luz);b.position.set(.42,-.12,0);b.rotation.z=3.14;const c=new T.Mesh(new T.CylinderGeometry(.09,.09,.5,8),item3luz);c.position.y=-.6;g.add(a,b,c);return g};
const formaLanterna=()=>{const m=new T.Mesh(geo(BREJOD,'lanterna',500),vilaMat);m.scale.setScalar(1.1);return m};
// lugares: dois movimentos de câmera
function visita(x,z,nome,sub,txt1,txt2){const c=V(x,H(x,z),z),a=Math.atan2(P.position.x-x,P.position.z-z);
return[{d:5,p:c,titulo:nome,sub,txt:txt1,cam:orbita(c,48,30,30,14,a-.5,a+.4,4)},{d:5,p:c,txt:txt2,rente:true,cam:trilho(no(x+Math.sin(a+.9)*26,z+Math.cos(a+.9)*26,3),no(x+Math.sin(a+.2)*17,z+Math.cos(a+.2)*17,4.5),[x,c.y+3,z],[x,c.y+6,z])}]}
FILME.final=()=>{const c=vilaP_(),v=MAPA[0],hx=v.x,hz=v.z+10,b4=beacons[4];
return[
{d:6,p:V(b4.x,b4.y,b4.z),txt:'A última brasa sobe ao céu.',ini(){noite=.85;beacons.forEach((b,i)=>{paint(b,true);raioFarol(i,1)});this.k=0},cam:orbita(b4,22,40,5,34,0,1.6,18),faz(t,k,dt){if((this.k-=dt)<=0){this.k=.25;faisca(b4.x,b4.y+14+t*7,b4.z,14,0xffd98a)}}},
...[0,1,2,3].map(i=>({d:2.6,p:V(beacons[i].x,beacons[i].y,beacons[i].z),txt:['Um por um,','os faróis se respondem','de ponta a ponta','da ilha.'][i],ini(){noite=.6-i*.15;sfx([262,330,392,523][i],1.6)},cam:orbita(beacons[i],34,26,16,22,i*1.7,i*1.7+.45,13)})),
{d:6,p:c,titulo:'A ilha acordou',txt:'Na vila, ninguém quis dormir naquela noite.',ini(){plateia=2;poeHeroi(hx,hz,c.x,c.z)},cam:trilho(perto3(c,30,26,8),perto3(c,14,20,5),perto3(c,4,0,3)),pose:toca('dancar',.3),fim(){plateia=0}},
{d:6,p:c,quem:'DONA NILDA',txt:'Obrigada, guardião. A casa é sua, e o caldo da Vó Cida também.',ini(){plateia=2;poeHeroi(hx,hz,hx,hz+10)},cam:noHeroi([9,4,3],[6,-2,3.2],[0,0,2.8],[0,0,3]),pose:toca('reverencia',1),fim(){plateia=0}},
{d:9,p:c,titulo:'Faróis de Brasa',sub:'FIM',txt:'E a ilha voltou a enxergar o mar.',ini(){poeHeroi(hx,hz,beacons[0].x,beacons[0].z)},cam:noHeroi([-7,2.5,4.5],[-34,6,42],[30,0,5],[60,0,0]),pose:passaPose('parado','ergue',2,1.4)}]};
FILME.queda=()=>{const c=P.position.clone(),a=P.rotation.y;
return[{d:4,p:c,rente:true,ini(){this.k=false},cam:noHeroi([5,3,2.2],[4,2,1.4],[0,0,2.2],[0,0,.8]),pose:t=>t<1?mistura(P_.parado,P_.tonto,smooth(t/.4)):t<1.9?mistura(P_.tonto,P_.joelho,smooth((t-1)/.5)):mistura(P_.joelho,P_.caido,smooth((t-1.9)/.8)),faz(t){if(t>2.4&&!this.k){this.k=true;puff(c,14);sfx(55,1.4,'sawtooth')}}},
{d:4.5,p:c,txt:'A brasa enfraqueceu... mas não se apagou.',cam:orbita(c,8,20,6,20,a,a+1,1),pose:fixa('caido'),faz(t){noite=smooth(t/4)*.8;if(Math.random()<.12)faisca(c.x,c.y+.6,c.z,2,0xffb347)}}]};
// gatilhos que dependem de onde o herói está
const REGIOES={2:['Deserto de Vidro','TERCEIRA REGIÃO','O vento aqui já foi mar. Hoje é areia e vidro.','Os antigos ergueram colunas para medir a luz do farol.'],3:['Picos Brancos','QUARTA REGIÃO','Lá em cima o ar é fino e as pedras cantam.','Os monges do Norte ainda guardam as brasas.'],5:['Terra Queimada','ÚLTIMA REGIÃO','Aqui o fogo não aquece.','Quem apagou os faróis deixou o trono para trás.']};
function gatilhos(){if(mode!=='play'||!on||shot||airborne||climb)return;const p=P.position;
if(ancia.hp>0&&!vistos.has('ancia')&&Math.hypot(p.x-arena.x,p.z-arena.z)<30){vistos.add('ancia');save();cine(entradaChefe(ancia,'Sentinela Anciã','GUARDIÃ DOS CAMPOS','Quando ela bater no chão, pule a onda. Depois da investida, ela fica tonta.'),play);return}
const b=biome(p.x,p.z),r=REGIOES[b];if(r&&!vistos.has('r'+b)&&!foes.some(f=>f.hp>0&&Math.hypot(p.x-f.m.position.x,p.z-f.m.position.z)<30)){vistos.add('r'+b);save();cine(visita(p.x+Math.sin(P.rotation.y)*30,p.z+Math.cos(P.rotation.y)*30,...r),play)}}
