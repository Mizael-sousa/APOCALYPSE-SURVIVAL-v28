/* ===== v85: saqueador (sprite "thief" do pacote) =====
   Ronda as ruínas e as casas abandonadas à noite, rouba comida e foge. Derrotado, devolve tudo. */
(function(){
KIND.saqueador=[45,115,5];var espera=14;
var fr=frame;frame=function(k,a,d,f,x,y){if(k!=='saqueador')return fr(k,a,d,f,x,y);
var esp=d===2||d<2&&P.x<x,c=a===7?corpses.filter(function(c){return c.x===x&&c.y===y})[0]:null,t=c?c.t:0,n=a===1||a===2?'ladrao_walk'+(clock*11|0)%8:'ladrao_idle'+(clock*6|0)%6;
X.save();if(a===7){if(c){if(c.m===undefined)c.m=esp;esp=c.m}var q=Math.min(1,t/.45);X.globalAlpha=1-Math.max(0,Math.min(1,(t-1.7)/.7));X.translate(x,y+20);X.rotate((esp?1:-1)*q*1.5);X.translate(-x,-y-20-q*12)}
else if(a===3)X.translate((esp?-1:1)*(f%2?6:2),0);atlas(n,x,y+26,2,esp);X.restore()};
function rouba(e){var l=P.inv.filter(function(s){return s&&(s.id==='comida'||s.id==='agua'||s.id==='madeira')}),s=l[Math.random()*l.length|0];if(!s)return;
e.leva={id:s.id,n:Math.min(s.n,2+(Math.random()*3|0))};take(s.id,e.leva.n);e.fuga=7;toast('O saqueador levou '+e.leva.n+' '+IT[s.id]+'!')}
var ue=updateEnemies;updateEnemies=function(dt){var pos=foes.filter(function(e){return e.fuga>0}).map(function(e){return[e,e.x,e.y]});pos.forEach(function(p){p[0].c=2});var h=P.hp;ue(dt);
pos.forEach(function(p){var e=p[0];if(foes.indexOf(e)<0)return;e.x=p[1];e.y=p[2];e.c=.5;e.fuga-=dt;var dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1,ox=e.x,oy=e.y;moveBody(e,dx/d*165*dt,dy/d*165*dt);if(Math.hypot(e.x-ox,e.y-oy)<.5)moveBody(e,-dy/d*165*dt,dx/d*165*dt);
if(e.fuga<=0||d>850){foes.splice(foes.indexOf(e),1);toast('O saqueador escapou')}});
if(P.cv)return;
if(P.hp<h)foes.forEach(function(e){if(e.k==='saqueador'&&!e.fuga&&e.c>1.1&&Math.hypot(e.x-P.x,e.y-P.y)<70)rouba(e)});
if((espera-=dt)>0)return;espera=16;if(!isNight()||foes.length>=9||foes.some(function(e){return e.k==='saqueador'}))return;
for(var t=0;t<8;t++){var g=Math.random()*6.28,x=P.x+Math.cos(g)*820,y=P.y+Math.sin(g)*820,r=region(x/T,y/T);if(r!=='Ruínas'&&r!=='Casas abandonadas')continue;if(x<128||y<128||x>(N-2)*T||y>(N-2)*T||blocked(x,y)||inside({x:x,y:y}))continue;foes.push({x:x,y:y,k:'saqueador',hp:45,c:1,w:0});return}};
var at=attack;attack=function(){var l=foes.filter(function(e){return e.k==='saqueador'&&e.hp>0});at();l.forEach(function(e){if(e.hp>0||e.pago)return;e.pago=1;var p={sucata:2,tecido:1};if(e.leva)p[e.leva.id]=(p[e.leva.id]||0)+e.leva.n;ganhou(p,'Recuperou: ')})};
})();
