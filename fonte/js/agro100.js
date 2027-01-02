/* ===== v100: agricultura avançada =====
   Aumenta os canteiros de canteiro92.js/farm.js sem trocar nada: culturas novas, adubos, qualidade da colheita,
   colheita gigante, estufas melhoradas, estufa de vidro em que se entra, pomar e almanaque.
   Campos novos por planta: s.a (adubo 1 a 3) e s.sec (minutos com sede). Estufa: o.n (nível). P.ag100={rec:{cultura:melhor qualidade}}. */
var AGRO100;
(function(){
var C=CAV98,pix=C.pix,por=C.por,memo=C.memo,K=OF99.cores,MD=K.MD,FE=K.FE,PD=K.PD;
function A(){return P.ag100||(P.ag100={rec:{}})}

/* ---------- culturas novas (sempre no fim da lista: o save guarda a posição) ---------- */
/* id, nome, minutos, ritmo por estação, comida, [item extra, quantos], sementes que voltam */
var NC=[['ervilha','Ervilha',1300,[1.3,.8,1,.4],2],['cebola','Cebola',1700,[1,1,1.2,.3],2],['girassol','Girassol',2600,[1,1.5,.8,0],2],['algodao','Algodão',2600,[.9,1.4,.9,0],0,['fibra',5]],
['erva','Erva-da-lua',1600,[1.2,1,1,.4],0,['erva',2]],['frutagelo','Fruta-gelo',2000,[.3,0,.6,1.5],3],['cogluz','Cogumelo-luz',2200,[0,0,0,0],0,['cogumelo98',2],1],['cristalflor','Flor de cristal',4300,[0,0,0,0],0,['cristal',2],1]];
var TEXTO={ervilha:'Come cru (+15 de fome) ou cozinhe no fogão.',cebola:'Cozinhe no fogão: vira sopa.',girassol:'Cozinhe no fogão: vira pão.',erva:'Na mesa de alquimia vira curativo e poção de vida.',frutagelo:'Come cru (+15 de fome e +15 de sede) ou faça sorvete.'},EXTRA={};
var MES=['Primavera','Verão','Outono','Inverno'];
NC.forEach(function(v){var s='s_'+v[0],e=!v[3].some(Boolean);CROPS.push(v.slice(0,5));PLANTA85[v[0]]=v[0]+'100';IT[s]='Semente: '+v[1];CAT[s]=1;DESC[s]=e?'Só cresce em estufa.':'Plante em canteiro ou estufa. Cresce em: '+MES.filter(function(m,i){return v[3][i]>=.8}).join(', ')+'.';
if(v[5])EXTRA[v[0]]=[v[5],v[6]||2];if(TEXTO[v[0]]){IT[v[0]]=v[1];CAT[v[0]]=v[0]==='erva'?1:2;DESC[v[0]]=TEXTO[v[0]]}});

/* desenhos no tamanho dos outros do atlas: [planta pronta, planta verde] */
var V=['#a8dc5a','#5fa83a','#2f6b2c'];
var PL={
ervilha:function(E,R,L,p,m){L(MD[2],12,3,12,28,1);L(MD[0],11,3,11,28,1);for(var k=0;k<5;k++){var y=6+k*4.5;E(7+(k%2)*2,y+1,4,2.4,V);E(17-(k%2)*2,y+2,4,2.4,V)}R(V[1],9,26,6,2);if(m)[[5,9],[16,13],[6,19],[17,22]].forEach(function(q){R('#d8f08a',q[0],q[1],2,5);R('#8fc83c',q[0]+1,q[1]+1,1,4);R('#f2ffc0',q[0],q[1]+1,1,1)});else R('#fff',15,8,2,2)},
cebola:function(E,R,L,p,m){[[6,5],[10,2],[14,3],[18,7]].forEach(function(q,i){L(V[i%2],12,19,q[0],q[1],2);R(V[0],q[0],q[1],1,2)});if(m){E(12,22,6.5,5.5,['#f8d8e8','#c87aa8','#8a4474']);R('#f0c0d8',10,18,1,8);R('#a85a8a',14,18,1,8);R('#f4ead0',10,27,4,1)}else E(12,23,3.5,3,['#f8d8e8','#c87aa8','#8a4474'])},
girassol:function(E,R,L,p,m){L(V[2],12,12,12,28,2);L(V[1],12,12,12,28,1);E(7,21,4.5,2.6,V);E(18,18,4.5,2.6,V);if(m){for(var k=0;k<12;k++){var g=k*.524;E(12+Math.cos(g)*7,9+Math.sin(g)*6.5,2.4,2.4,k%2?'#ffd23f':'#f0a81e')}E(12,9,4.5,4.2,['#9a6234','#6b3f20','#43240f']);R('#c98a4a',10,7,1,1);R('#c98a4a',13,8,1,1);R('#c98a4a',11,10,1,1)}else{E(12,9,4,4.5,V);R('#ffd23f',11,5,3,2)}},
algodao:function(E,R,L,p,m){L(MD[2],12,14,12,28,1);L(MD[1],12,20,6,14,1);L(MD[1],12,19,18,13,1);[[6,17],[18,16],[12,21],[7,23],[17,23]].forEach(function(q){E(q[0],q[1],3.6,2.6,V)});(m?[[6,10],[17,9],[12,6],[10,15],[18,18]]:[[7,12],[16,11]]).forEach(function(q){if(m){E(q[0],q[1],3.4,3.2,['#fff','#eef0f4','#c4ccda']);R(MD[2],q[0]-1,q[1]+3,3,1)}else E(q[0],q[1],2,2.4,V)})},
erva:function(E,R,L,p,m){[[5,10],[9,5],[14,4],[19,9]].forEach(function(q,i){L('#3f7a5a',12,27,q[0],q[1]+5,1);for(var k=0;k<4;k++){var t=k/4,x=12+(q[0]-12)*(1-t),y=27+(q[1]+5-27)*(1-t);E(x-2,y,2.4,1.5,['#b8f0c8','#5fb88a','#2f7a5a']);E(x+2,y+1,2.4,1.5,['#b8f0c8','#5fb88a','#2f7a5a'])}if(m){E(q[0],q[1]+1,2.4,3.4,['#e6d8ff','#a88af0','#6a4ab8']);R('#fff',q[0]-1,q[1]-1,1,1)}})},
frutagelo:function(E,R,L,p,m){var f=['#c8f0e8','#5fb0a8','#2c6a72'];L(MD[2],12,18,12,28,2);E(12,14,10,8,f);E(6,19,5,4,f);E(18,19,5,4,f);R('#fff',7,8,3,1);R('#fff',13,7,4,1);if(m)[[6,12],[13,10],[18,14],[9,18],[15,20],[4,19]].forEach(function(q){E(q[0],q[1],2.5,2.5,['#f0fbff','#5ab4ff','#2a5fd0']);R('#fff',q[0]-1,q[1]-1,1,1)})},
cogluz:function(E,R,L,p,m){(m?[[12,10,8,6],[5,18,4.5,3.5],[19,19,4,3]]:[[12,17,4,3],[6,22,2.5,2]]).forEach(function(q){R('#f4ead8',q[0]-1,q[1],3,27-q[1]);R('#c8b498',q[0]+1,q[1],1,27-q[1]);E(q[0],q[1],q[2],q[3],['#c8fff4','#38d4d8','#1a7aa0']);R('#1a5a80',q[0]-q[2]+1,q[1]+q[3]-1,q[2]*2-2,1);R('#fff',q[0]-2,q[1]-q[3]+2,2,1);R('#fff',q[0]+2,q[1]-1,1,1)})},
cristalflor:function(E,R,L,p,m){L('#3f8a8a',12,15,12,28,2);E(7,23,4,2,['#a8f0e8','#4aa8a8','#256a72']);E(17,21,4,2,['#a8f0e8','#4aa8a8','#256a72']);if(m){for(var k=0;k<5;k++){var g=-1.57+(k-2)*.62,x=12+Math.cos(g)*10,y=15+Math.sin(g)*11;L('#5a7cf0',12,15,x,y,4);L(k%2?'#c89aff':'#7cc4ff',12,15,x,y,2);R('#fff',x,y,2,2)}E(12,15,3,3,['#fff','#ffe08a','#f0a81e'])}else{E(12,12,3,5,['#dff0ff','#7c9cf0','#3a4fb0']);R('#fff',11,9,1,3)}}};
function estende(){if(ATLAS.v100||!ATLAS.width||!ATLAS.complete)return;var ids=Object.keys(PL),c=document.createElement('canvas'),g=c.getContext('2d');c.width=ATLAS.width;c.height=ATLAS.height+34;g.drawImage(ATLAS,0,0);
ids.forEach(function(k,n){[1,0].forEach(function(m){var x=(n*2+(m?0:1))*26,y=ATLAS.height+2;g.drawImage(pix(24,30,function(E,R,L,p){PL[k](E,R,L,p,m)}),x,y);ATLAS85[(m?'c_':'jc_')+k+'100']=[x,y,24,30]})});c.complete=true;c.v100=1;TERRA=null;ATLAS=c}
if(ATLAS.complete&&ATLAS.width)estende();else ATLAS.addEventListener('load',estende);

/* ---------- itens: adubos, frutas, comidas ---------- */
var ADUBO=['','adubo100','adubor100','adubod100'],IN={adubo100:['Composto',1,'Adubo simples: cresce 15% mais rápido e melhora a qualidade.'],adubor100:['Adubo de crescimento',1,'A planta cresce 50% mais rápido.'],adubod100:['Adubo dourado',1,'O melhor para a qualidade. Cresce 15% mais rápido.'],
premio100:['Colheita premiada',2,'Vem de colheitas perfeitas. +50 de fome, +20 de vida e +30 de energia.'],maca100:['Maçã',2,'Fruta do pomar. +18 de fome.'],laranja100:['Laranja',2,'Fruta do pomar. +10 de fome e +25 de sede.'],cereja100:['Cereja',2,'Fruta do pomar. +10 de fome e +20 de energia.'],
paogira:['Pão de girassol',2],sopaceb:['Sopa de cebola',2],ervman:['Ervilhas na manteiga',2],sorvete:['Sorvete de fruta-gelo',2],tortamac:['Torta de maçã',2],geleia:['Geleia de cereja',2]};
var COME={premio100:[50,0,30,20],maca100:[18,5,0,0],laranja100:[10,25,0,0],cereja100:[10,5,20,0],paogira:[55,0,40,0],sopaceb:[50,30,20,0],ervman:[45,10,25,0],sorvete:[30,40,60,0],tortamac:[70,0,50,0],geleia:[30,5,70,0],ervilha:[15,0,0,0],frutagelo:[15,15,0,0]};
var FOGAO=[['paogira',{girassol:1,comida:1}],['sopaceb',{cebola:2,agua:1}],['ervman',{ervilha:2}],['sorvete',{frutagelo:2,agua:1}],['tortamac',{maca100:2,comida:1}],['geleia',{cereja100:2}]];
for(var k in IN){IT[k]=IN[k][0];CAT[k]=IN[k][1];var q=COME[k];DESC[k]=IN[k][2]||'Fome +'+q[0]+(q[1]?', sede +'+q[1]:'')+(q[2]?', energia +'+q[2]:'')+'.'}
var us=useSlot;useSlot=function(i){var s=P.inv[i],c=s&&COME[s.id];if(!c)return us(i);if(P.food>=100&&!(c[1]&&P.water<100)&&!(c[2]&&P.en<95)&&!(c[3]&&P.hp<100))return toast('Você não precisa disso agora');
P.food=Math.min(100,P.food+c[0]);P.water=Math.min(100,P.water+c[1]);P.en=Math.min(100,P.en+c[2]);P.hp=Math.min(100,P.hp+c[3]);var n=IT[s.id];take(s.id,1);toast('Comeu: '+n);beep(520,.1)};
function saco(c,d){return pix(20,20,function(E,R){E(10,12,7,6,['#e6cfa0','#c8a468','#8f6c3c']);R('#c8a468',6,5,9,4);R('#8f6c3c',6,8,9,1);R('#e6cfa0',6,4,9,2);E(10,13,4,3.4,c);R(d,9,11,2,1)})}
function fruta(c,f){return pix(20,20,function(E,R,L){L(MD[2],10,6,12,2,1);E(14,4,3,1.8,V);f(E,R,c)})}
function prato(c,topo){return pix(20,20,function(E,R){E(10,14,8,4,['#fff4e0','#d9d2c5','#a79d8d']);R('#a79d8d',6,17,8,1);E(10,11,6.5,3.5,c);topo(E,R)})}
var ICO={adubo100:function(){return saco(['#8a6040','#5f3f28','#3a2414'],'#8fd15a')},adubor100:function(){return saco(['#b8f08a','#5fb83a','#2f7a24'],'#fff')},adubod100:function(){return saco(['#fff0a0','#ffc928','#c0800e'],'#fff')},
premio100:function(){return pix(20,20,function(E,R){E(7,7,3.5,3.5,['#ff8a80','#e03c3c','#9a2028']);E(13,7,3.5,3.5,['#ffe06a','#f0a81e','#b8700e']);E(10,5,3,3,V);R(MD[1],3,10,14,7);R(MD[0],3,10,14,1);for(var k=0;k<7;k++)R(k%2?MD[0]:MD[2],3+k*2,12,2,2);R(MD[2],4,16,12,1);R('#ffd23f',8,11,4,4);R('#fff',9,12,1,1)})},
maca100:function(){return fruta(['#ff8a80','#e03c3c','#9a2028'],function(E,R,c){E(7.5,11,4.5,5,c);E(12,11,4.5,5,c);R('#fff',6,8,2,2)})},laranja100:function(){return fruta(['#ffc86a','#f08a24','#b8540f'],function(E,R,c){E(10,11,6.5,6.2,c);R('#fff3d0',7,8,2,2);R('#b8540f',12,14,1,1);R('#b8540f',9,15,1,1)})},
cereja100:function(){return pix(20,20,function(E,R,L){L(V[2],6,12,11,3,1);L(V[2],14,12,11,3,1);E(14,4,3,1.8,V);E(6,14,3.8,3.8,['#ff7a9a','#d0284a','#7a1028']);E(14,14,3.8,3.8,['#ff7a9a','#d0284a','#7a1028']);R('#fff',5,12,1,1);R('#fff',13,12,1,1)})},
paogira:function(){return prato(['#f0c078','#c98a3c','#8f5a20'],function(E,R){[[6,9],[9,8],[12,10],[14,9]].forEach(function(q){R('#3a2414',q[0],q[1],1,2)})})},sopaceb:function(){return prato(['#f8e0b0','#e0b060','#b08030'],function(E,R){E(8,11,1.6,1.2,'#f8d8e8');E(12,10,1.6,1.2,'#f8d8e8')})},ervman:function(){return prato(['#d8f08a','#8fc83c','#4f8a24'],function(E,R){R('#ffe98a',9,8,3,2)})},
sorvete:function(){return prato(['#f0fbff','#a8d8ff','#5a9ae0'],function(E,R){E(10,7,4,4,['#fff','#c8e8ff','#7cb4f0']);R('#2a5fd0',9,3,3,2)})},tortamac:function(){return prato(['#f0c078','#d08a3c','#8f5a20'],function(E,R){for(var k=0;k<4;k++)R('#ffe0a0',5+k*3,9,1,4);R('#ffe0a0',5,11,11,1)})},geleia:function(){return pix(20,20,function(E,R){R('#dff4fa',5,5,11,12);R('#d0284a',6,8,9,8);R('#ff7a9a',6,8,2,8);R(MD[1],5,3,11,3);R(MD[0],5,3,11,1);R('#fff4e0',7,11,7,3)})}};
var ic=icon;icon=function(id,x,y,s){if(!ICO[id])return ic(id,x,y,s);var c=memo('ag'+id,ICO[id]),q=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x,y,s,s);X.imageSmoothingEnabled=q};icon.cru=ic.cru;
/* fogão */
var i0=interact;interact=function(){var o=P.cv&&P.cv.k>=100&&!placing&&W.o[mira()];i0();if(!o||o.t!=='fogao'||!UI||!UI.items||UI.title!=='Fogão')return;
UI.items=FOGAO.map(function(r){return{ico:r[0],label:IT[r[0]]+' ('+cost(r[1])+')',fn:function(){for(var a in r[1])if(count(a)<r[1][a])return toast('Falta: '+IT[a]);if(!give(r[0],1))return;pay(r[1]);close_();toast(IT[r[0]]+': pronto');beep(800,.2)}}}).concat(UI.items)};

/* ---------- composteira: usa o motor das máquinas de oficina99.js ---------- */
OF99.E.composteira100={n:['Composteira','Composteira dupla','Composteira de ferro'],c:{madeira:12,pedra:4},nv:1,up:[{tabua:6,barra99:2},{barra99:6,pecas:2}],t:'Transforma restos em adubo para os canteiros e estufas.',v:'Compostar',
r:[['adubo100',3,{fibra:3,comida:1},15,1,1,3],['adubor100',2,{adubo100:2,carvao99:1,agua:1},20,2,1,6],['adubod100',2,{adubo100:3,cogumelo98:1},30,3,2,10],['s_cogluz',2,{cogumelo98:1,adubo100:1},20,3,1,6],['s_cristalflor',1,{cristal:4,adubod100:1},40,5,2,14]]};
OF99.FASE.composteira100=4;OF99.ART.composteira100=function(n,f,on){return pix(44,44,function(E,R,L){var m=n>2?FE:MD;/* monte de composto */E(22,13,15,7,['#8a6a3c','#5f4426','#3a2814']);[[12,10],[20,7],[28,9],[33,13],[16,13],[25,12]].forEach(function(q,i){E(q[0],q[1],2.6,1.6,i%3?V:['#ff9a6a','#d8603c','#8f3418'])});R('#f4ead0',22,10,3,1);
for(var j=0;j<4;j++){R(m[1],4,15+j*6,36,5);R(m[0],4,15+j*6,36,1);R(m[2],4,19+j*6,36,1)}[4,21,37].forEach(function(x){R(m[2],x,13,3,28);R(m[0],x,13,1,28)});if(n>1){R(FE[1],3,20,38,2);R(FE[0],3,20,38,1);R(FE[1],3,33,38,2);R(FE[0],3,33,38,1)}R('#8fd15a',17,25,4,4);R('#8fd15a',23,25,4,4);R('#5fa83a',21,27,2,6);
if(on)[[14,0],[22,2],[30,1]].forEach(function(q,i){R('#d8ffc0',q[0]+(f+i)%2,(q[1]+5-f+4)%6,1,2)})})};
BUILD.composteira100=[OF99.E.composteira100.n[0],OF99.E.composteira100.c];SOLID.composteira100=1;INT.composteira100=1;USO.composteira100=0;
OF99.E.alquimia99.r.push(['curativo',2,{erva:2},0,2,1,3],['pocao99',1,{erva:3,agua:1,vidro:1},0,3,1,8]);

/* ---------- pomar ---------- */
var POM={macieira100:['Macieira','maca100',['#ff8a80','#e03c3c']],laranjeira100:['Laranjeira','laranja100',['#ffc86a','#f08a24']],cerejeira100:['Cerejeira','cereja100',['#ff7a9a','#d0284a']]},ADULTA=4*1440,VOLTA=2*1440;
for(k in POM){BUILD[k]=[POM[k][0],{adubo100:2,agua:4,madeira:2}];SOLID[k]=1;USO[k]=0;BLOCOS85[k]=1}BLOCOS85.composteira100=BLOCOS85.estufa=1;
function idade(o){return G.time-(o.u||0)}
function temFruta(o){return idade(o)>=ADULTA&&G.time-(o.c||0)>=VOLTA&&season()!==3}
function arvore(t,st,e,fr){return memo('pm'+t+st+e+(fr?1:0),function(){return pix(56,66,function(E,R,L,p){if(st===0){R(MD[2],26,58,8,2);L(V[2],29,58,29,48,1);E(26,50,4,2.4,V);E(33,47,4,2.4,V);E(29,44,2.5,3,V);return}
var k=st===1?.55:1,b=62,tr=['#a87848','#7a5230','#4a3018'],fo=e===2?['#ffc05a','#e0802c','#9a4a18']:t==='cerejeira100'&&e===0?['#ffe6f0','#ff9ac4','#d05a92']:['#a8dc5a','#56a038','#2a6428'];
/* tronco e raízes */for(var j=0;j<24*k+6;j++){var l=(3.4+(j<4?4-j:0)*.9)*k;R(tr[1],28-l,b-j,l*2,1);R(tr[0],28-l,b-j,Math.max(1,l*.5),1);R(tr[2],28+l*.4,b-j,l*.6,1)}L(tr[1],28,b-20*k,28-11*k,b-31*k,2);L(tr[1],28,b-20*k,28+11*k,b-31*k,2);
if(e===3){L(tr[1],28,b-22*k,28,b-44*k,2);[[-15,38],[14,40],[-7,46],[8,47],[-19,33],[19,33]].forEach(function(q){L(tr[1],28+q[0]*.5*k,b-28*k,28+q[0]*k,b-q[1]*k,1);R('#f4f8ff',28+q[0]*k-1,b-q[1]*k-1,3,1)});return}
[[0,36,19,13],[-12,31,11,9],[12,31,11,9],[-6,45,12,10],[7,46,11,9]].forEach(function(q){E(28+q[0]*k,b-q[1]*k,q[2]*k,q[3]*k,fo)});
/* folhas */for(var n=0;n<70*k;n++){var g=n*2.4,d=Math.sqrt(n/(70*k)),x=28+Math.cos(g)*d*19*k,y=b-38*k+Math.sin(g)*d*14*k;R(fo[y<b-38*k?0:n%3?2:0],x,y,2,1)}
if(t==='cerejeira100'&&e===0)for(n=0;n<26;n++){g=n*2.1;d=Math.sqrt(n/26);R('#fff',28+Math.cos(g)*d*18*k,b-38*k+Math.sin(g)*d*13*k,2,2)}
if(fr)[[-13,30],[-5,38],[6,32],[14,36],[1,45],[-9,45],[10,46],[-1,28]].forEach(function(q){E(28+q[0],b-q[1],2.6,2.6,[POM[t][2][0],POM[t][2][1],'#5a1420']);R('#fff',27+q[0],b-q[1]-1,1,1)})})})}
function pintaArv(t,o,x,y){var d=idade(o)/1440,st=d<1?0:d<4?1:2;shadow(x,y-4,st===0?12:st===1?24:36);por(arvore(t,st,season(),st===2&&temFruta(o)),x+(st?brisa(x/T,y/T)*.25:0),y+2)}
var VOO=[];/* frutas que voam para a mochila */
function colherArv(i,o){var d=POM[o.t];if(!temFruta(o)){var f=ADULTA-idade(o);return toast(f>0?d[0]+': dá frutas em '+Math.ceil(f/1440)+(f>1440?' dias':' dia'):season()===3?'No inverno a árvore descansa':d[0]+': novas frutas em '+Math.ceil((VOLTA-(G.time-o.c))/60)+' h')}
if(!give(d[1],4))return;o.c=G.time;setObj(i,o);act(4);beep(620,.08);beep(780,.16);for(var n=0;n<4;n++)VOO.push({id:d[1],x:(i%N+.5)*T-30+n*20,y:(i/N|0)*T-50-n%2*22,t:-n*.09});P.stats.pomar=(P.stats.pomar||0)+4;toast('Colheu: 4 '+IT[d[1]]);OF99.ganha(2)}
DESENHA_CHAO.push(function(list){VOO=VOO.filter(function(v){v.t+=fdt;return v.t<.6});VOO.forEach(function(v){var q=Math.max(0,v.t/.6);list.push({y:P.y+60,fn:function(){icon(v.id,v.x+(P.x-v.x)*q-14,v.y+(P.y-20-v.y)*q-Math.sin(q*3.14)*50-14,28)}})})});

/* ---------- crescimento e qualidade ---------- */
var QUAL=[['Comum','#c8d2e6'],['Boa','#8fe07a'],['Ótima','#8fd0ff'],['Perfeita','#ffd23f']],BONUS=[1,1.25,1.5],GIGA={abobora:1,melancia:1,couveflor:1,cebola:1,nabo:1,beterraba:1};
function etapa(s){return s.g>=1?4:s.g<.08?0:s.g<.33?1:s.g<.66?2:3}
function fator(o,s){return(s.a===2?1.5:s.a?1.15:1)*(o.e?BONUS[(o.n||1)-1]:1)}
function soEstufa(c){return !CROPS[c][3].some(Boolean)}
/* pouca sede, boa estação e adubo: cada um soma pontos */
function qualidade(o,s){var c=CROPS[s.c],t=(s.sec||0)/c[2],r=o.e?1.2:c[3][season()],p=(t<=.1?40:t<=.35?20:0)+(r>=1.2?25:r>=1?15:5)+[0,20,10,40][s.a||0];return p>=95?3:p>=75?2:p>=50?1:0}
/* o que a planta rende: nunca menos que antes da v100 */
function rende(o,s){var c=CROPS[s.c],q=qualidade(o,s),g={},x=EXTRA[c[0]];if(c[4])g.comida=c[4]+q;if(x)g[x[0][0]]=x[0][1]+(q>1?q-1:0);else if(CAT[c[0]]===2)g[c[0]]=2+(q>1?q-1:0);g['s_'+c[0]]=x?x[1]:2;if(q===3)g.premio100=1;return{q:q,g:g}}
function anota(s,q){var r=A().rec,k=CROPS[s.c][0];if(!(r[k]>=q))r[k]=q}
function gigante(o){if(!o||!o.p||!Array.isArray(o.cv))return false;var a=o.cv[0];return !!a&&!!GIGA[CROPS[a.c][0]]&&o.cv.every(function(s){return s&&s.c===a.c&&s.g>=1&&s.a})}
function colherGigante(i){var o=W.o[i],v=covas(o),c=CROPS[v[0].c],g={};v.forEach(function(s){var r=rende(o,s).g;for(var k in r)g[k]=(g[k]||0)+r[k]});g.premio100=(g.premio100||0)+3;if(!room('comida')||!give('comida',Math.min(room('comida'),g.comida+15)))return false;delete g.comida;for(var k in g)recebe(k,g[k]);
anota(v[0],3);P.stats.colheitas=(P.stats.colheitas||0)+9;P.stats.gigantes=(P.stats.gigantes||0)+1;for(k=0;k<9;k++)v[k]=null;setObj(i,o);for(k=0;k<3;k++)burst(i%N*T+32,(i/N|0)*T+20,k%2?'#ffd23f':'#8fd15a');OF99.ganha(20,'gigante');return true}
/* ---------- desenhos dos canteiros ---------- */
function flores(cx,y,w,h,u,c){var k=['#fff','#ffe08a','#ff9ac4','#c8b0ff'][c%4];[[-.28,.22],[.24,.14],[.02,.42],[.34,.5]].forEach(function(q){var a=cx+q[0]*w,b=y+q[1]*h;box(a-u,b-u/2,u*2.4,u,k);box(a-u/2,b-u,u,u*2.2,k);box(a-u/2,b-u/2,u,u,'#f0a81e')})}
function graos(cx,base,u,a){var k=['','#3a2414','#8fe05a','#ffd23f'][a];[[-3,0],[2,.6],[-1,-.8],[3.4,-.6]].forEach(function(q){box(cx+q[0]*u,base+q[1]*u-u,u,u,k)})}
function estrela(x,y,r,c){X.beginPath();for(var k=0;k<10;k++){var g=-1.571+k*.628,d=k%2?r*.45:r;X.lineTo(x+Math.cos(g)*d,y+Math.sin(g)*d)}X.closePath();X.fillStyle='#161616';X.lineWidth=r*.35;X.strokeStyle='#161616';X.stroke();X.fillStyle=c;X.fill()}
function estrelas(q,x,y,t,al){for(var n=0;n<q;n++)estrela(al==='right'?x-n*t*1.15-t/2:x+n*t*1.15,y-t/3,t*.55,QUAL[q][1])}
function desenhaGigante(c,x,y,ix,iy){var n='c_'+PLANTA85[CROPS[c][0]],r=ATLAS85[n],e=112/Math.max(r[2],r[3]),p=1+Math.sin(clock*2)*.012;shadow(x,y-4,52);atlas(n,x,y+2,e*p);for(var k=0;k<4;k++){var q=(clock*.7+k*.25)%1;box(x-44+k*29,y-20-q*80,5,5,'rgba(255,240,150,'+(1-q)+')')}}
var EST=[[['#fdfbf0','#d4dcd6'],'#46605a'],[['#ffe9a0','#d9a03a'],'#5a3c14'],[['#f0faff','#7cc4ff'],'#24406a']];
function armacao(n){return memo('es'+n,function(){return pix(50,58,function(E,R,L){var c=EST[n-1][0];[[24,4,3,20],[25,4,46,20]].forEach(function(q){L(c[1],q[0],q[1]+1,q[2],q[3]+1,2);L(c[0],q[0],q[1],q[2],q[3],1)});
R(c[1],3,20,44,3);R(c[0],3,20,44,1);[3,17,31,45].forEach(function(x){R(c[1],x,20,2,36);R(c[0],x,20,1,36)});R(c[1],24,6,2,15);R(c[0],24,6,1,15);R(c[1],3,38,44,1);R(c[1],3,53,44,3);R(c[0],3,53,44,1);
if(n>1){R('#b8540f',23,1,4,4);R('#ffd76a',24,2,2,2)}if(n>2)[10,24,38].forEach(function(x){R('#7cc4ff',x,23,3,3);R('#fff',x,23,1,1)})},EST[n-1][1])})}
function vidro(x,y,n){/* x centro, y base */X.fillStyle=n>2?'rgba(150,205,255,.34)':'rgba(190,232,236,.34)';X.beginPath();X.moveTo(x,y-108);X.lineTo(x+44,y-74);X.lineTo(x+44,y-4);X.lineTo(x-44,y-4);X.lineTo(x-44,y-74);X.closePath();X.fill()}
function estufa(q){var o=q.o,n=o.n||1,x=q.x+32,y=q.oy+64,ix=q.x/T|0,iy=q.oy/T|0;shadow(x,y-2,48);box(x-42,y-38,84,34,'#5f3f28');[0,1,2].forEach(function(f){box(x-40,y-34+f*11,80,3,'#7a5233')});vidro(x,y,n);
if(gigante(o))atlas('c_'+PLANTA85[CROPS[o.cv[0].c][0]],x,y-6,3.2);else covas(o).forEach(function(s,j){if(s)desenhaCova(s,x-26+j%3*26,y-28+(j/3|0)*11,.95,ix,iy,j)});
por(armacao(n),x,y+2);X.globalAlpha=.5;box(x-34,y-66,4,14,'#fff');box(x-28,y-60,4,14,'#fff');box(x+18,y-64,4,18,'#fff');X.globalAlpha=1;if(n>1)LUZES.push([x,y-40,150,.35]);if(n>2&&(clock*3|0)%4<2&&CFG.part&&Math.random()<fdt*6)parts.push({x:x-30+Math.random()*60,y:y-62,vx:0,vy:20,l:.35,c:'#a8dcff'});return true}
/* canteiro dentro da estufa de vidro: a terra e as nove plantas */
function canteiroDentro(q){if(!TERRA)TERRA=[terra(ATLAS85.solo),terra(ATLAS85.solo_m)];var o=q.o,x=q.x,y=q.oy,v=covas(o),m=v.some(function(s){return s&&s.w>0})?1:0;box(x-4,y-4,72,72,'#4a2f1c');box(x-3,y-3,70,3,'#a8713f');X.drawImage(TERRA[m],x,y);
if(gigante(o))desenhaGigante(v[0].c,x+32,y+60,x/T|0,y/T|0);else v.forEach(function(s,j){if(s)desenhaCova(s,x+12+j%3*20,y+[21,40,59][j/3|0],1,x/T|0,y/T|0,j)});var i=(y/T|0)*N+(x/T|0);if(ALVO92()===i)cantos92(x,y,'#ffe08a');return true}
CHAO.canteiro=1;
/* ---------- melhorar estufas ---------- */
var UP=[0,{vidro:6,barra99:4},{aco99:4,cristal:6,pecas:4}],UPG=[0,{vidro:12,barra99:10,componentes:2},{aco99:8,cristal:12,pecas:8}],FAZ=['','cresce 25% mais rápido','cresce 50% mais rápido e rega sozinha'];
function podeMelhorar(o){return canPay(UP[o.n||1])}
function pergunta(t,n,c,fn){var v=UI;open_(t,[{label:'Melhorar',fn:function(){if(!canPay(c))return toast('Faltam materiais');pay(c);fn();beep(520,.12);beep(780,.25);OF99.ganha(25*n);saveGame();UI=v&&v.canteiro!=null?v:null;toast('Estufa nível '+(n+1))}},{label:'Agora não',fn:function(){UI=v&&v.canteiro!=null?v:null}}],'Nível '+(n+1)+': '+FAZ[n]+'.\n'+cost(c),1)}
function melhorar(i){grow();var o=W.o[i],n=o.n||1;pergunta('Melhorar estufa',n,UP[n],function(){o.n=n+1;setObj(i,o)})}
function painel(){var c=P.casas[P.cv.k-100],n=c.ne||1;if(n>2)return open_('Painel da estufa',[{label:'Fechar',fn:close_}],'Nível 3: '+FAZ[2]+'.',1);grow();pergunta('Painel da estufa',n,UPG[n],function(){c.ne=n+1;canteiros()})}
/* estufa de vidro: canteiros de dentro viram canteiros de verdade na primeira visita */
function naEstufa(){return !!(P&&P.cv&&P.cv.k>=100&&P.casas[P.cv.k-100]&&P.casas[P.cv.k-100].m==='estufagrande')}
function canteiros(){var n=P.casas[P.cv.k-100].ne||1;for(var i in W.o){var o=W.o[i];if(!o||o.t!=='canteiro')continue;if(!o.p){o.p=1;o.e=1;o.cv=semPlantas();o.u=G.time}if(o.n!==n||!W.diff[i]){o.n=n;setObj(+i,o)}}}
var en=enter;enter=function(k){en.apply(this,arguments);if(naEstufa()){canteiros();grow()}};
var sp=startPlay;startPlay=function(){VOO=[];sp()};
SOLID.tanque100=SOLID.painel100=1;USO.tanque100=USO.painel100=0;
TABS.forEach(function(t){var i=t[1].indexOf('estufagrande');if(i>=0)t[1].splice(i,1);if(t[0]==='Fazenda')t[1].splice(1,0,'estufagrande','composteira100','macieira100','laranjeira100','cerejeira100')});
/* fachada: vidro, madeira branca e plantas lá dentro */
(function(){var c=pix(98,80,function(E,R,L){var w=['#fdfbf0','#d4dcd6'],v=['#a8dcd8','#8cc8c8','#6fb0b4'];R(v[1],5,32,88,42);for(var j=0;j<26;j++){var l=10+j*1.45;R(j<9?v[0]:v[1],49-l,6+j,l*2,1)}
/* folhagem vista pelo vidro */[[14,66],[24,62],[33,67],[64,64],[74,61],[84,66]].forEach(function(q,i){E(q[0],q[1],6,7,['#a8dc8a','#6fb070','#3f8058']);R(i%2?'#ff9a8a':'#ffd76a',q[0]-2,q[1]-3,2,2);R(i%2?'#ff9a8a':'#ffd76a',q[0]+2,q[1],2,2)});R('#8a5a38',5,71,88,4);
[[49,4,5,33],[49,4,93,33]].forEach(function(q){L(w[1],q[0],q[1]+1,q[2],q[3]+1,3);L(w[0],q[0],q[1],q[2],q[3],2)});R(w[1],38,4,22,3);R(w[0],38,4,22,1);[27,38,49,60,71].forEach(function(x){var y=x<49?4+(49-x)*.66:4+(x-49)*.66;L(w[1],x,y+2,x,32,1)});
R(w[1],4,32,90,4);R(w[0],4,32,90,2);[4,18,31,65,78,92].forEach(function(x){R(w[1],x,34,3,42);R(w[0],x,34,1,42)});R(w[1],4,53,28,2);R(w[1],65,53,28,2);R('#b4b0a8',4,74,91,4);R('#dcd8d0',4,74,91,1);for(var k=8;k<94;k+=9)R('#8a857e',k,75,1,3);
/* porta */R(w[1],38,40,22,38);R('#8cc8c8',41,43,7,32);R('#8cc8c8',51,43,7,32);R(w[0],38,40,22,2);R(w[0],48,42,2,36);R('#d9a03a',46,59,2,4);R('#d9a03a',51,59,2,4);R('#fff',42,45,1,9);R('#fff',53,45,1,9);[[10,38],[22,38],[70,38],[83,38]].forEach(function(q){L('#e8fbfa',q[0]+4,q[1],q[0],q[1]+9,1);L('#e8fbfa',q[0]+6,q[1]+1,q[0]+2,q[1]+10,1)})},'#2f4a48');c.complete=true;INTEIRA80.estufagrande=[c,92,49]})();
/* piso de pedra clara e paredes de vidro por dentro */
var ps=window.PISO;window.PISO=function(x,y,i){if(!naEstufa())return ps(x,y,i);var u=x*T,v=y*T,h=hsh(x,y);if(W.g[i]===2){box(u,v,T+1,T+1,'#a39c8c');[[0,0],[1,0],[0,1],[1,1]].forEach(function(q,n){box(u+q[0]*32+1,v+q[1]*32+1,30,30,(h>>n)%3?'#c0b9a8':'#b3ac9b');box(u+q[0]*32+1,v+q[1]*32+1,30,2,'#d4cebf')});if(h%5===0)box(u+28,v+30,8,4,'#7fa860');return}
if(W.g[i+N]===2){box(u,v,T+1,T+1,'#8cc8c8');box(u,v+30,T+1,20,'#7ab894');[10,34,52].forEach(function(a,n){box(u+a-8,v+26+(h>>n)%8,18,20,n%2?'#5f9a68':'#6fae74')});X.globalAlpha=.4;box(u+12,v+8,6,26,'#fff');box(u+22,v+4,4,26,'#fff');X.globalAlpha=1;box(u,v,T+1,6,'#fdfbf0');box(u,v+6,T+1,3,'#b8c4be');box(u,v+48,T+1,16,'#b4b0a8');box(u,v+48,T+1,3,'#dcd8d0');box(u,v+4,5,46,'#fdfbf0');box(u+5,v+6,2,42,'#b8c4be');return}
box(u,v,T+1,T+1,'#2c4a38');if(W.g[i+1]===2)box(u+50,v,14,T+1,'#dce6e0');if(W.g[i-1]===2)box(u,v,14,T+1,'#dce6e0')};
function tanque(x,y){shadow(x,y-4,30);por(memo('tq',function(){return pix(34,44,function(E,R){R('#5a8fb8',5,10,24,28);R('#8fc0e0',5,10,5,28);R('#3a6488',24,10,5,28);E(17,10,12,5,['#c8ecff','#6fb8e8','#3a7ab0']);R(FE[1],4,17,26,2);R(FE[1],4,31,26,2);R(FE[0],4,17,26,1);R(FE[0],4,31,26,1);R('#d9a03a',15,35,5,3);R('#ffe08a',16,38,2,3);R(FE[2],7,38,4,4);R(FE[2],23,38,4,4);R('#fff',12,8,5,1)})}),x,y+2)}
function caixaP(x,y,n){por(memo('pn'+n,function(){return pix(34,40,function(E,R){R(FE[2],15,26,4,12);R(FE[1],4,4,26,23);R(FE[0],4,4,26,2);R('#1c2a24',7,8,20,9);for(var k=0;k<3;k++){R(k<n?'#8fe07a':'#3a4a44',9+k*6,10,4,5)}R('#e04a3c',8,20,4,4);R('#ffd23f',15,20,4,4);R('#5ab4ff',22,20,4,4);R(FE[2],11,37,12,2)})}),x,y+2)}
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t,x=q.x+32,y=q.oy+62;if(POM[t]){pintaArv(t,q.o,x,y);return true}if(t==='tanque100'){tanque(x,y);return true}if(t==='painel100'){caixaP(x,y,P.casas[P.cv.k-100].ne||1);return true}if(t==='canteiro'&&P.cv&&!q.o.p)return true;return dw(q)};
var th=thumb;thumb=function(k,x,y,w){var c=POM[k]?arvore(k,2,k==='cerejeira100'?0:1,k!=='cerejeira100'):k==='estufa'?armacao(1):k==='composteira100'?memo('of'+k+'100',function(){return OF99.ART[k](1,0,false)}):null;if(!c)return th(k,x,y,w);var e=Math.min(w*1.25/c.height,w*1.15/c.width);if(k==='estufa'){X.fillStyle='rgba(150,215,220,.7)';X.beginPath();X.moveTo(x+w/2,y+w*.12);X.lineTo(x+w*.97,y+w*.42);X.lineTo(x+w*.97,y+w*1.2);X.lineTo(x+w*.03,y+w*1.2);X.lineTo(x+w*.03,y+w*.42);X.fill();box(x+w*.06,y+w*.86,w*.88,w*.32,'#5f3f28')}var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x+(w-c.width*e)/2,y+w*1.25-c.height*e,c.width*e,c.height*e);X.imageSmoothingEnabled=s};
var TXT={estufa:'Planta em qualquer estação. Dá para melhorar até o nível 3.',estufagrande:'12 canteiros, o ano todo, com água.',macieira100:'Cresce em 4 dias. Depois, 4 maçãs a cada 2 dias.',laranjeira100:'Cresce em 4 dias. Depois, 4 laranjas a cada 2 dias.',cerejeira100:'Cresce em 4 dias e floresce rosa na primavera. 4 cerejas a cada 2 dias.'};
var inf=window.INFO;window.INFO=function(k){return TXT[k]||inf(k)};

/* ---------- ligar ao jogo ---------- */
/* estufa não é moradia: ninguém vai morar nela nem conta nas missões de casa */
var cp=CASAS.completas;CASAS.completas=function(){return cp().filter(function(h){return h.m!=='estufagrande'})};
var it=interact;interact=function(){if(placing||P.sit!=null)return it();var i=mira(),o=W.o[i],t=o&&o.t;
if(POM[t])return colherArv(i,o);if(t==='painel100')return painel();if(t==='tanque100'){if(!count('regador'))return toast('Traga um regador para encher aqui');P.rega=REGA85;beep(620,.08,'sine',.06);beep(480,.14,'sine',.05);return toast('Regador cheio')}
it();if(t==='arbusto'&&!W.o[i]&&!P.cv&&Math.random()<.3){var l=season()===3?['frutagelo','erva']:['ervilha','cebola','girassol','algodao','erva'];var s='s_'+l[Math.random()*l.length|0];if(give(s,1))toast('Encontrou '+IT[s])}};
var pr=prompt_;prompt_=function(){var o=!placing&&P.sit==null&&W.o[mira()],t=o&&o.t;return POM[t]?'OK: '+(temFruta(o)?'colher frutas':'ver '+POM[t][0].toLowerCase()):t==='painel100'?'OK: painel da estufa':t==='tanque100'?'OK: encher regador':pr()};
var pl=place;place=function(){var k=placing,i=front(),a=W.o[i],n=a&&a.t==='estufa'?a.n||1:1;pl();var o=W.o[i];if(POM[k]&&o&&o.t===k&&!o.u){o.u=G.time;o.c=0;setObj(i,o)}if(k==='demolir'&&a&&!o)for(var z=1;z<n;z++)for(var m in UP[z])recebe(m,UP[z][m]>>1)};
NC.slice(0,6).forEach(function(v,n){V62.C[0][2].push(['madeira',8+n%3*2,'s_'+v[0],3,n>4?2:0])});
var mg=migrate;migrate=function(){mg();A();if(!P.v100){P.v100=1;P.over=P.over||{};['ervilha','cebola','girassol','algodao'].forEach(function(k){P.over['s_'+k]=(P.over['s_'+k]||0)+2})}};

/* ---------- lista de adubos na tela do canteiro ---------- */
function adubos(){return count('adubo100')+count('adubor100')+count('adubod100')}
function semAdubo(v){return[0,1,2,3,4,5,6,7,8].filter(function(j){return v[j]&&!v[j].a&&v[j].g<1})}
function poe(o,i,n,l,pula){l=l.slice(0,count(ADUBO[n]));if(!l.length)return;grow();var v=covas(o);take(ADUBO[n],l.length);l.forEach(function(j){v[j].a=n;pula(j,n===3?'#ffd23f':'#8fe05a')});setObj(i,o);act(4);beep(240,.1,'triangle');beep(360,.14,'triangle');toast(l.length+(l.length>1?' plantas adubadas':' planta adubada'))}
function lista(S,o,i,x,y,w,el,quadro,pula){var v=covas(o),fa=semAdubo(v),s=v[S.j],pode=s&&!s.a&&s.g<1,z=0;texto('Escolha o adubo',x,y+36,38,'#ffd23f',null,w);
[1,2,3].forEach(function(n){var id=ADUBO[n],q=count(id),b=y+60+(n-1)*205;quadro(x,b,w,190,q?'#c9a86a':'#4a4436',q?'#1f2940':'#171b26');X.globalAlpha*=q?1:.4;icon(id,x+18,b+16,84);texto(IT[id],x+120,b+50,34,'#fff4d6',null,w-250);texto('x'+q,x+w-24,b+50,34,'#ffd23f','right');texto(['','Cresce 15% mais rápido, qualidade melhor','Cresce 50% mais rápido','Qualidade máxima, cresce 15% mais rápido'][n],x+120,b+88,25,'#c8d2e6',null,w-140);if(!q){X.globalAlpha/=.4;return}
[['a'+(n-1)*2,'Só o slot '+(S.j+1),pode,function(){if(!pode)return toast(s?'Esta planta não precisa':'Slot vazio');poe(o,i,n,[S.j],pula);fim()}],['a'+((n-1)*2+1),'Todas ('+Math.min(q,fa.length)+')',fa.length,function(){poe(o,i,n,fa,pula);fim()}]].forEach(function(t,m){var a=x+18+m*(w-24)/2,lw=(w-60)/2,f=S.f===t[0];el(t[0],a,b+108,lw,66,t[3]);quadro(a,b+108,lw,66,f?'#ffd23f':t[2]?'#c9a86a':'#4a4436',f?'#ffd23f':t[2]?'#2f4a35':'#1b2231');texto(t[1],a+lw/2,b+152,30,f?'#161616':t[2]?'#fff4d6':'#8b8f9a','center',lw-20)})});
if(S.f==='a0'&&!S.els.some(function(e){return e.id==='a0'})){var p=S.els.filter(function(e){return e.id[0]==='a'})[0];if(p)S.f=p.id}
function fim(){if(!semAdubo(v).length||!adubos()){S.adu=0;S.f='ad'}}}
/* plantas colhidas saltam do slot e voam até a mochila, no alto da tela */
function voar(l){l.forEach(function(a){var t=(Date.now()-a.t)/750;if(t<0)return;t=Math.min(1,t);var e=t*t*(3-2*t),x=a.x+(1380-a.x)*e,y=a.y+(110-a.y)*e-Math.sin(t*3.14)*170,r=ATLAS85['c_'+PLANTA85[CROPS[a.c][0]]];if(!r)return;X.save();X.translate(x,y);X.rotate(Math.sin(t*7)*.5);var z=5.4*(1+Math.sin(Math.min(1,t*3)*3.14)*.35)*(1-e*.55);X.drawImage(ATLAS,r[0],r[1],r[2],r[3],-r[2]*z/2,-r[3]*z/2,r[2]*z,r[3]*z);X.restore();for(var k=0;k<5;k++){var g=k*1.26+t*6;box(x+Math.cos(g)*50*(1-t),y+Math.sin(g)*50*(1-t),7,7,QUAL[a.q][1])}if(a.q)estrelas(a.q,x-20,y-60,26)});return l.filter(function(a){return Date.now()-a.t<750})}

/* ---------- almanaque ---------- */
function almanaque(){var S={els:[],cheia:1,f:'c0',j:0,back:farmMenu};S.draw=function(){S.els=[];var est=season(),rec=A().rec;X.save();X.imageSmoothingEnabled=false;box(0,0,1920,1080,'rgba(4,8,14,.7)');OF99.quadro(96,40,1728,1000,'#c9a86a','#0e1520');texto('Almanaque das plantas',150,120,50,'#ffd23f');texto('Estação: '+SEASONS[est],860,118,32,'#c8d2e6');
S.els.push({id:'x',x:1610,y:66,w:160,h:70,fn:farmMenu});var fx=S.f==='x';OF99.quadro(1610,66,160,70,fx?'#ffd23f':'#c9a86a',fx?'#ffd23f':'#5a2620');texto('Voltar',1690,112,32,fx?'#161616':'#fff4d6','center');
CROPS.forEach(function(c,n){var x=140+n%8*206,y=156+(n/8|0)*214,f=S.f==='c'+n,r=c[3][est];S.els.push({id:'c'+n,x:x,y:y,w:196,h:204,fn:function(){S.j=n}});OF99.quadro(x,y,196,204,f||S.j===n?'#ffd23f':r>=1?'#4f8a4a':'#4a4436',f||S.j===n?'#33402c':'#182131');atlasIco('c_'+PLANTA85[c[0]],x+54,y+14,88);texto(c[1],x+98,y+136,25,'#fff4d6','center',180);
for(var e=0;e<4;e++){box(x+34+e*34,y+150,28,12,'#05080f');box(x+36+e*34,y+152,24,8,soEstufa(n)?'#3a4458':c[3][e]>=1?'#8ac850':c[3][e]>0?'#e0a040':'#5a2c2c')}if(rec[c[0]]!=null){if(rec[c[0]])estrelas(rec[c[0]],x+98-(rec[c[0]]-1)*14,y+188,24);else texto('comum',x+98,y+186,20,'#8b93a6','center')}else texto('ainda não colhida',x+98,y+186,19,'#6f7890','center')});
var c=CROPS[S.j],g=EXTRA[c[0]],b=812;OF99.quadro(140,b,1640,200,'#6d5a3c','#131b29');atlasIco('c_'+PLANTA85[c[0]],166,b+24,150);texto(c[1],350,b+56,42,'#ffd23f');var h=c[2]/60;texto('Cresce em '+(h/24).toFixed(1).replace('.0','').replace('.',',')+(h/24<2?' dia':' dias')+'   ·   '+(soEstufa(S.j)?'só em estufa':'melhor em '+MES.filter(function(m,i){return c[3][i]===Math.max.apply(0,c[3])}).join(', ').toLowerCase()),350,b+100,29,'#8fd0ff',null,1400);
texto('Rende: '+(c[4]?c[4]+' de comida':'')+(g?g[0][1]+' '+IT[g[0][0]]:CAT[c[0]]===2?' + 2 '+IT[c[0]]:'')+(GIGA[c[0]]?'   ·   pode virar gigante: 9 iguais, todas adubadas':''),350,b+140,28,'#fff4d6',null,1400);texto('Melhor colheita: '+(rec[c[0]]==null?'nenhuma ainda':QUAL[rec[c[0]]][0])+'   ·   Água sem falta, boa estação e adubo dão qualidade Perfeita.',350,b+178,26,'#c8d2e6',null,1400);X.restore()};
S.key=function(k){if(!S.els.length)S.draw();var c=S.els.filter(function(e){return e.id===S.f})[0]||S.els[0];if(k==='a')return c.fn();if(k==='back'||k==='y'||k==='start')return farmMenu();var b=OF99.vizinho(S.els,c,k);if(b){S.f=b.id;if(b.id[0]==='c')S.j=+b.id.slice(1);beep(330,.03)}};UI=S}
var fm=farmMenu;farmMenu=function(){fm();UI.items.unshift({label:'Almanaque das plantas',fn:almanaque})};
AGRO100={etapa:etapa,fator:fator,qualidade:qualidade,QUAL:QUAL,ADUBO:ADUBO,rende:rende,anota:anota,gigante:gigante,colherGigante:colherGigante,estrelas:estrelas,flores:flores,graos:graos,soEstufa:soEstufa,podeMelhorar:podeMelhorar,melhorar:melhorar,lista:lista,voar:voar,adubos:adubos,semAdubo:semAdubo,desenhaGigante:desenhaGigante,canteiroDentro:canteiroDentro,estufa:estufa,naEstufa:naEstufa,POM:POM,temFruta:temFruta,almanaque:almanaque,NC:NC,FOGAO:FOGAO};
})();
