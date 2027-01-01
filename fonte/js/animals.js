/* ===== ANIMAIS ===== */
var AN=new Image(),HS=new Image();AN.src='sprites/animais.png';HS.src='sprites/abrigos.png';
var AK={galinha:['Galinha',0,45,64,'comida',1,1440,900],vaca:['Vaca',1,35,100,'comida',3,2160,160],cao:['Cão',2,150,56,null,0,0,420],coelho:['Coelho',3,170,44,null,0,0,1200],veado:['Veado',4,150,76,null,0,0,300],ave:['Ave',5,190,40,null,0,0,2200],porco:['Porco',6,40,92,null,0,0,250],ovelha:['Ovelha',7,40,96,null,0,0,520]};
var wild=[],wildT=0,dogT=0;
BUILD.galinheiro=['Galinheiro (com 1 galinha)',{madeira:10,comida:2}];BUILD.curral=['Curral (com 1 vaca)',{madeira:16,pedra:4,comida:4}];SOLID.galinheiro=SOLID.curral=1;
var hsOk=false;function composeA(){if(hsOk||!plOk||!HS.complete||!HS.width)return;var a=IMG.cenario,n=document.createElement('canvas');n.width=(OBJ.length+2)*48;n.height=64;var g=n.getContext('2d');g.drawImage(a,0,0);g.drawImage(HS,OBJ.length*48,0);OBJ.push('galinheiro','curral');IMG.cenario=n;hsOk=true}
function mk(k,x,y){return{k:k,x:x,y:y,d:1,w:0,t:0,fed:0,p:0}}
function spot(x,y){for(var r=1;r<6;r++)for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var px=x+b*T,py=y+a*T;if(!blocked(px,py)&&Math.hypot(px-P.x,py-P.y)>50)return{x:px,y:py}}return{x:x,y:y}}
var aPlace=place;place=function(){var k=placing,i=front();aPlace();var o=W.o[i];if(o&&o.t===k&&(k==='galinheiro'||k==='curral')){var p=spot(i%N*T+32,(i/N|0)*T+32),a=mk(k==='curral'?'vaca':'galinha',p.x,p.y);a.h=i;P.an.push(a)}};
var aMig=migrate;migrate=function(){aMig();if(!P.an){P.an=[];var p=spot(P.x+4*T,P.y+2*T);P.an.push(mk('cao',p.x,p.y))}wild=[]};
function near(){var fx=P.x+P.dx*44,fy=P.y+P.dy*44;return P.an.concat(wild).filter(function(a){return Math.hypot(a.x-fx,a.y-fy)<52})[0]}
function animalUse(a){var K=AK[a.k];
if(a.k==='cao'){if(!a.tame){if(!count('comida'))return toast('Cão sem dono: ofereça comida');take('comida',1);a.tame=1;saveGame();return toast('O cão agora segue você!')}a.stay=!a.stay;return toast(a.stay?'Cão: ficar':'Cão: seguir')}
if(!K[4])return toast(K[0]+' selvagem');
if(a.p&&G.time>=a.p){if(!give(K[4],K[5]))return;a.p=0;beep(700,.15);return toast((a.k==='vaca'?'Leite coletado':'Ovo coletado')+': +'+K[5]+' comida')}
if(G.time>=a.fed){if(!count('comida'))return toast('Precisa de comida para alimentar');take('comida',1);a.fed=G.time+K[6];a.p=G.time+K[6]*.75;return toast(K[0]+' alimentada')}
toast(K[0]+' satisfeita. Volte mais tarde')}
var aInt=interact;interact=function(){if(P.sit==null){var a=near();if(a){SOM85.falar(a,1);return animalUse(a)}}aInt()};
function step(a,dt){var K=AK[a.k],dx=P.x-a.x,dy=P.y-a.y,d=Math.hypot(dx,dy)||1,vx=0,vy=0,v=K[2];
if(a.k==='cao'&&a.tame&&!a.stay){if(d>900){var p=spot(P.x,P.y);a.x=p.x;a.y=p.y}else if(d>100){vx=dx/d*(d>300?330:200);vy=dy/d*(d>300?330:200)}}
else if((a.k==='coelho'||a.k==='ave')&&d<220){vx=-dx/d*v;vy=-dy/d*v}
else{if((a.t-=dt)<0){a.t=1+Math.random()*3;a.w=Math.random()<.5?null:Math.random()*6.28}if(a.w!=null){vx=Math.cos(a.w)*v*.25;vy=Math.sin(a.w)*v*.25}}
var ox=a.x,oy=a.y;if(a.k==='ave'&&d<220){a.x+=vx*dt;a.y+=vy*dt}else if(vx||vy)moveBody(a,vx*dt,vy*dt);if(Math.hypot(a.x-ox,a.y-oy)>.1)a.mvT=.25;else a.mvT=(a.mvT||0)-dt;a.mv=a.mvT>0;a.vel=Math.hypot(vx,vy);a.dT=(a.dT||0)-dt;if(Math.abs(vx)>2&&a.dT<=0){var nd=vx>0?1:-1;if(nd!==a.d){a.d=nd;a.dT=.3}}}
var aUpd=updatePlayer;updatePlayer=function(dt){aUpd(dt);
P.an=P.an.filter(function(a){return a.h===undefined||W.o[a.h]&&(W.o[a.h].t==='galinheiro'||W.o[a.h].t==='curral')});
P.an.concat(wild).forEach(function(a){if(Math.hypot(a.x-P.x,a.y-P.y)<1400)step(a,dt)});
if((wildT-=dt)<0){wildT=6;wild=wild.filter(function(a){return Math.hypot(a.x-P.x,a.y-P.y)<1600});nascer()}
if((dogT-=dt)<0){dogT=12;var c=P.an.filter(function(a){return a.k==='cao'&&a.tame})[0];if(c){if(foes.some(function(e){return Math.hypot(e.x-c.x,e.y-c.y)<600})){beep(320,.15,'square');toast('Au! O cão sente perigo')}else{for(var i in W.o){var o=W.o[i];if(o.t==='caixa'){var cx=i%N*T-c.x,cy=(i/N|0)*T-c.y;if(Math.hypot(cx,cy)<900){toast('O cão farejou algo: '+(Math.abs(cx)>Math.abs(cy)?(cx>0?'leste':'oeste'):(cy>0?'sul':'norte')));break}}}}}}};
function drawAnimal(a){var K=AK[a.k],s=K[3],p=((clock*(a.mv?(a.vel>60?8:4):2)+K[1])|0)%2,f=a.k==='ovelha'&&a.mv?p*3:(a.mv?2:0)+p;shadow(a.x,a.y+18,s*.3);X.save();X.translate(Math.round(a.x),Math.round(a.y+22-s));if(a.d<0)X.scale(-1,1);X.drawImage(AN,(K[1]*4+f)*32,0,32,32,-s/2,0,s,s);X.restore();
if(a.p&&G.time>=a.p)text('!',a.x,a.y-s+20,30,'#ffd23f','center')}

/* ===== MENU DE CONSTRUÇÃO ===== */
var TABS=[['Estruturas',['parede','paredep','porta','janela','janelap','cerca','fundacao','piso','pisop','escada','abrigo']],['Móveis',['cama','cadeira','cadeirap','bau','bancada','fogueira','placa']],['Fazenda',['estufa','reserv','galinheiro','curral']],['Demolir',['demolir']]];
function panelW(x,y,w,h){box(x,y,w,h,'#3b1f10');box(x+6,y+6,w-12,h-12,'#c8792f');box(x+14,y+14,w-28,h-28,'#7a3f16');box(x+20,y+20,w-40,h-40,'#f3d08a')}
function ink(s,x,y,z,c,al){text(s,x,y,z,c||'#4a2410',al)}
function thumb(k,x,y,w){if(FLOOR[k]!==undefined)return X.drawImage(IMG.chao,FLOOR[k]*32,0,32,32,x,y+w*.17,w,w);var n=OBJ.indexOf(k);if(n>=0)return X.drawImage(IMG.cenario,n*48,0,48,64,x,y,w,w*4/3);ink(k==='demolir'?'✖':'▦',x+w/2,y+w,w*.8,'#a8321e','center')}
