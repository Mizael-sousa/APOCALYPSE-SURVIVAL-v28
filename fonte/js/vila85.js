/* ===== v85: a vila =====
   Praça, caminhos, quintais, cemitério e acampamento da Lia, montados por contexto e guardados em P.vila85.
   Os objetos entram em W.o a cada carga e não ocupam W.diff. Também cuida da rotina dos moradores. */
(function(){
var NAT={arvore:1,pedra:1,arbusto:1};
/* objetos desenhados a partir do atlas: recorte, escala, sombra */
var AT={dv_cercav:['cerca_v',1.28,8],dv_lenha:['lenha',1.45,28],dv_forja:['t_anvil-hammer-and-tongs',1.5,24],dv_serra:['t_saw',1.3,16],dv_balde:['t_bucket-of-water',1.25,16],dv_pa:['t_shovel',1.3,14],dv_sebe:['b_hedge-block',1.45,28],dv_topiaria:['b_topiary-ball',1.45,20]};
for(var k in AT)SOLID[k]=1;
var dw=window.drawWall;window.drawWall=function(q){var a=AT[q.o.t];if(!a)return dw(q);shadow(q.x+32,q.oy+57,a[2]);atlas(a[0],q.x+32,q.oy+63,a[1]);return true};

/* ---------- construção ---------- */
function solido(j){var o=W.o[j];return j<0||j>=N*N||W.g[j]===1||!!o&&!!(SOLID[o.t]||o.t==='pedra')}
/* só aceita o objeto se os vizinhos livres continuarem ligados entre si: nunca fecha uma passagem */
var VOLTA=[-N,-N+1,1,N+1,N,N-1,-1,-N-1];
function naoFecha(i){var l=VOLTA.map(function(d){return !solido(i+d)}),g=0,k;if(l.every(Boolean))return true;var ini=l.indexOf(false),tem=false;
for(k=1;k<=8;k++){var q=(ini+k)%8;if(l[q]){if(q%2===0)tem=true}else{if(tem)g++;tem=false}}return g<=1}
function podeLimpar(i){var o=W.o[i];return(!o||NAT[o.t])&&!W.diff[i]&&!P.floor[i]&&W.g[i]!==1}
function longe(i){var x=(i%N+.5)*T,y=((i/N|0)+.5)*T;return Math.hypot(P.x-x,P.y-y)>130&&!P.npc.concat(P.an).some(function(n){return Math.hypot(n.x-x,n.y-y)<56})}
function poe(x,y,t,d){if(x<2||y<2||x>N-3||y>N-3)return false;var i=y*N+x;if(W.g[i]!==0||!podeLimpar(i)||P.road&&P.road[i]&&t!=='fogueira'&&!naPraca(x,y)||!longe(i)||naLavoura(x,y)||isTrail(x,y)&&!naPraca(x,y))return false;
if(W.o[i])setObj(i,null);if(!naoFecha(i))return false;var o={t:t};if(d!=null)o.d=d;W.o[i]=o;P.vila85.o.push(d!=null?[i,t,d]:[i,t]);return true}
/* a roça da Dara e a obra do Tomé ficam livres */
function naLavoura(x,y){return [P.m74.roca,P.m74.obra].some(function(z){return z&&x>=z.x&&x<z.x+4&&y>=z.y&&y<z.y+3})}
/* pedaço de cerca sozinho no meio do mato não faz sentido */
function tirarSoltas(){var F=/fence|cercav|sebe/;P.vila85.o=P.vila85.o.filter(function(d){if(!F.test(d[1])||VOLTA.some(function(v){var o=W.o[d[0]+v];return o&&F.test(o.t)}))return true;delete W.o[d[0]];return false})}
function naPraca(x,y){var p=P.vila85.praca;return p&&x>=p[0]&&y>=p[1]&&x<p[0]+11&&y<p[1]+9}
function chaoBatido(i){if(!podeLimpar(i)||W.g[i]===3)return;if(W.o[i])setObj(i,null);P.road[i]=1}
function praca(){for(var r=0;r<20;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;var x=42+a,y=41+b,ok=x>3&&y>3&&x<N-15&&y<N-13&&Math.hypot(x+5-48,y+4-48)>8;
for(var v=-1;v<10&&ok;v++)for(var u=-1;u<12&&ok;u++){var i=(y+v)*N+x+u;ok=W.g[i]===0&&podeLimpar(i)}if(ok)return[x,y]}return null}
function montarPraca(){var p=praca();P.vila85.praca=p;if(!p)return;var x=p[0],y=p[1];
for(var v=0;v<9;v++)for(var u=0;u<11;u++)if(Math.min(u,10-u)+Math.min(v,8-v)>1)chaoBatido((y+v)*N+x+u)}
function enfeitarPraca(){var p=P.vila85.praca;if(!p)return;[[5,4,'fogueira'],[4,3,'dv_wooden-bench'],[6,3,'dv_wooden-bench'],[5,0,'dv_notice-board'],[2,1,'dv_market-stall'],[1,2,'dv_hay-bale'],[8,1,'dv_stone-well'],[9,2,'dv_balde'],[2,7,'dv_street-lantern'],[8,7,'dv_street-lantern'],[3,0,'dv_street-lantern'],[7,0,'dv_topiaria'],[1,6,'dv_lenha'],[9,6,'dv_wooden-cart'],[4,8,'dv_wooden-signpost']].forEach(function(o){poe(p[0]+o[0],p[1]+o[1],o[2])})}
function caminhos(){var p=P.vila85.praca;if(!p)return;var c=(p[1]+4)*N+p[0]+5,l=(P.casas||[]).filter(function(c){return c.dono!=null&&!c.del}).map(function(c){return c.i+N});
/* e uma ligação com a estrada mais próxima */
var perto=-1,m=1e9;for(var k in P.road){k=+k;if(naPraca(k%N,k/N|0))continue;var d=Math.abs(k%N-p[0]-5)+Math.abs((k/N|0)-p[1]-4);if(d<m){m=d;perto=k}}if(perto>=0)l.push(perto);
l.forEach(function(i){var r=ROTA85(i,c);if(r){r.push(i);r.forEach(chaoBatido)}})}
function quintal(c){var d=c.dono,x=c.i%N-1,y=(c.i/N|0)-1,u,v;/* casa ocupa x..x+1, y..y+1; porta em x+1 */
/* o que cada um guarda perto de casa; o primeiro ponto livre da lista é usado */
var COISA={0:['dv_hay-bale','dv_beehive','dv_wooden-cart','dv_balde'],1:['dv_wooden-cart','dv_hay-bale','dv_topiaria'],4:['dv_forja','dv_wooden-cart','dv_balde'],5:['dv_serra','dv_lenha','dv_pa']}[d]||[];
poe(x-1,y+1,'dv_lenha');poe(x,y+2,'dv_mailbox',d)||poe(x+2,y+2,'dv_mailbox',d)||poe(x+2,y+1,'dv_mailbox',d)||poe(x,y+3,'dv_mailbox',d);poe(x-1,y+3,'dv_street-lantern');
var pt=[[x+3,y+1],[x+3,y],[x-1,y],[x+3,y+3],[x-2,y+2],[x+2,y]];COISA.forEach(function(t){while(pt.length){var q=pt.shift();if(poe(q[0],q[1],t))return}});
/* cerca em volta, com a frente aberta na porta */
var sebe=d===1,h=sebe?'dv_sebe':'dv_wooden-fence',w=sebe?'dv_sebe':'dv_cercav';
for(u=-3;u<=4;u++){poe(x+u,y-2,h);if(u<-1||u>2)poe(x+u,y+4,h)}for(v=-1;v<4;v++){poe(x-3,y+v,w);poe(x+4,y+v,w)}}
function roca(){var r=P.m74&&P.m74.roca;if(!r)return;poe(r.x+4,r.y,'dv_scarecrow');for(var u=0;u<4;u++)poe(r.x+u,r.y-1,'dv_wooden-fence');for(u=0;u<3;u++)poe(r.x-1,r.y+u,'dv_cercav');
var o=P.m74.obra;if(o){poe(o.x-1,o.y+1,'dv_serra');poe(o.x+4,o.y+2,'dv_wooden-cart');poe(o.x+4,o.y,'dv_lenha')}}
function cemiterio(){var s=P.v82&&P.v82.anselmo&&P.v82.anselmo.p,x=s?s[0]/T|0:32,y=s?s[1]/T|0:72;
[[3,-2],[5,-2],[7,-2],[3,0],[7,0]].forEach(function(q,n){poe(x+q[0],y+q[1],'dv_grave-stone',n)});poe(x+5,y,'dv_stone-statue');poe(x+2,y+2,'dv_street-lantern');poe(x-2,y-1,'dv_wooden-bench')}
function campoDaLia(){var s=P.v82&&P.v82.lia&&P.v82.lia.p;if(!s)return;var x=s[0]/T|0,y=s[1]/T|0;poe(x+3,y-2,'dv_training-dummy');poe(x+5,y-2,'dv_training-dummy');poe(x-2,y-2,'dv_hay-bale');poe(x-3,y,'dv_lenha')}
function lanternas(){var n=0,l=[];Object.keys(P.road).map(Number).forEach(function(i){if((i*7919)%97>9)return;var x=i%N,y=i/N|0;if(!P.casas.some(function(c){return c.dono!=null&&Math.hypot(c.i%N-x,(c.i/N|0)-y)<16}))return;
if(l.some(function(j){return Math.hypot(j%N-x,(j/N|0)-y)<8})||n>7)return;if(poe(x+1,y,'dv_street-lantern')||poe(x,y-1,'dv_street-lantern')){l.push(i);n++}})}
function placas(){(P.pois||[]).slice(0,4).forEach(function(p){poe(p.x+1,p.y+1,'dv_wooden-signpost')||poe(p.x-1,p.y+1,'dv_wooden-signpost')})}
function montar(){delete P.dec84;P.vila85={v:1,praca:null,o:[]};montarPraca();caminhos();enfeitarPraca();P.casas.forEach(function(c){if(c.dono!=null&&!c.del&&!c.loja)quintal(c)});roca();cemiterio();campoDaLia();placas();lanternas();tirarSoltas();TRILHA=null;sujaChao();feito=W;loja();saveGame()}
/* v88: loja da vila. Procura perto da praça um terreno livre de 4x3, com a frente aberta e caminho até a praça; serve para jogo novo e salvo */
function loja(){if(P.casas.some(function(c){return c.loja&&!c.del}))return;var p=P.vila85.praca,cx=p?p[0]+5:48,cy=p?p[1]+4:48,ctr=p?cy*N+cx:tileOf(P);
function cabe(x,y){for(var v=-1;v<5;v++)for(var u=-1;u<5;u++){var a=x+u,b=y+v,i=b*N+a;if(a<3||b<3||a>N-4||b>N-4||W.g[i]!==0||naLavoura(a,b))return false;
if(u>=0&&u<4&&v>=0&&v<4&&(!podeLimpar(i)||v<3&&P.road&&P.road[i]||!longe(i)))return false}return true}
for(var r=6;r<30;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;var x=cx+a-2,y=cy+b-1;if(!cabe(x,y))continue;
var porta_=(y+2)*N+x+2,frente=porta_+N,cam=ROTA85(frente,ctr);if(!cam||cam.some(function(i){return i%N>=x&&i%N<x+4&&(i/N|0)>=y&&(i/N|0)<y+3}))continue;
for(var v=0;v<4;v++)for(var u=0;u<4;u++)if(W.o[(y+v)*N+x+u])setObj((y+v)*N+x+u,null);
var id=P.casas.length;P.casas.push({m:'loja_vila',i:porta_,v:79,dono:1,loja:1});
for(v=0;v<3;v++)for(u=0;u<4;u++){var k=(y+v)*N+x+u;setObj(k,k===porta_?{t:'casa',id:id,m:'loja_vila'}:{t:'lote',id:id})}
chaoBatido(frente-1);cam.forEach(chaoBatido);chaoBatido(frente);sujaChao();return}}
var feito=null;
function aplicar(){if(P.cv||!P.npc||!P.m74||!P.pois||!P.road||feito===W)return;if(!P.vila85)return montar();feito=W;
P.vila85.o.forEach(function(d){var i=d[0];if(W.diff[i]||P.floor[i]||W.o[i]&&!NAT[W.o[i].t])return;W.o[i]={t:d[1]};if(d[2]!=null)W.o[i].d=d[2]});loja()}
var dr=drawWorld;drawWorld=function(t){aplicar();dr(t)};
/* terreno ocupado pela vila não recebe construção do jogador */
var cpl=canPlace;canPlace=function(){var o=!P.cv&&W.o[front()];return o&&/^dv_/.test(o.t)?false:cpl()};

/* ---------- objetos que respondem ---------- */
var EPI=['“Aqui descansa Helena. Plantou até o fim.”','“Davi, técnico do Setor 7. Não foi culpa dele.”','Uma lápide sem nome e uma flor seca.','“Para quem não voltou da primeira noite.”','“Jonas, 9 anos. Gostava de pescar.”'];
var CARTA={0:'“Dara: guardei as sementes como você pediu.”',1:'“Bento, você ainda me deve duas latas.”',4:'“Nina, o gerador voltou a falhar. Passa aqui?”',5:'“Tomé, sei o que você viu. Não precisa carregar sozinho.”'};
function umaVez(id,fn){var u=P.vila85.u||(P.vila85.u={});if(u[id]===day())return toast('Volte amanhã');if(fn()!==false)u[id]=day()}
function rumo(x,y){var dx=x-P.x/T,dy=y-P.y/T,a=Math.abs(dx),b=Math.abs(dy),s=(b>a*.4?(dy<0?'norte':'sul'):'')+(a>b*.4?(dx<0?'oeste':'leste'):'');return({norteoeste:'noroeste',norteleste:'nordeste',suloeste:'sudoeste',sulleste:'sudeste'}[s]||s)+', '+Math.round(Math.hypot(dx,dy))+' passos'}
function placa(){var l=[],p=P.vila85.praca;if(p)l.push(['Praça da vila',p[0]+5,p[1]+4]);P.casas.forEach(function(c){if(c.dono!=null&&!c.del)l.push([c.loja?'Loja da vila':'Casa de '+PEOPLE[c.dono][0],c.i%N,c.i/N|0])});
(P.caves||[]).forEach(function(i){l.push(['Caverna',i%N,i/N|0])});P.npc.forEach(function(n,i){if(!n.met&&!n.home&&(i===2||i===3))l.push(['Pedido de socorro',n.x/T,n.y/T])});
l=l.filter(function(a){return Math.hypot(a[1]-P.x/T,a[2]-P.y/T)>4}).sort(function(a,b){return Math.hypot(a[1]-P.x/T,a[2]-P.y/T)-Math.hypot(b[1]-P.x/T,b[2]-P.y/T)}).slice(0,7);
say('Placa de madeira',l.map(function(a){return a[0]+': '+rumo(a[1],a[2])}).join('\n'),[])}
function mural(){var l=P.npc.map(function(n,i){return n.helped?null:PEOPLE[i][0]+' ('+PEOPLE[i][1].toLowerCase()+') precisa de: '+cost(PEOPLE[i][5])}).filter(Boolean).concat(GENTE95.pistas(rumo).slice(0,3),HORDAS97.mural());
say('Quadro de avisos','Hoje: '+SEASONS[season()]+', dia '+day()+'.\n'+(l.length?l.join('\n'):'Nenhum pedido pendente. A vila agradece!')+'\nReunião na praça todo dia das 17h às 19h30.',[{label:'Diário de missões',fn:function(){MIS.diario()}}])}
function banca(tit,inf){if(isNight())return toast('A banca está fechada à noite');var TR=[['madeira',5,'comida',2],['pedra',6,'agua',3],['couro',2,'tecido',3],['ferro',2,'curativo',1],['comida',6,'ferro',2]];
open_(tit||'Banca da vila',TR.map(function(t){return{ico:t[2],label:'Dar '+t[1]+' '+IT[t[0]]+' ('+count(t[0])+')  →  '+t[3]+' '+IT[t[2]],fn:function(){if(count(t[0])<t[1])return toast('Falta: '+IT[t[0]]);if(room(t[2])<t[3])return toast('Mochila cheia');take(t[0],t[1]);give(t[2],t[3]);beep(700,.1);banca(tit,inf)}}}).concat([{label:'Fechar',fn:close_}]),inf||'Troca justa, sem conversa fiada.',1)}
window.BANCA85=banca;
var USA={
'dv_stone-well':['tirar água',function(){act(4);P.water=Math.min(100,P.water+40);give('agua',2);beep(400,.15);beep(300,.2);toast('Água do poço: bebeu e guardou 2')}],
'dv_notice-board':['ler avisos',mural],'dv_wooden-signpost':['ler placa',placa],'dv_market-stall':['trocar',function(){banca()}],
'dv_mailbox':['ver correio',function(o){if(M74.R(o.d).r<30)return toast('Correspondência de '+PEOPLE[o.d][0]+': é melhor não mexer');umaVez('c'+o.d,function(){if(!give('s_'+CROPS[(day()+o.d)%CROPS.length][0],2)&&!room('comida'))return false;say('Correio de '+PEOPLE[o.d][0],CARTA[o.d]+'\n\nNo fundo há um envelope com o seu nome: 2 sementes.',[])})}],
'dv_beehive':['colher mel',function(){umaVez('mel',function(){if(room('comida')<1){toast('Mochila cheia');return false}give('comida',1);toast('Mel fresco: +1 Comida')})}],
'dv_forja':['consertar ferramentas',function(){repairMenu()}],
'dv_grave-stone':['ler lápide',function(o){say('Lápide',EPI[o.d%5],[])}],
'dv_stone-statue':['olhar estátua',function(){say('Estátua de pedra','Alguém esculpiu uma figura de braços abertos.\nNa base: “Até que a névoa passe.”',[])}],
'dv_training-dummy':['treinar',function(){if(P.en<5)return toast('Sem energia');P.en-=2;act(3);beep(140,.08,'square',.1);burst(P.x+P.dx*50,P.y+P.dy*50,'#d8b070')}],
'dv_scarecrow':['olhar',function(){toast('O espantalho usa um casaco velho da Dara')}],
'dv_wooden-cart':['olhar',function(){toast('Carroça carregada de ferramentas da vila')}]};
for(k in USA)USO[k]=6;
var it=interact;interact=function(){if(P.cv||placing||P.sit!=null)return it();var o=W.o[mira()],u=o&&USA[o.t];if(!u||P.eq==='regador'&&o.t==='dv_stone-well'&&(P.rega||0)<REGA85)return it();
var fx=P.x+P.dx*44,fy=P.y+P.dy*44;if(P.npc.some(function(n){return n.dentro==null&&Math.hypot(n.x-fx,n.y-fy)<56}))return it();u[1](o)};
var pr=prompt_;prompt_=function(){if(P.cv||placing||P.sit!=null)return pr();var o=W.o[mira()],u=o&&USA[o.t];if(!u||P.eq==='regador'&&o.t==='dv_stone-well'&&(P.rega||0)<REGA85)return pr();return'OK: '+u[0]};

/* quem está bem na frente do jogador responde primeiro: árvore, pedra ou objeto ao lado não toma a vez */
function aFrente(){if(P.cv||placing||P.sit!=null||!P.npc)return null;var l=P.npc.filter(function(n){return n.dentro==null}).concat(VIAJ82(),GENTE95.fora()),m=null,md=1e9;
l.forEach(function(n){var x=n.x-P.x,y=n.y-P.y,f=x*P.dx+y*P.dy,lado=Math.abs(x*P.dy-y*P.dx),d=Math.hypot(x,y);if(f>0&&f<92&&lado<34&&d<md){m=n;md=d}});return m}
var i8=interact;interact=function(){var n=aFrente();if(!n)return i8();if(n.sob)return GENTE95.falar(n);if(n.viaj)return CONVERSA82(n);talk(P.npc.indexOf(n))};
var p8=prompt_;prompt_=function(){var n=aFrente();if(!n)return p8();if(n.sob)return'OK: conversar'+(n.met?' com '+GENTE95.nome(n):'');var i=P.npc.indexOf(n);return'OK: conversar'+(n.viaj?P.v82[n.viaj].met?' com '+CONVERSA82.nome(n):'':n.met?' com '+PEOPLE[i][0]:'')};

/* ---------- rotina dos moradores ---------- */
var LUGARES=[[4,5],[6,5],[5,6],[3,4],[7,4],[5,2]];
function hora(){return G.time%1440/60}
function casaNpc(i){var h=CASADE85(i);if(h)return h.id;for(var k=0;k<P.casas.length;k++)if(P.casas[k].dono===i&&!P.casas[k].del&&!P.casas[k].loja)return k;return null}
function porta(id){var c=P.casas[id];return{x:(c.i%N+.5)*T,y:((c.i/N|0)+1.5)*T}}
function plano(i){var n=P.npc[i],h=hora(),id=casaNpc(i),prof=n.home&&PROF95[n.role],guarda=n.home&&(prof?n.role==='guarda':i===3||i===5);
if(prof&&!isNight()&&P.wx.k!=='temp'&&h>=7&&h<17)return'';/* quem tem profissão trabalha mesmo com chuva */
if(id!=null&&(wet()&&!isNight()||!guarda&&(h>=19.5||h<6||isNight()||wet())))return'casa';
if(i===1&&n.helped&&!n.home&&h>=8&&h<17&&lojaId()>=0)return'loja';
return h>=17&&h<19.5&&P.vila85&&P.vila85.praca&&(id!=null||n.helped)?'praca':''}
/* Bento abre a loja das 8h às 17h, depois de ajudado e enquanto não mora na base do jogador */
function lojaId(){for(var k=0;k<P.casas.length;k++)if(P.casas[k].loja&&!P.casas[k].del)return k;return -1}
function lugarPraca(i){var p=P.vila85.praca,l=LUGARES[i%6];return{x:(p[0]+l[0]+.5)*T,y:(p[1]+l[1]+.5)*T}}
var PL=[];window.INDO85=function(i){return !P.cv&&PL[i]==='praca'};
function rotina(){P.npc.forEach(function(n,i){var id=casaNpc(i),pl=PL[i]=plano(i),d=P.cv?1e9:Math.hypot(n.x-P.x,n.y-P.y),p;
if(pl==='casa'||pl==='loja'){if(pl==='loja')id=lojaId();p=porta(id);if(n.dentro!=null)n.dentro=id;else if(d>1300||Math.hypot(n.x-p.x,n.y-p.y)<50){n.dentro=id;n.x=p.x;n.y=p.y}return}
if(n.dentro!=null){p=P.casas[n.dentro]?porta(n.dentro):{x:n.ox,y:n.oy};delete n.dentro;n.x=p.x;n.y=p.y}
if(pl==='praca'&&d>1500){p=lugarPraca(i);if(P.cv||Math.hypot(p.x-P.x,p.y-P.y)>1100){n.x=p.x;n.y=p.y}}})}
var nw=npcWalk;npcWalk=function(n,tx,ty,dt){if(P.cv||n.dentro!=null){n.mv=false;return 0}var i=P.npc.indexOf(n),pl=PL[i],p;
if(olha.n===n&&olha.t>clock){n.mv=false;n.d=dirOf(P.x-n.x,P.y-n.y);return 0}
if(pl==='casa'||pl==='loja'){p=porta(pl==='loja'?lojaId():casaNpc(i)||0);return ANDAR85(n,p.x,p.y,dt)}
if(pl==='praca'){p=lugarPraca(i);var d=ANDAR85(n,p.x,p.y,dt);if(d<=42){n.mv=false;var c=P.vila85.praca;n.d=dirOf((c[0]+5.5)*T-n.x,(c[1]+4.5)*T-n.y)}return d}
return nw(n,tx,ty,dt)};
/* falas curtas: entre moradores e para o jogador */
var PAPO=[['Choveu pouco este ano.','A terra aguenta.'],['Ouviu barulho ontem?','Era só o vento. Espero.'],['O fogo está bom hoje.','Chega mais perto.'],['Sobrou sopa?','Sempre sobra um pouco.'],['Consertei a roda da carroça.','Já era hora!'],['Parece que o inverno vem cedo.','Então mais lenha.'],['As crianças faziam festa aqui.','Um dia farão de novo.']];
var OI=['Oi!','Que bom te ver.','Tudo bem por aí?','Cuidado lá fora.','Bom trabalho!'];
var bolha=[],prox=4,olha={n:null,t:0},oi=new WeakMap();
function conversar(dt){bolha=bolha.filter(function(b){return b.t>clock});if(P.cv||isNight())return;
var l=P.npc.filter(function(n){return n.dentro==null&&!n.mv&&Math.hypot(n.x-P.x,n.y-P.y)<560});
l.forEach(function(n){if(n.met&&Math.hypot(n.x-P.x,n.y-P.y)<115&&!(oi.get(n)>clock)){oi.set(n,clock+70);olha={n:n,t:clock+2.5};bolha.push({n:n,i:clock,t:clock+2.5,s:OI[Math.random()*OI.length|0]})}});
if((prox-=dt)>0)return;prox=5+Math.random()*4;
for(var a=0;a<l.length;a++)for(var b=a+1;b<l.length;b++)if(Math.hypot(l[a].x-l[b].x,l[a].y-l[b].y)<280&&Math.random()<.5){var q=PAPO[Math.random()*PAPO.length|0];bolha.push({n:l[a],i:clock,t:clock+3,s:q[0]},{n:l[b],i:clock+2.2,t:clock+5.4,s:q[1]});return}}
var dn=drawNpc;drawNpc=function(n){dn(n);bolha.forEach(function(b){if(b.n!==n||b.i>clock||b.t<clock)return;X.font='bold 18px sans-serif';var w=X.measureText(b.s).width+22,y=n.y-122;box(n.x-w/2,y,w,30,'#1d130d');box(n.x-w/2+2,y+2,w-4,26,'#f6ead0');box(n.x-5,y+28,10,5,'#f6ead0');text(b.s,n.x,y+21,18,'#2a1a10','center')})};
var tk=talk;talk=function(i){var n=P.npc[i];if(n.dentro==null)n.d=dirOf(P.x-n.x,P.y-n.y);tk(i)};
var tr=0,up=updatePlayer;updatePlayer=function(dt){if((tr-=dt)<=0&&P.npc&&P.casas){tr=.5;rotina()}up(dt);conversar(dt)};
var sp=startPlay;startPlay=function(){tr=0;feito=null;bolha=[];PL=[];oi=new WeakMap();sp()};

/* ---------- Lia é a irmã do Caio: o reencontro ---------- */
function idMis(){for(var k=0;k<MIS.Q.length;k++)if(MIS.Q[k][0]==='Vozes do passado')return k;return -1}
var sy=say;say=function(t,info,l){if(t==='Lia · Arqueira'&&P.v82&&P.v82.lia&&MIS.M().ok[idMis()]&&!P.v82.lia.irma){l=l.concat([{label:'Falar do Caio',fn:function(){P.v82.lia.irma=1;ganhou({cristal:4,couro:3},'Lia agradece: ');saveGame();sy('Lia · Arqueira','“O Caio está vivo? Fui com o grupo para o lago e depois perdi todo mundo.\nDiga a ele que a fita azul ainda está comigo.”',[])}}])}return sy(t,info,l)};
var t2=talk;talk=function(i){t2(i);if(i!==3||!UI||!P.v82||!P.v82.lia||P.v82.lia.irma!==1)return;UI.items.unshift({label:'Contar que encontrou a Lia',fn:function(){P.v82.lia.irma=2;ganhou({ferro:4,curativo:2},'Caio agradece: ');saveGame();sy('Caio · Explorador','“A fita azul... é ela mesmo. Ela está viva, e tão perto!\nVocê devolveu a minha família. Não vou esquecer.”',[])}})};
window.VILA85={naoFecha:naoFecha,rumo:rumo,montar:montar,plano:plano,rotina:rotina,usa:USA,loja:lojaId,porta:porta,solido:solido,lugarPraca:lugarPraca};
})();
