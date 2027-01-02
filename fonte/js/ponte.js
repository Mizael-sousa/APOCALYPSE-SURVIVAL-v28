/* v45: estrada sobre uma ponte só + marcador dentro de casa */
(function(){
/* v67: estradas desviam de rios e lagoas; o rio só é cruzado pelas pontes do próprio mapa (a água nunca é alterada) */
var NAT={arvore:1,pedra:1,arbusto:1},DIR=[1,-1,N,-N],ps=null,p1=0;
window.ehPonte=function(x,y){if(P.cv||y%30>1||W.g[y*N+x]!==3)return false;if(ps!==W.seed){ps=W.seed;p1=rng(W.seed)()*9}return Math.abs(x-62-Math.sin(y/8+p1)*6)<2};
function custos(){var c=new Float32Array(N*N),i,a,b;for(i=0;i<N*N;i++){var o=W.o[i];c[i]=W.g[i]===1||P.floor[i]||o&&!NAT[o.t]?0:1}
for(i=0;i<N*N;i++){var o=W.o[i];if(o&&(o.t==='curral'||o.t==='galinheiro'))for(b=-2;b<=1;b++)for(a=-2;a<=2;a++)c[i+b*N+a]=0;
if(!c[i])continue;var x=i%N,y=i/N|0;if(ehPonte(x,y))continue;
/* margem custa mais: a estrada faz a curva um pouco afastada da água */
for(b=-2;b<=2;b++)for(a=-2;a<=2;a++)if(x+a>=0&&x+a<N&&y+b>=0&&y+b<N&&W.g[(y+b)*N+x+a]===1){var d=Math.max(Math.abs(a),Math.abs(b));c[i]=Math.max(c[i],d<2?4:1.8)}}return c}
/* A* com custo de curva (estado = quadrado + direção) */
function rota(c,ini,fim){var G_=new Float32Array(N*N*5).fill(1e9),de=new Int32Array(N*N*5).fill(-1),h=[],s0=ini*5+4;
function put(f,s){var k=h.length;h.push([f,s]);while(k){var q=(k-1)>>1;if(h[q][0]<=f)break;h[k]=h[q];k=q}h[k]=[f,s]}
function tira(){var r=h[0],l=h.pop(),k=0,n=h.length;if(n){for(;;){var j=2*k+1;if(j>=n)break;if(j+1<n&&h[j+1][0]<h[j][0])j++;if(h[j][0]>=l[0])break;h[k]=h[j];k=j}h[k]=l}return r}
G_[s0]=0;put(0,s0);
while(h.length){var e=tira(),s=e[1],i=s/5|0,dv=s%5;if(i===fim){var out=[];for(;s>=0;s=de[s])out.push(s/5|0);return out}
for(var d=0;d<4;d++){var j=i+DIR[d];if(j<0||j>=N*N||d<2&&(j/N|0)!==(i/N|0)||!c[j]&&j!==fim||W.g[j]===1)continue;
var g=G_[s]+(P.road[j]?.6:c[j])+(dv<4&&dv!==d?.7:0),t=j*5+d;if(g<G_[t]){G_[t]=g;de[t]=s;put(g+.6*(Math.abs(j%N-fim%N)+Math.abs((j/N|0)-(fim/N|0))),t)}}}return null}
window.ROTA85=function(i,f){return rota(custos(),i,f)};
window.tracarEstradas=function(){P.road={};P.roadV=2;P.floor=P.floor||{};var c=custos();
var ordem=P.pois.slice().sort(function(a,b){return Math.atan2(a.y-48,a.x-48)-Math.atan2(b.y-48,b.x-48)});
ordem.forEach(function(a,n){var b=ordem[(n+1)%ordem.length],r=rota(c,a.y*N+a.x,b.y*N+b.x);if(!r)return;
r.forEach(function(i){var o=W.o[i];if(P.floor[i]||o&&!NAT[o.t])return;if(o)setObj(i,null);P.road[i]=1})})};
/* save antigo: quem estava sobre um aterro que voltou a ser água vai para o chão firme mais próximo */
function firme(e){if(!e||!isFinite(e.x)||W.g[(e.y/T|0)*N+(e.x/T|0)]!==1)return;var tx=e.x/T|0,ty=e.y/T|0;
for(var r=1;r<20;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++){var x=(tx+a)*T+32,y=(ty+b)*T+32;if(!blocked(x,y)){e.x=x;e.y=y;return}}}
/* v68: NPC sem casa que esteja preso ou isolado vai para o ponto acessível mais próximo */
function soltar(){if(P.cv||!P.npc)return;var ini=48*N+48,v=new Uint8Array(N*N),q=[ini];v[ini]=1;
for(var k=0;k<q.length;k++)[1,-1,N,-N].forEach(function(d){var j=q[k]+d;if(j<0||j>=N*N||v[j])return;var o=W.o[j];if(W.g[j]!==1&&(!o||!SOLID[o.t]||o.t==='porta'||o.t==='portao')){v[j]=1;q.push(j)}});
if(q.length<2000)return;
P.npc.forEach(function(n){if(n.home)return;var tx=n.x/T|0,ty=n.y/T|0,i=ty*N+tx;if(v[i]&&!blocked(n.x,n.y))return;var best=-1,m=1e9;q.forEach(function(j){var d=Math.hypot(j%N-tx,(j/N|0)-ty);if(d<m&&!blocked((j%N+.5)*T,((j/N|0)+.5)*T)){m=d;best=j}});
if(best>=0){n.x=(best%N+.5)*T;n.y=((best/N|0)+.5)*T}})}
var ng=newGame;newGame=function(){ng();soltar();saveGame()};
var sp=startPlay;startPlay=function(){sp();soltar();if(P.cv)return;
/* construção que ficou sobre o aterro antigo continua apoiada */
for(var k in W.diff)if(W.diff[k]&&W.g[k]===1)W.g[k]=3;
if(P.pois&&P.roadV!==2)tracarEstradas();firme(P);(P.npc||[]).forEach(firme)};
window.desenhaPonte=function(x,y){var u=x*T,v=y*T,i;box(u,v,T,T,'#4a2f1b');for(i=0;i<4;i++){box(u+i*16+1,v,14,T,i%2?'#9a6b3f':'#8a5d36');box(u+i*16+6,v+8,4,4,'#3a2616')}
if(y%30===0){box(u,v,T,9,'#5e3d22');box(u+4,v-6,9,18,'#3a2616')}else{box(u,v+T-9,T,9,'#5e3d22');box(u+4,v+T-18,9,18,'#3a2616')}};
var dr=drawWorld;drawWorld=function(ts){dr(ts);if(!(P.cv&&P.cv.k>=100&&placing)||window.DEC&&DEC[placing]||LAR101.K[placing]||placing==='mover')return;
var z=CFG.zoom||1.25,f=front(),x=f%N*T,y=(f/N|0)*T,ok=W.g[f]===2&&f!==17*N+20,o=W.o[f];if(placing!=='demolir'&&placing!=='mover')ok=ok&&!o;
X.save();X.scale(z,z);X.translate(-Math.round(P.x-960/z),-Math.round(P.y-540/z));
if(placing!=='demolir'&&placing!=='mover'){X.globalAlpha=.7;thumb(placing,x,y-10,64)}X.globalAlpha=1;box(x+2,y+2,60,60,ok?'rgba(80,230,110,.45)':'rgba(240,70,60,.5)');X.strokeStyle='#fff';X.lineWidth=3;X.strokeRect(x+2,y+2,60,60);X.restore();
dica('OK: confirmar '+BUILD[placing][0]+'    VOLTAR: sair')};
})();

