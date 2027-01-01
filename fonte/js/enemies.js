var foes=[],parts=[],spawnT=3;
var KIND={zumbi:[40,55,8],rapido:[30,130,6],noturno:[70,120,14],lobo:[35,150,9]};
function burst(x,y,c){if(CFG.part)for(var i=0;i<9;i++)parts.push({x:x,y:y,vx:Math.random()*240-120,vy:Math.random()*240-160,l:.5,c:c})}
/* corpo encostado em obstáculo ao nascer não conseguia sair do lugar: põe no ponto livre mais perto */
function preso(x,y){return[[-20,-20],[20,-20],[-20,20],[20,20]].some(function(c){return blocked(x+c[0],y+c[1],1)})}
function solta(e){if(!preso(e.x,e.y))return;for(var r=8;r<=160;r+=8)for(var n=0;n<16;n++){var x=e.x+Math.cos(n*.3927)*r,y=e.y+Math.sin(n*.3927)*r;if(!preso(x,y)&&!naPedra(x,y).length){e.x=x;e.y=y;return}}}
function updateEnemies(dt){spawnT-=dt;var night=isNight();
if(spawnT<0&&foes.length<(night?10:4)){spawnT=night?3:8;var a=Math.random()*6.28,x=P.x+Math.cos(a)*900,y=P.y+Math.sin(a)*900,ks=night?['noturno','rapido','zumbi']:['zumbi','zumbi','lobo','rapido'],k=ks[Math.random()*ks.length|0];
if(!blocked(x,y)&&!inside({x:x,y:y}))foes.push({x:x,y:y,k:k,hp:KIND[k][0],c:0,w:0})}
foes=foes.filter(e=>{if(!(e.solto>clock)){e.solto=clock+1;solta(e)}var s=KIND[e.k],dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.c-=dt;
if(e.k==='lobo')EST88.lobo(e,dt,night);else if(d<(night?520:260)&&!sheltered()){var v=s[1]*(night?1.2:1)*dt;if(d>50)moveBody(e,dx/d*v,dy/d*v);else if(e.c<0){e.c=1.2;P.hp-=s[2]*(night?1.3:1);beep(90,.2,'sawtooth');burst(P.x,P.y,'#c33')}}
else{e.w+=dt*.4;moveBody(e,Math.cos(e.w)*30*dt,Math.sin(e.w)*30*dt)}
if(e.hp<=0)corpses.push({k:e.k,x:e.x,y:e.y,d:e.d||0,g8:e.g8,t:0});return e.hp>0&&d<1600&&!(e.k==='noturno'&&!night)});
parts=parts.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;return(p.l-=dt)>0})}
function danoArma(){return{espada:35,lanca:25,machado:18,picareta:14}[P.eq]||8}
function attack(){if(cool>0)return;cool=.45;act(3);atkT=.2;beep(260,.07,'triangle');var dmg=danoArma(),reach=P.eq==='lanca'?130:90;
foes.forEach(e=>{var dx=e.x-P.x,dy=e.y-P.y;if(Math.hypot(dx,dy)<reach&&dx*P.dx+dy*P.dy>-20){e.hp-=dmg;burst(e.x,e.y,'#8b2');moveBody(e,P.dx*30,P.dy*30);if(e.hp<=0){P.stats.abates=(P.stats.abates||0)+1}if(e.hp<=0&&e.k==='lobo')give('comida',2)}})}
