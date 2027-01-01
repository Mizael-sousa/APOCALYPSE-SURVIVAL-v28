/* ===== ETAPA 7: ruínas vasculháveis e locais que se reabastecem ===== */
(function(){
var REF={tenda:1,carro:1,veio:1,suprimento:1,ruina:1},DIAS=3,visto=null,visP=null;
function dia(){return Math.floor(G.time/1440)}
function renovar(){Object.keys(W.o).forEach(function(i){var o=W.o[i];if(!REF[o.t]||!o.open)return;
if(o.dia==null){o.dia=dia();setObj(+i,o)}else if(dia()-o.dia>=DIAS){delete o.open;delete o.dia;delete o.h;setObj(+i,o)}})}
var up=updatePlayer;updatePlayer=function(dt){up(dt);if(!P.cv&&(visto!==dia()||visP!==P)){visto=dia();visP=P;renovar()}};
var it=interact;interact=function(){var i=!P.cv&&!placing&&mira(),o=i!==false&&W.o[i];
if(o&&o.t==='ruina'){if(o.open)return toast('Já vasculhado');var l=i%7===0?{componentes:1,ferro:2}:{sucata:1,pedra:1},t=[];
for(var k in l)if(give(k,l[k]))t.push(l[k]+' '+IT[k]);if(!t.length)return;o.open=true;o.dia=dia();setObj(i,o);act(4);beep(700,.2);return toast('Achou: '+t.join(', '))}
it();if(o&&REF[o.t]&&o.open&&o.dia==null){o.dia=dia();setObj(i,o)}};
var pr=prompt_;prompt_=function(){var o=!P.cv&&!placing&&W.o[mira()];return o&&o.t==='ruina'?(o.open?'Vazio':'OK: vasculhar'):pr()};
})();
