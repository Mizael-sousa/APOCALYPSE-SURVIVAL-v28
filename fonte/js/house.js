var HC=null,HT=0,SL=0,slept=false;
var FLOOR={fundacao:18,piso:16,pisop:17,escada:20},WALL={parede:1,paredep:1,janela:1,porta:1,ruina:1,rocha:1};
SOLID.paredep=SOLID.janela=1;
BUILD.fundacao=['Fundação',{pedra:1}];BUILD.piso=['Piso de madeira',{madeira:1}];BUILD.pisop=['Piso de pedra',{pedra:1}];BUILD.paredep=['Parede de pedra',{pedra:4}];BUILD.janela=['Janela',{madeira:3}];BUILD.escada=['Escada decorativa',{madeira:2}];BUILD.demolir=['Demolir (devolve metade)',{}];
var baseSet=setObj;setObj=function(i,o){baseSet(i,o);HC=null};
function houses(){if(HC&&clock<HT)return HC;HT=clock+1;HC=[];var done={};
Object.keys(W.diff).forEach(function(k){var o=W.o[k];if(!o||o.t!=='porta')return;[1,-1,N,-N].forEach(function(n){var s=+k+n;if(done[s]||(W.o[s]&&WALL[W.o[s].t]))return;
var tiles={},q=[s],c=0,open=false;tiles[s]=1;
while(q.length&&c<=80){var i=q.pop();c++;[1,-1,N,-N].forEach(function(m){var j=i+m,p=W.o[j];if(p&&WALL[p.t]){if(p.open)open=true}else if(!tiles[j]&&j>=0&&j<N*N){tiles[j]=1;q.push(j)}})}
if(c<=80){for(var t in tiles)done[t]=1;HC.push({t:tiles,safe:!open})}})});return HC}
function tileOf(b){return(b.y/T|0)*N+(b.x/T|0)}
function inside(b){var i=tileOf(b);return houses().filter(function(h){return h.t[i]})[0]}
function sheltered(){var h=inside(P);return !!(h&&h.safe&&!foes.some(function(e){return h.t[tileOf(e)]}))}
var baseCan=canPlace;
canPlace=function(){var i=front();if(placing==='demolir')return !!((W.o[i]&&BUILD[W.o[i].t])||P.floor[i]);if(FLOOR[placing])return !P.floor[i]&&W.g[i]!==1;return baseCan()};
var place=function(){var i=front(),k=placing;if(!canPlace())return toast('Não é possível aqui');
if(k==='demolir'){var o=W.o[i],t=o&&BUILD[o.t]?o.t:P.floor[i];if(o&&BUILD[o.t]){if(o.items&&Object.keys(o.items).length)return toast('Esvazie o baú antes');setObj(i,null)}else{delete P.floor[i];sujaChao()}for(var r in BUILD[t][1])recebe(r,Math.ceil(BUILD[t][1][r]/2))}
else{if(!canPay(BUILD[k][1])){placing=null;return toast('Faltam materiais')}pay(BUILD[k][1]);if(FLOOR[k]){P.floor[i]=k;sujaChao()}else setObj(i,{t:k});P.stats['c_'+k]=(P.stats['c_'+k]||0)+1}
var keep=/^(parede|paredep|cerca|piso|pisop|fundacao|demolir|palicada97|estrepe97)$/.test(k);if(!keep)placing=null;toast(k==='demolir'?'Demolido':BUILD[k][0]+' construído');act(5);burst(i%N*T+32,(i/N|0)*T+40,'#c9a86a');beep(300,.15,'square')};
var baseInteract=interact;
interact=function(){var i=front(),o=W.o[i];if(o&&o.t==='porta'&&o.open&&[[-20,-20],[20,-20],[-20,20],[20,20]].some(function(c){return Math.floor((P.y+c[1])/T)*N+Math.floor((P.x+c[0])/T)===i}))return toast('Saia do vão da porta');
if(W.g[i]===1&&!o)P.stats.fonte=1;baseInteract()};
var sleep=function(){var h=inside(P),hr=G.time%1440;if(!h||!h.t[front()-0]&&!h.t[tileOf(P)])return toast('A cama precisa estar dentro de uma casa fechada');
if(!sheltered())return toast('Casa insegura: feche a porta e elimine invasores');if(hr>=360&&hr<1080)return toast('Só é possível dormir a partir das 18:00');
open_('Cama',[{label:'Dormir',fn:function(){close_();SL=.01;slept=false}},{label:'Cancelar',fn:close_}],'Dormir até o amanhecer?')};
function sleepStep(dt){SL+=dt;if(SL>1.6&&!slept){slept=true;var hr=G.time%1440;G.time=(Math.floor(G.time/1440)+(hr<360?0:1))*1440+360;P.en=100;P.hp=Math.min(100,P.hp+30);P.food=Math.max(0,P.food-15);P.water=Math.max(0,P.water-15);foes=[];P.stats.sono=(P.stats.sono||0)+1;saveGame()}if(SL>3.2)SL=0}
function prompt_(){var o=W.o[front()];if(!o)return'';return{porta:o.open?'OK: fechar porta':'OK: abrir porta',cama:'OK: dormir',bau:'OK: abrir baú',baug:'OK: abrir baú grande',bancada:'OK: ver receitas',arvore:'OK: cortar',pedra:'OK: minerar',arbusto:'OK: coletar',caixa:'OK: vasculhar',nota:'OK: ler'}[o.t]||''}
