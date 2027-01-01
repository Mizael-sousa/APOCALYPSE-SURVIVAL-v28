/* Player e esqueleto (Cute Fantasy) + colisão dos animais */
(function(){
var S={};['player','noturno'].forEach(function(n){S[n]=new Image();S[n].src='sprites/cute_'+n+'.png'});
var antes=frame;frame=function(sh,a,d,f,x,y){
 var im=S[sh];if(!im||!im.complete||!im.width)return antes(sh,a,d,f,x,y);
 var eu=sh==='player',lado=d===1?2:d===0?0:1,r,q,alpha=1;
 if(a===7){r=eu?9:6;q=Math.min(3,eu?ACT.t*4|0:f);if(!eu){var c=corpses.filter(function(c){return c.x===x&&c.y===y})[0];if(c)alpha=1-Math.max(0,Math.min(1,(c.t-1.7)/.7))}}
 else if(a===6&&!eu){r=7+lado;q=f%4}
 else{var anda=a===1||a===2||(!eu&&a===3);r=(anda?3:0)+lado;q=f%6;if(a===6)alpha=.55}
 if(eu&&P.sit!=null){r=0;q=0}
 X.save();X.globalAlpha*=alpha;X.translate(x,y);if(d===2)X.scale(-1,1);X.drawImage(im,q*32,r*32,32,32,-48,-48,96,96);X.restore()};
/* animais não atravessam o jogador nem uns aos outros */
var R={galinhaR:14,pintinho:10,boi:32,galinha:14,vaca:32,cao:18,coelho:15,veado:28,porco:26,ovelha:26,cabra:24,urso:34,lobo:22,javali:24,ave:16};
var up=updatePlayer;updatePlayer=function(dt){up(dt);
 var l=P.an.concat(wild).filter(function(a){return R[a.k]&&Math.hypot(a.x-P.x,a.y-P.y)<1400});
 function afasta(a,bx,by,min){if(a.passa96>clock)return;var dx=a.x-bx,dy=a.y-by,m=Math.hypot(dx,dy);if(m<min-3){if(!m){dx=1;m=1}var p=Math.min(min-m,240*dt);var ox=a.x,oy=a.y;moveBody(a,dx/m*p,dy/m*p);if(Math.hypot(a.x-ox,a.y-oy)<p*.2){moveBody(a,-dy/m*p,dx/m*p);if(Math.hypot(a.x-ox,a.y-oy)<p*.2)moveBody(a,dy/m*p,-dx/m*p)}/* encostado num obstáculo: sai de lado */}}
 l.forEach(function(a,i){afasta(a,P.x,P.y,R[a.k]+20);l.forEach(function(b,j){if(i!==j)afasta(a,b.x,b.y,R[a.k]+R[b.k])})})};
})();
