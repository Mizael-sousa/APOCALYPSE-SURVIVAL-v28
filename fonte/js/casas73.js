/* v73: construção de casas só pelo sistema com interiores */
(function(){
BUILD.paredep[0]='Muro de pedra';
var OFF=['parede','porta','janela','janelap','fundacao','piso','pisop','escada'];
TABS.forEach(function(t){t[1]=t[1].filter(function(k){return OFF.indexOf(k)<0})});
function interior(){return !!(P.cv&&P.cv.k>=100)}
/* o menu de construção abre nos tipos de casa */
TABS.unshift(TABS.splice(TABS.map(function(t){return t[0]}).indexOf('Tipo de casa'),1)[0]);
function casaAtual(){return P.casas[P.cv.k-100]}
BUILD.divisoria=['Divisória (separa cômodos)',{madeira:3}];BUILD.melhorar=['Ampliar casa',{}];
SOLID.divisoria=1;INT.divisoria=INT.melhorar=1;
TABS.forEach(function(t){if(t[0]==='Móveis')t[1].push('melhorar');});
var th=thumb;thumb=function(k,x,y,w){if(k==='divisoria')return box(x+w*.3,y+w*.1,w*.4,w*.8,'#8a6a45');th(k==='melhorar'?'abrigo':k,x,y,w)};
var dw=window.drawWall;window.drawWall=function(q){if(q.o.t!=='divisoria')return dw(q);box(q.x,q.oy-24,64,80,'#8a6a45');box(q.x,q.oy-24,64,10,'#c29a6b');box(q.x+30,q.oy-14,4,70,'#6b4f33');return true};
/* v88: a escolha separada de paredes, telhado, porta e janelas acabou. Casa salva que usava isso ganha o desenho inteiro do material que tinha */
var mg=migrate;migrate=function(){mg();P.casas.forEach(function(c){var w=c.f?c.f.w:c.mat;if(!w)return;delete c.f;delete c.mat;
if(['cabana','casinha','casapedra','reforcada','casagrande','refugio'].indexOf(c.m)>=0)c.vis=w==='madeira'?'casa_madeira':'casa_pedra'})};
var mk=makeCave;makeCave=function(k){var r=mk(k);if(k<100)return r;var ex=P.casas[k-100].ex||0,top=0;
while(top<N*N&&r.g[top]!==2)top++;var y0=top/N|0;
for(var e=1;e<=ex;e++)for(var x=0;x<N;x++)if(r.g[y0*N+x]===2)r.g[(y0-e)*N+x]=2;return r};
function melhorar(){var c=casaAtual(),l=[];
if((c.ex||0)<4)l.push({label:'Ampliar 2 fileiras (20 madeira, 10 pedra)',fn:function(){var custo={madeira:20,pedra:10};if(!canPay(custo))return toast('Faltam materiais');pay(custo);c.ex=(c.ex||0)+2;var k=P.cv.k;close_();leave();enter(k);saveGame();toast('Casa ampliada')}});
l.push({label:'Voltar',fn:close_});open_('Ampliar casa',l,'',1)}
var it=interact;interact=function(){if(placing==='melhorar'){placing=null;return interior()?melhorar():toast('Entre na casa que quer melhorar')}it()};
var pl=place;place=function(){if(placing==='melhorar'){placing=null;return toast('Entre na casa que quer melhorar')}pl()};
/* a casa com interior conta como abrigo seguro */
var ins=inside;inside=function(b){return b===P&&interior()?{t:{},safe:true}:ins(b)};
/* missões do lar: conferem o que existe de fato nas casas */
function hs(){return CASAS.completas()}
function n(h,l){return h.o.filter(function(t){return l.indexOf(t)>=0}).length}
function melhor(f){return Math.max.apply(null,[0].concat(hs().map(f)))}
var CAMA=['cama','cama2'],MOV=['mesa','cadeira','cadeirap','armario','prateleira'],BAUS=['bau','baug','armario'];
function cercas(){var src=P.cv?surf:W;return Object.keys(src.diff).filter(function(k){var o=src.diff[k];return o&&(o.t==='cerca'||o.t==='portao'||o.t==='paredep')}).length}
var L=[
['Um lugar para chamar de lar','Construa sua primeira casa.',function(){return hs().length},1,['madeira',10]],
['Um lugar para descansar','Tenha uma cama em uma casa.',function(){return melhor(function(h){return n(h,CAMA)})},1,['comida',3]],
['Lar confortável','Na mesma casa: 2 móveis e 1 luminária.',function(){return melhor(function(h){return Math.min(2,n(h,MOV))+Math.min(1,n(h,['luminaria']))})},3,['tecido',3]],
['Hora de cozinhar','Na mesma casa: fogão e mesa.',function(){return melhor(function(h){return Math.min(1,n(h,['fogao']))+Math.min(1,n(h,['mesa']))})},2,['comida',5]],
['Organização','Uma casa com 3 baús ou armários.',function(){return melhor(function(h){return n(h,BAUS)})},3,['ferro',3]],
['Um lar para Rosa','2 casas; uma com cama, mesa e luminária.',function(){return Math.min(1,hs().length-1)+melhor(function(h){return Math.min(1,n(h,CAMA))+Math.min(1,n(h,['mesa']))+Math.min(1,n(h,['luminaria']))})},4,['curativo',3]],
['Reconstruindo a comunidade','3 casas com cama.',function(){return hs().filter(function(h){return n(h,CAMA)}).length},3,['madeira',20]],
['Comunidade protegida','Levante 12 defesas: cercas, portões ou muros.',cercas,12,['pedra',20]]];
var cq=checkQuests,t=0;checkQuests=function(dt){cq(dt);if(interior()&&P.temp<36.5)P.temp=Math.min(36.5,P.temp+dt*.1);
if(placing==='melhorar'){placing=null;if(interior())melhorar();else toast('Entre na casa primeiro')}
if((t-=dt)>0)return;t=1;var i=P.lar||0,m=L[i];if(m&&m[2]()>=m[3]&&give(m[4][0],m[4][1])){P.lar=i+1;toast('Missão concluída: '+m[0]);beep(880,.5);saveGame()}};
var qm=questMenu;questMenu=function(){var m=L[P.lar||0];open_('Missões',[{label:'Campanha principal',fn:qm},{label:'Voltar',fn:pauseMenu}],m?'Lar '+((P.lar||0)+1)+'/8: '+m[0]+'\n'+m[1]+'\nProgresso: '+Math.max(0,Math.min(m[3],m[2]()))+'/'+m[3]+'\nRecompensa: '+m[4][1]+' '+IT[m[4][0]]:'Todas as missões do lar concluídas!',1,pauseMenu)};
window.LAR=L;
})();
/* moradores: casa própria, rotina, funções e conversas */
(function(){
var DEF={};for(var k in JOB)DEF[k]=JOB[k];
var ROLE={lenhador:['Lenhador',['madeira',5]],minerador:['Minerador',['pedra',4]],agua:['Buscar água',['agua',3]],cozinheiro:['Cozinheiro (casa com fogão)',['comida',3]]};
var FALA=[['Hoje o solo está bom.','Plantar é ter esperança.','Rego um canteiro por vez.'],['Já contou seu estoque?','Faço um bom preço pra vizinho.','Notícia também é mercadoria.'],['Beba água antes de sair.','Ferida limpa sara mais rápido.','Dormir bem também é remédio.'],['Vi pegadas estranhas na estrada.','Todo mapa esconde um atalho.','Parado eu enferrujo.'],['Isso aqui ainda tem conserto.','Não jogue peça fora.','Ferramenta se cuida.'],['Parede boa começa no chão.','Uma cerca a mais não faz mal.','Gosto de obra silenciosa.']];
function tem(h,l){return h.o.some(function(t){return l.indexOf(t)>=0})}
function serve(i,h){return tem(h,['cama','cama2'])&&(i!==2||tem(h,['mesa'])&&tem(h,['luminaria']))}
function casaDe(i){var n=P.npc&&P.npc[i];if(!n||n.casa==null)return null;var h=CASAS.completas().filter(function(h){return h.id===n.casa})[0];
if(!h){delete n.casa;n.home=0;n.x=n.ox;n.y=n.oy}return h||null}
/* à noite ficam em casa; Caio e Tomé continuam de guarda */
function dentroDeCasa(i){return P.npc[i].dentro!=null}
window.CASADE85=casaDe;
function aqui(){if(!P.cv||!P.npc)return -1;for(var i=0;i<P.npc.length;i++)if(dentroDeCasa(i)&&P.cv.k===100+P.npc[i].dentro)return i;return -1}
function lugar(){if(P.casas[P.cv.k-100].loja)return{x:20*T+32,y:13*T+44};for(var i in W.o){var o=W.o[i];if(!o||(o.t!=='cama'&&o.t!=='cama2'))continue;var v=[+i+1,+i-1,+i+N];for(var k=0;k<3;k++){var j=v[k];if(W.g[j]===2&&!W.o[j]&&j!==18*N+20)return{x:(j%N)*T+32,y:(j/N|0)*T+32}}}return{x:20*T+32,y:17*T+32}}
var tk=talk;talk=function(i){tk(i);var n=P.npc[i],l=[];
l.push({label:'Conversar',fn:function(){var f=FALA[i].slice();if(isNight())f.push('A noite não é lugar pra passear.');if(n.home&&n.fed<day())f.push('Estou com fome, não consigo trabalhar.');if(n.casa!=null)f.push('É bom ter um teto de novo.');else f.push('Queria um canto só meu.');
n.fala=((n.fala||0)+1)%f.length;say(PEOPLE[i][0],'“'+f[n.fala]+'”',[{label:'Continuar',fn:function(){talk(i)}}])}});
if(n.helped&&n.casa==null)l.push({label:'Morar em uma casa',fn:function(){var usadas=P.npc.map(function(m){return m.casa});var c=CASAS.completas().filter(function(h){return usadas.indexOf(h.id)<0&&serve(i,h)}).map(function(h){return{label:'Casa '+(h.id+1)+': '+BUILD[h.m][0],fn:function(){n.casa=h.id;n.home=1;n.bed=N*N+h.i;n.fed=day()+1;close_();toast(PEOPLE[i][0]+' se mudou');saveGame()}}});
if(!c.length)return toast(i===2?'Precisa de casa livre com cama, mesa e luminária':'Precisa de uma casa livre com cama');open_('Casa de '+PEOPLE[i][0],c.concat([{label:'Voltar',fn:close_}]),'',1)}});
if(n.home)l.push({label:'Função: '+(ROLE[n.role]?ROLE[n.role][0]:'habitual'),fn:function(){open_('Função de '+PEOPLE[i][0],Object.keys(ROLE).map(function(r){return{label:ROLE[r][0],fn:function(){var h=casaDe(i);if(r==='cozinheiro'&&!(h&&tem(h,['fogao'])))return toast('A casa dele precisa de um fogão');n.role=r;close_();saveGame();toast('Função definida')}}}).concat([{label:'Habitual',fn:function(){delete n.role;close_();saveGame()}}]),'',1)}});
Array.prototype.unshift.apply(UI.items,l)};
var up=updatePlayer;updatePlayer=function(dt){P.npc.forEach(function(n,i){var r=ROLE[n.role];if(r)JOB[i]=r[1];else if(DEF[i])JOB[i]=DEF[i];else delete JOB[i]});up(dt);};
var cm=community;community=function(){cm();UI.info=P.npc.map(function(n,i){return n.met?PEOPLE[i][0]+': '+(n.casa!=null?'casa '+(n.casa+1):n.home?'na base':'sem casa')+(ROLE[n.role]?', '+ROLE[n.role][0].split(' (')[0]:'')+(n.home&&n.fed<day()?', com fome':''):null}).filter(Boolean).join('\n')||'Você ainda não encontrou ninguém.'};
var it=interact;interact=function(){var i=placing?-1:aqui();if(i>=0&&NPC_PERTO())return talk(i);it()};
window.NPC_PERTO=function(){if(aqui()<0)return false;var p=lugar();return Math.hypot(p.x-(P.x+P.dx*44),p.y-(P.y+P.dy*44))<56};
var dr=drawWorld;drawWorld=function(ts){dr(ts);var i=aqui();if(i<0)return;var n=P.npc[i],p=lugar(),z=CFG.zoom||1.25,ax=n.x,ay=n.y;n.x=p.x;n.y=p.y;n.mv=false;n.d=0;n.sleep=false;
X.save();X.scale(z,z);X.translate(-Math.round(P.x-960/z),-Math.round(P.y-540/z));drawNpc(n);X.restore();n.x=ax;n.y=ay};
var m=LAR[5];m[2]=function(){var h=casaDe(2);return h&&serve(2,h)?1:0};m[3]=1;m[1]='Ajude a Rosa, fale com ela e escolha\numa casa com cama, mesa e luminária.';
})();
