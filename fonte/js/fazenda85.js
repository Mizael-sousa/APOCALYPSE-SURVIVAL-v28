/* ===== v85: fazenda =====
   Interação direta no canteiro, enxada, regador e foice, sete culturas novas, receitas,
   criação de animais selvagens e natureza que volta a crescer. */
var farmMenu;
(function(){
/* ----- culturas novas (sempre no fim da lista: o save guarda a posição) ----- */
var NC=[['beterraba','Beterraba',1440,[1.1,.8,1.2,0],2,'beetroot'],['couveflor','Couve-flor',2160,[1.2,.6,1.2,.3],3,'cauliflower'],['pimenta','Pimenta',2160,[.9,1.4,.5,0],2,'chilli-plant'],['berinjela','Berinjela',2400,[.8,1.3,.8,0],3,'eggplant'],['uva','Uva',2880,[.8,1.1,1.4,0],3,'grape-vine'],['nabo','Nabo',1200,[1.2,.6,1,.5],2,'turnip'],['melancia','Melancia',3000,[.6,1.5,.5,0],5,'watermelon']];
NC.forEach(function(v){var n=CROPS.length,s='s_'+v[0];CROPS.push(v.slice(0,5));PLANTA85[v[0]]=v[5];IT[s]='Semente: '+v[1];CAT[s]=1;DESC[s]='Plante em um canteiro ou estufa.';IT[v[0]]=v[1];CAT[v[0]]=2});
var MEL=['Primavera','Verão','Outono','Inverno'];
CROPS.forEach(function(c){DESC['s_'+c[0]]='Plante em canteiro ou estufa. Cresce em: '+MEL.filter(function(m,i){return c[3][i]>=.8}).join(', ')+'.'});
var CRU=['abobora','alface','morango'].concat(NC.map(function(v){return v[0]}));
CRU.forEach(function(id){DESC[id]='Come cru (+15 de fome) ou cozinhe no fogão.'});DESC.melancia='Come fresca: +20 de fome e +30 de sede.';
/* ----- receitas de fogão ----- */
var RF=[['bete','Salada de beterraba',{beterraba:1,alface:1},35,20,20,'beterraba'],['couve','Couve-flor assada',{couveflor:2},50,0,20,'couveflor'],['picante','Ensopado picante',{pimenta:1,comida:2},60,0,55,'pimenta'],['beri','Berinjela recheada',{berinjela:2,comida:1},70,5,25,'berinjela'],['suco','Suco de uva',{uva:2,agua:1},10,70,20,'uva'],['nabos','Sopa de nabo',{nabo:2,agua:1},45,30,15,'nabo']];
RF.forEach(function(r){IT[r[0]]=r[1];CAT[r[0]]=2;DESC[r[0]]='Fome +'+r[3]+', sede +'+r[4]+', energia +'+r[5]+'.'});
var ic=icon;icon=function(id,x,y,s){var r=RF.filter(function(r){return r[0]===id})[0];if(!r)return ic(id,x,y,s);var u=s/16;atlasIco('c_'+PLANTA85[r[6]],x+3*u,y,10*u);box(x+2*u,y+8*u,12*u,6*u,'#24160f');box(x+3*u,y+9*u,10*u,4*u,'#d9d2c5');box(x+3*u,y+9*u,10*u,u,'#fff4e0');box(x+4*u,y+13*u,8*u,u,'#a79d8d')};icon.cru=ic.cru;
var us=useSlot;useSlot=function(i){var s=P.inv[i],r=s&&RF.filter(function(r){return r[0]===s.id})[0];
if(r){P.food=Math.min(100,P.food+r[3]);P.water=Math.min(100,P.water+r[4]);P.en=Math.min(100,P.en+r[5]);take(s.id,1);toast('Comeu: '+r[1]);return beep(520,.1)}
if(s&&CRU.indexOf(s.id)>=0){var m=s.id==='melancia';if(P.food>=100&&!(m&&P.water<100))return toast('Você não precisa disso agora');P.food=Math.min(100,P.food+(m?20:15));if(m)P.water=Math.min(100,P.water+30);var n=IT[s.id];take(s.id,1);toast('Comeu: '+n);return beep(520,.1)}
us(i)};
/* ----- ferramentas da roça ----- */
var NOVA={enxada:['Enxada','Abre canteiros na grama. Com ela na mão, um bloco no chão mostra o lugar: OK confirma.',{madeira:4,pedra:2},{madeira:2,pedra:1},60],regador:['Regador','Encha na água, no poço ou no reservatório. Abra o canteiro e escolha Regar. Cheio, dá para 36 plantas.',{ferro:2,madeira:1}],foice:['Foice','Colhe de uma vez tudo o que está pronto no canteiro e tira mais fibra dos arbustos.',{madeira:2,ferro:2},{ferro:1},60]};
for(var k in NOVA){var v=NOVA[k];IT[k]=v[0];DESC[k]=v[1];CAT[k]=3;TOOLS.push(k);REC.push([k,v[2]]);if(v[4]){MAXD[k]=v[4];FIX[k]=v[3]}}
ICONE85.enxada='t_hoe';ICONE85.regador='t_watering-can';ICONE85.foice='t_sickle';
var REGA=36;/* cada carga rega uma planta: cheio, atende 4 canteiros completos */window.REGA85=REGA;
function som(){beep(620,.08,'sine',.06);beep(480,.14,'sine',.05)}
function encher(i){var o=W.o[i];return P.eq==='regador'&&(W.g[i]===1&&!o||o&&(o.t==='reserv'||/stone-well$/.test(o.t)))}
/* canteiros e estufas (prévia, interface e cuidados) ficam em canteiro92.js */
var it=interact;interact=function(){if(P.cv||placing||P.sit!=null)return it();var i=mira(),o=W.o[i];
if(encher(i)){P.rega=REGA;act(4);som();return toast('Regador cheio')}
var arb=o&&o.t==='arbusto',fo=P.eq==='foice';it();
if(arb&&!W.o[i]){if(fo){recebe('fibra',2);wear('foice')}if(Math.random()<.3){var s='s_'+NC[Math.random()*NC.length|0][0];if(give(s,1))toast('Encontrou '+IT[s])}}};
var pr=prompt_;prompt_=function(){if(!placing&&!P.cv&&P.sit==null&&encher(mira()))return'OK: encher regador ('+(P.rega||0)+'/'+REGA+')';return pr()};
/* fogão: receitas novas */
var i2=interact;interact=function(){var o=P.cv&&P.cv.k>=100&&!placing&&W.o[mira()];i2();if(!o||o.t!=='fogao'||!UI||!UI.items||UI.title!=='Fogão')return;
UI.items=RF.map(function(r){return{ico:r[0],label:r[1]+' ('+cost(r[2])+')',fn:function(){for(var a in r[2])if(count(a)<r[2][a])return toast('Falta: '+IT[a]);if(!give(r[0],1))return;pay(r[2]);close_();toast(r[1]+': pronto');beep(800,.2)}}}).concat(UI.items);UI.cols=2};
/* sementes novas com a comerciante de sementes */
NC.forEach(function(v,n){V62.C[0][2].push(['madeira',6+n%3*2,'s_'+v[0],3,n>3?2:0])});

/* ----- criação: animais selvagens podem ser conquistados ----- */
var PROD={ovelha:['tecido',1,2160,'Lã coletada'],cabra:['comida',2,1440,'Leite de cabra coletado'],porco:['comida',2,2160,'O porco achou trufas']},LUG={ovelha:[-96,70],cabra:[96,70],porco:[-20,104]};
AK.cabra[4]='comida';AK.cabra[5]=2;AK.cabra[6]=1440;
function currais(){return Object.keys(W.diff).filter(function(k){var o=W.o[k];return o&&o.t==='curral'}).map(Number)}
function lugares(h){return P.an.filter(function(a){return a.h===h&&LUG[a.k]}).length}
function coracao(a){for(var n=0;n<4;n++)parts.push({x:a.x+Math.random()*30-15,y:a.y-40,vx:Math.random()*40-20,vy:-90,l:.6,c:'#ff6f91'})}
function amansar(a){var c=currais(),h=c.filter(function(i){return lugares(i)<3}).sort(function(p,q){return Math.hypot(p%N*T-a.x,(p/N|0)*T-a.y)-Math.hypot(q%N*T-a.x,(q/N|0)*T-a.y)})[0];
if(!c.length)return toast(AK[a.k][0]+': construa um curral para criar');if(h===undefined)return toast('Currais cheios (3 animais extras em cada)');
if(!count('comida'))return toast('Ofereça comida para conquistar');take('comida',1);a.conf=(a.conf||0)+1;a.medo=0;coracao(a);beep(520,.12);
if(a.conf<3)return toast(AK[a.k][0]+': confiança '+a.conf+'/3');
a.criado=1;wild=wild.filter(function(b){return b!==a});var b=mk(a.k,a.x,a.y);b.h=h;var p=spot(h%N*T+32+LUG[a.k][0],(h/N|0)*T+62+LUG[a.k][1]);if(Math.hypot(p.x-a.x,p.y-a.y)>500||1){b.x=p.x;b.y=p.y}P.an.push(b);P.stats.criados=(P.stats.criados||0)+1;saveGame(true);toast(AK[a.k][0]+' agora vive no seu curral!')}
var au=animalUse;animalUse=function(a){var meu=P.an.indexOf(a)>=0,p=PROD[a.k];
if(!meu&&LUG[a.k])return amansar(a);if(!meu||a.h==null)return au(a);
if(LUG[a.k]){if(a.p&&G.time>=a.p){var q=p[1]+(a.am>=5?1:0);if(!give(p[0],q))return;a.p=0;beep(700,.15);return toast(p[3]+': +'+q+' '+IT[p[0]])}
 if(G.time>=a.fed){if(!count('comida'))return toast('Precisa de comida para alimentar');take('comida',1);a.fed=G.time+p[2];a.p=G.time+p[2]*.75;coracao(a);return toast(AK[a.k][0]+' comeu')}}
else if(a.k!=='boi'&&a.k!=='pintinho'&&(a.p&&G.time>=a.p||G.time>=a.fed)){var pr_=a.p&&G.time>=a.p,n=count('comida');au(a);if(pr_&&a.am>=5&&count('comida')>n)recebe('comida',1);return}
/* carinho: uma vez por dia; com 5 dias o animal produz mais */
if(a.cd!==day()){a.cd=day();a.am=Math.min(5,(a.am||0)+1);coracao(a);beep(660,.1);return toast(AK[a.k][0]+' gostou do carinho '+a.am+'/5')}
toast(AK[a.k][0]+(a.p?' está bem. Produto em '+Math.max(1,Math.ceil((a.p-G.time)/60))+' h':' está feliz'))};
var st=step;step=function(a,dt){var l=a.h!=null&&LUG[a.k];if(!l)return st(a,dt);
var hx=a.h%N*T+32+l[0],hy=(a.h/N|0)*T+62+l[1],dx=hx-a.x,dy=hy-a.y,d=Math.hypot(dx,dy),vx=0,vy=0,ox=a.x,oy=a.y;
if(d>420){var p=spot(hx,hy);a.x=p.x;a.y=p.y;return}
if((a.t-=dt)<0){a.t=2+Math.random()*3;a.w=Math.random()<.55?null:Math.random()*6.28}
if(d>90){vx=dx/d*26;vy=dy/d*26}else if(a.w!=null){vx=Math.cos(a.w)*16;vy=Math.sin(a.w)*16}
if(vx||vy)moveBody(a,vx*dt,vy*dt);a.mv=Math.hypot(a.x-ox,a.y-oy)>.05;a.vel=20;if(Math.abs(vx)>4)a.d=vx>0?1:-1};


/* ----- natureza: árvores e arbustos cortados voltam ----- */
var DIAS={arvore:6,arbusto:3};
var i3=interact;interact=function(){var i=!P.cv&&!placing&&P.sit==null?mira():-1,o=W.o[i],t=o&&o.t;i3();if(DIAS[t]&&!W.o[i]&&W.diff[i]===null){P.cortes=P.cortes||{};P.cortes[i]=[t,day()+DIAS[t]]}};
function construido(i){for(var b=-3;b<=3;b++)for(var a=-3;a<=3;a++){var j=i+b*N+a,o=W.o[j];if(P.floor[j]||W.diff[j]&&o&&!DIAS[o.t]&&o.t!=='pedra')return true}return false}
function rebrota(){for(var k in P.cortes||{}){var c=P.cortes[k],i=+k;if(W.o[i]||W.diff[i]){delete P.cortes[k];continue}if(c[1]>day())continue;
if(Math.hypot(i%N-P.x/T,(i/N|0)-P.y/T)<12)continue;/* nunca na frente do jogador */
if(W.g[i]!==0||P.road&&P.road[i]||construido(i)){c[1]=day()+3;continue}delete W.diff[i];W.o[i]={t:c[0]};delete P.cortes[k]}}
window.REBROTA85=rebrota;
var visto=-1,up=updatePlayer;updatePlayer=function(dt){up(dt);if(!P.cv&&visto!==day()){visto=day();rebrota()}};
var sp=startPlay;startPlay=function(){sp();visto=-1};
/* menu Agricultura com o que falta fazer */
farmMenu=function(){grow();var l=plots().map(function(k){return W.o[k]}),pl=l.reduce(function(a,o){return a.concat(plantas(o))},[]),c={};
pl.forEach(function(o){var n=CROPS[o.c][1],q=c[n]||(c[n]=[0,0,0]);q[0]++;if(o.g>=1)q[1]++;else if(seca(o))q[2]++});
open_('Agricultura',[{label:'Voltar',fn:pauseMenu}],['Canteiros: '+l.length+'   Plantas: '+pl.length+'/'+l.length*COVAS+'   Estação: '+SEASONS[season()]].concat(Object.keys(c).slice(0,12).map(function(n){return n+': '+c[n][0]+(c[n][1]?'  ·  '+c[n][1]+' para colher':'')+(c[n][2]?'  ·  '+c[n][2]+' sem água':'')}),pl.length?[]:['Nada plantado. Fabrique uma enxada na Oficina e abra um canteiro na grama.']).join('\n'),1,pauseMenu)};
})();
