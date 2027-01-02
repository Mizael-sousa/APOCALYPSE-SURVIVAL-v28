(function(){var R=4,cur=null;
function clamp(v){return Math.max(-R,Math.min(R,v))}
var oFront=front;front=function(){if(!placing){cur=null;return oFront()}
if(!cur){cur={x:Math.round(P.dx),y:Math.round(P.dy)};held={};running=false}
var x=Math.max(0,Math.min(N-1,(P.x/T|0)+cur.x)),y=Math.max(0,Math.min(N-1,(P.y/T|0)+cur.y));return y*N+x};
/* v101: guarda o lugar da mira para continuar construindo */window.CURSOR101=function(v){if(v)cur=v;return cur&&{x:cur.x,y:cur.y,tocou:cur.tocou}};
var D={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
var oPress=press;press=function(k){if(placing&&!UI&&!mapOpen&&!SL&&D[k]){audio();front();cur.x=clamp(cur.x+D[k][0]);cur.y=clamp(cur.y+D[k][1]);return}oPress(k)};
var oDraw=drawWorld;drawWorld=function(ts){oDraw(ts);if(!placing||!cam)return;var z=CFG.zoom||1.25,i=front(),px=(P.x/T|0)-R,py=(P.y/T|0)-R;
X.save();X.scale(z,z);X.translate(-Math.round(cam.x*z)/z,-Math.round(cam.y*z)/z);X.strokeStyle='rgba(255,230,140,.8)';X.lineWidth=3;X.setLineDash([12,8]);X.strokeRect(px*T,py*T,(R*2+1)*T,(R*2+1)*T);X.setLineDash([]);X.strokeStyle='#fff';X.strokeRect(i%N*T,(i/N|0)*T,T,T);X.restore()};
document.getElementById('c').addEventListener('pointerdown',function(e){var r=this.getBoundingClientRect(),s=Math.min(r.width/1920,r.height/1080),x=(e.clientX-r.left-(r.width-1920*s)/2)/s,y=(e.clientY-r.top-(r.height-1080*s)/2)/s;audio();
if(UI||!G.playing||mapOpen)return;
if(placing&&(cam||P.cv)){var z=CFG.zoom||1.25,cam_=P.cv?{x:P.x-960/z,y:P.y-540/z}:cam,ax,ay;front();ax=cur.x;ay=cur.y;cur.x=clamp(Math.floor((cam_.x+x/z)/T)-(P.x/T|0));cur.y=clamp(Math.floor((cam_.y+y/z)/T)-(P.y/T|0));/* v101: segundo toque no mesmo lugar confirma */if(ax===cur.x&&ay===cur.y&&cur.tocou)press('a');else if(cur)cur.tocou=1;return}
var h=Math.floor((x-525)/146);if(y>=900&&h>=0&&h<6){if(P.hot===h&&e.pointerType==='touch')press('x');P.hot=h}});
var oPause=pauseMenu;pauseMenu=function(){oPause();UI.cols=2};
window.drawRoofs=function(){houses().forEach(function(h){if(h.t[tileOf(P)])return;var a=1e9,b=-1,c=1e9,d=-1;for(var j in h.t){var x=j%N,y=j/N|0;a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}
var L=(a-1)*T-8,W_=(b-a+3)*T+16,Y=(c-1)*T-40,B=(d+1)*T-22,M=Y+(B-Y)*.42;
box(L+8,B,W_-16,10,'rgba(0,0,0,.35)');box(L-4,Y-4,W_+8,B-Y+8,'#2a1612');box(L,Y,W_,M-Y,'#74362c');box(L,M,W_,B-M,'#9a4a37');
for(var yy=Y+14,r=0;yy<B;yy+=16,r++){box(L,yy,W_,3,'rgba(30,10,8,.45)');for(var xx=L+(r%2?14:28);xx<L+W_-4;xx+=28)box(xx,yy-13,2,13,'rgba(30,10,8,.35)')}
box(L-4,M-6,W_+8,10,'#4a241c');box(L-4,M-6,W_+8,3,'#c47a55');box(L,B-8,W_,8,'#5a3426');
var cx=L+W_*.72;box(cx-3,Y-30,34,54,'#2a1612');box(cx,Y-27,28,48,'#8a8580');box(cx-6,Y-36,40,10,'#5d5955')})}})();
(function(){var o=drawWorld;drawWorld=function(ts){compose();composeA();composeW();composeC();o(ts)}})();
(function(){var o=drawHUD;drawHUD=function(){o();if(Q[P.q])return;
var s=(P.story||0)<STORY.length&&(P.story||0)<6?STORY[P.story||0]:null,t,d;
if(s){t='História: '+s[0];d=s[1]}else if(!P.hunt){t=HUNT[0];d='Derrote criaturas: '+Math.min(5,P.stats.abates||0)+'/5'}else{t='Missões principais concluídas';d='Ajude os moradores e explore o mundo.'}
X.font='bold 22px sans-serif';var l=[''];d.split(' ').forEach(function(w){var k=l.length-1,n=(l[k]+' '+w).trim();if(X.measureText(n).width>410&&l[k])l.push(w);else l[k]=n});
panel(76,320,450,56+l.length*30);text(t,96,354,26,'#ffd23f');l.forEach(function(v,i){text(v,96,388+i*30,22)})}})();
(function(){var WT={parede:1,paredep:1,janela:1,janelap:1,porta:1};
window.drawWall=function(q){var o=q.o;if(!WT[o.t])return false;var x=q.x,y=q.oy,i=(y/T|0)*N+(x/T|0);
function w(j){var p=W.o[j];return !!(p&&WT[p.t])}
var up=w(i-N),dn=w(i+N),lf=w(i-1),rt=w(i+1),st=o.t==='paredep'||o.t==='janelap',C=st?['#a3a9ae','#80868c','#555a60']:['#b07c4b','#8a5a34','#5a3721'],O='#24160f',top=y-24,face=dn?y+40:y+24;
box(x,top,T,face-top,C[0]);
if(lf||rt){for(var yy=top+16;yy<face;yy+=16)box(x,yy,T,2,'rgba(0,0,0,.14)')}else{for(var xx=x+16;xx<x+T;xx+=16)box(xx,top,2,face-top,'rgba(0,0,0,.14)')}
if(!dn){box(x,face,T,y+64-face,C[1]);for(var r=0;r<3;r++){var ry=face+r*13;box(x,ry+12,T,2,C[2]);for(var bx=r%2?16:0;bx<T;bx+=32)box(x+bx,ry,2,12,C[2])}box(x,face,T,3,O);box(x,y+62,T,3,O)}
if(!up)box(x,top,T,3,O);if(!lf)box(x,top,3,(dn?face:y+64)-top,O);if(!rt)box(x+T-3,top,3,(dn?face:y+64)-top,O);
var lado=(up||dn)&&!lf&&!rt;
if(lado&&(o.t==='janela'||o.t==='janelap')){var vy=y-18;box(x+21,vy,22,40,O);box(x+25,vy+4,14,32,'#7fc4dc');box(x+25,vy+19,14,3,O);box(x+27,vy+6,3,11,'#d9f2fa');if(o.t==='janelap'){box(x+19,vy-5,26,6,'#d3d8dc');box(x+19,vy+39,26,6,'#d3d8dc')}}
else if(o.t==='janela'||o.t==='janelap'){var jy=dn?y-6:y+29;box(x+14,jy,36,28,O);box(x+17,jy+3,30,22,'#7fc4dc');box(x+31,jy+3,3,22,O);box(x+17,jy+13,30,3,O);if(o.t==='janelap'){box(x+10,jy-5,44,6,'#d3d8dc');box(x+10,jy+27,44,7,'#d3d8dc');box(x+10,jy+1,5,26,'#c2c8cd');box(x+49,jy+1,5,26,'#c2c8cd');box(x+30,jy-5,2,6,'#555a60')}}
if(o.t==='porta'){var py=dn?y-12:y+8;box(x+10,py,44,y+(dn?40:64)-py,O);if(!o.open){box(x+13,py+3,38,y+(dn?37:64)-py-3,'#6d4428');box(x+25,py+3,2,y+(dn?37:64)-py-3,O);box(x+38,py+3,2,y+(dn?37:64)-py-3,O);box(x+13,py+12,38,5,'#8a8f94');box(x+42,py+28,6,6,'#e0b848')}else box(x+13,py+3,38,y+(dn?37:64)-py-3,'#120b08')}
return true}})();
(function(){var alvo=null,hpAnt=100,mordida=0;
var oAtk=attack;attack=function(){var antes=foes.map(function(e){return[e,e.hp]});oAtk();antes.forEach(function(p){if(p[0].hp<p[1])alvo=p[0]})};
var oUpd=updatePlayer;updatePlayer=function(dt){
var c=!P.cv&&P.an&&P.an.filter(function(a){return a.k==='cao'&&a.tame&&!a.stay})[0],ox=c&&c.x,oy=c&&c.y;
oUpd(dt);var levou=P.hp<=hpAnt-3;hpAnt=P.hp;if(!c||P.cv){alvo=null;return}
if(levou){var perto=null,m=260;foes.concat(wild.filter(function(a){return a.k==='veado'&&a.mad>0})).forEach(function(e){var d=Math.hypot(e.x-P.x,e.y-P.y);if(d<m){m=d;perto=e}});if(perto){if(perto!==alvo)beep(300,.12,'square');alvo=perto}}
if(!alvo)return;var zumbi=foes.indexOf(alvo)>=0;
if((zumbi?alvo.hp<=0:wild.indexOf(alvo)<0||!(alvo.mad>0))||(!zumbi&&alvo.k!=='veado')||Math.hypot(alvo.x-P.x,alvo.y-P.y)>600){alvo=null;return}
c.x=ox;c.y=oy;var dx=alvo.x-c.x,dy=alvo.y-c.y,d=Math.hypot(dx,dy)||1;mordida-=dt;
if(d>46){moveBody(c,dx/d*360*dt,dy/d*360*dt);c.mv=true}else{c.mv=false;if(mordida<=0){mordida=.8;beep(240,.1,'square',.1);burst(alvo.x,alvo.y,'#c33');
if(zumbi){alvo.hp-=14;moveBody(alvo,dx/d*18,dy/d*18);if(alvo.hp<=0){P.stats.abates=(P.stats.abates||0)+1;if(alvo.k==='lobo')give('comida',2);alvo=null}}else{alvo.mad=0;alvo=null;toast('O cão afastou o veado')}}}
if(Math.abs(dx)>4)c.d=dx>0?1:-1}})();
