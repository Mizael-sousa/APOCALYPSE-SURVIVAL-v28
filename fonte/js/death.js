/* ===== TELA DE MORTE ===== */
/* suaviza de 0 a 1 (faltava no alcance da tela de morte) */
function ease(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
(function(){
var oHUD=drawHUD;drawHUD=function(){if(!(G.playing&&P.hp<=0))return oHUD();
 var k=ease((dying-.8)/2.2);X.save();X.fillStyle='rgba(0,0,0,'+k*.93+')';X.fillRect(0,0,1920,1080);
 X.globalAlpha=ease((dying-1.8)/1);text('Você morreu',960,400,72,'#e0504a','center');X.restore()};
})();
