/* ===== v88: PERSEGUIÇÃO E CORRIDA (veado, urso, javali e lobo) =====
   Estados em a.est: IDLE parado, WANDER andando, ALERT percebeu e encara, CHASE perseguindo, ATTACK golpe, RETURN desistiu, FLEE fugindo ferido.
   As pernas seguem a distância andada de verdade (PASSO), então o animal não desliza em nenhuma velocidade.
   Desenho e direção (8 lados): bichos89.js. */
var EST88={};
(function(){
/* ve: vê o jogador  enc: a que distância já encara  solta: desiste  al: tempo encarando  v: velocidade  ace: arranque (px/s²)  gira: curva (rad/s)
   alc: alcance do golpe  dano, pausa entre golpes, aviso.   O jogador anda a 200 e corre a 330: dá sempre para escapar. */
var C={urso:{ve:150,enc:230,solta:360,al:.8,v:150,ace:170,gira:2.6,alc:58,dano:8,pausa:2,msg:'O urso atacou!'},
javali:{ve:110,enc:180,solta:300,al:.45,v:185,ace:420,gira:2.2,alc:54,dano:5,pausa:2,msg:'O javali investiu!'},
veado:{ve:90,enc:170,solta:240,al:.6,v:175,ace:520,gira:5,alc:54,dano:4,pausa:1.5,msg:'O veado defendeu o território!'}};
/* px andados em um ciclo completo das pernas: [andando, correndo] */
var PASSO={urso:[50,118],javali:[46,88],veado:[58,132],lobo:[50,96]};
/* px/s passeando: menos que isto as pernas pareciam em câmera lenta */
var PASSEIO={urso:42,javali:48,veado:54,lobo:50};
function muda(a,e){if(a.est!==e){a.est=e;a.te=0}}
function vira(a,ang,max){var d=ang-a.ang;while(d>Math.PI)d-=6.28319;while(d<-Math.PI)d+=6.28319;a.ang+=Math.max(-max,Math.min(max,d))}
/* o corpo passa em linha reta de um ponto ao outro? (pedra em que já está encostado não conta) */
function reto(x0,y0,x1,y1){var d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/16),ja=naPedra(x0,y0);function dentro(p){return ja.indexOf(p)>=0}
for(var k=1;k<=n;k++){var x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;if(Math.hypot(P.x-x,P.y-y)<46)return true;if(preso(x,y)||!naPedra(x,y).every(dentro))return false}return true}
/* quadrados até o jogador. Na beirada de uma pedra o centro do quadrado é a própria pedra: começa pelo vizinho que dá para alcançar reto */
function rota(a){var t=tileOf(a),b=tileOf(P),l=passa(t)?[t]:[1,-1,N,-N,N+1,N-1,1-N,-1-N].map(function(d){return t+d}).filter(function(j){return passa(j)&&reto(a.x,a.y,(j%N+.5)*T,((j/N|0)+.5)*T)}),m=null;
l.forEach(function(j){var r=caminho(j,b);if(r&&r.length<26&&(!m||r.length<m.length-1))m=[j].concat(r)});return m}
/* v91: direção da perseguição. Caminho livre: direto. Obstáculo no meio: contorna pelo mapa (caminho(), people.js), mirando o ponto mais longe que já dá para alcançar reto.
   Recalcula poucas vezes por segundo. a.sem90: há quanto tempo não existe passagem até o jogador */
function desvio(a,ang,dt){if(!(a.ve90>clock)){a.ve90=clock+.12;a.livre90=!(a.nao90>clock)&&reto(a.x,a.y,P.x,P.y);if(a.livre90)a.r90=null;else{
if(!(a.cal90>clock)){a.cal90=clock+.5;a.r90=rota(a)}
if(a.r90){var n=a.r90.length,x,y;if(a.nao90>clock){/* raspando numa quina: segue de centro em centro dos quadrados */x=(a.r90[0]%N+.5)*T;y=((a.r90[0]/N|0)+.5)*T;n=0;if(n+1<a.r90.length&&Math.hypot(x-a.x,y-a.y)<10){n=1;x=(a.r90[1]%N+.5)*T;y=((a.r90[1]/N|0)+.5)*T}}
else while(n-->0){x=(a.r90[n]%N+.5)*T;y=((a.r90[n]/N|0)+.5)*T;if(!n||reto(a.x,a.y,x,y))break}a.r90=a.r90.slice(n);a.px90=x;a.py90=y}}}
if(a.livre90){a.sem90=0;return ang}if(!a.r90){a.sem90=(a.sem90||0)+dt;return ang}a.sem90=0;return Math.atan2(a.py90-a.y,a.px90-a.x)}
/* corre para o ângulo; se ainda assim encostar, contorna por um lado durante um instante */
function corre(a,ang,v,c,dt){if(a.ang===undefined)a.ang=ang;ang=desvio(a,ang,dt);var rota=!a.livre90&&a.r90;if(rota||a.livre90)a.lado88=0;if(a.lado88>0){a.lado88-=dt;ang+=a.giro88}vira(a,ang,rota?12*dt:c.gira*dt*(a.lado88>0?4:1));a.vr=Math.min(v,(a.vr||0)+c.ace*dt);
var ox=a.x,oy=a.y,p=a.vr*dt;moveBody(a,Math.cos(a.ang)*p,Math.sin(a.ang)*p);var m=Math.hypot(a.x-ox,a.y-oy);if(m<p*.45&&(a.livre90||rota)){/* raspou: endireita; se insistir, contorna pelo centro dos quadrados */
if(a.livre90)a.ang=Math.atan2(P.y-a.y,P.x-a.x);a.ve90=0;a.ras90=(a.ras90||0)+dt;if(a.ras90>.15){a.ras90=0;a.nao90=clock+.8;a.cal90=0}return m}if(m>p*.8)a.ras90=0;
if(m<p*.45&&!rota&&!(a.lado88>0)){
if(!(a.bat88>clock)){a.sen88=Math.random()<.5?1:-1;a.n88=0}a.n88++;if(a.n88>5){a.sen88*=-1;a.n88=1}a.bat88=clock+3;a.lado88=.15+a.n88*.15;a.giro88=a.sen88*1.55}return m}
/* passeia no ângulo a.w e muda de rumo quando encosta em algo */
function anda(a,v,dt){var ox=a.x,oy=a.y;moveBody(a,Math.cos(a.w)*v*dt,Math.sin(a.w)*v*dt);if(Math.hypot(a.x-ox,a.y-oy)<v*dt*.5)a.w+=1.2}
function lado(a,dx){if(Math.abs(dx)>.35)a.d=dx>0?1:-1}
var st=step;step=function(a,dt){var c=C[a.k];if(!c)return st(a,dt);
var dx=P.x-a.x,dy=P.y-a.y,d=Math.hypot(dx,dy)||1,salvo=sheltered()||P.hp<=0,ox=a.x,oy=a.y,v=AK[a.k][2],calmo=PASSEIO[a.k];
if(!a.est)a.est='IDLE';a.te=(a.te||0)+dt;a.hit=(a.hit||0)-dt;a.mad=(a.mad||0)-dt;a.calma=(a.calma||0)-dt;
if(a.k==='veado'&&a.hp>0&&a.hp<HPA.veado*.45&&!a.fugiu){a.fugiu=1;a.medo=4;a.mad=0;return}/* ferido, o veado foge (corrida em nucleo85.js) */
if(a.est==='FLEE')muda(a,'RETURN');
/* ferido (mad vindo de FERIR85) ataca na hora */
if(!salvo&&a.mad>0&&a.est!=='CHASE'&&a.est!=='ATTACK'){muda(a,'CHASE');a.vr=0;a.ang=Math.atan2(dy,dx)}
if(a.est==='CHASE'||a.est==='ATTACK'){if(salvo||a.mad<=0||d>c.solta||a.sem90>3){a.sem90=0;muda(a,'RETURN');a.mad=0;a.calma=3;a.vr=0;a.w=Math.atan2(-dy,-dx)+Math.random()*1.2-.6}
else a.mad=Math.max(a.mad,1.5)}
if(a.est==='CHASE'){if(d<c.alc-4){a.vr=Math.min(a.vr||0,c.v*.6);/* não recomeça do zero a cada passo do jogador */if(a.hit<=0){muda(a,'ATTACK');a.hit=c.pausa;P.hp-=c.dano;toast(c.msg);beep(AK[a.k][7],.25,'sawtooth',.08)}lado(a,dx)}
else{corre(a,Math.atan2(dy,dx),c.v,c,dt);lado(a,(a.x-ox)/Math.max(dt,.001)/60)}}
else if(a.est==='ATTACK'){if(a.te>.45)muda(a,'CHASE')}
else if(a.est==='ALERT'){lado(a,dx);if(salvo||d>c.enc+40){muda(a,'IDLE')}else if(d<c.ve&&a.te>c.al){muda(a,'CHASE');a.mad=3;a.vr=0;a.ang=Math.atan2(dy,dx);if(window.SOM85)SOM85.falar(a,1)}else if(d>=c.ve&&a.te>2.5){muda(a,'IDLE');a.calma=2}}
else{if(a.est==='RETURN'&&a.te>3)muda(a,'IDLE');
if(!salvo&&(d<c.ve||d<c.enc&&a.calma<=0)&&a.est!=='RETURN'){muda(a,'ALERT');lado(a,dx)}
else{if(a.est!=='RETURN'&&(a.t-=dt)<0){a.t=1+Math.random()*3;a.w=Math.random()<.5?null:Math.random()*6.28}
if(a.w!=null){var q=a.est==='RETURN'?Math.max(50,calmo*2):calmo;anda(a,q,dt);lado(a,(a.x-ox)/Math.max(dt,.001)/8)}
if(a.est!=='RETURN')a.est=a.w!=null&&(a.x!==ox||a.y!==oy)?'WANDER':'IDLE'}}
var m=Math.hypot(a.x-ox,a.y-oy);a.mv=m>.02;a.vel=m/Math.max(dt,.001)};

/* lobo: é um inimigo (foes); enemies.js entrega o movimento dele aqui. Vida, dano, velocidade e alcance de visão continuam os mesmos */
var L={ace:600,gira:6.5,al:.35};
EST88.lobo=function(e,dt,night){var ox=e.x,oy=e.y,s=KIND.lobo,dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,salvo=sheltered(),ve=night?520:260,v=s[1]*(night?1.2:1);
if(!e.est)e.est='WANDER';e.te=(e.te||0)+dt;e.calma=(e.calma||0)-dt;if(e.h0===undefined)e.h0=e.hp;
if(e.hp<e.h0&&!salvo&&e.est!=='CHASE'&&e.est!=='ATTACK'){muda(e,'CHASE');e.vr=0}e.h0=e.hp;
if((e.est==='CHASE'||e.est==='ATTACK')&&(salvo||d>ve*1.45||e.sem90>3)){e.sem90=0;muda(e,'RETURN');e.calma=3;e.vr=0;e.w=Math.atan2(-dy,-dx)}
if(e.est==='CHASE'){if(d<=50&&e.c<0){{muda(e,'ATTACK');e.c=1.2;P.hp-=s[2]*(night?1.3:1);beep(90,.2,'sawtooth');burst(P.x,P.y,'#c33')}}
else if(d<=44)e.vr=Math.min(e.vr||0,120);/* já encostou: espera sem perder o embalo */
else{var arco=d>130?Math.sin(clock*1.7+(e.fase88||(e.fase88=Math.random()*6)))*.38:0;/* chega em curva, não em linha reta */corre(e,Math.atan2(dy,dx)+arco,v,L,dt)}}
else if(e.est==='ATTACK'){if(e.te>.4)muda(e,'CHASE')}
else if(e.est==='ALERT'){if(salvo||d>ve*1.1)muda(e,'WANDER');else if(e.te>L.al){muda(e,'CHASE');e.vr=0;e.ang=Math.atan2(dy,dx);if(window.SOM85)SOM85.falar(e,1)}}
else if(e.est==='RETURN'){anda(e,70,dt);if(e.te>3)muda(e,'WANDER')}
else{if(!salvo&&d<ve&&e.calma<=0)muda(e,'ALERT');else{e.w+=dt*.65;anda(e,PASSEIO.lobo,dt)}}
BICHOS89.rumo(e,ox,oy,dt)};

/* ---------- desenho ---------- */
/* fase das pernas: soma a distância entre um desenho e o outro */
EST88.passo=function(a,k,corre){var m=a.lx===undefined?0:Math.hypot(a.x-a.lx,a.y-a.ly);a.lx=a.x;a.ly=a.y;if(m>40)m=0;a.pas=((a.pas||0)+m/PASSO[k][corre?1:0])%1;
/* poeira nas passadas: mais pesada no urso e no javali */
if(corre&&m>0&&CFG.part){var f=a.pas*2|0;if(f!==a.pe88){a.pe88=f;for(var n=0;n<(k==='urso'?4:k==='javali'?3:1);n++)parts.push({x:a.x+Math.random()*30-15,y:a.y+18,vx:Math.random()*50-25,vy:-50-Math.random()*40,l:.3,c:'#c9b48a'})}}
return Math.floor(a.pas*8)%8};
EST88.correndo=function(a){return a.medo>0||a.est==='CHASE'||a.est==='FLEE'};
EST88.C=C;EST88.PASSO=PASSO;
})();
