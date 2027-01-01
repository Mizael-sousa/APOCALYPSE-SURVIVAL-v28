var IT={madeira:'Madeira',pedra:'Pedra',comida:'Comida',agua:'Água',machado:'Machado',picareta:'Picareta',lanca:'Lança',tocha:'Tocha',curativo:'Curativo',reliquia:'Relíquia',ferro:'Ferro',espada:'Espada'};
var TOOLS=['machado','picareta','lanca','tocha','espada'];
function count(id){return P.inv.reduce((a,s)=>a+(s&&s.id===id?s.n:0),0)}
function give(id,n){var s=P.inv.find(s=>s&&s.id===id);if(s)s.n+=n;else{var i=P.inv.indexOf(null);if(i<0){toast('Inventário cheio');return false}P.inv[i]={id:id,n:n}}if(P.stats)P.stats[id]=(P.stats[id]||0)+n;return true}
/* loot e devoluções nunca se perdem: o que não couber é entregue depois (P.over) */
function recebe(id,n){if(!n)return false;if(!give(id,n)){P.over=P.over||{};P.over[id]=(P.over[id]||0)+n;toast('Sem espaço: '+IT[id]+' será entregue depois')}return true}
function take(id,n){for(var i=0;i<24&&n>0;i++){var s=P.inv[i];if(s&&s.id===id){var k=Math.min(n,s.n);s.n-=k;n-=k;if(!s.n)P.inv[i]=null}}}
function useSlot(i){var s=P.inv[i];if(!s)return toast('Espaço vazio');
if(TOOLS.indexOf(s.id)>=0){P.eq=s.id;return toast(IT[s.id]+' equipado')}
if(s.id==='comida')P.food=Math.min(100,P.food+30);else if(s.id==='agua')P.water=Math.min(100,P.water+35);else if(s.id==='curativo')P.hp=Math.min(100,P.hp+40);else return toast('Use em fabricar ou construir');
toast('Usou '+IT[s.id]);take(s.id,1);beep(520,.1)}
