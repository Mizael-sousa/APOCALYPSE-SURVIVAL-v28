/* ===== v101: construção e decoração =====
   Modelos novos reaproveitam os tipos que o jogo já conhece: uma cerca branca é {t:'cerca',sk:'cbranca101'}, uma cama de casal é
   {t:'cama2',sk:'casal101'}. Assim hordas, missões, moradores, baús e sono valem sem mudar nada. o.r é a cor ou a direção.
   Enfeites de quintal têm tipo próprio (f_...). Também traz o catálogo, a barra do modo construção, mover e o conforto. */
var LAR101;
(function(){
var C=CAV98,pix=C.pix,memo=C.memo,MD=OF99.cores.MD,FE=OF99.cores.FE,PD=OF99.cores.PD;
var W1=['#c98f56','#9a6436','#6a4022'],W2=['#a8713f','#7d4f2b','#54331b'],FO=['#a8dc5a','#56a038','#2a6428'],BR=['#fffdf4','#e2ded0','#b3ad9c'];
var COR=[['#ff8a78','#d0443c','#8a2428'],['#8fc4ff','#3f78cc','#244a8a'],['#a8e08a','#4f9a48','#2c6230'],['#ffe08a','#e0a030','#9a6414']],CN=['Vermelho','Azul','Verde','Amarelo'];
function noite(){var h=G.time%1440;return h<360||h>1110}

/* ---------- catálogo de peças ---------- */
/* b: tipo que o jogo já conhece; l: d dentro, f fora, a ambos; v: variações (nomes); c: categoria; d: explicação; ch: fica no chão */
var K={};
function novo(id,n,c,cost,o){K[id]=o;o.n=n;o.c=c;o.v=o.v||[''];BUILD[id]=[n,cost];if(o.l!=='f')INT[id]=1;if(o.b?SOLID[o.b]:!o.ch&&!o.passa)SOLID[id]=1;if(!o.b)USO[id]=8;if(o.ch)CHAO[id]=1}
var DIR=['Frente','Direita','Costas','Esquerda'],LADO=['Direita','Esquerda'];
/* cercas e portões */
novo('crustica101','Cerca rústica',2,{madeira:2},{b:'cerca',l:'f',d:'Toras e travessas. Liga com qualquer cerca.'});
novo('cbranca101','Cerca branca',2,{madeira:3},{b:'cerca',l:'f',d:'Ripas brancas de jardim. Liga com qualquer cerca.'});
novo('cpedra101','Mureta de pedra',2,{pedra:4},{b:'cerca',l:'f',d:'Aguenta bem mais numa horda.'});
novo('csebe101','Cerca viva',2,{fibra:4,madeira:1},{b:'cerca',l:'f',d:'Arbusto podado com flores.'});
novo('cferro101','Grade de ferro',2,{ferro:2,pedra:1},{b:'cerca',l:'f',d:'Pontas de lança. Resistente.'});
novo('grustico101','Porteira rústica',2,{madeira:5},{b:'portao',l:'f',d:'Abre e fecha. Pode ir em cima de uma cerca.'});
novo('gbranco101','Portão branco',2,{madeira:6},{b:'portao',l:'f',d:'Abre e fecha. Pode ir em cima de uma cerca.'});
novo('gferro101','Portão de ferro',2,{ferro:4,pedra:1},{b:'portao',l:'f',d:'O portão mais resistente.'});
/* camas, mesas e assentos */
novo('camas101','Cama colorida',3,{madeira:9,tecido:2},{b:'cama',l:'d',v:CN,d:'Cama para uma pessoa.'});
novo('casal101','Cama de casal',3,{tabua:6,tecido:5},{b:'cama2',l:'d',v:CN,d:'Cabem duas pessoas.'});
novo('beliche101','Beliche',3,{tabua:8,tecido:3,ferro:1},{b:'cama2',l:'d',v:CN,d:'Duas camas no espaço de uma.'});
novo('cadjan101','Cadeira de jantar',3,{madeira:3},{b:'cadeira',l:'a',v:DIR,d:'Dá para sentar. Gire para virar.'});
novo('balanco101','Cadeira de balanço',3,{tabua:3,tecido:1},{b:'cadeira',l:'a',v:LADO,d:'Dá para sentar.'});
novo('pufe101','Pufe',3,{tecido:3},{b:'cadeira',l:'d',v:CN,d:'Dá para sentar.'});
novo('posta101','Mesa com toalha',3,{madeira:6,tecido:2},{b:'mesa',l:'a',v:CN,d:'Cabem dois objetos em cima.'});
novo('escriv101','Escrivaninha',3,{tabua:5,fibra:1},{b:'mesa',l:'d',d:'Com gavetas, papel e tinteiro.'});
/* guardar */
novo('roupa101','Guarda-roupa',4,{tabua:8,ferro:1},{b:'armario',l:'d',v:['Claro','Escuro','Branco'],d:'Guarda itens.'});
novo('comoda101','Cômoda',4,{tabua:5},{b:'armario',l:'d',v:['Clara','Escura','Branca'],d:'Guarda itens e recebe objetos em cima.'});
novo('crista101','Cristaleira',4,{tabua:6,vidro:4},{b:'armario',l:'d',d:'Guarda itens, com louça à mostra.'});
novo('bpinta101','Baú pintado',4,{madeira:8,ferro:1},{b:'bau',l:'a',v:CN,d:'Guarda 10 itens.'});
novo('btesou101','Baú do tesouro',4,{tabua:6,barra99:2,cristal:2},{b:'bau',l:'a',d:'Guarda 10 itens. Borda dourada e pedra vermelha.'});
novo('bferro101','Cofre de ferro',4,{barra99:5,madeira:6},{b:'baug',l:'a',d:'Guarda 40 itens.'});
/* luzes */
novo('lareira101','Lareira',5,{pedra:16,madeira:4},{b:'luminaria',l:'d',d:'Fogo de verdade: OK acende e apaga.',luz:[22,200]});
novo('castical101','Candelabro',5,{ferro:2,fibra:2},{b:'luminaria',l:'d',d:'Cinco velas. OK acende e apaga.',luz:[70,150]});
novo('cupula101','Luminária de cúpula',5,{ferro:1,vidro:1,tecido:1},{b:'luminaria',l:'d',v:CN,d:'OK acende e apaga.',luz:[70,150]});
novo('f_poste','Poste de luz',5,{barra99:2,vidro:2},{l:'f',at:'street-lantern',d:'Ilumina o quintal à noite.'});
novo('f_lanterna','Lanterna de pedra',5,{pedra:5,fibra:1},{l:'f',d:'OK acende e apaga.',luz:[34,170]});
novo('f_tocha','Tocha de jardim',5,{madeira:2,fibra:2},{l:'f',d:'OK acende e apaga.',luz:[66,210]});
novo('f_cordao','Varal de luzes',5,{madeira:3,vidro:2,fibra:2},{l:'f',d:'Coloque lado a lado: os fios se ligam.',luz:[62,150]});
/* enfeites de dentro */
novo('f_tapete','Tapete redondo',6,{tecido:4},{l:'d',v:CN,ch:1,d:'Dá para andar por cima.'});
novo('f_folhagem','Planta de sala',6,{pedra:2,fibra:3},{l:'a',v:['Folha larga','Palmeira','Florida'],d:'Um verde para o canto da sala.'});
novo('f_cavalete','Cavalete de pintura',6,{madeira:3,tecido:1},{l:'a',v:['Campo','Mar','Noite'],d:'Três telas para escolher.'});
/* quintal */
novo('f_banco','Banco de praça',7,{tabua:4},{l:'f',at:'wooden-bench',d:'Dá para sentar.'});
novo('f_balanco','Balanço de jardim',7,{tabua:6,fibra:4},{l:'f',d:'Sente e balance.'});
novo('f_sol','Mesa com guarda-sol',7,{tabua:4,tecido:4},{l:'f',v:CN,d:'Sombra para o deck.'});
novo('f_flores','Canteiro de flores',7,{fibra:3},{l:'f',v:['Mistas','Vermelhas','Azuis','Amarelas'],ch:1,passa:1,d:'Dá para andar por cima.'});
novo('f_vaso','Vaso florido',7,{pedra:2,fibra:2},{l:'a',v:CN,d:'Barro com flores.'});
novo('f_arco','Arco de flores',7,{tabua:4,fibra:5},{l:'f',v:['Rosas','Brancas','Lilases'],passa:1,d:'Passe por baixo. Combina com cercas.'});
novo('f_fonte','Fonte de pedra',7,{pedra:24,barra99:1},{l:'f',d:'Água corrente: beba ou encha o regador.'});
novo('f_estatua','Estátua',7,{pedra:18},{l:'f',at:'stone-statue',d:'Pedra esculpida.'});
novo('f_topiaria','Arbusto podado',7,{fibra:4,pedra:1},{l:'f',dv:'topiaria',d:'Bola de folhas.'});
novo('f_barril','Barril',7,{tabua:3,ferro:1},{l:'a',v:['Fechado','Com maçãs','Com água'],d:'Enfeite de varanda.'});
novo('f_varal','Varal de roupas',7,{madeira:3,tecido:3},{l:'f',d:'Roupa secando ao vento.'});
novo('f_correio','Caixa de correio',7,{tabua:2,ferro:1},{l:'f',at:'mailbox',d:'Para a frente de casa.'});
novo('f_carroca','Carroça',7,{tabua:8,ferro:2},{l:'f',at:'wooden-cart',d:'Enfeite rural.'});
novo('f_feno','Fardo de feno',7,{fibra:6},{l:'f',at:'hay-bale',d:'Enfeite rural.'});
novo('f_espanta','Espantalho',7,{madeira:3,tecido:2,fibra:2},{l:'f',at:'scarecrow',d:'Vigia da roça.'});
novo('f_lenha','Pilha de lenha',7,{madeira:6},{l:'f',dv:'lenha',d:'Para o lado da casa.'});
SUP59.posta101=[2,42,30];SUP59.escriv101=[1,46,30];SUP59.roupa101=SUP59.crista101=[0,0,0];SUP59.comoda101=[2,58,28];
/* pisos */
var PISOS={deck101:['Deck de madeira',{madeira:1},'Tábuas de varanda, com borda.'],trilha101:['Caminho de pedras',{pedra:1},'Pedras soltas na grama.'],tijol101:['Piso de tijolos',{pedra:2},'Tijolos em espinha.'],ladri101:['Ladrilho claro',{pedra:2},'Xadrez de pedra polida.'],casca101:['Cascalho',{pedra:1},'Pedrinhas batidas.']};
for(var k in PISOS){BUILD[k]=[PISOS[k][0],PISOS[k][1]];FLOOR[k]=90}
function piso(g,k,x,y,px,py,h){function q(c,a,b,w,e){g.fillStyle=c;g.fillRect(px+a,py+b,w,e)}function viz(a,b){return P.floor[(y+b)*N+x+a]===k}var n,j;
if(k==='deck101'){for(j=0;j<4;j++){var t=(h>>j*2)%3;q(['#a9733f','#a06b39','#b27c47'][t],0,j*8,32,8);q('#c99559',0,j*8,32,1);q('#6a4022',0,j*8+7,32,1);n=((h>>j*3)%5)*5+4;q('#6a4022',n,j*8,1,7);q('#4a2b16',n-2,j*8+3,1,1);q('#4a2b16',n+2,j*8+3,1,1);q('#8f5d31',(n+11)%28,j*8+4,5,1)}
if(!viz(0,-1)){q('#3a2214',0,0,32,1);q('#d6a566',0,1,32,2)}if(!viz(0,1)){q('#7d4f2b',0,27,32,4);q('#54331b',0,27,32,1);q('#2a170c',0,31,32,1);q('#3a2214',5,28,2,3);q('#3a2214',25,28,2,3)}if(!viz(-1,0)){q('#3a2214',0,0,1,32);q('#c08a50',1,0,2,32)}if(!viz(1,0)){q('#3a2214',31,0,1,32);q('#8a5a30',29,0,2,32)}return}
if(k==='trilha101'){[[2,3,11,8],[17,1,12,9],[9,13,13,9],[1,22,11,8],[19,22,11,8]].forEach(function(p,m){var d=(h>>m*2)%3-1,a=p[0]+d,b=p[1];q('#3c4438',a,b+1,p[2],p[3]);q('#3c4438',a+1,b,p[2]-2,p[3]+2);q('#9a9a90',a+1,b+1,p[2]-2,p[3]-1);q('#c2c2b6',a+2,b+1,p[2]-5,2);q('#77776e',a+2,b+p[3]-2,p[2]-4,1)});return}
if(k==='tijol101'){q('#5a2e22',0,0,32,32);for(j=0;j<8;j++)for(n=0;n<4;n++){var a=n*8+(j%2?4:0)-4,z=(h>>(j+n)%9)%3,w=Math.min(7,32-a);if(a<0){w+=a;a=0}q(['#a85640','#b5624a','#98493a'][z],a,j*4,w,3);q('#cc7c60',a,j*4,w,1)}return}
if(k==='ladri101'){q('#7f7a70',0,0,32,32);for(j=0;j<2;j++)for(n=0;n<2;n++){var l=(n+j)%2;q(l?'#b9b3a4':'#ddd6c6',n*16,j*16,15,15);q(l?'#cdc7b8':'#f2ecdd',n*16,j*16,15,1);q(l?'#a29c8e':'#c6bfae',n*16+((h>>n+j)%8)+2,j*16+8,4,1)}return}
q('#8f897c',0,0,32,32);for(n=0;n<34;n++){var v=hsh(x*7+n,y*5+n*3);q(['#b5afa0','#a09a8b','#77716a','#c9c3b3'][v%4],(v>>3)%30,(v>>9)%30,2+(v>>14)%2,2)}}

/* ---------- desenhos ---------- */
function florz(R,x,y,c){R(c,x-1,y,3,1);R(c,x,y-1,1,3);R('#ffe98a',x,y,1,1)}
function madeira(R,c,x,y,w,h,passo){R(c[1],x,y,w,h);R(c[0],x,y,w,1);R(c[2],x,y+h-1,w,1);for(var j=y+(passo||5);j<y+h-1;j+=passo||5)R(c[2],x,j,w,1)}
var TOM=[W1,W2,BR];
function colcha(R,c,x,y,w,h){R(c[1],x,y,w,h);R(c[0],x,y,w,2);R(c[2],x,y+h-2,w,2);for(var j=y+5;j<y+h-3;j+=5)for(var i=x+3+(j%2)*2;i<x+w-2;i+=6)R(c[0],i,j,2,2);R('#fffdf4',x,y-2,w,2)}
function chama(E,x,y,f,e){e=e||1;E(x,y-3*e,2.4*e,4*e,['#ffb03a','#f07a1e','#c84a14']);E(x+(f%3-1)*.6*e,y-2*e,1.4*e,2.6*e,'#ffe48a')}
var ART={
camas101:function(v){return pix(30,46,function(E,R){R(W2[1],3,6,24,10);R(W2[0],3,6,24,1);R(W2[0],3,4,3,12);R(W2[0],24,4,3,12);R('#e8e4da',4,12,22,10);E(15,14,8,3.5,['#fff','#f4f2ea','#c8c4b8']);colcha(R,COR[v],4,21,22,18);R(W2[1],3,39,24,4);R(W2[0],3,39,24,1);R(W2[2],3,43,3,2);R(W2[2],24,43,3,2)})},
casal101:function(v){return pix(46,48,function(E,R){R(W1[1],2,3,42,14);R(W1[0],2,3,42,2);R(W1[2],6,7,15,7);R(W1[2],25,7,15,7);R(W1[1],7,8,13,5);R(W1[1],26,8,13,5);R('#e8e4da',4,14,38,10);E(13,16,8,3.6,['#fff','#f4f2ea','#c8c4b8']);E(33,16,8,3.6,['#fff','#f4f2ea','#c8c4b8']);colcha(R,COR[v],4,23,38,18);R(W1[1],2,41,42,4);R(W1[0],2,41,42,1);R(W1[2],2,45,3,2);R(W1[2],41,45,3,2)})},
beliche101:function(v){return pix(34,64,function(E,R){R(W1[1],3,3,3,58);R(W1[0],3,3,1,58);R(W1[1],28,3,3,58);R(W1[0],28,3,1,58);[[8,0],[36,1]].forEach(function(q){var y=q[0];R('#e8e4da',6,y,22,6);E(15,y+2,7,2.6,['#fff','#f4f2ea','#c8c4b8']);colcha(R,COR[(v+q[1]*2)%4],6,y+7,22,12);R(W1[1],3,y+18,28,4);R(W1[0],3,y+18,28,1);R(W1[2],3,y+21,28,1)});R(W2[2],8,30,18,5);for(var j=10;j<60;j+=6)R(W2[0],24,j,5,1);R(W2[1],23,8,1,53)})},
cadjan101:function(v){return pix(22,34,function(E,R){var c=W2;if(v===0){R(c[1],4,3,14,16);R(c[0],4,3,14,1);R(c[2],6,6,2,10);R(c[2],10,6,2,10);R(c[2],14,6,2,10);R(c[0],4,2,2,18);R(c[0],16,2,2,18);R(COR[0][1],4,19,14,6);R(COR[0][0],4,19,14,1);R(c[1],3,25,16,2);R(c[2],4,27,2,5);R(c[2],16,27,2,5)}
else if(v===2){R(c[2],4,26,2,6);R(c[2],16,26,2,6);R(COR[0][2],5,14,12,4);R(c[1],3,8,16,18);R(c[0],3,8,16,2);R(c[2],6,12,10,2);R(c[2],6,17,10,2);R(c[2],6,22,10,2);R(c[0],3,6,2,20);R(c[0],17,6,2,20)}
else{var f=v===1;function r(k,x,y,w,h){R(k,f?x:22-x-w,y,w,h)}r(c[1],4,3,3,24);r(c[0],4,3,1,24);r(COR[0][1],5,18,13,5);r(COR[0][0],5,18,13,1);r(c[1],4,23,15,2);r(c[2],4,25,2,7);r(c[2],16,25,2,7)}})},
balanco101:function(v){return pix(32,40,function(E,R,L){function x(a){return v?31-a:a}function l(k,a,b,c,d,g){L(k,x(a)-(v?g-1:0),b,x(c)-(v?g-1:0),d,g)}l(W1[1],6,4,11,25,3);l(W1[0],6,4,11,25,1);for(var j=6;j<22;j+=5)l(W1[2],7+j*.2,j,11+j*.2,j,1);l(COR[2][1],11,24,23,24,4);l(COR[2][0],11,23,23,23,1);l(W1[1],11,16,22,16,2);l(W1[1],22,16,22,24,2);l(W1[2],12,27,10,35,2);l(W1[2],22,27,24,35,2);l(W1[1],3,33,8,36,2);l(W1[1],8,36,24,36,2);l(W1[1],24,36,29,33,2)})},
pufe101:function(v){return pix(26,22,function(E,R){var c=COR[v];E(13,13,11,7.5,c);E(13,8,10,4.5,[c[0],c[0],c[1]]);R(c[2],13,7,1,2);R(c[2],8,15,1,5);R(c[2],17,15,1,5)})},
posta101:function(v){return pix(44,34,function(E,R){var c=COR[v];R(W2[2],5,24,3,8);R(W2[2],36,24,3,8);R('#f6f1e2',2,6,40,14);R('#fff',2,6,40,1);R(c[1],2,10,40,2);R(c[1],9,6,2,14);R(c[1],33,6,2,14);for(var i=2;i<42;i+=4){R('#dcd5c2',i,20,4,5);R('#f6f1e2',i,20,3,4)}R(c[2],2,20,40,1);R(c[1],9,20,2,5);R(c[1],33,20,2,5)})},
escriv101:function(){return pix(44,38,function(E,R,L){R(W1[1],3,12,38,8);R(W1[0],3,12,38,2);R(W1[2],3,20,38,1);R(W1[1],3,21,12,14);R(W1[1],29,21,12,14);[23,29].forEach(function(y){[4,30].forEach(function(x){R(W1[2],x,y,10,5);R(W1[0],x+1,y+1,8,3);R('#ffd76a',x+4,y+2,2,1)})});R(W1[2],15,21,14,2);R('#f6f1e2',16,11,10,6);R('#8a8678',18,13,6,1);R('#8a8678',18,15,4,1);R('#24406a',31,8,4,5);R('#7cb4f0',31,8,1,4);L('#fff',33,8,37,2,1);R('#ffb03a',7,7,3,2);R('#e8e4da',7,9,3,4)})},
roupa101:function(v){return pix(36,60,function(E,R){var c=TOM[v];R(c[1],3,5,30,50);R(c[0],2,2,32,4);R(c[2],2,6,32,1);[5,19].forEach(function(x){R(c[2],x,9,12,31);R(c[1],x+1,10,10,29);R(c[0],x+1,10,10,1);R(c[0],x+3,13,6,1);R(c[2],x+3,24,6,1);R(c[0],x+3,27,6,1)});R('#ffd76a',16,24,1,4);R('#ffd76a',19,24,1,4);R(c[2],5,43,26,9);R(c[1],6,44,24,7);R(c[0],6,44,24,1);R('#ffd76a',12,47,3,1);R('#ffd76a',21,47,3,1);R(c[2],3,55,5,3);R(c[2],28,55,5,3)})},
comoda101:function(v){return pix(38,36,function(E,R){var c=TOM[v];R(c[0],2,6,34,4);R(c[2],2,10,34,1);R(c[1],3,11,32,20);[12,18,24].forEach(function(y){R(c[2],5,y,28,6);R(c[1],6,y+1,26,4);R(c[0],6,y+1,26,1);R('#ffd76a',12,y+3,3,1);R('#ffd76a',23,y+3,3,1)});R(c[2],3,31,4,3);R(c[2],31,31,4,3)})},
crista101:function(){return pix(38,60,function(E,R){R(W1[1],3,5,32,50);R(W1[0],2,2,34,4);R(W1[2],2,6,34,1);R('#24383e',5,9,28,26);[17,26,34].forEach(function(y){R(W1[0],5,y,28,1)});[[8,13],[15,13],[22,13],[28,13],[9,22],[18,22],[27,22],[8,30],[16,30],[24,30]].forEach(function(q,i){var c=COR[i%4];if(i%3)E(q[0]+1,q[1]+1,2.4,2.6,['#fff','#e8eef2','#a8b8c0']);else{R(c[1],q[0],q[1],3,4);R(c[0],q[0],q[1],1,4)}});R('#cdeef7',7,11,2,8);R('#cdeef7',22,11,2,6);R(W1[1],18,9,2,26);R(W1[2],5,38,13,15);R(W1[1],6,39,11,13);R(W1[2],20,38,13,15);R(W1[1],21,39,11,13);R(W1[0],6,39,11,1);R(W1[0],21,39,11,1);R('#ffd76a',15,44,1,3);R('#ffd76a',22,44,1,3);R(W1[2],3,55,4,3);R(W1[2],31,55,4,3)})},
bpinta101:function(v){return bau(COR[v],FE)},btesou101:function(){return bau(['#b8743c','#8a4a22','#5a2c14'],['#fff0a0','#f0b82e','#a8700e'],1)},
bferro101:function(){return pix(40,36,function(E,R){R(FE[1],3,6,34,27);R(FE[0],3,6,34,2);R(FE[2],3,31,34,2);R(FE[2],3,15,34,1);[3,18,34].forEach(function(x){R(FE[2],x,6,3,27);R(FE[0],x,6,1,27)});[8,20,28].forEach(function(y){[5,14,24,32].forEach(function(x){R('#e8eef2',x,y,1,1)})});R('#a8700e',15,13,10,9);R('#f0b82e',16,14,8,7);R('#fff0a0',16,14,8,1);R('#24160f',19,16,2,3)})},
lareira101:function(v,f){return pix(46,58,function(E,R){R(PD[1],6,2,34,20);R(PD[1],2,20,42,36);for(var j=3;j<56;j+=5)for(var i=(j%2)*4;i<46;i+=9){if(j<20&&(i<6||i>35))continue;if(i<1||i>40)continue;R(PD[2],i,j+4,9,1);R(PD[2],i+8,j,1,5);R(PD[0],i+1,j,5,1)}R(W2[1],1,18,44,5);R(W2[0],1,18,44,1);R(W2[2],1,22,44,1);R('#170d0a',10,29,26,24);E(23,30,13,5,'#170d0a');R(PD[0],5,53,36,3);R(W2[1],14,49,18,3);R(W2[0],16,47,14,2);if(f>=0){chama(E,18,48,f,1.3);chama(E,28,48,f+1,1.3);chama(E,23,49,f+2,2)}R('#d0443c',8,13,3,5);R('#ffe08a',34,12,4,6);R('#fff',35,14,2,2)})},
castical101:function(v,f){return pix(32,52,function(E,R,L){var O=['#fff0a0','#e0a82e','#96640e'];R(O[1],15,14,2,32);R(O[0],15,14,1,32);E(16,47,7,2.6,O);E(16,30,2.4,2.4,O);[[4,17],[10,13],[22,13],[28,17]].forEach(function(q){L(O[1],16,27,q[0],q[1]+6,1);R(O[1],q[0]-2,q[1]+4,4,1)});[[4,17],[10,13],[16,10],[22,13],[28,17]].forEach(function(q,i){R('#fffdf0',q[0]-1,q[1]-2,2,6);if(f>=0)E(q[0]-.4,q[1]-4.5,1.2,2.4,(f+i)%3?['#ffe48a','#ffb03a','#f07a1e']:['#fff','#ffe48a','#ffb03a'])})})},
cupula101:function(v,f){return pix(28,54,function(E,R){var c=COR[v];R(FE[1],13,20,2,28);R(FE[0],13,20,1,28);E(14,49,7,2.6,FE);for(var j=0;j<16;j++){var l=5+j*.45;R(j<2?c[0]:j>13?c[2]:c[1],14-l,4+j,l*2,1);if(f>=0)R(c[0],14-l*.4,4+j,l*.7,1)}R('#ffe08a',3,20,22,1);if(f>=0)R('#fff6c8',8,21,12,2)})},
f_lanterna:function(v,f){return pix(26,40,function(E,R){R(PD[1],6,33,14,4);R(PD[0],6,33,14,1);R(PD[1],11,24,4,9);R(PD[1],6,13,14,11);R(f>=0?'#ffd76a':'#3a3a40',9,15,8,7);if(f>=0)R('#fff6c8',11,16+f%2,4,4);R(PD[2],12,14,2,9);R(PD[0],3,10,20,2);R(PD[1],5,7,16,3);R(PD[1],9,4,8,3);R(PD[0],9,4,8,1);E(5,35,2,1.5,FO)})},
f_tocha:function(v,f){return pix(18,48,function(E,R){R(W1[1],8,16,3,30);R(W1[0],8,16,1,30);R(W1[2],6,15,7,4);R(FE[1],6,14,7,1);R(FE[1],6,19,7,1);if(f>=0)chama(E,9,13,f,1.7)})},
f_folhagem:function(v){return pix(32,52,function(E,R,L){R('#c87848',9,38,14,11);R('#e8a070',8,37,16,2);R('#8a4a28',9,47,14,2);if(v===1){L(W2[1],16,37,15,18,2);for(var k=0;k<7;k++){var g=k*.9+3.1;L(FO[k%2],16,17,16+Math.cos(g)*12,16+Math.sin(g)*9+Math.abs(Math.cos(g))*5,2)}}else{[[16,14],[9,20],[23,20],[11,29],[21,29],[16,24]].forEach(function(q){L(FO[2],16,37,q[0],q[1],1);E(q[0],q[1],v?4:4.6,v?4:6,FO);R(FO[2],q[0],q[1]-2,1,5)});if(v===2)[[14,12],[8,18],[24,19],[18,23],[11,28]].forEach(function(q,i){E(q[0],q[1],2.4,2.2,i%2?['#fff','#ff9ac4','#d05a92']:['#ffe0ec','#ff7aae','#b83a78'])})}})},
f_cavalete:function(v){return pix(34,50,function(E,R,L){L(W1[2],17,5,17,46,2);L(W1[1],12,8,5,47,2);L(W1[1],22,8,29,47,2);R(W1[1],4,33,26,2);R(W1[0],4,33,26,1);R('#fffdf4',5,9,24,23);if(v===0){R('#8fd0ff',6,10,22,11);E(23,13,2.4,2.4,'#ffe08a');R('#6fb84a',6,20,22,11);E(11,19,5,3,'#3f8a3a');R('#d0443c',18,22,5,4);R('#8a2428',18,21,5,1)}else if(v===1){R('#ffd0a0',6,10,22,9);E(17,18,4,4,'#ff8a5a');R('#3f78cc',6,19,22,12);R('#8fc4ff',9,22,6,1);R('#8fc4ff',17,25,8,1);R('#fff',20,18,4,1);R('#fff',22,13,1,5)}else{R('#1c2450',6,10,22,21);E(21,15,3,3,'#fff6c8');[[9,13],[13,18],[17,12],[25,21],[10,23]].forEach(function(q){R('#fff',q[0],q[1],1,1)});R('#0e1430',6,26,22,5)}})},
f_balanco:function(v,f){var d=Math.round(Math.sin(f*.785)*2);return pix(50,56,function(E,R,L){R(W1[1],3,5,44,4);R(W1[0],3,5,44,1);L(W1[1],6,8,3,52,2);L(W1[1],6,8,10,52,2);L(W1[1],43,8,46,52,2);L(W1[1],43,8,39,52,2);L('#d8c8a0',15,9,14+d,34,1);L('#d8c8a0',34,9,35+d,34,1);R(W2[1],13+d,23,24,3);R(W2[0],13+d,23,24,1);R(W2[1],13+d,28,24,3);R(W2[1],12+d,34,26,4);R(W2[0],12+d,34,26,1);[[7,6],[14,5],[40,6],[30,4]].forEach(function(q){E(q[0],q[1],4,2.6,FO);R('#ff9ac4',q[0],q[1],2,2)})})},
f_sol:function(v){return pix(58,62,function(E,R){var c=COR[v];R(W1[2],14,46,2,12);R(W1[2],42,46,2,12);E(29,44,18,5,W1);R('#fff',20,41,5,3);R('#8fd0ff',34,40,3,4);R('#e8e4da',28,16,2,27);R('#fff',28,16,1,27);for(var j=0;j<17;j++){var l=4+Math.sqrt(j/16)*23;for(var x=-l;x<l;x++){var s=Math.floor((x/l+1)*3.99);R(s%2?(j>13?'#c8c2b2':'#fffdf4'):j>13?c[2]:j<4?c[0]:c[1],29+x,4+j,1,1)}}for(var i=3;i<54;i+=7)R(c[2],i+1,21,4,2);R(c[1],28,2,2,2)})},
f_flores:function(v){return pix(34,30,function(E,R){[[7,20],[17,23],[27,20],[12,13],[22,13],[6,9],[28,9],[17,7]].forEach(function(q){E(q[0],q[1],5,3,FO)});[[6,18],[12,21],[18,20],[25,19],[29,16],[10,12],[17,13],[23,11],[6,7],[15,6],[28,7]].forEach(function(q,i){var n=v?[0,0,1,3][v]:i%4,c=v||i%4!==2?COR[n]:['#fff','#ff9ac4','#d05a92'];E(q[0],q[1],2.5,2.3,c);R('#ffe98a',q[0],q[1],1,1)})})},
f_vaso:function(v){return pix(24,36,function(E,R){R('#c87848',6,20,12,13);R('#e8a070',5,18,14,3);R('#8a4a28',7,31,10,2);R('#e8a070',8,23,2,6);[[12,13],[7,15],[17,15],[12,8]].forEach(function(q){E(q[0],q[1],4.5,3.6,FO)});[[12,5],[6,11],[18,11],[12,12],[9,16],[16,17]].forEach(function(q,i){E(q[0],q[1],2.2,2,COR[v]);R('#fff6c8',q[0],q[1],1,1)})})},
f_arco:function(v){return pix(46,64,function(E,R){var c=[['#ffc0d8','#f0608e','#a82e5c'],['#fff','#f0ece0','#b8b4a8'],['#e6d0ff','#a87af0','#6a44b0']][v];R(BR[1],4,14,4,47);R(BR[0],4,14,1,47);R(BR[1],38,14,4,47);R(BR[0],38,14,1,47);for(var j=20;j<58;j+=8){R(BR[2],4,j,4,1);R(BR[2],38,j,4,1)}for(var k=0;k<=14;k++){var g=3.14+k*.2244,x=23+Math.cos(g)*18,y=17+Math.sin(g)*13;E(x,y,4,3.4,FO)}for(k=0;k<4;k++){E(6,24+k*10,3.4,3,FO);E(40,28+k*9,3.4,3,FO)}for(k=0;k<=9;k++){g=3.14+k*.349;E(23+Math.cos(g)*18,17+Math.sin(g)*13-(k%2)*2,2.4,2.2,c)}[[5,26],[7,36],[5,47],[41,30],[39,40],[41,50]].forEach(function(q){E(q[0],q[1],2,1.9,c)})})},
f_fonte:function(v,f){return pix(58,62,function(E,R){E(29,47,27,12,PD);E(29,44,24,9.5,[PD[2],PD[2],PD[2]]);E(29,44,23,8.5,['#a8e0ff','#4a9ad8','#2c6aa8']);for(var k=0;k<4;k++)R('#dff4ff',12+(k*9+f*3)%32,40+(k*5+f)%8,4,1);R(PD[1],26,22,6,23);R(PD[0],26,22,2,23);E(29,21,12,4.5,PD);E(29,19.6,10,3,['#a8e0ff','#4a9ad8','#2c6aa8']);R(PD[1],27,9,4,10);E(29,8,4,3,PD);[[18,0],[40,1],[24,2],[34,0]].forEach(function(q){for(var j=0;j<20;j++)if((j+f*2+q[1])%5<3)R(j%2?'#dff4ff':'#8fd0ff',q[0],22+j,1,1)});R('#dff4ff',28+f%2,2+f%3,2,5);R('#fff',26,4+f%3,1,2);R('#fff',32,5-f%2,1,2)})},
f_barril:function(v){return pix(28,38,function(E,R){for(var j=0;j<28;j++){var l=9+Math.sin(j/27*3.14)*3;R(W1[1],14-l,7+j,l*2,1);R(W1[0],14-l+1,7+j,2,1);R(W1[2],14+l-3,7+j,3,1)}[9,14,19].forEach(function(x){R(W1[2],x,9,1,25)});[11,27].forEach(function(y){R(FE[1],2,y,24,2);R(FE[0],2,y,24,1)});E(14,7,9,3.4,[W2[1],W2[1],W2[2]]);if(v===1)[[9,6],[14,5],[19,6],[12,8],[17,8]].forEach(function(q){E(q[0],q[1],2.6,2.4,COR[0]);R('#fff',q[0]-1,q[1]-1,1,1)});if(v===2){E(14,7,8,2.6,['#a8e0ff','#4a9ad8','#2c6aa8']);R('#fff',11,6,4,1)}})},
f_varal:function(v,f){var d=Math.round(Math.sin(f*.785));return pix(62,50,function(E,R,L){R(W1[1],4,6,3,42);R(W1[0],4,6,1,42);R(W1[1],55,6,3,42);R(W1[0],55,6,1,42);R(W1[1],1,9,9,2);R(W1[1],52,9,9,2);L('#e8e0c8',6,11,31,14,1);L('#e8e0c8',31,14,56,11,1);function r(k,x,y,w,h){for(var j=0;j<h;j++)R(k,x+Math.round(d*j/h),y+j,w,1)}r('#fffdf4',11,13,11,15);r('#d8d2c2',11,26,11,2);r(COR[1][1],25,14,10,8);r(COR[1][0],25,14,10,1);r(COR[1][1],26,22,3,8);r(COR[1][1],31,22,3,8);r(COR[0][1],39,13,12,12);r(COR[0][0],39,13,12,2);r('#fffdf4',39,18,12,2);[12,20,26,33,40,49].forEach(function(x){R('#ffd76a',x,11,1,3)})})},
f_tapete:function(v){return pix(50,34,function(E,R){var c=COR[v];E(25,17,23,15,[c[2],c[2],c[2]]);E(25,17,21,13,'#fff0c8');E(25,17,19,11.5,[c[1],c[1],c[1]]);E(25,17,12,7,'#fff0c8');E(25,17,10.5,5.8,[c[0],c[0],c[1]]);for(var k=0;k<12;k++){var g=k*.5236;R('#fff0c8',25+Math.cos(g)*15.5,17+Math.sin(g)*9.2,2,2)}E(25,17,3,2,c[2])})}};
function bau(c,f,gema){return pix(38,34,function(E,R){R(c[1],3,8,32,23);R(c[1],5,5,28,4);R(c[0],5,5,28,2);R(c[0],3,9,32,1);R(c[2],3,16,32,1);R(c[2],3,29,32,2);[20,25].forEach(function(y){R(c[2],3,y,32,1)});[3,31].forEach(function(x){R(f[1],x,7,4,24);R(f[0],x,7,1,24)});R(f[1],3,15,32,2);R(f[0],3,15,32,1);if(gema){R(f[1],14,5,2,26);R(f[1],22,5,2,26);R(f[1],15,12,8,9);R(f[0],15,12,8,1);E(19,16,2.6,2.8,COR[0]);R('#fff',18,15,1,1)}else{R(f[1],15,12,8,8);R(f[0],15,12,8,1);R('#24160f',18,15,2,3)}})}
/* cercas: desenho por ligação (c cima, b baixo, e esquerda, d direita). 36 de largura, usa as 32 do meio para emendar sem risco */
var CER={
crustica101:function(R,u,b,e,d){function v(y,h){R(W1[1],16,y,4,h);R(W1[0],16,y,1,h);R(W1[2],19,y,1,h)}if(u)v(2,30);if(b)v(34,18);[30,39].forEach(function(y){if(e){R(W1[1],1,y,17,3);R(W1[0],1,y,17,1)}if(d){R(W1[1],18,y,17,3);R(W1[0],18,y,17,1)}});R(W2[1],14,21,8,29);R(W2[0],14,21,2,29);R(W2[2],20,21,2,29);R('#dcae74',14,19,8,3);R('#9a6436',16,20,4,1)},
cbranca101:function(R,u,b,e,d){function r(x){R(BR[1],x,24,4,25);R(BR[0],x,24,1,25);R(BR[2],x+3,26,1,23);R(BR[0],x+1,22,2,2)}if(u)for(var y=3;y<30;y+=7){R(BR[2],17,y-2,2,9);R(BR[1],15,y,6,5);R(BR[0],15,y,6,1)}if(b){R(BR[2],17,40,2,12);R(BR[1],15,46,6,5)}[30,41].forEach(function(y){if(e)R(BR[2],1,y,17,2);if(d)R(BR[2],18,y,17,2)});if(e){r(2);r(8)}if(d){r(24);r(30)}R(BR[1],15,21,6,29);R(BR[0],15,21,2,29);R(BR[2],20,21,1,29);R(BR[0],14,20,8,2);R(BR[0],16,18,4,2)},
cpedra101:function(R,u,b,e,d){var c=PD;function bl(x,y,w,h){R(c[1],x,y,w,h);for(var j=y;j<y+h;j+=6)for(var i=x-((j/6|0)%2)*4;i<x+w;i+=8){var a=Math.max(x,i),z=Math.min(x+w,i+8);if(z<=a)continue;R(c[2],a,j+5,z-a,1);R(c[2],z-1,j,1,6);R(c[0],a,j,Math.max(1,z-a-3),1)}}function tp(x,y,w,h){R(c[0],x,y,w,h);R('#d3d8d0',x,y,w,1);R(c[1],x,y+h-1,w,1)}if(u){tp(11,1,14,27)}if(e){bl(1,33,18,17);tp(1,27,18,7)}if(d){bl(17,33,18,17);tp(17,27,18,7)}if(b){tp(11,27,14,25)}else{bl(10,32,16,18);tp(9,25,18,8)}if(b&&!e&&!d)tp(11,25,14,27)},
csebe101:function(R,u,b,e,d,E){function m(x,y){E(x,y,5,5,FO)}function bl(x,w){R(FO[2],x,30,w,20);R(FO[1],x,28,w,18);for(var k=0;k<w*2;k++){var h=hsh(k*3+x,w+7);R(FO[h%3],x+h%w,26+(h>>5)%22,2,1)}R(FO[0],x,26,w,2)}if(u){R(FO[1],10,1,16,28);R(FO[2],24,1,2,28);for(var k=0;k<26;k++){var h=hsh(k,3);R(FO[h%3],10+h%15,2+(h>>5)%26,2,1)}}if(e)bl(1,18);if(d)bl(17,18);bl(9,18);if(b){R(FO[1],10,30,16,22);for(k=0;k<22;k++){h=hsh(k,9);R(FO[h%3],10+h%15,30+(h>>5)%21,2,1)}}[[13,31],[22,38],[16,44]].concat(e?[[4,35]]:[],d?[[31,32]]:[],u?[[17,10]]:[]).forEach(function(q,i){florz(R,q[0],q[1],i%2?'#fff':'#ff9ac4')})},
cferro101:function(R,u,b,e,d){var c=['#8a93a0','#3c424c','#1e2228'];function l(x){R(c[1],x,20,2,29);R(c[0],x,22,1,26);R(c[1],x-1,21,4,2);R(c[0],x,18,1,2)}if(u){R(c[1],17,1,2,30);for(var y=4;y<28;y+=8)R(c[0],16,y,4,3)}if(b)R(c[1],17,40,2,12);if(e){R(c[1],1,26,17,2);R(c[1],1,43,17,2);l(4);l(10)}if(d){R(c[1],18,26,17,2);R(c[1],18,43,17,2);l(24);l(30)}R(PD[1],14,22,8,28);R(PD[0],14,22,2,28);R(PD[2],20,22,2,28);R(PD[0],12,19,12,4);R(c[1],16,15,4,4)}};
function cerca(id,u,b,e,d){if(!u&&!b&&!e&&!d)e=d=true;var n=(u?1:0)+(b?2:0)+(e?4:0)+(d?8:0);return memo('ce'+id+n,function(){return pix(36,54,function(E,R){CER[id](R,u,b,e,d,E)})})}
/* portões: deitado ou em pé, aberto ou fechado */
function portao(id,v,ab){return memo('po'+id+v+ab,function(){return pix(36,54,function(E,R){var s=id[1],c=s==='b'?BR:s==='f'?['#8a93a0','#3c424c','#1e2228']:W1,p=s==='f'?PD:s==='b'?BR:W2;
if(v){if(!ab){R(c[1],16,8,4,38);R(c[0],16,8,1,38);for(var j=12;j<44;j+=6)R(c[2],15,j,6,2);R('#ffd76a',19,28,2,3)}else{R(c[1],18,4,16,5);R(c[0],18,4,16,1);R(c[1],18,40,16,5);R(c[0],18,40,16,1)}[0,1].forEach(function(k){var y=k?34:0;R(p[1],14,y+2,8,16);R(p[0],14,y+2,2,16);R(p[0],13,y+1,10,2)});return}
if(!ab){if(s==='f'){for(var x=8;x<29;x+=4){R(c[1],x,21-Math.round(Math.sin((x-6)/24*3.14)*5),2,28);R(c[0],x,24,1,22)}R(c[1],6,26,24,2);R(c[1],6,44,24,2)}else{for(x=7;x<29;x+=4){R(c[1],x,24,3,24);R(c[0],x,24,1,24)}R(c[2],6,28,24,3);R(c[2],6,42,24,3);for(j=0;j<11;j++)R(c[2],8+j*2,41-j,2,2)}R('#ffd76a',24,35,2,3)}else{[7,26].forEach(function(x){R(c[1],x,28,3,22);R(c[0],x,28,1,22);R(c[2],x,33,3,2);R(c[2],x,44,3,2)})}
[1,30].forEach(function(x){R(p[1],x,18,5,32);R(p[0],x,18,1,32);R(p[2],x+4,18,1,32);R(p[0],x,16,5,2)})})})}
function corta(c,x,y){var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,2,0,32,c.height,x,y+64-102,64,c.height*2);X.imageSmoothingEnabled=s}
function liga(j){var o=W.o[j];return !!(o&&(o.t==='cerca'||o.t==='portao'))}
/* varal de luzes: fio até o vizinho */
function cordao(x,y,i,on){var v=[i-1,i+1].map(function(j){return W.o[j]&&W.o[j].t==='f_cordao'});por2(memo('cordao',function(){return pix(12,46,function(E,R){R(W1[1],4,5,4,39);R(W1[0],4,5,1,39);R(W1[2],3,3,6,3)})}),x+32,y+62);
[0,1].forEach(function(k){if(!v[k]&&(v[0]||v[1]))return;var a=k?1:-1;for(var n=0;n<8;n++){var u=n*4.4,z=y-20+Math.sin(Math.min(1,u/32)*1.57)*16;box(x+32+a*u-2,z,5,2,'#3a2a20');if(n%3===2){var c=['#ffd76a','#ff9a8a','#8fd0ff','#a8e08a'][(n+k+i)%4];box(x+30+a*u,z+2,6,8,'#24160f');box(x+31+a*u,z+3,4,6,on?c:'#5a5a60')}}})}
function por2(c,x,y){C.por(c,x,y,2)}
var ANIM={lareira101:1,castical101:1,cupula101:1,f_lanterna:1,f_tocha:1,f_fonte:6,f_balanco:8,f_varal:8};
function quadro(id,o,fora){if(!ANIM[id])return 0;if(K[id].luz&&o.off)return -1;if(ANIM[id]===1)return (clock*7|0)%3;if(id==='f_balanco')return !fora&&P.sit!=null&&W.o[P.sit]===o?(clock*4|0)%8:0;return (clock*(id==='f_fonte'?8:3)|0)%ANIM[id]}
function arte(id,v,f){return memo('la'+id+v+'_'+f,function(){return ART[id](v,f)})}
var SOMBRA={f_arco:0,f_tapete:0,f_flores:0,f_cordao:10,f_tocha:9,f_fonte:54,f_sol:40,f_balanco:42,f_varal:10};
function pinta(q,fantasma){var o=q.o,id=o.sk||o.t,d=K[id];if(!d)return false;var x=q.x,y=q.oy,i=(y/T|0)*N+(x/T|0),v=(o.r||0)%d.v.length;
if(d.b==='cerca'){var u=liga(i-N),b=liga(i+N),e=liga(i-1),r=liga(i+1);box(x+14,y+56,40,6,'rgba(0,0,0,.18)');corta(cerca(id,u,b,e,r),x,y);return true}
if(d.b==='portao'){corta(portao(id,(liga(i-N)||liga(i+N))&&!(liga(i-1)||liga(i+1)),o.open?1:0),x,y);return true}
if(d.at||d.dv)return dw0({o:{t:'dv_'+(d.at||d.dv)},x:x,y:q.y,oy:y});
if(d.luz&&!o.off){if(P.cv){X.save();X.globalCompositeOperation='lighter';X.globalAlpha*=.5+Math.sin(clock*7+x)*.03;var l=d.luz[1];X.drawImage(C.halo('#ffb054'),x+32-l/2,y+62-d.luz[0]-l/2,l,l);X.restore()}else if(!fantasma)LUZES.push([x+32,y+62-d.luz[0],d.luz[1]+Math.sin(clock*9+x)*5,.5])}
if(id==='f_cordao'){shadow(x+32,y+58,10);cordao(x,y,i,!o.off);return true}
var c=arte(id,v,quadro(id,o,fantasma)),s=SOMBRA[id];if(d.ch){por2(c,x+32,y+32+c.height);return true}if(s!==0)shadow(x+32,y+58,s||Math.min(36,c.width*.75));por2(c,x+32,y+64);SOBRE59(q);return true}
var dw0=window.drawWall;window.drawWall=function(q){return pinta(q)||dw0(q)};
var th=thumb;thumb=function(k,x,y,w){if(PISOS[k])return X.drawImage(memo('pi'+k,function(){var c=document.createElement('canvas');c.width=c.height=32;var g=c.getContext('2d');if(k==='trilha101'){g.fillStyle='#5f9a4f';g.fillRect(0,0,32,32)}var f=P.floor;P.floor={};piso(g,k,40,40,0,0,hsh(5,5));P.floor=f;return c}),x,y+w*.17,w,w);
if(k==='catalogo101')return arteCatalogo(x,y,w);var d=K[k];if(!d)return th(k,x,y,w);var v=placing===k?GIRO%d.v.length:0,c,s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;
if(d.at){c=decor84IM[d.at];if(!c.width)return}else if(d.dv)return atlasIco(d.dv==='lenha'?'lenha':'b_topiary-ball',x+w*.05,y+w*.2,w*.9);
else c=d.b==='cerca'?cerca(k,0,0,1,1):d.b==='portao'?portao(k,false,0):k==='f_cordao'?memo('cordT',function(){return pix(48,40,function(E,R){[4,41].forEach(function(x){R(W1[1],x,6,3,32);R(W1[0],x,6,1,32)});for(var n=0;n<34;n++){var z=8+Math.sin(n/33*3.14)*9;R('#3a2a20',7+n,z,1,1);if(n%7===4)R(['#ffd76a','#ff9a8a','#8fd0ff','#a8e08a'][n%4],6+n,z+1,3,4)}})}):arte(k,v,0);
var e=Math.min(w*1.15/c.height,w*1.05/c.width);X.drawImage(c,x+(w-c.width*e)/2,y+w*1.15-c.height*e,c.width*e,c.height*e);X.imageSmoothingEnabled=s};
function arteCatalogo(x,y,w){var c=memo('cat101',function(){return pix(40,40,function(E,R,L){R('#3f78cc',5,5,30,30);R('#8fc4ff',5,5,30,1);for(var k=10;k<35;k+=6){R('#5a92e0',5,k,30,1);R('#5a92e0',k,5,1,30)}L('#fff',10,20,20,11,1);L('#fff',20,11,30,20,1);R('#fff',12,20,1,10);R('#fff',28,20,1,10);R('#fff',12,30,17,1);R('#fff',18,24,1,6);R('#fff',22,24,1,6);R('#fff',18,24,5,1)})}),s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x,y+w*.1,w,w);X.imageSmoothingEnabled=s}
BUILD.catalogo101=['Mais modelos',{}];TABS.forEach(function(t){if(t[0]==='Estruturas'||t[0]==='Móveis')t[1].unshift('catalogo101')});

/* ---------- casas novas ---------- */
var TEL=[['#c9774c','#a4532f','#6e3019'],['#7c93b8','#54698f','#333f5e'],['#8aa862','#5f7d42','#3a5028']],TN=['Telhado de barro','Telhado azul','Telhado verde'],CASA={tora101:[72,38,76,70],chale101:[72,38,76,84],tijolo101:[93,50,100,82],casarao101:[114,61,122,86]};
function telha(R,c,x,y,w,j){R(c[1],x,y,w,1);if(j%5===4)R(c[2],x,y,w,1);else{for(var i=x+((j/5|0)%2)*4;i<x+w;i+=8)R(c[2],i,y,1,1);if(j%5===0)for(i=x+2+((j/5|0)*3)%7;i<x+w-3;i+=11)R(c[0],i,y,4,1)}}
function janela(R,x,y,w,h,n,c){R(W2[2],x-2,y-2,w+4,h+4);R(c||W1[0],x-1,y-1,w+2,h+2);R(n?'#ffcf5a':'#6fb0d0',x,y,w,h);R(n?'#fff0a8':'#bfe6f2',x+1,y+1,Math.max(1,w/3|0),h/2|0);R(c?c:W1[1],x+(w>>1),y,1,h);R(c?c:W1[1],x,y+(h>>1),w,1);R(W2[1],x-2,y+h+1,w+4,2)}
function portaC(R,x,y,w,h,n){R(W2[2],x-2,y-2,w+4,h+2);R(W1[0],x-1,y-1,w+2,h+1);R('#6a3a1c',x,y,w,h);R('#8a5230',x+1,y+1,w-2,h-1);for(var i=x+3;i<x+w-1;i+=3)R('#5a2e14',i,y+1,1,h-1);R(n?'#ffcf5a':'#6fb0d0',x+(w>>1)-2,y+3,4,4);R('#ffd76a',x+w-3,y+(h>>1)+1,1,2)}
function parede(R,x,y,w,h,t){if(t==='toras'){for(var j=0;j<h;j+=5){R(W1[1],x,y+j,w,5);R(W1[0],x,y+j,w,1);R(W1[2],x,y+j+4,w,1)}return}if(t==='tijolo'){R('#7a3a2c',x,y,w,h);for(j=0;j<h;j+=3)for(var i=x-(j%2)*3;i<x+w;i+=6){var a=Math.max(x,i),z=Math.min(x+w,i+5);if(z>a)R(['#b5604a','#a85440','#c06c54'][(i*7+j*5)%3],a,y+j,z-a,2)}return}
R(W1[1],x,y,w,h);for(j=0;j<h;j+=4){R(W1[2],x,y+j+3,w,1);R(W1[0],x+((j*7)%11),y+j,Math.min(8,w-((j*7)%11)),1)}for(j=0;j<h;j+=8)R(W1[2],x+(j*5+9)%w,y+j,1,4)}
function floreira(R,E,x,y,w){R(W2[1],x,y,w,3);R(W2[0],x,y,w,1);for(var i=0;i<w;i+=3){R(FO[i%2],x+i,y-2,3,2);R(['#ff7a6a','#ffe08a','#ff9ac4'][(i/3)%3],x+i+1,y-3,1,2)}}
function empena(R,c,cx,ty,hw,by,t,n){/* frente em triângulo com beiral */var h=by-ty;for(var j=0;j<h;j++){var l=Math.round(j*hw/h);R(W1[j%4===3?2:1],cx-l,ty+j,l*2,1)}for(j=0;j<h+3;j++){l=Math.round(j*hw/h);[0,1,2,3].forEach(function(g){R(g===3?c[2]:g?c[1]:c[0],cx-l-3+g,ty-2+j,1,2);R(g===0?c[2]:c[1],cx+l-1+g,ty-2+j,1,2)})}}
var DES={
tora101:function(E,R,L,c,n){for(var j=0;j<30;j++){var l=27+j*.34;telha(R,c,38-l,9+j,l*2,j)}R(c[0],11,8,54,2);parede(R,6,39,64,28,'toras');[39,44,49,54,59,64].forEach(function(y){[5,67].forEach(function(x){E(x+1.5,y+2,2.6,2.4,['#e8be84','#c08a50','#7d4f2b'])})});R(c[2],3,38,70,2);/* chaminé */R(PD[1],56,1,9,20);for(j=2;j<20;j+=5){R(PD[2],56,j+4,9,1);R(PD[0],57,j,4,1)}R(PD[0],55,1,11,2);portaC(R,32,46,12,21,n);janela(R,14,47,11,10,n);janela(R,51,47,11,10,n);floreira(R,E,12,61,15);floreira(R,E,49,61,15);R(PD[1],28,66,20,3);R(PD[0],28,66,20,1);R(n?'#ffe08a':'#c9a86a',47,49,2,3)},
chale101:function(E,R,L,c,n){/* telhado até o chão */for(var j=0;j<74;j++){var l=2+j*.46,d=Math.min(l,11);telha(R,c,38-l,4+j,d,j);telha(R,c,38+l-d,4+j,d,j);if(l>11){R(W1[j%4===3?2:1],38-l+11,4+j,(l-11)*2,1);if(j%4===0)R(W1[0],38-l+13,4+j,Math.max(1,(l-13)),1)}}for(j=0;j<74;j++){l=2+j*.46;R(c[0],38-l,4+j,1,1);if(l>11){R(W2[2],38-l+11,4+j,2,1);R(W2[2],38+l-13,4+j,2,1)}}
E(38,37,6.5,6.5,W2[2]);E(38,37,5,5,n?['#fff0a8','#ffcf5a','#e0a030']:['#bfe6f2','#6fb0d0','#4a86a8']);R(W1[0],38,32,1,11);R(W1[0],33,37,11,1);R(W2[1],20,48,36,3);R(W2[0],20,48,36,1);for(j=22;j<56;j+=5)R(W2[1],j,44,1,4);R(W2[0],20,43,36,1);portaC(R,32,57,12,21,n);janela(R,20,59,7,9,n);janela(R,49,59,7,9,n);floreira(R,E,18,73,11);floreira(R,E,47,73,11);R(PD[1],28,78,20,4);R(PD[0],28,78,20,1)},
tijolo101:function(E,R,L,c,n){R('#a85440',75,2,10,24);for(var j=2;j<24;j+=3)for(var i=75+(j%2)*2;i<84;i+=5)R('#7a3a2c',i,j,1,2);R('#d8d2c2',73,1,14,3);for(j=0;j<32;j++){var l=34+j*.42;telha(R,c,50-l,12+j,l*2,j)}R(c[0],16,11,68,2);parede(R,5,44,90,33,'tijolo');R('#d8d2c2',5,44,90,2);R('#d8d2c2',5,44,3,33);R('#d8d2c2',92,44,3,33);R(c[2],2,43,96,2);R(PD[1],5,75,90,4);R(PD[0],5,75,90,1);
empena(R,c,50,26,19,46,0,n);parede(R,33,46,34,31,'tijolo');E(50,39,3.6,3.6,W2[2]);E(50,39,2.4,2.4,n?'#ffcf5a':'#6fb0d0');portaC(R,44,55,12,24,n);R('#d8d2c2',41,51,18,2);[12,72].forEach(function(x){janela(R,x,52,16,13,n,'#f0ead8');floreira(R,E,x-1,69,18)});R(PD[0],39,78,22,3);R(n?'#ffe08a':'#c9a86a',61,56,2,4)},
casarao101:function(E,R,L,c,n){R(PD[1],70,1,9,22);for(var j=2;j<20;j+=5){R(PD[2],70,j+4,9,1);R(PD[0],71,j,4,1)}R(PD[0],69,1,11,2);for(j=0;j<34;j++){var l=46+j*.38;telha(R,c,61-l,10+j,l*2,j)}R(c[0],15,9,92,2);parede(R,5,44,112,34);R(c[2],2,43,118,2);R(PD[1],5,76,112,3);R(PD[0],5,76,112,1);
/* duas alas de empena */[25,97].forEach(function(x){empena(R,c,x,22,20,46,0,n);parede(R,x-18,46,36,30);R(W2[1],x-18,46,2,30);R(W2[1],x+16,46,2,30);janela(R,x-4,33,8,8,n);janela(R,x-12,52,10,12,n);janela(R,x+2,52,10,12,n);floreira(R,E,x-13,69,26)});
/* varanda no meio */portaC(R,55,54,12,23,n);janela(R,45,55,6,9,n);janela(R,71,55,6,9,n);for(j=0;j<6;j++)telha(R,c,43-j*.4,43+j,36+j*.8,j);R(c[2],41,49,40,1);[43,76].forEach(function(x){R(W2[1],x,50,3,28);R(W2[0],x,50,1,28)});[[46,52],[70,76]].forEach(function(q){R(W2[0],q[0],68,q[1]-q[0],1);for(var x=q[0];x<q[1];x+=2)R(W2[1],x,69,1,8)});R(W1[1],41,78,40,5);R(W1[0],41,78,40,1);for(x=45;x<80;x+=6)R(W1[2],x,79,1,4);R(n?'#ffe08a':'#c9a86a',60,50,2,3)}};
function fachada(m,c,n){return memo('fa'+m+c+n,function(){var d=CASA[m],k=pix(d[2],d[3],function(E,R,L){DES[m](E,R,L,TEL[c],n)});k.complete=true;return k})}
for(var m in CASA)[0,1,2].forEach(function(c){var v=[null,CASA[m][0],CASA[m][1]],n=m;Object.defineProperty(v,0,{get:function(){return fachada(n,c,G&&G.playing&&!UI&&noite()?1:0)}});INTEIRA80[m+'_'+c]=v;if(!c)INTEIRA80[m]=v});
function cor(k){return CASA[k]?k+'_'+GIRO%3:k}
/* fumaça da chaminé à noite e no frio */
var CH={tora101:[22,66],chale101:null,tijolo101:[30,80],casarao101:[13,84]};
DESENHA_CHAO.push(function(){if(P.cv||!CFG.part||!(noite()||season()===3))return;P.casas.forEach(function(c){var h=!c.del&&CH[c.m];if(!h||Math.random()>fdt*3)return;var x=c.i%N*T+32-(c.m==='tijolo101'?32:0)+h[0]*3,y=(c.i/N|0)*T+72-h[1]*3;if(Math.abs(x-P.x)<1000&&Math.abs(y-P.y)<700)parts.push({x:x+Math.random()*8,y:y,vx:14+Math.random()*10,vy:-34,l:1.6,c:'rgba(214,214,220,.5)'})})});
var TXC={tora101:'Toras, chaminé e floreiras.',chale101:'Telhado até o chão e sacada.',tijolo101:'Tijolos e pedra clara. Bem aconchegante.',casarao101:'Duas alas, varanda e cômodos separados.'};
var inf=window.INFO;window.INFO=function(k){return k==='catalogo101'?'Cercas, pisos, móveis e enfeites novos, com prévia antes de colocar.':K[k]?K[k].d:PISOS[k]?PISOS[k][2]:TXC[k]?inf(k).replace('Vem vazia.',TXC[k]):inf(k)};

/* ---------- modo construção ---------- */
var GIRO=0,ULT=null,CONT=false,LISTA=null,SEL=null,MSGT=0;
function dentro(){return !!(P.cv&&P.cv.k>=100)}
function nvar(k){return K[k]?K[k].v.length:CASA[k]?3:DEC[k]&&DEC[k].q&&k.slice(0,2)==='d_'?DEC[k].q.length:1}
function nomeVar(k){return K[k]?K[k].v[GIRO%K[k].v.length]:CASA[k]?TN[GIRO%3]:nvar(k)>1?(GIRO%nvar(k)+1)+' de '+nvar(k):''}
function lugarDe(k){if(K[k])return K[k].l;if(PISOS[k]||CASAS.modelos.indexOf(k)>=0)return'f';if(DEC[k]&&k.slice(0,2)==='d_')return'd';if(/^(cerca|portao|paredep)$/.test(k))return'f';if(/^(cama|cama2|armario|prateleira|fogao|luminaria|divisoria|melhorar)$/.test(k))return'd';return INT[k]?'a':'f'}
function serve(k){var l=lugarDe(k);return l==='a'||l===(dentro()?'d':'f')}
function girar(){var k=placing;if(k==='mover'){var o=SEL&&W.o[SEL.i],n=o&&nvar(o.sk||o.t);if(!o||n<2)return toast(o?'Este não tem outra versão':'Escolha primeiro o que mover');o.r=((o.r||0)+1)%n;setObj(SEL.i,o);return beep(500,.06)}
if(nvar(k)<2)return toast('Este não tem outra versão');GIRO=(GIRO+1)%nvar(k);beep(500,.06)}
function trocar(d){var l=(LISTA&&LISTA.indexOf(placing)>=0?LISTA:(CATS.filter(function(c){return itens(c).indexOf(placing)>=0}).map(itens)[0]||[])).filter(serve);if(l.length<2)return;var i=(l.indexOf(placing)+d+l.length)%l.length,c=CURSOR101();placing=l[i];ULT=placing;GIRO=0;if(c)CURSOR101(c);beep(360,.04)}
/* corpo do jogador em cima do quadrado: móvel sólido ali o prenderia */
function emCima(i){return[[-20,-20],[20,-20],[-20,20],[20,20]].some(function(c){return Math.floor((P.y+c[1])/T)*N+Math.floor((P.x+c[0])/T)===i})}
/* o que dá para mudar de lugar */
function movivel(i){var o=W.o[i];if(!o)return false;if(dentro())return !!INT[o.t]&&!o.p;if(P.cv||W.diff[i]!==o)return false;return !!(K[o.t]||o.sk||OF99.E[o.t]||/^(cerca|portao|bau|baug|bancada|cadeira|cadeirap|mesa|armario|luminaria|prateleira|fogao|placa|fogueira|paredep)$/.test(o.t))}
function livreMover(i){var o=SEL&&W.o[SEL.i];if(!o||W.o[i]||W.g[i]===1)return false;if(dentro()){if(W.g[i]!==2||i===17*N+20)return false;var d=DEC[o.t];if(d&&/p/.test(d.t)&&W.g[i-N]===2)return false}else if(W.g[i]===undefined||foes.some(function(e){return tileOf(e)===i}))return false;return !(SOLID[o.t]&&emCima(i))}
function mover(){var i=front(),o=W.o[i];if(SEL&&(SEL.w!==W||!W.o[SEL.i]))SEL=null;if(!SEL){if(!movivel(i))return toast(o?'Isto não dá para mover':'Aponte para o que quer mover');SEL={w:W,i:i};beep(420,.07);return toast('Agora escolha o novo lugar e confirme')}
if(i===SEL.i){SEL=null;return toast('Ficou no mesmo lugar')}if(!livreMover(i))return toast('Não cabe aqui');var q=W.o[SEL.i];setObj(SEL.i,null);setObj(i,q);SEL=null;beep(300,.15,'square');burst(i%N*T+32,(i/N|0)*T+40,'#c9a86a');toast('Mudou de lugar');saveGame()}
/* depois de colocar: aplica o modelo e a cor, e continua no mesmo objeto se veio do catálogo */
function depois(k,i,a,cur,nc){if(!k||k==='mover'||k==='demolir')return;var o=W.o[i],ok=false;if(P.casas.length>nc){var c=P.casas[P.casas.length-1];if(CASA[c.m]){c.vis=cor(c.m);saveGame()}CONT=false;return}
if(o&&o.t===k&&(o!==a||o.novo)){ok=true;if(K[k]){if(K[k].b){var b=K[k].b;P.stats['c_'+b]=(P.stats['c_'+b]||0)+1;o={t:b,sk:k}}if(GIRO)o.r=GIRO%K[k].v.length;setObj(i,o)}else if(GIRO&&nvar(k)>1){o.r=GIRO%nvar(k);setObj(i,o)}}
else if(o&&DEC[k]&&o.s&&o.s.length&&o.s[o.s.length-1].t===k&&!placing){ok=true;if(GIRO){o.s[o.s.length-1].r=GIRO%nvar(k);setObj(i,o)}}else if(PISOS[k]&&P.floor[i]===k)ok=true;
if(ok&&CONT&&!OF99.E[k]&&!placing){if(canPay(BUILD[k][1])){placing=ULT=k;if(cur){cur.tocou=0;CURSOR101(cur)}}else{toast('Os materiais acabaram');CONT=false}}}
function semLugar(k,i){if(!dentro()||k==='demolir'||k==='mover'||k==='melhorar')return false;var s=K[k]?SOLID[k]:SOLID[k];return !!(s&&!W.o[i]&&emCima(i))}
/* demolir modelo novo devolve metade do que ele custou */
function comCusto(i,fn){var o=W.o[i],b=placing==='demolir'&&o&&o.sk&&K[o.sk]&&BUILD[o.t];if(!b)return fn();var v=b[1];b[1]=BUILD[o.sk][1];try{return fn()}finally{b[1]=v}}
function falta(k){if(!serve(k))return lugarDe(k)==='d'?'Este fica dentro de casa':'Este fica ao ar livre';return''}
var emPlace=false;
var it=interact;interact=function(){var k=placing,i,a,cur,nc;if(!k)return usar()||it();if(k==='mover')return mover();i=front();a=W.o[i];cur=CURSOR101();nc=P.casas.length;if(K[k]&&falta(k))return toast(falta(k));if(semLugar(k,i))return toast('Você está aí: escolha outro lugar');comCusto(i,it);depois(k,i,a,cur,nc);if(k==='demolir'&&CONT&&!placing&&!UI){placing=ULT=k;CURSOR101(cur)}};
var pl=place;place=function(){if(dentro())return pl();var k=placing,i=front(),a=W.o[i],cur=CURSOR101(),nc=P.casas.length,d=K[k],c=a&&a.t==='cerca'&&a.sk;if(k==='mover')return mover();if(d&&falta(k))return toast(falta(k));
if(d&&d.b==='portao'&&a&&a.t==='cerca'&&canPay(BUILD[k][1])){var m=BUILD[a.sk||'cerca'][1];setObj(i,null);for(var r in m)recebe(r,m[r]>>1)}comCusto(i,pl);depois(k,i,a,cur,nc)};
var can=canPlace;canPlace=function(){if(placing==='mover'){var i=front();return SEL?livreMover(i):movivel(i)}var o=W.o[front()];return K[placing]&&K[placing].b==='portao'&&o&&o.t==='cerca'?true:can()};
/* objetos que respondem */
function usar(){if(P.cv&&!dentro()||P.sit!=null)return false;var i=mira(),o=W.o[i],d=o&&K[o.sk||o.t];if(!d)return false;if(o.s&&o.s.length)return false;
if(d.luz){o.off=o.off?0:1;setObj(i,o);beep(o.off?300:560,.07);toast(d.n+(o.off?': apagado':': aceso'));return true}
if(o.t==='f_fonte'&&P.eq!=='regador'){if(P.water>=100)return toast('Você está sem sede'),true;P.water=Math.min(100,P.water+30);act(4);beep(620,.08,'sine',.06);beep(480,.14,'sine',.05);toast('Bebeu água fresca');return true}
if(!dentro()&&o.t==='armario'){o.items=o.items||{};setObj(i,o);chestMenu(i,o);return true}return false}
var pr=prompt_;prompt_=function(){if(placing){var k=placing;return'OK: '+(k==='mover'?(SEL?'pôr aqui':'escolher o objeto'):k==='demolir'?'demolir':'colocar '+BUILD[k][0].split(' (')[0].toLowerCase())+'    VOLTAR: sair'}if(P.cv&&!dentro()||P.sit!=null)return pr();var o=W.o[mira()],d=o&&K[o.sk||o.t];if(!d||o.s&&o.s.length)return pr();return d.luz?'OK: '+(o.off?'acender ':'apagar ')+d.n.toLowerCase():o.t==='f_fonte'?(P.eq==='regador'?pr():'OK: beber água'):o.t==='armario'?'OK: abrir '+d.n.toLowerCase():o.t==='bau'||o.t==='baug'?'OK: abrir '+d.n.toLowerCase():pr()};
var ps=press;press=function(k){if(placing&&!UI&&!mapOpen&&!SL&&G.playing&&P.hp>0){if(k==='x')return audio(),girar();if(k==='y')return audio(),abrir();if(k==='rb'||k==='lb')return audio(),trocar(k==='rb'?1:-1);if((k==='back'||k==='b')&&placing==='mover'&&SEL){SEL=null;return toast('Movimento cancelado')}}ps(k)};
/* prévia no lugar exato, do tamanho e da cor que vai ficar */
var dr=drawWorld;drawWorld=function(ts){if(placing!==ULT){ULT=placing;GIRO=0;if(!placing){CONT=false}SEL=null}dr(ts);if(!placing||P.cv&&!dentro()||!P.cv&&!cam)return;var k=placing,d=K[k],mv=k==='mover',alvo=mv&&SEL&&W.o[SEL.i];if(P.cv&&(d||mv))dica(prompt_());if(!d&&!mv&&k!=='portao')return;
var z=CFG.zoom||1.25,i=front(),x=i%N*T,y=(i/N|0)*T,c=P.cv?{x:P.x-960/z,y:P.y-540/z}:cam,ok=mv?canPlace():P.cv?!W.o[i]&&W.g[i]===2&&i!==17*N+20&&serve(k)&&!semLugar(k,i):canPlace()&&serve(k);X.save();X.scale(z,z);X.translate(-Math.round(c.x*z)/z,-Math.round(c.y*z)/z);
if(P.cv||mv){box(x+2,y+2,60,60,ok?'rgba(80,230,110,.4)':'rgba(240,70,60,.45)');X.strokeStyle='#fff';X.lineWidth=3;X.strokeRect(x+2,y+2,60,60)}
if(mv&&SEL){var sx=SEL.i%N*T,sy=(SEL.i/N|0)*T;X.strokeStyle='#ffd23f';X.strokeRect(sx+2,sy+2,60,60)}
var o=alvo||(!mv&&{t:d?d.b||k:k,sk:d&&d.b?k:undefined,r:GIRO});if(o&&!(alvo&&i===SEL.i)){X.globalAlpha=.72;var q={o:o,x:x,y:y,oy:y,h:0};if(!pinta(q,true)&&!window.drawWall(q))thumb(o.t,x,y-20,64)}X.restore()};

/* ---------- barra de baixo ---------- */
var BARRA=[];
function el(id,x,w,fn){BARRA.push({id:id,x:x,y:908,w:w,h:150,fn:fn})}
var hud=drawHUD;drawHUD=function(){hud();BARRA=[];if(!placing||UI||mapOpen||P.hp<=0)return;var k=placing,mv=k==='mover',dm=k==='demolir',c=BUILD[k]&&BUILD[k][1]||{},T_={tv:['Verde','Amarelo','CH'],teclado:['X','Y','Q / E'],pad:['X','Y','LB / RB']}[ENTRADA],Q_=OF99.quadro;
if(ENTRADA==='teclado')T_[1]='I';X.save();X.imageSmoothingEnabled=false;box(398,900,1190,166,'rgba(8,13,22,.94)');
function bt(id,x,w,ic,t,tc,fn,on){el(id,x,w,fn);Q_(x,908,w,150,on?'#ffd23f':'#c9a86a',on?'#3d4a2c':'#1f2940');ic(x+w/2,958);texto(t,x+w/2,T_?1018:1030,28,'#fff4d6','center',w-12);if(T_)texto(tc,x+w/2,1046,20,'#9fb0c8','center',w-10)}
function seta(s){return function(x,y){X.fillStyle='#ffe9b0';X.beginPath();X.moveTo(x-s*16,y-24);X.lineTo(x+s*16,y);X.lineTo(x-s*16,y+24);X.fill()}}
if(!mv&&!dm){bt('ant',406,90,seta(-1),'Antes',T_&&T_[2],function(){trocar(-1)});bt('pro',922,90,seta(1),'Outro',T_&&T_[2],function(){trocar(1)})}
var cx=mv||dm?406:504,cw=mv||dm?606:410;Q_(cx,908,cw,150,'#6d5a3c','#131b29');thumb(mv&&SEL&&W.o[SEL.i]?W.o[SEL.i].sk||W.o[SEL.i].t:k,cx+14,922,96);texto(mv?(SEL?'Escolha o novo lugar':'Mover'):dm?'Demolir':BUILD[k][0],cx+126,952,32,'#ffd23f',null,cw-138);
if(mv||dm)texto(mv?(SEL?'Confirme onde ele vai ficar':'Aponte para um objeto e confirme'):'Devolve metade dos materiais',cx+126,992,25,'#c8d2e6',null,cw-138);
else{var nv=nomeVar(k);if(nv)texto(nv,cx+126,982,24,'#8fd0ff',null,cw-138);Object.keys(c).slice(0,4).forEach(function(m,n){var x=cx+126+n*70;icon(m,x,992,34);texto(c[m],x+36,1020,26,count(m)>=c[m]?'#9fe08a':'#ff8a7a',null,34)});if(!serve(k))texto(falta(k),cx+126,1048,22,'#ff8a7a',null,cw-138)}
bt('gir',1020,130,function(x,y){X.strokeStyle='#8fd0ff';X.lineWidth=8;X.beginPath();X.arc(x,y,20,-.6,4.2);X.stroke();X.fillStyle='#8fd0ff';X.beginPath();X.moveTo(x+6,y-26);X.lineTo(x+32,y-16);X.lineTo(x+12,y+4);X.fill()},nvar(k)>1&&/101$/.test(k)&&K[k]&&K[k].v!==DIR&&K[k].v!==LADO||CASA[k]?'Cor':'Girar',T_&&T_[0],girar);
bt('mov',1158,130,function(x,y){X.fillStyle='#ffe9b0';[[0,-1],[0,1],[-1,0],[1,0]].forEach(function(d){X.beginPath();X.moveTo(x+d[0]*30,y+d[1]*30);X.lineTo(x+d[0]*16-d[1]*12,y+d[1]*16-d[0]*12);X.lineTo(x+d[0]*16+d[1]*12,y+d[1]*16+d[0]*12);X.fill()});box(x-4,y-18,8,36,'#ffe9b0');box(x-18,y-4,36,8,'#ffe9b0')},'Mover',T_?'no catálogo':'',function(){ferramenta('mover')},mv);
bt('dem',1296,130,function(x,y){X.lineCap='round';[['#3a1410',15],['#ff6a55',9]].forEach(function(q){X.strokeStyle=q[0];X.lineWidth=q[1];X.beginPath();X.moveTo(x-19,y-19);X.lineTo(x+19,y+19);X.moveTo(x+19,y-19);X.lineTo(x-19,y+19);X.stroke()})},'Demolir',T_?'no catálogo':'',function(){ferramenta('demolir')},dm);
bt('cat',1434,146,function(x,y){thumb('catalogo101',x-30,y-36,60)},'Catálogo',T_&&T_[1],abrir);X.restore()};
function ferramenta(k){var c=CURSOR101();placing=ULT=k;GIRO=0;SEL=null;CONT=true;if(c)CURSOR101(c);beep(360,.05)}
addEventListener('pointerdown',function(e){if(!BARRA.length||!placing||UI||mapOpen||!G.playing)return;var t=document.getElementById('c');if(e.target!==t)return;var r=t.getBoundingClientRect(),s=Math.min(r.width/1920,r.height/1080),x=(e.clientX-r.left-(r.width-1920*s)/2)/s,y=(e.clientY-r.top-(r.height-1080*s)/2)/s;if(y<896||x<390||x>1596)return;e.stopImmediatePropagation();e.preventDefault();audio();var b=BARRA.filter(function(b){return x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h})[0];if(b)b.fn()},true);

/* ---------- catálogo ---------- */
function porCat(n){return Object.keys(K).filter(function(k){return K[k].c===n})}
function deDec(l){return Object.keys(DEC).filter(function(k){return k.slice(0,2)==='d_'&&l.indexOf(DEC[k].cat)>=0&&(!/^d_tw_/.test(k)||TABS.some(function(t){return t[0]==='Exclusivos'&&t[1].indexOf(k)>=0}))})}
function aba(n){var t=TABS.filter(function(t){return t[0]===n})[0];return t?t[1]:[]}
var CATS=[['Casas',function(){return CASAS.tipos.concat(['moradia','estufagrande'],aba('Estruturas').filter(function(k){return CASAS.modelos.indexOf(k)>=0&&k!=='moradia'&&k!=='estufagrande'}))}],
['Pisos',function(){return Object.keys(PISOS).concat('pier103')}],['Cercas',function(){return['cerca'].concat(porCat(2).slice(0,5),'portao',porCat(2).slice(5),aba('Estruturas').indexOf('paredep')>=0?'paredep':[])}],
['Móveis',function(){return['cama','cama2'].concat(porCat(3),'cadeira','mesa',deDec([3]),'fogao','divisoria')}],['Guardar',function(){return['bau','baug','armario','prateleira'].concat(porCat(4),deDec([5]))}],
['Luzes',function(){return['luminaria'].concat(porCat(5),deDec([1]),'fogueira')}],['Enfeites',function(){return porCat(6).concat(deDec([0,2,4]))}],['Quintal',function(){return porCat(7).concat(Object.keys(AGRO100.POM),'placa')}]];
function itens(c){return c[1]().filter(function(k){return BUILD[k]})}
var CAT=null;
function abrir(c){if(P.cv&&!dentro())return toast('Não dá para construir aqui');if(typeof c==='number')CAT=c;else if(placing){CATS.forEach(function(q,n){if(itens(q).indexOf(placing)>=0)CAT=n})}
if(CAT==null||dentro()&&CAT<3&&typeof c!=='number')CAT=dentro()?3:0;var S={els:[],cheia:1,cat:CAT,k:null,pg:0,f:'i0',back:close_};if(placing&&itens(CATS[CAT]).indexOf(placing)>=0){S.k=placing;S.pg=itens(CATS[CAT]).indexOf(placing)/12|0;S.f='i'+itens(CATS[CAT]).indexOf(placing)}placing=null;
function escolher(k){if(!serve(k))return toast(lugarDe(k)==='d'?'Entre em uma casa para colocar':'Saia para o ar livre para colocar');if(OF99.trava(k))return toast('Precisa de: '+OF99.trava(k).toLowerCase());if(!canPay(BUILD[k][1]))return toast('Falta: '+cost(BUILD[k][1]));LISTA=itens(CATS[S.cat]);close_();placing=ULT=k;GIRO=0;SEL=null;CONT=true;toast(ENTRADA==='toque'?'Toque no lugar e toque de novo para colocar':'Setas: lugar   OK: colocar')}
S.draw=function(){var Q_=OF99.quadro,l=itens(CATS[S.cat]),pgs=Math.ceil(l.length/12),i;S.els=[];CAT=S.cat;S.pg=Math.min(S.pg,pgs-1);if(!S.k||l.indexOf(S.k)<0)S.k=l[S.pg*12];function el(id,x,y,w,h,fn){S.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function bt(id,t,x,y,w,h,fn,on,viva){el(id,x,y,w,h,fn);var f=S.f===id;Q_(x,y,w,h,f||on?'#ffd23f':'#c9a86a',f?'#ffd23f':on?'#3d4a2c':viva===false?'#1b2231':'#2f4a35');texto(t,x+w/2,y+h/2+12,34,f?'#161616':viva===false?'#8b8f9a':'#fff4d6','center',w-20)}
X.save();X.imageSmoothingEnabled=false;box(0,0,1920,1080,'rgba(4,8,14,.72)');Q_(60,30,1800,1020,'#c9a86a','#0e1520');texto('Construir e decorar',110,108,50,'#ffd23f');texto(dentro()?'Você está dentro de casa   ·   Conforto +'+((window.CONF101||{})[P.casas[P.cv.k-100].m]||0)+(conforto()?' e +'+conforto()+' da decoração':'')+' de vida por minuto':'Você está ao ar livre',650,104,28,'#c8d2e6',null,980);bt('x','Fechar',1660,58,160,72,close_);
CATS.forEach(function(c,n){bt('t'+n,c[0],96,152+n*86,270,78,function(){S.cat=n;S.pg=0;S.k=null},n===S.cat)});
bt('mv','Mover',96,852,270,78,function(){close_();ferramenta('mover');toast('Aponte para o que quer mover')});bt('dm','Demolir',96,938,270,78,function(){close_();ferramenta('demolir')});
l.slice(S.pg*12,S.pg*12+12).forEach(function(k,n){var x=392+n%4*222,y=152+(n/4|0)*248,id='i'+(S.pg*12+n),f=S.f===id,ok=serve(k),pg=canPay(BUILD[k][1]);el(id,x,y,212,238,function(){if(S.k===k&&S.toque)return escolher(k);S.k=k;S.toque=1});Q_(x,y,212,238,f?'#ffd23f':S.k===k?'#8fd0ff':'#4a4436',S.k===k?'#2a3a2e':'#182131');X.globalAlpha=ok&&pg?1:.5;X.save();X.beginPath();X.rect(x+6,y+6,200,160);X.clip();thumb(k,x+48,y+18,116);X.restore();X.globalAlpha=1;
texto(BUILD[k][0].split(' (')[0],x+106,y+194,26,'#fff4d6','center',196);texto(!ok?(lugarDe(k)==='d'?'dentro de casa':'ao ar livre'):pg?'pode colocar':'falta material',x+106,y+224,21,!ok?'#8b93a6':pg?'#8fe07a':'#ffa05c','center',190)});
if(pgs>1){bt('pa','◀',392,900,150,110,function(){S.pg=(S.pg+pgs-1)%pgs;S.k=null});texto('Página '+(S.pg+1)+' de '+pgs,830,966,32,'#c8d2e6','center');bt('pp','▶',1118,900,150,110,function(){S.pg=(S.pg+1)%pgs;S.k=null})}
var k=S.k,x=1296,w=524,c=BUILD[k][1],r=Object.keys(c);Q_(x,152,w,864,'#6d5a3c','#131b29');thumb(k,x+w/2-90,176,180);texto(BUILD[k][0],x+w/2,446,36,'#ffd23f','center',w-40);
var d=String(K[k]||PISOS[k]||CASA[k]||INFO(k)?INFO(k):DEC[k]?(/g/.test(DEC[k].t)?'Guarda itens. ':/l/.test(DEC[k].t)?'OK acende e apaga. ':'')+(/p/.test(DEC[k].t)?'Vai na parede: aponte para o chão junto dela.':PEQ59(k)===2?'Vai em cima de um móvel.':PEQ59(k)?'No chão ou em cima de um móvel.':''):'').split(' '),li=[''];d.forEach(function(p){if((li[li.length-1]+p).length>34)li.push('');li[li.length-1]+=p+' '});li.slice(0,4).forEach(function(s,n){texto(s,x+w/2,490+n*34,27,'#c8d2e6','center',w-40)});
if(nvar(k)>1)texto(nvar(k)+' versões: use '+(CASA[k]?'Cor':'Girar ou Cor')+' ao colocar',x+w/2,636,25,'#8fd0ff','center',w-40);
r.forEach(function(m,n){var y=656+n*52;icon(m,x+30,y,42);texto(IT[m],x+88,y+32,28,'#fff4d6',null,250);texto(count(m)+' / '+c[m],x+w-30,y+32,28,count(m)>=c[m]?'#9fe08a':'#ff8a7a','right')});if(!r.length)texto('Sem custo',x+30,690,28,'#9fe08a');
bt('ok',serve(k)?canPay(c)?'Posicionar':'Falta material':lugarDe(k)==='d'?'Só dentro de casa':'Só ao ar livre',x+24,892,w-48,104,function(){escolher(k)},false,serve(k)&&canPay(c));
X.restore();if(!S.els.some(function(e){return e.id===S.f}))S.f=S.f==='ok'?'ok':'i'+S.pg*12};
S.key=function(k){if(!S.els.length)S.draw();var e=S.els.filter(function(e){return e.id===S.f})[0]||S.els[0];if(k==='a'){if(e.id[0]!=='i')S.toque=0;else if(S.k!==S.ulk)S.toque=0;e.fn();S.ulk=S.k;if(UI===S)S.draw();return}if(k==='back'||k==='y'||k==='start')return close_();if(k==='rb'||k==='lb'){S.cat=(S.cat+(k==='rb'?1:CATS.length-1))%CATS.length;S.pg=0;S.k=null;S.f='i0';return S.draw()}
var b=OF99.vizinho(S.els,e,k);if(b){S.f=b.id;if(b.id[0]==='i'){S.k=itens(CATS[S.cat])[+b.id.slice(1)];S.ulk=S.k;S.toque=1}beep(330,.03);S.draw()}};UI=S;S.draw()}

/* ---------- conforto: casa enfeitada cura mais ---------- */
var CF={t:-1,n:0};
function conforto(){if(!dentro())return 0;if(clock<CF.t&&CF.w===W&&CF.m===MAPA_V)return CF.n;var v={},n=0;for(var i in W.o){var o=W.o[i];if(!o)continue;var k=o.sk||o.t;if((K[k]||DEC[k])&&!v[k]){v[k]=1;n++}(o.s||[]).forEach(function(u){if(!v[u.t]){v[u.t]=1;n++}})}CF={t:clock+2,w:W,m:MAPA_V,n:Math.min(20,n)};return CF.n}
LAR101={novo:novo,ART:ART,K:K,PISOS:PISOS,CASA:CASA,piso:piso,cor:cor,giro:function(){return GIRO},abrir:abrir,conforto:conforto,girar:girar,trocar:trocar,CATS:CATS,itens:itens,serve:serve,ferramenta:ferramenta,barra:function(){return BARRA},fachada:fachada,pinta:pinta};
})();
