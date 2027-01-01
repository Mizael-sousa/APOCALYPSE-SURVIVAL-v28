var N=96,T=64,W;
function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
var NOTES=['Diário 1: a névoa verde saiu das minas numa única noite.','Diário 2: quem respirou a névoa não voltou a ser o mesmo.','Diário 3: o laboratório sob as ruínas perfurou algo antigo.','Diário 4: a névoa se desfaz com o sol. Sobreviva e reconstrua.'];
function genWorld(seed,diff){var r=rng(seed);W={seed:seed,diff:diff||{},seen:{},g:[],o:{}};
var p1=r()*9,p2=r()*9;
for(var y=0;y<N;y++)for(var x=0;x<N;x++){var i=y*N+x,t=0,n=Math.sin(x/7+p1)+Math.sin(y/9+p2)+Math.sin((x+y)/13),river=Math.abs(x-62-Math.sin(y/8+p1)*6),o=null;
if(river<2||Math.hypot(x-24,y-68)<8)t=river<2&&y%30<2?3:1;else if(y<20+Math.sin(x/5)*4)t=2;
var q=r();
if(t===0){if(q<(n>0?.22:.05))o='arvore';else if(q<(n>0?.25:.08))o='arbusto';else if(q>.98)o='pedra'}
if(t===2){if(q<.2)o='pedra';else if(q<.23)o='arvore'}
if(x<1||y<1||x>N-2||y>N-2){o='rocha'}
W.g[i]=t;if(o)W.o[i]={t:o}}
// regiões: casas, ruínas, acampamento, mina
[[36,40,'casa'],[20,34,'casa'],[76,30,'ruina'],[78,72,'camp'],[44,10,'mina']].forEach((s,k)=>{
for(var dy=-3;dy<=3;dy++)for(var dx=-4;dx<=4;dx++){var i=(s[1]+dy)*N+s[0]+dx;delete W.o[i];W.g[i]=3;
var edge=Math.abs(dy)===3||Math.abs(dx)===4;
if(edge&&!(dy===3&&Math.abs(dx)<2)&&s[2]!=='camp'&&!(s[2]==='ruina'&&r()<.4))W.o[i]={t:s[2]==='mina'?'rocha':'ruina'}}
var c=s[1]*N+s[0];if(k>0)W.o[c-N*2]={t:'nota',n:k-1};W.o[c-2]={t:'caixa'};W.o[c+2]={t:'caixa'};if(s[2]==='mina')for(var j=-2;j<3;j+=2)W.o[c+N+j]={t:'pedra'}});
for(var dy=-3;dy<4;dy++)for(var dx=-3;dx<4;dx++)delete W.o[(48+dy)*N+48+dx];
for(var k in W.diff){if(W.diff[k])W.o[k]=W.diff[k];else delete W.o[k]}}
var MAPA_V=0;/* muda a cada alteração do mapa: quem guarda listas sabe quando refazer */
function setObj(i,o){MAPA_V++;if(o)W.o[i]=o;else delete W.o[i];W.diff[i]=o}
var SOLID={arvore:1,pedra:1,rocha:1,ruina:1,parede:1,porta:1,cerca:1,bau:1,bancada:1,caixa:1,nota:1,fogueira:1};
function blocked(x,y,semPedra){var tx=Math.floor(x/T),ty=Math.floor(y/T),i=ty*N+tx,o=W.o[i];if(tx<0||ty<0||tx>=N||ty>=N||W.g[i]===1)return true;if(semPedra&&o&&o.t==="pedra")return false;return !!(o&&SOLID[o.t]&&!o.open)}
/* pedra: só a base dela bloqueia, não o quadrado inteiro */
function naPedra(x,y){var tx=Math.floor(x/T),ty=Math.floor(y/T),l=[];for(var b=-1;b<=1;b++)for(var a=-1;a<=1;a++){var u=tx+a,v=ty+b,i=v*N+u,o=W.o[i];if(!o||o.t!=="pedra")continue;var h=hsh(u,v),cx=u*T+32+((h>>>4)%13)-6,cy=v*T+30+((h>>>8)%7)-3;if(Math.abs(x-cx)<34&&Math.abs(y-cy)<24)l.push(i)}
/* celeiro e galinheiro: a casa inteira bloqueia */
for(var q=-1;q<=2;q++)for(var p=-2;p<=2;p++){var j=(ty+q)*N+tx+p,c=W.o[j];if(!c||c.t!=='curral'&&c.t!=='galinheiro')continue;var base=(ty+q)*T+62;if(Math.abs(x-((tx+p)*T+32))<(c.t==='curral'?82:76)&&y>base-118&&y<base+2)l.push(j)}return l}
function moveBody(b,dx,dy){var h=20,ja=naPedra(b.x,b.y),free=(x,y)=>!blocked(x-h,y-h,1)&&!blocked(x+h,y-h,1)&&!blocked(x-h,y+h,1)&&!blocked(x+h,y+h,1)&&naPedra(x,y).every(i=>ja.includes(i));if(free(b.x+dx,b.y))b.x+=dx;if(free(b.x,b.y+dy))b.y+=dy}
function region(x,y){return y<22?'Montanhas':x>60&&x<65?'Rio':Math.hypot(x-24,y-68)<12?'Lago':x>68?(y>55?'Acampamento':'Ruínas'):x<42&&y<48?'Casas abandonadas':'Floresta'}
