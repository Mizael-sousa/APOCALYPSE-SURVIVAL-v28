/* ===== v89: LOBO, URSO, JAVALI E VEADO EM 8 DIREÇÕES =====
   Uma folha por animal: 4 blocos (andar, correr, parado, morte) de 8 linhas (direções) por 8 colunas (quadros), com uma linha vazia entre os blocos.
   Só desenho e direção. Movimento, visão, dano e estados continuam em animais88.js; território em fauna86.js; caça em nucleo85.js. */
var BICHOS89=(function(){
/* arquivo, largura e altura do quadro, linha dos pés, escala (a mesma de antes), meia largura da sombra */
var B={lobo:['wolf',62,64,55,1.45,0],urso:['bear',68,64,55,1.787,27],javali:['boar',70,61,51,1.174,20],veado:['stag',72,78,67,1.434,20]},
ANDA=0,CORRE=1,PARADO=2,MORTE=3,
N_=0,S_=1,O_=2,L_=3,NO=4,NE=5,SO=6,SE=7,/* ordem das linhas em cada bloco */
GIRO=[L_,SE,S_,SO,O_,NO,N_,NE],/* de 45 em 45 graus a partir do leste, no sentido do relógio */
OITAVO=Math.PI/4,QM=11,/* quadros de morte por segundo */DURA=10,SOME=.7;/* s que o corpo fica no chão e tempo para sumir */
function carrega(s){var F=new Image();F.onload=function(){/* decodifica já, para não engasgar quando o primeiro aparecer */var c=document.createElement('canvas');c.width=c.height=1;c.getContext('2d').drawImage(F,0,0,1,1,0,0,1,1)};F.src=s;return F}
B.lobo[6]=carrega('sprites/animais82/wolf.png');B.urso[6]=carrega('sprites/animais82/bear.png');B.javali[6]=carrega('sprites/animais82/boar.png');B.veado[6]=carrega('sprites/animais82/stag.png');
/* e.g8: direção atual, de 0 a 7 na ordem de GIRO. Só troca quando passa uns 7 graus da divisa, para não piscar entre duas */
function vira(e,dx,dy){var a=Math.atan2(dy,dx)/OITAVO;if(e.g8!==undefined){var d=a-e.g8;d-=Math.round(d/8)*8;if(Math.abs(d)<.65)return}e.g8=(Math.round(a)+8)%8}
/* chamada no fim do movimento (lobo: animais88.js; os outros: fauna86.js). Andando: direção do movimento. Parado: fica como estava,
   a não ser que encare ou morda o jogador. O empurrão de um golpe acontece fora daqui e por isso não vira o animal */
function rumo(e,ox,oy,dt){if(!B[e.k])return;var dx=e.x-ox,dy=e.y-oy;e.anda8=dx*dx+dy*dy>9*dt*dt;
/* corre8: só usa o desenho de corrida em velocidade de corrida; devagar, caminha */e.v8=(e.v8||0)+(Math.hypot(dx,dy)/Math.max(dt,.001)-(e.v8||0))*Math.min(1,dt*10);e.corre8=e.v8>(e.corre8?58:76);
if(e.est==='ALERT'||e.est==='ATTACK'||e.est==='CHASE'&&!e.anda8)vira(e,P.x-e.x,P.y-e.y);else if(e.anda8)vira(e,dx,dy)}
/* e: animal; t: segundos desde a morte, ou undefined se vivo; pe: distância do centro aos pés */
function pinta(e,t,pe){var s=B[e.k],F=s[6],w=s[1],h=s[2],E=s[4],b,q,g=e.g8===undefined?(e.d<0?3:1):e.g8,mx=Math.round(e.x),my=Math.round(e.y+pe),av;if(!F.width)return;
X.save();X.imageSmoothingEnabled=false;
if(t!==undefined){b=MORTE;q=Math.min(7,t*QM|0);/* uma vez só; fica no último quadro */X.globalAlpha*=Math.max(0,Math.min(1,(DURA-t)/SOME));
if(e.k==='lobo'){var c=Math.max(0,Math.min(1,(t-.25)/.5));X.fillStyle='#6e1018';X.beginPath();X.ellipse(mx,my-4,32*c,10*c,0,0,7);X.fill()}}
else{var cor=EST88.correndo(e)&&e.corre8;q=EST88.passo(e,e.k,cor&&e.anda8);if(e.est==='ATTACK'||e.est==='ALERT'){if(e.par8>clock)e.par8=clock}else if(e.anda8)e.par8=clock+.1;/* segura o passo por um instante, para não piscar ao raspar em obstáculo */
if(e.par8>clock)b=cor?CORRE:ANDA;else{b=PARADO;q=Math.max(0,(clock-(e.par8||0))*5|0)%8}
if(e.est==='ATTACK'){av=Math.sin(Math.min(1,e.te/.42)*3.14)*12;mx+=Math.cos(g*OITAVO)*av;my+=Math.sin(g*OITAVO)*av*.7}}/* avanço do golpe */
X.drawImage(F,q*w,(b*9+GIRO[g])*h,w,h,mx-w/2*E,my-s[3]*E,w*E,h*E);X.restore()}
function acha(l,x,y){for(var i=0;i<l.length;i++)if(l[i].k==='lobo'&&l[i].x===x&&l[i].y===y)return l[i];return null}
var fr=frame;frame=function(sh,a,dir,f,x,y){if(sh!=='lobo')return fr(sh,a,dir,f,x,y);var e=acha(a===7?corpses:foes,x,y);if(e)pinta(e,a===7?e.t:undefined,22)};
var da=drawAnimal;drawAnimal=function(a){if(!B[a.k])return da(a);if(a.morto===undefined)shadow(a.x,a.y+18,B[a.k][5]);pinta(a,a.morto,20)};
return{rumo:rumo,DURA:DURA,GIRO:GIRO,B:B}})();
