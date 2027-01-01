/* ===== PORTÃO DA CERCA ===== */
(function(){
BUILD.portao=['Portão',{madeira:4}];SOLID.portao=1;
TABS[0][1].splice(TABS[0][1].indexOf('cerca')+1,0,'portao');
var O='#24160f',C='#a8713f',L='#d09a5e',E='#6d4428',F='#8a8f94';
function peca(x,y,w,h,c){box(x-2,y-2,w+4,h+4,O);box(x,y,w,h,c)}
function liga(j){var p=W.o[j];return !!(p&&(p.t==='cerca'||p.t==='portao'))}
function desenha(x,y,vert,open){
 if(vert){
  if(open){peca(x+36,y+4,28,9,C);peca(x+36,y+50,28,9,C)}
  else{peca(x+27,y+2,10,58,C);for(var k=10;k<56;k+=10)box(x+27,y+k,10,2,E);box(x+25,y+30,14,5,F)}
  peca(x+24,y-12,16,22,E);peca(x+24,y+46,16,22,E);return}
 if(open){peca(x+10,y+30,8,32,C);peca(x+46,y+30,8,32,C)}
 else{peca(x+10,y+22,44,30,C);for(var n=21;n<50;n+=11)box(x+n,y+22,2,30,E);box(x+10,y+27,44,5,L);box(x+10,y+43,44,5,L);box(x+29,y+34,6,7,F)}
 peca(x,y+14,9,42,E);peca(x+55,y+14,9,42,E)}
var dw0=window.drawWall;
window.drawWall=function(q){if(q.o.t!=='portao')return dw0(q);var i=(q.oy/T|0)*N+(q.x/T|0);desenha(q.x,q.oy,(liga(i-N)||liga(i+N))&&!(liga(i-1)||liga(i+1)),q.o.open);return true};
var th=thumb;thumb=function(k,x,y,w){if(k!=='portao')return th(k,x,y,w);X.save();X.translate(x,y+w*.2);X.scale(w/64,w/64);desenha(0,0,false,false);X.restore()};
/* pode ser colocado direto em cima de uma cerca */
var can=canPlace;canPlace=function(){var o=W.o[front()];return placing==='portao'&&o&&o.t==='cerca'?true:can()};
var pl=place;place=function(){var i=front(),o=W.o[i];if(placing==='portao'&&o&&o.t==='cerca'&&canPay(BUILD.portao[1])){setObj(i,null);give('madeira',1)}pl()};
var it=interact;interact=function(){var i=front(),o=W.o[i];if(placing||!o||o.t!=='portao')return it();
 if(o.open&&[[-20,-20],[20,-20],[-20,20],[20,20]].some(function(c){return Math.floor((P.y+c[1])/T)*N+Math.floor((P.x+c[0])/T)===i}))return toast('Saia do vão do portão');
 o.open=!o.open;setObj(i,o);beep(180,.1)};
var pr=prompt_;prompt_=function(){var o=W.o[front()];return o&&o.t==='portao'?(o.open?'OK: fechar portão':'OK: abrir portão'):pr()};
})();
