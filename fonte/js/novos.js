/* morcegos das cavernas: aparecem no lugar de metade das aranhas (desenho em novos2.js) */
(function(){
KIND.morcego=[22,105,5];
var ue=updateEnemies;updateEnemies=function(dt){var n=foes.slice();ue(dt);if(!P.cv)return;
foes.forEach(function(e){if(e.k==='aranha'&&n.indexOf(e)<0&&Math.random()<.5){e.k='morcego';e.hp=KIND.morcego[0]}})};
})();
