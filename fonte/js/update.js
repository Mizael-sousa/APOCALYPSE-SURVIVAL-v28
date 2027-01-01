/* ===== SAVE SEGURO ===== */
var SV=[KEY,KEY+'_tmp',KEY+'_bak',KEY+'_safe'],died=false;
function rd(k){try{var s=JSON.parse(localStorage.getItem(k));return s&&s.P&&Array.isArray(s.P.inv)&&isFinite(s.seed)&&isFinite(s.P.x)&&isFinite(s.P.y)?s:null}catch(e){return null}}
function alive(s){return!!s&&s.P.hp>0}
function healthy(s){return alive(s)&&s.P.hp>=20&&s.P.food>5&&s.P.water>5}
var hasSave=function(){return SV.some(k=>rd(k))};
var ultSave=null;/* último texto gravado: já se sabe que é válido */
var saveGame=function(){if(!P||!W||!(P.hp>0))return false;try{var t=JSON.stringify({v:2,seed:W.seed,diff:W.diff,seen:W.seen,P:P,time:G.time});
localStorage.setItem(SV[1],t);if(localStorage.getItem(SV[1])!==t)throw 0;var o=localStorage.getItem(KEY);if(o&&(o===ultSave||alive(rd(KEY))))localStorage.setItem(SV[2],o);
localStorage.setItem(KEY,t);ultSave=t;if(healthy({P:P}))localStorage.setItem(SV[3],t);localStorage.removeItem(SV[1]);salvoT=2;return true}catch(e){toast('Não foi possível salvar: armazenamento cheio ou bloqueado');return false}};
function apply(s){genWorld(s.seed,s.diff);W.seen=s.seen||{};P=s.P;G.time=s.time;migrate();startPlay()}
var loadGame=function(){var a=SV.map(rd),pick=died&&!healthy(a[0])&&healthy(a[3])?a[3]:a.find(alive);
try{if(pick)return apply(pick);var dead=a.find(x=>x);if(!dead)return toast('Nenhum jogo salvo válido');
open_('Save antigo com personagem morto',[{label:'Recuperar no ponto inicial (vida 50)',fn:()=>{var p=dead.P;p.x=p.y=48.5*T;p.hp=50;p.food=Math.max(40,p.food);p.water=Math.max(40,p.water);apply(dead);saveGame()}},{label:'Voltar',fn:mainMenu}],'Não existe cópia anterior com vida.\nItens, construções e missões serão mantidos.',1,mainMenu)}catch(e){mainMenu();toast('Falha ao carregar o save')}};
var oNew=newGame;newGame=function(){try{SV.forEach(k=>localStorage.removeItem(k))}catch(e){}oNew();migrate();saveGame()};
var oStart=startPlay;startPlay=function(){died=false;held={};running=false;autoT=0;SL=0;placing=null;mapOpen=false;levantar();oStart()};
var oPress=press;press=function(k){if(G.playing&&P.hp<=0){died=true;return}oPress(k)};
var oQuests=checkQuests;checkQuests=function(dt){if(P.hp<=0){died=true;return}deliver();oQuests(dt)};

/* ===== LIMITES ===== */
var CAP={curativo:50,agua:100,comida:100};
function room(id){return CAP[id]?Math.max(0,CAP[id]-count(id)):1e9}
var oGive=give;give=function(id,n){if(n>room(id)){toast('Limite de '+IT[id]+': '+CAP[id]);return false}var novo=MAXD[id]&&!owned(id),ok=oGive(id,n);if(ok&&novo)P.dur[id]=MAXD[id];return ok};
function deliver(){for(var k in P.over){var n=Math.min(P.over[k],room(k));if(n>0&&(count(k)||P.inv.indexOf(null)>=0)){if(MAXD[k]&&!owned(k))P.dur[k]=MAXD[k];/* recompensa chega inteira */oGive(k,n);if(!(P.over[k]-=n))delete P.over[k]}}}
var oStore=store;store=function(c){if(c){var it=c.o.items;for(var k in CAP)if(it[k]>CAP[k]){P.over[k]=(P.over[k]||0)+it[k]-CAP[k];it[k]=CAP[k]}}oStore(c);if(!c)return;
var S=UI,draw=S.draw;S.draw=function(){draw();S.els.forEach(e=>{if(e.id==='ga')e.fn=()=>{P.inv.forEach((v,i)=>{if(!v)return;var n=Math.min(v.n,CAP[v.id]?CAP[v.id]-(it[v.id]||0):v.n);if(n<=0)return toast('Baú no limite de '+IT[v.id]);var M=c.o.t==='baug'?40:10;if(!it[v.id]&&Object.keys(it).length>=M)return toast('Baú cheio: '+M+' itens no máximo');it[v.id]=(it[v.id]||0)+n;if(!(v.n-=n))P.inv[i]=null});if(P.eq&&!count(P.eq))P.eq=null;setObj(c.i,c.o)};
if(e.id==='ra')e.fn=()=>{Object.keys(it).forEach(k=>{var n=Math.min(it[k],room(k));if(n>0&&quiet(k,n)&&!(it[k]-=n))delete it[k];else if(it[k])toast('Parte ficou no baú (limite/espaço)')});setObj(c.i,c.o)}})};
/* guardar individual respeita o limite do baú */
var key=S.key;S.key=function(k){var antes=Object.assign({},it);key(k);fix(antes)};var fn=S.draw;S.draw=function(){fn();S.els.forEach(e=>{if(/^b\d/.test(e.id)){var f=e.fn;e.fn=()=>{var a=Object.assign({},it);f();fix(a)}}})};
function fix(a){for(var k in CAP){var x=it[k]-Math.max(CAP[k],0);if(x>0&&it[k]>(a[k]||0)){it[k]-=x;oGive(k,x);toast('Baú no limite de '+IT[k])}}}};
var oInteract=interact;
/* ===== DURABILIDADE ===== */
var MAXD={machado:60,picareta:60,lanca:50,espada:80,tocha:40},FIX={machado:{madeira:2,pedra:1},picareta:{madeira:2,pedra:2},lanca:{madeira:3,pedra:1},espada:{ferro:1,madeira:1},tocha:{madeira:1}};
function owned(id){return count(id)>0||Object.values(W.o).some(o=>o.items&&o.items[id])}
function wear(id){if(!MAXD[id]||P.eq!==id)return;if(--P.dur[id]<=0){P.dur[id]=0;P.eq=null;toast(IT[id]+' quebrou! Repare na mochila')}}
var oHit=hit;hit=function(i,o){var id=o.t==='arvore'?'machado':'picareta',e=P.en;oHit(i,o);if(P.en<e)wear(id)};
var oAtk=attack;attack=function(){if(P.sit!=null)return;var h=foes.map(e=>e.hp),go=cool<=0;oAtk();if(go&&foes.some((e,i)=>e.hp<h[i]))wear(P.eq)};
var oUse=useSlot;useSlot=function(i){var s=P.inv[i];if(s&&P.dur[s.id]===0)return toast(IT[s.id]+' quebrado: repare');oUse(i)};
function repair(id){var d=P.dur[id],n=Math.min(MAXD[id],d+Math.ceil(MAXD[id]/2));if(d>=MAXD[id])return toast('Já está inteira');if(!canPay(FIX[id]))return toast('Faltam materiais');pay(FIX[id]);P.dur[id]=n;toast('Reparado: +'+(n-d));beep(700,.1)}
function repairMenu(){var l=Object.keys(MAXD).filter(id=>count(id)).map(id=>{var d=P.dur[id],n=Math.min(MAXD[id],d+Math.ceil(MAXD[id]/2));return{ico:id,label:IT[id]+'  '+d+'/'+MAXD[id]+' → '+n+'  ('+cost(FIX[id])+')',fn:()=>{if(d>=MAXD[id])return toast('Já está inteira');if(!canPay(FIX[id]))return toast('Faltam materiais');pay(FIX[id]);P.dur[id]=n;toast('Reparado: +'+(n-d));repairMenu()}}});
open_('Reparar ferramentas',l.concat({label:'Voltar',fn:pauseMenu}),'',1,pauseMenu)}


/* ===== PLACA, MARCADOR, CADEIRA ===== */
IT.marcador='Marcador de base';CAT.marcador=6;DESC.marcador='Registra uma placa como base.';REC.push(['marcador',{madeira:1,pedra:1}]);
BUILD.placa=['Placa de identificação',{madeira:3}];BUILD.cadeira=['Cadeira de madeira',{madeira:4}];BUILD.cadeirap=['Cadeira de pedra',{pedra:4,madeira:1}];SOLID.placa=SOLID.cadeira=SOLID.cadeirap=1;
var NAMES=['Minha Base','Abrigo Principal','Casa da Floresta','Refúgio do Lago','Posto da Montanha'];
(function(){var im=IMG.cenario;function mk(){var c=document.createElement('canvas');c.width=(OBJ.length+3)*48;c.height=64;var g=c.getContext('2d'),r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},o=OBJ.length*48;g.drawImage(im,0,0);
r(o+21,36,6,26,'#4a2f1c');r(o+6,16,36,24,'#2b1a10');r(o+8,18,32,20,'#9a6b3c');r(o+8,18,32,3,'#c08f55');[24,30].forEach(y=>r(o+13,y,22,2,'#3a2414'));
[['#4a2f1c','#9a6b3c','#c08f55'],['#3c4048','#7d828c','#a9aeb8']].forEach((p,i)=>{var x=o+48*(i+1);r(x+12,20,24,28,p[0]);r(x+15,23,18,5,p[2]);r(x+15,32,18,5,p[1]);r(x+10,44,28,8,p[1]);r(x+10,44,28,2,p[2]);[12,32].forEach(k=>r(x+k,52,4,10,p[0]))});
OBJ.push('placa','cadeira','cadeirap');IMG.cenario=c}if(im.complete&&im.width)mk();else im.onload=mk})();
var oIcon=icon;icon=function(id,x,y,s){if(id==='marcador'){box(x+s*.3,y+s*.1,s*.1,s*.8,'#6d4a2c');box(x+s*.4,y+s*.1,s*.45,s*.35,'#e0504a');return}oIcon(id,x,y,s);if(MAXD[id]&&P&&P.dur){var f=P.dur[id]/MAXD[id];box(x,y+s-6,s,6,'#000');box(x,y+s-6,s*f,6,f>.5?'#8ac850':f>.2?'#e0a040':'#e0504a')}};
function signMenu(i,o){var b=P.bases.find(b=>b.i===i),m=()=>signMenu(i,o);
open_(o.name||'Placa',[{label:'Trocar nome',fn:()=>{o.name=NAMES[(NAMES.indexOf(o.name)+1)%NAMES.length];setObj(i,o);if(b)b.name=o.name;m()}},
{label:b?'Base registrada':'Registrar como base',fn:()=>{if(b)return;if(!count('marcador'))return toast('Fabrique o Marcador de base');o.name=o.name||NAMES[0];setObj(i,o);P.bases.push({i:i,name:o.name,main:!P.bases.length});saveGame();m()}},
{label:b&&b.main?'★ Base principal':'Definir como principal',fn:()=>{if(!b)return toast('Registre primeiro');P.bases.forEach(x=>x.main=x===b);saveGame();m()}},{label:'Fechar',fn:close_}],'',1)}
var oSet=setObj;setObj=function(i,o){oSet(i,o);if(P&&P.bases&&!(o&&o.t==='placa'))P.bases=P.bases.filter(b=>b.i!==i)};
interact=function(){if(P.sit!=null)return levantar();var i=front(),o=W.o[i],t=o&&o.t;if(t==='placa')return signMenu(i,o);
if(t==='caixa'){if(room('comida')<2||room('agua')<1||room('curativo')<2)return toast('Libere espaço antes (limite de itens)');oInteract();return toast('Caixas: '+Math.min(3,P.stats.caixas)+'/3')}
if(!o&&W.g[i]===1&&P.water>90&&!room('agua'))return toast('Limite de Água: 100');oInteract()};
var oUpd=updatePlayer;updatePlayer=function(dt){var hp=P.hp;if(P.sit!=null){held={};running=false;P.en=Math.min(100,P.en+6*dt)}oUpd(dt);
if(P.eq==='tocha'&&isNight()&&(P.torch=(P.torch||0)+dt)>8){P.torch=0;wear('tocha')}};
var oEn=updateEnemies;updateEnemies=function(dt){var h=P.hp;oEn(dt);if(P.hp<h)levantar()};

/* ===== CAIXAS DA MISSÃO + MIGRAÇÃO ===== */
function freeTile(x,y){for(var r=0;r<9;r++)for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var i=(y+a)*N+x+b;if(x+b>1&&x+b<N-2&&y+a>1&&y+a<N-2&&!W.o[i]&&W.g[i]!==1&&!P.floor[i]&&i!==tileOf(P)&&[1,-1,N,-N].some(n=>!blocked((i+n)%N*T+32,((i+n)/N|0)*T+32)))return i}}
function migrate(){P.floor=P.floor||{};P.stats=P.stats||{};P.dur=P.dur||{};P.over=P.over||{};P.bases=P.bases||[];
for(var id in MAXD)if(P.dur[id]===undefined)P.dur[id]=MAXD[id];
for(var k in CAP){var x=count(k)-CAP[k];if(x>0){P.over[k]=(P.over[k]||0)+x;take(k,x)}}
var falta=3-(P.stats.caixas||0),tem=Object.values(W.o).filter(o=>o.m).length;
[[36,42],[20,36],[78,74]].slice(tem).forEach(p=>{if(tem<falta){var i=freeTile(p[0],p[1]);if(i!==undefined){setObj(i,{t:'caixa',m:1});tem++}}})}

/* ===== MINIMAPA E HUD ===== */
var oHud=drawHUD;drawHUD=function(){oHud();
for(var i=0;i<6;i++){var s=P.inv[i];if(s&&CAP[s.id])text(s.n+'/'+CAP[s.id],594+i*146,908,22,s.n>=CAP[s.id]?'#ff7a6a':'#fff','center')}
if(P.sit!=null)dica('OK: levantar   (descansando: energia +8/s)')};
