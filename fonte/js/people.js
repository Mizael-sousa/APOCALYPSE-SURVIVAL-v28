/* ===== MORADORES, COMUNIDADE, RÁDIO E HISTÓRIA ===== */
var NP=new Image(),MU=new Image();NP.src='sprites/npcs.png';MU.src='sprites/mundo.png';
/* nome, função, personalidade, x, y, pedido, fala */
var PEOPLE=[['Dara','Agricultora','Paciente',38,52,{comida:2},'A terra ainda dá frutos, se alguém cuidar.'],['Bento','Comerciante','Falante',58,44,{madeira:8},'Tudo tem preço, até no fim do mundo.'],['Rosa','Médica','Cuidadosa',74,66,{curativo:1},'Estou ferida. Um curativo me salvaria.'],['Caio','Explorador','Curioso',72,34,{comida:2,agua:1},'Fiquei preso nas ruínas. Vi luzes no laboratório.'],['Nina','Mecânica','Teimosa',44,42,{comida:1,madeira:5},'Me ajude e eu conserto um rádio para você.'],['Tomé','Construtor','Calado',24,58,{pedra:6},'Eu ergui as paredes daquele laboratório.']];
var STORY=[['Sinal desconhecido','Encontre Nina (a oeste do início) e ajude-a para ganhar um rádio.'],['Transmissão','Construa a Torre de rádio e use-a.'],['Coordenadas','Vá até o laboratório marcado no minimapa.'],['Instalação abandonada','Ache o cartão azul, abra a porta e leia o terminal.'],['Sobreviventes','Converse com Caio e com Tomé sobre os documentos.'],['A verdade','Volte ao terminal do laboratório.'],['Campanha concluída','A névoa nasceu no laboratório. Reconstrua o mundo.']];
IT.radio='Rádio';IT.cartao='Cartão de acesso';CAT.radio=CAT.cartao=6;DESC.radio='Recebe transmissões.';DESC.cartao='Abre o laboratório.';
var wIcon=icon;icon=function(id,x,y,s){if(id==='radio'||id==='cartao')return X.drawImage(MU,(id==='radio'?4:3)*48,16,48,48,x,y,s,s);wIcon(id,x,y,s)};
BUILD.torre=['Torre de rádio',{madeira:15,pedra:10}];TABS[0][1].push('torre');
SOLID.torre=SOLID.portalab=SOLID.terminal=SOLID.cartao=1;WALL.portalab=1;
var muOk=false;function composeW(){if(muOk||!hsOk||!MU.complete||!MU.width)return;var a=IMG.cenario,n=document.createElement('canvas');n.width=(OBJ.length+4)*48;n.height=64;var g=n.getContext('2d');g.drawImage(a,0,0);g.drawImage(MU,0,0,192,64,OBJ.length*48,0,192,64);OBJ.push('torre','portalab','terminal','cartao');IMG.cenario=n;muOk=true}
function freeArea(x,y,rx,ry){for(var a=-ry;a<=ry;a++)for(var b=-rx;b<=rx;b++){var i=(y+a)*N+x+b,o=W.o[i];if(W.g[i]===1||P.floor[i]||W.diff[i]||o&&(o.t==='nota'||o.t==='caixa'||/^(dv|rv)_/.test(o.t)))return false}return true}
function clear(x,y,rx,ry){for(var a=-ry;a<=ry;a++)for(var b=-rx;b<=rx;b++){var i=(y+a)*N+x+b;if(W.o[i])setObj(i,null)}}
function makeLab(){var c=[[34,60],[40,68],[30,48],[52,62],[36,30],[50,76],[20,50],[80,50]].filter(function(c){return freeArea(c[0],c[1],4,4)})[0];if(!c)return;var x=c[0],y=c[1];clear(x,y,4,4);
for(var a=-2;a<=2;a++)for(var b=-3;b<=3;b++)if(Math.abs(a)===2||Math.abs(b)===3)setObj((y+a)*N+x+b,{t:a===2&&b===0?'portalab':'ruina'});setObj((y-1)*N+x,{t:'terminal'});P.lab=[x,y];
for(var r=7;r<20;r++){var s=[[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r]].map(function(d){return[x+d[0],y+d[1]]}).filter(function(p){return p[0]>3&&p[0]<N-4&&p[1]>24&&p[1]<N-4&&freeArea(p[0],p[1],1,1)})[0];if(s){clear(s[0],s[1],1,1);setObj(s[1]*N+s[0],{t:'cartao'});P.card=s;break}}}
var wMig=migrate;migrate=function(){wMig();P.story=P.story||0;P.told=P.told||{};P.npc=P.npc||PEOPLE.map(function(d){var p=spot(d[3]*T+32,d[4]*T+32);return{x:p.x,y:p.y,ox:p.x,oy:p.y,d:0,bag:{},fed:-1,job:-1,t:0}});if(!P.lab)makeLab()};
function advance(n){if(P.story!==n)return;P.story++;toast('História: '+STORY[P.story][0]);beep(880,.5);saveGame()}
function residents(){return P.npc.filter(function(n){return n.home})}
function beds(){var l=Object.keys(W.o).filter(function(k){return W.o[k].t==='cama'}).map(Number);if(window.CASAS)CASAS.completas().forEach(function(h){h.o.filter(function(t){return t==='cama'||t==='cama2'}).forEach(function(t,j){l.push(N*N*(j+1)+h.i)})});return l}
function say(title,info,list){open_(title,list.concat({label:'Fechar',fn:close_}),info,1)}
function talk(i){var n=P.npc[i],d=PEOPLE[i],m=function(){talk(i)},l=[];n.met=1;
if(P.story===4&&(i===3||i===5)){P.told[i]=1;if(P.told[3]&&P.told[5])advance(4);return say(d[0],i===3?'"Os documentos falam do Setor 7. Foi de lá que a névoa saiu."':'"Selaram o laboratório tarde demais. O terminal guarda o último registro."',[])}
if(!n.helped)l.push({label:'Ajudar ('+Object.keys(d[5]).map(function(k){return IT[k]+' '+count(k)+'/'+d[5][k]}).join(', ')+')',fn:function(){if(!canPay(d[5]))return toast('Você ainda não tem o que foi pedido');pay(d[5]);n.helped=1;if(i===4){P.over.radio=(P.over.radio||0)+(give('radio',1)?0:1);advance(0)}toast(d[0]+' agradece a ajuda');saveGame();m()}});
else if(!n.home)l.push({label:'Convidar para a base',fn:function(){var free=beds().filter(function(b){return !residents().some(function(r){return r.bed===b})});if(!free.length)return toast('Construa uma cama livre para o morador');n.home=1;n.bed=free[0];n.fed=day();toast(d[0]+' agora mora na base');saveGame();m()}});
if(n.home){l.push({label:'Dar comida (1) para mais 2 dias',fn:function(){if(!count('comida'))return toast('Sem comida');take('comida',1);n.fed=Math.max(n.fed,day())+2;m()}});
Object.keys(n.bag).forEach(function(k){l.push({ico:k,label:'Receber '+n.bag[k]+' '+IT[k],fn:function(){var q=Math.min(n.bag[k],room(k));if(q>0&&give(k,q))n.bag[k]-=q;if(!n.bag[k])delete n.bag[k];m()}})});
if(i===1)l.push({label:'Trocar 5 madeira por 2 comida',fn:function(){if(count('madeira')<5||!room('comida'))return toast('Troca impossível agora');take('madeira',5);give('comida',2);m()}});
if(i===2)l.push({label:'Pedir tratamento (+40 vida)',fn:function(){if(n.used===day())return toast('Volte amanhã');n.used=day();P.hp=Math.min(100,P.hp+40);toast('Tratado')}});
if(i===4)l.push({label:'Consertar ferramenta equipada',fn:function(){if(!P.eq||n.used===day())return toast(P.eq?'Volte amanhã':'Equipe uma ferramenta');n.used=day();delete P.dur[P.eq];toast('Consertada')}})}
say(d[0]+' · '+d[1],d[2]+'. "'+d[6]+'"'+(n.home?'\n'+(n.fed>=day()?'Alimentado e trabalhando':'Com fome: não vai trabalhar'):''),l)}
/* rotina: dia trabalha, noite volta para a cama ou descansa */
var JOB={3:['pedra',3],5:['madeira',4],1:['agua',2],2:['curativo',1]};
/* caminho pelo mapa (busca em largura) para o morador contornar casas, cercas e água */
var CAM=new WeakMap(),camT=0;
function passa(j){var o=W.o[j];return j>=0&&j<N*N&&W.g[j]!==1&&!(o&&(SOLID[o.t]||o.t==='pedra')&&!o.open)}
function caminho(a,b){if(a===b)return[b];var de=new Int32Array(N*N).fill(-1),q=[b];de[b]=b;/* de trás para a frente */
for(var k=0;k<q.length;k++){var c=q[k];for(var d=0;d<4;d++){var j=c+[1,-1,N,-N][d];if(de[j]!==-1||!(passa(j)||j===a))continue;de[j]=c;if(j===a){var r=[];while(j!==b){j=de[j];r.push(j)}return r}q.push(j)}}return null}
function npcWalk(n,tx,ty,dt){var d=Math.hypot(tx-n.x,ty-n.y),ox=n.x,oy=n.y;if(d>40){var a=tileOf(n),b=(ty/T|0)*N+(tx/T|0),c=CAM.get(n);
if(!c||c.b!==b||c.t<clock&&!c.r){if(clock!==camT){camT=clock;if(!passa(b))for(var k=0;k<8;k++){var j=b+[N,-N,1,-1,N+1,N-1,-N+1,-N-1][k];if(passa(j)){b=j;break}}c={b:(ty/T|0)*N+(tx/T|0),r:caminho(a,b),t:clock+4};CAM.set(n,c)}}
var gx=tx,gy=ty;if(c&&c.r&&c.r.length){while(c.r.length&&Math.hypot((c.r[0]%N+.5)*T-n.x,((c.r[0]/N|0)+.5)*T-n.y)<14)c.r.shift();if(c.r.length){gx=(c.r[0]%N+.5)*T;gy=((c.r[0]/N|0)+.5)*T}}
var dx=gx-n.x,dy=gy-n.y,m=Math.hypot(dx,dy)||1,p=Math.min(90*dt,m);moveBody(n,dx/m*p,dy/m*p)}
n.mv=Math.hypot(n.x-ox,n.y-oy)>.3;if(n.mv)n.d=dirOf(n.x-ox,n.y-oy);n.stuck=d>80&&!n.mv?(n.stuck||0)+dt:0;if(n.stuck>2&&c)c.r=null;if(n.stuck>4&&Math.hypot(n.x-P.x,n.y-P.y)>1100){var s=spot(tx,ty);n.x=s.x;n.y=s.y}return d}
var ANDAR85=npcWalk;/* andar direto ao destino, sem a rotina de trabalho de moradores74.js */
var wUpd=updatePlayer;updatePlayer=function(dt){wUpd(dt);var night=isNight();
P.npc.forEach(function(n,i){var tx=n.ox,ty=n.oy,fed=n.fed>=day(),bx=n.bed%N*T+32,by=(n.bed%(N*N)/N|0)*T+96;
if(n.home){tx=bx;ty=by;if(!night&&fed){if(n.job!==day()){n.job=day();var j=JOB[i];if(j)n.bag[j[0]]=Math.min(30,(n.bag[j[0]]||0)+j[1])}
if(i===0){var k=plots().filter(function(k){return plantas(W.o[k]).some(function(s){return s.g<1&&s.w<200})})[0];if(k){tx=k%N*T+32;ty=(k/N|0)*T+32;if(Math.hypot(tx-n.x,ty-n.y)<110){plantas(W.o[k]).forEach(function(s){if(s.g<1)s.w=Math.max(s.w,1440)});toast('Dara regou a plantação')}}}
if(!(i===0&&k)){tx+=Math.cos(G.time/60+i)*130;ty+=Math.sin(G.time/60+i)*90}}
if(night&&(i===3||i===5)&&!PROF95[n.role]){var e=foes.filter(function(e){return Math.hypot(e.x-bx,e.y-by)<260})[0];if(e){tx=e.x;ty=e.y;if(Math.hypot(e.x-n.x,e.y-n.y)<70)e.hp-=10*dt}}}
else if(!night){tx+=Math.cos(G.time/90+i*2)*120;ty+=Math.sin(G.time/70+i)*90}
n.sleep=night&&!(n.home&&(PROF95[n.role]?n.role==='guarda':i===3||i===5));
if(Math.hypot(n.x-P.x,n.y-P.y)<1500||window.INDO85&&INDO85(i))npcWalk(n,tx,ty,dt);else if(n.home){n.x=bx;n.y=by}});
if(P.lab&&Math.hypot(P.x/T-P.lab[0],P.y/T-P.lab[1])<6)advance(2)};
var wInt=interact;interact=function(){if(P.sit!=null)return wInt();var fx=P.x+P.dx*44,fy=P.y+P.dy*44,i=P.npc.findIndex(function(n){return n.dentro==null&&Math.hypot(n.x-fx,n.y-fy)<56});if(i>=0)return talk(i);
var t=front(),o=W.o[t];if(o&&o.t==='cartao'){if(give('cartao',1)){setObj(t,null);toast('Cartão de acesso encontrado')}return}
if(o&&o.t==='portalab'&&!o.open){if(!count('cartao'))return toast('Trancada: precisa de um cartão de acesso');o.open=true;setObj(t,o);return toast('Acesso liberado')}
if(o&&o.t==='portalab')return toast('A porta travou aberta');
if(o&&o.t==='torre')return radio(true);
if(o&&o.t==='terminal'){if(P.story===3){advance(3);if(!P.loot){P.loot=1;recebe('ferro',5);CROPS.slice(0,8).forEach(function(c){recebe('s_'+c[0],2)})}return say('Documentos do laboratório','Projeto Raiz: perfuração interrompida ao romper uma bolsa de gás.\nEquipe evacuada. Procurem Caio e Tomé.\nVocê recolheu ferro e sementes.',[])}
if(P.story===5){advance(5)}if(P.story>=6)return say('A verdade','A perfuração do laboratório libertou a névoa.\nA luz do sol a desfaz, e os sobreviventes podem recomeçar.',[]);return say('Terminal','Ainda não há o que entender aqui.',[])}
wInt()};
function radio(tower){if(!count('radio'))return say('Rádio','Sem um rádio funcional. Nina pode consertar um.',[]);if(tower)advance(1);
var m=['Chiado... alguém pede socorro a sudeste: é Rosa, ferida.','Caio, o explorador, está nas ruínas a nordeste.'];if(P.story>=2)m.push('Coordenadas captadas: laboratório '+P.lab[0]+' L, '+P.lab[1]+' S. Cuidado à noite.');
GENTE95.pistas().slice(0,2).forEach(function(s){m.push(s)});say('Transmissões',P.story<2?m.join('\n')+'\nPara captar o sinal forte, use uma Torre de rádio.':m.join('\n'),[])}
function community(){var l=P.npc.map(function(n,i){return n.met?PEOPLE[i][0]+' · '+PEOPLE[i][1]+(n.home?(n.fed>=day()?' · na base':' · com fome'):n.helped?' · ajudado':' · precisa de ajuda'):null}).filter(Boolean);open_('Comunidade',[{label:'Voltar',fn:pauseMenu}],l.join('\n')||'Você ainda não encontrou ninguém.',1,pauseMenu)}
function story(){var s=STORY[P.story];open_('História: '+s[0],[{label:'Voltar',fn:pauseMenu}],s[1]+'\nCapítulo '+Math.min(6,P.story+1)+' de 6',1,pauseMenu)}
var wPause=pauseMenu;pauseMenu=function(){wPause();UI.items.splice(1,0,{label:'História',fn:story},{label:'Comunidade',fn:community},{label:'Rádio',fn:function(){radio(false)}})};
function drawNpc(n){var i=P.npc.indexOf(n),row=i*8+(n.mv?4:0)+n.d,f=(clock*(n.mv?9:3)+i|0)%6;shadow(n.x,n.y+20,20);if(!(window.ROUPA82&&ROUPA82(n,i)))X.drawImage(NP,f*32,row*40,32,40,n.x-32,n.y-56,64,80);text(n.met?PEOPLE[i][0]:'?',n.x,n.y-62,22,'#ffe9b0','center');if(n.sleep&&!n.mv)text('z z',n.x+30,n.y-44,20,'#bcd8ff')}
var wDraw=drawWorld;drawWorld=function(ts){composeW();wDraw(ts)};
