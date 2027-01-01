/* v82: sprites e regiões dos inimigos. Carregar por último. */
(function(){
/* imagem (8 quadros), escala */
var D={zumbi:['sprites/inimigos82/zombie_walk.png',2],goblin:['sprites/inimigos82/goblin_walk.png',2],golem:['sprites/inimigos82/golem_walk.png',2.2],orc:['sprites/inimigos82/orc_walk.png',2.2],aranha:['sprites/inimigos82/spider_walk.png',2]};
for(var k in D){var i=new Image();i.src=D[k][0];D[k][0]=i}
D.rapido=[D.zumbi[0],1.85];
KIND.goblin=[28,95,5];KIND.orc=[90,65,13];KIND.golem=[160,35,18];
var verm=null;
/* o zumbi rápido usa o mesmo desenho, avermelhado (tingido uma vez só) */
function imagem(k){var im=D[k][0];if(!im.complete||!im.width)return null;if(k!=='rapido')return im;
if(!verm){verm=document.createElement('canvas');verm.width=im.width;verm.height=im.height;var g=verm.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(190,30,20,.38)';g.fillRect(0,0,im.width,im.height)}return verm}
var fr=frame;frame=function(sh,a,dir,f,x,y){var s=D[sh],im=s&&imagem(sh);if(!im)return fr(sh,a,dir,f,x,y);
var w=im.width/8,h=im.height,e=s[1],dw=w*e,dh=h*e,pes=(h-4)*e,esq=dir===2||(dir<2&&P.x<x),morto=a===7;
var c=morto?corpses.filter(function(c){return c.x===x&&c.y===y})[0]:null,t=c?c.t:0,q=morto?0:(clock*(sh==='rapido'?13:sh==='golem'?6:9)+(x+y)/90|0)%8;
X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(x),Math.round(y+22));
if(morto){if(c){if(c.m===undefined)c.m=esq;esq=c.m}var caiu=Math.min(1,t/.45);X.globalAlpha=1-Math.max(0,Math.min(1,(t-1.7)/.7));
X.fillStyle=sh==='golem'?'#6a6a66':sh==='aranha'?'#2f5a1e':'#6e1018';X.beginPath();X.ellipse(0,-4,30*e/2*caiu,9*e/2*caiu,0,0,7);X.fill();
X.translate(0,-pes/3*caiu);X.rotate((esq?1:-1)*caiu*1.5708);X.translate(0,pes/3*caiu)}
else if(a===3)X.translate((esq?-1:1)*(f%2?7:2),0);
if(esq)X.scale(-1,1);X.drawImage(im,q*w,0,w,h,-dw/2,-pes,dw,dh);X.restore()};
/* recompensas das espécies novas */
var PREMIO={goblin:['pecas',1],orc:['couro',2],golem:['cristal',2,'ferro',3]};
var at=attack;attack=function(){var l=foes.filter(function(e){return PREMIO[e.k]&&e.hp>0});at();
l.forEach(function(e){if(e.hp>0||e.pago)return;e.pago=1;var p=PREMIO[e.k];for(var i=0;i<p.length;i+=2)if(give(p[i],p[i+1]))toast('Achou: '+IT[p[i]])})};
/* cada espécie na sua região; segue a regra do jogo: só à noite, neblina ou tempestade */
var REG={'Ruínas':['goblin',.8,3],'Casas abandonadas':['goblin',.5,3],'Acampamento':['orc',.6,2],'Montanhas':['golem',.18,1]};
function perigo(){return isNight()||!!(P.wx&&(P.wx.k==='nev'||P.wx.k==='temp'))}
function quantos(k){return foes.filter(function(e){return e.k===k}).length}
function livre(x,y){return x>T*2&&y>T*2&&x<(N-2)*T&&y<(N-2)*T&&![[0,0],[-24,-24],[24,-24],[-24,24],[24,24]].some(function(p){return blocked(x+p[0],y+p[1])||inside({x:x+p[0],y:y+p[1]})})}
var espera=10,caverna=null,golemT=0;
var ue=updateEnemies;updateEnemies=function(dt){
if(P.cv){
  var meus=foes.filter(function(e){return e.k==='golem'});foes=foes.filter(function(e){return e.k!=='golem'});ue(dt);
  if(caverna!==P.cv){caverna=P.cv;meus=[];golemT=P.cv.k<3&&Math.random()<.25?8:0}
  if(P.cv.k>=3)return;
  if(golemT>0&&(golemT-=dt)<=0){for(var t=0;t<20&&!meus.length;t++){var s=W.sp[Math.random()*W.sp.length|0],x=(s%N+.5)*T,y=((s/N|0)+.5)*T;
    if(Math.hypot(x-P.x,y-P.y)>400&&!blocked(x,y))meus.push({x:x,y:y,k:'golem',tipo:1,hp:KIND.golem[0],c:1,w:0})}}
  meus.forEach(function(e){var dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.c-=dt;
    if(d<380){if(d>56)moveBody(e,dx/d*45*dt,dy/d*45*dt);else if(e.c<0){e.c=2;P.hp-=KIND.golem[2];beep(70,.3,'sawtooth')}}
    if(e.hp<=0)corpses.push({k:'golem',x:e.x,y:e.y,d:e.d||0,t:0});else foes.push(e)});
  return}
caverna=null;ue(dt);
if((espera-=dt)>0)return;espera=11;if(!perigo()||foes.length>=(isNight()?10:4))return;
for(var t=0;t<12;t++){var g=Math.random()*6.28,x=P.x+Math.cos(g)*850,y=P.y+Math.sin(g)*850,r=REG[region(x/T,y/T)];
if(!r||!livre(x,y))continue;var k=r[0];if(region(x/T,y/T)==='Acampamento'&&Math.random()<.35)k='goblin';
if(quantos(k)<(k==='goblin'?3:r[2])&&Math.random()<r[1])foes.push({x:x,y:y,k:k,hp:KIND[k][0],c:1,w:Math.random()*6});return}};

})();
