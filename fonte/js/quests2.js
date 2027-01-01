/* ===== PEDIDOS DOS MORADORES ===== */
var PD=new Image();PD.src='sprites/pedidos.png';SOLID.carga=SOLID.maleta=1;
/* título, história, objetivo, meta, recompensa, agradecimento */
var SQ=[
['A primeira colheita','Minha família plantava antes da névoa. Quero ver algo crescer de novo.','Colha 2 plantações',2,{s_cenoura:5,s_batata:5,s_milho:5,s_tomate:5,s_trigo:5},'Guarde estas sementes. Eram da minha mãe.'],
['A carga perdida','Larguei minha carroça quando os mortos vieram, a sudeste daqui.','Recupere a carga e volte',1,{ferro:8,comida:10},'Negócio fechado. Metade é sua.'],
['A maleta da clínica','Minha maleta ficou para trás, ao norte das ruínas do leste.','Recupere a maleta e volte',1,{curativo:10},'Com ela eu posso salvar gente.'],
['O que vive embaixo','Aranhas saíram das cavernas depois da névoa. Alguém precisa contê-las.','Derrote 5 aranhas nas cavernas',5,{cristal:5,ferro:4},'Agora dá para dormir sem ouvir patas.'],
['O gerador','Com cristais eu religo meu gerador e forjo algo decente.','Traga 4 cristais',4,{espada:1},'Forjada com a energia do gerador.'],
['Paredes que aguentam','As paredes de madeira caíram naquela noite. Faça de pedra.','Construa 8 muros de pedra',8,{madeira:40,pedra:30},'Isso sim fica de pé.']];
var LOST={1:['carga',66,66],2:['maleta',78,22]},ripe={};
function progress(i){var q=P.sq[i];if(!q)return 0;var v=i===4?count('cristal'):i===5?Object.keys(P.cv?surf.o:W.o).filter(function(k){var o=(P.cv?surf.o:W.o)[k];return o.t==='paredep'}).length:q.n;return Math.min(SQ[i][3],v)}
function rewardText(r){return Object.keys(r).map(function(k){return r[k]+' '+IT[k]}).join(', ')}
function drop(i){var l=LOST[i];for(var r=0;r<12;r++)for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var x=l[1]+b,y=l[2]+a;if(x>3&&y>3&&x<N-4&&y<N-4&&freeArea(x,y,1,1)){clear(x,y,1,1);setObj(y*N+x,{t:l[0]});P.sq[i].at=y*N+x;return}}P.sq[i].n=1}
function quest(i){var d=SQ[i],q=P.sq[i];
if(!q)return say(PEOPLE[i][0]+': '+d[0],'"'+d[1]+'"\nObjetivo: '+d[2]+'\nRecompensa: '+rewardText(d[4]),[{label:'Aceitar',fn:function(){P.sq[i]={n:0};if(LOST[i])drop(i);saveGame();toast('Pedido aceito: '+d[0]);close_()}}]);
var p=progress(i);say(d[0],q.done?'"'+d[5]+'"\nConcluído':'Objetivo: '+d[2]+'\nProgresso: '+p+'/'+d[3],!q.done&&p>=d[3]?[{label:'Entregar e receber',fn:function(){if(progress(i)<d[3])return;if(i===4)take('cristal',4);q.done=1;for(var k in d[4])P.over[k]=(P.over[k]||0)+d[4][k];beep(880,.5);saveGame();say(PEOPLE[i][0],'"'+d[5]+'"\nRecebido: '+rewardText(d[4]),[])}}]:[])}
var qTalk=talk;talk=function(i){qTalk(i);if(P.npc[i].helped){var q=P.sq[i];UI.items.unshift({label:q&&q.done?'Lembrança: '+SQ[i][0]:q?'Pedido: '+SQ[i][0]+' '+progress(i)+'/'+SQ[i][3]:'! Novo pedido',fn:function(){quest(i)}})}};
var qMig=migrate;migrate=function(){qMig();P.sq=P.sq||{}};
var qUpd=updatePlayer;updatePlayer=function(dt){qUpd(dt);
corpses.forEach(function(c){if(c.k==='aranha'&&!c.seen){c.seen=1;if(P.sq[3])P.sq[3].n++}});
if(P.cv)return;
/* colheitas: contadas em colher(), fazenda85.js */
/* amigos que moram na base produzem em dobro */
P.npc.forEach(function(n,i){var q=P.sq[i];if(q&&q.done&&n.home&&n.job===day()&&n.bonus!==day()&&JOB[i]){n.bonus=day();n.bag[JOB[i][0]]=Math.min(30,(n.bag[JOB[i][0]]||0)+JOB[i][1])}})};
var qInt=interact;interact=function(){var t=front(),o=W.o[t];if(!P.cv&&o&&(o.t==='carga'||o.t==='maleta')){var i=o.t==='carga'?1:2;if(P.sq[i])P.sq[i].n=1;setObj(t,null);act(4);beep(700,.2);return toast('Recuperado! Volte e fale com '+PEOPLE[i][0])}qInt()};
var qPr=prompt_;prompt_=function(){var o=W.o[front()];return o&&(o.t==='carga'||o.t==='maleta')?'A: recuperar '+o.t:qPr()};
var pdOk=false;var qDraw=drawWorld;drawWorld=function(ts){qDraw(ts);if(!pdOk&&caOk&&PD.complete&&PD.width){var a=IMG.cenario,n=document.createElement('canvas');n.width=(OBJ.length+2)*48;n.height=64;var g=n.getContext('2d');g.drawImage(a,0,0);g.drawImage(PD,OBJ.length*48,0);OBJ.push('carga','maleta');IMG.cenario=n;pdOk=true}};
function journal(){var l=SQ.map(function(d,i){var q=P.sq[i];return q?(q.done?'✔ ':'• ')+PEOPLE[i][0]+': '+d[0]+(q.done?'':'  '+progress(i)+'/'+d[3]+(progress(i)>=d[3]?' (voltar)':'')):null}).filter(Boolean);open_('Pedidos dos moradores',[{label:'Voltar',fn:pauseMenu}],l.join('\n')||'Ajude um sobrevivente e converse de novo para receber um pedido.',1,pauseMenu)}
var qPause=pauseMenu;pauseMenu=function(){qPause();UI.items.splice(2,0,{label:'Pedidos dos moradores',fn:journal})};
