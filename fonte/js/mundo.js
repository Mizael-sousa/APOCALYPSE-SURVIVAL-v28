/* ===== ETAPA 3: estradas, pontos de interesse e remoção de casas ===== */
(function(){
var TIPOS=['tenda','carro','veio','suprimento'];
TIPOS.forEach(function(t){SOLID[t]=1;USO[t]=0});
var NAT={arvore:1,pedra:1,arbusto:1};
function natural(i){var o=W.o[i];return !P.floor[i]&&(!o||NAT[o.t])&&!blocked((i%N+.5)*T,((i/N|0)+.5)*T)||!P.floor[i]&&o&&NAT[o.t]&&W.g[i]!==1}
function area(x,y,w,h){for(var b=0;b<h;b++)for(var a=0;a<w;a++)if(!natural((y+b)*N+x+a))return false;return true}
function achar(tx,ty,w,h){for(var r=0;r<30;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++){var x=tx+a,y=ty+b;if(x<3||y<3||x+w>N-3||y+h>N-3)continue;
if(Math.hypot(x-P.x/T,y-P.y/T)>7&&area(x,y,w,h))return[x,y]}}
/* desenho do ponto: [dx,dy,objeto] */
var LUGAR={
acampamento:['Acampamento abandonado',7,5,[[1,1,'tenda'],[5,1,'tenda'],[3,2,'fogueira'],[1,3,'caixa'],[5,3,'suprimento']]],
mina:['Mina antiga',6,5,[[1,1,'veio'],[3,1,'veio'],[4,2,'veio'],[0,1,'pedra'],[5,1,'pedra'],[2,0,'pedra'],[1,3,'caixa']]],
posto:['Posto destruído',7,5,[[0,0,'ruina'],[1,0,'ruina'],[2,0,'ruina'],[4,0,'ruina'],[5,0,'ruina'],[0,1,'ruina'],[1,2,'entulho'],[5,2,'suprimento'],[3,3,'carro']]],
comboio:['Comboio abandonado',7,3,[[0,1,'carro'],[3,0,'carro'],[6,1,'carro'],[4,2,'caixa']]]};
window.LUGAR=LUGAR;/* o mapa mostra o nome do local */
function criar(){P.pois=[];P.road={};[['acampamento',30,30],['acampamento',75,75],['mina',45,24],['mina',20,55],['posto',72,35],['comboio',45,62]].forEach(function(s){
var L=LUGAR[s[0]],p=achar(s[1],s[2],L[1],L[2]+1);if(!p)return;for(var b=0;b<=L[2];b++)for(var a=0;a<L[1];a++)setObj((p[1]+b)*N+p[0]+a,null);
L[3].forEach(function(f){setObj((p[1]+f[1])*N+p[0]+f[0],{t:f[2]})});P.pois.push({k:s[0],x:p[0]+(L[1]>>1),y:p[1]+L[2],v:0})});
/* estradas ligando os locais: traçado em ponte.js (desvia da água) */
tracarEstradas()}
var mg=migrate;migrate=function(){mg();if(!P.pois)criar()};
/* coleta */
function ganha(l){var t=[];for(var k in l)if(recebe(k,l[k]))t.push(l[k]+' '+IT[k]);if(t.length)toast('Achou: '+t.join(', '));beep(700,.2)}
var LOOT={tenda:{tecido:2,comida:2,agua:2},carro:{sucata:4,pecas:1},suprimento:{componentes:2,curativo:2,ferro:3}};
var it=interact;interact=function(){if(P.cv||placing)return it();var i=mira(),o=W.o[i];if(!o||TIPOS.indexOf(o.t)<0)return it();
if(o.open)return toast('Não sobrou nada');
if(o.t==='veio'){if(P.eq!=='picareta')return toast('Equipe uma picareta');if(P.en<3)return toast('Sem energia');P.en-=3;act(5);wear('picareta');o.h=(o.h||0)+1;if(o.h<3){setObj(i,o);return beep(220,.08,'square')}o.open=true;setObj(i,o);return ganha({ferro:4,pedra:3})}
o.open=true;setObj(i,o);act(4);ganha(LOOT[o.t])};
var pr=prompt_;prompt_=function(){var o=!P.cv&&!placing&&W.o[mira()];return o&&TIPOS.indexOf(o.t)>=0?(o.open?'Vazio':o.t==='veio'?'OK: minerar ferro':'OK: vasculhar'):pr()};
var up=updatePlayer;updatePlayer=function(dt){up(dt);if(!P.cv&&P.pois)P.pois.forEach(function(p){if(!p.v&&Math.hypot(P.x/T-p.x,P.y/T-p.y)<7){p.v=1;toast('Descoberto: '+LUGAR[p.k][0]);beep(880,.3);saveGame(true)}})};
/* remover casa: devolve metade */
window.tirarCasa=function(id){var c=P.casas[id],d=P.cdone[100+id]||{};
if(Object.keys(d).some(function(k){return d[k]&&JSON.stringify(d[k].items||{}).indexOf('"')>=0}))return toast('Esvazie os baús e armários da casa antes');
placing=null;open_('Remover casa',[{label:'Remover',fn:function(){close_();Object.keys(W.o).forEach(function(i){var o=W.o[i];if((o.t==='casa'||o.t==='lote')&&o.id===id)setObj(+i,null)});var l=BUILD[c.m][1];for(var k in l)recebe(k,l[k]>>1);c.del=1;delete P.cdone[100+id];toast('Casa removida');saveGame()}},{label:'Cancelar',fn:close_}],'Devolve metade dos materiais. Os móveis se perdem.')};
})();

