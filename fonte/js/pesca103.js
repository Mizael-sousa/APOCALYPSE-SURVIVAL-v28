/* ===== v103: pesca =====
   Com a vara na mão e de frente para a água: segurar OK mede a força e soltar lança; a boia mergulha, OK fisga; depois é controlar a tensão
   da linha segurando e soltando OK. Estado em P.pesca: {c cesto [{s,cm}], a álbum {id:{n,cm,nv}}, i iscas {id:n}, sel isca, p píer {i:1|2},
   b barco {x,y}, mu mural, pr prêmios, aq}. P.remo: o jogador está no barco. O píer é um caminho por cima da água: W.g continua 1. */
var PESCA103;
(function(){
var C=CAV98,pix=C.pix,por=C.por,memo=C.memo,curva=LEND102.curva;
var MD=['#d09a5e','#a8713f','#7d4f2b'],RAR=['Comum','Incomum','Raro','Lendário'],RC=['#c8d2e6','#8fe07a','#6fb8ff','#ffc928'],LIM=20;
/* ---------- as espécies ---------- */
/* z: lagos e rios onde vive; h: d dia, n noite, m manhã, t tardinha; e: estações; w: clima; r: raridade; cm; f: força; q: filés */
var ZN={lago:'Lago',rio:'Rio',serra:'Rio da serra',gruta:'Água de caverna',lava:'Lava no Poço do Capataz'};
var F={
lambari:{n:'Lambari',z:['lago','rio'],r:0,cm:[7,15],f:1.5,q:1,t:'Pequeno, rápido e em todo lugar.'},
tilapia:{n:'Tilápia',z:['lago'],r:0,cm:[18,42],f:2.5,q:1,t:'Adora massa de pão.'},
carpa:{n:'Carpa',z:['lago'],e:[0,1,2],r:1,cm:[35,82],f:4,q:2,t:'Calma até sentir o anzol.'},
traira:{n:'Traíra',z:['lago'],h:'n',r:1,cm:[25,60],f:5,q:2,t:'Caça no escuro, perto da margem.'},
tucunare:{n:'Tucunaré',z:['lago'],h:'d',e:[0,1],r:2,cm:[30,75],f:6.5,q:3,t:'Briga até o último metro.'},
carpalua:{n:'Carpa-lua',z:['lago'],h:'n',r:2,cm:[40,88],f:6,q:3,t:'As escamas brilham com o luar.'},
pirarucu:{n:'Velho do Lago',z:['lago'],h:'n',fundo:1,r:3,cm:[190,290],f:9.5,q:6,t:'Um pirarucu mais velho que a vila. Só sobe na água funda.'},
piau:{n:'Piau',z:['rio'],h:'d',r:0,cm:[15,38],f:2.5,q:1,t:'Belisca muito antes de morder.'},
bagre:{n:'Bagre',z:['rio','lago'],r:0,cm:[22,58],f:3,q:1,t:'Sente o cheiro da isca de longe.'},
pintado:{n:'Pintado',z:['rio'],h:'n',r:1,cm:[50,115],f:5.5,q:2,t:'Fica no fundo do rio até escurecer.'},
enguia:{n:'Poraquê',z:['rio'],w:['chuva','temp'],r:2,cm:[70,170],f:7,q:3,t:'Dá choque. A chuva o deixa agitado.'},
dourado:{n:'Dourado',z:['rio'],h:'d',e:[1,2],r:2,cm:[45,105],f:7.5,q:3,t:'O rei do rio. Pula para se soltar.'},
jau:{n:'Jaú da Tempestade',z:['rio'],w:['chuva','temp'],r:3,cm:[150,215],f:10,q:6,t:'Só sai da toca quando a água turva.'},
truta:{n:'Truta',z:['serra'],r:0,cm:[18,46],f:3,q:1,t:'Gosta de água fria e corrente.'},
salmao:{n:'Salmão',z:['serra','rio'],e:[2],r:1,cm:[45,98],f:5.5,q:2,t:'Sobe o rio no outono.'},
gelo:{n:'Peixe-gelo',z:['serra'],e:[3],r:2,cm:[20,55],f:6,q:3,t:'Transparente como vidro. Só no inverno.'},
boreal:{n:'Salmão-rei Boreal',z:['serra'],h:'m',r:3,cm:[120,168],f:9.5,q:6,t:'Passa pela serra antes do sol esquentar.'},
cego:{n:'Peixe-cego',z:['gruta'],r:0,cm:[8,20],f:2,q:1,t:'Nunca viu a luz, nem faz falta.'},
lanterna:{n:'Peixe-lanterna',z:['gruta'],r:2,cm:[20,50],f:6,q:3,t:'Carrega a própria luz na testa.'},
brasa:{n:'Peixe-brasa',z:['lava'],r:2,nv:2,cm:[25,60],f:7,q:3,t:'Nada na lava. Precisa de uma vara de ferro ou melhor.'}};
var IDS=Object.keys(F),LEG=['pirarucu','jau','boreal'];
/* ---------- iscas, prêmios, comida ---------- */
var IS={minhoca:{n:'Minhoca',d:'Serve para quase tudo. Aparece ao coletar arbustos.',c:{fibra:2},q:3,w:[1,1.15,1,0]},massa:{n:'Massa de pão',d:'Os peixes mordem bem mais rápido. Poucos raros.',c:{comida:1},q:4,w:[1.2,.9,.5,0]},
brilho:{n:'Isca brilhante',d:'Triplica a chance de peixes raros.',c:{ferro:1,cristal:1},q:3,w:[.6,1.4,3.2,0]},nobre:{n:'Isca nobre',d:'A única que atrai os três lendários.',c:{file103:4,cristal:2},q:1,w:[.35,.9,2.4,1]}};
var ISK=Object.keys(IS);
var PR=[[3,'Primeiras fisgadas',{comida:10,curativo:2},{massa:8}],[6,'Pescador de fim de semana',{barra99:4,tecido:4},{brilho:5}],[10,'Conhecedor das águas',{safira98:3,cristal:4},{nobre:2}],[15,'Mestre da linha',{nucleo98:2,medalha97:3},{nobre:3}],[20,'Lenda da pescaria',{amu_pesca103:1,nucleo98:2},{nobre:5}]];
IT.file103='Filé de peixe';CAT.file103=2;DESC.file103='Cru: +8 de fome. Asse na fogueira ou no fogão.';
IT.grelhado103='Peixe assado';CAT.grelhado103=2;DESC.grelhado103='+45 de fome e +10 de vida.';
IT.moqueca103='Moqueca';CAT.moqueca103=2;DESC.moqueca103='+80 de fome, +25 de sede, +20 de vida e +30 de energia.';
IT.escama103='Escama lendária';CAT.escama103=1;DESC.escama103='De um peixe lendário. Vira troféu em Construir e decorar.';
IT.amu_pesca103='Amuleto das Águas';CAT.amu_pesca103=6;DESC.amu_pesca103='Na mochila: os peixes mordem mais rápido e a linha aguenta mais.';
CAT.vara103=3;DESC.vara103='Equipe e fique de frente para a água. Segure OK para lançar.';
TOOLS.push('vara103');REC.push(['vara103',{madeira:4,fibra:4}]);MAXD.vara103=60;FIX.vara103={madeira:1,fibra:2};
AGRO100.FOGAO.unshift(['grelhado103',{file103:1}],['moqueca103',{file103:2,cebola:1,agua:1}]);
var COME={file103:[8,0,0,0],grelhado103:[45,0,0,10],moqueca103:[80,25,30,20]};
var us=useSlot;useSlot=function(i){var s=P.inv[i],c=s&&COME[s.id];if(F_&&(!s||TOOLS.indexOf(s.id)>=0))cancelar();if(!c)return us(i);if(P.food>=100&&!(c[1]&&P.water<100)&&!(c[2]&&P.en<95)&&!(c[3]&&P.hp<100))return toast('Você não precisa disso agora');
P.food=Math.min(100,P.food+c[0]);P.water=Math.min(100,P.water+c[1]);P.en=Math.min(100,P.en+c[2]);P.hp=Math.min(100,P.hp+c[3]);var n=IT[s.id];take(s.id,1);toast('Comeu: '+n);beep(520,.1)};
BUILD.pier103=['Píer de madeira',{madeira:2}];
var inf=window.INFO;window.INFO=function(k){return k==='pier103'?'Vai sobre a água, a partir da margem ou de outro píer. Dá para andar e pescar em cima.':inf(k)};
function S(){return P.pesca||(P.pesca={c:[],a:{},i:{minhoca:6},sel:'minhoca',p:{},pr:{},n:0})}
function nv(){return NT99('vara103')}
function total(){return IDS.filter(function(k){return S().a[k]}).length}

/* ---------- desenho dos peixes: 64x40, olhando para a direita ---------- */
var DP={
lambari:{c:['#e8f4ff','#a8c0d4','#6a849c'],b:'#ffffff',n:'#ff8a5a',r:[15,6],ca:'f',pa:'linha',pc:'#5a7a98'},
tilapia:{c:['#c8b8c0','#8a7886','#584a58'],b:'#e8d8d0',n:'#c86a5a',r:[18,11],ca:'r',pa:'faixa',pc:'#6a5a68',es:1},
carpa:{c:['#e8b868','#b8802e','#7a4e1a'],b:'#f8e0a8',n:'#c8642a',r:[20,10],ca:'f',pa:'escama',pc:'#8f5f20',bi:1},
traira:{c:['#a89868','#6e6238','#423a20'],b:'#e0d4a8',n:'#5a5030',r:[21,8],ca:'r',pa:'ponto',pc:'#3a3018',de:1},
tucunare:{c:['#f0e068','#b8a82a','#6e7420'],b:'#fff0b8',n:'#ff7a3a',r:[20,11],ca:'r',pa:'faixa3',pc:'#2e3a1a',ol:'#ff4a2a',es:1,oc:1},
carpalua:{c:['#ffffff','#b8ccff','#6a7ad8'],b:'#f4f0ff',n:'#a890ff',r:[20,10],ca:'v',pa:'escama',pc:'#8a9af0',bi:1,br:'#b8c8ff'},
pirarucu:{c:['#8a9a78','#54664a','#2e3c2e'],b:'#c8b898',n:'#8a2e2a',r:[25,9],ca:'r',pa:'escamao',pc:'#c8382e',ve:1,ol:'#ffd23f'},
piau:{c:['#e0dcc0','#aaa27e','#6e6848'],b:'#fff6d8',n:'#e0a83a',r:[18,8],ca:'f',pa:'tres',pc:'#2e2a1c'},
bagre:{c:['#98a0a8','#5e6872','#363e48'],b:'#d8d4c8',n:'#4a545e',r:[20,8],ca:'f',pa:null,bi:2},
pintado:{c:['#d8dce0','#98a0a8','#5a626c'],b:'#f4f0e8',n:'#8a929a',r:[23,7],ca:'f',pa:'ponto',pc:'#22262c',bi:2},
enguia:{c:['#8a7868','#56463c','#2c221e'],b:'#f0a04a',n:'#40342c',r:[26,5],ca:'e',pa:'raio',pc:'#ffe85a',br:'#ffe85a'},
dourado:{c:['#fff08a','#f0b020','#a86a10'],b:'#fff8d0',n:'#e0601e',r:[21,10],ca:'f',pa:'risco',pc:'#c8801a',de:1},
jau:{c:['#a88a5e','#6a5030','#3a2a18'],b:'#d8c090',n:'#4e3a22',r:[25,11],ca:'f',pa:'ponto',pc:'#33240f',bi:2,ve:1,ol:'#8fe0ff'},
truta:{c:['#c8d8a8','#8a9a62','#566238'],b:'#fff0d8',n:'#c8844a',r:[18,7],ca:'f',pa:'truta',pc:'#e0485a'},
salmao:{c:['#ff9a8a','#d8524a','#8a2a30'],b:'#f8d8c8',n:'#5a7a4a',r:[21,8],ca:'f',pa:'ponto',pc:'#6a1e26',ga:1},
gelo:{c:['#f4feff','#b0ecff','#62b8e0'],b:'#ffffff',n:'#8ae0ff',r:[18,7],ca:'v',pa:'osso',pc:'#4a9ac8',br:'#a8ecff'},
boreal:{c:['#b8ffe8','#3ac0a8','#1e5a88'],b:'#f0fff8',n:'#b06aff',r:[25,10],ca:'v',pa:'aurora',pc:'#c88aff',ga:1,ve:1,br:'#8affd8',ol:'#ffe98a'},
cego:{c:['#ffe8e4','#f0c0bc','#b88488'],b:'#fff6f2',n:'#ffaab0',r:[15,6],ca:'r',pa:null,ol:0},
lanterna:{c:['#5a6a98','#323e6a','#1a2244'],b:'#4a5a8a',n:'#28345e',r:[17,12],ca:'r',pa:null,la:1,de:1,oc:0,ol:'#8affd8',br:'#8affd8'},
brasa:{c:['#ffb04a','#d8421a','#5a1410'],b:'#ffe08a',n:'#ff7a1a',r:[18,9],ca:'v',pa:'racha',pc:'#ffe98a',es:1,ol:'#ffffff',br:'#ff8a2a'}};
function peixe(id,f){f=f||0;return memo('px'+id+f,function(){var d=DP[id];return pix(70,40,function(E,R,L,p){var rx=d.r[0],ry=d.r[1],cx=38,cy=21,s=f?2:-1,n,c=d.c,N3=[clara(d.n),d.n,c[2]],xr=cx-rx;
function vela(x,y,w,h,v){for(var a=0;a<w;a++){var q=a/w,hh=h*(q<.35?.35+q*1.86:1-(q-.35)*1.05);L(a%3===2?N3[2]:N3[q<.45?0:1],x-a,y,x-a-hh*.55,y-v*hh,1)}}
function dentro(x,y){return Math.pow((x-cx)/rx,2)+Math.pow((y-cy)/ry,2)<.86}
/* cauda */if(d.ca==='e'){curva(E,[[cx+2,cy],[cx-6,cy+3],[cx-15,cy+1],[cx-23,cy-5-s],[cx-31,cy-4+s*2]],ry,1.2,c)}
else{curva(E,[[xr+5,cy],[xr-3,cy]],ry*.55,2.6,c);var a=d.ca==='v'?11:d.ca==='f'?8:6,t=d.ca==='r'?4.2:2.8;if(d.ca==='r')E(xr-5,cy+s*.5,5,7,N3);else{curva(E,[[xr-2,cy],[xr-7,cy-a*.7+s],[xr-10,cy-a+s]],t,1,N3);curva(E,[[xr-2,cy],[xr-7,cy+a*.7+s],[xr-10,cy+a+s]],t,1,N3)}for(n=0;n<3;n++)L(c[2],xr-3,cy,xr-8,cy-4+n*4+s,1)}
/* nadadeiras de cima e de baixo */if(d.ca==='e'){curva(E,[[cx+10,cy+ry],[cx-6,cy+ry+3],[cx-15,cy+ry+1],[cx-24,cy]],2,1,N3)}
else if(d.es){for(n=0;n<8;n++)curva(E,[[cx-9+n*2.4,cy-ry+2],[cx-11+n*2.4,cy-ry-6+Math.abs(n-5)*.6]],1.3,.8,N3)}
else{vela(cx+6,cy-ry+2,13,d.ve?9:7,1);if(d.ve)for(n=0;n<4;n++)curva(E,[[cx-8-n*2.6,cy-ry+3+n*.6],[cx-11-n*2.6,cy-ry-3+n]],1.5,.7,N3)}
if(d.ca!=='e'){vela(cx-rx*.35,cy+ry-2,7,5,-1);vela(cx+rx*.35,cy+ry-2,6,5,-1)}
/* corpo */if(d.ca==='e'){curva(E,[[cx-6,cy+3],[cx+4,cy],[cx+14,cy-1],[cx+22,cy]],ry,ry+1,c);curva(E,[[cx+3,cy+4],[cx+12,cy+3],[cx+22,cy+3]],1.4,1.8,[d.b,d.b,d.b])}else{E(cx,cy,rx,ry,c);E(cx+rx*.55,cy,rx*.5,ry*.82,c);E(cx+1,cy+ry*.55,rx*.72,ry*.34,[d.b,d.b,d.b])}
/* padrão */var q=d.pc,x,y,h;if(d.pa==='linha'){L(q,cx-rx+4,cy,cx+rx-8,cy-1,1);R('#fff',cx-6,cy-3,8,1)}
if(d.pa==='faixa'||d.pa==='faixa3'){var m=d.pa==='faixa3'?3:5;for(n=0;n<m;n++){x=cx-rx*.62+n*rx*(m===3?.48:.28);for(y=cy-ry;y<cy+ry*(m===3?.35:.2);y++)for(h=0;h<(m===3?3:2);h++)if(dentro(x+h,y))p(x+h,y,q)}}
if(d.pa==='escama')for(y=-ry+3;y<ry*.5;y+=3)for(x=-rx+5;x<rx*.45;x+=4)if(dentro(cx+x+(y/3&1)*2,cy+y)){p(cx+x+(y/3&1)*2,cy+y,q);p(cx+x+1+(y/3&1)*2,cy+y+1,q)}
if(d.pa==='escamao')for(y=-ry+2;y<ry;y+=3)for(x=-rx+3;x<rx*.45;x+=4)if(dentro(cx+x,cy+y)){R(c[2],cx+x,cy+y,1,2);if(x<-2)R(q,cx+x+1,cy+y+1,2,1)}
if(d.pa==='ponto'||d.pa==='truta')for(n=0;n<(rx>22?34:22);n++){h=hsh(n*5+id.length,n*11+3);x=cx-rx+4+h%(rx*1.45|0);y=cy-ry+1+(h>>7)%(ry*1.25|0);if(dentro(x,y)){p(x,y,d.pa==='truta'&&n%3?'#3a3a24':q);if(rx>21)p(x+1,y,q)}}
if(d.pa==='truta')L('#f08a9a',cx-rx+5,cy+1,cx+rx-9,cy,1);
if(d.pa==='tres')[-9,-1,7].forEach(function(x){E(cx+x,cy-1,1.9,1.9,q)});
if(d.pa==='risco')for(y=-5;y<5;y+=2)L(q,cx-rx+6,cy+y,cx+rx*.35,cy+y,1);
if(d.pa==='raio'){[[-22,-4],[-10,2],[2,-1]].forEach(function(a){L(q,cx+a[0],cy+a[1]-2,cx+a[0]+3,cy+a[1],1);L(q,cx+a[0]+3,cy+a[1],cx+a[0]+1,cy+a[1]+1,1);L(q,cx+a[0]+1,cy+a[1]+1,cx+a[0]+5,cy+a[1]+3,1)})}
if(d.pa==='osso'){L(q,cx-rx+4,cy,cx+rx*.4,cy,1);for(n=0;n<6;n++)L(q,cx-rx*.6+n*4,cy-3,cx-rx*.6+n*4-1,cy+3,1)}
if(d.pa==='aurora'){for(x=-rx+4;x<rx*.5;x++){y=Math.sin(x*.42)*2.4;p(cx+x,cy-3+y,q);p(cx+x,cy-2+y,'#8affd8');p(cx+x,cy+1+y*.6,'#ffe98a')}}
if(d.pa==='racha')[[-12,-3,-7,1],[-7,1,-9,5],[-3,-6,0,-1],[0,-1,-2,4],[5,-5,6,0]].forEach(function(a){L('#ff7a1a',cx+a[0],cy+a[1],cx+a[2],cy+a[3],2);L(q,cx+a[0],cy+a[1],cx+a[2],cy+a[3],1)});
if(d.oc){E(xr+4,cy,2.6,2.6,'#ffe98a');E(xr+4,cy,1.5,1.5,'#1a1a14')}
/* cabeça */var ex=cx+rx*.66+(d.ca==='e'?3:0),ey=cy-ry*.28;if(d.ca!=='e'){for(y=-ry*.62;y<ry*.6;y++)p(cx+rx*.42+Math.cos(y/ry*1.5)*2,cy+y,c[2])}if(d.ga){curva(E,[[cx+rx-3,cy+2],[cx+rx+3,cy+1]],2.6,1.2,c);p(cx+rx+4,cy,c[2])}
if(d.ol===0){p(ex,ey,c[2]);p(ex+1,ey,c[2])}else{E(ex,ey,2.6,2.6,d.ol||'#ffffff');R('#0c0c14',ex-.5,ey-.5,2,2);p(ex-.5,ey-1,'#fff')}
L(c[2],cx+rx-5,cy+ry*.32,cx+rx-1,cy+ry*.18,1);if(d.de)for(n=0;n<3;n++)p(cx+rx-5+n*2,cy+ry*.32-1,'#fff');
curva(E,[[cx+rx*.2,cy+ry*.3],[cx+rx*.2-5,cy+ry*.3+3+s*.6]],2,1,N3);
if(d.bi){L(c[2],cx+rx-2,cy+3,cx+rx+2,cy+7+s,1);L(c[2],cx+rx-4,cy+4,cx+rx-3,cy+9+s,1);if(d.bi>1)L(c[2],cx+rx-1,cy-1,cx+rx+6,cy-5+s,1)}
if(d.la){curva(E,[[cx+6,cy-ry+1],[cx+14,cy-ry-7],[cx+22,cy-ry-1]],1.2,.8,c);E(cx+23,cy-ry+1,3,3,['#ffffff','#b8ffe8','#5ae0b8'])}},'#14161e')})}
function clara(c){var v=parseInt(c.slice(1),16),r=[v>>16,v>>8&255,v&255].map(function(x){return Math.min(255,x+(255-x)*.4|0)});return'rgb('+r+')'}
/* silhueta para quem ainda não foi pescado */
function sombraP(id){return memo('ps'+id,function(){var a=peixe(id),c=document.createElement('canvas'),g;c.width=a.width;c.height=a.height;g=c.getContext('2d');g.drawImage(a,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#26344c';g.fillRect(0,0,c.width,c.height);return c})}
/* coisas que não são peixes */
var LX={bota:['Bota velha',function(E,R){R('#6a4a30',8,3,8,14);R('#8a6444',8,3,3,14);E(18,19,10,5,['#8a6444','#6a4a30','#42301e']);R('#2c2018',8,22,20,2);R('#d8c090',9,6,5,1);R('#d8c090',9,9,5,1);R('#5a9a4a',16,13,3,3)}],
lata:['Lata enferrujada',function(E,R){R('#9a8a80',8,6,16,18);R('#c8bcb0',8,6,4,18);R('#a8542a',14,12,10,7);R('#7a3a1e',18,15,6,6);E(16,6,8,2.5,['#d8d0c8','#9a8a80','#6a5c54']);E(16,24,8,2,'#6a5c54')}],
garrafa:['Garrafa com mensagem',function(E,R){R('#7a4a2a',13,1,6,4);R('#8ad0b8',13,5,6,6);E(16,19,8,9,['#c8f4e4','#7ac0a8','#3e7a6a']);R('#f4ead0',12,14,8,9);R('#8a7a5a',13,16,6,1);R('#8a7a5a',13,18,5,1);R('#8a7a5a',13,20,6,1);R('#fff',10,14,1,7)}],
tesouro:['Baú afundado',function(E,R){R('#7a4a2a',3,10,26,16);R('#a8713f',3,10,26,3);E(16,10,13,6,['#c48d55','#8a5a30','#5a381c']);R('#3a2414',3,13,26,2);R('#e0a82e',13,11,6,8);R('#fff0a8',14,12,2,3);R('#e0a82e',3,10,3,16);R('#e0a82e',26,10,3,16);R('#5a9a4a',5,23,5,4);R('#5a9a4a',22,21,3,6)}]};
function arteDe(id,f){return F[id]?peixe(id,f):memo('lx'+id,function(){return pix(32,28,LX[id][1],'#14161e')})}
/* iscas 20x20 */
var ICI={minhoca:function(E){curva(E,[[4,14],[7,8],[11,13],[14,6],[17,9]],2.2,1.6,['#ffb0a0','#e07868','#9a4440']);E(11,12.6,2.4,2.4,['#ffd0c0','#f09a88','#b86058'])},massa:function(E,R){E(10,11,6.5,6,['#fff0c8','#e8c888','#b08a4a']);R('#b08a4a',7,9,2,1);R('#b08a4a',11,12,2,1);R('#fff',7,7,3,1)},
brilho:function(E,R,L){E(9,10,6,4,['#ffffff','#8fe0ff','#3a8ad0']);R('#ff5a7a',5,10,8,1);E(5.5,9,1.4,1.4,'#102030');L('#c8d0d8',15,10,17,13,1);L('#c8d0d8',17,13,15,16,1);L('#c8d0d8',15,16,13,14,1);R('#fff',9,7,2,1)},nobre:function(E,R,L){E(10,9,6,5,['#fff6b0','#ffc928','#b87a0e']);R('#d0284a',8,8,4,3);R('#ff8aa0',8,8,2,1);L('#fff0a8',10,14,10,17,1);L('#fff0a8',10,17,6,16,1);L('#c8782a',4,5,2,2,1);L('#c8782a',5,4,5,1,1)}};
function icIsca(k,x,y,s){var z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(memo('ic'+k,function(){return pix(20,20,ICI[k])}),x,y,s,s);X.imageSmoothingEnabled=z}
var CV=['','#d09a5e','#dfe9f2','#5f97e6','#3fe0f0','#ffc928'];
var ICO={file103:function(E,R,L){E(10,11,7.5,4.6,['#ffd0b8','#f09a80','#b85a4a']);for(var n=0;n<4;n++)L('#fff0e4',5+n*3,8,7+n*3,14,1);L('#8fa8b8',3,13,16,15,1)},grelhado103:function(E,R,L){E(10,15,8.5,3.4,['#fff4e0','#d9d2c5','#a79d8d']);E(10,11,7,4,['#f0b05a','#b8702a','#6e3c14']);R('#b8702a',2,9,3,5);for(var n=0;n<3;n++)L('#4a2408',7+n*3,8,9+n*3,13,1);R('#6cb444',13,14,3,1);R('#fff',5,10,1,1)},
moqueca103:function(E,R){E(10,13,8.5,5,['#8a5a3a','#5e3820','#341c0e']);E(10,10,7.5,3,['#ffc86a','#f08a2a','#c05a14']);R('#fff0e0',6,9,4,2);R('#5fb83a',12,9,2,1);R('#e03c3c',9,11,2,1);R('#fff',8,3,1,3);R('#fff',12,2,1,4)},escama103:function(E,R,L){E(10,9,7,7,['#fff6b0','#ffc928','#b87a0e']);for(var n=0;n<5;n++)L('#fff8d8',10,16,4+n*3,5,1);E(10,15,3,3,['#8affd8','#3ac0a8','#1e5a88'])},
amu_pesca103:function(E,R,L){L('#e0a82e',5,1,10,8,1);L('#e0a82e',15,1,10,8,1);E(10,12,5.5,5.5,['#e0f8ff','#4ab0e8','#1e5a9a']);E(9,12,3,1.8,['#fff','#ffe98a','#e0a030']);R('#e0a030',12,11,2,3);R('#102030',7,11,1,1)}};
var NAMAO=0,ic=icon;icon=function(id,x,y,s){if(id==='vara103'){var n=P?nv():1,z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(memo('va'+n,function(){return pix(20,20,function(E,R,L){L('#5e3c20',2,18,7,13,3);L(CV[n],6,14,17,2,1);L(CV[n],6,13,16,2,1);E(7,14,2.2,2.2,['#dfe6ee','#8f9aa6','#525b66']);L('#e8f4ff',17,2,17,12,1);L('#c8d0d8',17,12,15,14,1);R('#ff5a4a',16,8,3,2)})}),x,y,s,s);X.imageSmoothingEnabled=z;if(P&&P.dur&&!NAMAO){var f=(P.dur[id]===undefined?60:P.dur[id])/60;box(x,y+s-6,s,6,'#000');box(x,y+s-6,s*f,6,f>.5?'#8ac850':f>.2?'#e0a040':'#e0504a')}return}
if(!ICO[id])return ic(id,x,y,s);z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(memo('i3'+id,function(){return pix(20,20,ICO[id])}),x,y,s,s);X.imageSmoothingEnabled=z};
var th=thumb;thumb=function(k,x,y,w){if(k!=='pier103')return th(k,x,y,w);var g=w/64;box(x,y+w*.3,w,w*.62,'#2f6f9c');for(var n=0;n<5;n++)box(x+n*w/5+1,y+w*.34,w/5-2,w*.44,n%2?'#9a6b3f':'#b07c49');box(x,y+w*.34,w,5*g,'#5e3d22');box(x,y+w*.74,w,5*g,'#5e3d22');[.06,.84].forEach(function(a){box(x+w*a,y+w*.22,w*.1,w*.22,'#3a2616');box(x+w*a,y+w*.7,w*.1,w*.26,'#3a2616')})};

/* ---------- água, píer e barco ---------- */
function pier(i){return !P.cv&&P.pesca&&P.pesca.p[i]}
function agua(i){if(W.g[i]!==1||i<0||i>=N*N)return false;if(P.cv)return P.cv.k<100&&!!(W.liq&&W.liq[i]);return !P.pesca||!P.pesca.p[i]&&!W.o[i]}
function zona(i){if(window.BIO105&&BIO105.em())return BIO105.zona();if(P.cv)return P.cv.k%10===2?'lava':'gruta';var x=i%N,y=i/N|0;return Math.hypot(x-24,y-68)<9.5?'lago':y<22?'serra':'rio'}
function funda(i){for(var b=-3;b<4;b++)for(var a=-3;a<4;a++)if(a*a+b*b<10&&W.g[i+b*N+a]!==1)return false;return true}
var REMO=0,bl=blocked;blocked=function(x,y,sp){var i=Math.floor(y/T)*N+Math.floor(x/T);if(REMO)return !agua(i);if(W.g[i]===1&&pier(i)){var o=W.o[i];return !!(o&&SOLID[o.t]&&!o.open)}return bl(x,y,sp)};
var pa=passa;passa=function(j){if(W.g[j]===1&&pier(j)){var o=W.o[j];return !(o&&SOLID[o.t]&&!o.open)}return pa(j)};
var mb=moveBody;moveBody=function(b,dx,dy){if(b!==P||!P.remo||P.cv)return mb(b,dx,dy);REMO=1;try{mb(b,dx*.8,dy*.8)}finally{REMO=0}};
function criar(){var s=S();if(s.v)return;s.v=1;var ok=function(i){var o=W.o[i];return W.g[i]!==1&&W.g[i]!==2&&(!o||/^(arvore|pedra|arbusto)$/.test(o.t))&&!(P.floor&&P.floor[i])};
/* píer do lago: na margem leste, na linha livre mais perto do meio */
[0,1,-1,2,-2,3,-3].some(function(d){var y=68+d,x=40;while(x>20&&W.g[y*N+x]!==1)x--;if(x<26||x>34)return false;for(var a=1;a<4;a++)if(!ok(y*N+x+a)||!ok((y-1)*N+x+a))return false;for(a=0;a<8;a++)for(var b=-1;b<2;b++)if(a>3&&(W.g[(y+b)*N+x-a]!==1||W.o[(y+b)*N+x-a]))return false;
for(a=1;a<4;a++)for(b=-1;b<1;b++)if(W.o[(y+b)*N+x+a])setObj((y+b)*N+x+a,null);for(a=0;a<7;a++)s.p[y*N+x-a]=1;for(b=-1;b<2;b++)for(a=6;a<8;a++)s.p[(y+b)*N+x-a]=1;
s.ca=y*N+x-6;s.b={x:(x-4+.5)*T,y:(y+1.35)*T};s.mu=(y-1)*N+x+2;setObj(s.mu,{t:'mural103'});return true})}
SOLID.mural103=1;USO.mural103=0;
var mg=migrate;migrate=function(){mg();S();if(!P.cv)criar()};
var sp=startPlay;startPlay=function(){F_=null;CENA=null;PT=[];var x=P.x,y=P.y,i=P.cv?-1:tileOf(P);sp();F_=null;if(P.cv){P.remo=0;return}if(P.pesca&&(P.pesca.p[i]||P.remo&&W.g[i]===1)){P.x=x;P.y=y}else P.remo=0};
function podeBarco(){var b=P.pesca&&P.pesca.b;if(!b||P.cv||P.remo||P.sit!=null)return false;var dx=b.x-P.x,dy=b.y-P.y;return Math.hypot(dx,dy)<112&&dx*P.dx+dy*P.dy>18}
function entrarB(){var b=S().b;P.x=b.x;P.y=b.y;P.remo=1;if(!agua(tileOf(P))){P.y+=20}beep(180,.15,'triangle',.1);respinga(P.x,P.y,8);toast('Reme com a direção. Pesque em qualquer lugar!');held={};running=false}
function terra(){var i=front(),x=(i%N+.5)*T,y=((i/N|0)+.5)*T;return passa(i)&&!bl2(x,y)?[x,y]:null}
function bl2(x,y){return[[-20,-20],[20,-20],[-20,20],[20,20]].some(function(c){return blocked(x+c[0],y+c[1],1)})}
function sairB(){var t=terra();if(!t)return false;S().b={x:P.x,y:P.y};P.remo=0;P.x=t[0];P.y=t[1];beep(150,.12,'triangle',.1);return true}
/* construir e desmontar o píer */
function ladoOk(i){return[1,-1,N,-N].some(function(d){return pier(i+d)||passa(i+d)&&W.g[i+d]!==1})}
var cp=canPlace;canPlace=function(){var i=front();if(placing==='pier103')return !P.cv&&!P.remo&&agua(i)&&!(S().b&&tileOf(S().b)===i)&&i%N>1&&i%N<N-2&&i>2*N&&i<N*(N-2)&&ladoOk(i);if(placing==='demolir'&&!P.cv&&pier(i)===2&&!W.o[i])return ![P].concat(P.npc||[],P.an||[],wild).some(function(e){return e&&tileOf(e)===i});return cp()};
var pl=place;place=function(){var i=front(),k=placing;if(k==='pier103'){if(!canPlace())return toast(P.cv?'O píer fica ao ar livre':agua(i)?'Comece pela margem ou por outro píer':'O píer vai sobre a água');if(!canPay(BUILD[k][1])){placing=null;return toast('Faltam materiais')}pay(BUILD[k][1]);S().p[i]=2;P.stats.c_pier103=(P.stats.c_pier103||0)+1;act(5);beep(300,.15,'square');respinga((i%N+.5)*T,((i/N|0)+.5)*T,10);return toast('Píer construído')}
if(k==='demolir'&&!P.cv&&pier(i)&&!W.o[i]){if(pier(i)!==2)return toast('Este píer é da vila');if(!canPlace())return toast('Tem alguém em cima');delete S().p[i];recebe('madeira',1);beep(300,.15,'square');respinga((i%N+.5)*T,((i/N|0)+.5)*T,10);return toast('Demolido')}pl()};

/* ---------- pontos de pesca: cardumes que aparecem e somem ---------- */
var PT=[],tPT=0,AG=[];
function respinga(x,y,n){for(var k=0;k<n;k++)parts.push({x:x+Math.random()*24-12,y:y+Math.random()*10-5,vx:Math.random()*130-65,vy:-60-Math.random()*130,l:.35+Math.random()*.2,c:Math.random()<.5?'#e8f8ff':'#8fd0f0'});AG.push({x:x,y:y,t:0})}
function pontosDe(dt){AG=AG.filter(function(a){return(a.t+=dt)<.9});PT=PT.filter(function(p){p.t-=dt;if(p.t<0)return false;if((p.pu-=dt)<0){p.pu=5+Math.random()*9;p.sa=0}if(p.sa!=null&&(p.sa+=dt)>.9){p.sa=null;if(Math.hypot(p.x-P.x,p.y-P.y)<700)respinga(p.x+24,p.y,5)}return Math.hypot(p.x-P.x,p.y-P.y)<30*T});
if((tPT-=dt)>0)return;tPT=1.5;if(PT.length>=(P.cv?1:4))return;for(var k=0;k<24;k++){var x=(P.x/T|0)+(Math.random()*26-13|0),y=(P.y/T|0)+(Math.random()*20-10|0),i=y*N+x;if(x<2||y<2||x>N-3||y>N-3||!agua(i)||PT.some(function(p){return Math.hypot(p.x/T-x,p.y/T-y)<5}))continue;PT.push({x:(x+.5)*T,y:(y+.5)*T,t:60+Math.random()*90,pu:2+Math.random()*6,sa:null,s:Math.random()*6});return}}
function noPonto(x,y){return PT.some(function(p){return Math.hypot(p.x-x,p.y-y)<1.35*T})}

/* ---------- a pescaria ---------- */
var F_=null,CENA=null,FX=null;/* F_: {m carga|voo|boia|luta, ...}; CENA: salto e cartão; FX: faixa curta */
function hora(h){var m=G.time%1440;return !h||(h==='d'?m>=360&&m<1110:h==='n'?m>=1110||m<330:h==='m'?m>=270&&m<600:m>=960&&m<1200)}
function serve(id,z,fu){var f=F[id];return f.z.indexOf(z)>=0&&hora(f.h)&&(!f.e||P.cv||f.e.indexOf(season())>=0)&&(!f.w||f.w.indexOf(P.wx.k)>=0)&&(!f.fundo||fu)&&(!f.nv||nv()>=f.nv)}
function isca(){var s=S();return s.sel&&s.i[s.sel]>0?s.sel:null}
function sorteia(x,y){var i=(y/T|0)*N+(x/T|0),z=zona(i),fu=!P.cv&&funda(i),b=isca(),pt=noPonto(x,y),lx=z==='lava'?0:pt?.05:.1,r=Math.random();
if(r<lx)return r<lx*(pt?.7:.22)?'tesouro':['bota','lata','garrafa'][Math.random()*3|0];
var w=b?IS[b].w:[1,.5,.15,0],tot=0,l=IDS.filter(function(k){return serve(k,z,fu)}).map(function(k){var f=F[k],p=[60,30,10,26][f.r]*w[f.r]*(f.r>1?(1+.25*(nv()-1))*(pt?1.8:1):f.r&&pt?1.4:1);if(b==='massa'&&/tilapia|carpa$/.test(k))p*=1.8;tot+=p;return[k,p]});
if(!l.length||!tot)return z==='lava'?null:'lata';r=Math.random()*tot;for(var n=0;n<l.length;n++)if((r-=l[n][1])<0)return l[n][0];return l[0][0]}
function tamanho(id){var c=F[id].cm,q=Math.pow(Math.random(),1.5);return Math.round((c[0]+(c[1]-c[0])*q)*10)/10}
function peso(id,cm){var k=DP[id].r[1]/DP[id].r[0];return cm*cm*cm*.0000225*(k/.45)}
function kg(v){return v<1?Math.max(1,Math.round(v*1000))+' g':String(Math.round(v*10)/10).replace('.',',')+' kg'}
function frenteAgua(){for(var d=36;d<=150;d+=16){var i=Math.floor((P.y+P.dy*d)/T)*N+Math.floor((P.x+P.dx*d)/T);if(agua(i))return d;if(d>52&&!passa(i)&&!pier(i))return 0}return 0}
function podePescar(){if(P.eq!=='vara103'||placing||UI||mapOpen||P.sit!=null||P.hp<=0||LEND102.lt()||SL||P.cv&&P.cv.k>=100)return false;if(podeBarco())return false;if(!frenteAgua())return false;if(agua(front()))return true;if(P.remo)return !terra();var o=W.o[mira()];return !o||!(o.t in USO)&&o.t!=='casa'}
function cancelar(m){if(!F_)return;F_=null;if(m)toast(m)}
function ponta(){var d=dirOf(P.dx,P.dy),l=F_&&F_.m==='luta',t=l?F_.T/100:0,q=F_&&F_.m==='carga'?-1:0,tr=l&&F_.T>78?Math.sin(clock*70)*2.5:0;if(q)return[P.x+[30,24,34,-34][d],P.y-[74,70,82,82][d]];return[P.x+[30,22,-64,64][d]+(d>1?(d===2?-1:1)*t*6:0)+tr,P.y+[-8,-92,-58,-58][d]+t*(d===1?10:22)+tr]}
function comeca(){if(!frenteAgua())return;F_={m:'carga',t:0,solta:0};held={};running=false;beep(260,.05,'triangle',.06)}
function forca(){var q=F_.t*1.15%2;return q>1?2-q:q}
function lanca(){var f=forca(),q=(1.3+f*(3.4+.45*nv()))*T,a=frenteAgua(),d=Math.max(a+14,q),x,y,ok=0;for(;d>=a;d-=10){x=P.x+P.dx*d;y=P.y+P.dy*d+(P.dy?0:6);if(agua((y/T|0)*N+(x/T|0))){ok=1;break}}if(!ok)return cancelar('Chegue mais perto da água');
var p=ponta();act(3);F_={m:'voo',t:0,x0:p[0],y0:p[1],x:x,y:y,f:f};P.en=Math.max(0,P.en-1);beep(620,.16,'triangle',.07);beep(900,.1,'sine',.04)}
function espera(){var b=isca(),s=(b==='massa'?2.4:b?3.6:6)+Math.random()*(b?4.4:6);if(noPonto(F_.x,F_.y))s*=.45;if(P.wx.k==='chuva'||P.wx.k==='temp')s*=.75;if(count('amu_pesca103'))s*=.7;F_.ag=s;F_.be=[];for(var n=1+Math.random()*3|0;n>0;n--)F_.be.push(s*(.35+.6*Math.random()));F_.be.sort(function(a,b){return a-b});F_.mor=0;F_.t=0}
function janela(){return 1.15+.06*nv()}
function vib(n){try{if(navigator.vibrate)navigator.vibrate(n)}catch(e){}}
function fisga(){var id=F_.id,b=isca();if(b){S().i[b]--}var lx=!F[id],f=lx?1.2:F[id].f,cm=lx?0:tamanho(id),tm=lx?0:(cm-F[id].cm[0])/(F[id].cm[1]-F[id].cm[0]),D=lx?3.2:5+f*1.15+tm*2;if(!lx)f*=.9+tm*.25;
F_={m:'luta',t:0,id:id,cm:cm,f:f,T:38,d:D,D:D,x:F_.x,y:F_.y,x1:F_.x,y1:F_.y,cor:0,pc:lx?99:1.4+Math.random()*1.2,av:0,zero:0,max:0,la:0,isca:b,n:0};A=true;wearV();respinga(F_.x,F_.y,16);beep(520,.12,'square',.08);beep(780,.2,'triangle',.1);vib(60)}
function wearV(){wear('vara103');if(P.eq!=='vara103')P.eq=null}
var A=false;
function luta(dt){var L=F_,k=1+.18*(nv()-1)+(count('amu_pesca103')?.15:0),f=L.f*Math.max(.62,1-Math.max(0,L.t-30)*.012);/* cansa depois de meio minuto */L.t+=dt;
/* corridas do peixe: avisa (av) e dispara (cor) */
if(L.av>0){L.av-=dt;if(L.av<=0){L.cor=.55+f*.07+Math.random()*.35;L.n++;respinga(L.x,L.y,8);beep(140,.25,'sawtooth',.07);vib(40)}}else if(L.cor>0){L.cor-=dt;if(L.cor<=0)L.pc=Math.max(.9,3-f*.16)+Math.random()*1.3+Math.min(1.2,L.n*.12)}else if((L.pc-=dt)<0)L.av=.45;
var ct=L.cor>0;if(A){L.T+=(ct?34+f*9:20+f*2.2)/k*dt;if(!ct)L.d-=(1.5+.16*nv())*(L.T>=28&&L.T<=80?1:.55)*dt*(L.t<.3?0:1)}else{L.T-=(ct?8:46)*dt}if(ct&&!A){L.T+=f*2.2/k*dt;L.d=Math.min(L.D*1.15,L.d+(.5+f*.13)*dt)}
L.T=Math.max(0,L.T);if(L.T>=100){L.T=100;L.max+=dt;if(L.max>.3)return perdeu('A linha arrebentou! Solte quando ele correr')}else L.max=Math.max(0,L.max-dt);
if(L.T<=4&&L.t>1){L.zero+=dt;if(L.zero>1.7)return perdeu('O peixe se soltou: a linha ficou frouxa')}else L.zero=Math.max(0,L.zero-dt*2);
/* onde ele aparece na água */var a=frenteAgua(),q=Math.max(0,Math.min(1.12,L.d/L.D)),R_=Math.hypot(L.x1-P.x,L.y1-P.y)-a,z=a+10+R_*q,sw=Math.sin(clock*(ct?7:2.2)+L.D)*(ct?34:16)*Math.min(1,q+.2),x=P.x+P.dx*z+(P.dy?sw:0),y=P.y+P.dy*z+(P.dx?sw*.7:0);if(agua((y/T|0)*N+(x/T|0))){L.fx=x-L.x;L.x+=(x-L.x)*Math.min(1,dt*9);L.y+=(y-L.y)*Math.min(1,dt*9)}
if((L.la-=dt)<0){L.la=ct?.12:.5;AG.push({x:L.x,y:L.y,t:.2});if(ct)respinga(L.x,L.y,3);if(A&&!ct)beep(300+L.T*3,.03,'square',.025)}
P.en=Math.max(0,P.en-.5*dt);if(L.d<=0)pegou()}
function perdeu(m){var b=F_&&F_.T>=100;respinga(F_.x,F_.y,12);F_=null;A=false;toast(m);beep(b?900:220,.1,'square',.08);beep(b?300:160,.35,'sawtooth',.07);vib(120)}
function pegou(){var L=F_,id=L.id;F_=null;A=false;respinga(L.x,L.y,20);beep(660,.1,'triangle',.1);setTimeout(function(){beep(880,.12,'triangle',.1)},110);setTimeout(function(){beep(1180,.25,'triangle',.1)},220);P.stats.pesca=(P.stats.pesca||0)+1;
var r={id:id,cm:L.cm,x0:L.x,y0:L.y,t:0};if(F[id]){var s=S(),a=s.a[id],f=F[id];r.novo=!a;r.rec=!!a&&L.cm>a.cm;a=s.a[id]||(s.a[id]={n:0,cm:0,d:day()});a.n++;a.cm=Math.max(a.cm,L.cm);s.n++;if(s.c.length<LIM)s.c.push({s:id,cm:L.cm});else{recebe('file103',f.q);r.cheio=1}
if(f.r===3){recebe('escama103',1);if(r.novo)recebe('nucleo98',1);r.leg=1}}
else{r.novo=0;if(id==='lata'){recebe('ferro',1);r.g='+1 Ferro'}else if(id==='bota'){recebe('couro',1);r.g='+1 Couro'}else if(id==='garrafa'){var falta=IDS.filter(function(k){return !S().a[k]}),d=falta[Math.random()*falta.length|0];recebe('tecido',1);r.g='+1 Tecido';if(d){r.dica=d;S().di=S().di||{};S().di[d]=1}}else{var g=['rubi98','safira98','ambar98'][Math.random()*3|0];recebe('cristal',2);recebe(g,2);recebe('barra99',2);if(Math.random()<.4){recebe('medalha97',1);r.g2=1}r.g='+2 '+IT[g]+', +2 Cristal, +2 '+IT.barra99+(r.g2?', +1 '+IT.medalha97:'')}}
CENA=r;saveGame(true)}
function fimCena(){var r=CENA;CENA=null;if(r.novo||r.leg||r.id==='tesouro'||r.dica)cartao(r);else FX={r:r,t:0}}

/* ---------- teclas ---------- */
var ps=press;press=function(k){if(!G.playing||UI||mapOpen||SL||P.hp<=0)return ps(k);if(CENA){if(k==='a')CENA.t=Math.max(CENA.t,.75);return}
if(F_){audio();if(k==='a'){if(F_.m==='luta')A=true;else if(F_.m==='boia'){if(F_.mor>0)fisga();else cancelar(F_.bic>0?'Cedo demais! Espere a boia afundar':'Linha recolhida')}return}
if(F_.m==='luta'){if(k==='back'||k==='b')perdeu('Você cortou a linha');else if(k==='left'||k==='right'||k==='up'||k==='down')held[k]=true;return}
cancelar('Linha recolhida');if(k==='back'||k==='b')return;return ps(k)}
if(k==='a'&&podePescar()){audio();return comeca()}ps(k)};
var re=release;release=function(k){if(k==='a'){A=false;if(F_&&F_.m==='carga')F_.solta=1}re(k)};
addEventListener('blur',function(){A=false});
var vida=100,up=updatePlayer;updatePlayer=function(dt){if(F_&&(UI||P.eq!=='vara103'&&F_.m!=='luta'||P.sit!=null))F_=null;if(CENA||F_){var h=held;held={};up(dt);for(var q in held)h[q]=held[q];held=h;if(ACT.a<3&&!P.cv)ACT.a=0}else up(dt);
if(P.remo&&P.cv)P.remo=0;if(P.remo&&!agua(tileOf(P))){P.remo=0}if(P.remo){S().b={x:P.x,y:P.y};if(held.left||held.right||held.up||held.down){if((rem-=dt)<0){rem=.55;AG.push({x:P.x,y:P.y+18,t:0});beep(190+Math.random()*40,.09,'sine',.03)}}}
if(!P.cv||P.cv.k<100)pontosDe(dt);if(P.hp<vida-1.5&&F_){cancelar('Você foi atacado!')}vida=P.hp;if(FX&&(FX.t+=dt)>3.2)FX=null;
if(CENA){if((CENA.t+=dt)>.8)fimCena();return}if(!F_)return;var L=F_;L.t+=L.m==='luta'?0:dt;
if(L.m==='carga'){if(L.solta&&L.t>.02||L.t>4)lanca()}
else if(L.m==='voo'){if(L.t>.45){L.m='boia';respinga(L.x,L.y,10);beep(330,.12,'sine',.08);beep(200,.18,'sine',.06);espera()}}
else if(L.m==='boia'){if(L.bic>0)L.bic-=dt;if(L.mor>0){L.mor-=dt;if(L.mor<=0){var b=isca();if(b)S().i[b]--;toast(b?'Escapou e levou a isca':'Escapou!');espera()}}
else if(L.be.length&&L.t>L.be[0]){L.be.shift();L.bic=.28;AG.push({x:L.x,y:L.y,t:.3});beep(480,.04,'sine',.05)}
else if(L.t>L.ag){L.id=sorteia(L.x,L.y);if(!L.id){toast('Nada vive aqui com esta vara: evolua para ferro');return F_=null}L.mor=janela();respinga(L.x,L.y,9);beep(880,.09,'square',.08);beep(1180,.16,'square',.07);vib([40,40,80])}}
else if(L.m==='luta')luta(dt)};
var rem=0;
var at=attack;attack=function(){if(F_||CENA||P.remo&&P.eq==='vara103')return;at()};

/* ---------- interação ---------- */
var it=interact;interact=function(){if(placing)return it();if(P.remo){if(terra())return sairB();return it()}if(podeBarco())return entrarB();var i=mira(),o=W.o[i];if(!P.cv&&o&&o.t==='mural103')return tela('peixes');
if(!P.cv&&o&&o.t==='fogueira')return assar();if(o&&o.t==='f_aquario')return aquario(i,o);if(pier(front())&&!o)return toast('Equipe a vara e aponte para a água');
var ar=!P.cv&&o&&o.t==='arbusto';it();if(ar&&!W.o[i]&&Math.random()<.4){S().i.minhoca=(S().i.minhoca||0)+2;toast('Achou 2 minhocas')}};
function assar(){var l=[['grelhado103',{file103:1}],['moqueca103',{file103:2,cebola:1,agua:1}]].map(function(r){return{ico:r[0],label:IT[r[0]]+' ('+cost(r[1])+')',fn:function(){for(var a in r[1])if(count(a)<r[1][a])return toast('Falta: '+IT[a]);if(!give(r[0],1))return;pay(r[1]);toast(IT[r[0]]+': pronto');beep(800,.2)}}});l.push({label:'Fechar',fn:close_});open_('Fogueira',l,'Asse o peixe que você limpou no cesto.',1)}
var pr=prompt_;prompt_=function(){if(placing)return pr();if(F_||CENA)return'';if(podePescar())return'Segure OK: lançar a linha'+(isca()?'':' (sem isca)');if(P.remo)return terra()?'OK: sair do barco':P.eq==='vara103'?'':'Reme até a margem para sair';if(podeBarco())return'OK: entrar no barco';var o=W.o[mira()];if(o&&!P.cv&&o.t==='mural103')return'OK: ver o mural da pesca';if(o&&!P.cv&&o.t==='fogueira')return'OK: assar peixe';if(o&&o.t==='f_aquario')return'OK: cuidar do aquário';return pr()};

/* ---------- desenho no mundo ---------- */
function barcoArte(v){return memo('bar'+v,function(){return v?pix(48,84,function(E,R,L,p){E(24,42,20,38,['#c48d55','#8f5f34','#54341c']);E(24,41,16,33,['#6e4a2a','#54371e','#3a2412']);for(var n=0;n<9;n++)R('#7d5530',9,14+n*7,30,1);[24,46].forEach(function(y){R('#d09a5e',7,y,34,7);R('#7d4f2b',7,y+6,34,1)});E(24,7,4,3,MD);R('#c8483c',20,77,8,2)},'#1e120a')
:pix(104,48,function(E,R,L,p){E(52,25,48,19,['#c48d55','#8f5f34','#54341c']);R('#54341c',20,38,64,4);E(52,21,42,13,['#6e4a2a','#54371e','#3a2412']);for(var n=0;n<9;n++)R('#7d5530',16+n*8,12,1,18);[30,62].forEach(function(x){R('#d09a5e',x,10,8,23);R('#7d4f2b',x+7,10,1,23)});E(6,20,3,4,MD);for(n=0;n<80;n++){var x=12+n;R('#c8483c',x,35+Math.sin(n/80*3.14)*4,1,2)}},'#1e120a')})}
function remoArte(x,y,v,f){var a=Math.sin(f)*.5;X.save();X.lineCap='round';[-1,1].forEach(function(s){X.save();if(v)X.translate(x+s*30,y-10);else X.translate(x-4,y+(s<0?-26:12));X.rotate(v?s*(.9+a*s*.6):(s<0?-2.1:2.1)+a*.7);[['#1e120a',11],['#b07c49',6]].forEach(function(c){X.strokeStyle=c[0];X.lineWidth=c[1];X.beginPath();X.moveTo(-12,0);X.lineTo(v?44*s:46,0);X.stroke()});box(v?(s<0?-58:38):40,-7,20,14,'#1e120a');box(v?(s<0?-56:40):42,-5,16,10,'#d09a5e');X.restore()});X.restore()}
var dj=desenhaJogador;desenhaJogador=function(){var d=dirOf(P.dx,P.dy),L=F_,rm=P.remo&&!P.cv,v=rm&&d<2;
if(rm){var by=P.y+Math.sin(clock*2)*2,mv=held.left||held.right||held.up||held.down,im=barcoArte(v?1:0);X.globalAlpha=.25;X.fillStyle='#0a2a40';X.beginPath();X.ellipse(P.x,P.y+26,v?46:100,v?78:30,0,0,7);X.fill();X.globalAlpha=1;por(im,P.x,by+(v?84:50),2);remoArte(P.x,by+6,v,mv?clock*7:.4);
X.save();X.beginPath();X.rect(P.x-90,P.y-140,180,150);X.clip();P.y-=10;corpo();P.y+=10;X.restore();return fio(d)}
if(!L&&!CENA)return corpo();corpo();fio(d);
function corpo(){var e=P.eq,a=ACT.a;if(L||CENA||rm)P.eq=null;if(rm&&ACT.a<3)ACT.a=0;NAMAO=1;try{dj()}finally{P.eq=e;ACT.a=a;NAMAO=0}}};
function vara(d,p){var hx=P.x+[12,-9,-10,10][d],hy=P.y-[-2,0,0,0][d]-(P.remo?8:0),n=nv(),m=[hx+(p[0]-hx)*.55,hy+(p[1]-hy)*.55-(d===0?4:14)];X.lineCap='round';[['#140c08',9],[CV[n],5]].forEach(function(c){X.strokeStyle=c[0];X.lineWidth=c[1];X.beginPath();X.moveTo(hx,hy);X.quadraticCurveTo(m[0],m[1],p[0],p[1]);X.stroke()});X.strokeStyle='#5e3c20';X.lineWidth=6;X.beginPath();X.moveTo(hx,hy);X.lineTo(hx+(m[0]-hx)*.3,hy+(m[1]-hy)*.3);X.stroke();box(hx-5,hy-1,10,9,'#14161e');box(hx-3,hy+1,6,5,'#c8d0d8');if(d!==1)dedos(hx,hy)}
function linha(p,x,y,folga,c,w){X.strokeStyle=c;X.lineWidth=w||2;X.beginPath();X.moveTo(p[0],p[1]);X.quadraticCurveTo((p[0]+x)/2,(p[1]+y)/2+folga,x,y);X.stroke()}
function boia(x,y,s){X.save();X.beginPath();X.rect(x-20,y-34,40,34+4);X.clip();y+=s;box(x-2,y-24,4,10,'#1a1416');box(x-8,y-16,16,16,'#1a1416');box(x-6,y-14,12,6,'#ff5a4a');box(x-6,y-14,5,3,'#ffa08a');box(x-6,y-8,12,6,'#fff4e8');X.restore()}
function fio(d){var L=F_;if(CENA)return salto();if(!L){if(P.eq==='vara103'&&P.remo)vara(d,ponta());return}var p=ponta();if(L.m==='carga'){vara(d,p);linha(p,p[0]+6,p[1]+26,4,'#eef8ff');boia(p[0]+6,p[1]+48,0);/* força */var f=forca(),x=P.x-54,y=P.y-118;box(x-4,y-4,116,26,'#0b0f18');box(x,y,108,18,'#26344c');box(x,y,108*f,18,f>.85?'#ff8a3a':f>.45?'#ffd23f':'#8fe07a');box(x,y,108*f,5,'rgba(255,255,255,.4)');return}
vara(d,p);if(L.m==='voo'){var q=L.t/.45,x=L.x0+(L.x-L.x0)*q,y=L.y0+(L.y-L.y0)*q-Math.sin(q*3.14)*90;linha(p,x,y-20,10,'#eef8ff');boia(x,y,0);return}
if(L.m==='boia'){var s=Math.sin(clock*2.6)*2+(L.bic>0?8:0)+(L.mor>0?15+Math.sin(clock*40)*3:0);linha(p,L.x,L.y-22+Math.min(14,s),L.mor>0?2:26,'#eef8ff');aneis(L.x,L.y,1);boia(L.x,L.y,s);if(L.mor>0){var b=Math.abs(Math.sin(clock*9))*8;box(P.x-15,P.y-136-b,30,50,'#14161e');box(P.x-12,P.y-133-b,24,44,'#ffd23f');box(P.x-4,P.y-127-b,8,20,'#a01c24');box(P.x-4,P.y-103-b,8,8,'#a01c24')}return}
/* luta */var t=L.T;linha(p,L.x,L.y-4,Math.max(0,24-t*.3),t>80?'#ff6a5a':t<28?'#a8c8ff':'#eef8ff',t>80?3:2);sombraN(L.x,L.y+4,1+(F[L.id]?Math.min(1.5,L.cm/90):.2),(L.fx||P.dx)<0,L.cor>0?14:6);if(L.cor>0){X.globalAlpha=.8;[[-22,6],[18,2],[-4,-8]].forEach(function(a,n){var h=10+Math.sin(clock*30+n*2)*8;box(L.x+a[0],L.y+a[1]-h,7,h,'#e8f8ff')});X.globalAlpha=1}if(L.av>0)texto('!',L.x,L.y-26,44,'#ff6a5a','center')}
function aneis(x,y,n){X.strokeStyle='rgba(232,248,255,.7)';X.lineWidth=2;for(var k=0;k<n;k++){var q=(clock*.6+k*.5)%1;X.globalAlpha=(1-q)*.8;X.beginPath();X.ellipse(x,y+2,10+q*26,4+q*11,0,0,7);X.stroke()}X.globalAlpha=1}
function sombraN(x,y,e,esq,v){X.save();X.translate(x,y);X.scale(esq?-e:e,e*.72);X.globalAlpha=.42;X.fillStyle='#062238';X.beginPath();X.ellipse(0,0,24,9,0,0,7);X.fill();X.beginPath();var s=Math.sin(clock*v)*7;X.moveTo(-18,0);X.lineTo(-36,-9+s);X.lineTo(-32,s);X.lineTo(-36,9+s);X.fill();X.restore()}
function salto(){var r=CENA,q=Math.min(1,r.t/.8),x=r.x0+(P.x-r.x0)*q,y=r.y0+(P.y-60-r.y0)*q-Math.sin(q*3.14)*130,im=arteDe(r.id,(clock*16|0)%2),e=F[r.id]?1.1+Math.min(1.1,r.cm/130):1.6;X.save();X.translate(x,y);X.rotate(Math.sin(q*9)*.5);if(P.x<r.x0)X.scale(-1,1);X.imageSmoothingEnabled=false;X.drawImage(im,-im.width*e/2,-im.height*e/2,im.width*e,im.height*e);X.restore();if(CFG.part&&Math.random()<.6)parts.push({x:x,y:y,vx:Math.random()*40-20,vy:20,l:.4,c:'#cfeeff'})}
DESENHA_CHAO.push(function(list){if(P.cv||!P.pesca||!cam)return;var z=CFG.zoom||1.25,x0=cam.x-90,y0=cam.y-90,x1=cam.x+1920/z+90,y1=cam.y+1080/z+90,s=P.pesca;function ve(x,y){return x>x0&&x<x1&&y>y0&&y<y1}
AG.forEach(function(a){if(!ve(a.x,a.y))return;X.globalAlpha=Math.max(0,1-a.t/.9)*.8;X.strokeStyle='#e8f8ff';X.lineWidth=2.5;X.beginPath();X.ellipse(a.x,a.y+2,8+a.t*44,4+a.t*19,0,0,7);X.stroke();X.globalAlpha=1});
PT.forEach(function(p){if(!ve(p.x,p.y))return;var a=Math.min(1,p.t/4),g;X.save();X.globalAlpha=a;for(var n=0;n<3;n++){g=clock*(.7+n*.13)+p.s+n*2.1;sombraN(p.x+Math.cos(g)*(26+n*7),p.y+Math.sin(g)*(13+n*4),.62+n*.12,Math.sin(g)>0,7)}X.globalAlpha=a;[0,1,2,3].forEach(function(n){var q=(clock*.8+n*.27+p.s)%1,h=hsh(n*7+(p.s*9|0),3);X.globalAlpha=a*(1-q);X.strokeStyle='#f0fbff';X.lineWidth=2;X.beginPath();X.arc(p.x-26+h%52,p.y+10-q*18-(h>>6)%14,2+q*4,0,7);X.stroke()});X.restore();aneis(p.x,p.y,2);
if(p.sa!=null){var q=p.sa/.9;list.push({y:p.y+30,fn:function(){var im=memo('pulo',function(){return peixe('lambari')});X.save();X.translate(p.x-28+q*56,p.y-Math.sin(q*3.14)*54);X.rotate(-1+q*2);X.imageSmoothingEnabled=false;X.drawImage(im,-38,-24,76,48);X.restore()}})}});
/* píer */for(var i in s.p){i=+i;var x=i%N*T,y=(i/N|0)*T;if(!ve(x,y))continue;var c=function(d){return s.p[i+d]},te=function(d){return W.g[i+d]!==1},ho=(c(1)||te(1)||c(-1)||te(-1))&&!(c(N)&&c(-N)),n,h=hsh(i%N,i/N|0);
if(!c(N)&&!te(N)){X.globalAlpha=.35;box(x,y+T,T,14,'#06202e');X.globalAlpha=1;[4,48].forEach(function(a){box(x+a,y+T-4,12,24,'#1e120a');box(x+a+2,y+T-4,8,21,'#6e4a2a');box(x+a+2,y+T-4,3,21,'#8f5f34')})}
box(x,y,T,T,'#3a2412');for(n=0;n<4;n++){var t=(h>>n*3)%3,w=['#a8743f','#9a683a','#b5814a'][t];if(ho){box(x+n*16+1,y+1,14,T-2,w);box(x+n*16+1,y+1,14,3,'rgba(255,235,190,.25)');box(x+n*16+6,y+6,3,3,'#3a2412');box(x+n*16+6,y+T-10,3,3,'#3a2412');if(t===1)box(x+n*16+4,y+24,2,18,'rgba(40,20,8,.35)')}else{box(x+1,y+n*16+1,T-2,14,w);box(x+1,y+n*16+1,T-2,3,'rgba(255,235,190,.25)');box(x+6,y+n*16+6,3,3,'#3a2412');box(x+T-10,y+n*16+6,3,3,'#3a2412')}}
if(!c(-N)&&!te(-N)){box(x,y,T,5,'#6e4a2a')}if(!c(N)&&!te(N))box(x,y+T-5,T,7,'#54341c');if(!c(-1)&&!te(-1))box(x,y,5,T,'#6e4a2a');if(!c(1)&&!te(1))box(x+T-5,y,5,T,'#54341c')}
/* postes, lanterna, balde e corda da ponta */if(s.ca){var cx=s.ca%N*T,cy=(s.ca/N|0)*T;if(ve(cx,cy)){[[-T+4,-T+2],[T-14,-T+2],[-T+4,T*2-14],[T-14,T*2-14]].forEach(function(a,n){list.push({y:cy+a[1]+10,fn:function(){var x=cx+a[0],y=cy+a[1];box(x-2,y-34,14,46,'#1e120a');box(x,y-32,10,42,'#8f5f34');box(x,y-32,4,42,'#b5814a');box(x-3,y-37,16,7,'#1e120a');box(x-1,y-35,12,3,'#c48d55');if(n===1){box(x-4,y-62,18,26,'#1e120a');box(x-1,y-58,12,18,'#ffe08a');box(x+1,y-54,5,10,'#fff8d8');box(x-5,y-66,20,5,'#525b66')}}})});LUZES.push([cx+T-10,cy-T-44,230,.5]);
list.push({y:cy-T+30,fn:function(){por(memo('balde',function(){return pix(26,26,function(E,R){R('#8f9aa6',5,9,16,14);R('#dfe6ee',5,9,4,14);E(13,9,8.5,3.5,['#dfe6ee','#8f9aa6','#525b66']);E(13,9,6.5,2.2,'#2f6f9c');curva(E,[[10,9],[8,3]],2,1,['#ffb08a','#d8643a','#8a3a1a']);curva(E,[[16,9],[18,4]],2,1,['#c8d8e8','#8fa8c0','#5a7088'])})}),cx-T+34,cy-T+44,1.5)}})}}
/* barco na água */if(s.b&&!P.remo&&ve(s.b.x,s.b.y)){var bo=Math.sin(clock*1.7)*2.5;list.push({y:s.b.y+4,fn:function(){X.globalAlpha=.28;X.fillStyle='#06202e';X.beginPath();X.ellipse(s.b.x,s.b.y+26,100,28,0,0,7);X.fill();X.globalAlpha=1;por(barcoArte(0),s.b.x,s.b.y+48+bo,2);X.lineCap='round';[['#1e120a',10],['#b07c49',5]].forEach(function(c){X.strokeStyle=c[0];X.lineWidth=c[1];X.beginPath();X.moveTo(s.b.x-50,s.b.y-18+bo);X.lineTo(s.b.x+56,s.b.y+4+bo);X.stroke()})}})}});
var dw=window.drawWall;window.drawWall=function(q){var o=q.o;if(o.t==='mural103'){shadow(q.x+32,q.oy+58,36);por(memo('mural',function(){return pix(52,54,function(E,R,L){R('#6e4a2a',6,12,5,40);R('#6e4a2a',41,12,5,40);R('#8f5f34',6,12,2,40);R('#8f5f34',41,12,2,40);R('#54341c',3,14,46,26);R('#c8a468',5,16,42,22);R('#e6cfa0',5,16,42,2);R('#f4ead0',8,20,13,9);R('#f4ead0',25,19,18,14);R('#fff8e8',9,31,10,5);R('#c8483c',14,19,2,2);R('#c8483c',33,18,2,2);R('#8f7a5a',10,23,8,1);R('#8f7a5a',10,25,6,1);E(33,26,6,3,['#8fd0f0','#3f88c0','#20507a']);R('#3f88c0',25,24,3,5);R('#14161e',36,25,1,1);curva(E,[[1,14],[26,4],[51,14]],4,4,['#8fd0f0','#3f78b0','#24507a'])})}),q.x+32,q.oy+62,2);return true}
if(o.t!=='f_aquario')return dw(q);dw(q);var id=o.px;if(id&&F[id]){var im=peixe(id,(clock*5|0)%2),t=clock*.5+q.x,e=Math.min(.95,54/im.width),x=q.x+32+Math.sin(t)*17,y=q.oy+12+Math.sin(t*2.3)*5;X.save();X.translate(x,y);if(Math.cos(t)<0)X.scale(-1,1);X.imageSmoothingEnabled=false;X.drawImage(im,-im.width*e/2,-im.height*e/2,im.width*e,im.height*e);X.restore();LUZES.push([q.x+32,q.oy+10,120,0])}for(var n=0;n<3;n++){var k=(clock*.5+n*.33)%1;X.globalAlpha=1-k;box(q.x+14+n*13,q.oy+34-k*42,4,4,'#e8f8ff')}X.globalAlpha=1;return true};

/* ---------- painel da luta e faixa do peixe ---------- */
var hud=drawHUD;drawHUD=function(){hud();if(UI||mapOpen||P.hp<=0)return;var Q=OF99.quadro,L=F_,tk=(TECLA[ENTRADA]||TECLA.tv).OK;
if(L&&L.m!=='luta'&&L.m!=='voo'){Q(505,900,910,150,'#6d5a3c','#101927');var b=isca();if(b)icIsca(b,535,926,92);else icon('vara103',535,926,92);texto(b?IS[b].n+'  x'+S().i[b]:'Sem isca',660,962,34,'#ffe9b0',null,330);texto(L.m==='carga'?'Solte para lançar':L.mor>0?tk+': FISGAR!':'Espere a boia afundar',660,1012,30,L.mor>0?'#ffd23f':'#c8d2e6',null,720);if(L.m==='boia'&&noPonto(L.x,L.y))texto('Cardume!',1385,962,30,'#8fe07a','right')}
if(L&&L.m==='luta'){var T_=L.T,x=640,w=640,ct=L.cor>0||L.av>0,ok=T_>=28&&T_<=80;Q(440,856,1040,204,ct?'#ff7a5a':'#6d5a3c','#101927');X.save();X.imageSmoothingEnabled=false;var id=L.id,im=F[id]?(S().a[id]?peixe(id,(clock*8|0)%2):sombraP(id)):null;if(im)X.drawImage(im,454+(ct?Math.sin(clock*40)*4:0),896,168,96);else texto('?',538,970,80,'#8b93a6','center');X.restore();texto(L.d.toFixed(1).replace('.',',')+' m',538,1036,30,'#8fd0ff','center');
texto('Tensão da linha',x,898,26,'#c8d2e6');texto(F[id]&&S().a[id]?F[id].n:'O que será?',x+w+160,898,26,'#ffe9b0','right',330);box(x-5,912,w+10,50,'#05080f');box(x,917,w,40,'#22406a');box(x+w*.28,917,w*.52,40,'#2f7a3a');box(x+w*.8,917,w*.2,40,'#8a2a2a');box(x,917,w*T_/100,40,T_>80?'#ff5a4a':ok?'#8fe05a':'#6fb0ff');box(x,917,w*T_/100,12,'rgba(255,255,255,.35)');box(x+w*T_/100-4,908,8,58,'#fff');
var d=1-Math.max(0,L.d/L.D);box(x,972,w,12,'#05080f');box(x+2,974,(w-4)*Math.min(1,d),8,'#ffd23f');texto(ct?'SOLTE! Ele está correndo':T_>80?'Cuidado: solte um pouco':T_<28?'SEGURE '+tk+': linha frouxa':'SEGURE '+tk+' para puxar',x,1034,36,ct||T_>80?'#ff8a7a':'#fff4d6',null,800)}
if(FX){var r=FX.r,f=F[r.id],a=Math.min(1,FX.t*5,(3.2-FX.t)*3);X.save();X.globalAlpha=Math.max(0,a);Q(600,176,720,128,f?RC[f.r]:'#8b93a6','#101927');X.imageSmoothingEnabled=false;im=arteDe(r.id,(clock*5|0)%2);var e=Math.min(150/im.width,104/im.height);X.drawImage(im,690-im.width*e/2,240-im.height*e/2,im.width*e,im.height*e);texto(f?f.n:LX[r.id][0],790,228,38,'#fff4d6',null,500);texto(f?String(r.cm).replace('.',',')+' cm, '+kg(peso(r.id,r.cm)):r.g,790,276,28,'#8fd0ff',null,360);if(r.rec)texto('Recorde!',1296,276,30,'#ffd23f','right');else if(r.cheio)texto('Cesto cheio: virou filé',1296,276,22,'#ffb08a','right');X.restore()}};

/* ---------- cartão do peixe novo ---------- */
function cartao(r){var f=F[r.id],V={cheia:1,f:'ok',els:[],back:close_,t0:performance.now()},cor=f?RC[f.r]:'#ffd23f';if(r.leg)[392,523,659,784,1046].forEach(function(q,n){setTimeout(function(){beep(q,.35,'triangle',.11)},n*140)});
V.draw=function(){var t=(performance.now()-V.t0)/1000,q=Math.min(1,t*3),Q=OF99.quadro;V.els=[];box(0,0,1920,1080,'rgba(4,8,16,.72)');X.save();X.globalAlpha=q;Q(430,90,1060,900,cor,'#0e1826');box(446,106,1028,430,'#1c5a86');box(446,106,1028,60,'#2f7fb0');for(var n=0;n<9;n++){X.globalAlpha=q*.16;box(446+(n*127+t*22)%1000,190+n*38,90,5,'#dff4ff');X.globalAlpha=q}for(n=0;n<14;n++){var h=hsh(n*9,n*4+1),b=(t*40+h%430)%420;X.globalAlpha=q*.6;X.strokeStyle='#dff4ff';X.lineWidth=3;X.beginPath();X.arc(470+h%980,530-b,4+h%5,0,7);X.stroke()}X.globalAlpha=q;
if(f&&f.r>1){X.translate(960,325);for(n=0;n<12;n++){X.save();X.rotate(n*.5236+t*.25);X.globalAlpha=q*.2;X.fillStyle=cor;X.beginPath();X.moveTo(0,0);X.lineTo(470,-46);X.lineTo(470,46);X.fill();X.restore()}X.translate(-960,-325)}
X.imageSmoothingEnabled=false;var im=arteDe(r.id,(t*5|0)%2),e=f?Math.min(11,620/im.width):9,dy=Math.sin(t*2)*10;X.drawImage(im,960-im.width*e/2,325-im.height*e/2+dy,im.width*e,im.height*e);
texto(f?(r.novo?'Peixe novo!':'Lendário!'):r.id==='tesouro'?'Tesouro!':'Achado',960,156,40,'#fff','center');texto(f?f.n:LX[r.id][0],960,620,64,cor,'center',980);if(f){texto(RAR[f.r],960,668,30,cor,'center');texto(String(r.cm).replace('.',',')+' cm     '+kg(peso(r.id,r.cm)),960,726,40,'#fff4d6','center');texto(f.t,960,786,30,'#c8d2e6','center',960);texto(r.leg?'Ganhou 1 '+IT.escama103+(r.novo?' e 1 '+IT.nucleo98:''):r.cheio?'Cesto cheio: virou filé':'Foi para o cesto   •   '+total()+' de '+IDS.length+' espécies',960,836,28,'#8fd0ff','center',960)}
else{texto(r.g,960,700,34,'#fff4d6','center',960);if(r.dica){var k=F[r.dica];texto('“'+onde(r.dica)+'”',960,770,30,'#ffe9b0','center',960);texto('Dica sobre um peixe que falta: '+k.n,960,820,28,'#8fd0ff','center',960)}}
Q(780,868,360,96,'#ffd23f','#ffd23f');V.els.push({id:'ok',x:780,y:868,w:360,h:96,fn:close_});texto('Continuar',960,930,38,'#161616','center');X.restore()};
V.key=function(k){if((k==='a'||k==='back'||k==='start')&&performance.now()-V.t0>600)close_()};A=false;UI=V}
var EN=['primavera','verão','outono','inverno'],HN={d:'de dia',n:'à noite',m:'de manhã cedo'};
function onde(id){var f=F[id],l=[f.z.map(function(z){return ZN[z]}).join(' ou ')];if(f.fundo)l.push('água funda');if(f.h)l.push(HN[f.h]);if(f.e)l.push(f.e.length>2?'menos no inverno':f.e.map(function(e){return EN[e]}).join(' e '));if(f.w)l.push('com chuva');if(f.nv)l.push('vara de ferro');if(f.r===3)l.push('isca nobre e uma vara boa');return l.join(', ')}

/* ---------- menu Pesca ---------- */
function cesto(){var g={},l=[];S().c.forEach(function(p){if(!g[p.s]){g[p.s]={id:p.s,n:0,cm:0};l.push(g[p.s])}g[p.s].n++;g[p.s].cm=Math.max(g[p.s].cm,p.cm)});return l.sort(function(a,b){return IDS.indexOf(a.id)-IDS.indexOf(b.id)})}
function tiraC(id,n,menor){var s=S(),q=0;s.c.sort(function(a,b){return a.cm-b.cm});s.c=s.c.filter(function(p){if(q<n&&(!id||p.s===id)){q++;return false}return true});return q}
function limpar(id,n){var q=0,t=0;S().c.slice().sort(function(a,b){return a.cm-b.cm}).forEach(function(p){if(t<n&&(!id||p.s===id)){t++;q+=F[p.s].q}});if(!t)return;tiraC(id,n);recebe('file103',q);beep(500,.08);beep(700,.1);toast('+'+q+' '+IT.file103);saveGame(true)}
function feito(p){return S().pr[p[0]]}
function pendente(){return PR.some(function(p){return total()>=p[0]&&!feito(p)})}
function tela(ab,volta){var U={cheia:1,f:'t'+['peixes','cesto','iscas','premios'].indexOf(ab||'peixes'),aba:ab||'peixes',els:[],sel:IDS[0],cs:0,back:volta||close_};
U.draw=function(){var Q=OF99.quadro,s=S(),t=performance.now()/1000;U.els=[];function el(id,x,y,w,h,fn){U.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function bt(id,tx,x,y,w,h,fn,on,viva,z){el(id,x,y,w,h,fn);var f=U.f===id;Q(x,y,w,h,f||on?'#ffd23f':'#c9a86a',f?'#ffd23f':on?'#3d4a2c':viva===false?'#1b2231':'#2f4a35');texto(tx,x+w/2,y+h/2+11,z||32,f?'#161616':viva===false?'#8b8f9a':'#fff4d6','center',w-20)}
X.save();X.imageSmoothingEnabled=false;box(0,0,1920,1080,'rgba(4,6,12,.8)');Q(60,30,1800,1020,'#c9a86a','#0c1722');texto('Pesca',104,106,54,'#ffd23f');
[['peixes','Peixes'],['cesto','Cesto '+s.c.length+'/'+LIM],['iscas','Vara e iscas'],['premios','Prêmios'+(pendente()?' !':'')]].forEach(function(a,n){bt('t'+n,a[1],300+n*262,56,250,78,function(){U.aba=a[0]},U.aba===a[0])});bt('aj','Como pescar',1356,56,246,78,ajuda.bind(null,function(){tela(U.aba,volta)}));bt('x','Fechar',1660,56,166,78,U.back);
var x,y;if(U.aba==='peixes'||U.aba==='cesto'){var ce=U.aba==='cesto',l=ce?cesto():IDS.map(function(k){return{id:k}});if(ce&&!l.some(function(c){return c.id===U.sc}))U.sc=l[0]&&l[0].id;var sel=ce?U.sc:U.sel;
l.forEach(function(c,n){x=92+n%5*218;y=156+(n/5|0)*218;var id=c.id,a=s.a[id],f=F[id],fo=U.f==='p'+n,im=a?peixe(id,sel===id?(t*5|0)%2:0):sombraP(id);el('p'+n,x,y,208,208,function(){if(ce)U.sc=id;else U.sel=id});Q(x,y,208,208,fo?'#ffd23f':sel===id?'#8fd0ff':a?RC[f.r]:'#39445a',sel===id?(a?'#22384a':'#4a6a86'):'#132131');X.drawImage(im,x+6,y+32,196,112);texto(a?f.n:'???',x+104,y+182,25,a?'#fff4d6':'#7f8ba3','center',194);if(ce)texto('x'+c.n,x+194,y+36,30,'#ffd23f','right');else if(a)texto('x'+a.n,x+194,y+34,23,'#c8d2e6','right')});
if(ce&&!l.length){texto('O cesto está vazio',630,520,40,'#c8d2e6','center');texto('Equipe a vara, fique de frente para a água e segure '+(TECLA[ENTRADA]||TECLA.tv).OK+'.',630,574,28,'#8fd0ff','center',1000)}
x=1196;Q(x,156,640,862,'#6d5a3c','#111d2c');if(sel){var f=F[sel],a=s.a[sel],co=RC[f.r];box(x+12,168,616,284,'#1c4f76');for(var n=0;n<5;n++){X.globalAlpha=.18;box(x+20+(n*137+t*24)%520,196+n*48,84,5,'#dff4ff')}X.globalAlpha=1;im=a?peixe(sel,(t*5|0)%2):sombraP(sel);X.drawImage(im,x+80,172+Math.sin(t*2)*6,480,274);
texto(a?f.n:'Ainda não pescado',x+320,506,44,a?co:'#c8d2e6','center',600);texto(RAR[f.r],x+320,548,28,co,'center');
if(ce){var c=l.filter(function(c){return c.id===sel})[0];texto('Você tem '+c.n+', o maior com '+String(c.cm).replace('.',',')+' cm',x+320,606,28,'#fff4d6','center',600);texto('Cada um rende '+f.q+(f.q>1?' filés':' filé'),x+320,648,27,'#c8d2e6','center',600);bt('l1','Limpar 1',x+24,690,290,86,function(){limpar(sel,1)});bt('lt','Limpar todos',x+326,690,290,86,function(){limpar(sel,99)});bt('so','Soltar 1',x+24,790,290,86,function(){tiraC(sel,1);beep(400,.15,'sine');toast(f.n+' voltou para a água');saveGame(true)});bt('tu','Limpar o cesto',x+326,790,290,86,function(){limpar(null,99)},false,true,30);texto('Filé assa na fogueira e alimenta a vila.',x+320,930,26,'#8fd0ff','center',600);texto('Um peixe vivo pode morar no aquário.',x+320,970,26,'#8fd0ff','center',600)}
else{texto(a||s.di&&s.di[sel]?f.t:'Dicas aparecem em garrafas no anzol.',x+320,600,27,'#fff4d6','center',600);texto('Onde e quando',x+30,664,28,'#ffd23f');var li=[''];onde(sel).split(' ').forEach(function(p){if((li[li.length-1]+p).length>40)li.push('');li[li.length-1]+=p+' '});li.forEach(function(q,n){texto(q,x+30,702+n*36,28,'#c8d2e6',null,590)});if(a){texto('Recorde',x+30,826,28,'#ffd23f');texto(String(a.cm).replace('.',',')+' cm     '+kg(peso(sel,a.cm)),x+30,866,32,'#fff4d6');texto('Pescados: '+a.n,x+30,912,28,'#c8d2e6')}texto(total()+' de '+IDS.length+' espécies',x+610,990,28,'#8fd0ff','right')}}}
else if(U.aba==='iscas'){ISK.forEach(function(k,n){var b=IS[k],q=s.i[k]||0,us=s.sel===k;y=156+n*218;Q(92,y,1080,206,us?'#8fd0ff':'#4a4436',us?'#1c3346':'#132131');icIsca(k,112,y+38,130);texto(b.n,266,y+56,36,'#fff4d6',null,420);texto('x'+q,790,y+58,36,q?'#ffd23f':'#ff8a7a','right');var li=[''];b.d.split(' ').forEach(function(p){if((li[li.length-1]+p).length>38)li.push('');li[li.length-1]+=p+' '});li.forEach(function(r,m){texto(r,266,y+94+m*32,26,'#c8d2e6',null,530)});texto('Fazer '+b.q+':',266,y+182,24,'#8fd0ff');Object.keys(b.c).forEach(function(c,m){icon(c,380+m*200,y+152,40);texto(count(c)+'/'+b.c[c],428+m*200,y+182,26,count(c)>=b.c[c]?'#9fe08a':'#ff8a7a')});
bt('u'+k,us?'Na linha':'Usar',826,y+18,326,80,function(){s.sel=us?null:k;toast(us?'Sem isca na linha':b.n+' na linha');saveGame(true)},us);bt('f'+k,'Fazer '+b.q,826,y+108,326,80,function(){if(!canPay(b.c))return toast('Falta: '+cost(b.c));pay(b.c);s.i[k]=(s.i[k]||0)+b.q;if(!s.sel||!s.i[s.sel])s.sel=k;beep(700,.1);toast('+'+b.q+' '+b.n);saveGame(true)},false,canPay(b.c))});
x=1196;Q(x,156,640,862,'#6d5a3c','#111d2c');icon('vara103',x+220,186,200);var tem=count('vara103')>0;texto(tem?IT.vara103:'Você ainda não tem vara',x+320,446,38,tem?'#ffd23f':'#ff8a7a','center',600);
if(tem){texto('Nível '+nv()+' de 5',x+320,492,28,'#c8d2e6','center');[['Firmeza da linha',(nv())/5],['Distância do lançamento',(nv()+1)/6],['Atração de peixes raros',nv()/5]].forEach(function(a,n){texto(a[0],x+40,552+n*74,27,'#fff4d6');box(x+40,566+n*74,560,20,'#05080f');box(x+43,569+n*74,554*a[1],14,CV[nv()])});texto('Evolua na bigorna, em Ferramentas.',x+320,800,27,'#8fd0ff','center',600);texto('Durabilidade '+(P.dur.vara103===undefined?60:P.dur.vara103)+'/60',x+320,842,27,'#c8d2e6','center');bt('ev',P.eq==='vara103'?'Vara na mão':'Equipar',x+24,896,592,96,function(){P.eq='vara103';if(P.dur.vara103===0){P.eq=null;return toast('Vara quebrada: repare na mochila')}toast('Vara na mão');beep(440,.05)},P.eq==='vara103')}
else{texto('Madeira, fibra e paciência.',x+320,500,28,'#c8d2e6','center');['madeira','fibra'].forEach(function(m,n){icon(m,x+150+n*200,560,70);texto(count(m)+'/4',x+232+n*200,606,32,count(m)>=4?'#9fe08a':'#ff8a7a')});bt('ev','Fazer a vara',x+24,896,592,96,function(){var c={madeira:4,fibra:4};if(!canPay(c))return toast('Falta: '+cost(c));if(!give('vara103',1))return;pay(c);P.stats.f_vara103=1;OF99.fez('vara103');if(!P.eq||P.eq!=='vara103')P.eq='vara103';toast('Vara pronta e na mão!');beep(800,.2);saveGame(true)},false,canPay({madeira:4,fibra:4}))}}
else{PR.forEach(function(p,n){y=156+n*174;var ok=total()>=p[0],fe=feito(p);Q(92,y,1744,162,ok&&!fe?'#ffd23f':'#4a4436',fe?'#16281c':'#132131');texto(p[1],124,y+58,36,'#fff4d6',null,520);texto('Pesque '+p[0]+' espécies diferentes',124,y+98,26,'#c8d2e6',null,520);box(124,y+116,480,20,'#05080f');box(127,y+119,474*Math.min(1,total()/p[0]),14,'#4ab0e8');texto(Math.min(total(),p[0])+'/'+p[0],624,y+136,24,'#8fd0ff');var k=0;function pr_(d,q){x=740+k++*225;d(x,y+30,70);texto('x'+q,x+80,y+78,32,'#ffd23f')}Object.keys(p[2]).forEach(function(m){pr_(function(a,b,c){icon(m,a,b,c)},p[2][m]);texto(IT[m],x-4,y+134,21,'#c8d2e6',null,214)});Object.keys(p[3]).forEach(function(m){pr_(function(a,b,c){icIsca(m,a,b,c)},p[3][m]);texto(IS[m].n,x-4,y+134,21,'#c8d2e6',null,214)});
bt('r'+n,fe?'Recebido':ok?'Receber':'Falta '+(p[0]-total()),1500,y+36,310,90,function(){if(fe)return toast('Você já recebeu este');if(!ok)return toast('Pesque mais '+(p[0]-total())+(p[0]-total()>1?' espécies':' espécie'));s.pr[p[0]]=1;for(var m in p[2])recebe(m,p[2][m]);for(m in p[3])s.i[m]=(s.i[m]||0)+p[3][m];[523,659,784].forEach(function(f,n){setTimeout(function(){beep(f,.2,'triangle',.1)},n*110)});toast('Prêmio recebido!');saveGame()},ok&&!fe,ok&&!fe)})}
X.restore()};
U.key=function(k){if(!U.els.length)U.draw();var e=U.els.filter(function(e){return e.id===U.f})[0]||U.els[0];if(k==='a'){if(e.fn)e.fn();if(UI===U&&!U.els.some(function(q){return q.id===U.f}))U.f=U.f;return}if(k==='back'||k==='start')return U.back();if(k==='lb'||k==='rb'){var l=['peixes','cesto','iscas','premios'],n=(l.indexOf(U.aba)+(k==='rb'?1:3))%4;U.aba=l[n];U.f='t'+n;return}var b=OF99.vizinho(U.els,e,k);if(b){U.f=b.id;if(b.id[0]==='p')b.fn();if(/^t\d$/.test(b.id)&&k!=='up')b.fn();beep(330,.03)}};
UI=U;U.draw()}
function ajuda(v){var k=(TECLA[ENTRADA]||TECLA.tv).OK;open_('Como pescar',[{label:'Entendi',fn:typeof v==='function'?v:close_}],'1. Equipe a vara e fique de frente para a água.\n2. Segure '+k+' para medir a força e solte para lançar.\n3. Quando a boia afundar e aparecer o !, aperte '+k+'.\n4. Segure '+k+' para puxar. Se o peixe correr, solte!\n5. Mantenha a tensão no verde até ele chegar.\n\nCardumes com bolhas mordem mais rápido e trazem peixes raros.')}
var pm=pauseMenu;pauseMenu=function(){F_=null;pm();var a=UI.items,n=-3;for(var i=0;i<a.length;i+=3)if(!a[i].vazio)n=i;n+=3;while(a.length<=n+2)a.push({vazio:1,label:''});a[n]={label:'Pesca',fn:function(){tela('peixes',pauseMenu)}}};

/* ---------- aquário e troféus ---------- */
function aquario(i,o){var l=[];if(o.px)l.push({label:'Pegar '+F[o.px].n,fn:function(){if(S().c.length>=LIM)return toast('O cesto está cheio');S().c.push({s:o.px,cm:o.cm||F[o.px].cm[0]});o.px=null;setObj(i,o);close_();saveGame()}});
else cesto().slice(0,8).forEach(function(c){l.push({label:'Colocar '+F[c.id].n,fn:function(){var s=S(),m=s.c.filter(function(p){return p.s===c.id}).sort(function(a,b){return b.cm-a.cm})[0];s.c.splice(s.c.indexOf(m),1);o.px=c.id;o.cm=m.cm;setObj(i,o);close_();beep(600,.15,'sine');toast(F[c.id].n+' está de casa nova');saveGame()}})});
l.push({label:'Fechar',fn:close_});open_('Aquário',l,o.px?F[o.px].n+', '+String(o.cm).replace('.',',')+' cm.':l.length>1?'Escolha um peixe do cesto.':'Pesque um peixe para colocar aqui.',1)}
LAR101.ART.f_aquario=function(){return pix(40,46,function(E,R,L){R('#7d4f2b',3,34,34,10);R('#a8713f',3,34,34,3);R('#d09a5e',3,34,34,1);R('#54331b',6,42,4,4);R('#54331b',30,42,4,4);R('#1c5a86',3,8,34,26);R('#3f9ac8',4,10,32,22);R('#2f7fb0',4,22,32,10);R('#e6cfa0',4,30,32,3);R('#c8a468',4,32,32,1);[[8,30,7,20],[11,30,12,24],[32,30,33,18],[29,30,28,24]].forEach(function(q){L('#4f9a3a',q[0],q[1],q[2],q[3],1);L('#8fd05a',q[0]+1,q[1],q[2]+1,q[3]+1,1)});R('#b4704a',18,25,5,5);R('#e0a070',18,25,2,5);R('#54331b',20,27,2,3);R('#b4704a',17,24,2,2);R('#b4704a',22,24,2,2);R('#dff4fa',5,11,2,12);R('#dff4fa',8,11,1,7);R('#525b66',2,6,36,3);R('#dfe6ee',2,6,36,1)})};
LAR101.novo('f_aquario','Aquário',6,{vidro:5,tabua:3},{l:'a',d:'Um peixe do seu cesto nada aqui dentro.'});
[['pirarucu','Troféu do Velho do Lago'],['jau','Troféu do Jaú'],['boreal','Troféu do Boreal']].forEach(function(q){var id='f_tp_'+q[0];LAR101.ART[id]=function(){return memo('tp'+q[0],function(){var b=pix(38,46,function(E,R){R('#6e4a2a',6,39,26,6);R('#a8713f',6,39,26,2);R('#8f5f34',16,30,6,10);E(19,18,18,14,['#a8713f','#7d4f2b','#54331b']);E(19,18,15,11,['#e6c48a','#c8a066','#9a7240']);R('#e0a82e',12,41,14,3);R('#fff0a8',12,41,14,1)}),g=b.getContext('2d');g.imageSmoothingEnabled=false;var f=peixe(q[0]);g.drawImage(f,0,0,f.width,f.height,0,b.height*.18,b.width,b.width*f.height/f.width);return b})};LAR101.novo(id,q[1],6,{escama103:1,tabua:4},{l:'a',d:'Um peixe lendário, para contar a história.'})});
PESCA103={F:F,IDS:IDS,IS:IS,PR:PR,S:S,tela:tela,peixe:peixe,agua:agua,zona:zona,funda:funda,serve:serve,sorteia:sorteia,pontos:function(){return PT},est:function(){return F_},cena:function(){return CENA},puxa:function(v){A=v},total:total,onde:onde,cartao:cartao,
mapa:function(add){var s=P.pesca;if(s&&s.ca)add(s.ca%N,s.ca/N|0,'pesca','Píer do lago')}};
})();
