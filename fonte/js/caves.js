/* ===== CAVERNAS ===== */
var CV=new Image(),surf=null;CV.src='sprites/cavernas.png';
KIND.aranha=[34,105,7];SOLID.caverna=SOLID.saida=SOLID.cristal=SOLID.rachada=SOLID.cofre=SOLID.chavec=1;
var CVI={cristal:2,chave:6,lanterna:7},CVN=['Caverna do Bosque','Gruta do Leste','Mina Funda'];
IT.cristal='Cristal';IT.chave='Chave do cofre';IT.lanterna='Lanterna de cristal';CAT.cristal=1;CAT.chave=CAT.lanterna=6;
DESC.cristal='Brilha nas cavernas. Serve para a lanterna.';DESC.chave='Abre o cofre de uma caverna.';DESC.lanterna='Aumenta muito a luz, só por estar na mochila.';
REC.push(['lanterna',{cristal:3,ferro:2}]);
var cIcon=icon;icon=function(id,x,y,s){if(CVI[id]===undefined)return cIcon(id,x,y,s);X.drawImage(CV,CVI[id]*48,16,48,48,x,y,s,s)};
var caOk=false;function composeC(){if(caOk||!muOk||!CV.complete||!CV.width)return;var a=IMG.cenario,n=document.createElement('canvas');n.width=(OBJ.length+1)*48;n.height=64;var g=n.getContext('2d');g.drawImage(a,0,0);g.drawImage(CV,0,0,48,64,OBJ.length*48,0,48,64);OBJ.push('caverna');IMG.cenario=n;caOk=true}
var cMig=migrate;migrate=function(){cMig();P.cdone=P.cdone||{};if(P.caves)return;P.caves=[];
[[40,30],[72,56],[16,52]].forEach(function(t){for(var r=0;r<10;r++)for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var x=t[0]+b,y=t[1]+a;if(freeArea(x,y,1,1)){clear(x,y,1,1);setObj(y*N+x,{t:'caverna'});P.caves.push(y*N+x);return void(r=a=b=99)}}})};
/* gera sempre o mesmo interior para a mesma partida */
function makeCave(k){var r=rng(surf.seed+977*(k+1)),g=[],floor=[];for(var i=0;i<N*N;i++)g[i]=1;
function dig(x,y){var i=y*N+x;if(g[i]===1){g[i]=2;floor.push(i)}}
var x=20,y=17;for(var s=0;s<260;s++){dig(x,y);dig(x+1,y);var d=r()*4|0;x=Math.max(5,Math.min(38,x+[1,-1,0,0][d]));y=Math.max(5,Math.min(19,y+[0,0,1,-1][d]))}
for(var a=15;a<20;a++)for(var b=18;b<23;b++)dig(b,a);
var o={},far=floor.filter(function(i){return Math.hypot(i%N-20,(i/N|0)-17)>5});
function take_(){return far.splice(r()*far.length|0,1)[0]}
o[16*N+20]={t:'saida'};for(var n=0;n<9&&far.length;n++)o[take_()]={t:n<5?'cristal':'pedra'};o[take_()]={t:'chavec'};
/* sala secreta a leste, atrás da parede rachada */
var best=floor.reduce(function(m,i){return i%N>m%N?i:m},floor[0]),bx=best%N,by=best/N|0;delete o[best];dig(bx+1,by);o[by*N+bx+1]={t:'rachada'};
for(var a=-1;a<=1;a++)for(var b=2;b<=4;b++)dig(bx+b,by+a);o[by*N+bx+4]={t:'cofre'};
return{seed:surf.seed,diff:{},seen:{},g:g,o:o,sp:floor.filter(function(i){return !o[i]})}}
function swapped(){HC=null;cam=null;foes=[];parts=[];corpses=[]}
var spawn=0;
function enter(k){surf=W;var back={x:P.x,y:P.y},c=makeCave(k);c.diff=JSON.parse(JSON.stringify(P.cdone[k]||{}));for(var i in c.diff){if(c.diff[i])c.o[i]=c.diff[i];else delete c.o[i]}
P.cv={k:k,back:back};W=c;swapped();P.x=20.5*T;P.y=17.5*T;P.dx=0;P.dy=-1;spawn=3;if(CVN[k]&&k>2)toast(CVN[k])}
function leave(){P.cdone[P.cv.k]=W.diff;var b=P.cv.back;W=surf;delete P.cv;swapped();P.x=b.x;P.y=b.y}
/* salvar dentro da caverna grava o mundo de fora, na entrada */
var cSave=saveGame;saveGame=function(auto){if(!P||!P.cv)return cSave(auto);var c=W,cv=P.cv,x=P.x,y=P.y;P.cdone[cv.k]=c.diff;W=surf;P.x=cv.back.x;P.y=cv.back.y;delete P.cv;var ok=cSave(auto);W=c;P.cv=cv;P.x=x;P.y=y;return ok};
var cStart=startPlay;startPlay=function(){if(P.cv)delete P.cv;cStart()};
var cInt=interact;interact=function(){var i=front(),o=W.o[i];
if(!P.cv){if(o&&o.t==='caverna'&&P.sit==null)return enter(Math.max(0,P.caves.indexOf(i)));return cInt()}
if(!o)return toast('Nada para interagir');var k=P.cv.k;
if(o.t==='saida')return leave();if(o.t==='pedra')return hit(i,o);
if(o.t==='cristal'){if(P.eq!=='picareta')return toast('Equipe uma picareta');hit(i,{t:'x',h:-9});if(give('cristal',2)){setObj(i,null);burst(i%N*T+32,(i/N|0)*T+32,'#9ef');beep(1100,.2)}return}
if(o.t==='rachada'){if(P.eq!=='picareta')return toast('A parede está rachada. Uma picareta quebra.');act(5);setObj(i,null);wear('picareta');beep(90,.4,'square');return toast('Passagem secreta!')}
if(o.t==='chavec'){if(give('chave',1)){setObj(i,null);toast('Você achou uma chave')}return}
if(o.t==='cofre'){if(o.open)return toast('Cofre vazio');if(!count('chave'))return toast('Trancado. A chave está nesta caverna.');take('chave',1);o.open=true;setObj(i,o);[['ferro',6+k*2],['curativo',3],['cristal',3]].forEach(function(l){var had=count(l[0]);give(l[0],l[1]);P.over[l[0]]=(P.over[l[0]]||0)+l[1]-(count(l[0])-had)});beep(880,.5);saveGame();return toast('Cofre aberto: ferro, curativos e cristais')}};
var cUpd=updatePlayer;updatePlayer=function(dt){if(!P.cv)return cUpd(dt);cool-=dt;atkT-=dt;var x=(held.right?1:0)-(held.left?1:0),y=(held.down?1:0)-(held.up?1:0),run=running&&P.en>1&&(x||y);
if(x||y){P.dx=x;P.dy=x?0:y;var l=Math.hypot(x,y),v=(run?330:200)*dt;moveBody(P,x/l*v,y/l*v)}
P.en=Math.max(0,Math.min(100,P.en+(run?-9:2)*dt));P.food=Math.max(0,P.food-.11*dt);P.water=Math.max(0,P.water-.16*dt);if(!P.food||!P.water)P.hp-=dt};
var cEn=updateEnemies;updateEnemies=function(dt){if(!P.cv)return cEn(dt);
if((spawn-=dt)<0&&foes.length<4){spawn=7;var i=W.sp[Math.random()*W.sp.length|0],x=(i%N+.5)*T,y=((i/N|0)+.5)*T;if(Math.hypot(x-P.x,y-P.y)>420)foes.push({x:x,y:y,k:'aranha',hp:34,c:1,w:0})}
foes=foes.filter(function(e){var dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.c-=dt;if(d<380){if(d>50)moveBody(e,dx/d*105*dt,dy/d*105*dt);else if(e.c<0){e.c=1.4;P.hp-=7;beep(90,.2,'sawtooth')}}if(e.hp<=0)corpses.push({k:e.k,x:e.x,y:e.y,d:e.d||0,t:0});return e.hp>0});
parts=parts.filter(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;return(p.l-=dt)>0})};
var cCheck=checkQuests;/* dentro de casa (k>=100) as missões continuam valendo; em cavernas só as entregas pendentes */
checkQuests=function(dt){if(!P.cv||P.cv.k>=100)cCheck(dt);else if(P.hp>0)deliver()};
var cDraw=drawWorld;drawWorld=function(ts){composeC();if(!P.cv)return cDraw(ts);if(window.BIO105&&BIO105.em())return BIO105.desenha(ts);var z=CFG.zoom||1.25,F=window.FOCO98&&FOCO98()||P,cx=Math.round(F.x-960/z),cy=Math.round(F.y-540/z),list=[],lights=[[P.x,P.y,count('lanterna')?430:P.eq==='tocha'?330:200,count('lanterna')||P.eq==='tocha'?.35:0]];
LUZES=lights;box(0,0,1920,1080,'#0c0912');X.save();X.scale(z,z);X.translate(-cx,-cy);
for(var y=Math.max(0,cy/T|0);y<(cy+1080/z)/T+1;y++)for(var x=Math.max(0,cx/T|0);x<(cx+1920/z)/T+1;x++){var i=y*N+x,o=W.o[i],wall=W.g[i]===1;if(!(window.tileCaverna&&tileCaverna(x,y,wall,lights)))X.drawImage(CV,(wall?(W.g[i+N]===2?3:2):(x*7+y*3)%2)*32,64,32,32,x*T,y*T,T,T);if(window.chaoCaverna)chaoCaverna(i,x,y,lights);if(o)list.push({y:o.t==='pedra'?y*T+38+(((typeof hsh==='function'?hsh(x,y):0)>>>8)%7)-3:o.t==='portao'?y*T+(o.open?8:36):y*T+60,o:o,x:x*T,oy:y*T})}
foes.forEach(function(e){var dx=P.x-e.x,dy=P.y-e.y;e.d=dirOf(dx,dy);list.push({y:e.y+20,e:e})});list.push({y:P.y+20,p:1});corpses.forEach(function(c){list.push({y:c.y-1e5,c:c})});
if(window.cenaCaverna)cenaCaverna(list,lights);
list.sort(function(a,b){return a.y-b.y}).forEach(function(q){if(q.fn)q.fn();else if(q.o){var t=q.o.t,n={gerador:0,saida:1,cristal:2,rachada:3,cofre:q.o.open?5:4,chavec:6}[t];if(window.objCaverna&&objCaverna(q));else if(n!==undefined)X.drawImage(CV,n*48,0,48,64,q.x-16,q.oy-64,96,128);else X.drawImage(IMG.cenario,OBJ.indexOf('pedra')*48,0,48,64,q.x-16,q.oy-64,96,128);if(t==='cristal'||t==='saida'||t==='chavec')lights.push([q.x+32,q.oy+32,t==='saida'?220:150,0])}
else if(q.e){shadow(q.e.x,q.e.y+20,22);frame(q.e.k,q.e.c>1.1?3:1,q.e.d,(clock*10|0)%6,q.e.x,q.e.y);if(!q.e.chefe)box(q.e.x-30,q.e.y-(q.e.k==='golem'?90:52),60*Math.max(0,q.e.hp)/(q.e.max||KIND[q.e.k][0]),6,'#e8504a')}
else if(q.c)frame(q.c.k,7,q.c.d,Math.min(5,q.c.t*9|0),q.c.x,q.c.y);
else desenhaJogador()});
parts.forEach(function(p){box(p.x,p.y,6,6,p.c)});X.restore();
escurece(window.ESCURO98&&ESCURO98()||'rgba(8,4,18,.93)',cx,cy,z)};
var cHud=drawHUD;drawHUD=function(){if(!P.cv)return cHud();panel(76,54,450,P.cv.k<100?214:252);[['vida',P.hp,'#e0504a'],['fome',P.food,'#e0a040'],['sede',P.water,'#48a8e0'],['energia',P.en,'#8ac850']].forEach(function(b,i){var y=68+i*48;icon(b[0],92,y,40);box(146,y+6,356,30,'#0a0f18');box(149,y+9,Math.max(0,b[1])*3.5,24,b[2]);text({vida:'Vida',fome:'Fome',sede:'Sede',energia:'Energia'}[b[0]]+' '+Math.ceil(b[1]),158,y+29,22)});if(CVN[P.cv.k]){panel(1480,54,364,66);texto(CVN[P.cv.k],1662,98,28,'#9ee8ff','center',330)};
var o=W.o[front()];if(o)dica(P.cv.k>2?BKP[o.t]||'':{saida:'A: sair da caverna',cristal:'A: minerar cristal',rachada:'A: quebrar parede rachada',cofre:'A: abrir cofre',chavec:'A: pegar chave',pedra:'A: minerar'}[o.t]||'');
for(var i=0;i<6;i++){var s=P.inv[i],x=525+i*146;panel(x,916,138,112,i===P.hot);if(s){icon(s.id,x+37,924,64);text('x'+s.n,x+126,1012,26,'#ffd23f','right')}}};
var cPr=prompt_;prompt_=function(){var o=W.o[front()];return o&&o.t==='caverna'?'A: entrar na caverna':cPr()};
