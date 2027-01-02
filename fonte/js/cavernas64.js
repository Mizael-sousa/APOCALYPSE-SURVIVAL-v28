/* ===== v64: cavernas. Arte: 2D Pixel Dungeon Asset Pack ===== */
(function(){
function im(u){var i=new Image();i.src=u;return i}
var TS=im('sprites/cavernas64/img01.png'),CH=im('sprites/cavernas64/img02.png');
function cav(){return !!(P.cv&&P.cv.k<3)}
function S(){return P.cav||(P.cav={ok:{},doc:{},mortos:0})}
function spr(i,c,r,x,y,w,h){if(!i.width)return;var a=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(i,c*16,r*16,16,16,x,y,w,h||w);X.imageSmoothingEnabled=a}
function hs(x,y){return((x*73856093)^(y*19349663))>>>0}
window.tileCaverna=function(x,y,wall,luzes){if(!cav()||!TS.width)return false;var h=hs(x,y),i=y*N+x,px=x*T,py=y*T;
if(wall){if(W.g[i+N]===2){spr(TS,2+h%4,0,px,py,T);if(h%5===0){spr(TS,(Date.now()/220|0)%2,9,px+8,py+4,48);luzes.push([px+32,py+40,140])}}else spr(TS,0,0,px,py,T)}
else{var f=[[6,0],[7,0],[8,1],[7,2]][h%11<8?0:h%4];spr(TS,f[0],f[1],px,py,T);var d=h%23;if(d<4&&!W.o[i]){var p=[[8,6],[7,7],[9,4],[8,3]][d];spr(TS,p[0],p[1],px+8,py+8,48)}}return true};
window.objCaverna=function(q){if(!cav()||!TS.width)return false;var t=q.o.t,x=q.x,y=q.oy;
if(t==='cofre')spr(TS,q.o.open?2:4,8,x-4,y-8,72);else if(t==='saida')spr(TS,9,3,x,y-32,64,96);else if(t==='chavec')spr(TS,9,9,x+8,y+8,48);
else if(t==='bau_cav')spr(TS,q.o.open?1:0,8,x,y,64);else if(t==='npc_cav'){var n=NPC[P.cv.k];shadow(x+32,y+56,22);spr(CH,n[1],0,x-8,y-24+((clock*2|0)%2)*2,80);text(n[0],x+32,y-28,18,'#ffe9a8','center')}else return false;return true};
/* nome, coluna do sprite, fala, pedido, prêmio, agradecimento */
var NPC=[['Mira',3,'Entrei atrás de cristais e a tocha apagou. Sem luz eu não acho a saída.',{tocha:1},{curativo:3,cristal:2},'Luz! Leva isso, eu não vou precisar tão cedo.'],
['Anselmo',1,'Cavo isto há vinte anos, menino. Me traga cristais que eu te dou ferro do bom.',{cristal:4},{ferro:10},'Hum. Cristal limpo. Negócio justo.'],
['Sir Otávio',0,'Os ossos dos antigos mineiros se levantaram. Derrube três e prove seu valor.',{mortos:3},{espada:1,curativo:2},'Que descansem agora. Esta lâmina é sua.']];
var DOC=['Diário de mineiro: “Ouvimos batidas abaixo do bosque. A empresa disse que era água.”','Carta sem envio: “Depois da névoa, os do turno da noite não voltaram. Só os ossos andam.”','Mapa rasgado: “Poço 3 ligado ao Projeto Raiz. Selar. NÃO reabrir.”'];
var mk=makeCave;makeCave=function(k){var c=mk(k);if(k>2)return c;SOLID.npc_cav=SOLID.bau_cav=1;c.o[16*N+18]={t:'npc_cav'};
var l=c.sp.filter(function(i){return !c.o[i]&&Math.hypot(i%N-20,(i/N|0)-17)>7});var j=l[hs(c.seed|0,k+1)%l.length];if(j!=null){c.o[j]={t:'bau_cav'};c.sp=c.sp.filter(function(i){return i!==j})}return c};
function tem(r){return r.mortos?S().mortos>=r.mortos:canPay(r)}
function lista(r){return Object.keys(r).map(function(k){return k==='mortos'?'esqueletos '+Math.min(r[k],S().mortos)+'/'+r[k]:r[k]+' '+IT[k]}).join(', ')}
function falar(k){var n=NPC[k],s=S();if(s.ok[k])return say(n[0],'“'+n[5]+'”',[]);
say(n[0],'“'+n[2]+'”\nPedido: '+lista(n[3])+'\nPrêmio: '+lista(n[4]),tem(n[3])?[{label:'Entregar',fn:function(){if(s.ok[k]||!tem(n[3]))return;if(!n[3].mortos)pay(n[3]);s.ok[k]=1;for(var i in n[4])recebe(i,n[4][i]);saveGame();falar(k)}}]:[])}
var it=interact;interact=function(){if(cav()){var i=front(),o=W.o[i];if(o&&o.t==='npc_cav')return falar(P.cv.k);if(o&&o.t==='bau_cav'){if(o.open)return toast('Baú vazio');o.open=1;setObj(i,o);S().doc[P.cv.k]=1;recebe('ferro',2);recebe('cristal',2);saveGame();return say('Documento encontrado',DOC[P.cv.k]+'\n\nTambém havia 2 ferro e 2 cristais.',[])}}it()};
/* 'ossada' é o esqueleto das cavernas; 'esqueleto' é o da superfície (etapa2.js) */
KIND.ossada=[45,105,7];KIND.espirito=[24,105,7];var COL={ossada:[4,1],espirito:[0,1]};
var fr=frame;frame=function(k,a,d,f,x,y){var c=COL[k];if(!c)return fr(k,a,d,f,x,y);if(a===7&&f>=5)return;X.save();if(a===7)X.globalAlpha=1-f/6;else if(k==='espirito')X.globalAlpha=.85;var dy=(clock*(k==='espirito'?3:6)|0)%2*4;spr(CH,c[0]+(k==='ossada'&&a===3?1:0),c[1],x-40,y-52-dy,80);X.restore()};
var ue=updateEnemies;updateEnemies=function(dt){ue(dt);if(!cav())return;foes.forEach(function(e){if(!e.tipo){e.tipo=1;var r=Math.random();if(r<.6){e.k=r<.4?'ossada':'espirito';e.hp=KIND[e.k][0]}}})};
var up=updatePlayer;updatePlayer=function(dt){up(dt);corpses.forEach(function(c){if((c.k==='ossada'||c.k==='esqueleto')&&!c.cont){c.cont=1;S().mortos++}})};
var hud=drawHUD;drawHUD=function(){hud();if(!cav())return;var o=W.o[front()],m=o&&{npc_cav:'A: conversar',bau_cav:'A: abrir baú'}[o.t];if(m)dica(m)};
var pm=pauseMenu;pauseMenu=function(){pm();UI.items.splice(3,0,{label:'Descobertas das cavernas',fn:function(){var s=S(),l=DOC.map(function(d,k){return s.doc[k]?d:'Documento '+(k+1)+': ainda escondido em '+CVN[k]});l=l.concat(NPC.map(function(n,k){return n[0]+': '+(s.ok[k]?'ajudado':'precisa de ajuda em '+CVN[k])}));l=CAV98.linhas().concat(l);open_('Descobertas',[{label:'Voltar',fn:pauseMenu}],l.join('\n'),1,pauseMenu)}})};
})();
