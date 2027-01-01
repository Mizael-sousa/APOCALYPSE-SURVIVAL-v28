var ITENS=new Image();ITENS.src='sprites/itens.png';
var ORD='madeira pedra comida agua machado picareta lanca tocha curativo reliquia ferro espada'.split(' ');
var baseIcon=icon;icon=function(id,x,y,s){var n=ORD.indexOf(id);if(n<0)return baseIcon(id,x,y,s);X.drawImage(ITENS,n*32,0,32,32,x,y,s,s)};
var CATS=['Todos','Recursos','Alimentos','Ferramentas','Armas','Consumíveis','Especiais'];
var CAT={madeira:1,pedra:1,ferro:1,comida:2,agua:2,machado:3,picareta:3,tocha:3,lanca:4,espada:4,curativo:5,reliquia:6};
var DESC={madeira:'Troncos para construir e fabricar.',pedra:'Usada em ferramentas e paredes firmes.',ferro:'Minério raro das montanhas. Forja espadas.',comida:'Recupera 30 de fome.',agua:'Recupera 35 de sede.',machado:'Corta árvores mais depressa.',picareta:'Minera pedras mais depressa.',lanca:'Arma de longo alcance.',espada:'A arma mais forte.',tocha:'Ilumina e aquece durante a noite.',curativo:'Recupera 40 de vida.',reliquia:'Objeto do mundo antigo. Não pode ser descartado.'};
function quiet(id,n){var b=P.stats[id],ok=give(id,n);P.stats[id]=b;return ok}
function nomeSlot(n,cx,y){var L=[''],max=114;X.font='bold 17px sans-serif';
n.split(' ').forEach(function(p){var i=L.length-1,t=L[i]?L[i]+' '+p:p;if(X.measureText(t).width<=max||!L[i])L[i]=t;else L.push(p)});
if(L.length>2)L=[L[0],L.slice(1).join(' ')];
L.forEach(function(l,i){while(X.measureText(l).width>max&&l.length>3)l=l.slice(0,-2)+'.';text(l,cx,y-(L.length-1-i)*17,17,'#f4ead0','center')})}
function store(chest){
var S={cat:0,f:'L0',sel:null,els:[],fly:[]},CAP=chest&&chest.o.t==='baug'?40:10;
function keys(){return Object.keys(chest.o.items)}
function list(side){var a=[];if(side==='L'){P.inv.forEach(function(s,i){if(!S.cat||(s&&CAT[s.id]===S.cat))a.push({ref:i,id:s&&s.id,n:s&&s.n})})}else keys().forEach(function(k){if(!S.cat||CAT[k]===S.cat)a.push({ref:k,id:k,n:chest.o.items[k]})});var m=side==='L'?24:CAP;while(a.length<m)a.push({});return a}
function current(){var s=S.sel;if(!s)return null;var q=s.side==='L'?P.inv[s.ref]:chest.o.items[s.ref]&&{id:s.ref,n:chest.o.items[s.ref]};return q||null}
function fly(id,toChest){S.fly.push({id:id,t:Date.now(),a:toChest?470:1340,b:toChest?1340:470})}
function guardar(i,n){var s=P.inv[i];if(!s)return;var id=s.id;if(!chest.o.items[id]&&keys().length>=CAP)return toast('Baú cheio: '+CAP+' itens no máximo');n=Math.min(n,s.n);chest.o.items[id]=(chest.o.items[id]||0)+n;s.n-=n;if(!s.n){P.inv[i]=null;if(P.eq===id&&!count(id))P.eq=null}fly(id,true)}
function retirar(k,n){var h=chest.o.items[k];if(!h)return;n=Math.min(n,h);if(!quiet(k,n))return;chest.o.items[k]-=n;if(!chest.o.items[k])delete chest.o.items[k];fly(k,false)}
function commit(){if(chest)setObj(chest.i,chest.o);beep(620,.07)}
function move(all){var s=S.sel,q=current();if(!q)return;(s.side==='L'?guardar:retirar)(s.ref,all?q.n:1);commit()}
function el(id,x,y,w,h,fn){S.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function btn(id,label,x,y,w,fn){el(id,x,y,w,56,fn);var on=S.f===id;box(x,y,w,56,on?'#ffd23f':'#c9a86a');box(x+3,y+3,w-6,50,on?'#ffd23f':'#2a3448');text(label,x+w/2,y+37,24,on?'#161616':'#f4ead0','center')}
function grid(side,gx){var L=list(side),col=L.length>24?8:6,sz=792/col,r=sz/132;L.forEach(function(c,n){var x=gx+n%col*sz,y=268+(n/col|0)*sz,id=side+n,on=S.f===id,sel=S.sel&&c.id&&S.sel.side===side&&S.sel.ref===c.ref;
el(id,x,y,sz-8,sz-8,function(){if(!c.id)return;S.sel={side:side,ref:c.ref};S.f='b0';beep(500,.05)});
box(x,y,sz-8,sz-8,on?'#ffd23f':sel?'#6fe0c0':'#6d5a3c');box(x+(on?6:3),y+(on?6:3),sz-8-(on?12:6),sz-8-(on?12:6),c.id?'#2c374c':'#1b2231');
if(c.id){icon(c.id,x+26*r,y+12*r-(on?3:0),72*r);if(col===6)nomeSlot(IT[c.id],x+62,y+108);text(c.n,x+114*r,y+30*r,24*r+4,'#ffd23f','right')}
if(side==='L'&&!S.cat&&n<6)box(x+10,y+9,12,12,n===P.hot?'#ffd23f':'#7b8aa8')})}
S.draw=function(){S.els=[];box(0,0,1920,1080,'rgba(4,8,16,.66)');panel(96,54,1728,972);
text(chest?'Baú de armazenamento':'Mochila',128,106,40,'#ffd23f');var used=P.inv.filter(Boolean).length;
text('Mochila '+used+'/24 ('+P.inv.reduce(function(a,s){return a+(s?s.n:0)},0)+' itens)'+(chest?'     Baú '+keys().length+'/'+CAP+' ('+keys().reduce(function(a,k){return a+chest.o.items[k]},0)+' itens)':''),1650,104,24,'#c8d2e6','right');
btn('x',S.volta?'Oficina':'Fechar',1670,70,130,function(){S.volta?S.volta():close_()});
CATS.forEach(function(c,n){btn('t'+n,c,128+n*240,146,230,function(){S.cat=n;S.sel=null});if(S.cat===n)box(138+n*240,204,210,6,'#6fe0c0')});
text(chest?'Seu inventário':'Inventário (1ª linha: barra rápida)',128,252,26,'#c8d2e6');grid('L',128);
var q=current(),s=S.sel;
if(chest){text('Dentro do baú',1002,252,26,'#c8d2e6');grid('R',1002);btn('ga','Guardar tudo',128,802,260,function(){P.inv.forEach(function(v,i){if(v)guardar(i,v.n)});S.sel=null;commit()});btn('ra','Retirar tudo',1002,802,260,function(){keys().forEach(function(k){retirar(k,chest.o.items[k])});S.sel=null;commit()})}
else{panel(960,268,840,520);text('Equipado',990,320,28,'#ffd23f');if(P.eq){icon(P.eq,990,340,128);text(IT[P.eq],1140,396,32);text(DESC[P.eq],1140,436,22,'#c8d2e6');btn('un','Desequipar',1140,456,240,function(){P.eq=null})}else text('Nada nas mãos. Escolha uma ferramenta ou arma.',990,380,24,'#c8d2e6');
text('Barra de atalhos',990,590,28,'#ffd23f');for(var h=0;h<6;h++){var v=P.inv[h];box(990+h*128,610,116,116,h===P.hot?'#ffd23f':'#6d5a3c');box(993+h*128,613,110,110,'#1b2231');if(h===P.hot&&window.moldura)moldura(990+h*128,610,116,116);if(v){icon(v.id,1012+h*128,634,72);text(v.n,1098+h*128,642,22,'#ffd23f','right')}}}
box(128,872,1664,134,'#111826');
if(q){icon(q.id,148,875,128);text(IT[q.id]+'  x'+q.n,296,922,32,'#ffd23f');text(CATS[CAT[q.id]]+(!chest&&MAXD[q.id]?'   •   Durabilidade '+P.dur[q.id]+'/'+MAXD[q.id]+'   •   Reparo: '+cost(FIX[q.id]):''),296,954,20,'#6fe0c0');text(DESC[q.id],296,988,22,'#c8d2e6');
var acts=chest?(s.side==='L'?[['Guardar 1',function(){move(false)}],['Guardar pilha',function(){move(true)}]]:[['Retirar 1',function(){move(false)}],['Retirar pilha',function(){move(true)}]]):[[q.id==='enxada'?'Abrir canteiro':'Usar / equipar',function(){useSlot(s.ref)}],['Pôr no atalho',function(){S.pick=true;S.f='h'+P.hot}],['Descartar 1',function(){if(q.id==='reliquia')return toast('Item especial');take(q.id,1);if(!count(q.id)&&P.eq===q.id)P.eq=null}],['Receitas',craftMenu]];
if(!chest&&MAXD[q.id])acts.splice(1,0,['Reparar',function(){repair(q.id)}]);
acts.forEach(function(a,n){btn('b'+n,a[0],1780-(acts.length-n)*224,911,212,a[1])})}
else text('Escolha um item e aperte A (OK) para ver os detalhes.   RB: categoria   X: mover pilha   B: fechar',960,948,24,'#c8d2e6','center');
if(S.pick&&q){S.els=[];box(0,0,1920,1080,'rgba(4,8,16,.8)');panel(360,330,1200,400);icon(q.id,912,350,96);text('Onde colocar '+IT[q.id]+'?',960,490,36,'#ffd23f','center');
[0,1,2,3,4,5].forEach(function(h){var x=480+h*164,v=P.inv[h],id='h'+h,on=S.f===id;el(id,x,530,140,140,function(){var i=S.sel.ref,t=P.inv[h];P.inv[h]=P.inv[i];P.inv[i]=t;P.hot=h;S.pick=false;S.sel=null;S.f='L'+h;beep(620,.07)});box(x,530,140,140,on?'#ffd23f':'#6d5a3c');box(x+6,536,128,128,'#1b2231');if(v)icon(v.id,x+34,554,72);text(h+1,x+18,562,24,'#f4ead0')});
text('A (OK): colocar   •   B: cancelar',960,712,24,'#c8d2e6','center')}
if(!S.els.some(function(e){return e.id===S.f}))S.f=q?'b0':'L0';
S.fly=S.fly.filter(function(f){var k=(Date.now()-f.t)/280;if(k>=1)return false;icon(f.id,f.a+(f.b-f.a)*k,500-Math.sin(k*3.14)*120,64);return true})};
S.key=function(k){if(!S.els.length)S.draw();var c=S.els.filter(function(e){return e.id===S.f})[0]||S.els[0];
if(k==='a'){c.fn();if(UI===S)S.draw();return}
if(S.pick&&(k==='back'||k==='y'||k==='start')){S.pick=false;S.f='b0';return S.draw()}
if(S.pick&&!/^(a|left|right)$/.test(k))return;
if(k==='back'){if(/^b\d/.test(S.f)&&S.sel){var i=list(S.sel.side).map(function(v){return v.ref}).indexOf(S.sel.ref);S.f=S.sel.side+Math.max(0,i);S.sel=null}else S.volta?S.volta():close_();return}
if(k==='y'||k==='start')return close_();
if(k==='rb'||k==='lb'){S.cat=(S.cat+(k==='rb'?1:6))%7;S.sel=null;S.f='L0';return S.draw()}
if(k==='x'){var m=/^([LR])(\d+)/.exec(S.f);if(chest&&m){var v=list(m[1])[+m[2]];if(v.id){S.sel={side:m[1],ref:v.ref};move(true);S.sel=null;S.draw()}}return}
var d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];if(!d)return;var best=null,bs=1e9;
S.els.forEach(function(e){var dx=e.x+e.w/2-c.x-c.w/2,dy=e.y+e.h/2-c.y-c.h/2,p=dx*d[0]+dy*d[1],o=Math.abs(dx*d[1])+Math.abs(dy*d[0]);if(p>8&&p+o*2.5<bs){bs=p+o*2.5;best=e}});
if(best){S.f=best.id;beep(330,.03);S.draw()}};
UI=S}
var invMenu=function(){store(null)};
var chestMenu=function(i,o){o.items=o.items||{};store({i:i,o:o})};
