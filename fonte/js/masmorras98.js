/* ===== v98: inimigos das cavernas e chefes das masmorras =====
   Cada caverna tem sua fauna; três criaturas novas (fungo, geodo e brasa) têm motor próprio.
   Na masmorra (k 10 a 12) tudo passa por aqui. Todo golpe forte do chefe avisa antes, com uma marca no chão. */
(function(){
var C=CAV98,pix=C.pix,por=C.por,memo=C.memo;
/* vida, velocidade, dano */
KIND.fungo98=[40,62,7];KIND.geodo98=[70,48,11];KIND.brasa98=[32,78,8];KIND.pilar98=[45,0,0];KIND.rainha98=[1000,95,13];KIND.guardiao98=[1100,52,16];KIND.capataz98=[1300,80,15];
var NOME={rainha98:['Rainha das Teias','Ela sente cada passo no fio'],guardiao98:['Guardião de Cristal','Ninguém leva o que é da gruta'],capataz98:['O Capataz','Ninguém sai antes do fim do turno']};
var MEUS={fungo98:1,geodo98:1,brasa98:1},CHEFE=['rainha98','guardiao98','capataz98'];
/* quem aparece em cada lugar */
var FAUNA=[[['aranha',.4],['fungo98',.4],['slime',.2]],[['morcego',.35],['geodo98',.35],['espirito',.2],['aranha',.1]],[['ossada',.5],['brasa98',.35],['morcego',.15]]];
function sorteia(t){var r=Math.random(),l=FAUNA[t];for(var i=0;i<l.length;i++)if((r-=l[i][1])<0)return l[i][0];return l[0][0]}

/* ---------- desenho das criaturas ---------- */
var PASSO=[0,1,0,-1];
function fungo(f,sopro){return memo('fu'+f+sopro,function(){return pix(36,38,function(E,R){var s=PASSO[f],c=['#ffb0a0','#d8483c','#8f2430'],p=['#fff3d6','#dcc6a0','#a68a68'];E(13+s*2,34,4,3,p);E(23-s*2,34,4,3,p);E(18,26,8,8,p);R('#1c1418',14,25,2,4);R('#1c1418',21,25,2,4);R('#fff',14,25,1,1);R('#fff',21,25,1,1);if(sopro)E(18,31,3,2,'#5f2a2a');else R('#7a4a3a',16,31,5,1);var a=sopro?2:0;E(18,14+a,16,10-a,c);E(18,21+a/2,13,3,['#a68a68','#8a6e50','#6e543c']);[[9,12],[16,8],[25,11],[20,15],[29,16],[6,17]].forEach(function(q){E(q[0],q[1]+a,2,1.6,'#fff3e0')})})})}
function geodo(f,rola){return memo('ge'+f+rola,function(){return pix(44,40,function(E,R,L,p){var s=PASSO[f],r=['#7f8fca','#52629e','#2f3a6b'],cr=['#dff0ff','#7cb4ff','#3a62d0'];
function ponta(x,y,h,i){for(var j=0;j<h;j++){var l=Math.min(3,j/2+1);for(var a=-l;a<l;a++)p(x+a+i*(h-j)*.5,y+j,a<-1?cr[0]:a>0?cr[2]:cr[1])}}
if(rola){E(22,23,15,14,r);for(var n=0;n<6;n++){var g=n*1.047+f*.52;E(22+Math.cos(g)*10,23+Math.sin(g)*9,3,3,cr)}return}
ponta(12,4,14,-.5);ponta(21,0,16,0);ponta(30,4,14,.5);E(12+s,35,5,4,r);E(31-s,35,5,4,r);E(22,24,16,11,r);E(7,26+s,5,6,r);E(37,26-s,5,6,r);R('#121833',14,22,16,6);R('#8ff0ff',16,23,4,3);R('#8ff0ff',25,23,4,3);R('#fff',16,23,2,1);R('#fff',25,23,2,1)})})}
function brasa(f,ira){return memo('br'+f+ira,function(){return pix(36,42,function(E,R){var s=[0,2,-1,1][f],a=['#ffd76a','#f08a24','#b8340f'];E(18+s,11,4,8,a);E(11-s,16,3,7,a);E(25+s/2,15,3,7,a);E(18,25,12,12,a);E(18,27,9,9,['#fff3b0','#ffc14a','#f08a24']);R('#3a0f08',11,23,5,5);R('#3a0f08',21,23,5,5);R(ira?'#fff':'#ff5a2a',13,24,2,2);R(ira?'#fff':'#ff5a2a',22,24,2,2);R('#3a0f08',ira?13:15,31,ira?11:7,ira?4:2);if(ira){R('#fff3b0',14,31,2,1);R('#fff3b0',20,31,2,1)}},'#5a1408')})}
function alma(f){return memo('am'+f,function(){return pix(34,40,function(E,R){var c=['#f4fbff','#b8d4f0','#7a98c8'];E(17,15,11,11,c);R(c[1],6,15,23,14);R(c[0],7,15,3,12);R(c[2],26,16,3,13);for(var n=0;n<4;n++)R(n%2?c[1]:c[2],6+n*6,28,5,5+((n+f)%2)*3);R('#22305a',11,13,4,6);R('#22305a',20,13,4,6);R('#8ff0ff',12,14,2,2);R('#8ff0ff',21,14,2,2);E(17.5,23,2,2,'#22305a')},'#2a3a66')})}
/* rainha: corpo de 96x72 pontos, oito pernas que alternam */
function rainha(f,ira){return memo('ra'+f+ira,function(){return pix(104,78,function(E,R,L){var p=['#8d6ab0','#54386f','#2e1e42'],b=['#b48ad8','#6f4a96','#3e2760'],s=[0,3,0,-3][f];
for(var n=0;n<4;n++){var y=40+n*4,d=n%2?s:-s,h=10+n*9+d;[[-1,46],[1,58]].forEach(function(q){var x=q[1],j=x+q[0]*(22+n*3),py=y-20+n*5+d/2;L(p[2],x,y+1,j,py+1,4);L(p[1],x,y,j,py,3);L(p[2],j,py,j+q[0]*(8+n),y+h*.55+10,3);L(b[1],j,py,j+q[0]*(8+n),y+h*.55+8,2);R(b[0],j,py-1,3,2)})}
E(52,22,24,19,p);E(52,20,19,14,b);[[44,10],[60,10],[38,20],[66,20],[52,16],[46,27],[58,27]].forEach(function(q,n){E(q[0],q[1],3.4,2.8,n===4?'#ffd76a':'#e05a7a')});E(52,42,15,11,p);E(52,54,13,10,b);
/* coroa de espinhos */[[42,43],[47,40],[52,38],[57,40],[62,43]].forEach(function(q){R('#ffd23f',q[0]-1,q[1],3,6);R('#fff0a8',q[0]-1,q[1],1,4)});
var o=ira?'#ffef6a':'#ff3c4c';[[44,52,4],[56,52,4],[50,49,3],[41,57,2],[62,57,2],[49,56,2],[54,56,2]].forEach(function(q){R('#1a0a14',q[0]-1,q[1]-1,q[2]+2,q[2]+2);R(o,q[0],q[1],q[2],q[2]);R('#fff',q[0],q[1],1,1)});
var g=ira?3:0;E(46-g,64,3,4,p);E(58+g,64,3,4,p);L('#f4ead0',46-g,66,48-g/2,73,2);L('#f4ead0',58+g,66,55+g/2,73,2)},'#160c1c')})}
function guardiao(f,ira,esc){return memo('gu'+f+ira+esc,function(){return pix(92,92,function(E,R,L,p){var s=PASSO[f]*2,r=['#8a9ad6','#56669f','#2e3a68'],q=['#6f80bd','#44538a','#232d55'],c=ira?['#fff','#ff9ad8','#c03a98']:['#f0fbff','#7cc4ff','#2f66d8'];
function pt(x,y,h,w,i){for(var j=0;j<h;j++){var l=Math.min(w,j*.55+1);for(var a=-l;a<l;a++)p(x+a+i*(h-j)*.55,y+j,a<-l*.3?c[0]:a>l*.35?c[2]:c[1])}}
E(33+s,82,11,8,q);E(59-s,82,11,8,q);R(q[1],26+s,66,14,14);R(q[1],52-s,66,14,14);R(q[0],26+s,66,3,12);R(q[0],52-s,66,3,12);
pt(18,8,26,5,-.5);pt(28,2,26,5,-.2);pt(74,8,26,5,.5);pt(64,2,26,5,.2);E(46,48,27,23,r);E(18,40,13,12,r);E(74,40,13,12,r);
E(11,58+s,8,12,q);E(81,58-s,8,12,q);E(11,72+s,10,9,r);E(81,72-s,10,9,r);R(c[1],5,75+s,3,5);R(c[1],11,77+s,3,5);R(c[1],78,77-s,3,5);R(c[1],84,75-s,3,5);
E(46,24,13,11,r);R('#10152e',37,22,18,7);R(c[1],39,23,5,4);R(c[1],48,23,5,4);R(c[0],39,23,2,2);R(c[0],48,23,2,2);R(q[2],40,31,12,2);
/* núcleo */E(46,50,10,11,'#10152e');E(46,50,8,9,[c[0],c[1],c[2]]);R('#fff',42,45,3,4);L(q[2],28,40,36,52,1);L(q[2],62,38,56,46,1);L(q[2],34,62,40,68,1)},'#0e1228')})}
function capataz(f,ira,bate){return memo('ca'+f+ira+bate,function(){return pix(96,92,function(E,R,L){var s=PASSO[f]*2,o=['#fff8e4','#dcd2b4','#9a8c6c'],r=['#b8642e','#844018','#4f230c'],m=['#dfe6ee','#8f969c','#4c5258'];
/* pernas e botas */R(o[1],34+s,62,6,18);R(o[2],38+s,62,2,18);R(o[1],54-s,62,6,18);R(o[2],58-s,62,2,18);E(35+s,83,8,5,r);E(59-s,83,8,5,r);
/* colete rasgado e costelas */R(r[1],28,36,40,28);R(r[0],28,36,4,26);R(r[2],63,36,5,28);for(var n=0;n<5;n++)R(n%2?r[1]:'#1c1210',30+n*8,62,7,4);R('#1c1210',38,37,20,22);for(n=0;n<4;n++){R(o[1],39,39+n*5,18,3);R(o[0],39,39+n*5,18,1)}R(o[1],46,37,4,24);
E(26,40,8,7,m);E(70,40,8,7,m);
/* braço esquerdo com lampião */L(o[1],24,44,18,58,4);L(o[2],18,58,18,64,2);R('#4c5258',11,64,14,3);R(ira?'#ff5a2a':'#ffd76a',13,67,10,10);R('#fff3b0',15,69,4,5);R('#4c5258',11,77,14,3);
/* picareta */if(bate){L(o[1],70,44,80,58,4);L(r[0],62,70,90,50,3);L(m[1],82,38,92,62,5);L(m[0],82,38,91,60,2)}else{L(o[1],70,44,78,52,4);L(r[0],76,18,80,76,3);L(r[2],79,18,83,76,1);L(m[1],60,20,77,11,5);L(m[1],77,11,92,22,5);L(m[0],61,18,77,9,2)}
/* crânio e capacete */E(48,22,14,12,o);R(o[1],40,30,16,6);R('#1c1210',39,20,7,7);R('#1c1210',50,20,7,7);R(ira?'#ff3c1c':'#ffb02e',41,22,3,3);R(ira?'#ff3c1c':'#ffb02e',52,22,3,3);R('#1c1210',46,27,4,3);for(n=0;n<4;n++)R('#1c1210',41+n*4,32,1,4);E(48,13,16,8,['#ffe06a','#e0a020','#96600f']);R('#96600f',31,16,34,3);R('#ffe06a',31,16,34,1);R('#4c5258',43,7,10,8);R('#fffbe0',45,8,6,6)},'#150d0a')})}
function pilar(){return memo('pi',function(){return pix(32,56,function(E,R,L,p){for(var j=0;j<48;j++){var l=Math.min(9,j*.7+1);for(var a=-l;a<l;a++)p(16+a,4+j,a<-l*.3?'#ffd8f4':a>l*.3?'#8a2a78':'#e06ac0')}R('#fff',12,16,2,22);E(16,50,13,5,['#8a9ad6','#56669f','#2e3a68'])})})}
function olhaEsq(x){return P.x<x}
function morto(x,y){var c=corpses.filter(function(c){return c.x===x&&c.y===y})[0];return c?c.t:0}
function qual(x,y){for(var i=0;i<foes.length;i++)if(foes[i].x===x&&foes[i].y===y)return foes[i];return null}
var fr=frame;frame=function(k,a,d,f,x,y){
if(k==='ossada')return fr('esqueleto',a,d,f,x,y);/* mesmo traço dos esqueletos da superfície */
var M={fungo98:2,geodo98:2,brasa98:2,espirito:2,rainha98:2.3,guardiao98:2.2,capataz98:2.2,pilar98:2.2}[k];if(!M)return fr(k,a,d,f,x,y);
var e=a===7?null:qual(x,y),q=(clock*(k==='brasa98'||k==='rainha98'?9:6)|0)%4,ira=e&&e.ira?1:0,im=null,dy=0,al=1,esq=olhaEsq(x);
if(k==='fungo98')im=fungo(e&&e.mv===0?0:q,e&&e.carga>0?1:0);else if(k==='geodo98')im=geodo(q,e&&e.corre>0?1:0);else if(k==='brasa98'){im=brasa(q,e&&e.carga>0?1:0);dy=-10+Math.sin(clock*4+x)*4}else if(k==='espirito'){im=alma(q%2);dy=-8+Math.sin(clock*3+y)*5;al=.82}
else if(k==='rainha98'){im=rainha(e&&e.mv===0?0:q,ira);if(e&&e.alt)dy=-e.alt}else if(k==='guardiao98')im=guardiao(e&&e.mv===0?0:(clock*4|0)%4,ira,0);else if(k==='capataz98')im=capataz(e&&e.mv===0?0:q,ira,e&&e.bate>0?1:0);else{im=pilar();esq=0}
if(k==='capataz98')esq=!esq?0:1;X.save();
if(a===7){var t=morto(x,y);if(t>1.7)al*=Math.max(0,1-(t-1.7)/.7);X.globalAlpha=al;X.translate(x,y+24);var u=Math.min(1,t/.5);X.scale(1+u*.25,1-u*.6);por(im,0,0,M,esq);X.restore();return}
if(e&&clock-e.hurt<.13&&(clock*30|0)%2)al*=.45;X.globalAlpha*=al;if(e&&e.prep>0)X.translate(Math.sin(clock*60)*2.5,0);por(im,x,y+24+dy,M,esq);X.restore()};

/* ---------- golpes, projéteis e áreas ---------- */
var PROJ=[],AREA=[],NUV=[],TEIA_T=0,TREME=0,INTRO=0,CART=null,FIM=0;
function dano(n,x,y){if(P.hp<=0||INTRO>0)return;/* proteção: oficina99.js */P.hp-=n;levantar();beep(90,.2,'sawtooth');burst(P.x,P.y,'#c33');if(n>8)TREME=Math.max(TREME,.25)}
function area(x,y,r,t,n,cor,fim,poca){AREA.push({x:x,y:y,r:r,t:t,tt:t,n:n,cor:cor,fim:fim,poca:poca})}
function tiro(x,y,g,v,k,n,cor){PROJ.push({x:x,y:y,vx:Math.cos(g)*v,vy:Math.sin(g)*v,k:k,n:n,t:3,cor:cor})}
function perto(e){return Math.hypot(P.x-e.x,P.y-e.y)}
function anda(e,gx,gy,v,dt){var dx=gx-e.x,dy=gy-e.y,d=Math.hypot(dx,dy)||1,ox=e.x,oy=e.y;moveBody(e,dx/d*v*dt,dy/d*v*dt);e.mv=1;var m=Math.hypot(e.x-ox,e.y-oy);return m>v*dt*.3}
function visto(e){var d=perto(e);for(var q=30;q<d-20;q+=26){var i=((e.y+(P.y-e.y)*q/d)/T|0)*N+((e.x+(P.x-e.x)*q/d)/T|0);if(!passa(i))return false}return true}
/* rota até o jogador quando há parede no meio: refeita 2 vezes por segundo, uma para todos */
var ROTA=null,RT=0;function segue(e,v,dt){if(!ROTA||RT<0){ROTA=HORDAS97._.campo(tileOf(P));RT=.5}var t=tileOf(e),m=ROTA[t],j=-1;[1,-1,N,-N].forEach(function(d){var k=t+d;if(ROTA[k]<m&&passa(k)){m=ROTA[k];j=k}});if(j<0)return;
var gx=(j%N+.5)*T,gy=((j/N|0)+.5)*T;if(!anda(e,gx,gy,v,dt)){/* quina: alinha no eixo mais torto primeiro */var cx=(t%N+.5)*T,cy=((t/N|0)+.5)*T;if(!anda(e,cx,cy,v,dt)){var d=Math.hypot(gx-e.x,gy-e.y)||1;if((e.par=(e.par||0)+dt)>.6&&passa(j)){e.x+=(gx-e.x)/d*v*dt;e.y+=(gy-e.y)/d*v*dt;if(e.par>1.4)e.par=0}}}}
function vai(e,v,dt){if(visto(e)){if(!anda(e,P.x,P.y,v,dt))segue(e,v,dt)}else segue(e,v,dt)}

/* ---------- criaturas ---------- */
function comum(e,dt){var K=KIND[e.k],d=perto(e),v=K[1];e.c-=dt;e.mv=0;if(INTRO>0||d>(e.sala?470:400)&&!e.viu){e.w=(e.w||0)+dt*.5;if(e.sala||MEUS[e.k])moveBody(e,Math.cos(e.w)*18*dt,Math.sin(e.w)*18*dt);return}
if(!e.viu&&!visto(e)&&d>220)return;e.viu=1;
if(e.k==='fungo98'){if(e.carga>0){e.carga-=dt;if(e.carga<=0){NUV.push({x:e.x,y:e.y,r:96,t:3.2});beep(200,.3,'triangle',.07);e.c=3.4}return}if(d<84&&e.c<0){e.carga=.75;return}if(d>56)vai(e,v,dt);return}
if(e.k==='geodo98'){if(e.prep>0){e.prep-=dt;if(e.prep<=0){e.corre=.95;e.g=Math.atan2(P.y-e.y,P.x-e.x);e.deu=0;beep(110,.5,'sawtooth',.07)}return}
if(e.corre>0){e.corre-=dt;e.mv=1;var ox=e.x,oy=e.y;moveBody(e,Math.cos(e.g)*390*dt,Math.sin(e.g)*390*dt);if(Math.hypot(e.x-ox,e.y-oy)<390*dt*.3){e.corre=0;e.c=2.4;TREME=.15;burst(e.x,e.y,'#a8d4ff')}if(d<56&&!e.deu){e.deu=1;dano(K[2])}if(e.corre<=0)e.c=2.2;return}
if(d<300&&d>90&&e.c<0&&visto(e)){e.prep=.7;return}if(d>56)vai(e,v,dt);else if(e.c<0){e.c=1.4;dano(K[2]*.7)}return}
if(e.k==='brasa98'){if(e.carga>0){e.carga-=dt;if(e.carga<=0){tiro(e.x,e.y-14,Math.atan2(P.y-e.y+10,P.x-e.x),265,'fogo',K[2]);beep(420,.15,'sawtooth',.06);e.c=2.3}return}if(d<330&&e.c<0&&visto(e)){e.carga=.55;return}if(d<150){if(!anda(e,2*e.x-P.x,2*e.y-P.y,v,dt))anda(e,e.x+(P.y-e.y),e.y-(P.x-e.x),v,dt)}else if(d>260)vai(e,v,dt);return}
/* as de sempre, dentro da masmorra */if(d>50)vai(e,v,dt);else if(e.c<0){e.c=1.3;dano(K[2])}}

/* ---------- chefes ---------- */
function novo(k,x,y,o){var e={x:x,y:y,k:k,hp:KIND[k][0],max:KIND[k][0],c:1.5,w:Math.random()*6,d:0,hurt:-9};for(var q in o||{})e[q]=o[q];foes.push(e);return e}
function centroArena(){var a=W.info.arena;return[(a[0]+a[2]/2)*T,(a[1]+a[3]/2)*T]}
function livreArena(r){for(var n=0;n<40;n++){var a=W.info.arena,x=a[0]+1+Math.random()*(a[2]-2)|0,y=a[1]+2+Math.random()*(a[3]-4)|0;if(passa(C.id(x,y))&&Math.hypot((x+.5)*T-P.x,(y+.5)*T-P.y)>(r||180))return[(x+.5)*T,(y+.5)*T]}return centroArena()}
function chefe(){for(var i=0;i<foes.length;i++)if(foes[i].chefe)return foes[i];return null}
function vencido(){var c=C.S().ch[P.cv.k];return !!(c&&c.v&&!c.novo)}
function reforco(k,n){for(var i=0;i<n&&foes.length<9;i++){var p=livreArena(200);novo(k,p[0],p[1],{viu:1,cria:1});burst(p[0],p[1],'#b9a890')}}
function roda(e,dt){e.c-=dt;e.mv=0;var d=perto(e),f=e.hp/e.max,g=Math.atan2(P.y-e.y,P.x-e.x),K=KIND[e.k],rap=e.ira?1.35:1;if(e.bate>0)e.bate-=dt;
if(!e.ira&&f<.5){e.ira=1;TREME=.5;beep(75,.9,'sawtooth',.14);toast(NOME[e.k][0]+' está em fúria!');if(e.k==='rainha98')reforco('aranha',3);if(e.k==='capataz98')reforco('ossada',2)}
if(e.k==='rainha98'){
 if(e.salto>0){e.salto-=dt;var q=1-e.salto/.8;e.x+=(e.sx-e.x)*Math.min(1,dt*5);e.y+=(e.sy-e.y)*Math.min(1,dt*5);e.alt=Math.sin(Math.min(1,q)*3.14)*130;if(e.salto<=0){e.alt=0;e.x=e.sx;e.y=e.sy;solta(e);TREME=.35;e.c=1.5/rap}return}
 if(e.prep>0){e.prep-=dt;if(e.prep<=0){if(e.ac===1){for(var n=-1;n<=1;n++)tiro(e.x,e.y+10,g+n*.3,300,'teia',5);if(e.ira)for(n=-1;n<2;n+=2)tiro(e.x,e.y+10,g+n*.75,300,'teia',5);beep(520,.2,'triangle',.07);e.c=1.7/rap}else{var l=C.dentro(tileOf(P),W.info.arena)&&!preso(P.x,P.y)?[P.x,P.y]:livreArena(0);e.sx=l[0];e.sy=l[1];e.salto=.8;area(l[0],l[1],105,.8,19,'#e05a7a')}}return}
 if(e.c<0){if(d<75){e.c=1.1;dano(K[2]);return}e.ac=Math.random()<.5?1:2;e.prep=.55;return}if(d>70)vai(e,K[1]*rap,dt);return}
if(e.k==='guardiao98'){var pil=foes.filter(function(x){return x.k==='pilar98'}).length;e.esc=pil;
 /* aos 66% e 33% ergue pilares que o protegem */if((f<.66&&!e.p1||f<.33&&!e.p2)&&!pil){if(!e.p1)e.p1=1;else e.p2=1;[[15.5,12.5],[25.5,12.5],[20.5,18.5]].slice(0,e.p2?3:2).forEach(function(p){novo('pilar98',p[0]*T,p[1]*T,{hurt:-9});burst(p[0]*T,p[1]*T,'#e06ac0')});e.esc=1;TREME=.4;beep(880,.6,'triangle',.1);toast('Quebre os pilares: eles protegem o Guardião!')}
 if(e.prep>0){e.prep-=dt;if(e.prep<=0){if(e.ac===1){for(var n=1;n<=6;n++)(function(n){var x=e.x+Math.cos(e.g)*n*78,y=e.y+Math.sin(e.g)*n*78;if(passa((y/T|0)*N+(x/T|0)))area(x,y,46,.28+n*.11,15,'#7cc4ff','cristal')})(n);e.c=1.8/rap}else{TREME=.5;burst(e.x,e.y,'#7cc4ff');e.c=1.9/rap}}return}
 if(e.c<0){if(d<150){e.ac=2;e.prep=.95;area(e.x,e.y,165,.95,20,'#7cc4ff')}else{e.ac=1;e.g=g;e.prep=.6;if(e.ira)for(n=0;n<3;n++){var a=g+2.1*(n+1);area(P.x+Math.cos(a)*110,P.y+Math.sin(a)*110,46,1.1,14,'#ff9ad8','cristal')}}return}if(d>80)vai(e,K[1]*rap,dt);return}
/* capataz */
if(e.corre>0){e.corre-=dt;e.mv=1;e.bate=.2;var ox=e.x,oy=e.y;moveBody(e,Math.cos(e.g)*430*dt,Math.sin(e.g)*430*dt);if(d<76&&!e.deu){e.deu=1;dano(19)}if(Math.hypot(e.x-ox,e.y-oy)<430*dt*.3)e.corre=0;if(e.corre<=0){e.c=1.6/rap;TREME=.2}return}
if(e.prep>0){e.prep-=dt;if(e.prep<=0){if(e.ac===1){e.corre=.85;e.deu=0;beep(95,.6,'sawtooth',.1)}else{var m=e.ira?4:2;for(n=0;n<m;n++){var bx=P.x+(n?Math.cos(n*2.1)*130:0),by=P.y+(n?Math.sin(n*2.1)*130:0);if(passa((by/T|0)*N+(bx/T|0)))area(bx,by,88,1.25+n*.12,18,'#ff8a3c','bomba')}beep(300,.2,'square',.06);e.c=2/rap}}return}
if(e.ira&&!CART&&(e.tc=(e.tc||0)-dt)<0){e.tc=7;var l=W.info.trilho[Math.abs(P.y/T-10.5)<Math.abs(P.y/T-17.5)?0:1];CART={y:(l[1]+.5)*T,x:l[0]*T-40,ate:(l[0]+l[2])*T+40,av:1.3,v:620};toast('Carrinho desgovernado: saia dos trilhos!');beep(900,.3,'square',.07)}
if(e.c<0){if(d<88){e.c=1.2;e.bate=.35;dano(K[2]);return}e.ac=Math.random()<.5?1:2;e.g=g;e.prep=e.ac===1?.75:.45;return}if(d>80)vai(e,K[1]*rap,dt)}
function comecaChefe(){var t=C.tema(),k=CHEFE[t],c=centroArena(),v=C.S().ch[P.cv.k],m=1+.15*Math.min(6,v&&v.v||0),e=novo(k,c[0],c[1]-3*T,{chefe:1,c:1.2});solta(e);e.hp=e.max=Math.round(KIND[k][0]*m);INTRO=2.6;FILA=[];C.titulo(NOME[k][0],NOME[k][1],1);TREME=.9;beep(60,1.4,'sawtooth',.16);setTimeout(function(){beep(48,1.2,'sawtooth',.14)},500);var g=C.id(20,22);setObj(g,{t:'portao98'});P.stats.chefes=P.stats.chefes||0}
function venceu(e){var s=C.S().ch,k=P.cv.k,a=s[k]||{v:0};s[k]={v:a.v+1,d:day()};P.stats.chefes=(P.stats.chefes||0)+1;foes.forEach(function(f){if(f!==e)f.hp=0});PROJ=[];AREA=[];NUV=[];CART=null;TREME=1;FIM=3.2;
for(var n=0;n<5;n++)burst(e.x+Math.random()*120-60,e.y+Math.random()*100-60,['#ffd23f','#fff','#ff8a3c'][n%3]);[392,523,659,784,1046].forEach(function(f,n){setTimeout(function(){beep(f,.3,'triangle',.1)},n*140)});
[20,21].forEach(function(y){var i=C.id(20,y+1);if(W.o[i]&&W.o[i].t==='portao98')setObj(i,null)});setObj(C.id(20,8),{t:'bau98',r:2});setObj(C.id(17,8),{t:'subida98',sai:1});[C.id(20,8),C.id(17,8)].forEach(function(i){if(tileOf(P)===i)P.y+=T*1.2});C.titulo('Chefe derrotado!',NOME[e.k][0]+' caiu. Abra o baú dourado');saveGame()}
C.preso=function(){return !!chefe()};
/* a alavanca só cede com a sala limpa */
C.guardada=function(i){var s=i%N<20?'w':'e';return foes.some(function(e){return e.sala===s&&e.hp>0})};
C.entrou=function(k){PROJ=[];AREA=[];NUV=[];CART=null;TEIA_T=0;INTRO=0;ROTA=null;FIM=0;if(!C.masm(k))return;var t=k%10,al=W.info.alas,venc=vencido(),g=C.id(20,23),g2=C.id(20,22);
/* a porta da arena nunca fica fechada de uma luta interrompida */if(W.o[g2])setObj(g2,null);if(C.alavancas()>1&&W.o[g])setObj(g,null);
if(!venc){var c=C.S().ch[k];for(var n in W.o)if(W.o[n].t==='subida98'&&W.o[n].sai||W.o[n].t==='bau98'&&W.o[n].r===2&&W.o[n].open)setObj(+n,null)}
[['h',3],['w',4],['e',4]].forEach(function(s){var a=al[s[0]],l=W.novo.filter(function(i){return C.dentro(i,a)&&passa(i)&&[1,-1,N,-N].every(function(d){return passa(i+d)})}),on=W.o[C.id(s[0]==='w'?5:35,28)];if(s[0]!=='h'&&on&&on.open||venc&&s[0]!=='h')return;for(var n=0;n<s[1]&&l.length;n++){var i=l.splice(Math.random()*l.length|0,1)[0];novo(sorteia(t),(i%N+.5)*T,((i/N|0)+.5)*T,{sala:s[0]})}})};
function espolio(e){if(e.cria)return;if(e.k==='fungo98'){recebe('cogumelo98',1);toast('Achou: Cogumelo luminoso')}else if(e.k==='geodo98'){var q=Math.random()<.45;recebe(q?'safira98':'cristal',1);toast('Achou: '+IT[q?'safira98':'cristal'])}else if(e.k==='brasa98'){q=Math.random()<.4;recebe(q?'rubi98':'pecas',1);toast('Achou: '+IT[q?'rubi98':'pecas'])}}
function efeitos(dt){TREME=Math.max(0,TREME-dt);TEIA_T-=dt;FIM=Math.max(0,FIM-dt);
PROJ=PROJ.filter(function(p){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t<0||!passa((p.y/T|0)*N+(p.x/T|0))){burst(p.x,p.y,p.k==='teia'?'#e8f0ea':p.cor||'#ff8a3c');return false}if(Math.hypot(P.x-p.x,P.y-6-p.y)<30){dano(p.n);if(p.k==='teia'){TEIA_T=2.2;toast('Preso na teia: você está lento')}if(p.k==='gelo'){if(TEIA_T<=0)toast('Gelado: você está lento');TEIA_T=1.6}return false}return true});
AREA=AREA.filter(function(a){if((a.t-=dt)>0)return true;if(Math.hypot((P.x-a.x),(P.y-a.y)*1.25)<a.r)dano(a.n);burst(a.x,a.y,a.cor);burst(a.x,a.y-10,'#fff');beep(a.fim==='bomba'?65:130,.3,a.fim==='bomba'?'sawtooth':'triangle',.09);if(a.fim==='bomba')TREME=Math.max(TREME,.25);if(a.fim==='cristal'||C.G.arte[a.fim])NUV.push({x:a.x,y:a.y,r:0,t:.5,cr:a.fim});if(a.poca)NUV.push({x:a.x,y:a.y,r:a.r*.8,t:a.poca,arte:'poca',n:4});return false});
NUV=NUV.filter(function(n){n.t-=dt;if(!n.cr&&Math.hypot(P.x-n.x,P.y-n.y)<n.r){n.d=(n.d||0)-dt;if(n.d<=0){n.d=.7;dano(n.n||3)}}return n.t>0});
if(CART){if(CART.av>0){CART.av-=dt}else{CART.x+=CART.v*dt;if(Math.abs(CART.x-P.x)<52&&Math.abs(CART.y-P.y)<40&&!CART.deu){CART.deu=1;dano(22);moveBody(P,0,P.y>CART.y?44:-44)}if(CART.x>CART.ate)CART=null}}}
var ue=updateEnemies;updateEnemies=function(dt){if(!C.nossa())return ue(dt);RT-=dt;var m=C.masm(P.cv.k);
if(!m){var antes=foes.slice(),meus=foes.filter(function(e){return MEUS[e.k]});foes=foes.filter(function(e){return !MEUS[e.k]});ue(dt);
/* quem nasce agora é da fauna desta caverna */foes.forEach(function(e){if(antes.indexOf(e)<0&&e.k!=='golem'&&!e.fauna){e.fauna=1;e.k=sorteia(C.tema());e.hp=e.max=KIND[e.k][0]}});
meus=meus.concat(foes.filter(function(e){return MEUS[e.k]}));foes=foes.filter(function(e){return !MEUS[e.k]});while(foes.length+meus.length>5&&meus.length&&!meus[meus.length-1].viu)meus.pop()}
else{meus=foes;foes=[];parts=parts.filter(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;return(p.l-=dt)>0})}
var resto=foes;foes=resto.concat(meus);if(INTRO>0)INTRO-=dt;meus.forEach(function(e){if(e.hp<=0)return;if(e.chefe){if(INTRO<=0)roda(e,dt)}else if(e.k!=='pilar98')comum(e,dt)});efeitos(dt);
var ven=null;foes=foes.filter(function(e){if(meus.indexOf(e)<0&&resto.indexOf(e)<0)return true;/* recém-criados */if(e.hp>0||resto.indexOf(e)>=0)return true;corpses.push({k:e.k,x:e.x,y:e.y,d:e.d||0,t:0});if(e.chefe)ven=e;else espolio(e);return false});
if(ven)venceu(ven);
/* entra na arena: começa a luta */if(m&&!vencido()&&!chefe()&&P.hp>0&&P.y<20.6*T&&C.dentro(tileOf(P),W.info.arena))comecaChefe()};
/* na apresentação a câmera vai até o chefe e volta */window.FOCO98=function(){var e=INTRO>0&&C.nossa()&&chefe();if(!e)return null;var q=Math.min(1,(2.6-INTRO)*2.2,INTRO*2.2);q=q*q*(3-2*q);return{x:P.x+(e.x-P.x)*q,y:P.y+(e.y+10-P.y)*q}};
/* teia deixa lento; na apresentação do chefe o jogador espera */
var up=updatePlayer;updatePlayer=function(dt){var n=C.nossa(),x=P.x,y=P.y;up(dt);if(P.cv&&!n)return;if(INTRO>0&&n){P.x=x;P.y=y}else if(TEIA_T>0){P.x=x+(P.x-x)*.45;P.y=y+(P.y-y)*.45}};
/* chefes não são empurrados e o escudo do Guardião segura os golpes */
var at=attack;attack=function(){if(!C.nossa())return at();if(INTRO>0)return;var l=foes.filter(function(e){return e.chefe||e.k==='pilar98'}).map(function(e){return[e,e.x,e.y,e.hp]});at();l.forEach(function(v){var e=v[0];e.x=v[1];e.y=v[2];if(e.esc&&e.hp<v[3]||e.alt>30&&e.hp<v[3]){e.hp=v[3];if(e.esc){beep(1200,.08,'triangle',.06);burst(e.x,e.y-30,'#e06ac0')}}if(e.hp<v[3])e.hurt=clock})};

/* ---------- o que se vê ---------- */
function disco(a){var q=1-a.t/a.tt;X.save();X.translate(a.x,a.y+14);X.scale(1,.8);X.globalAlpha=.24+.12*Math.sin(clock*18);X.fillStyle=a.cor;X.beginPath();X.arc(0,0,a.r,0,7);X.fill();X.globalAlpha=.5;X.beginPath();X.arc(0,0,a.r*q,0,7);X.fill();X.globalAlpha=.95;X.lineWidth=4;X.strokeStyle=a.cor;X.beginPath();X.arc(0,0,a.r,0,7);X.stroke();X.restore();
if(a.fim==='bomba'){var h=Math.max(0,1-q*2.4)*190,y=a.y+6-h;box(a.x-13,y-9,26,18,'#1c0e0c');box(a.x-11,y-7,22,14,'#c8342c');box(a.x-11,y-7,22,4,'#f0705a');box(a.x-3,y-7,6,14,'#e8d8b0');box(a.x+2,y-17,3,9,'#d8c49a');box(a.x,y-22,7,7,(clock*16|0)%2?'#fff3b0':'#ff8a3c')}}
/* golpes no chão e no ar: o mesmo desenho nas masmorras e nas arenas da superfície (lendas102.js) */
function golpes(list,L){
AREA.forEach(function(a){list.push({y:-1e4,fn:function(){disco(a)}});L.push([a.x,a.y,a.r*1.5,0])});
NUV.forEach(function(n){list.push({y:n.y+30,fn:function(){if(n.arte)return C.G.arte[n.arte](n);if(n.cr&&n.cr!=='cristal')return C.G.arte[n.cr](n);if(n.cr)return por(C.cristais(1),n.x,n.y+26,1.9,0,Math.min(1,n.t*3));for(var k=0;k<11;k++){var g=k*2.4+clock*.5,r=n.r*(.25+(k%4)*.23),s=(26+k%3*9)*Math.min(1,n.t);X.globalAlpha=.3*Math.min(1,n.t);X.drawImage(C.halo('#b6ff9a'),n.x+Math.cos(g)*r-s,n.y+Math.sin(g)*r*.8-s,s*2,s*2);box(n.x+Math.cos(g)*r,n.y+Math.sin(g)*r*.8,5,5,'#d8ffc0')}X.globalAlpha=1}})});
PROJ.forEach(function(p){L.push([p.x,p.y,110,p.k==='fogo'?.5:0]);list.push({y:p.y+40,fn:function(){if(C.G.arte['t_'+p.k])C.G.arte['t_'+p.k](p);else if(p.k==='fogo'){X.drawImage(C.halo('#ff8a3c'),p.x-30,p.y-30,60,60);box(p.x-10,p.y-8,20,16,'#5a1408');box(p.x-8,p.y-10,16,20,'#5a1408');box(p.x-8,p.y-8,16,16,'#f08a24');box(p.x-5,p.y-5,10,10,'#ffe08a')}else{X.save();X.translate(p.x,p.y);X.rotate(clock*6);X.strokeStyle='#1c2420';X.lineWidth=6;X.beginPath();for(var n=0;n<4;n++){X.moveTo(0,0);X.lineTo(Math.cos(n*1.57)*16,Math.sin(n*1.57)*16)}X.stroke();X.strokeStyle='#eef6f0';X.lineWidth=3;X.stroke();X.strokeRect(-7,-7,14,14);X.restore()}}})});
if(TEIA_T>0)list.push({y:P.y+22,fn:function(){X.strokeStyle='rgba(235,245,238,.8)';X.lineWidth=3;for(var n=0;n<3;n++){X.beginPath();X.ellipse(P.x,P.y+4+n*8,22,7,n%2?.25:-.25,0,7);X.stroke()}}})}
C.cena=function(list,L){golpes(list,L);
foes.forEach(function(e){if(e.chefe)L.push([e.x,e.y-20,e.ira?300:250,e.k==='capataz98'?.45:0]);else if(MEUS[e.k]||e.k==='espirito')L.push([e.x,e.y-6,e.k==='brasa98'?170:120,e.k==='brasa98'?.5:0]);else if(e.k==='pilar98')L.push([e.x,e.y,190,0]);
if(e.chefe&&e.esc)list.push({y:e.y+21,fn:function(){X.globalAlpha=.3+.1*Math.sin(clock*7);X.drawImage(C.halo('#e06ac0'),e.x-150,e.y-190,300,300);X.globalAlpha=1;X.strokeStyle='#ff9ad8';X.lineWidth=3;foes.forEach(function(f){if(f.k!=='pilar98')return;X.globalAlpha=.5;X.beginPath();X.moveTo(f.x,f.y-50);X.lineTo(e.x,e.y-50);X.stroke()});X.globalAlpha=1}})});
if(CART){if(CART.av>0)list.push({y:-1e4,fn:function(){X.globalAlpha=(clock*8|0)%2?.45:.15;box(CART.x,CART.y-30,CART.ate-CART.x,60,'#ff5a2a');X.globalAlpha=1}});else{L.push([CART.x,CART.y,160,.5]);list.push({y:CART.y+28,fn:function(){shadow(CART.x,CART.y+26,40);por(C.carrinho(),CART.x,CART.y+32+(clock*20|0)%2*2,2.4);if(CFG.part)parts.push({x:CART.x-30,y:CART.y+26,vx:-80,vy:-80-Math.random()*80,l:.3,c:'#ffd76a'})}})}}};
/* tremor leve da tela */
var dr=drawWorld;drawWorld=function(ts){var t=TREME>0&&CFG.part;if(!t)return dr(ts);X.save();X.translate(Math.sin(clock*71)*TREME*16,Math.cos(clock*57)*TREME*12);dr(ts);X.restore()};
var hud=drawHUD;drawHUD=function(){hud();if(!C.nossa()||UI||P.hp<=0)return;var e=chefe();if(!e||INTRO>0)return;barra(e,NOME[e.k][0],[.5])};
function barra(e,nome,marcas,sobe){X.save();if(sobe)X.translate(0,-sobe);var f=Math.max(0,e.hp/e.max);e.hv=e.hv==null?1:e.hv+(f-e.hv)*.08;box(560,104,800,72,'rgba(10,8,14,.86)');box(560,173,800,3,'#c9a86a');texto(nome+(e.ira?' · em fúria':''),960,136,30,e.ira?'#ff8a6a':'#ffe9b0','center',700);box(600,146,720,18,'#0b0f18');box(603,149,714*e.hv,12,'#fff0c0');box(603,149,714*f,12,e.esc?'#e06ac0':e.ira?'#ff5a2a':'#d8342c');marcas.forEach(function(m){box(602+714*m,146,3,18,'#0b0f18')});X.restore()}
C.G={arte:{},vai:vai,rota:function(dt){RT-=dt},area:area,tiro:tiro,anda:anda,novo:novo,golpes:golpes,efeitos:efeitos,lista:function(){return[AREA,PROJ,NUV]},barra:barra,dano:dano,treme:function(v){TREME=Math.max(TREME,v)},tremor:function(){return TREME},nuvem:function(n){NUV.push(n)},limpa:function(){PROJ=[];AREA=[];NUV=[];CART=null;TEIA_T=0;TREME=0;INTRO=0},n:function(){return PROJ.length+AREA.length+NUV.length}};
C._={sorteia:sorteia,chefe:chefe,NOME:NOME,intro:function(){return INTRO},zera:function(){INTRO=0},est:function(){return{p:PROJ.length,a:AREA.length,n:NUV.length,c:!!CART}},novo:novo};
})();
