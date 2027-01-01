/* v80: inimigos só à noite, na neblina ou tempestade; lobo só na floresta */
(function(){
var t=8,en=updateEnemies;
function mata(x,y){return region(x/T,y/T)==='Floresta'}
function perigo(){return isNight()||!!(P.wx&&(P.wx.k==='nev'||P.wx.k==='temp'))}
updateEnemies=function(dt){if(P.cv)return en(dt);var antes=foes.slice();en(dt);
foes=foes.filter(function(e){if(e.k==='lobo')return e.mata||antes.indexOf(e)>=0;return perigo()});
if((t-=dt)>0)return;t=12;if(foes.filter(function(e){return e.k==='lobo'}).length>=2)return;
var g=Math.random()*6.28,x=P.x+Math.cos(g)*800,y=P.y+Math.sin(g)*800;
if(x>64&&y>64&&x<(N-1)*T&&y<(N-1)*T&&mata(x,y)&&!blocked(x,y)&&!inside({x:x,y:y}))foes.push({x:x,y:y,k:'lobo',hp:KIND.lobo[0],c:0,w:0,mata:1})};
})();
