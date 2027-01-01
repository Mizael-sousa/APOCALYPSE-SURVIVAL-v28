/* ===== ETAPA 2: recursos e inimigos ===== */
(function(){
/* cama dentro das casas construídas */
var s0=sleep;sleep=function(){if(!P.cv||P.cv.k<100)return s0();var hr=G.time%1440;if(hr>=360&&hr<1080)return toast('Só é possível dormir a partir das 18:00');
open_('Cama',[{label:'Dormir',fn:function(){close_();G.time=(Math.floor(G.time/1440)+(hr<360?0:1))*1440+360;P.en=100;P.hp=Math.min(100,P.hp+30);P.food=Math.max(0,P.food-15);P.water=Math.max(0,P.water-15);P.stats.sono=(P.stats.sono||0)+1;saveGame();toast('Você dormiu até o amanhecer')}},{label:'Cancelar',fn:close_}],'Dormir até o amanhecer?')};
/* recursos: nome, categoria, cor, descrição */
var R={fibra:['Fibra',1,'#8fbf4a','Vem dos arbustos. Vira tecido.'],tecido:['Tecido',1,'#d9c9a3','Para camas e armadura.'],couro:['Couro',1,'#9a5b32','Cai de lobos. Para armadura.'],sucata:['Sucata',1,'#8d969e','De entulho, caixas e inimigos.'],vidro:['Vidro',1,'#9fe3f2','Para luminárias e componentes.'],pecas:['Peças mecânicas',1,'#c9a227','Para fogões e componentes.'],componentes:['Componentes eletrônicos',1,'#3fae6a','Para luminárias e o bunker.'],armadura:['Armadura de couro',6,'#7a4522','Na mochila, reduz 30% do dano.']};
for(var k in R){IT[k]=R[k][0];CAT[k]=R[k][1];DESC[k]=R[k][3]}
REC.push(['tecido',{fibra:3}],['vidro',{pedra:3,madeira:1}],['pecas',{sucata:3}],['componentes',{pecas:2,vidro:1}],['armadura',{couro:4,tecido:3}]);
var ic=icon;icon=function(id,x,y,s){var r=R[id];if(!r)return ic(id,x,y,s);var u=s/16;box(x+2*u,y+3*u,12*u,11*u,'#24160f');box(x+3*u,y+4*u,10*u,9*u,r[2]);box(x+3*u,y+4*u,10*u,2*u,'rgba(255,255,255,.35)');text(r[0][0],x+8*u,y+11.5*u,6*u,'#24160f','center')};
BUILD.cama2[1].tecido=3;BUILD.luminaria[1].vidro=2;BUILD.luminaria[1].componentes=1;BUILD.fogao[1].pecas=2;BUILD.reforcada[1].sucata=8;BUILD.bunkercasa[1].componentes=3;
/* coleta */
function ganha(l){var t=[];for(var k in l)if(recebe(k,l[k]))t.push(l[k]+' '+IT[k]);if(t.length)toast('Achou: '+t.join(', '))}
var it=interact;interact=function(){var o=!P.cv&&!placing&&W.o[mira()],t=o&&o.t,i=o&&mira();it();if(t&&W.o[i]!==o){if(t==='arbusto')ganha({fibra:2});else if(t==='entulho')ganha({sucata:3,tecido:1});else if(t==='caixa')ganha({sucata:2,fibra:1})}};
var DROP={zumbi:{fibra:2},rapido:{sucata:1},lobo:{couro:2},noturno:{sucata:2},aranha:{fibra:3},slime:{vidro:1},esqueleto:{sucata:2},ossada:{sucata:2},espirito:{cristal:1},morcego:{couro:1},guerreiro:{pecas:1},vampiro:{componentes:1,tecido:1}};
var at=attack;attack=function(){var l=foes.map(function(e){return[e,e.hp]});at();l.forEach(function(p){var e=p[0];if(e.hp<p[1]){e.hurt=clock;if(e.hp<=0&&p[1]>0&&DROP[e.k])ganha(DROP[e.k])}})};
var up=updatePlayer;updatePlayer=function(dt){var h=P.hp;up(dt);if(count('armadura')&&h-P.hp>=3)P.hp+=(h-P.hp)*.3};
/* inimigos novos: vida, velocidade, dano */
var U={"esqueleto_idle": "sprites/etapa2/esqueleto_idle.png", "esqueleto_walk": "sprites/etapa2/esqueleto_walk.png", "esqueleto_atk": "sprites/etapa2/esqueleto_atk.png", "esqueleto_hurt": "sprites/etapa2/esqueleto_hurt.png", "esqueleto_die": "sprites/etapa2/esqueleto_die.png", "guerreiro_idle": "sprites/etapa2/guerreiro_idle.png", "guerreiro_walk": "sprites/etapa2/guerreiro_walk.png", "guerreiro_atk": "sprites/etapa2/guerreiro_atk.png", "guerreiro_hurt": "sprites/etapa2/guerreiro_hurt.png", "guerreiro_die": "sprites/etapa2/guerreiro_die.png", "vampiro_idle": "sprites/etapa2/vampiro_idle.png", "vampiro_walk": "sprites/etapa2/vampiro_walk.png", "vampiro_atk": "sprites/etapa2/vampiro_atk.png", "vampiro_hurt": "sprites/etapa2/vampiro_hurt.png", "vampiro_die": "sprites/etapa2/vampiro_die.png", "slime": "sprites/etapa2/slime.png"},F={};for(var k in U){F[k]=new Image();F[k].src=U[k]}
KIND.slime=[24,45,5];KIND.esqueleto=[50,65,9];KIND.guerreiro=[75,55,13];KIND.vampiro=[60,115,11];
var fr=frame;frame=function(sh,a,d,f,x,y){if(!KIND[sh]||!(sh==='slime'||F[sh+'_idle']))return fr(sh,a,d,f,x,y);
var img,n,i,w=32,row=0;if(sh==='slime'){img=F.slime;w=16;i=(clock*7|0)%6}else{var e=foes.find(function(e){return e.x===x&&e.y===y});
var an=a===7?'die':e&&clock-e.hurt<.3?'hurt':a===3?'atk':e&&Math.hypot(P.x-x,P.y-y)>500?'idle':'walk';img=F[sh+'_'+an];n=img.width/32;i=a===7?Math.min(n-1,f*n/5|0):(clock*10|0)%n}
if(!img||!img.width)return;var s=sh==='slime'?48:96;X.save();X.translate(Math.round(x),Math.round(y+24));if(d===2)X.scale(-1,1);X.drawImage(img,i*w,row,w,w,-s/2,-s*.92,s,s);X.restore()};
var wait=8,en=updateEnemies;updateEnemies=function(dt){en(dt);if(P.cv||(wait-=dt)>0)return;wait=18;if(foes.length>=4)return;var hr=G.time%1440,noite=hr<360||hr>=1140,k=noite?['esqueleto','guerreiro','vampiro'][Math.random()*3|0]:'slime';
var g=Math.random()*6.28,x=P.x+Math.cos(g)*700,y=P.y+Math.sin(g)*700;if(x>64&&y>64&&x<(N-1)*T&&y<(N-1)*T&&!blocked(x,y)&&!inside({x:x,y:y}))foes.push({x:x,y:y,k:k,hp:KIND[k][0],c:0,w:0})};
})();
