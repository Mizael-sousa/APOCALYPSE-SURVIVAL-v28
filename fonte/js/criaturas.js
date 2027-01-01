/* v46: minotauro, goblin-bomba e wendigo (MiniWorldSprites) */
(function(){
var S={"minotauro": "sprites/criaturas/minotauro.png", "bomba": "sprites/criaturas/bomba.png", "wendigo": "sprites/criaturas/wendigo.png"},F={};for(var k in S){F[k]=new Image();F[k].src=S[k]}
KIND.minotauro=[110,45,12];KIND.bomba=[20,135,0];KIND.wendigo=[85,100,10];
var DR={minotauro:['couro',3],bomba:['pecas',1],wendigo:['componentes',2]};
var fr=frame;frame=function(sh,a,d,f,x,y){if(!F[sh])return fr(sh,a,d,f,x,y);var img=F[sh];if(!img.width)return;
var e=foes.find(function(e){return e.x===x&&e.y===y}),dist=Math.hypot(P.x-x,P.y-y),row=d===1?1:d===0?0:2,n=sh==='bomba'?5:4,i=dist>500?0:(clock*7|0)%n,al=1,h=1;
if(a===7){if(sh==='bomba'){row=8;i=Math.min(3,f)}else{al=1-f/7;h=1-f/8;i=0}}
else if(e&&dist<70&&sh!=='bomba'){row=(d===1?1:d===0?0:2)+(sh==='wendigo'?4:3);i=(clock*10|0)%6}
if(a!==7&&e&&clock-e.hurt<.3)al=.5;
var s=sh==='bomba'?64:80;X.save();X.translate(Math.round(x),Math.round(y+28));if(d===2)X.scale(-1,1);X.globalAlpha=al;X.drawImage(img,i*16,row*16,16,16,-s/2,-s*h,s,s*h);X.restore()};
var at=attack;attack=function(){var l=foes.filter(function(e){return DR[e.k]&&e.hp>0});at();l.forEach(function(e){if(e.hp<e.last||e.last===undefined&&e.hp<KIND[e.k][0])e.hurt=clock;e.last=e.hp;if(e.hp<=0&&give(DR[e.k][0],DR[e.k][1]))toast('Achou: '+IT[DR[e.k][0]])})};
var wait=20,en=updateEnemies;updateEnemies=function(dt){en(dt);if(P.cv)return;var noite=isNight(),dia=Math.floor(G.time/1440);
foes=foes.filter(function(e){if(e.k==='wendigo'&&!noite)return false;if(!DR[e.k]||sheltered())return true;var dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
if(e.k==='minotauro'){e.cd=(e.cd||0)-dt;if(e.cd<0&&d>130&&d<380){e.cd=5;e.ch=.7;toast('O minotauro vai investir!')}if(e.ch>0){e.ch-=dt;if(d>50)moveBody(e,dx/d*240*dt,dy/d*240*dt)}}
if(e.k==='wendigo'&&d>120)e.hp=Math.min(KIND.wendigo[0],e.hp+3*dt);
if(e.k==='bomba'&&d<58){P.hp-=18;beep(70,.4,'sawtooth');burst(e.x,e.y,'#ffb020');corpses.push({k:'bomba',x:e.x,y:e.y,d:0,t:0});return false}return true});
if((wait-=dt)>0)return;wait=25;if(foes.length>=5||dia<1)return;var l=['bomba'];if(dia>=2)l.push('minotauro');if(noite)l.push('wendigo');
var k=l[Math.random()*l.length|0],g=Math.random()*6.28,x=P.x+Math.cos(g)*750,y=P.y+Math.sin(g)*750;if(x>64&&y>64&&x<(N-1)*T&&y<(N-1)*T&&!blocked(x,y)&&!inside({x:x,y:y}))foes.push({x:x,y:y,k:k,hp:KIND[k][0],c:0,w:0})};
})();

