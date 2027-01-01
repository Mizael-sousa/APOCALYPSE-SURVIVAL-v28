/* ===== v86: TERRITÓRIOS DOS ANIMAIS SELVAGENS =====
Cada animal tem um território num habitat do próprio mapa (árvores, arbustos, água, região). P.fauna guarda a lista no save:
{k espécie, i casa do território, x,y posição, hp vida, volta minuto do jogo em que renasce (0 = vivo)}.
Só existe no mundo (wild) quem está perto do jogador; longe, fica guardado na lista. Um território nunca tem dois animais. */
var FAUNA86={};
(function(){
/* espécie: quantos, raio do território, distância mínima entre iguais, dias para renascer, chance de par */
var ESP={urso:[4,7,17,3,0],veado:[7,8,11,2,.3],javali:[6,6,12,2,0],coelho:[5,6,10,1,.3],ovelha:[3,6,10,2,.5],cabra:[3,6,10,2,.4],porco:[4,6,10,2,0],boi:[2,6,10,3,0],galinha:[4,5,9,1,.6],vaca:[2,6,12,3,.3],ave:[4,6,8,1,.4]};
var GRANDE={urso:1,veado:1,javali:1};/* não ficam juntas no mesmo ponto */
var NATURAL={arvore:1,arbusto:1,pedra:1,rocha:1,veio:1,caverna:1},PERTO=1300,DORME=1390,VIVOS={},dono=new WeakMap(),mapa=null,t=0,espera=1.5,feita=0;
function livre(i){return !VILA85.solido(i)}
/* leitura do mapa: árvores e arbustos em volta, construções, água e o que dá para alcançar a pé */
function soma(f){var s=new Int32Array((N+1)*(N+1)),x,y;for(y=0;y<N;y++)for(x=0;x<N;x++)s[(y+1)*(N+1)+x+1]=(f(y*N+x)?1:0)+s[y*(N+1)+x+1]+s[(y+1)*(N+1)+x]-s[y*(N+1)+x];
return function(x,y,r){var a=Math.max(0,x-r),b=Math.max(0,y-r),c=Math.min(N,x+r+1),d=Math.min(N,y+r+1);return s[d*(N+1)+c]-s[b*(N+1)+c]-s[d*(N+1)+a]+s[b*(N+1)+a]}}
function ler(){var tipo=function(t){return function(i){return W.o[i]&&W.o[i].t===t}},v=new Uint8Array(N*N),q=[],c=48*N+48,k,d,j,p=[1,-1,N,-N];
for(d=0;d<400&&!q.length;d++){j=c+(d%20-10)+((d/20|0)-10)*N;if(livre(j)){v[j]=1;q.push(j)}}
for(k=0;k<q.length;k++)for(d=0;d<4;d++){j=q[k]+p[d];if(j>=0&&j<N*N&&!v[j]&&livre(j)){v[j]=1;q.push(j)}}
return{arv:soma(tipo('arvore')),arb:soma(tipo('arbusto')),agua:soma(function(i){return W.g[i]===1}),liv:soma(livre),
obra:soma(function(i){var o=W.o[i];return o&&!NATURAL[o.t]&&!o.p||P.floor&&P.floor[i]||W.g[i]===3}),pe:v}}
/* o habitat de cada espécie */
function serve(k,x,y){var a=mapa.arv(x,y,3),r=region(x,y),vila=Math.max(Math.abs(x-48),Math.abs(y-48));
if(!mapa.pe[y*N+x]||inside({x:(x+.5)*T,y:(y+.5)*T})||mapa.obra(x,y,k==='porco'||k==='boi'||k==='coelho'?1:3)||mapa.liv(x,y,2)<12)return false;
if(vila<(k==='urso'?14:k==='javali'?11:8))return false;
if(k!=='ovelha'&&k!=='cabra'&&W.g[y*N+x]!==0)return false;/* só na grama */
if(k==='urso')return y>=22&&a>=8;/* mata fechada */
if(k==='veado')return y>=22&&a>=2&&a<=6&&mapa.liv(x,y,3)>=34&&mapa.arv(x,y,6)>=20;/* clareira ou borda com mata ao lado */
if(k==='javali')return y>=22&&(a>=6||a>=4&&mapa.arb(x,y,2)>0)&&mapa.arb(x,y,3)>0;/* mata com arbustos */
if(k==='coelho')return y>=22&&a<=5&&mapa.arb(x,y,4)>0;/* campo com arbustos */
if(k==='ovelha'||k==='cabra')return r==='Montanhas';
if(k==='galinha'||k==='vaca')return y>=22&&a<=5&&(r==='Floresta'||r==='Casas abandonadas'||r==='Acampamento');/* fugiram das fazendas */
if(k==='ave')return y>=22&&mapa.agua(x,y,3)>0;/* beira da água */
return r==='Acampamento'||k==='porco'&&r==='Ruínas'}
FAUNA86.serve=function(k,i){mapa=mapa||ler();return serve(k,i%N,i/N|0)};
function dist(a,b){return Math.hypot(a%N-b%N,(a/N|0)-(b/N|0))}
/* escolhe uma casa para o território, longe dos outros; afrouxa a distância só se o mapa não tiver espaço */
function escolhe(k,lista,rnd,fora){var c=[],x,y,e=ESP[k];for(y=3;y<N-3;y++)for(x=3;x<N-3;x++)if(serve(k,x,y))c.push(y*N+x);
for(var f=1;f>.35;f-=.15){var ok=c.filter(function(i){return !(fora&&fora(i))&&lista.every(function(o){return dist(o.i,i)>=(o.k===k?e[2]:GRANDE[k]&&GRANDE[o.k]?11:6)*f})});if(ok.length)return ok[rnd()*ok.length|0]}return -1}
function criar(){mapa=ler();var r=rng((W.seed||1)+860),l=[],k,n,i;
for(k in ESP)for(n=0;n<ESP[k][0];n++){i=escolhe(k,l,r);if(i<0)break;novo(l,k,i);
if(r()<ESP[k][4]){var v=[2,-2,2*N,-2*N,2*N+2,-2*N-2].filter(function(d){return mapa.pe[i+d]&&serve(k,(i+d)%N,(i+d)/N|0)});if(v.length)novo(l,k,i+v[r()*v.length|0])}}
return l}
/* espécies que chegaram depois de o jogo ter sido salvo */
function completa(){var l=P.fauna;Object.keys(ESP).forEach(function(k){if(l.some(function(f){return f.k===k}))return;if(!mapa)mapa=ler();for(var n=0;n<ESP[k][0];n++){var i=escolhe(k,l,Math.random,function(i){return longe(i)<700});if(i<0)break;novo(l,k,i)}})}
function novo(l,k,i){l.push({k:k,i:i,x:(i%N+.5)*T,y:((i/N|0)+.5)*T,hp:0,volta:0})}
/* o corpo inteiro cabe aqui, sem encostar em outro animal, no jogador ou num morador? */
function cabe(x,y,jaEra){var m=jaEra?34:80;/* quem já estava ali só muda se ficou preso */if([[-1,-1],[1,-1],[-1,1],[1,1]].some(function(c){var h=jaEra?19:21;return blocked(x+c[0]*h,y+c[1]*h,1)})||!jaEra&&naPedra(x,y).length||inside({x:x,y:y}))return false;
return Math.hypot(x-P.x,y-P.y)>(jaEra?34:90)&&!P.an.concat(wild,P.npc).some(function(a){return a.dentro==null&&Math.hypot(a.x-x,a.y-y)<m})}
function acorda(f,n){var x=f.x,y=f.y;
if(!cabe(x,y,1)){var o=null,m=1e9,r=ESP[f.k][1],cx=f.i%N,cy=f.i/N|0;if(!mapa)mapa=ler();
for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++){if(a*a+b*b>r*r||cx+a<1||cy+b<1||cx+a>N-2||cy+b>N-2)continue;var i=(cy+b)*N+cx+a,px=(cx+a+.5)*T,py=(cy+b+.5)*T,d=Math.hypot(px-x,py-y);if(d<m&&mapa.pe[i]&&!mapa.obra(cx+a,cy+b,1)&&cabe(px,py)){m=d;o=[px,py]}}
if(!o)return;x=o[0];y=o[1]}
var w=mk(f.k,x,y);if(f.hp>0)w.hp=f.hp;if(f.conf)w.conf=f.conf;w.d=Math.random()<.5?-1:1;w.t=Math.random()*3;w.w=null;VIVOS[n]=w;dono.set(w,f);wild.push(w)}
/* guarda posição e vida; quem morreu ou foi para o curral deixa o território vazio por alguns dias */
function guarda(){if(!P.fauna)return;for(var n in VIVOS){var a=VIVOS[n],f=P.fauna[n];if(!f){delete VIVOS[n];continue}
if(a.morto!==undefined||a.criado){f.volta=G.time+1440*ESP[f.k][3]*(.8+Math.random()*.5);f.hp=0;delete f.conf;delete VIVOS[n];continue}
f.x=Math.round(a.x);f.y=Math.round(a.y);f.hp=a.hp>0?a.hp:0;if(a.conf)f.conf=a.conf;if(wild.indexOf(a)<0)delete VIVOS[n]}}
function longe(i){return Math.hypot((i%N+.5)*T-P.x,((i/N|0)+.5)*T-P.y)}
function cuida(){if(P.cv||!P.an||!P.npc)return;if(!P.fauna){if(!P.vila85||espera>0)return;/* só depois de a vila e as decorações estarem no lugar */P.fauna=criar()}if(!feita&&!(espera>0)){feita=1;completa()}wild=wild.filter(function(a){return !dono.has(a)||Math.hypot(a.x-P.x,a.y-P.y)<DORME});/* longe da tela: fica só na lista, sem animal congelado no mapa */
guarda();mapa=null;
P.fauna.forEach(function(f,n){if(VIVOS[n])return;
if(f.volta){if(G.time<f.volta)return;if(!mapa)mapa=ler();/* renasce em outro ponto do habitat, fora da vista */
var i=escolhe(f.k,P.fauna.filter(function(o){return o!==f&&!o.volta}),Math.random,function(i){return longe(i)<1400});if(i<0){f.volta=G.time+180;return}
f.i=i;f.x=(i%N+.5)*T;f.y=((i/N|0)+.5)*T;f.volta=0;return}
if(Math.hypot(f.x-P.x,f.y-P.y)<PERTO)acorda(f,n)})}
var up=updatePlayer;updatePlayer=function(dt){up(dt);if(espera>0)espera-=dt;if((t-=dt)<0){t=.5;cuida()}};
var sv=saveGame;saveGame=function(auto){guarda();return sv(auto)};
var mg=migrate;migrate=function(){mg();VIVOS={};mapa=null;t=0;espera=1.5;feita=0;if(P.fauna&&!Array.isArray(P.fauna))delete P.fauna;if(P.fauna)P.fauna=P.fauna.filter(function(f){return f&&ESP[f.k]&&f.i>=0&&f.i<N*N})};
/* passeio dentro do território: ao chegar na borda volta para casa; em perseguição desiste quando se afasta demais */
var st=step;step=function(a,dt){var f=dono.get(a);if(!f||P.an.indexOf(a)>=0)return st(a,dt);
var r=ESP[f.k][1]*T,hx=(f.i%N+.5)*T-a.x,hy=((f.i/N|0)+.5)*T-a.y,d=Math.hypot(hx,hy)||1,ox=a.x,oy=a.y,ave=a.k==='ave';
if(d>r*1.8&&!(a.dor>0)&&!(a.medo>0))a.casa=5;if(d<r*.6||a.dor>0)a.casa=0;
var pouso=ave&&blocked(a.x,a.y),perto=Math.hypot(P.x-a.x,P.y-a.y)<220;
if(a.casa>0||pouso&&!perto){if(EST88.C[a.k]){a.est='RETURN';a.te=0;a.vr=0;a.calma=3}a.casa-=dt;a.mad=0;if(a.hit>0)a.hit-=dt;var v=Math.max(60,AK[a.k][2]*.7),g=Math.atan2(hy,hx);if(a.lado>0){a.lado-=dt;g+=a.giro}
var mx=Math.cos(g)*v*dt,my=Math.sin(g)*v*dt;if(ave){a.x+=mx;a.y+=my}else moveBody(a,mx,my);
if(!ave&&Math.hypot(a.x-ox,a.y-oy)<v*dt*.3){a.lado=.9;a.giro=Math.random()<.5?1.5:-1.5}
a.mv=Math.hypot(a.x-ox,a.y-oy)>.05;a.vel=v;if(Math.abs(mx)>.05)a.d=mx>0?1:-1}
else{if(d>r&&!(a.mad>0)&&!(a.medo>0)&&!(a.rumo>0)){a.rumo=2;a.t=2;a.w=Math.atan2(hy,hx)+Math.random()*.8-.4}a.rumo=(a.rumo||0)-dt;st(a,dt)}
if(!ave&&inside(a)&&!inside({x:ox,y:oy})){a.x=ox;a.y=oy;a.w=null}
a.x=Math.max(T*1.5,Math.min((N-1.5)*T,a.x));a.y=Math.max(T*1.5,Math.min((N-1.5)*T,a.y))};
var st8=step;step=function(a,dt){var ox=a.x,oy=a.y;st8(a,dt);BICHOS89.rumo(a,ox,oy,dt)};/* direção do desenho */
FAUNA86.ESP=ESP;FAUNA86.cabe=cabe;FAUNA86.vivos=function(){return VIVOS};FAUNA86.cuida=cuida;
})();
