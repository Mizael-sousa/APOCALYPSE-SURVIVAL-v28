/* ===== v85: base compartilhada =====
   versão, recortes do atlas, sentar, caça e proteção de consumíveis. */
var VERSAO='v102';
var ATLAS=new Image();ATLAS.src='sprites/novo/atlas.png';
/* desenha um recorte do atlas: n = nome, cx = centro, base = linha dos pés, e = escala */
function atlas(n,cx,base,e,esp){var r=ATLAS85[n];if(!r||!ATLAS.width)return false;var w=r[2]*e,h=r[3]*e,s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;
if(esp){X.save();X.translate(Math.round(cx),0);X.scale(-1,1);X.drawImage(ATLAS,r[0],r[1],r[2],r[3],-w/2,Math.round(base-h),w,h);X.restore()}
else X.drawImage(ATLAS,r[0],r[1],r[2],r[3],Math.round(cx-w/2),Math.round(base-h),w,h);X.imageSmoothingEnabled=s;return true}
/* recorte centralizado dentro de um quadrado (ícones) */
function atlasIco(n,x,y,s){var r=ATLAS85[n];if(!r||!ATLAS.width)return;var e=s/Math.max(r[2],r[3]),w=r[2]*e,h=r[3]*e,a=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(ATLAS,r[0],r[1],r[2],r[3],x+(s-w)/2,y+(s-h)/2,w,h);X.imageSmoothingEnabled=a}
/* desenho em coordenadas do mundo depois de um quadro pronto */
function ganhou(l,pre){var t=[];for(var k in l)if(l[k]>0&&recebe(k,l[k]))t.push(l[k]+' '+IT[k]);if(t.length)toast((pre||'Recebeu: ')+t.join(', '))}

/* ----- sentar em bancos e cadeiras ----- */
var ASSENTO={cadeira:14,cadeirap:14,d_branca:14,d_banco:12,d_poltrona:12,d_sofa:12,d_verde:12,d_tw_banco:10,'dv_wooden-bench':14,f_banco:14,f_balanco:16};
function sentar(i){P.sitB={x:P.x,y:P.y,k:P.cv?P.cv.k:-1};P.sit=i;P.x=(i%N+.5)*T;P.y=((i/N|0)+1)*T-ASSENTO[W.o[i].t]-6;P.dx=0;P.dy=1;held={};running=false;beep(150,.12,'triangle',.08)}
function levantar(){if(!P)return;var b=P.sitB;if(P.sit!=null&&b&&b.k===(P.cv?P.cv.k:-1)){P.x=b.x;P.y=b.y}delete P.sit;delete P.sitB}
(function(){
var it=interact;interact=function(){if(P.sit!=null)return levantar();var i=placing?-1:mira(),o=W.o[i];if(!o||ASSENTO[o.t]===undefined)return it();
if(foes.some(function(e){return Math.hypot(e.x-P.x,e.y-P.y)<300}))return toast('Há inimigos por perto');
var meu=!P.cv||P.casas[P.cv.k-100]&&P.casas[P.cv.k-100].dono==null,d=window.DEC&&DEC[o.t];
if(P.cv&&meu&&d&&d.q&&d.q.length>1)return open_(d.n,[{label:'Sentar',fn:function(){close_();sentar(i)}},{label:'Girar',fn:function(){o.r=((o.r||0)+1)%d.q.length;setObj(i,o);beep(500,.06)}},{label:'Fechar',fn:close_}],'',1);
sentar(i)};
var pr=prompt_;prompt_=function(){if(P.sit!=null)return'';var o=!placing&&W.o[mira()];return o&&ASSENTO[o.t]!==undefined?'OK: sentar':pr()};
/* qualquer direção também levanta */
var ps=press;press=function(k){if(G.playing&&!UI&&!mapOpen&&P&&P.sit!=null&&/^(left|right|up|down)$/.test(k))levantar();ps(k)};
USO['dv_wooden-bench']=0;
})();

/* ----- caça: animais selvagens têm vida, fogem ou reagem e deixam carne e couro ----- */
var ABATIDOS=[],HPA={coelho:8,galinha:6,vaca:50,cabra:25,ovelha:25,porco:28,veado:32,javali:38,boi:55,urso:80};
(function(){
var LOOT={galinha:{comida:1},vaca:{comida:5,couro:2},coelho:{comida:1,couro:1},cabra:{comida:2,couro:1},ovelha:{comida:2,tecido:1},porco:{comida:3},veado:{comida:3,couro:2},javali:{comida:3,couro:1},boi:{comida:5,couro:3},urso:{comida:5,couro:4}};
function ferir(a,d,dx,dy){if(a.hp===undefined)a.hp=HPA[a.k];a.hp-=d;a.dor=.25;burst(a.x,a.y,'#c33');moveBody(a,dx*22,dy*22);
if(a.k==='veado'||a.k==='urso'||a.k==='javali')a.mad=5;else a.medo=5;
if(a.hp<=0){wild=wild.filter(function(b){return b!==a});a.morto=0;a.mv=false;ABATIDOS.push(a);P.stats.caca=(P.stats.caca||0)+1;ganhou(LOOT[a.k],'Caça: ')}}
window.FERIR85=ferir;
var at=attack;attack=function(){var go=cool<=0&&P.sit==null;at();if(!go||P.cv)return;/* dentro de casa ou caverna os animais de fora não contam */var alc=P.eq==='lanca'?130:90,ok=false;
wild.slice().forEach(function(a){if(!HPA[a.k])return;var dx=a.x-P.x,dy=a.y-P.y;if(Math.hypot(dx,dy)<alc&&dx*P.dx+dy*P.dy>0){ok=true;ferir(a,danoArma(),P.dx,P.dy)}});if(ok)wear(P.eq)};
var st=step;step=function(a,dt){if(a.dor>0)a.dor-=dt;if(!(a.medo>0))return st(a,dt);a.medo-=dt;if(a.k==='veado')a.est='FLEE';
var dx=a.x-P.x,dy=a.y-P.y,d=Math.hypot(dx,dy)||1,v=a.k==='veado'?250:AK[a.k][2]*2.6,ox=a.x,oy=a.y;moveBody(a,dx/d*v*dt,dy/d*v*dt);a.mv=Math.hypot(a.x-ox,a.y-oy)>.1;a.vel=v;if(Math.abs(dx)>4)a.d=dx>0?1:-1};
var up=updatePlayer;updatePlayer=function(dt){up(dt);ABATIDOS=ABATIDOS.filter(function(a){return(a.morto+=dt)<(BICHOS89.B[a.k]?BICHOS89.DURA:2.2)})};
var sp=startPlay;startPlay=function(){sp();ABATIDOS=[]};
var da=drawAnimal;drawAnimal=function(a){if(a.morto===undefined){if(a.dor>0){X.save();X.globalAlpha*=.55;da(a);X.restore()}else da(a);
if(a.hp>0&&a.hp<HPA[a.k]){box(a.x-26,a.y-66,52,7,'#200c12');box(a.x-25,a.y-65,50*a.hp/HPA[a.k],5,'#e8504a')}return}
if(BICHOS89.B[a.k])return da(a);/* tem desenho de morte próprio */
var k=Math.min(1,a.morto/.4);X.save();X.globalAlpha=1-Math.max(0,Math.min(1,(a.morto-1.5)/.7));X.translate(a.x,a.y+14);X.rotate((a.d<0?-1:1)*k*1.5);X.translate(-a.x,-a.y-14-k*10);da(a);X.restore()};
})();

/* ----- consumível sem efeito não é gasto ----- */
(function(){
var us=useSlot;useSlot=function(i){var s=P.inv[i];if(!s||(CAT[s.id]!==2&&CAT[s.id]!==5))return us(i);
var id=s.id,n=count(id),f=P.food,w=P.water,h=P.hp,e=P.en;us(i);
if(count(id)<n&&P.food-f<1&&P.water-w<1&&P.hp-h<1&&P.en-e<1){P.food=f;P.water=w;P.hp=h;P.en=e;if(!P.inv[i])P.inv[i]={id:id,n:1};else if(P.inv[i].id===id)P.inv[i].n++;else quiet(id,1);toast('Você não precisa disso agora')}};
})();
