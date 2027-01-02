/* ===== VILAREJOS E BUNKERS ===== */
var BK=new Image(),VL=new Image();BK.src='sprites/bunker.png';VL.src='sprites/vila.png';
SOLID.entulho=SOLID.escotilha=SOLID.gerador=1;CVN.push('Bunker do Oeste','Bunker do Sul');
IT.colete='Colete tático';CAT.colete=6;DESC.colete='Reduz o dano recebido, só por estar na mochila.';
var BKP={saida:'A: subir',cristal:'A: abrir armário',rachada:'A: porta blindada',cofre:'A: abrir caixa militar',chavec:'A: pegar chave',gerador:'A: ligar gerador'};
var bIcon=icon;icon=function(id,x,y,s){if(id!=='colete')return bIcon(id,x,y,s);X.drawImage(BK,336,16,48,48,x,y,s,s)};
function loot(l){for(var k in l)P.over[k]=(P.over[k]||0)+l[k];toast('Achou: '+Object.keys(l).map(function(k){return l[k]+' '+IT[k]}).join(', '));beep(700,.2)}
var bMake=makeCave;makeCave=function(k){if(k<3)return bMake(k);var g=[],o={},floor=[];for(var i=0;i<N*N;i++)g[i]=1;
[[17,14,23,18],[20,11,20,13],[14,7,26,10],[13,9,13,9],[8,7,12,11],[27,9,27,9],[28,7,32,11],[20,6,20,6],[18,3,22,5]].forEach(function(r){for(var y=r[1];y<=r[3];y++)for(var x=r[0];x<=r[2];x++){g[y*N+x]=2;floor.push(y*N+x)}});
function put(x,y,t){o[y*N+x]={t:t}}
put(20,16,'saida');put(9,8,'gerador');put(31,8,'chavec');put(20,6,'rachada');put(20,3,'cofre');[[15,7],[25,7],[8,11],[32,11],[k===3?18:22,3]].forEach(function(p){put(p[0],p[1],'cristal')});
return{seed:surf.seed,diff:{},seen:{},g:g,o:o,sp:floor.filter(function(i){return !o[i]&&(i/N|0)<12})}};
var bInt=interact;interact=function(){var i=front(),o=W.o[i];
if(!P.cv){var j=P.bunk.indexOf(i);if(o&&o.t==='escotilha'&&j>=0&&P.sit==null)return enter(3+j);
if(o&&o.t==='entulho'){setObj(i,null);act(4);burst(i%N*T+32,(i/N|0)*T+32,'#b9a890');return loot(i%3?{madeira:4,pedra:3}:{comida:3,madeira:2})}return bInt()}
if(P.cv.k<3||!o)return bInt();
if(o.t==='cristal'){setObj(i,null);return loot([{ferro:4},{curativo:3},{comida:5},{agua:4}][i%4])}
if(o.t==='gerador'){if(o.open)return toast('O gerador já está ligado');o.open=true;setObj(i,o);beep(70,1,'sawtooth',.2);return toast('Energia restaurada: a porta blindada pode abrir')}
if(o.t==='rachada'){if(!Object.keys(W.o).some(function(k){return W.o[k].t==='gerador'&&W.o[k].open}))return toast('Sem energia. Ligue o gerador na sala oeste.');setObj(i,null);beep(120,.6,'square');return toast('Porta blindada aberta')}
if(o.t==='cofre'){if(o.open)return toast('Caixa vazia');if(!count('chave'))return toast('Trancada. A chave está na sala leste.');take('chave',1);o.open=true;setObj(i,o);loot(count('colete')||P.over.colete?{ferro:10,curativo:5}:{colete:1,ferro:6});return saveGame()}
bInt()};
var bSpawn=0;
var bEn=updateEnemies;updateEnemies=function(dt){if(!P.cv||P.cv.k<3)return bEn(dt);if(window.BIO105&&BIO105.em())return BIO105.inimigos(dt);
if((bSpawn-=dt)<0&&foes.length<4){bSpawn=8;var i=W.sp[Math.random()*W.sp.length|0],x=(i%N+.5)*T,y=((i/N|0)+.5)*T,k=Math.random()<.6?'zumbi':'rapido';if(Math.hypot(x-P.x,y-P.y)>400)foes.push({x:x,y:y,k:k,hp:KIND[k][0],c:1,w:0})}
foes=foes.filter(function(e){var dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,K=KIND[e.k];e.c-=dt;if(d<360){if(d>50)moveBody(e,dx/d*K[1]*dt,dy/d*K[1]*dt);else if(e.c<0){e.c=1.3;P.hp-=K[2];beep(90,.2,'sawtooth')}}if(e.hp<=0)corpses.push({k:e.k,x:e.x,y:e.y,d:e.d||0,t:0});return e.hp>0});
parts=parts.filter(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;return(p.l-=dt)>0})};
/* vilarejos: casas quebradas, entulho e a escotilha do bunker */
function village(t){var spots=[];for(var y=28;y<N-8;y+=3)for(var x=8;x<N-9;x+=3)if(freeArea(x,y,6,4))spots.push([x,y]);
spots.sort(function(a,b){return Math.hypot(a[0]-t[0],a[1]-t[1])-Math.hypot(b[0]-t[0],b[1]-t[1])});var s=spots[0];if(!s)return;var x=s[0],y=s[1];clear(x,y,6,4);
function set(a,b,k){setObj((y+b)*N+x+a,{t:k})}
[[-6,-4],[2,-4],[-6,1]].forEach(function(h){for(var a=0;a<5;a++){set(h[0]+a,h[1],'ruina');if(a===0||a===4){set(h[0]+a,h[1]+1,'ruina');if(a===0)set(h[0],h[1]+2,'ruina')}}set(h[0]+2,h[1]+1,'entulho')});
set(3,2,'entulho');set(5,3,'entulho');set(0,1,'escotilha');P.bunk.push((y+1)*N+x);P.villages.push(s)}
var bMig=migrate;migrate=function(){bMig();if(P.bunk)return;P.bunk=[];P.villages=[];village([26,80]);village([78,54])};
var bUpd=updatePlayer;updatePlayer=function(dt){var h=P.hp;bUpd(dt);if(count('colete')&&h-P.hp>=3)P.hp+=(h-P.hp)*.4;
if(!P.cv&&P.villages.some(function(v){var near=Math.hypot(P.x/T-v[0],P.y/T-v[1])<7;if(near&&!v[2]){v[2]=1;toast('Vilarejo destruído: há uma escotilha aqui');return true}return false}))saveGame(true)};
var vOk=false;var bDraw=drawWorld;drawWorld=function(ts){if(!vOk&&pdOk&&VL.complete&&VL.width){var a=IMG.cenario,n=document.createElement('canvas');n.width=(OBJ.length+2)*48;n.height=64;var c=n.getContext('2d');c.drawImage(a,0,0);c.drawImage(VL,OBJ.length*48,0);OBJ.push('entulho','escotilha');IMG.cenario=n;vOk=true}
if(!P.cv||P.cv.k<3)return bDraw(ts);var keep=CV;CV=BK;try{bDraw(ts)}finally{CV=keep}};
var bPr=prompt_;prompt_=function(){var o=W.o[front()];return o&&o.t==='escotilha'?'A: descer ao bunker':o&&o.t==='entulho'?'A: vasculhar entulho':bPr()};
