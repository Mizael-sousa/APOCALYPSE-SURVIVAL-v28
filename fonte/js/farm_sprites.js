/* ===== SPRITES Farm RPG ===== */
(function(){
var U={"galinha": "sprites/farm_sprites/galinha.png", "galinhaR": "sprites/farm_sprites/galinhaR.png", "pintinho": "sprites/farm_sprites/pintinho.png", "curral": "sprites/farm_sprites/curral.png", "galinheiro": "sprites/farm_sprites/galinheiro.png", "bau": "sprites/farm_sprites/bau.png", "cama": "sprites/farm_sprites/cama.png"},F={};
for(var k in U){F[k]=new Image();F[k].src=U[k]}
function ok(k){return F[k]&&F[k].complete&&F[k].width}
/* quadro, tamanho na tela */
var A={galinha:[16,3],galinhaR:[16,3],pintinho:[16,2.4]};
AK.galinhaR=['Galinha',0,45,48,'comida',1,1440,900];AK.boi=['Boi',1,30,102,null,0,0,140];AK.pintinho=['Pintinho',0,40,38,null,0,0,1600];
var da=drawAnimal;drawAnimal=function(a){var d=A[a.k];if(!d||!ok(a.k))return da(a);
var c=d[0],s=c*d[1],n=Math.floor(clock*(a.mv?6:2)),f=a.mv?n%4:n%2,row=a.d>0?1:0;
shadow(a.x,a.y+18,s*.28);X.save();X.translate(Math.round(a.x),Math.round(a.y+24-s));X.drawImage(F[a.k],f*c,row*c,c,c,-s/2,0,s,s);X.restore();
if(a.p&&G.time>=a.p)text('!',a.x,a.y+10-s*.7,34,'#ffd23f','center')};
var au=animalUse;animalUse=function(a){if(a.k==='boi'||a.k==='pintinho')return toast(AK[a.k][0]+' está feliz');au(a)};
/* bichos extras de cada abrigo (vale também para abrigos já construídos) */
function extras(){if(!P.an)return;P.an.slice().forEach(function(a){if(a.h==null)return;var l=a.k==='vaca'?['boi']:a.k==='galinha'?['galinhaR','pintinho']:[];
l.forEach(function(k){if(!P.an.some(function(b){return b.h===a.h&&b.k===k})){var b=mk(k,a.x,a.y);b.h=a.h;P.an.push(b)}})})}
var pl=place;place=function(){pl();extras()};var mg=migrate;migrate=function(){mg();extras()};
/* objetos */
var O={curral:2.5,galinheiro:2.3,bau:3.6,cama:2.7};
var dw=window.drawWall;window.drawWall=function(q){var k=q.o.t;if(!O[k]||!ok(k))return dw(q);var i=F[k],w=i.width*O[k],h=i.height*O[k];
X.drawImage(i,q.x+32-w/2,q.oy+62-h,w,h);return true};
var th=thumb;thumb=function(k,x,y,w){if(!O[k]||!ok(k))return th(k,x,y,w);var i=F[k],e=Math.min(w/i.width,w*1.2/i.height);X.drawImage(i,x+(w-i.width*e)/2,y+(w*1.2-i.height*e)/2,i.width*e,i.height*e)};
})();

/* animais de criação ficam na frente da própria casa */
(function(){
var POS={vaca:[-52,44],boi:[52,44],galinha:[-48,36],galinhaR:[48,36],pintinho:[0,62]};
var st=step;step=function(a,dt){var p=POS[a.k],o=a.h!=null&&W.o[a.h];if(!p||!o)return st(a,dt);
var hx=a.h%N*T+32+p[0],hy=(a.h/N|0)*T+62+p[1],dx=hx-a.x,dy=hy-a.y,d=Math.hypot(dx,dy);
if(d>200||a.y<hy-50){a.x=hx;a.y=hy;a.mv=false;return}
if((a.t-=dt)<0){a.t=2+Math.random()*3;a.w=Math.random()<.6?null:Math.random()*6.28}
var vx=0,vy=0;if(d>26){vx=dx/d*16;vy=dy/d*16}else if(a.w!=null){vx=Math.cos(a.w)*9;vy=Math.sin(a.w)*9}
var ox=a.x,oy=a.y;if(vx||vy)moveBody(a,vx*dt,vy*dt);a.mv=Math.hypot(a.x-ox,a.y-oy)>.05;a.vel=16;if(Math.abs(vx)>4)a.d=vx>0?1:-1};
/* café: recupera energia */
IT.cafe='Café';CAT.cafe=2;DESC.cafe='Recupera 60 de energia.';REC.push(['cafe',{agua:1,comida:1}]);
var ic=icon;icon=function(id,x,y,s){if(id!=='cafe')return ic(id,x,y,s);var u=s/16;
box(x+3*u,y+6*u,9*u,8*u,'#24160f');box(x+11*u,y+8*u,4*u,4*u,'#24160f');box(x+4*u,y+7*u,7*u,6*u,'#f4ead0');box(x+4*u,y+7*u,7*u,2*u,'#6b3d1e');box(x+5*u,y+2*u,u,3*u,'#dfe6ee');box(x+8*u,y+u,u,3*u,'#dfe6ee')};
var us=useSlot;useSlot=function(i){var s=P.inv[i];if(!s||s.id!=='cafe')return us(i);P.en=Math.min(100,P.en+60);take('cafe',1);toast('Tomou café: energia +60');beep(520,.1)};
})();
