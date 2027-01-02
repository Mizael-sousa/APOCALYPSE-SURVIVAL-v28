/* ===== Cavernas: armadilhas de espinhos e castiçais (2D Pixel Dungeon Asset Pack v2.0) ===== */
(function(){
function imgs(l){return l.map(function(u){var i=new Image();i.src=u;return i})}
var E=imgs(["sprites/armadilhas/img01.png", "sprites/armadilhas/img02.png", "sprites/armadilhas/img03.png", "sprites/armadilhas/img04.png"]),L=imgs(["sprites/armadilhas/img05.png", "sprites/armadilhas/img06.png", "sprites/armadilhas/img07.png", "sprites/armadilhas/img08.png"]),cache={},espera=0;
function caverna(){return !!(P&&P.cv&&(P.cv.k<3||P.cv.k>=10&&P.cv.k<13)&&W.sp)}
function mapa(){var k=W.seed+':'+P.cv.k;if(cache[k])return cache[k];var r=rng(W.seed+31*(P.cv.k+1)),livre=W.sp.filter(function(i){return Math.hypot(i%N-20,(i/N|0)-(P.cv.k<3?17:40))>5}),m={};
function pega(){return livre.splice(r()*livre.length|0,1)[0]}
for(var n=0;n<7&&livre.length;n++)m[pega()]={t:'espinho',f:r()*3};for(var v=0;v<4&&livre.length;v++)m[pega()]={t:'luz'};return cache[k]=m}
/* ciclo de 3 s: recolhido, aviso com as pontas saindo, erguido */
function fase(a){var t=(clock+a.f)%3;return t<1.7?0:t<2.1?1:t<2.3?2:3}
window.chaoCaverna=function(i,x,y,luzes){if(!caverna())return;var a=mapa()[i];if(!a)return;var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;
if(a.t==='espinho'){var im=E[[2,3,1,0][fase(a)]];if(im.width)X.drawImage(im,x*T,y*T,T,T)}
else{var f=L[(clock*7|0)%4];if(f.width)X.drawImage(f,x*T,y*T,T,T);luzes.push([x*T+32,y*T+24,150])}
X.imageSmoothingEnabled=s};
var up=updatePlayer;updatePlayer=function(dt){up(dt);espera-=dt;if(!caverna()||espera>0)return;var a=mapa()[(P.y/T|0)*N+(P.x/T|0)];
if(a&&a.t==='espinho'&&fase(a)===3){P.hp-=8;espera=1.5;levantar();beep(120,.15,'square');toast('Espinhos! Espere eles baixarem')}};
window.armadilhas=function(){return caverna()?mapa():null};
})();
