/* ===== v102: chefes lendários =====
   Quatro lendas dormem na superfície, cada uma numa arena própria com altar (P.lend.l[k] = {i centro, v vitórias, d dia, vis achada, pago oferenda}).
   O jogador oferece algo no altar, a lenda desperta, e a luta usa o motor de golpes das masmorras (CAV98.G).
   Todo golpe forte avisa antes. Cada lenda tem um ponto fraco próprio e deixa uma relíquia única. */
var LEND102;
(function(){
var C=CAV98,G8=C.G,pix=C.pix,por=C.por,memo=C.memo,RA=5;/* arena: 11x11 quadrados */
var KS=['rubro','neve','raiz','lua'];
var LD={
rubro:{n:'Besta Rubra',t:'A fúria que abriu a terra',lug:'Pátio Queimado',alvo:[88,42],of:{comida:8,tocha:1},k:'rubro102',hp:1700,v:82,d:17,cor:'#ff5a2a',cor2:'#8a1c1c',mat:'chifre102',rel:'rel_rubro',
 h:'Quando a terra rachou, ela saiu pela fenda. Os chifres ainda guardam a brasa daquele dia.',f:'Fique perto de um pilar: se a investida acertar a pedra, ela fica tonta e sofre o dobro.',marcas:[.5]},
neve:{n:'Loba da Nevasca',t:'O inverno anda em quatro patas',lug:'Pedra do Uivo',alvo:[30,7],of:{comida:10,tecido:2},k:'neve102',hp:1550,v:165,d:14,cor:'#8fe0ff',cor2:'#2c5a8a',mat:'pelo102',rel:'rel_neve',
 h:'A matilha a segue pelas montanhas. Quem ouviu o uivo de perto conta que o ar virou gelo.',f:'Ela salta três vezes e cansa: bata depois do terceiro salto.',marcas:[.5]},
raiz:{n:'Ancião Raiz',t:'A floresta se lembra de cada machado',lug:'Clareira Velha',alvo:[12,86],of:{fibra:12,agua:3},k:'raiz102',hp:2100,v:36,d:14,cor:'#8fe05a',cor2:'#2c6230',mat:'cerne102',rel:'rel_raiz',
 h:'A árvore mais antiga da mata. Dormia desde antes da névoa, com as raízes debaixo de tudo.',f:'Quando ele se enraizar, destrua os brotos: são eles que o curam e protegem.',marcas:[.7,.4]},
lua:{n:'Ceifador da Lua',t:'Ele só vem quando a lua olha',lug:'Cemitério Velho',alvo:[87,87],of:{cristal:2,tocha:1},k:'lua102',hp:1850,v:96,d:16,cor:'#b9a0ff',cor2:'#3a2a6a',mat:'luar102',rel:'rel_lua',noite:1,
 h:'Carrega a lanterna de quem a névoa levou. Só aparece à noite, entre as lápides.',f:'Ele some e volta atrás de você. Entre as cópias, só o verdadeiro faz sombra e leva a lanterna acesa: acerte ele e elas somem.',marcas:[.6,.3]}};
var REL={rel_rubro:['Coração Rubro','Na mochila, seus golpes queimam: o alvo perde mais vida por 3 segundos.'],rel_neve:['Presa da Nevasca','Na mochila, você anda 12% mais rápido e o frio não machuca.'],rel_raiz:['Semente Ancestral','Na mochila, ficar parado recupera 2 de vida por segundo.'],rel_lua:['Lanterna das Almas','Na mochila, uma vez por dia, você volta com 40 de vida em vez de morrer.']};
var MAT={chifre102:['Chifre rubro','Ainda está quente. Vira troféu em Construir e decorar.'],pelo102:['Pelo de nevasca','Nunca derrete. Vira troféu em Construir e decorar.'],cerne102:['Cerne ancestral','Madeira que pulsa devagar. Vira troféu em Construir e decorar.'],luar102:['Fragmento de luar','Brilha sozinho no escuro. Vira troféu em Construir e decorar.']};
var k_;for(k_ in REL){IT[k_]=REL[k_][0];CAT[k_]=6;DESC[k_]=REL[k_][1]}for(k_ in MAT){IT[k_]=MAT[k_][0];CAT[k_]=1;DESC[k_]=MAT[k_][1]}
KS.forEach(function(k){var d=LD[k];KIND[d.k]=[d.hp,d.v,d.d]});KIND.broto102=[90,0,0];KIND.eco102=[1,70,10];
SOLID.altar102=SOLID.pilar102=1;USO.altar102=0;
function S(){return P.lend||(P.lend={l:{}})}
function px(i){return[(i%N+.5)*T,((i/N|0)+.5)*T]}

/* ---------- desenhos das lendas: pontos com contorno, três tons e pose ---------- */
function curva(E,pts,r0,r1,c){for(var s=0;s<pts.length-1;s++){var a=pts[s],b=pts[s+1],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5);for(var i=0;i<=n;i++){var q=(s+i/n)/(pts.length-1),r=r0+(r1-r0)*q;E(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,r,r,c)}}}
var PASSO=[0,1,0,-1];
function rubro(f,ira,pose){return memo('L1'+f+ira+pose,function(){return pix(132,116,function(E,R,L,p){
var s=PASSO[f]*3,y=pose===1?12:pose===2?-5:pose===3?9:0,c=['#c8463c','#8e2224','#56121c'],e=['#a03430','#6e181e','#400c16'],m=['#5a2430','#3a1420','#220a14'],h=['#f6e2b8','#c49a62','#7a5230'],la=ira?'#ffd76a':'#ff8a2a';
/* rabo */curva(E,[[92,84],[112,80],[122,64-s],[118,52-s]],5,2,e);E(118,48-s,5,6,['#ffd76a','#ff8a2a','#c83a14']);
/* pernas */E(44-s,94,14,13,e);E(88+s,94,14,13,e);R(m[1],32-s,103,23,8);R(m[1],77+s,103,23,8);[33,41,49].forEach(function(x){R(h[0],x-s,108,4,4);R(h[1],x+1-s,110,3,2)});[78,86,94].forEach(function(x){R(h[0],x+s,108,4,4);R(h[1],x+1+s,110,3,2)});
/* tronco */E(66,62+y*.4,40,31,c);E(66,72+y*.3,27,24,e);E(66,76+y*.3,19,17,['#b8605a','#8a3a3c','#5e2028']);[66,72,78,84].forEach(function(v){R('#5e2028',54,v+y*.3,24,1)});
/* juba */for(var n=0;n<15;n++){var g=3.5+n*.18,x=66+Math.cos(g)*32,v=46+y*.7+Math.sin(g)*22;curva(E,[[x,v],[x+Math.cos(g)*9,v+Math.sin(g)*11-(n%2)*4]],4.5,1,m)}
/* rachaduras de lava */[[40,54,46,62],[46,62,42,70],[92,54,86,63],[86,63,91,70],[62,86,66,94],[70,84,67,94]].forEach(function(q){L('#c83a14',q[0],q[1]+y*.4,q[2],q[3]+y*.4,3);L(la,q[0]+1,q[1]+1+y*.4,q[2]+1,q[3]+1+y*.4,1)});
/* braços */var bq=pose===2?-26:0;E(24,58+y*.5,15,15,c);E(108,58+y*.5,15,15,c);if(bq){curva(E,[[20,54],[13,38],[18,20]],11,9,c);curva(E,[[112,54],[119,38],[114,20]],11,9,c);[[18,16],[114,16]].forEach(function(q){E(q[0],q[1],11,9,e);for(var n=-1;n<2;n++)curva(E,[[q[0]+n*6,q[1]-7],[q[0]+n*8,q[1]-14]],2,.8,h)})}
else{curva(E,[[18,62+y*.5],[12,76+y*.4+s],[17,90+s*.5]],11,10,c);curva(E,[[114,62+y*.5],[120,76+y*.4-s],[115,90-s*.5]],11,10,c);[[16,94+s*.5],[116,94-s*.5]].forEach(function(q){E(q[0],q[1],12,9,e);for(var n=-1;n<2;n++)curva(E,[[q[0]+n*6,q[1]+6],[q[0]+n*7,q[1]+12]],2.2,1,h)})}
/* cabeça */var hy=40+y;curva(E,[[52,hy-8],[34,hy-14],[20,hy-26],[22,hy-38],[30,hy-38]].map(function(q){return[q[0],Math.max(2,q[1])]}),7,1.4,h);curva(E,[[80,hy-8],[98,hy-14],[112,hy-26],[110,hy-38],[102,hy-38]].map(function(q){return[q[0],Math.max(2,q[1])]}),7,1.4,h);
[[44,hy-11],[38,hy-14],[88,hy-11],[94,hy-14]].forEach(function(q){L(h[2],q[0],q[1]-5,q[0]+1,q[1]+4,1)});
E(44,hy+1,7,4,e);E(88,hy+1,7,4,e);E(66,hy,20,17,c);E(66,hy-9,15,7,m);E(66,hy+12,14,10,['#d8605a','#a03034','#64161e']);R(m[1],51,hy-5,12,4);R(m[1],69,hy-5,12,4);
if(pose===3){[[56,hy],[76,hy]].forEach(function(q){L('#ffe98a',q[0]-3,q[1]-3,q[0]+3,q[1]+3,2);L('#ffe98a',q[0]+3,q[1]-3,q[0]-3,q[1]+3,2)})}else{R('#1a0508',51,hy-2,11,6);R('#1a0508',70,hy-2,11,6);R(ira?'#fff3b0':'#ffb02e',53,hy-1,7,3);R(ira?'#fff3b0':'#ffb02e',72,hy-1,7,3);R('#fff',54,hy-1,2,1);R('#fff',73,hy-1,2,1)}
R('#2a070c',59,hy+8,4,3);R('#2a070c',69,hy+8,4,3);R('#2a070c',55,hy+14,22,pose===1||pose===2?8:5);[56,61,69,74].forEach(function(x){R('#fff3d6',x,hy+14,2,4)});if(pose===1||pose===2){R(la,60,hy+19,12,2);[58,64,71].forEach(function(x){R('#fff3d6',x,hy+19,2,3)})}
E(66,hy+10,3.2,2.6,['#ffe08a','#e0a030','#9a6414']);R('#2a070c',65,hy+10,2,2)},'#1c060a')})}
function neve(f,ira,pose){return memo('L2'+f+ira+pose,function(){return pix(150,104,function(E,R,L){
var q=[[0,0,0,0],[6,-5,-4,5],[0,2,2,0],[-6,5,4,-5]][f],c=['#ffffff','#cfe2f2','#8fb0cf'],d=['#dcebf7','#9fbcd8','#64859f'],g=['#f0fdff','#8fe0ff','#3a9ad8'],o=ira?'#ff5a7a':'#4ff0ff',u=pose===2,sal=pose===1;
/* cauda */curva(E,[[34,54],[18,50],[8,sal?50:38],[12,sal?44:22]],8,10,d);E(13,sal?42:18,8,9,c);
/* patas de trás e da frente, do lado de lá */function pata(x,y0,a,cor){var k=sal?a*3.2:a;curva(E,[[x,y0],[x+k*.5-3,y0+14],[x+k,sal?y0+20:y0+26]],7,4.5,cor);E(x+k+3,sal?y0+23:y0+30,7,4,cor);R('#5f7f9a',x+k+1,sal?y0+24:y0+31,1,3);R('#5f7f9a',x+k+5,sal?y0+24:y0+31,1,3)}
pata(44,64,sal?-7:q[1],d);pata(96,64,sal?7:q[3],d);
/* corpo */E(46,54,21,18,d);E(72,54,34,18,c);E(96,50,21,20,c);E(74,65,26,8,['#eef7ff','#bcd4e8','#8fb0cf']);
/* pelo */for(var n=0;n<12;n++){var x=38+n*6;curva(E,[[x,42+Math.abs(n-5)*.8],[x-7,34+Math.abs(n-5)*.9-(n%2)*3]],4,1,n%2?c:d)}for(n=0;n<9;n++)curva(E,[[50+n*6,67],[48+n*6,70+(n%2)*2]],3,1.4,d);
pata(36,64,sal?-9:q[0],c);pata(104,64,sal?9:q[2],c);
/* cristais nas costas */[[48,36,15,-4],[60,32,20,-3],[74,32,17,-2],[87,31,13,-2]].forEach(function(a){for(var j=0;j<a[2];j++){var l=Math.min(4,1+j*.45);R(g[0],a[0]+a[3]*(1-j/a[2])-l,a[1]-a[2]+j+6,l*.8,1);R(g[1],a[0]+a[3]*(1-j/a[2])-l*.2,a[1]-a[2]+j+6,l*.8,1);R(g[2],a[0]+a[3]*(1-j/a[2])+l*.5,a[1]-a[2]+j+6,l*.6,1)}});
/* juba e pescoço */var hx=u?116:120,hy=u?24:38;curva(E,[[98,46],[108,42],[hx-4,hy+6]],20,14,c);for(n=0;n<8;n++){var w=2+n*.42,a0=104+Math.cos(w)*19,b0=48+Math.sin(w)*19;curva(E,[[a0,b0],[a0+Math.cos(w)*9,b0+Math.sin(w)*9]],5,1,n%2?c:d)}
/* cabeça */if(u){curva(E,[[108,20],[103,10]],4,1.5,d);curva(E,[[113,17],[111,6]],4.5,1.5,c);E(118,22,12,11,c);curva(E,[[122,18],[130,10],[135,4]],7,4,c);curva(E,[[126,24],[134,17]],4,2.5,d);L('#24405a',128,19,135,12,2);R('#1c2c40',134,2,4,4);R('#1c2c40',117,16,7,3);R(o,118,17,5,1)}
else{curva(E,[[110,28],[106,13]],5,1.5,d);R('#5a7a98',107,18,2,8);curva(E,[[120,26],[120,10]],5.5,1.5,c);R('#ffb8c8',119,16,2,8);E(120,38,14,12,c);E(112,45,7,8,d);curva(E,[[130,42],[142,45]],8,5,c);curva(E,[[128,51],[138,sal?56:52]],4,2.6,d);R('#1c2c40',142,40,6,5);R('#fff',143,40,2,1);L('#24405a',130,49,143,49,1);if(sal)R('#8a2438',131,50,10,4);[133,138,142].forEach(function(x){R('#fff',x,49,2,sal?4:3)});R('#14202e',122,33,10,6);R(o,123,34,7,3);R('#fff',127,34,2,2);L('#64859f',119,30,128,33,2);/* cicatriz */L('#d86a80',124,28,121,42,1)}
if(pose===3){R('#8fe0ff',140,56,3,7);R('#dff6ff',140,56,1,6)}},'#16283c')})}
function raiz(f,ira,pose){return memo('L3'+f+ira+pose,function(){return pix(144,140,function(E,R,L,p){
var s=PASSO[f]*2,c=['#a07a4c','#6e4c2c','#402a18'],e=['#86623c','#563a22','#301e12'],F=ira?['#ffd05a','#d8742a','#8a3a1a']:['#a8e05a','#4f9a3a','#235a2a'],G_=ira?['#ffe07a','#e08a30','#a04a1c']:['#c8f07a','#6cb444','#357a34'],o=ira?'#ffb02e':'#b6ff6a';
/* raízes dos pés */[[44,118,20,134],[50,120,36,136],[60,122,54,136],[84,122,90,136],[94,120,108,136],[100,118,124,134]].forEach(function(q,n){curva(E,[[q[0],q[1]-12],[q[0],q[1]],[q[2]+(n%2?s:-s),q[3]]],8,2.5,n%2?c:e)});
/* galhos de trás e copa */curva(E,[[60,44],[46,26],[28,22]],6,3,e);curva(E,[[84,44],[98,26],[116,22]],6,3,e);curva(E,[[72,40],[70,18]],6,3,e);
[[26,24,17,13],[118,24,17,13],[46,14,19,13],[98,14,19,13],[72,11,22,11],[36,34,14,9],[108,34,14,9]].forEach(function(q){E(q[0],q[1],q[2],q[3],F)});[[22,18,8,5],[44,8,10,5],[72,6,12,4],[98,8,10,5],[120,18,8,5],[58,16,8,5],[86,17,8,5]].forEach(function(q){E(q[0],q[1],q[2],q[3],G_)});
for(var n=0;n<46;n++){var h=hsh(n*7+3,n*13+5),x=12+h%120,y=4+(h>>8)%34;if(Math.pow((x-72)/62,2)+Math.pow((y-18)/19,2)<.85)R(n%3?G_[0]:F[2],x,y,3,1)}
[[30,30],[52,20],[94,22],[112,31],[74,15]].forEach(function(q){E(q[0],q[1],2.4,2.4,ira?['#fff3b0','#ff5a2a','#a82a14']:['#ffd0dc','#f0608e','#a82e5c'])});
/* tronco */E(72,62,28,24,c);E(72,88,32,34,c);E(72,112,27,14,e);for(n=0;n<11;n++){var x0=46+n*5;L(n%2?c[2]:e[1],x0,64+(n%3)*6,x0+(n%2?2:-2),108-(n%4)*5,1);L(c[0],x0+2,70+(n%3)*4,x0+2,92,1)}
E(56,100,6,5,c[2]);E(56,100,4,3,e[1]);E(90,92,5,4,c[2]);
/* musgo e cogumelos */[[50,78,10,4],[96,76,9,4],[60,116,12,4],[92,112,8,4]].forEach(function(q){E(q[0],q[1],q[2],q[3],['#9ac85a','#5f8a3a','#36592a'])});[[40,94],[45,90],[104,100]].forEach(function(q){R('#f0e6cc',q[0]-1,q[1],3,5);E(q[0],q[1],5,3,['#ff9a7a','#d0443c','#8a2428'])});
/* braços de galho */var up=pose===2?-34:0;[[-1,48],[1,96]].forEach(function(q){var d=q[0],x=q[1],k=pose===1?6:0;curva(E,[[x,74],[x+d*18,80+up*.4+s*d],[x+d*30,98+up+s*d+k]],10,7,c);for(var n=-1;n<3;n++)curva(E,[[x+d*30,98+up+s*d+k],[x+d*(32+n*5),up?84+up+n*3:114+s*d+k-Math.abs(n)*2]],4,1.3,e);E(x+d*12,72+up*.2,8,4,F)});
/* rosto escavado */R(c[2],50,56,44,3);curva(E,[[48,54],[62,60]],4,3,c);curva(E,[[96,54],[82,60]],4,3,c);E(58,65,8,6.5,'#140c08');E(86,65,8,6.5,'#140c08');E(58,65,4,3.6,['#fff',o,o]);E(86,65,4,3.6,['#fff',o,o]);curva(E,[[72,64],[71,78]],4,5,c);var bo=pose?9:5;E(72,88,15,bo,'#140c08');for(n=0;n<5;n++){R(c[1],60+n*5,88-bo,3,4);R(c[0],62+n*5,86+bo-3,2,4)}if(pose)E(72,90,8,3,o);
/* barba de cipó */[56,62,68,74,80,86].forEach(function(x,n){var l=10+(n*5)%9;L(F[2],x,98,x+(n%2),98+l,2);R(F[0],x,98+l,3,3)})},'#170e08')})}
function lua(f,ira,pose,eco){/* eco: cópia, com a lanterna apagada */return memo('L4'+f+ira+pose+(eco||0),function(){return pix(132,130,function(E,R,L,p){
var s=PASSO[f]*2,c=['#5d4f8f','#392f63','#1f1940'],e=['#483c76','#2a2250','#151030'],o=ira?'#ff6ac0':'#8fd8ff',O=['#f4efe0','#cfc6ae','#8e8470'],A=ira?['#fff','#ffb0e0','#c04a98']:['#ffffff','#cfd8ff','#7a88d8'];
/* barra esfarrapada do manto, com pontas que ondulam */for(var n=0;n<11;n++){var x=36+n*6,l=18+((n*7)%11)+(n%2?s:-s)*1.5;curva(E,[[x,92],[x+(x-66)*.18+s*.6,92+l]],6.5,1.2,n%2?c:e)}
E(66,78,30,30,c);E(66,60,26,20,c);for(n=0;n<7;n++)L(n%2?c[2]:c[0],44+n*7,66,40+n*8.5,104,1);R('#d9b45a',46,82,41,3);R('#fff0a8',46,82,41,1);E(66,84,5,5,['#fff0a8','#e0a82e','#96640e']);E(66,84,2.4,2.4,o);
/* ombreiras de osso */E(42,56,12,8,O);E(90,56,12,8,O);R(O[2],34,59,16,1);R(O[2],82,59,16,1);
/* capuz e caveira */curva(E,[[52,46],[50,26],[66,10]],11,7,e);curva(E,[[80,46],[82,26],[66,10]],11,7,e);E(66,34,19,20,c);E(66,37,14,15,'#0c0820');E(66,36,11,11,O);R(O[1],60,44,13,6);R('#0c0820',57,32,7,7);R('#0c0820',69,32,7,7);R(o,59,34,4,4);R(o,71,34,4,4);R('#fff',59,34,2,2);R('#fff',71,34,2,2);R('#0c0820',65,41,3,3);for(n=0;n<4;n++)R('#0c0820',61+n*3,46,1,4);
/* coroa de lua */[[52,22],[58,16],[66,12],[74,16],[80,22]].forEach(function(q){R('#e0a82e',q[0]-1,q[1]-3,3,6);R('#fff0a8',q[0]-1,q[1]-3,1,4)});E(66,8,5,5,A);E(68,6,3.6,3.6,e[1]);
/* lanterna */curva(E,[[42,64],[28,72]],7,5,c);E(25,74,4,4,O);R('#4c5258',22,77,7,2);R('#4c5258',19,80,13,3);R(eco?'#23283a':o,20,83,11,11);if(!eco)R('#fff',23,85,5,7);R('#4c5258',19,94,13,3);R('#4c5258',25,83,1,11);
/* foice: a lâmina nasce na ponta do cabo */function foi(l){curva(E,l.map(function(q){return[q[0]+1,q[1]+2]}),5,1.2,[A[2],A[2],A[2]]);curva(E,l,4,.8,A)}
if(pose===1){curva(E,[[90,64],[102,56]],7,5,c);L('#6e4c2c',80,70,116,44,3);L('#a07a4c',80,69,116,43,1);E(103,54,4,4,O);foi([[115,43],[126,52],[127,70],[114,86]])}
else if(pose===2){curva(E,[[90,62],[104,44]],7,5,c);L('#6e4c2c',110,72,98,10,3);L('#a07a4c',110,72,98,10,1);E(105,41,4,4,O);foi([[98,9],[112,6],[124,14],[127,32]])}
else{curva(E,[[90,64],[100,70]],7,5,c);L('#6e4c2c',102,120,101,14,3);L('#a07a4c',102,120,101,14,1);E(102,72,4,4,O);foi([[101,13],[114,8],[125,16],[127,34]])}},'#0a0718')})}
var ART={rubro:rubro,neve:neve,raiz:raiz,lua:lua},ESC={rubro:2.3,neve:2.2,raiz:2.2,lua:2.1};
function broto(f){return memo('bro'+f,function(){return pix(36,46,function(E,R,L){var s=PASSO[f];curva(E,[[18,42],[17,30],[18+s,20]],5,3,['#a07a4c','#6e4c2c','#402a18']);curva(E,[[17,34],[7,28+s]],2.5,1.5,['#86623c','#563a22','#301e12']);curva(E,[[18,32],[29,27-s]],2.5,1.5,['#86623c','#563a22','#301e12']);E(18+s,14,12,10,['#d8ff8a','#7ad048','#2f7a34']);E(6,26+s,5,4,['#a8e05a','#4f9a3a','#235a2a']);E(30,25-s,5,4,['#a8e05a','#4f9a3a','#235a2a']);E(18+s,15,5,5,['#fff','#ffe98a','#e0a030']);R('#402a18',14+s,27,2,2);R('#402a18',20+s,27,2,2)},'#170e08')})}
/* pilares, lápides e altar */
var TP={rubro:['#a88a80','#6e5450','#3e2c2e'],neve:['#e8f6ff','#9ab8d0','#56748e'],raiz:['#a8a88a','#6e7458','#3e4632'],lua:['#a8a4b8','#6c6882','#3c3a52']};
function pilar(k,m){return memo('pl'+k+m,function(){return pix(34,64,function(E,R,L,p){var c=TP[k];
if(k==='lua'){R(c[1],6,22,22,38);E(17,23,11,10,c);R(c[0],6,24,3,34);R(c[2],25,24,3,34);R(c[2],15,24,4,16);R(c[2],11,28,12,4);R(c[2],11,46,13,1);R(c[2],11,50,9,1);R(c[1],3,56,28,6);R(c[0],3,56,28,2);if(m%2){L(c[2],22,16,16,30,1);E(8,57,5,3,['#8aa862','#5f7d42','#3a5028'])}else{R('#b83a4a',20,53,3,3);R('#4f9a3a',21,55,1,4)}return}
if(k==='neve'){for(var j=0;j<56;j++){var l=Math.min(11,2+j*.45);for(var a=-l;a<l;a++)p(17+a+(m%2?-1:1)*(56-j)*.08,4+j,a<-l*.35?c[0]:a>l*.35?c[2]:c[1])}L('#dff6ff',12,26,14,48,2);L('#4ff0ff',17,24,17,40,1);L('#4ff0ff',13,30,21,30,1);L('#4ff0ff',14,36,20,36,1);E(17,60,13,3,['#fff','#dcebf7','#9fbcd8']);return}
if(k==='raiz'){E(17,20,14,12,m%2?['#ff9a7a','#d0443c','#8a2428']:['#ffe08a','#d89a3a','#8a5a1c']);E(17,27,14,4,['#f0e6cc','#c8b896','#8a7a5c']);[[10,14],[20,11],[25,18],[15,20]].forEach(function(q){E(q[0],q[1],2.3,1.8,'#fff3e0')});curva(E,[[17,28],[16,58]],5,7,['#fff3d6','#dcc6a0','#a68a68']);E(8,58,5,3,['#a8e05a','#4f9a3a','#235a2a']);E(26,59,6,3,['#a8e05a','#4f9a3a','#235a2a']);return}
R(c[1],6,10,22,48);R(c[0],6,10,4,48);R(c[2],24,10,4,48);R(c[0],4,6,26,6);R(c[2],4,11,26,1);R(c[1],3,54,28,7);R(c[0],3,54,28,2);L(c[2],12,20,18,32,1);L(c[2],18,32,15,40,1);R('#c83a14',15,22,4,14);R('#ff8a2a',16,23,2,12);R('#ff8a2a',13,28,8,2);if(m%2)R(c[2],6,10,7,5)})})}
function altar(k,on){return memo('al'+k+on,function(){return pix(60,62,function(E,R,L){var c=TP[k],l=LD[k].cor;R(c[2],5,44,50,13);R(c[1],5,44,50,9);R(c[0],5,44,50,2);R(c[1],10,30,40,15);R(c[0],10,30,40,2);R(c[2],10,43,40,2);R(c[2],46,32,4,11);R(c[0],7,25,46,6);R(c[1],7,29,46,3);
/* símbolo */var g=on?l:c[2];R(c[2],22,33,16,11);if(k==='rubro'){L(g,24,35,27,40,2);L(g,35,35,32,40,2);R(g,27,39,6,4)}else if(k==='neve'){R(g,29,34,2,9);L(g,25,36,34,41,1);L(g,34,36,25,41,1)}else if(k==='raiz'){R(g,29,37,2,6);E(30,36,4,2.5,g)}else{E(30,38,4.5,4.5,g);E(32,37,3.5,3.5,c[2])}
E(30,22,13,5,c);E(30,20,10,3,on?[l,l,l]:['#2a2420','#2a2420','#2a2420']);[10,48].forEach(function(x){R('#f6f1e2',x,18,3,8);R('#e0d6b8',x+2,18,1,8);if(on){E(x+1,15,1.5,2.6,['#fff3b0','#ffb02e','#f07a1e'])}})})})}
/* chão da arena: círculo antigo com runas, feito uma vez */
var CHAO={rubro:['#4a322c','#5c3e34','#3a2622','#ff8a2a','#2a1816'],neve:['#c4d8e8','#dcebf6','#a4bed4','#5fc8f0','#86a4be'],raiz:['#4f6b34','#5f7d3e','#3e5828','#c8f07a','#324820'],lua:['#4c4860','#5a5670','#3c384e','#b9a0ff','#2e2a40']};
function chao(k){return memo('ch'+k,function(){var n=184,c=document.createElement('canvas'),g=c.getContext('2d'),q=CHAO[k],x,y;c.width=c.height=n*2;for(y=0;y<n;y++)for(x=0;x<n;x++){var dx=x-n/2+.5,dy=y-n/2+.5,d=Math.hypot(dx,dy),h=hsh(x>>1,y>>1),lim=86+Math.sin(Math.atan2(dy,dx)*9)*3+(h%7)-3,cor=null;if(d>lim)continue;if(d>lim-10&&h%10<(d-lim+10))continue;cor=q[h%11===0?1:h%13===0?2:0];if(Math.abs(d-70)<1.6||Math.abs(d-62)<.8||Math.abs(d-26)<1.2)cor=h%5?q[4]:cor;g.fillStyle=cor;g.fillRect(x*2,y*2,2,2)}
/* runas */for(var r=0;r<12;r++){var a=r*.5236,cx=n/2+Math.cos(a)*66,cy=n/2+Math.sin(a)*66;g.fillStyle=q[3];g.globalAlpha=.75;for(y=-2;y<3;y++)for(x=-2;x<3;x++)if((hsh(r*5+Math.abs(x),y+40+k.length)%5)<2||!x&&y)g.fillRect((cx+x|0)*2,(cy+y|0)*2,2,2);g.globalAlpha=1}
/* estrela central e detalhes */g.strokeStyle=q[4];g.lineWidth=3;g.beginPath();for(r=0;r<=5;r++){a=-1.57+r*2.513;g[r?'lineTo':'moveTo'](n+Math.cos(a)*50,n+Math.sin(a)*50)}g.stroke();
for(r=0;r<26;r++){var h2=hsh(r*17+k.length,r*3+1),w=20+h2%58,a2=(h2>>8)%628/100;x=n/2+Math.cos(a2)*w|0;y=n/2+Math.sin(a2)*w|0;if(k==='rubro'){g.fillStyle='#1c0e0c';g.fillRect(x*2,y*2,10,2);g.fillRect(x*2+6,y*2+2,2,6);g.fillStyle='#c83a14';g.fillRect(x*2+2,y*2,4,1)}else if(k==='neve'){g.fillStyle='#fff';g.fillRect(x*2,y*2,8,2);g.fillRect(x*2+2,y*2-2,4,2)}else if(k==='raiz'){g.fillStyle=['#ffe98a','#ff9ac4','#fff'][r%3];g.fillRect(x*2,y*2,4,4);g.fillStyle='#2c4a1e';g.fillRect(x*2+1,y*2+4,2,4)}else{g.fillStyle='#d8d2c2';g.fillRect(x*2,y*2,8,2);g.fillRect(x*2-2,y*2-2,2,2);g.fillRect(x*2+8,y*2+2,2,2)}}return c})}

/* ---------- as arenas no mundo ---------- */
var NAT={arvore:1,pedra:1,arbusto:1};
var ENF={rubro:[[-3,-2],[3,-2],[-3,2],[3,2]],neve:[[-5,-4],[5,-4],[-5,4],[5,4],[-5,0],[5,0],[-2,5],[2,5]],raiz:[[-5,-4],[5,-4],[-5,3],[5,3],[-3,5],[3,5],[-5,0],[5,0]],lua:[[-4,-4],[4,-4],[-5,-1],[5,-1],[-4,4],[4,4],[-5,2],[5,2]]};
function livre(x,y){for(var b=-RA;b<=RA;b++)for(var a=-RA;a<=RA;a++){var i=(y+b)*N+x+a,o=W.o[i];if(W.g[i]===1||P.floor&&P.floor[i]||o&&!NAT[o.t])return false}return true}
function longe(x,y,m){var l=[];if(P.vila85&&P.vila85.praca)l.push([P.vila85.praca[0]+5,P.vila85.praca[1]+4,17]);(P.caves||[]).forEach(function(i){l.push([i%N,i/N|0,8])});(P.casas||[]).forEach(function(c){if(!c.del)l.push([c.i%N,c.i/N|0,9])});(P.villages||[]).forEach(function(v){l.push([v[0],v[1],8])});(P.pois||[]).forEach(function(p){l.push([p.x,p.y,8])});(P.bases||[]).forEach(function(b){l.push([b.i%N,b.i/N|0,9])});l.push([P.x/T,P.y/T,10]);for(var k in S().l)l.push([S().l[k].i%N,S().l[k].i/N|0,15]);return l.every(function(q){return Math.hypot(q[0]-x,q[1]-y)>q[2]*m})}
function achar(k){var t=LD[k].alvo;for(var m=1;m>.3;m-=.25)for(var r=0;r<60;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a+=Math.abs(b)===r?1:Math.max(1,2*r)){var x=t[0]+a,y=t[1]+b;if(x<RA+2||y<RA+2||x>N-RA-3||y>N-RA-3)continue;if(livre(x,y)&&longe(x,y,m))return y*N+x}return 0}
function criar(){var s=S();KS.forEach(function(k){if(s.l[k])return;var c=achar(k);if(!c)return;s.l[k]={i:c,v:0,d:-99};for(var b=-RA;b<=RA;b++)for(var a=-RA;a<=RA;a++)if(W.o[c+b*N+a])setObj(c+b*N+a,null);setObj(c-RA*N,{t:'altar102',k:k});ENF[k].forEach(function(p,n){setObj(c+p[1]*N+p[0],{t:'pilar102',k:k,m:n})})});semCapim()}
function semCapim(){for(var i in SEMG)delete SEMG[i];var s=S().l;for(var k in s)for(var b=-RA;b<=RA;b++)for(var a=-RA;a<=RA;a++)if(Math.hypot(a,b)<RA+.4)SEMG[s[k].i+b*N+a]=1}
function naArena(i){var s=P.lend&&P.lend.l;for(var k in s){var c=s[k].i;if(Math.abs(i%N-c%N)<=RA&&Math.abs((i/N|0)-(c/N|0))<=RA)return k}return null}
var mg=migrate;migrate=function(){mg();if(P.lend){semCapim();return}S();criar();P.lend.novo=1};
/* ninguém constrói em cima da arena */
var cp=canPlace;canPlace=function(){return !P.cv&&P.lend&&placing!=='demolir'&&naArena(front())?false:cp()};
var pl=place;place=function(){if(!P.cv&&P.lend&&placing&&naArena(front()))return toast('Este chão pertence a uma lenda');pl()};

/* ---------- a luta ---------- */
var LT=null,INTRO=0,DUR=4.6,FIM=0,FOI=[],VISTO=0;
function chefe(){return LT&&LT.e}
function perto(e){return Math.hypot(P.x-e.x,P.y-e.y)}
function pausaH(){var H=window.HORDAS97&&HORDAS97._.H();if(!H||H.off)return false;return !!H.at||H.prox<=day()&&G.time%1440>=1080}
function falta(k){var l=S().l[k],h=G.time%1440;if(l.v&&day()-l.d<5)return'Volta em '+(5-day()+l.d)+(5-day()+l.d>1?' dias':' dia');if(LD[k].noite&&h>300&&h<1140)return'Só à noite (das 19h às 5h)';if(pausaH())return'Há uma horda a caminho';if(!l.pago&&!canPay(LD[k].of))return'Falta: '+cost(LD[k].of);return''}
function despertar(k){var l=S().l[k],d=LD[k];if(LT||falta(k))return toast(falta(k)||'A lenda já acordou');if(!l.pago)pay(d.of);l.pago=1;l.vis=1;l.ja=1;close_();saveGame();
var c=px(l.i),m=1+.15*Math.min(6,l.v);G8.limpa();FOI=[];foes=foes.filter(function(e){return e.h97});
var e={x:c[0],y:c[1]-20,k:d.k,hp:Math.round(d.hp*m),c:1.4,w:0,d:0,hurt:-9,chefe:1,l102:1,mv:0,sal:0};e.max=e.hp;/* os bichos fogem da arena */wild.forEach(function(a){var dx=a.x-c[0],dy=a.y-c[1],q=Math.hypot(dx,dy)||1;if(q<7*T){a.x=c[0]+dx/q*7.4*T;a.y=c[1]+dy/q*7.4*T;solta(a)}});LT={k:k,e:e,cx:c[0],cy:c[1],t:0,som:0,fora:0};foes.push(e);INTRO=DUR;
/* o jogador fica perto do altar, de frente para a lenda */P.dx=0;P.dy=1;som(k,0)}
function som(k,f){var t={rubro:[[55,1.6,'sawtooth'],[41,2,'sawtooth']],neve:[[440,1.2,'triangle'],[330,2,'triangle']],raiz:[[70,1.2,'square'],[52,2,'sawtooth']],lua:[[660,1.6,'sine'],[220,2.2,'triangle']]}[k][f];beep(t[0],t[1],t[2],.15);if(k==='neve')for(var n=0;n<5;n++)setTimeout(function(n){return function(){beep(t[0]+n*(f?-22:40),.35,'triangle',.08)}}(n),n*130)}
function novo(k,x,y,o){var e={x:x,y:y,k:k,hp:KIND[k][0],max:KIND[k][0],c:1.2,w:Math.random()*6,d:0,hurt:-9,l102:1};for(var q in o||{})e[q]=o[q];foes.push(e);return e}
function conta(k){return foes.filter(function(e){return e.k===k&&e.hp>0}).length}
/* ninguém sai da arena: a borda segura como parede */
function segura(e){var dx=e.x-LT.cx,dy=e.y-LT.cy,d=Math.hypot(dx,dy),m=(RA-.35)*T;if(d>m){e.x=LT.cx+dx/d*m;e.y=LT.cy+dy/d*m;return true}return false}
function dentroA(x,y){return Math.hypot(x-LT.cx,y-LT.cy)<(RA+.3)*T}
function ponto(r){for(var n=0;n<40;n++){var a=Math.random()*6.28,q=Math.random()*3.8*T,x=LT.cx+Math.cos(a)*q,y=LT.cy+Math.sin(a)*q;if(passa((y/T|0)*N+(x/T|0))&&Math.hypot(x-P.x,y-P.y)>(r||0)&&!preso(x,y))return[x,y]}return[LT.cx,LT.cy]}
function corre(e,v,dt){var x=e.x,y=e.y;e.mv=1;moveBody(e,Math.cos(e.g)*v*dt,Math.sin(e.g)*v*dt);var bateu=Math.hypot(e.x-x,e.y-y)<v*dt*.35;return segura(e)||bateu}
function chega(e,v,dt){e.mv=1;G8.anda(e,P.x,P.y,v,dt);segura(e)}
function bate(n){G8.dano(n)}
function furia(e,f){if(e.ira||e.hp/e.max>f)return;e.ira=1;e.c=1.2;G8.treme(.6);som(LT.k,1);toast(LD[LT.k].n+' está em fúria!');for(var n=0;n<6;n++)burst(e.x+Math.random()*120-60,e.y-Math.random()*120,LD[LT.k].cor)}
function golpe(e,d,r){/* ataque de perto, com um instante de aviso */if(e.c<0&&d<105&&!e.repete&&Math.random()<.5){e.repete=1;e.ac=9;e.prep=.38;var g=Math.atan2(P.y-e.y,P.x-e.x);G8.area(e.x+Math.cos(g)*62,e.y+Math.sin(g)*56,r||72,.38,KIND[e.k][2],LD[LT.k].cor);return true}if(e.c<0)e.repete=0;return false}
var IA={
rubro:function(e,dt,d,g,rap){furia(e,.5);
if(e.tonto>0){e.tonto-=dt;e.pose=3;if(CFG.part&&Math.random()<dt*8)parts.push({x:e.x+Math.random()*80-40,y:e.y-150,vx:0,vy:-60,l:.5,c:'#ffe98a'});if(e.tonto<=0)e.c=.7;return}
if(e.corre>0){e.corre-=dt;e.pose=1;if(d<84&&!e.deu){e.deu=1;bate(22);moveBody(P,Math.cos(e.g)*70,Math.sin(e.g)*70)}if(e.ira&&(e.rt=(e.rt||0)-dt)<0){e.rt=.16;G8.nuvem({x:e.x,y:e.y+14,r:44,t:2.2,arte:'poca',n:4})}
var pil=null;for(var b=-1;b<2&&!pil;b++)for(var a=-1;a<2;a++){var i=tileOf(e)+b*N+a,o=W.o[i];if(o&&o.t==='pilar102'){var q=px(i);if(Math.hypot(q[0]-e.x-Math.cos(e.g)*34,q[1]-e.y-Math.sin(e.g)*34)<62)pil=q}}
var par=corre(e,560,dt);if(pil&&(par||Math.hypot(pil[0]-e.x,pil[1]-e.y)<66)){e.corre=0;e.ain=0;e.tonto=3;G8.treme(.7);beep(60,.6,'square',.14);burst(pil[0],pil[1]-40,'#a88a80');burst(pil[0],pil[1],'#ff8a2a');toast('Ela bateu no pilar! Ataque agora!');return}
if(par)e.corre=0;if(e.corre<=0){if(e.ain>0){e.ain--;e.ac=1;e.g=g;e.prep=.55}else e.c=1.5/rap}return}
if(e.prep>0){e.prep-=dt;e.pose=e.ac===2?2:e.ac===1?1:2;if(e.ac===1&&e.prep>.25)e.g=g;if(e.prep<=0){if(e.ac===1){e.corre=.95;e.deu=0;beep(90,.7,'sawtooth',.12)}else if(e.ac===2){G8.treme(.6);for(var n=0;n<(e.ira?10:6);n++){var a=n*6.283/(e.ira?10:6),x=e.x+Math.cos(a)*215,y=e.y+Math.sin(a)*190;if(dentroA(x,y))G8.area(x,y,46,.45,14,'#ff8a2a','fogo',e.ira?2.4:0)}e.c=1.7/rap}else e.c=1/rap}return}
if(golpe(e,d))return;if(e.c<0){var r=Math.random();if(d<170&&r<.55){e.ac=2;e.prep=1;G8.area(e.x,e.y,165,1,21,'#ff5a2a')}else if(r<.72){e.ac=1;e.g=g;e.prep=.85;e.ain=e.ira?1:0;beep(70,.5,'sawtooth',.1)}else{e.ac=3;e.prep=.5;for(n=0;n<(e.ira?8:5);n++){a=Math.random()*6.28;r=n?70+Math.random()*190:0;x=P.x+Math.cos(a)*r;y=P.y+Math.sin(a)*r;if(dentroA(x,y))G8.area(x,y,58,1+n*.14,15,'#ff8a2a','meteoro',2.6)}e.c=2.2/rap}return}
if(d>85)chega(e,KIND[e.k][1]*rap,dt)},
neve:function(e,dt,d,g,rap){furia(e,.5);
if(e.ira&&(e.ne=(e.ne||2)-dt)<0){e.ne=1.9;G8.area(P.x,P.y,50,.9,12,'#8fe0ff','gelo')}
if(e.cansa>0){e.cansa-=dt;e.pose=3;e.mv=0;if(e.cansa<=0)e.c=.5;return}
if(e.corre>0){e.corre-=dt;e.pose=1;e.sal=Math.sin(Math.min(1,1-e.corre/.42)*3.14)*46;if(d<72&&!e.deu){e.deu=1;bate(15)}if(corre(e,640*(e.ira?1.1:1),dt))e.corre=Math.min(e.corre,.06);if(CFG.part)parts.push({x:e.x-Math.cos(e.g)*50,y:e.y+10,vx:Math.random()*80-40,vy:-60,l:.4,c:'#dff6ff'});if(e.corre<=0){e.sal=0;if(e.ain>0){e.ain--;e.ac=1;e.prep=.42/rap}else{e.cansa=1.9;toast('A loba cansou: ataque!')}}return}
if(e.prep>0){e.prep-=dt;e.pose=e.ac===3?2:0;if(e.ac===1)e.g=g;if(e.prep<=0){if(e.ac===1){e.corre=.42;e.deu=0;beep(300,.25,'sawtooth',.07)}else if(e.ac===2){e.sopro=1.1;e.g=g}else if(e.ac===3){for(var n=conta('lobo');n<(e.ira?3:2);n++){var p=ponto(200);novo('lobo',p[0],p[1],{hp:50,max:50,lc:1});burst(p[0],p[1],'#dff6ff')}for(n=1;n<7;n++){var x=e.x+Math.cos(g)*n*74,y=e.y+Math.sin(g)*n*74;if(dentroA(x,y))G8.area(x,y,44,.3+n*.12,14,'#8fe0ff','gelo')}e.c=1.6/rap}else e.c=.9/rap}return}
if(e.sopro>0){e.sopro-=dt;e.pose=1;e.mv=0;var da=((g-e.g+9.425)%6.283)-3.1416;e.g+=Math.max(-1.1*dt,Math.min(1.1*dt,da));if((e.st=(e.st||0)-dt)<0){e.st=.07;var b=Math.cos(e.g)<0?-1:1;G8.tiro(e.x+b*100,e.y-52,Math.atan2(P.y-10-(e.y-52),P.x-(e.x+b*100))*.35+e.g*.65+(Math.random()-.5)*.5,360,'gelo',4,'#dff6ff');if(Math.random()<.4)beep(1400+Math.random()*600,.06,'sine',.03)}if(e.sopro<=0)e.c=1.4/rap;return}
if(golpe(e,d,66))return;if(e.c<0){var r=Math.random();if(r<.48){e.ac=1;e.prep=.7;e.ain=2;beep(200,.4,'sawtooth',.09)}else if(r<.76||conta('lobo')>1){e.ac=2;e.prep=.6;e.g=g}else{e.ac=3;e.prep=1;som('neve',0)}return}
/* ronda o jogador em círculo antes de atacar */e.mv=1;var v=KIND[e.k][1]*rap,a=Math.atan2(e.y-P.y,e.x-P.x)+.75*(e.lado||1),R_=210;if(!G8.anda(e,P.x+Math.cos(a)*R_,P.y+Math.sin(a)*R_*.85,v,dt)||segura(e))e.lado=-(e.lado||1)},
raiz:function(e,dt,d,g,rap){furia(e,.35);var br=conta('broto102');
if(!e.p1&&e.hp/e.max<.7||!e.p2&&e.hp/e.max<.4){if(!e.p1)e.p1=1;else e.p2=1;for(var n=0;n<(e.p2?4:3);n++){var p=null;for(var t=0;t<12&&!p;t++){p=ponto(90);if(foes.some(function(f){return Math.hypot(f.x-p[0],f.y-p[1])<(f.chefe?130:100)}))p=t<11?null:p}novo('broto102',p[0],p[1]);burst(p[0],p[1],'#8fe05a')}br=conta('broto102');e.prep=0;G8.treme(.5);toast('Ele se enraizou! Destrua os brotos');beep(330,.8,'triangle',.1)}
e.esc=br;if(br){e.hp=Math.min(e.max,e.hp+br*4*dt);e.pose=2;if((e.rt=(e.rt||1)-dt)<0){e.rt=1.5/rap;G8.area(P.x,P.y,54,.9,10,'#8fe05a','raiz')}return}
if(e.fila>0){e.pose=1;if((e.ft-=dt)<0){e.ft=e.ira?.27:.36;e.fila--;G8.area(P.x+P.dx*20,P.y+P.dy*20,56,.8,12,'#8fe05a','raiz');beep(110,.12,'square',.06)}if(!e.fila)e.c=1.6/rap;return}
if(e.prep>0){e.prep-=dt;e.pose=e.ac===1?1:2;if(e.prep<=0){if(e.ac===1){e.fila=e.ira?8:5;e.ft=0}else if(e.ac===2){var m=e.ira?16:11;for(n=0;n<m;n++)G8.tiro(e.x,e.y-34,n*6.283/m+Math.random()*.15,215+(e.ira?40:0),'semente',7,'#a07a4c');if(e.ira){var o=e;setTimeout(function(){if(LT&&LT.e===o&&o.hp>0&&!UI)for(var n=0;n<m;n++)G8.tiro(o.x,o.y-34,(n+.5)*6.283/m,235,'semente',7,'#a07a4c')},520)}beep(160,.3,'square',.09);e.c=1.8/rap}else{G8.treme(.5);e.c=2/rap}}return}
if(e.c<0){var r=Math.random();if(d<165&&r<.6){e.ac=4;e.prep=1;G8.area(e.x,e.y,165,1.1,15,'#8fe05a','raiz')}else if(r<.62){e.ac=1;e.prep=.6}else{e.ac=2;e.prep=.7}return}
if(d>110)chega(e,KIND[e.k][1]*rap,dt)},
lua:function(e,dt,d,g,rap){furia(e,.3);e.flu=1;
if(!e.p1&&e.hp/e.max<.6||!e.p2&&e.hp/e.max<.3){if(!e.p1)e.p1=1;else e.p2=1;ecos(e,e.p2?3:2)}
if(e.some>0){e.some-=dt;e.mv=0;if(e.some<=0){e.x=e.nx;e.y=e.ny;e.som2=0;burst(e.x,e.y-40,'#b9a0ff');beep(240,.3,'triangle',.1);e.ac=2;e.prep=.7/Math.sqrt(rap);G8.area(e.x,e.y+6,118,e.prep,16,'#b9a0ff')}return}
if(e.prep>0){e.prep-=dt;e.pose=e.ac===2?2:e.ac===1?2:1;if(e.prep<=0){if(e.ac===2){e.pose=1;e.gp=.3;beep(700,.18,'sawtooth',.08);e.c=1.6/rap}else if(e.ac===1){e.lanc=1.5;FOI.push({x:e.x,y:e.y-50,x0:e.x,y0:e.y-50,x1:P.x+Math.cos(g)*90,y1:P.y+Math.sin(g)*90,t:0,d:1.5});if(e.ira)FOI.push({x:e.x,y:e.y-50,x0:e.x,y0:e.y-50,x1:P.x+Math.cos(g+1)*240,y1:P.y+Math.sin(g+1)*240,t:0,d:1.7});beep(520,.4,'sawtooth',.07);e.c=1.9}else{for(var n=-2;n<3;n++)G8.tiro(e.x,e.y-50,Math.atan2(P.y-e.y+40,P.x-e.x)+n*.24,280,'alma',9,'#8fd8ff');if(e.ira)for(n=0;n<8;n++)G8.tiro(e.x,e.y-50,n*.785+.3,205,'alma',9,'#ff6ac0');beep(420,.3,'sine',.1);e.c=1.5/rap}}return}
if(e.gp>0){e.gp-=dt;e.pose=1}
if(golpe(e,d,76))return;if(e.c<0){var r=Math.random();if(r<.45){var p=[P.x-P.dx*84,P.y-P.dy*84];if(preso(p[0],p[1])||!dentroA(p[0],p[1]))p=ponto(0);e.nx=p[0];e.ny=p[1];e.some=.75;e.pose=0;burst(e.x,e.y-40,'#b9a0ff');beep(900,.35,'sine',.08)}else if(r<.72){e.ac=1;e.prep=.6}else{e.ac=3;e.prep=.6}return}
if(d>120)chega(e,KIND[e.k][1]*rap,dt)}};
function ecos(e,n){foes.forEach(function(f){if(f.eco){f.hp=0;f.sumiu=1}});var t=[];for(var i=0;i<=n;i++){var a=i*6.283/(n+1)+.6,x=P.x+Math.cos(a)*200,y=P.y+Math.sin(a)*180;if(preso(x,y)||!dentroA(x,y)){var p=ponto(120);x=p[0];y=p[1]}t.push([x,y])}var q=t.splice(Math.random()*t.length|0,1)[0];burst(e.x,e.y-40,'#b9a0ff');e.x=q[0];e.y=q[1];e.prep=0;e.some=0;e.c=1.6;t.forEach(function(p){novo('eco102',p[0],p[1],{eco:1,semS:1,t:11,c:1.2+Math.random()*2.5,ira:e.ira});burst(p[0],p[1]-40,'#b9a0ff')});toast('Acerte o verdadeiro: só ele faz sombra');beep(880,.9,'sine',.1)}
function menor(e,dt){e.c-=dt;var d=perto(e);e.mv=0;
if(e.k==='eco102'){e.pose=e.prep>0?2:0;if((e.t-=dt)<0){e.hp=0;e.sumiu=1;return}if(e.prep>0){e.prep-=dt;if(e.prep<=0){G8.tiro(e.x,e.y-50,Math.atan2(P.y-e.y+40,P.x-e.x),250,'alma',6,'#8fd8ff');e.c=3.6}return}if(e.c<0){e.prep=.6;return}if(d>170){e.mv=1;G8.anda(e,P.x,P.y,60,dt)}return}
if(e.k==='lobo'){if(d>54)G8.anda(e,P.x,P.y,140,dt);else if(e.c<0){e.c=1.25;bate(8)}segura(e)}}
/* foice que vai e volta */
function foices(dt){FOI=FOI.filter(function(f){f.t+=dt;var q=f.t/f.d,u=Math.sin(Math.min(1,q)*3.1416),e=LT.e;if(q>.5){f.x0=e.x;f.y0=e.y-50}f.x=f.x0+(f.x1-f.x0)*u;f.y=f.y0+(f.y1-f.y0)*u+Math.sin(q*6.28)*40;if(Math.hypot(f.x-P.x,f.y-P.y+6)<46&&!(f.ok>clock)){f.ok=clock+.8;bate(11)}return q<1})}
function roda(e,dt){e.c-=dt;e.mv=0;e.pose=0;IA[LT.k](e,dt,perto(e),Math.atan2(P.y-e.y,P.x-e.x),e.ira?1.35:1)}
var NOTA={rubro:[65,65,78,65,58,65,87,78],neve:[147,175,196,175,147,131,147,220],raiz:[73,82,73,98,73,65,73,110],lua:[165,196,233,196,165,156,165,247]};
function musica(dt){if((LT.som-=dt)>0)return;var n=LT.n=(LT.n||0)+1,e=LT.e;LT.som=e.ira?.24:.32;var f=NOTA[LT.k][(n/2|0)%8];if(n%2)beep(f,.3,'triangle',.07,1);if(n%4===1)beep(48,.16,'sine',.12,1);if(n%8===5)beep(f*3,.4,'sine',.03,1)}
function para(t){G8.limpa();FOI=[];foes=foes.filter(function(e){return !e.l102});LT=null;INTRO=0;FIM=0;if(t)toast(t)}
var ue=updateEnemies;updateEnemies=function(dt){if(LT&&P.cv)para();if(!LT){ue(dt);if(G8.tremor()>0&&!P.cv)G8.efeitos(dt);reliquias(dt);return}
var h0=P.hp,meus=foes.filter(function(e){return e.l102});foes=foes.filter(function(e){return !e.l102&&e.h97});ue(dt);foes=foes.filter(function(e){return e.h97});
var h1=P.hp;LT.t+=dt;foes=foes.concat(meus);var e=LT.e;
if(INTRO>0){INTRO-=dt;if(INTRO<1.9&&!LT.rug){LT.rug=1;som(LT.k,1);G8.treme(1);for(var n=0;n<8;n++)burst(e.x+Math.random()*160-80,e.y-Math.random()*130,LD[LT.k].cor)}if(INTRO<=0)dicaLuta()}
else if(FIM>0){FIM-=dt;if(CFG.part&&Math.random()<dt*26)burst(e.x+Math.random()*170-85,e.y-Math.random()*170+20,[LD[LT.k].cor,'#fff','#ffd23f'][Math.random()*3|0]);if(FIM<=0)return venceu()}
else if(P.hp>0){meus.forEach(function(f){if(f.hp>0&&!f.chefe)menor(f,dt)});if(e.hp>0)roda(e,dt);foices(dt);musica(dt);
if(e.hp<=0){e.hp=1;FIM=3;e.morre=1;e.pose=3;e.sal=0;e.esc=0;G8.limpa();FOI=[];meus.forEach(function(f){if(f!==e)f.hp=0});G8.treme(1.2);som(LT.k,1);beep(40,1.8,'sawtooth',.16)}
foes=foes.filter(function(f){if(f.hp>0||!f.l102)return true;if(f.k==='lobo')corpses.push({k:'lobo',x:f.x,y:f.y,d:f.d||0,t:0});else{burst(f.x,f.y-30,f.eco?'#b9a0ff':'#8fe05a');burst(f.x,f.y-10,'#fff');if(f.eco&&!f.sumiu)G8.area(f.x,f.y,84,.55,10,'#b9a0ff')}return false});
/* longe demais: a lenda volta a dormir, a oferenda continua valendo */
if(Math.hypot(P.x-LT.cx,P.y-LT.cy)>13*T){if((LT.fora+=dt)>3)return para(LD[LT.k].n+' voltou a dormir. Sua oferenda ainda vale')}else LT.fora=0}
G8.efeitos(dt);if(P.hp<h1&&!LT.e.morre)P.hp=h1-(h1-P.hp)*OF99.protecao();if(FIM>0||INTRO>0)P.hp=Math.max(P.hp,Math.min(h0,h1));
reliquias(dt)};
function dicaLuta(){toast(LD[LT.k].f)}
var up=updatePlayer;updatePlayer=function(dt){var x=P.x,y=P.y;up(dt);if(LT&&INTRO>0){P.x=x;P.y=y;return}
if(!P.cv&&P.lend&&(VISTO-=dt)<0){VISTO=1;var l=P.lend.l;for(var k in l)if(!l[k].vis){var c=px(l[k].i);if(Math.hypot(c[0]-P.x,c[1]-P.y)<8.5*T){l[k].vis=1;C.titulo(LD[k].lug,'Uma lenda dorme aqui. Procure o altar');beep(330,.5,'triangle',.1);beep(220,.9,'triangle',.1);saveGame(true)}}if(P.lend.novo){P.lend.novo=0;toast('Dizem que quatro lendas dormem por aqui. Veja em Menu > Lendas')}}
if(count('rel_neve')&&P.sit==null){var dx=P.x-x,dy=P.y-y;if((dx||dy)&&Math.hypot(dx,dy)<40)moveBody(P,dx*.12,dy*.12);if(P.temp<34.2)P.temp=34.2}
if(count('rel_raiz')&&P.hp>0&&P.hp<100&&P.food>10){PAR=Math.hypot(P.x-x,P.y-y)<.2?PAR+dt:0;if(PAR>1.5)P.hp=Math.min(100,P.hp+2*dt)}};
var PAR=0;
function reliquias(dt){foes.forEach(function(e){if(!(e.queima>0)||e.hp<=0)return;e.queima-=dt;if(!(e.esc||e.some>0))e.hp=Math.max(1,e.hp-9*dt);e.ph=Math.min(e.ph||e.hp,e.hp);if(CFG.part&&Math.random()<dt*14)parts.push({x:e.x+Math.random()*30-15,y:e.y-10,vx:0,vy:-90,l:.4,c:Math.random()<.5?'#ff8a2a':'#ffd76a'})});
if(P.hp<=0&&P.lend&&count('rel_lua')&&P.lend.fx!==day()){P.lend.fx=day();P.hp=40;for(var n=0;n<5;n++)burst(P.x,P.y-10,'#8fd8ff');beep(520,.5,'sine',.1);beep(780,.9,'sine',.1);toast('A Lanterna das Almas trouxe você de volta!')}}
var at=attack;attack=function(){if(LT&&(INTRO>0||FIM>0))return;var pr=cool<=0&&P.sit==null,bes=P.eq==='besta99',l=foes.map(function(e){return[e,e.x,e.y,e.hp]});at();if(!pr)return;
l.forEach(function(v){var e=v[0];if(e.l102&&e.k!=='lobo'){e.x=v[1];e.y=v[2]}
if(e.chefe&&e.l102){/* corpo grande: alcança um pouco além do golpe comum */var dx=e.x-P.x,dy=e.y-P.y;if(e.hp===v[3]&&!bes&&Math.hypot(dx,dy)<128&&dx*P.dx+dy*P.dy>-30){e.hp-=danoArma();burst(e.x-dx*.4,e.y-dy*.4-20,LD[LT.k].cor)}
if(e.hp<v[3]){if(e.esc||e.some>0){e.hp=v[3];if(e.esc){beep(1200,.08,'triangle',.06);burst(e.x,e.y-50,'#8fe05a')}}else{if(e.tonto>0||e.cansa>0)e.hp-=(v[3]-e.hp)*(e.tonto>0?1:.5);e.hurt=clock;foes.forEach(function(f){if(f.eco){f.hp=0;f.sumiu=1}})/* o verdadeiro foi achado: as cópias somem */}}}
if(e.hp<v[3]&&count('rel_rubro'))e.queima=3})};
var pr_=press;press=function(k){if(LT&&INTRO>0&&!UI){if(k==='a'&&INTRO<DUR-.8&&INTRO>1.9)INTRO=1.95;return}pr_(k)};
/* no celular, um toque na tela também pula a apresentação */addEventListener('pointerdown',function(){if(LT&&INTRO>0&&!UI)press('a')});
function venceu(){var k=LT.k,d=LD[k],l=S().l[k],pri=!l.v;para();l.v++;l.d=day();l.pago=0;P.stats.lendas=(P.stats.lendas||0)+1;
var p={};p[d.mat]=pri?2:1;if(pri)p[d.rel]=1;p.nucleo98=pri?2:1;p[{rubro:'rubi98',neve:'safira98',raiz:'ambar98',lua:'cristal'}[k]]=pri?4:2;p.curativo=2;for(var q in p)recebe(q,p[q]);
var todas=KS.every(function(k){return S().l[k]&&S().l[k].v});saveGame();[262,330,392,523,659,784,1046].forEach(function(f,n){setTimeout(function(){beep(f,.4,'triangle',.11)},n*130)});
var V={cheia:1,f:'ok',els:[],back:close_,t0:performance.now()};V.draw=function(){var t=(performance.now()-V.t0)/1000,q=Math.min(1,t*1.6);V.els=[];box(0,0,1920,1080,'rgba(5,6,12,.82)');X.save();X.globalAlpha=.35*q;for(var n=0;n<14;n++){X.save();X.translate(960,390);X.rotate(n*.4488+t*.12);X.fillStyle=d.cor;X.beginPath();X.moveTo(0,0);X.lineTo(900,-60);X.lineTo(900,60);X.fill();X.restore()}X.restore();
X.globalAlpha=q;texto('Lenda vencida!',960,130,76,'#ffd23f','center',1400);var im=ART[k]((t*5|0)%4,0,0),e=Math.min(3.6,460/im.height);por(im,960,620,e);texto(d.n,960,682,52,'#fff4d6','center',1200);
var ks=Object.keys(p),w=196,x0=960-ks.length*w/2;ks.forEach(function(m,n){OF99.quadro(x0+n*w+6,706,w-12,152,REL[m]?'#ffd23f':'#c9a86a',REL[m]?'#3d2f1a':'#1f2940');icon(m,x0+n*w+w/2-38,720,76);texto('x'+p[m],x0+n*w+w-26,760,28,'#fff','right');texto(IT[m],x0+n*w+w/2,842,24,'#fff4d6','center',w-28)});
texto(pri?IT[d.rel]+': '+REL[d.rel][1]:'Ela volta mais forte em 5 dias.',960,898,28,'#8fe0ff','center',1500);if(todas&&pri)texto('Você venceu as quatro lendas. O povo vai cantar esta história!',960,166+14,30,'#ffe9b0','center',1400);
X.globalAlpha=1;V.els.push({id:'ok',x:760,y:930,w:400,h:104,fn:close_});OF99.quadro(760,930,400,104,'#ffd23f','#ffd23f');texto('Continuar',960,996,40,'#161616','center')};
V.key=function(k){if((k==='a'||k==='back'||k==='start')&&performance.now()-V.t0>900)close_()};UI=V}
/* câmera da apresentação */
var foco=window.FOCO98;window.FOCO98=function(){if(LT&&!P.cv&&(INTRO>0||FIM>0)){var q=INTRO>0?Math.min(1,(DUR-INTRO)*1.6,INTRO*1.8):Math.min(1,(3-FIM)*2,FIM*2);q=q*q*(3-2*q)*(INTRO>0?1:.6);return{x:P.x+(LT.e.x-P.x)*q,y:P.y+(LT.e.y-60-P.y)*q}}
/* na luta a câmera enquadra os dois: a cabeça do chefe não some no alto da tela */if(LT&&!P.cv){var dx=LT.e.x-P.x,dy=LT.e.y-110-P.y;return{x:P.x+Math.max(-190,Math.min(190,dx*.35)),y:P.y+Math.max(-170,Math.min(60,dy*.5))}}return foco&&foco()};
var sp=startPlay;startPlay=function(){if(LT)para();LT=null;INTRO=FIM=0;PAR=0;sp();if(!P.cv){var h=G8;h.limpa()}};

/* ---------- o que se vê na arena ---------- */
function achaFoe(x,y){for(var i=0;i<foes.length;i++)if(foes[i].x===x&&foes[i].y===y)return foes[i];return null}
var fr=frame;frame=function(k,a,d,f,x,y){var id=null;for(var n=0;n<4;n++)if(LD[KS[n]].k===k)id=KS[n];if(k==='eco102')id='lua';if(k==='broto102'){var b=achaFoe(x,y),ab=b&&clock-b.hurt<.13&&(clock*30|0)%2;X.drawImage(C.halo('#8fe05a'),x-60,y-80,120,120);return por(broto((clock*4|0)%4),x,y+24,2.2,0,ab?.4:1)}if(!id)return fr(k,a,d,f,x,y);
var e=achaFoe(x,y);if(!e)return;var eco=e.eco,q=e.mv===0&&id!=='lua'?(id==='raiz'||id==='rubro'?(clock*1.6|0)%2*0:0):(clock*(id==='neve'?10:id==='raiz'?4:6)|0)%4,im=ART[id](q,e.ira?1:0,e.pose||0,eco?1:0),esq=P.x<x,al=1,dy=0,M=ESC[id];if(id==='neve'&&e.corre>0)esq=Math.cos(e.g)<0;
if(id==='lua'){dy=-14+Math.sin(clock*2.6+x*.01)*6;if(!eco)X.drawImage(C.halo(e.ira?'#ff6ac0':'#8fd8ff'),x+(esq?88:-88)-90,y-150,180,180);else al=.72}else dy=Math.sin(clock*(id==='neve'?4:2.2))*1.5;
if(e.some>0){var s=e.some/.75;al*=Math.max(0,s>.6?(s-.6)/.4:0)}if(clock-e.hurt<.12&&(clock*30|0)%2)al*=.45;X.save();
if(!eco&&INTRO>0){var t=DUR-INTRO,g=Math.max(0,Math.min(1,(t-1)/1.5));g=g*g*(3-2*g);var hh=im.height*M;if(id==='rubro'){/* cai do céu e abre o chão */var h=Math.max(0,1-(t-1)/1.05);if(t<1){X.restore();return}dy-=h*h*900;if(t<2.1)im=ART.rubro(0,0,2)}
else if(id==='raiz'){/* brota do chão */X.beginPath();X.rect(x-260,y-420,520,444);X.clip();dy+=(1-g)*hh;X.translate(Math.sin(clock*40)*(g<1?3:0),0)}
else if(id==='neve'){/* surge do branco, uivando */al*=g;if(t>1.6&&INTRO>.9)im=ART.neve(0,0,2)}else{al*=g;dy-=(1-g)*90}if(INTRO<1.9&&INTRO>.7&&id!=='neve')im=ART[id](0,0,id==='lua'?2:id==='raiz'?2:2)}
if(e.morre){var u=Math.max(0,Math.min(1,(3-FIM)/2.6));al*=u<.5?1:Math.max(0,1-(u-.5)*2);X.translate(Math.sin(clock*55)*4*(1-u),0);if(u>.5)dy-=(u-.5)*60;if((clock*12|0)%3===0)X.filter='none'}
if(e.prep>0&&e.ac!==9)X.translate(Math.sin(clock*60)*2.5,0);
if(e.esc){X.globalAlpha=.35+.1*Math.sin(clock*6);X.drawImage(C.halo('#8fe05a'),x-210,y-320,420,420);X.globalAlpha=1}
por(im,x,y+26+dy-(e.sal||0),M,esq?1:0,al);X.restore()};
/* artes dos golpes */
function espeto(c,alt,lar,n_){return memo('es'+c.join('')+alt+n_,function(){return pix(56,alt+10,function(E,R,L,p){for(var n=0;n<n_;n++){var x=12+n*32/Math.max(1,n_-1),h=alt*(n===(n_/2|0)?1:.62);for(var j=0;j<h;j++){var l=Math.min(lar,1+j*.3);for(var a=-l;a<l;a++)p(x+a+(x-28)*(1-j/h)*.35,alt+6-h+j,a<-l*.3?c[0]:a>l*.35?c[2]:c[1])}}})})}
function sobe(n,c,M){var q=Math.min(1,(.5-n.t)*9);X.save();X.beginPath();X.rect(n.x-90,n.y-170,180,188);X.clip();por(c,n.x,n.y+18+(1-q)*c.height*M,M,0,Math.min(1,n.t*5));X.restore()}
Object.assign(G8.arte,{gelo:function(n){sobe(n,espeto(['#ffffff','#a8e4ff','#4a9ad8'],38,6,3),2)},raiz:function(n){sobe(n,espeto(['#c89a62','#7a5430','#40281a'],40,5,5),2)},
fogo:function(n){chama(n.x,n.y+14,1.5,Math.min(1,n.t*4))},meteoro:function(n){chama(n.x,n.y+14,2,Math.min(1,n.t*4))},
poca:function(n){var a=Math.min(1,n.t*1.5);X.globalAlpha=.75*a;X.fillStyle='#3a0f08';X.beginPath();X.ellipse(n.x,n.y+10,n.r,n.r*.7,0,0,7);X.fill();X.fillStyle='#c83a14';X.beginPath();X.ellipse(n.x,n.y+10,n.r*.86,n.r*.58,0,0,7);X.fill();X.fillStyle='#ff9a2e';X.beginPath();X.ellipse(n.x+Math.sin(clock*3+n.x)*4,n.y+10,n.r*.55,n.r*.34,0,0,7);X.fill();X.globalAlpha=1;for(var k=0;k<3;k++)chama(n.x+(k-1)*n.r*.5,n.y+16+(k%2)*6,.8,a)},
t_gelo:function(p){X.save();X.translate(p.x,p.y);X.rotate(clock*5+p.y);box(-9,-3,18,6,'#24506e');box(-3,-9,6,18,'#24506e');box(-7,-1.5,14,3,'#dff6ff');box(-1.5,-7,3,14,'#dff6ff');X.restore()},
t_semente:function(p){X.save();X.translate(p.x,p.y);X.rotate(Math.atan2(p.vy,p.vx));box(-12,-8,24,16,'#1a0f08');box(-10,-6,20,12,'#8a5a30');box(-10,-6,20,4,'#c89a62');box(-14,-6,8,12,'#4f9a3a');X.restore()},
t_alma:function(p){var c=p.cor||'#8fd8ff';X.drawImage(C.halo(c),p.x-34,p.y-34,68,68);for(var n=1;n<4;n++){X.globalAlpha=.5-n*.12;box(p.x-p.vx*n*.03-6,p.y-p.vy*n*.03-6,12,12,c)}X.globalAlpha=1;box(p.x-10,p.y-10,20,20,'#1a1438');box(p.x-8,p.y-8,16,16,c);box(p.x-5,p.y-4,4,5,'#1a1438');box(p.x+2,p.y-4,4,5,'#1a1438');box(p.x-8,p.y-8,16,3,'#fff')}});
function chama(x,y,s,a){var f=clock*9+x;X.globalAlpha=a;[[0,26,'#c83a14'],[0,20,'#ff8a2a'],[0,12,'#ffe08a']].forEach(function(q,n){var h=q[1]*s*(1+.18*Math.sin(f+n)),w=(18-n*5)*s;X.fillStyle=q[2];X.beginPath();X.moveTo(x-w/2,y);X.quadraticCurveTo(x-w*.6,y-h*.5,x+Math.sin(f)*3,y-h*1.5);X.quadraticCurveTo(x+w*.6,y-h*.5,x+w/2,y);X.fill()});X.globalAlpha=1}
DESENHA_CHAO.push(function(list){if(P.cv||!P.lend||!cam)return;var z=CFG.zoom||1.25,l=P.lend.l,vw=1920/z,vh=1080/z;for(var k in l){var c=px(l[k].i);if(c[0]<cam.x-460||c[0]>cam.x+vw+460||c[1]<cam.y-460||c[1]>cam.y+vh+460)continue;var on=LT&&LT.k===k,g=chao(k);X.drawImage(g,c[0]-368,c[1]-368,736,736);
if(on||!falta(k)){X.globalAlpha=(on?.5:.22)+.12*Math.sin(clock*2.4);X.drawImage(C.halo(LD[k].cor),c[0]-300,c[1]-300,600,600);X.globalAlpha=1}}
if(!LT)return;var e=LT.e;G8.golpes(list,LUZES);if(!(e.some>0))LUZES.push([e.x,e.y-50,e.ira?330:270,LT.k==='rubro'?.5:0]);LUZES.push([LT.cx,LT.cy,420,0]);foes.forEach(function(f){if(f.l102&&!f.chefe)LUZES.push([f.x,f.y-20,130,0])});
/* linha da investida */if(LT.k==='rubro'&&e.prep>0&&e.ac===1)list.push({y:-1e4,fn:function(){X.save();X.translate(e.x,e.y+10);X.rotate(e.g);X.globalAlpha=.28+.15*Math.sin(clock*22);box(0,-46,500,92,'#ff5a2a');X.globalAlpha=.8;for(var n=0;n<5;n++){X.fillStyle='#ffd76a';X.beginPath();X.moveTo(70+n*90,-26);X.lineTo(104+n*90,0);X.lineTo(70+n*90,26);X.lineTo(84+n*90,0);X.fill()}X.restore()}});
if(LT.k==='neve'&&e.prep>0&&e.ac===1)list.push({y:-1e4,fn:function(){X.save();X.translate(e.x,e.y+10);X.rotate(e.g);X.globalAlpha=.3+.15*Math.sin(clock*22);box(0,-32,270,64,'#8fe0ff');X.restore()}});
FOI.forEach(function(f){LUZES.push([f.x,f.y,130,0]);list.push({y:f.y+70,fn:function(){X.globalAlpha=.25;X.fillStyle='#000';X.beginPath();X.ellipse(f.x,f.y+56,30,10,0,0,7);X.fill();X.globalAlpha=1;X.save();X.translate(f.x,f.y);X.rotate(clock*16);var c=memo('foi',function(){return pix(60,60,function(E,R,L,p){L('#6e4c2c',30,30,52,52,3);L('#a07a4c',30,29,52,51,1);for(var n=0;n<=60;n++){var q=n/60,g=2.4+q*3.2,w=1+Math.sin(q*3.14)*7;for(var j=0;j<w;j++)p(32+Math.cos(g)*(26-j),32+Math.sin(g)*(26-j),j<2?'#fff':j<w*.6?'#cfd8ff':'#7a88d8')}},'#0a0718')});X.imageSmoothingEnabled=false;X.drawImage(c,-60,-60,120,120);X.restore()}})});
/* o chão se abre na apresentação */if(INTRO>0){var t=DUR-INTRO;list.push({y:-1e4,fn:function(){var q=Math.min(1,t/1.8);X.globalAlpha=.75*Math.min(1,INTRO);X.fillStyle=LD[LT.k].cor2;X.beginPath();X.ellipse(e.x,e.y+22,150*q,56*q,0,0,7);X.fill();X.fillStyle=LD[LT.k].cor;X.globalAlpha*=.6+.3*Math.sin(clock*12);X.beginPath();X.ellipse(e.x,e.y+22,110*q,38*q,0,0,7);X.fill();X.globalAlpha=1}})}});
/* véu de cor, partículas do clima da lenda e faixas de cinema */
var dr=drawWorld;drawWorld=function(ts){dr(ts);if(!LT||P.cv)return;var k=LT.k,d=LD[k],e=LT.e,v=INTRO>0?Math.min(1,(DUR-INTRO)):FIM>0?Math.min(1,FIM):1,n,t=clock;
box(0,0,1920,1080,{rubro:'rgba(110,20,0,',neve:'rgba(150,200,240,',raiz:'rgba(20,70,10,',lua:'rgba(40,20,110,'}[k]+(k==='neve'?(e.ira?.24:.14):.15)*v+')');
if(CFG.part)for(n=0;n<(e.ira?54:34);n++){var h=hsh(n*7,n*3+1),x=h%1920,y=(h>>9)%1080,s=40+(h>>4)%90;if(k==='rubro'){y=1080-((y+t*s)%1120);x+=Math.sin(t*2+n)*30;box(x,y,5,5,n%3?'#ff8a2a':'#ffd76a')}else if(k==='neve'){x=(x+6000-t*s*4)%1960;y=(y+t*s*1.6)%1100;box(x,y,n%4?5:8,n%4?5:8,'#ffffff')}else if(k==='raiz'){x=(x+t*s*.6)%1960;y=(y+t*s*.7)%1100;box(x,y+Math.sin(t*2+n)*14,9,5,e.ira?'#e08a30':n%3?'#8fce5a':'#c8f07a')}else{X.globalAlpha=.35+.3*Math.sin(t*2+n);y=(y+2000-t*s*.3)%1100;box(x,y,5,5,n%3?'#b9a0ff':'#8fd8ff');X.globalAlpha=1}}
if(INTRO>0){var b=Math.min(1,(DUR-INTRO)*2,INTRO*2.4)*120;box(0,0,1920,b,'#04050a');box(0,1080-b,1920,b,'#04050a');
if(k==='lua'&&INTRO>1.6){X.globalAlpha=.2*Math.min(1,DUR-INTRO);X.fillStyle='#dfe4ff';X.beginPath();X.moveTo(900,0);X.lineTo(1020,0);X.lineTo(1200,820);X.lineTo(720,820);X.fill();X.globalAlpha=1}
if(INTRO<2.1){var q=Math.min(1,(2.1-INTRO)*3,INTRO*2.5);X.globalAlpha=q*.78;box(0,690,1920,220,'#07060b');X.globalAlpha=q;box(460,690,1000,4,d.cor);box(460,906,1000,4,d.cor);var w=X.measureText('');texto(d.n.toUpperCase(),960,806,104+(1-q)*40,d.cor,'center',1600);texto(d.t,960,870,38,'#fff4d6','center',1500);X.globalAlpha=1}
if(INTRO<2.02&&INTRO>1.8){X.globalAlpha=(INTRO-1.8)*3;box(0,0,1920,1080,'#fff');X.globalAlpha=1}}
if(FIM>2.75){X.globalAlpha=(FIM-2.75)*3.5;box(0,0,1920,1080,'#fff');X.globalAlpha=1}};
var hud=drawHUD;drawHUD=function(){if(LT&&INTRO>0&&!UI)return;hud();if(!LT||UI||mapOpen||P.hp<=0||FIM>0)return;G8.barra(LT.e,LD[LT.k].n,LD[LT.k].marcas,88)};
/* altar e pilares */
var dw=window.drawWall;window.drawWall=function(q){var o=q.o;if(o.t==='pilar102'){shadow(q.x+32,q.oy+56,26);por(pilar(o.k,o.m||0),q.x+32,q.oy+64,2);if(o.k==='rubro')LUZES.push([q.x+32,q.oy,90,.35]);return true}
if(o.t!=='altar102')return dw(q);var on=P.lend&&P.lend.l[o.k]&&!falta(o.k)||LT&&LT.k===o.k;shadow(q.x+32,q.oy+56,46);por(altar(o.k,on?1:0),q.x+32,q.oy+64,2);if(on){LUZES.push([q.x+32,q.oy-30,190,.4]);X.globalAlpha=.5+.2*Math.sin(clock*4);X.drawImage(C.halo(LD[o.k].cor),q.x-48,q.oy-110,160,160);X.globalAlpha=1}return true};

/* ---------- altar e tela das lendas ---------- */
function rumo(i){var c=P.vila85&&P.vila85.praca?[P.vila85.praca[0]+5,P.vila85.praca[1]+4]:[48,48],dx=i%N-c[0],dy=(i/N|0)-c[1],g=(Math.round(Math.atan2(dy,dx)/.7854)+8)%8;return['a leste','a sudeste','ao sul','a sudoeste','a oeste','a noroeste','ao norte','a nordeste'][g]+' da vila'}
function tela(sel,noAltar){var U={cheia:1,f:noAltar?'ok':'l0',els:[],sel:sel||KS[0],back:noAltar?close_:pauseMenu};
U.draw=function(){var Q_=OF99.quadro,s=S().l,k=U.sel,d=LD[k],l=s[k],x,t=performance.now()/1000;U.els=[];function el(id,x,y,w,h,fn){U.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function bt(id,tx,x,y,w,h,fn,on,viva){el(id,x,y,w,h,fn);var f=U.f===id;Q_(x,y,w,h,f||on?'#ffd23f':'#c9a86a',f?'#ffd23f':on?'#3d4a2c':viva===false?'#1b2231':'#2f4a35');texto(tx,x+w/2,y+h/2+12,34,f?'#161616':viva===false?'#8b8f9a':'#fff4d6','center',w-24)}
X.save();X.imageSmoothingEnabled=false;box(0,0,1920,1080,'rgba(4,6,12,.8)');Q_(60,30,1800,1020,'#c9a86a','#0e1520');texto('Lendas',110,108,54,'#ffd23f');var nv=KS.filter(function(k){return s[k]&&s[k].v}).length;texto(nv+' de 4 vencidas',340,104,30,'#c8d2e6');bt('x','Fechar',1660,58,160,72,close_);
KS.forEach(function(q,n){var y=152+n*218,a=s[q],f=U.f==='l'+n;el('l'+n,96,y,400,206,function(){U.sel=q});Q_(96,y,400,206,f?'#ffd23f':q===k?'#8fd0ff':'#4a4436',q===k?'#22303a':'#151d2b');var im=ART[q](0,0,0),e=Math.min(150/im.width,150/im.height);X.save();if(!a||!a.ja)X.filter='brightness(0)';X.drawImage(im,110,y+103-im.height*e/2,im.width*e,im.height*e);X.restore();
texto(a&&a.ja?LD[q].n:'???',274,y+82,32,'#fff4d6',null,206);texto(!a?'':a.v?'Vencida '+a.v+(a.v>1?' vezes':' vez'):a.vis?'Lugar encontrado':'Ainda escondida',274,y+124,24,a&&a.v?'#8fe07a':a&&a.vis?'#8fd0ff':'#8b93a6',null,206)});
/* retrato */Q_(516,152,640,860,'#6d5a3c','#0b111c');X.save();X.beginPath();X.rect(526,162,620,840);X.clip();X.globalAlpha=.55;X.drawImage(C.halo(d.cor),516,210,640,640);X.globalAlpha=1;X.drawImage(chao(k),556,560,560,230);var im=ART[k](l&&l.ja?(t*4|0)%4:0,0,0),e=Math.min(4,560/im.width,520/im.height);if(!l||!l.ja)X.filter='brightness(0)';X.drawImage(im,836-im.width*e/2,735-im.height*e,im.width*e,im.height*e);X.restore();
texto(l&&l.ja?d.n:'Lenda desconhecida',836,850,48,d.cor,'center',600);texto(d.t,836,900,28,'#fff4d6','center',600);if(l)texto(l.vis?d.lug:'Dizem que fica '+rumo(l.i),836,956,28,'#8fd0ff','center',600);
/* detalhes */x=1176;Q_(x,152,644,860,'#6d5a3c','#131b29');var y=206;function par(s,c,z){var li=[''];s.split(' ').forEach(function(p){if((li[li.length-1]+p).length>40)li.push('');li[li.length-1]+=p+' '});li.forEach(function(q){texto(q,x+30,y,z||27,c,null,590);y+=35})}
par(d.h,'#c8d2e6');y+=12;if(l&&l.ja){texto('Ponto fraco',x+30,y+6,28,'#ffd23f');y+=42;par(d.f,'#fff4d6');y+=8}
if(!l){texto('Não há lugar para ela neste mundo',x+30,y+30,28,'#ff8a7a',null,590);X.restore();return}
texto(l.pago?'Oferenda já entregue':'Oferenda',x+30,y+6,28,'#ffd23f');y+=20;if(!l.pago)Object.keys(d.of).forEach(function(m,n){icon(m,x+30+n*290,y,50);texto(IT[m]+' '+count(m)+'/'+d.of[m],x+88+n*290,y+36,26,count(m)>=d.of[m]?'#9fe08a':'#ff8a7a',null,220)});y+=l.pago?24:90;
texto('Recompensa',x+30,y+6,28,'#ffd23f');y+=22;Q_(x+26,y,80,80,'#ffd23f','#3d2f1a');icon(d.rel,x+36,y+10,60);texto(l.v?IT[d.rel]:'Relíquia única',x+124,y+34,28,'#fff4d6',null,480);texto('e '+IT[d.mat].toLowerCase(),x+124,y+68,25,'#c8d2e6',null,480);y+=110;
var fa=falta(k);if(noAltar){if(fa)texto(fa,x+322,878,26,'#ffb08a','center',590);else texto('Recomendado: espada, curativos e vida cheia',x+322,878,25,'#c8d2e6','center',590);bt('ok',fa?'Ela não responde':'Despertar a lenda',x+24,896,596,96,function(){if(falta(k))return toast(falta(k));despertar(k)},false,!fa)}
else{if(fa&&l.ja)texto(fa,x+322,878,26,'#ffb08a','center',590);var D=P.mapa&&P.mapa.dest,m=D&&D.lenda===k;bt('ok',m?'Tirar do mapa':'Marcar no mapa',x+24,896,596,96,function(){P.mapa=P.mapa||{reg:{}};P.mapa.dest=m?null:{x:l.i%N+.5,y:(l.i/N|0)-3.5,n:l.vis?d.lug:'Rumor de uma lenda',lenda:k};toast(m?'Destino removido':'Siga o ponto vermelho no mapa');saveGame(true)},m)}X.restore()};
U.key=function(k){if(!U.els.length)U.draw();var e=U.els.filter(function(e){return e.id===U.f})[0]||U.els[0];if(k==='a'){if(e.fn)e.fn();return}if(k==='back'||k==='start')return U.back();var b=OF99.vizinho(U.els,e,k);if(b){U.f=b.id;if(b.id[0]==='l'&&!noAltar)U.sel=KS[+b.id[1]];beep(330,.03)}};
if(noAltar)U.sel=sel;UI=U;U.draw()}
function oAltar(){if(P.cv||placing||P.sit!=null)return null;var o=W.o[mira()];return o&&o.t==='altar102'?o:null}
var it=interact;interact=function(){var o=oAltar();if(!o)return it();if(LT)return;tela(o.k,1)};
var pr=prompt_;prompt_=function(){if(LT)return placing?pr():'';var o=oAltar();return o?'OK: tocar o altar':pr()};
var pm=pauseMenu;pauseMenu=function(){pm();var a=UI.items;/* entra na coluna Mundo, na última linha livre dela */var n=-1;for(var i=1;i<a.length;i+=3)if(!a[i].vazio)n=i;n+=3;while(a.length<=n+1)a.push({vazio:1,label:''});a[n]={label:'Lendas',fn:function(){tela()}}};

/* ---------- ícones e troféus ---------- */
var ICO={
chifre102:function(E){curva(E,[[5,17],[9,15],[14,10],[15,3]],4,1,['#ffe2b0','#d8783a','#8a2a1c']);E(5,17,3,2.5,['#ffd76a','#ff8a2a','#c83a14'])},
pelo102:function(E){curva(E,[[10,18],[7,12],[10,5]],3.5,1.5,['#fff','#cfe2f2','#8fb0cf']);curva(E,[[11,18],[13,12],[11,4]],3.5,1.2,['#fff','#a8dcff','#5fa8d8']);curva(E,[[12,18],[17,13],[16,8]],2.5,1,['#fff','#cfe2f2','#8fb0cf']);E(11,17,4,2,['#ffe08a','#e0a030','#9a6414'])},
cerne102:function(E,R){E(10,11,7.5,7.5,['#a07a4c','#6e4c2c','#402a18']);E(10,11,5,5,['#e8c88a','#c89a5a','#8a5a30']);E(10,11,2.6,2.6,['#f4ffb0','#a8f05a','#4f9a3a']);R('#6cb444',15,3,3,2);R('#6cb444',14,4,2,3)},
luar102:function(E,R,L,p){for(var j=0;j<17;j++){var l=j<6?1+j*.8:Math.max(.6,6-(j-6)*.5);for(var a=-l;a<l;a++)p(10+a,2+j,a<-l*.2?'#fff':a>l*.4?'#7a6ad0':'#c8c0ff')}},
rel_rubro:function(E,R){E(7,8,4.5,4.5,['#ff9a7a','#d0302c','#7a1420']);E(13,8,4.5,4.5,['#ff9a7a','#d0302c','#7a1420']);for(var j=0;j<8;j++)R(j<3?'#d0302c':'#a01c24',4+j*.8,10+j,13-j*1.6,1);R('#ffd76a',9,7,2,9);R('#ffd76a',6,11,3,1);R('#ffd76a',12,10,3,1)},
rel_neve:function(E,R){curva(E,[[6,4],[13,9],[11,18]],3.6,.8,['#fff','#dff2ff','#8fc0e0']);R('#e0a82e',3,2,7,3);R('#fff0a8',3,2,7,1);R('#4ff0ff',9,8,2,5)},
rel_raiz:function(E,R,L){E(10,12,5.5,6.5,['#d8a868','#9a6436','#5a3a1e']);L('#b6ff6a',10,7,10,17,1);L('#b6ff6a',10,11,13,9,1);L('#b6ff6a',10,13,7,11,1);E(7,4,3,2,['#a8e05a','#4f9a3a','#235a2a']);E(13,3,3,2,['#a8e05a','#4f9a3a','#235a2a']);R('#4f9a3a',10,4,1,3)},
rel_lua:function(E,R){R('#e0a82e',8,2,4,2);R('#e0a82e',5,4,10,2);R('#4a3c76',4,6,12,11);R('#8fd8ff',6,7,8,9);R('#fff',8,9,4,5);R('#4a3c76',9,7,1,9);R('#e0a82e',4,16,12,2);R('#fff0a8',5,4,10,1)}};
var ic=icon;icon=function(id,x,y,s){if(!ICO[id])return ic(id,x,y,s);var c=memo('i2'+id,function(){return pix(20,20,ICO[id])}),z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x,y,s,s);X.imageSmoothingEnabled=z};
function base(R,E,c,o){R(c[1],6,44,28,9);R(c[0],6,44,28,2);R(c[2],6,51,28,2);R(c[1],10,38,20,7);R(c[0],10,38,20,2);R(o,15,46,10,4);R('#fff0a8',15,46,10,1)}
var TR={f_tr_rubro:['Troféu da Besta','chifre102',function(E,R){base(R,E,TP.rubro,'#e0a82e');var h=['#f6e2b8','#c49a62','#7a5230'];curva(E,[[15,22],[7,18],[4,9],[8,4]],3.5,1,h);curva(E,[[25,22],[33,18],[36,9],[32,4]],3.5,1,h);E(20,26,9,9,['#c8463c','#8e2224','#56121c']);E(20,33,6,5,['#d8605a','#a03034','#64161e']);R('#1a0508',13,24,5,3);R('#1a0508',22,24,5,3);R('#ffb02e',14,25,3,1);R('#ffb02e',23,25,3,1);R('#2a070c',16,35,8,2)}],
f_tr_neve:['Troféu da Loba','pelo102',function(E,R){base(R,E,TP.neve,'#8fe0ff');var c=['#fff','#cfe2f2','#8fb0cf'];curva(E,[[12,18],[10,7]],4,1,c);curva(E,[[28,18],[30,7]],4,1,c);E(20,24,12,10,c);E(20,32,6,5,c);R('#14202e',12,22,5,3);R('#14202e',23,22,5,3);R('#4ff0ff',13,23,3,1);R('#4ff0ff',24,23,3,1);R('#1c2c40',18,31,4,3)}],
f_tr_raiz:['Troféu do Ancião','cerne102',function(E,R){base(R,E,TP.raiz,'#8fe05a');E(10,10,8,6,['#a8e05a','#4f9a3a','#235a2a']);E(30,10,8,6,['#a8e05a','#4f9a3a','#235a2a']);E(20,8,9,6,['#c8f07a','#6cb444','#357a34']);E(20,26,11,13,['#a07a4c','#6e4c2c','#402a18']);E(15,23,3,2.6,'#140c08');E(25,23,3,2.6,'#140c08');R('#b6ff6a',14,22,2,2);R('#b6ff6a',24,22,2,2);E(20,32,5,2.6,'#140c08')}],
f_tr_lua:['Troféu do Ceifador','luar102',function(E,R,L,p){base(R,E,TP.lua,'#b9a0ff');L('#6e4c2c',20,38,20,8,3);L('#a07a4c',20,38,20,8,1);for(var n=0;n<=40;n++){var q=n/40,g=2.6+q*3,w=1+Math.sin(q*3.14)*4;for(var j=0;j<w;j++)p(21+Math.cos(g)*(15-j),19+Math.sin(g)*(14-j),j<1.5?'#fff':j<w*.6?'#cfd8ff':'#7a88d8')}E(20,30,5,5,['#f4efe0','#cfc6ae','#8e8470']);R('#0c0820',17,29,2,3);R('#0c0820',21,29,2,3)}]};
for(var t_ in TR)(function(id){var q=TR[id],c={tabua:4,pedra:6};c[q[1]]=1;LAR101.ART[id]=function(){return pix(40,56,q[2])};LAR101.novo(id,q[0],6,c,{l:'a',d:'Prova de que você venceu uma lenda.'})})(t_);
LEND102={curva:curva,LD:LD,KS:KS,S:S,tela:tela,despertar:despertar,falta:falta,naArena:naArena,art:ART,lt:function(){return LT},intro:function(v){if(v!=null)INTRO=v;return INTRO},fim:function(){return FIM},cena:function(){return !!LT&&INTRO>0},foi:function(){return FOI},para:para,
mapa:function(add){var l=P.lend&&P.lend.l;for(var k in l)if(l[k].vis)add(l[k].i%N,l[k].i/N|0,'lenda',LD[k].lug)}};
})();
