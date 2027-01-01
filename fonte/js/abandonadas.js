/* v44: botão USAR dentro de casa e casas abandonadas */
(function(){
var p0=place;place=function(){if(P.cv&&P.cv.k>=100)return interact();
var o=W.o[front()];if(placing==='demolir'&&o&&(o.t==='casa'||o.t==='lote')&&P.casas[o.id].ab){placing=null;return toast('Casa abandonada: não pode demolir')}p0()};
function livre(i){return !W.o[i]&&!P.floor[i]&&!(P.road&&P.road[i])&&W.g[i]!==3&&!blocked((i%N+.5)*T,((i/N|0)+.5)*T)}
var sp=startPlay;startPlay=function(){sp();P.abandon=1;if(P.cv)return;
(P.casas||[]).forEach(function(c,id){if(!c.ab||c.del)return;
var d=P.cdone&&P.cdone[100+id];for(var i in d||{}){var it=d[i]&&d[i].items;for(var k in it||{}){P.over=P.over||{};P.over[k]=(P.over[k]||0)+it[k]}}
for(var j in W.o){var o=W.o[j];if(o&&(o.t==='casa'||o.t==='lote')&&o.id===id)setObj(+j,null)}c.del=1})};
})();
