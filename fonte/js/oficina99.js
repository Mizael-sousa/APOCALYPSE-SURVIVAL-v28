/* ===== v99: oficina avançada =====
   Máquinas (trabalham com o relógio do jogo, mesmo com você longe), bancadas especializadas,
   ferramentas que evoluem, equipamentos, poções e nível de criação.
   Salvo em P.of99 = {nv,xp,f:{ferramenta:nível},fez:{item:1},ef:{efeito:segundos},g:{}}; a máquina guarda o.q = {r,n,t,v,tt} e o.n (nível). */
(function(){
var C=CAV98,pix=C.pix,por=C.por,memo=C.memo;
function O(){return P.of99||(P.of99={nv:1,xp:0,f:{},fez:{},ef:{},g:{}})}

/* ---------- itens ---------- */
var NOVOS={carvao99:['Carvão',1,'Feito na fornalha com madeira. Combustível para ferro forjado e aço.'],barra99:['Ferro forjado',1,'Barra limpa e forte, da fornalha. Base de máquinas e melhorias.'],aco99:['Aço',1,'Sai da fornalha reforçada. Para equipamentos avançados.'],liga99:['Liga de cristal',1,'Aço com cristal fundido no alto-forno. Para as melhores ferramentas.'],flecha99:['Flecha',4,'Munição da besta. Feita na serraria.'],
besta99:['Besta',4,'Atira flechas em criaturas a até 7 passos.'],martelo99:['Martelo de guerra',4,'Golpe lento e muito forte.'],
elmo99:['Elmo de ferro',6,'Na mochila, reduz 15% do dano de criaturas.'],peitoral99:['Peitoral de aço',6,'Na mochila, reduz pela metade o dano de criaturas. Substitui a armadura e o colete.'],botas99:['Botas de viagem',6,'Na mochila, você anda 12% mais rápido.'],capa99:['Capa de inverno',6,'Na mochila, o frio não tira sua vida.'],
pocao99:['Poção de vida',5,'Recupera 80 de vida.'],vigor99:['Elixir de vigor',5,'Enche a energia e deixa você 20% mais rápido por 90 segundos.'],forca99:['Elixir de força',5,'Seus golpes causam 40% mais dano por 90 segundos.'],casca99:['Elixir de pedra',5,'Você recebe 35% menos dano de criaturas por 90 segundos.']};
for(var k in NOVOS){IT[k]=NOVOS[k][0];CAT[k]=NOVOS[k][1];DESC[k]=NOVOS[k][2]}
TOOLS.push('besta99','martelo99');MAXD.besta99=70;FIX.besta99={tabua:1,fibra:2};MAXD.martelo99=90;FIX.martelo99={barra99:1,madeira:2};FERR_ICO.besta99=[36,-.5];FERR_ICO.martelo99=[42,-.9];
DESC.armadura='Na mochila, reduz 30% do dano de criaturas.';DESC.colete='Na mochila, reduz 40% do dano de criaturas.';
var BASE={besta99:36,martelo99:52};

/* ---------- máquinas e bancadas. Receita: [item, quantos saem, custo, minutos, nível de criação, nível da máquina, experiência] ---------- */
var E={
fornalha99:{n:['Fornalha de pedra','Fornalha reforçada','Alto-forno'],c:{pedra:15,madeira:4},nv:1,up:[{barra99:4,pedra:10},{aco99:4,cristal:4,pedra:15}],t:'Faz carvão, ferro forjado, vidro e aço. Trabalha mesmo com você longe.',v:'Fundir',r:[['carvao99',2,{madeira:2},10,1,1,2],['barra99',1,{ferro:2,carvao99:1},20,1,1,5],['vidro',2,{pedra:2,carvao99:1},12,1,1,3],['aco99',1,{barra99:2,carvao99:2},40,4,2,10],['liga99',1,{aco99:1,cristal:3},60,7,3,18]]},
serra99:{n:['Serraria','Serraria de ferro','Serraria a vapor'],c:{madeira:14,ferro:4},nv:1,up:[{barra99:4,tabua:6},{aco99:4,pecas:4}],t:'Rende mais madeira processada que fazer à mão e corta flechas.',v:'Serrar',r:[['tabua',3,{madeira:3},8,1,1,2],['fibra',2,{madeira:2},10,1,1,2],['flecha99',8,{madeira:2,ferro:1},15,3,1,5]]},
recicla99:{n:['Recicladora','Recicladora dupla','Recicladora industrial'],c:{barra99:4,pecas:3,tabua:4},nv:3,up:[{barra99:5,componentes:1},{aco99:4,componentes:3}],t:'Transforma sucata em peças, ferro e componentes.',v:'Reciclar',r:[['pecas',1,{sucata:2},12,3,1,3],['ferro',1,{sucata:2},14,3,1,3],['componentes',1,{pecas:1,vidro:1},25,4,2,7],['ferro',2,{pedra:12},30,5,2,5]]},
bigorna99:{n:['Bigorna'],c:{barra99:5,madeira:5},nv:2,t:'Evolui ferramentas e forja armas e armaduras.',v:'Forjar',r:[['elmo99',1,{barra99:4,couro:2},0,3,1,18],['besta99',1,{barra99:3,tabua:3,fibra:4},0,3,1,20],['martelo99',1,{aco99:3,madeira:4},0,5,1,28],['peitoral99',1,{aco99:6,couro:3},0,6,1,40]]},
costura99:{n:['Mesa de costura'],c:{tabua:6,barra99:1,tecido:2},nv:2,t:'Tecido e roupas gastando menos material.',v:'Costurar',r:[['tecido',1,{fibra:2},0,1,1,2],['curativo',2,{tecido:1,agua:1},0,2,1,3],['armadura',1,{couro:3,tecido:2},0,2,1,12],['botas99',1,{couro:3,tecido:2},0,3,1,18],['capa99',1,{couro:2,tecido:4},0,4,1,20]]},
alquimia99:{n:['Mesa de alquimia'],c:{vidro:4,pedra:6,tabua:3},nv:3,t:'Poções com cogumelos e pedras das cavernas.',v:'Preparar',r:[['pocao99',1,{cogumelo98:2,agua:1,vidro:1},0,3,1,8],['vigor99',1,{cogumelo98:1,comida:2,vidro:1},0,4,1,10],['forca99',1,{ambar98:1,agua:1,vidro:1},0,5,1,12],['casca99',1,{safira98:1,agua:1,vidro:1},0,6,1,14]]}};
var VEL=[1,1.5,2.25],LOTE=[5,10,20],UNICO={besta99:1,martelo99:1,elmo99:1,peitoral99:1,botas99:1,capa99:1,armadura:1};
for(k in E){BUILD[k]=[E[k].n[0],E[k].c];SOLID[k]=1;INT[k]=1;USO[k]=0}
TABS.splice(1+TABS.findIndex(function(t){return t[0]==='Móveis'}),0,['Máquinas',Object.keys(E)]);
var inf=window.INFO;window.INFO=function(k){return E[k]?E[k].t:inf?inf(k):''};

/* ---------- ferramentas que evoluem ---------- */
IT.vara103='Vara de pescar';/* o resto da vara está em pesca103.js */
var EVO=['machado','picareta','lanca','espada','enxada','foice','regador','besta99','martelo99','vara103'],SUF=['','',' de ferro',' de aço',' de cristal',' ancestral'],COR=['','','#dfe9f2','#5f97e6','#3fe0f0','#ffc928'],DURA=[1,1,1.5,2,3,4.5],NOMES={};
var PRECO=[0,0,[{barra99:2,madeira:3},2,15],[{aco99:2,couro:1},4,30],[{liga99:2,tabua:3},7,50],[{liga99:3,nucleo98:1},9,90]];
EVO.forEach(function(id){NOMES[id]=IT[id]});
function NT(id){return P&&P.of99&&P.of99.f[id]||1}window.NT99=NT;
function nomes(){EVO.forEach(function(id){IT[id]=NOMES[id]+SUF[NT(id)]})}
function efeito(id,n){var d=' Dura '+String(DURA[n]).replace('.',',')+'x.';return id==='machado'||id==='picareta'?(n>4?'1 golpe, +':Math.ceil(6/(n+1))+' golpes, +')+(n-1)+(id==='machado'?' madeira':' pedra')+'.'+d:id==='vara103'?'Linha '+(18*(n-1))+'% mais firme, lança mais longe e atrai peixes raros.'+d:id==='regador'?'Leva água para '+(36+18*(n-1))+' plantas.':id==='enxada'?'Gasta menos energia.'+d:id==='foice'?'+'+n+' comida por planta.'+d:'Dano +'+(25*(n-1))+'%.'+d}
Object.defineProperty(window,'REGA85',{configurable:true,get:function(){return 36+18*(NT('regador')-1)},set:function(){}});
var ht=hit;hit=function(i,o){var id=o.t==='arvore'?'machado':'picareta',n=P.eq===id?NT(id):1,vivo=W.o[i];if(n>1&&P.en>=3)o.h=(o.h||0)+n-1;ht(i,o);if(n>1&&vivo&&(vivo.t==='arvore'||vivo.t==='pedra')&&!W.o[i])recebe(id==='machado'?'madeira':'pedra',n-1)};
var resto={},we=wear;wear=function(id){var n=NT(id);if(n>1&&P.eq===id){resto[id]=(resto[id]||0)+1/DURA[n];if(resto[id]<1)return;resto[id]--}we(id)};
var da=danoArma;danoArma=function(){var d=da(),q=P.eq,o=P.of99;if(BASE[q])d*=BASE[q]/8;if(EVO.indexOf(q)>=0&&!/enxada|foice|regador|vara103/.test(q))d*=1+.25*(NT(q)-1);return d*(o&&o.ef.forca>0?1.4:1)};

/* ---------- nível de criação ---------- */
var MAXN=10,BAN=null;function meta(n){return 30+20*(n-1)}
function abre(n){var l=[];for(var k in E){if(E[k].nv===n&&n>1)l.push(E[k].n[0]);E[k].r.forEach(function(r){if(r[4]===n&&n>1&&l.indexOf(NOVOS[r[0]]?NOVOS[r[0]][0]:IT[r[0]])<0&&NOVOS[r[0]])l.push(NOVOS[r[0]][0])})}PRECO.forEach(function(p,i){if(p&&p[1]===n)l.push('Ferramentas'+SUF[i])});return l}
function ganha(x,id){var o=O();if(id&&!o.fez[id]){o.fez[id]=1;x+=10}if(o.nv>=MAXN)return;o.xp+=x;while(o.nv<MAXN&&o.xp>=meta(o.nv)){o.xp-=meta(o.nv);o.nv++;BAN={t:Date.now(),n:o.nv,l:abre(o.nv)};[523,659,784,1046].forEach(function(f,n){setTimeout(function(){beep(f,.2,'triangle',.09)},n*110)})}if(o.nv>=MAXN)o.xp=0}
function faixa(){if(!BAN)return;var q=(Date.now()-BAN.t)/1000;if(q>4.5){BAN=null;return}var a=Math.min(1,q*4,(4.5-q)*2);X.save();X.globalAlpha=Math.max(0,a);box(545,190,1050,150,'rgba(10,8,14,.94)');box(545,190,1050,4,'#ffd23f');box(545,336,1050,4,'#ffd23f');texto('Nível de criação '+BAN.n+'!',1070,250,46,'#ffd23f','center');texto(BAN.l.length?'Liberou: '+BAN.l.join(', '):'Suas máquinas ficaram mais rápidas',1070,306,30,'#fff4d6','center',1010);X.restore()}
window.OF99={fez:function(id){ganha(4,id)},ganha:ganha,nv:function(){return O().nv},trava:function(id){var e=E[id];return e&&O().nv<e.nv?'Nível de criação '+e.nv:''},barra:function(x,y,w){var o=O(),f=o.nv>=MAXN?1:o.xp/meta(o.nv);ink('Nível de criação '+o.nv,x,y,30);box(x,y+12,w,20,'#5a2e10');box(x+3,y+15,(w-6)*f,14,'#e0a020');box(x+3,y+15,(w-6)*f,5,'#ffd76a')},E:E,O:O,EVO:EVO,PRECO:PRECO};

/* ---------- motor das máquinas ---------- */
function pronta(o){var q=o.q;return q?Math.max(0,Math.min(q.n,Math.floor((G.time-q.t)*q.v/q.tt+1e-6))):0}
function anda(o){return !!o.q&&pronta(o)<o.q.n}
function recolher(i){var o=W.o[i],q=o.q,n=pronta(o);if(!n)return 0;var r=E[o.t].r[q.r];recebe(r[0],r[1]*n);ganha(r[6]*n,r[0]);q.n-=n;q.t+=n*q.tt/q.v;if(q.n<=0)delete o.q;setObj(i,o);toast('Recolheu: '+r[1]*n+' '+IT[r[0]]);beep(780,.15);return n}
function vezes(c,n){var r={};for(var k in c)r[k]=c[k]*n;return r}
function maximo(c){var m=99;for(var k in c)m=Math.min(m,Math.floor(count(k)/c[k]));return m}

/* ---------- arte: pontos em 2x, com contorno, como o resto do jogo ---------- */
var PD=['#b4b0a8','#8a857e','#57524f'],MD=['#d09a5e','#a8713f','#7d4f2b'],FE=['#dfe6ee','#8f9aa6','#525b66'],TJ=['#c77a56','#9a5238','#642f22'];
function pedras(R,x,y,w,h,c){R(c[1],x,y,w,h);for(var j=0;j<h;j+=5)for(var i=(j/5%2?-4:0);i<w;i+=8){var a=Math.max(0,i),b=Math.min(w,i+7);if(b<=a)continue;R((i*7+j*3)%5<2?c[0]:c[1],x+a,y+j,b-a,1);R(c[2],x+a,y+Math.min(h-1,j+4),b-a+1>w-a?w-a:b-a+1,1);if(i+7<w&&i+7>=0)R(c[2],x+i+7,y+j,1,Math.min(5,h-j))}}
var ART={
fornalha99:function(n,f,on){return pix(44,62,function(Q,R,L){/* chaminé */pedras(R,28,2,10,20,n>1?TJ:PD);R(n>1?FE[1]:PD[0],26,2,14,4);R(n>1?FE[0]:PD[0],26,2,14,1);
/* corpo abaulado */Q(21,26,18,10,n>1?TJ:PD);pedras(R,3,25,36,33,n>1?TJ:PD);R((n>1?TJ:PD)[2],3,55,36,4);R((n>1?TJ:PD)[0],3,25,1,30);
if(n>1){R(FE[1],3,29,36,3);R(FE[0],3,29,36,1);R(FE[2],3,51,36,3);[6,19,34].forEach(function(x){R('#fff',x,30,1,1);R(FE[0],x,52,1,1)})}
/* boca */Q(21,43,11,10,'#2a1712');R('#2a1712',10,43,23,11);R((n>1?FE:PD)[2],9,54,25,2);if(on){var a=[0,1,-1,0][f];Q(21,48,9,6,'#d8481c');Q(21+a,48,7,6+(f%2),'#f08a24');Q(20-a,49,5,4+(f%2),'#ffd76a');R('#fff3b0',19+a,49,3,3);R('#f08a24',13,40+f%2*2,2,4);R('#f08a24',27,41-f%2*2,2,4)}else{Q(21,52,8,2,'#4a3a34');R('#6b5a52',17,51,3,1);R('#6b5a52',24,52,3,1)}
[13,18,23,28].forEach(function(x){R(FE[2],x,47,1,7)});
if(n>2){/* alto-forno: cristal e ouro */[[6,16],[13,10]].forEach(function(p,i){for(var j=0;j<11;j++){var l=Math.min(3,j*.6);R('#7cc4ff',p[0]-l,p[1]+j,l*2+1,1);R('#e6f6ff',p[0]-l,p[1]+j,1,1)}});R('#ffd23f',3,33,36,1);R('#ffd23f',18,26,7,4);R('#7cc4ff',20,27,3,2)}})},
serra99:function(n,f,on){return pix(48,44,function(Q,R,L){/* pés */[5,39].forEach(function(x){R(MD[2],x,26,5,16);R(MD[1],x,26,3,16)});R(MD[2],8,34,32,3);if(n>1){R(FE[2],4,39,7,4);R(FE[2],38,39,7,4);R(FE[0],4,39,7,1);R(FE[0],38,39,7,1)}
/* disco */var d=on?f:0;Q(24,18,13,13,FE[1]);Q(24,18,11,11,FE[0]);for(var k=0;k<12;k++){var g=k*.5236+d*.13;R(FE[2],24+Math.cos(g)*13,18+Math.sin(g)*13,2,2)}for(k=0;k<3;k++){g=k*2.094+d*.5;L(FE[1],24,18,24+Math.cos(g)*9,18+Math.sin(g)*9,1)}Q(24,18,3,3,FE[2]);
/* tampo e tora */R(MD[1],2,22,44,7);R(MD[0],2,22,44,2);R(MD[2],2,28,44,1);R('#2a1712',23,22,3,5);R(MD[2],27+(on?f%2:0),15,17,7);R('#8a5a34',27+(on?f%2:0),15,17,2);Q(28+(on?f%2:0),18.5,2.5,3.5,['#f0cf9a','#e0b070','#c08a4a']);
if(n>2){R(TJ[1],3,8,7,14);R(TJ[0],3,8,2,14);R(FE[1],2,6,9,3)}R('#e6c98a',12,40,8,2);R('#e6c98a',22,41,10,1);if(on)[[14,31],[20,34],[30,32],[18,37]].forEach(function(p,i){R('#f0d8a0',p[0]+f*(i%2?1:-1),p[1]+f,1,1)})})},
recicla99:function(n,f,on){return pix(46,52,function(Q,R,L){var c=n>2?['#8fb0d0','#567a9c','#334d66']:['#93b07a','#5f7f4e','#3c5433'];/* funil */for(var j=0;j<10;j++)R(j%9?FE[1]:FE[0],6+j*.8,4+j,34-j*1.6,1);R(FE[2],8,4,30,2);R('#8a5a34',15,1,6,4);R('#b9a890',23,2,7,3);
R(c[1],5,14,36,32);R(c[0],5,14,36,2);R(c[0],5,14,2,32);R(c[2],38,14,3,32);R(c[2],5,43,36,3);R('#1c1f24',9,19,28,13);
function eng(x,y,r,s){for(var k=0;k<8;k++){var g=k*.785+(on?f*.2*s:0);R(FE[0],x+Math.cos(g)*r-1,y+Math.sin(g)*r-1,3,3)}Q(x,y,r-1,r-1,FE[1]);Q(x,y,2,2,'#1c1f24')}eng(17,25,6,1);eng(29,26,5,-1);
R('#1c1f24',14,36,18,6);R(FE[2],14,42,18,2);if(on){R('#ffd23f',34,35,3,3);R(FE[0],17+f*2,39,4,2)}else R('#a83a2c',34,35,3,3);[8,35].forEach(function(x){R(FE[2],x,46,5,4)});if(n>1){R('#ffd23f',5,33,36,1);for(var k=5;k<40;k+=6)R('#2a2a2a',k,33,3,1)}})},
bigorna99:function(){return pix(50,58,function(Q,R,L){/* parede de ferramentas */R(MD[2],4,3,42,27);for(var j=0;j<3;j++){R(MD[1],5,4+j*9,40,8);R(MD[0],5,4+j*9,40,1)}R(MD[2],5,28,3,26);R(MD[2],42,28,3,26);
L(MD[0],11,8,11,24,2);R(FE[1],8,7,8,5);R(FE[0],8,7,8,1);L(FE[1],20,7,24,24,2);L(FE[1],26,7,22,24,2);Q(23,15,1,1,'#fff');L(MD[0],31,9,31,25,1);Q(32,8,3,4,FE);L(MD[0],38,8,38,25,2);R(FE[1],36,8,7,4);R(FE[0],36,8,7,1);
/* cepo e bigorna */Q(25,52,13,4,MD[2]);R(MD[1],13,42,24,10);R(MD[0],13,42,3,10);R(MD[2],33,42,4,10);R(FE[2],13,45,24,2);R(FE[2],19,37,12,5);R(FE[1],19,37,4,5);R(FE[1],9,31,30,6);R(FE[0],9,31,30,2);R(FE[2],9,36,30,1);R(FE[1],39,32,5,3);R(FE[0],39,32,4,1);R(FE[1],6,32,3,2);L(MD[0],24,29,34,26,2);R(FE[2],19,26,7,5);R(FE[0],19,26,7,1)})},
costura99:function(){return pix(48,48,function(Q,R,L){[4,40].forEach(function(x){R(MD[2],x,28,4,17);R(MD[1],x,28,2,17)});R(MD[1],2,23,44,6);R(MD[0],2,23,44,2);R(MD[2],2,28,44,1);R(MD[2],26,29,14,9);R(MD[0],27,30,12,7);R('#ffd23f',32,33,2,2);
/* rolos de pano */[['#c8483c','#8f2c28',4],['#3f78c0','#2a5288',9],['#e0b040','#a87a1e',14]].forEach(function(c){R(c[0],c[2],11,4,12);R(c[1],c[2]+3,11,1,12);R('#f4ead0',c[2]+1,10,2,1)});
/* máquina */R('#2c2f38',21,20,22,3);R('#3c414e',36,8,6,12);R('#3c414e',23,8,19,5);R('#5a6172',23,8,19,1);R('#3c414e',23,12,4,5);R(FE[0],24,17,1,4);Q(43,11,3,4,FE);R('#ffd23f',29,10,5,1);R('#c8483c',31,5,3,3);/* pano */R('#e8e0cc',17,21,12,3);R('#cfc4a6',17,23,11,8);R('#e8e0cc',17,23,2,8)})},
alquimia99:function(n,f){return pix(48,52,function(Q,R,L){[4,39].forEach(function(x){R(PD[2],x,32,5,17);R(PD[1],x,32,3,17)});pedras(R,2,27,44,7,PD);R(PD[0],2,27,44,1);R(MD[1],6,40,36,3);R(MD[0],6,40,36,1);[['#e0504a',10],['#4db4f5',17],['#8fd15a',25],['#c07ae0',33]].forEach(function(c){R(c[0],c[1],36,4,4);R('#fff',c[1],36,1,2);R(MD[0],c[1]+1,34,2,2)});
/* caldeirão */Q(15,20,10,8,['#5a6172','#3c414e','#22252e']);R('#22252e',5,14,21,3);R('#6fe07a',7,14,17,2);R('#c8ffb0',9+f*3,13-(f%2),2,2);R('#8ff07a',18-f*2,12-(f%3),2,2);
/* retorta e frasco */L('#bfe6f0',33,9,33,16,2);Q(34,21,6,6,['#eafaff','#9fd6ea','#6aa8c4']);Q(34,23,5,3.5,'#c07ae0');R('#fff',31,18,2,2);L('#bfe6f0',34,9,27,12,1);R(MD[0],32,7,4,2);R('#f4ead0',40,23,5,4);R('#c8483c',41,24,3,1);R('#fff3b0',42,18+f%2,2,2);R('#f08a24',42,20,2,1)})}};
var FASE={fornalha99:4,serra99:4,recicla99:4,alquimia99:4};
function arte(t,n,on){var f=(on||t==='alquimia99')&&FASE[t]?(clock*(t==='serra99'?14:t==='alquimia99'?4:8)|0)%4:0;return memo('of'+t+n+f+(on?1:0),function(){return ART[t](n,f,on)})}
var FUM={};function fumaca(i,x,y,c){if(!CFG.part||Math.random()>.12)return;parts.push({x:x+Math.random()*8-4,y:y,vx:10+Math.random()*12,vy:-70-Math.random()*25,l:.5,c:c})}
function pinta(t,o,x,y,i){var on=anda(o),n=o.n||1;shadow(x,y-4,t==='bigorna99'?40:38);por(arte(t,n,on),x,y+2);if(i==null)return;
if(t==='fornalha99'&&on){LUZES.push([x,y-30,210+30*n+Math.sin(clock*11+i)*10,.55]);fumaca(i,x+22,y-122,'#8d8984')}else if(t==='serra99'&&on)fumaca(i,x,y-50,'#e6c98a');else if(t==='alquimia99')LUZES.push([x,y-40,110,0]);
if(pronta(o)){var h=y-(t==='fornalha99'?140:118)+Math.sin(clock*4)*5;box(x-24,h-24,48,48,'#0b0f18');box(x-21,h-21,42,42,on?'#3f5f8a':'#3f7a3a');icon(E[t].r[o.q.r][0],x-17,h-17,34);box(x-4,h+24,8,5,'#0b0f18')}}
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t;if(!E[t])return dw(q);pinta(t,q.o,q.x+32,q.oy+62,(q.oy/T|0)*N+(q.x/T|0));return true};
var th=thumb;thumb=function(k,x,y,w){if(!E[k])return th(k,x,y,w);var c=arte(k,1,false),e=Math.min(w*1.25/c.height,w*1.1/c.width),s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x+(w-c.width*e)/2,y+w*1.25-c.height*e,c.width*e,c.height*e);X.imageSmoothingEnabled=s};

/* ícones 20x20 */
function lingote(c,m){return pix(20,20,function(Q,R,L,p){[[3,10],[9,10],[6,4]].forEach(function(b){for(var j=0;j<6;j++)R(j<2?c[0]:j<4?c[1]:c[2],b[0]-(j>>1)+1,b[1]+j,6+(j>>1)*1,1);R('#fff',b[0]+2,b[1],2,1)});if(m)R(m,8,5,2,2)})}
function frasco(c,d){return pix(20,20,function(Q,R){R(MD[1],8,2,4,3);R('#dff4fa',8,5,4,3);Q(10,13,6,5,['#eafaff','#bfe6f0','#8cc4d8']);Q(10,14,5,4,c);R(d,6,13,8,1);R('#fff',7,11,2,2);R(d,11,15,1,1)})}
var ICO={carvao99:function(){return pix(20,20,function(Q,R){Q(7,13,5,4,['#5a5a66','#33333d','#1b1b22']);Q(13,13,5,4,['#5a5a66','#33333d','#1b1b22']);Q(10,7,5,4,['#6b6b78','#3c3c48','#22222a']);R('#9a9aaa',8,5,2,1);R('#9a9aaa',5,11,1,1);R('#e0662c',12,12,2,1)},'#0c0c10')},barra99:function(){return lingote(['#c9b8a8','#94806e','#5c4a3e'])},aco99:function(){return lingote(['#e4eefa','#8ba4c2','#4c637f'])},liga99:function(){return lingote(['#d8fbff','#4cc8e6','#2472a8'],'#fff')},
flecha99:function(){return pix(20,20,function(Q,R,L){[[0,0],[4,3]].forEach(function(o){L(MD[0],3+o[0],15-o[1]+o[1],13+o[0],5+o[1],1);R(FE[0],12+o[0],3+o[1],3,3);R('#fff',14+o[0],3+o[1],1,1);R('#d8483c',2+o[0],13+o[1],2,2);R('#f0705a',4+o[0],15+o[1]-1,2,1)})})},
besta99:function(){return pix(20,20,function(Q,R,L){L(MD[1],3,16,14,5,2);L(MD[0],3,16,13,6,1);L(FE[1],7,2,13,4,2);L(FE[1],13,4,17,7,2);L(FE[1],17,7,18,12,2);L(FE[0],7,2,13,4,1);L('#f4ead0',7,3,10,9,1);L('#f4ead0',10,9,17,13,1);R(FE[0],15,3,2,2)})},
martelo99:function(){return pix(20,20,function(Q,R,L,p){L(MD[1],3,16,12,7,2);L(MD[0],3,16,11,8,1);for(var i=0;i<9;i++)for(var j=0;j<6;j++)p(8+i*.75+j*.75,7-i*.75+j*.75+2-.5,j<2?FE[0]:j<4?FE[1]:FE[2]);R('#ffd23f',12,7,2,2)})},
elmo99:function(){return pix(20,20,function(Q,R){Q(10,9,7,7,FE);R(FE[1],3,9,15,6);R(FE[0],3,9,2,6);R(FE[2],15,9,3,6);R('#1c1f24',5,10,10,2);R('#1c1f24',9,10,2,6);R(FE[0],9,2,2,7);R('#c8483c',9,1,3,2)})},
peitoral99:function(){return pix(20,20,function(Q,R){var c=['#e4eefa','#8ba4c2','#4c637f'];Q(4,6,3,3,c);Q(16,6,3,3,c);R(c[1],5,4,11,13);R(c[0],5,5,3,10);R(c[2],13,5,3,12);R('#1c1f24',8,3,5,3);R(c[0],10,7,1,9);R('#ffd23f',6,13,9,1);R('#ffd23f',9,9,3,2)})},
botas99:function(){return pix(20,20,function(Q,R){[[3,0],[11,2]].forEach(function(o){var x=o[0],y=o[1];R('#a8622e',x,3+y,5,10);R('#c98a4a',x,3+y,2,10);R('#f0e0c0',x,2+y,5,2);R('#a8622e',x,11+y,7,4);R('#4a2a14',x,14+y,7,2);R('#ffd23f',x+2,8+y,2,1)})})},
capa99:function(){return pix(20,20,function(Q,R){Q(10,5,5,3,['#fff','#f0ead8','#cfc4a6']);for(var j=0;j<12;j++)R(j%12<10?'#3f78c0':'#f0ead8',6-j*.3,6+j,9+j*.6,1);for(j=0;j<10;j++){R('#6fa4e0',6-j*.3,7+j,2,1);R('#2a5288',13+j*.3,7+j,2,1)}R('#ffd23f',9,7,3,2)})},
pocao99:function(){return frasco(['#ff8a80','#e03c3c','#9a2028'],'#ffd0c8')},vigor99:function(){return frasco(['#c8f080','#7ac83c','#3f8a24'],'#f0ffd0')},forca99:function(){return frasco(['#ffd76a','#f08a24','#b8540f'],'#fff3b0')},casca99:function(){return frasco(['#a8c8ff','#4a7ae0','#2a4494'],'#e0ecff')}};
function img(c,x,y,s){var q=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x,y,s,s);X.imageSmoothingEnabled=q}
/* ferramenta evoluída: a ponta ganha a cor do material */
function tinta(id,n){var f=FERR[id],r=f&&ATLAS85[f[0]],k='ti'+id+n;if(f?!(r&&ATLAS.width):!ICO[id]&&!(CRU85.im.complete&&CRU85.im.width))return null;return memo(k,function(){var w=f?r[2]:32,h=f?r[3]:32,c=document.createElement('canvas'),m=document.createElement('canvas');c.width=m.width=w;c.height=m.height=h;var g=c.getContext('2d'),u=m.getContext('2d');g.imageSmoothingEnabled=u.imageSmoothingEnabled=false;
[g,u].forEach(function(z){if(f)z.drawImage(ATLAS,r[0],r[1],w,h,0,0,w,h);else if(ICO[id])z.drawImage(ICO[id](),0,0,32,32);else z.drawImage(CRU85.im,CRU85.ord.indexOf(id)*32,0,32,32,0,0,32,32)});
var x0=f?f[2]:6,y0=f?f[3]:26,a=f?f[4]:-.785,d=Math.max(w,h)*.8,q=u.createLinearGradient(x0,y0,x0+Math.cos(a)*d,y0+Math.sin(a)*d),cor=COR[n];if(id==='regador'){q=u.createLinearGradient(0,0,0,h);q.addColorStop(0,cor)}else{q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.45,'rgba(0,0,0,0)');q.addColorStop(.65,cor)}q.addColorStop(1,cor);
u.globalCompositeOperation='source-in';u.fillStyle=q;u.fillRect(0,0,w,h);g.globalCompositeOperation='multiply';g.globalAlpha=.85;g.drawImage(m,0,0);g.globalCompositeOperation='screen';g.globalAlpha=.3;g.drawImage(m,0,0);return c})}
function barraDur(id,x,y,s){if(!MAXD[id]||!P||!P.dur)return;var f=(P.dur[id]===undefined?MAXD[id]:P.dur[id])/MAXD[id];box(x,y+s-6,s,6,'#000');box(x,y+s-6,s*f,6,f>.5?'#8ac850':f>.2?'#e0a040':'#e0504a')}
function pontos(n,x,y,s){var u=Math.max(3,s/14|0);for(var i=1;i<n;i++){box(x+(i-1)*(u*2+2),y,u*2+1,u*2+1,'#1c1418');box(x+(i-1)*(u*2+2)+1,y+1,u*2-1,u*2-1,COR[n])}}
function cru(id,x,y,s){var n=EVO.indexOf(id)>=0?NT(id):1,c=n>1&&tinta(id,n);if(c){var e=s/Math.max(c.width,c.height)*(FERR[id]?.88:1);X.drawImage(c,x+(s-c.width*e)/2,y+(s-c.height*e)/2,c.width*e,c.height*e);return true}if(ICO[id]){img(memo('ic'+id,ICO[id]),x,y,s);return true}return false}
var ic=icon;icon=function(id,x,y,s){if(!ICO[id]&&(EVO.indexOf(id)<0||NT(id)<2))return ic(id,x,y,s);if(!cru(id,x,y,s))return ic(id,x,y,s);barraDur(id,x,y,s);if(NT(id)>1)pontos(NT(id),x,y,s)};
icon.cru=function(id,x,y,s){if(!cru(id,x,y,s))CRU85.f(id,x,y,s)};
var EU=0,dj=desenhaJogador;desenhaJogador=function(){EU=1;dj();EU=0};
var fe=ferramenta;ferramenta=function(id,x,y,g,esp,lado){var n=EU?NT(id):1,f=FERR[id],c=n>1&&f&&tinta(id,n);if(!c)return fe(id,x,y,g,esp,lado);var s=X.imageSmoothingEnabled;X.save();X.translate(x,y);if(esp)X.scale(-1,1);X.rotate(g-f[4]);X.imageSmoothingEnabled=true;X.drawImage(c,-f[2]*f[1],-f[3]*f[1],c.width*f[1],c.height*f[1]);X.restore();X.imageSmoothingEnabled=s};

/* ---------- tela da máquina / bancada ---------- */
/* botão mais próximo na direção da seta */
function vizinho(els,c,k){var d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];if(!d)return null;var b=null,bs=1e9;els.forEach(function(a){if(a===c)return;var dx=a.x+a.w/2-c.x-c.w/2,dy=a.y+a.h/2-c.y-c.h/2,p=dx*d[0]+dy*d[1],q;if(d[0])q=Math.max(0,a.y-c.y-c.h,c.y-a.y-a.h)+Math.abs(dy)*.2;else q=Math.max(0,a.x-c.x-c.w,c.x-a.x-a.w)+Math.abs(dx)*.15;if(p>8&&p+q*2.5<bs){bs=p+q*2.5;b=a}});return b}
OF99.vizinho=vizinho;OF99.quadro=quadro;
function quadro(x,y,w,h,c,f){box(x,y,w,h,'#0b0f18');box(x+3,y+3,w-6,h-6,c);box(x+8,y+8,w-16,h-16,f);[[x,y],[x+w-8,y],[x,y+h-8],[x+w-8,y+h-8]].forEach(function(p){box(p[0],p[1],8,8,'#0b0f18')})}
function bar(x,y,w,h,f,c){box(x,y,w,h,'#05080f');box(x+3,y+3,w-6,h-6,'#2a3448');if(f>0)box(x+3,y+3,Math.max(4,(w-6)*Math.min(1,f)),h-6,c)}
function seg(m){m=Math.ceil(m);return m<60?m+' s':(m/60|0)+' min'+(m%60?' '+m%60+' s':'')}
function paragrafo(s,x,y,t,c,w){var l='',n=0;X.font='bold '+t+'px sans-serif';String(s).split(' ').forEach(function(p){if(X.measureText(l+p).width>w){texto(l,x,y+n*(t+8),t,c);n++;l=''}l+=p+' '});texto(l,x,y+n*(t+8),t,c);return n+1}
function tela(i){var o=W.o[i],e=E[o.t],forja=o.t==='bigorna99',S={els:[],f:'c0',j:0,n:1,modo:forja?'evo':'rec',t0:Date.now(),back:close_};
function lista(){if(S.modo==='evo')return EVO.filter(function(id){return count(id)}).map(function(id){var n=NT(id),p=PRECO[n+1];return{evo:id,id:id,n:n,c:p?p[0]:{},nv:p?p[1]:0,xp:p?p[2]:0,max:!p,mn:1}});
return e.r.map(function(r,k){return{k:k,id:r[0],q:r[1],c:r[2],t:r[3],nv:r[4],mn:r[5],xp:r[6]}})}
function vel(){return VEL[(o.n||1)-1]*(1+.05*(O().nv-1))}
function lim(c){return c.t?LOTE[(o.n||1)-1]:UNICO[c.id]?1:10}
function motivo(c){if(c.max)return'No nível máximo';if(O().nv<c.nv)return'Precisa do nível de criação '+c.nv;if((o.n||1)<c.mn)return'Precisa de: '+e.n[c.mn-1];if(!c.evo&&UNICO[c.id]&&owned(c.id))return'Você já tem';if(c.t&&o.q)return'Máquina ocupada';if(!canPay(vezes(c.c,S.n)))return'Faltam materiais';return''}
function el(id,x,y,w,h,fn){S.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function botao(id,t,x,y,w,h,on,fn,ico){el(id,x,y,w,h,fn);var f=S.f===id;quadro(x,y,w,h,f?'#ffd23f':on?'#c9a86a':'#4a4436',f?'#ffd23f':on?'#2f4a35':'#1b2231');if(ico)icon(ico,x+16,y+(h-52)/2,52);texto(t,x+w/2+(ico?30:0),y+h/2+12,34,f?'#161616':on?'#fff4d6':'#8b8f9a','center',w-(ico?110:36))}
function fazer(c){var m=motivo(c);if(m){beep(160,.12,'square',.05);return toast(m)}
if(c.evo){pay(c.c);O().f[c.id]=c.n+1;if(MAXD[c.id])P.dur[c.id]=MAXD[c.id];nomes();S.brilho=Date.now();ganha(c.xp);toast('Pronto: '+IT[c.id]);beep(300,.08,'square');setTimeout(function(){beep(420,.08,'square')},130);setTimeout(function(){beep(880,.25,'triangle')},260);return saveGame()}
var cu=vezes(c.c,S.n);pay(cu);if(c.t){o.q={r:c.k,n:S.n,t:G.time,v:vel(),tt:c.t};setObj(i,o);toast(e.v+': '+S.n*c.q+' '+IT[c.id]);beep(200,.2,'sawtooth',.05)}
else{if(!give(c.id,c.q*S.n)){for(var k in cu)give(k,cu[k]);return}ganha(c.xp*S.n,c.id);P.stats['f_'+c.id]=1;S.brilho=Date.now();toast('Pronto: '+c.q*S.n+' '+IT[c.id]);beep(700,.1);beep(900,.2)}S.n=1;saveGame()}
function subir(){var n=o.n||1,c=e.up[n-1];if(o.q)return toast('Espere terminar e recolha antes');if(!canPay(c))return toast('Faltam materiais');pay(c);o.n=n+1;setObj(i,o);ganha(25*n);S.brilho=Date.now();toast('Pronto: '+e.n[n]);beep(520,.12);beep(780,.25);saveGame()}
S.draw=function(){S.els=[];var k=Math.min(1,(Date.now()-S.t0)/180),l=lista(),n=o.n||1,ev=S.modo==='evo';S.j=Math.max(0,Math.min(S.j,l.length-1));var c=l[S.j],ob=O();
X.save();X.imageSmoothingEnabled=false;X.globalAlpha=k;box(0,0,1920,1080,'rgba(4,8,14,.66)');X.translate(0,(1-k)*40);
box(96,40,1728,1000,'rgba(14,12,18,.96)');X.strokeStyle='#6d5a3c';X.lineWidth=6;X.strokeRect(99,43,1722,994);X.strokeStyle='#c9a86a';X.lineWidth=2;X.strokeRect(109,53,1702,974);[[90,34],[1798,34],[90,1014],[1798,1014]].forEach(function(a){box(a[0],a[1],32,32,'#3b2414');box(a[0]+5,a[1]+5,22,22,'#c9a86a');box(a[0]+11,a[1]+11,10,10,'#3b2414')});
texto(e.n[n-1],150,122,52,'#ffd23f',null,620);texto('Nível de criação '+ob.nv,830,100,28,'#c8d2e6');bar(830,112,420,24,ob.nv>=MAXN?1:ob.xp/meta(ob.nv),'#e0a020');texto(ob.nv>=MAXN?'Máximo':ob.xp+' / '+meta(ob.nv),1270,133,26,'#ffe9b0');
el('x',1610,70,160,70,close_);var fx=S.f==='x';quadro(1610,70,160,70,fx?'#ffd23f':'#c9a86a',fx?'#ffd23f':'#5a2620');texto('Fechar',1690,116,32,fx?'#161616':'#fff4d6','center');box(150,152,1620,3,'#6d5a3c');
/* cena com a máquina trabalhando */quadro(150,172,790,210,'#6d5a3c','#241b1a');X.save();X.beginPath();X.rect(158,180,774,194);X.clip();for(var q=0;q<12;q++)for(var z=0;z<2;z++)box(160+q*64.5+(z%2)*30,182+z*64,60,60,(q+z)%3?'#2c2120':'#32262a');box(158,318,774,56,'#3f2c20');box(158,318,774,4,'#6a4a30');X.restore();
var on=anda(o),gl=Date.now()-(S.brilho||-9999);if(on&&o.t==='fornalha99'||forja&&gl<700){X.globalAlpha=k*(.55+.12*Math.sin(Date.now()/90));X.drawImage(C.halo('#ff8a3c'),150,112,320,330);X.globalAlpha=k}X.save();X.beginPath();X.rect(158,180,774,194);X.clip();por(arte(o.t,n,on),312,368,3);X.restore();if(gl<700)for(q=0;q<14;q++){var g=q*2.4,d=gl/700;box(312+Math.cos(g)*d*170,300+Math.sin(g)*d*100-40*d,7,7,q%2?'#ffd23f':'#fff3b0')}
if(o.q){var r=e.r[o.q.r],pr=pronta(o),ps=(G.time-o.q.t)*o.q.v/o.q.tt,falta=Math.max(0,(o.q.n-ps)*o.q.tt/o.q.v);icon(r[0],486,196,72);texto(IT[r[0]]+'  '+pr*r[1]+' / '+o.q.n*r[1],576,226,34,'#fff4d6',null,340);texto(on?'Falta '+seg(falta):'Tudo pronto!',576,266,28,on?'#8fd0ff':'#8fe07a');bar(486,284,430,24,on?ps-pr:1,on?'#f08a24':'#8ac850');if(pr)botao('re','Recolher',486,314,430,58,true,function(){recolher(i);saveGame()})}
else{paragrafo(e.t,486,226,28,'#c8d2e6',430)}
var y0=402;if(forja){[['evo','Evoluir ferramentas'],['rec','Forjar novas']].forEach(function(m,z){var a=S.modo===m[0],f=S.f==='m'+m[0];el('m'+m[0],150+z*400,y0,390,64,function(){S.modo=m[0];S.j=0;S.n=1});quadro(150+z*400,y0,390,64,f?'#ffd23f':a?'#e0a020':'#4a4436',f?'#ffd23f':a?'#5a3a14':'#1b2231');texto(m[1],345+z*400,y0+43,30,f?'#161616':a?'#ffe9b0':'#8b8f9a','center')});y0=480}
if(!l.length)paragrafo('Você não tem ferramentas na mochila. Fabrique um machado ou uma picareta na Oficina.',160,y0+60,32,'#c8d2e6',760);
l.forEach(function(c,z){var lw=256,lh=forja?152:190,x=150+z%3*267,y=y0+(z/3|0)*(lh+10),f=S.f==='c'+z,tr=ob.nv<c.nv||n<c.mn,ok=!motivo(Object.assign({},c)),a=S.j===z;el('c'+z,x,y,lw,lh,function(){if(S.j===z&&S.toque){S.f='ok';return}S.j=z;S.n=1;S.f='c'+z;S.toque=1;beep(360,.04)});
quadro(x,y,lw,lh,f||a?'#ffd23f':tr?'#3a3440':'#8a6a3a',a?'#4a3a22':tr?'#17151c':'#2a2228');X.globalAlpha=k*(tr?.35:1);icon(c.id,x+lw/2-(forja?34:40),y+(forja?12:16),forja?68:80);X.globalAlpha=k;texto(ev?NOMES[c.id]:IT[c.id]+(c.q>1?' x'+c.q:''),x+lw/2,y+lh-46,26,tr?'#7f8798':'#fff4d6','center',lw-24);
texto(c.max?'Máximo':ob.nv<c.nv?'Nível '+c.nv:n<c.mn?'Melhore a máquina':ok?(ev?'Pode evoluir':'Pode fazer'):!ev&&UNICO[c.id]&&owned(c.id)?'Você já tem':c.t&&o.q?'Ocupada':'Falta material',x+lw/2,y+lh-17,22,c.max?'#ffd23f':tr?'#a08fb0':ok?'#8fe07a':'#e0a07a','center',lw-20)});
/* detalhes */var x=984,w=786;box(x-22,172,2,840,'#6d5a3c');if(c){var ms=motivo(c);quadro(x,172,150,150,'#c9a86a','#241b1a');icon(c.id,x+19,191,112);texto(ev?NOMES[c.id]+(c.max?SUF[c.n]:SUF[c.n+1]):IT[c.id]+(c.q>1?'  x'+c.q:''),x+174,210,42,'#ffd23f',null,w-180);
paragrafo(ev?c.max?efeito(c.id,c.n):efeito(c.id,c.n+1):DESC[c.id]||'',x+174,252,26,'#c8d2e6',w-190);var ks=Object.keys(c.c);if(ks.length)texto('Materiais',x,376,30,'#ffe9b0');
ks.forEach(function(m,z){var y=392+z*68,tem=count(m),pc=c.c[m]*S.n,ok=tem>=pc;quadro(x,y,w,62,ok?'#4f6a3a':'#6a3a32',ok?'#1d2a22':'#2a1c1e');icon(m,x+14,y+8,46);texto(IT[m],x+76,y+42,30,'#fff4d6',null,440);texto(tem+' / '+pc,x+w-20,y+42,32,ok?'#8fe07a':'#ff8a7a','right')});
var mult=!ev&&lim(c)>1,yb=620;if(mult){botao('me','−',x,yb,110,80,S.n>1,function(){S.n=Math.max(1,S.n-1);beep(300,.03)});quadro(x+124,yb,w-248-160,80,'#4a4436','#14161f');texto(S.n*c.q+' '+IT[c.id],x+124+(w-408)/2,yb+50,32,'#fff4d6','center',w-430);botao('ma','+',x+w-270,yb,110,80,S.n<lim(c),function(){S.n=Math.min(lim(c),S.n+1);beep(400,.03)});botao('mx','Máx',x+w-146,yb,146,80,true,function(){S.n=Math.max(1,Math.min(lim(c),maximo(c.c)));beep(460,.04)})}
if(c.t)texto('Tempo: '+seg(c.t*S.n/vel()),x,yb+118,28,'#8fd0ff');
botao('ok',ms||(ev?'Evoluir':e.v),x,yb+136,w,104,!ms,function(){fazer(c)},ms?null:c.id)}
if(e.up){if(n<3){var cu=e.up[n-1],ok2=canPay(cu);botao('up','Melhorar: '+e.n[n],x,886,w,76,ok2&&!o.q,subir);texto(Object.keys(cu).map(function(m){return IT[m]+' '+count(m)+'/'+cu[m]}).join('   ')+'   '+(n===1?'50% mais rápida, lotes de 10':'O dobro da velocidade, lotes de 20'),x,992,24,ok2?'#8fe07a':'#c8b8a0',null,w-150)}else texto('Máquina no nível máximo',x+w/2,930,30,'#ffd23f','center')}
X.restore();faixa();if(!S.els.some(function(a){return a.id===S.f}))S.f=l.length?'c'+S.j:'x'};
S.key=function(k){if(!S.els.length)S.draw();var c=S.els.filter(function(a){return a.id===S.f})[0]||S.els[0];
if(k==='a'){if(c.id[0]==='c')S.toque=S.j===+c.id.slice(1)?1:0;c.fn();if(UI===S)S.draw();return}if(k==='back'||k==='y'||k==='start')return close_();
var b=vizinho(S.els,c,k);if(b){S.f=b.id;if(b.id[0]==='c'){S.j=+b.id.slice(1);S.n=1}beep(330,.03);S.draw()}};
if(o.q&&pronta(o))S.f='re';UI=S;beep(420,.06)}

/* ---------- ligar ao jogo ---------- */
/* demolir: dentro de casa passa por interact, ao ar livre por place */
function tirar(i,o,fn){if(o.q)return toast('Recolha o que está na máquina antes');var n=o.n||1;fn();if(W.o[i]!==o)for(var a=0;a<n-1;a++)for(var m in E[o.t].up[a])recebe(m,E[o.t].up[a][m]>>1)}
var pl=place;place=function(){var i=front(),o=W.o[i];return placing==='demolir'&&o&&E[o.t]?tirar(i,o,pl):pl()};
var it=interact;interact=function(){if(P.sit!=null)return it();var i=placing?front():mira(),o=W.o[i];if(!o||!E[o.t])return it();
if(placing)return placing==='demolir'?tirar(i,o,it):it();
var vx=(i%N+.5)*T-P.x,vy=((i/N|0)+.5)*T-P.y;if(Math.abs(vx)>Math.abs(vy)){P.dx=Math.sign(vx);P.dy=0}else{P.dx=0;P.dy=Math.sign(vy)}tela(i)};
var pr=prompt_;prompt_=function(){var o=!placing&&P.sit==null&&W.o[mira()];return o&&E[o.t]?'OK: '+(pronta(o)?'recolher na ':'usar ')+E[o.t].n[(o.n||1)-1].toLowerCase():pr()};
/* poções */
function usar(id){if(id==='pocao99'){if(P.hp>=100)return toast('Sua vida está cheia');P.hp=Math.min(100,P.hp+80)}else{var e=O().ef;if(id==='vigor99'){P.en=100;e.vigor=90}if(id==='forca99')e.forca=90;if(id==='casca99')e.casca=90}take(id,1);toast('Tomou: '+IT[id]);beep(520,.1);beep(700,.18)}
var us=useSlot;useSlot=function(i){var s=P.inv[i];if(s&&/^(pocao|vigor|forca|casca)99$/.test(s.id))return usar(s.id);us(i)};
var up=updatePlayer;updatePlayer=function(dt){var x=P.x,y=P.y;up(dt);var e=O().ef,v=(count('botas99')?.12:0)+(e.vigor>0?.2:0),dx=P.x-x,dy=P.y-y;if(v&&P.sit==null&&Math.hypot(dx,dy)<40&&(dx||dy))moveBody(P,dx*v,dy*v);if(count('capa99')&&P.temp<34.2)P.temp=34.2;for(var k in e)if((e[k]-=dt)<=0){delete e[k];toast('O efeito do elixir passou')}};
/* proteção contra criaturas: uma conta só, valendo em todo lugar */
function protecao(){var c=count('peitoral99')?.5:(count('armadura')?.7:1)*(count('colete')?.6:1);return Math.max(.25,c*(count('elmo99')?.85:1)*(count('amu_safira98')?.8:1)*(P.of99&&P.of99.ef.casca>0?.65:1))}OF99.protecao=protecao;
/* besta: a flecha acerta usando o golpe comum do jogo, para prêmios e chefes valerem igual */
var FL=[];function alvoB(){var m=460,b=null;foes.forEach(function(e){if(!(e.hp>0)||e.esc)return;/* chefe protegido pelos pilares: mira no pilar */var dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(d>=m||(dx*P.dx+dy*P.dy)/d<.45)return;for(var q=30;q<d-20;q+=26)if(!passa(((P.y+dy*q/d)/T|0)*N+((P.x+dx*q/d)/T|0)))return;m=d;b=e});return b}
var at=attack;attack=function(){var q=P.eq;if(q==='besta99'&&P.sit==null){if(cool>0)return;if(!count('flecha99')){toast('Sem flechas: faça na serraria');return at()}var e=alvoB(),dx=e?e.x-P.x:P.dx,dy=e?e.y-P.y-6:P.dy,d=Math.hypot(dx,dy)||1;if(e){if(Math.abs(dx)>Math.abs(dy)){P.dx=Math.sign(dx);P.dy=0}else{P.dx=0;P.dy=Math.sign(dy)}}take('flecha99',1);cool=.7;act(3);FL.push({x:P.x,y:P.y-10,vx:dx/d*760,vy:dy/d*760,t:.65,a:e});beep(190,.08,'square',.07);beep(900,.05,'triangle',.05);return}
var go=cool<=0;at();if(go&&q==='martelo99'&&cool>0){cool=.85;beep(80,.15,'sawtooth',.07)}};
function crava(e){var s=[P.x,P.y,P.dx,P.dy,cool,foes,wild,act,atkT];var a=Math.abs(e.x-P.x)>Math.abs(e.y-P.y),dx=a?Math.sign(e.x-P.x)||1:0,dy=a?0:Math.sign(e.y-P.y)||1;P.x=e.x-dx*40;P.y=e.y-dy*40;P.dx=dx;P.dy=dy;cool=0;foes=[e];wild=[];act=function(){};try{at()}finally{P.x=s[0];P.y=s[1];P.dx=s[2];P.dy=s[3];cool=s[4];foes=s[5];wild=s[6];act=s[7];atkT=s[8]}e.hurt=clock}
var ue=updateEnemies;updateEnemies=function(dt){var h=P.hp;ue(dt);if(P.hp<h)P.hp=h-(h-P.hp)*protecao();
FL=FL.filter(function(f){f.t-=dt;for(var n=0;n<2;n++){f.x+=f.vx*dt/2;f.y+=f.vy*dt/2;if(!passa((f.y/T|0)*N+(f.x/T|0))){burst(f.x,f.y,'#d09a5e');return false}for(var i=0;i<foes.length;i++){var e=foes[i];if(e.hp>0&&!(e.esc&&f.a&&f.a!==e)&&Math.hypot(e.x-f.x,e.y-8-f.y)<(e.chefe?62:32)){if(P.eq!=='besta99')return false;crava(e);return false}}}return f.t>0})};
function flecha(){FL.forEach(function(f){X.save();X.translate(f.x,f.y);X.rotate(Math.atan2(f.vy,f.vx));box(-17,-3,32,6,'#1c1418');box(-15,-1,26,2,'#d09a5e');box(9,-3,8,6,'#dfe6ee');box(-17,-4,6,3,'#d8483c');box(-17,1,6,3,'#d8483c');X.restore()})}
var dr=drawWorld;drawWorld=function(ts){dr(ts);if(!FL.length)return;var z=CFG.zoom||1.25,cv=P.cv,F=window.FOCO98&&FOCO98()||P,cx=F.x-960/z,cy=F.y-540/z;if(!cv){cx=Math.max(0,Math.min(N*T-1920/z,cx));cy=Math.max(0,Math.min(N*T-1080/z,cy))}X.save();X.scale(z,z);X.translate(-cx,-cy);flecha();X.restore()};
var hud=drawHUD;drawHUD=function(){hud();if(UI||P.hp<=0)return;var e=O().ef,n=0;[['vigor','vigor99'],['forca','forca99'],['casca','casca99']].forEach(function(a){if(!(e[a[0]]>0))return;var y=446+n++*64;box(96,y,124,56,'rgba(16,24,42,.86)');icon(a[1],102,y+6,44);texto(Math.ceil(e[a[0]])+' s',152,y+38,26,'#ffe9b0')});if(P.eq==='besta99'){var y=446+n*64;box(96,y,124,56,'rgba(16,24,42,.86)');icon('flecha99',102,y+6,44);texto('x'+count('flecha99'),152,y+38,28,count('flecha99')?'#ffe9b0':'#ff8a7a')}faixa()};
/* jogos salvos: quem já fabricou coisas começa adiantado */
var mg=migrate;migrate=function(){mg();if(!P.of99){var o=O(),n=0;for(var k in P.stats||{})if(k.indexOf('f_')===0){o.fez[k.slice(2)]=1;n+=10}ganha(n);BAN=null}var q=O();q.f=q.f||{};q.fez=q.fez||{};q.ef=q.ef||{};nomes()};
var sp=startPlay;startPlay=function(){FL=[];BAN=null;resto={};sp();O();nomes()};
OF99.ART=ART;OF99.FASE=FASE;OF99.cores={PD:PD,MD:MD,FE:FE,TJ:TJ};for(k in E)BLOCOS85[k]=1;/* prévia ao colocar */
OF99._={pronta:pronta,recolher:recolher,tela:tela,FL:function(){return FL},NT:NT};
})();
