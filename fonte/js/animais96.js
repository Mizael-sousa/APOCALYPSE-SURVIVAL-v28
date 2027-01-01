/* ===== v96: ANIMAIS DOMESTICÁVEIS (etapa 3) =====
   Tudo de animal manso mora aqui: conquistar, seguir, pastar, comer, dormir, produzir e defender. O cão continua em animals.js.
   Selvagens: território em fauna86.js, perseguição em animais88.js, caça em nucleo85.js. O lobo selvagem é inimigo (foes) até ser conquistado.
   No save, cada manso fica em P.an: {k,x,y,d, dom:1 conquistado, nome, seg:1 seguindo, novo:1 ainda não chegou à vila, h: abrigo ou lar:[x,y], fed, p, am, cd}.
   Vaca e galinha que já vêm com o curral e o galinheiro não têm dom, mas vivem do mesmo jeito. */
var ANIMAIS96={};
(function(){
/* pas: passeio, cor: corrida (px/s), r: raio do pasto em quadrados, come/vai/corre: chance de cada coisa, conf: ofertas até confiar,
   prod: [item, quantidade, ciclo em minutos, o que aparece ao coletar, nome do produto] */
var E={
galinha:{f:1,pas:34,cor:150,r:2.6,come:.55,vai:.35,corre:.03,t:[.8,2],conf:2,prod:['ovo',2,1440,'Ovos coletados','Ovos'],jeito:'Cisca o dia todo e foge de quem chega correndo.'},
vaca:{f:1,pas:26,cor:120,r:3.2,come:.6,vai:.3,corre:.01,t:[3,7],conf:3,prod:['leite',2,2160,'Leite coletado','Leite'],jeito:'Calma: passa horas pastando.'},
ovelha:{f:1,pas:32,cor:150,r:3.4,come:.45,vai:.42,corre:.05,t:[2,4],conf:3,prod:['la',2,2160,'Lã tosquiada','Lã'],jeito:'Anda em grupo com as outras ovelhas.'},
cabra:{f:1,pas:42,cor:170,r:3.8,come:.3,vai:.45,corre:.15,t:[1,3],conf:3,prod:['leite',1,1440,'Leite de cabra coletado','Leite'],jeito:'Agitada, adora dar umas corridas.'},
porco:{f:0,pas:30,cor:140,r:2.8,come:.55,vai:.3,corre:.05,t:[2,5],conf:3,prod:['comida',2,2160,'Achou trufas','Trufas'],jeito:'Fuça a terra atrás de trufas.'},
javali:{f:0,pas:44,cor:230,r:4,come:.4,vai:.45,corre:.07,t:[1.5,4],conf:3,luta:[20,1.8,44],prod:['comida',2,1440,'Desenterrou raízes e sementes','Raízes e sementes'],jeito:'Cava a terra e investe contra criaturas.'},
lobo:{f:0,pas:50,cor:300,r:5.5,come:.06,vai:.6,corre:.08,t:[1.5,4],conf:4,luta:[13,.8,16],jeito:'Caça criaturas ao seu lado e vigia a vila à noite.'},
boi:{f:0,pas:24,cor:110,r:3,come:.6,vai:.25,corre:.01,t:[3,7],conf:3,jeito:'Forte e tranquilo.'},
pintinho:{f:0,pas:36,cor:120,r:2.2,come:.5,vai:.4,corre:.06,t:[.6,1.6],conf:2,jeito:'Vive atrás das galinhas.'}};
E.galinhaR=E.galinha;
AK.lobo=['Lobo',11,50,62,null,0,0,150];
/* abrigo de cada um; quem não cabe vive solto na vila, mas produz mais devagar */
var ABRIGO={galinha:'galinheiro',vaca:'curral',ovelha:'curral',cabra:'curral',porco:'curral',boi:'curral',javali:'curral'},VAGAS=4,MAX=16,SEGUE=4;
var NOMES=['Pipoca','Mel','Trovão','Amora','Biscoito','Nuvem','Faísca','Canela','Bolota','Estrela','Tufão','Jade','Pingo','Brisa','Sombra','Paçoca','Lua','Cacau','Ventania','Girassol'];
/* produtos */
var IDS={ovo:['Ovo',2,'Come na hora (+12 de fome). No fogão, 2 ovos viram uma omelete.'],leite:['Leite',2,'Fresco: +15 de fome e +25 de sede. No fogão, 2 viram queijo.'],la:['Lã',1,'Use na mochila para fiar: 1 lã vira 1 tecido.'],omelete:['Omelete',2,'Fome +50, energia +25.'],queijo:['Queijo',2,'Fome +45, energia +30.']};
for(var q in IDS){IT[q]=IDS[q][0];CAT[q]=IDS[q][1];DESC[q]=IDS[q][2]}
var COMER={ovo:[12,0,0],leite:[15,25,0],omelete:[50,0,25],queijo:[45,0,30]},OVO=new Image();OVO.src='sprites/farm_sprites/pintinho.png';
var us=useSlot;useSlot=function(i){var s=P.inv[i];if(!s)return us(i);
if(s.id==='la'){take('la',1);recebe('tecido',1);beep(520,.1);return toast('Fiou a lã: +1 Tecido')}
var c=COMER[s.id];if(!c)return us(i);if((P.food>=100||!c[0])&&(P.water>=100||!c[1])&&(P.en>=100||!c[2]))return toast('Você não precisa disso agora');
P.food=Math.min(100,P.food+c[0]);P.water=Math.min(100,P.water+c[1]);P.en=Math.min(100,P.en+c[2]);toast((s.id==='leite'?'Bebeu: ':'Comeu: ')+IT[s.id]);take(s.id,1);beep(520,.1)};
/* ícones em pixels, com o contorno dos outros itens */
var PX={leite:['.....kkkk.......','.....kbbk.......','.....kbbk.......','....kkkkkk......','....kvwwvk......','...kvwwwwvk.....','..kvwwwwwwvk....','..kwwwwwwwvk....','..kwwwwwwwvk....','..kwwaaaawvk....','..kwwaaaawvk....','..kwwwwwwwvk....','..kwwwwwwwvk....','..kvwwwwwvvk....','...kkkkkkkk.....','................'],
la:['................','......kkkk......','....kkwwwwkk....','...kwwwwwwwwk...','..kwwvvwwwvwwk..','..kwvwwvwvwwwk..','.kwwwwwwwwwwvwk.','.kwvwwwvvwwwvwk.','.kwwvvvwwvwwwvk.','.kwwwwwwwwvvvvk.','..kvwwvwwwwwvk..','..kvvwwvvwwvvk..','...kvvvwwvvvk...','....kkvvvvkk....','......kkkk......','................'],
omelete:['................','................','................','....kkkkkkk.....','..kkyyyyyyykk...','.kyyyyyyyyyyyk..','kyyygyyyrryyyyk.','kyyyyyyyrryygyyk','kooyyyyyyyyyyook','kwoooooooooooowk','kwwwooooooooowwk','.kwwwwwwwwwwwwk.','..kkvvvvvvvvkk..','....kkkkkkkk....','................','................'],
queijo:['................','................','..........kkk...','........kkyyyk..','......kkyyyyyyk.','....kkyyyyyyyyk.','..kkyyyyyyyyyyyk','.kyyyyyyyyyyyyyk','.koooooooooooook','.kyyyyooyyyyyyyk','.kyyyyooyyyooyyk','.kyyyyyyyyyooyyk','.kyyooyyyyyyyyyk','.koooooooooooook','..kkkkkkkkkkkkk.','................']},
CP={k:'#24160f',w:'#fdf8ec',v:'#d8cdb8',b:'#8a5d36',a:'#7fb8e8',y:'#ffd24a',o:'#e09a2c',g:'#5f9c3e',r:'#d8503c'},PC={};
var ic=icon;icon=function(id,x,y,s){if(id==='ovo'){if(!OVO.width)return;var z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(OVO,2,32,13,14,x+s*.1,y+s*.05,s*.82,s*.88);X.imageSmoothingEnabled=z;return}
var p=PX[id];if(!p)return ic(id,x,y,s);if(!PC[id]){var c=PC[id]=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=16;p.forEach(function(l,b){for(var a=0;a<16;a++)if(CP[l[a]]){g.fillStyle=CP[l[a]];g.fillRect(a,b,1,1)}})}
var t=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(PC[id],x,y,s,s);X.imageSmoothingEnabled=t};
/* fogão */
var RF=[['omelete',{ovo:2}],['queijo',{leite:2}]],i3=interact;interact=function(){var o=P.cv&&P.cv.k>=100&&!placing&&W.o[mira()];i3();if(!o||o.t!=='fogao'||!UI||!UI.items||UI.title!=='Fogão')return;
UI.items=RF.map(function(r){return{ico:r[0],label:IT[r[0]]+' ('+cost(r[1])+')',fn:function(){if(!canPay(r[1]))return toast('Faltam ingredientes');if(!give(r[0],1))return;pay(r[1]);close_();toast(IT[r[0]]+': pronto');beep(800,.2)}}}).concat(UI.items);UI.cols=2};

/* ---------- estado que não vai para o save ---------- */
var RT=new WeakMap();function rt(a){var r=RT.get(a);if(!r){r={t:Math.random()*3,m:'',cv:0};RT.set(a,r)}return r}
function meus(){return(P.an||[]).filter(function(a){return E[a.k]})}
function doms(){return meus().filter(function(a){return a.dom})}
function seguindo(){return doms().filter(function(a){return a.seg})}
function raca(a){return AK[a.k][0]}
function nome(a){return a.nome||raca(a)}
function oa(a){return E[a.k].f?'a':'o'}
function px(i){return[i%N*T+32,(i/N|0)*T+32]}
/* quadrado onde o corpo cabe: sem objeto sólido, fora da base do curral e de dentro das construções */
var LV={w:null,v:-1,m:null};function livre(i){if(i<0||i>=N*N)return false;if(LV.w!==W||LV.v!==MAPA_V){LV.w=W;LV.v=MAPA_V;LV.m=new Int8Array(N*N)}var c=LV.m[i];if(!c)c=LV.m[i]=passa(i)&&!naPedra(px(i)[0],px(i)[1]).length?1:2;return c===1}
function pertoLivre(x,y,r){var tx=x/T|0,ty=y/T|0;for(var d=0;d<=(r||7);d++){var m=-1,md=1e9;for(var b=-d;b<=d;b++)for(var a=-d;a<=d;a++){if(Math.max(Math.abs(a),Math.abs(b))!==d)continue;var i=(ty+b)*N+tx+a;if(!livre(i)||inside({x:px(i)[0],y:px(i)[1]}))continue;var e=Math.hypot(px(i)[0]-x,px(i)[1]-y);if(e<md){md=e;m=i}}if(m>=0)return m}return-1}
/* caminho em largura; se não chega, vai até o ponto alcançado mais perto */
var DE=new Int32Array(N*N);function trilha(a,b){DE.fill(-1);/* contorna o jogador, a não ser que o destino seja ele */var eu=[0,1,-1,N,-N].map(function(d){return tileOf(P)+d}).filter(function(j){return j!==a&&Math.hypot(px(j)[0]-P.x,px(j)[1]-P.y)<54});if(Math.hypot(px(b)[0]-P.x,px(b)[1]-P.y)>90)eu.forEach(function(j){if(j>=0&&j<N*N)DE[j]=j});var q=[a],m=a,md=1e9;DE[a]=a;for(var k=0;k<q.length&&k<3000;k++){var c=q[k],d=Math.abs(c%N-b%N)+Math.abs((c/N|0)-(b/N|0));if(d<md){md=d;m=c;if(!d)break}for(var n=0;n<4;n++){var j=c+[1,-1,N,-N][n];if(j>=0&&j<N*N&&DE[j]<0&&livre(j)){DE[j]=c;q.push(j)}}}
var r=[];while(m!==a){r.push(m);m=DE[m]}return r.reverse()}
var buscas=0;
/* anda até (x,y) contornando tudo; devolve a distância. Nunca fica preso: se raspar numa quina, desliza até o centro do quadrado livre */
function ir(a,x,y,v,dt){var r=rt(a),d=Math.hypot(x-a.x,y-a.y),b=(y/T|0)*N+(x/T|0),t=tileOf(a),gx=x,gy=y;if(d<5){a.mv=false;return 0}
if(t!==b){if((r.b!==b||!r.c||!r.c.length)&&!(r.cal>clock)&&buscas<2){buscas++;r.b=b;r.c=trilha(t,b);r.cal=clock+.45}
if(!r.c||!r.c.length){a.mv=false;return r.b===b&&r.c?0:d}
while(r.c.length>1&&(r.c[0]===t&&Math.hypot(px(t)[0]-a.x,px(t)[1]-a.y)<22))r.c.shift();
var g=px(r.c[0]);if(Math.hypot(g[0]-a.x,g[1]-a.y)<8){r.c.shift();if(!r.c.length){a.mv=false;return d}g=px(r.c[0])}gx=g[0];gy=g[1]}
var dx=gx-a.x,dy=gy-a.y,m=Math.hypot(dx,dy)||1,p=Math.min(m,v*dt),ox=a.x,oy=a.y;moveBody(a,dx/m*p,dy/m*p);
if(Math.hypot(a.x-ox,a.y-oy)<p*.5){r.pr=(r.pr||0)+dt;if(r.pr>.25){var nx=ox+dx/m*p,ny=oy+dy/m*p,ti=(ny/T|0)*N+(nx/T|0);if(ti===t||livre(ti)){a.x=nx;a.y=ny}if(r.pr>3){r.pr=0;r.c=null;r.cal=0}}}else r.pr=Math.max(0,(r.pr||0)-dt*3);
a.mv=true;if(Math.abs(dx)>6)a.d=dx>0?1:-1;
/* 2 s sem avançar: alguém está no caminho. Passa por ele e refaz a rota (cute.js respeita passa96) */
if(!(r.ck>clock-2)||r.ck>clock){r.ck=clock;if(r.cx!==undefined&&clock-r.cu<2.6&&Math.hypot(a.x-r.cx,a.y-r.cy)<v*.35){a.passa96=clock+1.6;r.cal=0;r.c=null}r.cx=a.x;r.cy=a.y}r.cu=clock;return d}

/* ---------- onde mora ---------- */
function abrigoOk(a){return a.h!=null&&W.o[a.h]&&(W.o[a.h].t==='curral'||W.o[a.h].t==='galinheiro')}
function lar(a){var r=rt(a);if(r.lar&&r.larT>clock&&r.larW===W)return r.lar;var i,x,y,p=P.vila85&&P.vila85.praca;if(abrigoOk(a)){x=a.h%N*T+32;y=(a.h/N|0)*T+62+T*1.5}else if(a.lar){x=a.lar[0];y=a.lar[1]}else if(p){x=(p[0]+5)*T;y=(p[1]+11)*T}else{x=a.x;y=a.y}
i=pertoLivre(x,y,8);r.lar=i<0?[a.x,a.y]:px(i);r.larT=clock+5+Math.random();r.larW=W;return r.lar}
function vaga(a,x,y,raio){var t=ABRIGO[a.k];if(!t)return-1;var m=-1,md=raio;Object.keys(W.diff).forEach(function(k){var o=W.o[k];if(!o||o.t!==t)return;k=+k;if(doms().filter(function(b){return b!==a&&b.h===k}).length>=VAGAS)return;var d=Math.hypot(px(k)[0]-x,px(k)[1]-y);if(d<md){md=d;m=k}});return m}
function morar(a,x,y,raio){var h=vaga(a,x,y,raio);delete a.seg;delete a.novo;delete a.lar;delete a.h;if(h>=0)a.h=h;else a.lar=[Math.round(x),Math.round(y)];rt(a).larT=0;return h>=0}
function praca(){var p=P.vila85&&P.vila85.praca;return p?[(p[0]+5.5)*T,(p[1]+4.5)*T]:null}
function paraVila(a){var c=praca();if(!c)return;var g=Math.random()*6.28,i=pertoLivre(c[0]+Math.cos(g)*T*8,c[1]+Math.sin(g)*T*7,9),p=i<0?c:px(i);var h=vaga(a,c[0],c[1],T*30);if(h>=0)morar(a,px(h)[0],px(h)[1],T*2);else morar(a,p[0],p[1],0)}

/* ---------- conquistar ---------- */
var CORA=[],ISCA=[];
function coracoes(a,n,cor){for(var i=0;i<n;i++)CORA.push({x:a.x+Math.random()*44-22,y:a.y-44-Math.random()*14,t:-i*.16,c:cor||'#5fe06a',s:Math.random()<.5?4:3})}
function cheio(a){if(doms().length<MAX)return false;toast('Você já cuida de '+MAX+' animais');return true}
function domar(a){var b=mk(a.k,a.x,a.y),us=doms().map(function(x){return x.nome}),l=NOMES.filter(function(n){return us.indexOf(n)<0});b.d=a.d||1;if(a.g8!==undefined)b.g8=a.g8;b.dom=1;b.nome=l.length?l[Math.random()*l.length|0]:raca(a);b.fed=G.time+1440;if(E[a.k].prod)b.p=G.time+E[a.k].prod[2];
if(seguindo().length<SEGUE){b.seg=1;b.novo=1}else b.lar=[Math.round(a.x),Math.round(a.y)];
a.criado=1;wild=wild.filter(function(c){return c!==a});foes=foes.filter(function(c){return c!==a});P.an.push(b);P.stats.criados=(P.stats.criados||0)+1;coracoes(b,7);beep(620,.12);beep(820,.2);SOM85.falar(b,1);
toast(raca(a)+' confia em você! '+(b.seg?b.nome+' vai te seguir até a vila':b.nome+' espera aqui: você já tem '+SEGUE+' seguindo'));saveGame(true);return b}
function confiar(a){a.conf=(a.conf||0)+1;a.medo=0;a.mad=0;coracoes(a,3);beep(520,.12);if(a.conf>=E[a.k].conf)a.virou=1;else toast(raca(a)+': confiança '+a.conf+' de '+E[a.k].conf)}
/* mansos por natureza: comida na mão */
function oferecer(a){if(a.come>clock||a.virou)return toast(raca(a)+' está comendo');if(cheio())return;if(!count('comida'))return toast('Ofereça comida para conquistar: você está sem');take('comida',1);a.come=clock+2.4;a.medo=0;a.depois=1;toast(raca(a)+' aceitou a comida')}
/* lobo e javali: jogue a comida de longe */
function bravo(){if(P.cv||placing||P.sit!=null)return null;var m=null,md=250;foes.forEach(function(e){if(e.k==='lobo'&&e.hp>0)v(e)});wild.forEach(function(e){if(e.k==='javali'||e.k==='lobo')v(e)});
function v(e){var x=e.x-P.x,y=e.y-P.y,d=Math.hypot(x,y);if(d<md&&(x*P.dx+y*P.dy>d*.45||d<60)){md=d;m=e}}return m}
function jogar(e){if(e.isca||e.come>clock||e.virou)return toast(raca(e)+' está comendo');if(cheio())return;take('comida',1);act(4);beep(300,.08);var d=Math.hypot(P.x-e.x,P.y-e.y)||1,k=Math.min(50,d*.4),x=e.x+(P.x-e.x)/d*k,y=e.y+(P.y-e.y)/d*k;if(preso(x,y)){x=e.x;y=e.y}
e.isca={x:x,y:y,x0:P.x,y0:P.y-20,t:0,hp:e.hp};e.hp0=e.hp;ISCA.push(e.isca)}
/* devolve true enquanto o bicho está ocupado com a comida (não ataca) */
function distraido(e,dt){var s=e.isca,ox=e.x,oy=e.y;if(s||e.come>clock||e.manso>clock){if(e.hp0!==undefined&&e.hp!=null&&e.hp<e.hp0){/* apanhou: perde a confiança */if(s)s.fim=1;e.isca=null;e.come=0;e.manso=0;e.conf=0;delete e.hp0;e.depois=0;toast(raca(e)+' se assustou');return false}}
if(s){e.est='WANDER';s.t+=dt;if(s.t<.45)return fim(e,ox,oy,dt);var dx=s.x-e.x,dy=s.y-e.y,d=Math.hypot(dx,dy)||1;if(d>34&&s.t<4){moveBody(e,dx/d*95*dt,dy/d*95*dt);return fim(e,ox,oy,dt)}
s.fim=1;s.ate=clock+2.4;e.isca=null;e.come=clock+2.4;e.depois=1;e.d=dx>0?1:-1;return fim(e,ox,oy,dt)}
if(e.come>clock){e.est='IDLE';return fim(e,ox,oy,dt)}
if(e.manso>clock){e.est='IDLE';return fim(e,ox,oy,dt)}return false}
function fim(e,ox,oy,dt){e.te=0;e.mad=0;e.calma=1;BICHOS89.rumo(e,ox,oy,dt);e.mv=Math.hypot(e.x-ox,e.y-oy)>.02;e.vel=e.mv?95:0;return true}
function acabouDeComer(e){if(!e.depois||e.come>clock||e.isca)return;e.depois=0;e.come=0;if(!E[e.k])return;if(P.an.indexOf(e)<0){confiar(e);e.manso=clock+9}else coracoes(e,2)}
var l8=EST88.lobo;EST88.lobo=function(e,dt,n){if(!distraido(e,dt))l8(e,dt,n)};
var c8=EST88.correndo;EST88.correndo=function(a){return a.corre96||c8(a)};

/* ---------- vida dos mansos ---------- */
function dorme(a){var h=G.time%1440/60;return a.k==='lobo'?h>=10&&h<14:h>=20.5||h<6}
function alvo(a,r){if(!E[a.k].luta)return null;if(r.al&&r.al.hp>0&&foes.indexOf(r.al)>=0&&r.at>clock)return r.al;if(r.at>clock)return null;r.at=clock+.4;r.al=null;var c=a.seg?[P.x,P.y]:lar(a),m=a.seg?420:520;
foes.forEach(function(e){if(!(e.hp>0)||e.isca||e.come>clock||e.manso>clock||Math.hypot(e.x-c[0],e.y-c[1])>(a.seg?520:900))return;var d=Math.hypot(e.x-a.x,e.y-a.y);if(d<m){m=d;r.al=e}});return r.al}
function lutar(a,e,r,dt){var L=E[a.k].luta,d=Math.hypot(e.x-a.x,e.y-a.y),f=G.time<a.fed?1.5:1;r.m='Lutando';r.gol=(r.gol||0)-dt;r.enc=d<95?(r.enc||0)+dt:0;/* criatura encostada num obstáculo: morde de onde dá */if(d>50&&!(r.enc>.8)){a.corre96=1;if(d<130&&!preso(a.x,a.y)){var v=E[a.k].cor*dt,ox=a.x,oy=a.y;moveBody(a,(e.x-a.x)/d*v,(e.y-a.y)/d*v);a.mv=true;if(Math.hypot(a.x-ox,a.y-oy)>v*.5)return}ir(a,e.x,e.y,E[a.k].cor,dt);return}
a.mv=false;a.d=e.x>a.x?1:-1;a.g8=Math.round(Math.atan2(e.y-a.y,e.x-a.x)/.7854+8)%8;if(r.gol<=0){r.gol=L[1];r.bote=clock+.42;e.hp-=L[0]*f;moveBody(e,(e.x-a.x)/(d||1)*L[2],(e.y-a.y)/(d||1)*L[2]);burst(e.x,e.y,'#c33');beep(a.k==='lobo'?210:110,.1,'sawtooth',.07);if(e.hp<=0)P.stats.abates=(P.stats.abates||0)+1}}
function escolhe(a,r){var K=E[a.k],q=Math.random(),c=lar(a);r.t=K.t[0]+Math.random()*(K.t[1]-K.t[0]);r.w=null;r.cor=0;
if(q<K.come){a.come=clock+r.t;r.m=a.k==='galinha'||a.k==='galinhaR'||a.k==='pintinho'?'Ciscando':a.k==='javali'||a.k==='porco'?'Fuçando a terra':a.k==='lobo'?'Roendo um osso':'Pastando';return}
if(q<K.come+K.vai+K.corre){r.cor=q>K.come+K.vai;var o=c;/* ovelha perto de ovelha, pintinho perto de galinha */if(Math.random()<.6&&(a.k==='ovelha'||a.k==='pintinho')){var g=meus().filter(function(b){return b!==a&&(b.k===a.k&&a.k==='ovelha'||a.k==='pintinho'&&/^galinha/.test(b.k))&&Math.hypot(b.x-c[0],b.y-c[1])<T*6})[0];if(g)o=[g.x,g.y]}
for(var n=0;n<6;n++){var s=Math.random()*6.28,d=(.8+Math.random()*(K.r-.8))*T,x=o[0]+Math.cos(s)*d,y=o[1]+Math.sin(s)*d,i=(y/T|0)*N+(x/T|0);if(livre(i)&&!inside({x:x,y:y})&&!(W.o[i]&&W.o[i].p)){r.w=px(i);r.t=7;r.m=r.cor?'Correndo':'Passeando';return}}}
r.m='Parad'+oa(a)}
function viver(a,dt,sel){var K=E[a.k],r=rt(a),e,d,c;a.corre96=0;a.dorme=0;a.mv=false;
if(!livre(tileOf(a))&&!((r.sol=(r.sol||0)+dt)<1.2)){var i=pertoLivre(a.x,a.y,8);r.sol=0;if(i>=0){a.x=px(i)[0];a.y=px(i)[1]}}else if(livre(tileOf(a)))r.sol=0;
if(!sel&&(e=alvo(a,r))){a.come=0;return lutar(a,e,r,dt)}
if(a.come>clock)return;if(a.depois)acabouDeComer(a);
if(!sel&&a.seg){d=Math.hypot(P.x-a.x,P.y-a.y);r.m='Seguindo você';if(d>1000){var s=spot(P.x,P.y);a.x=s.x;a.y=s.y;return}var n=seguindo().indexOf(a),f=92+n*30;if(d>f+(r.par?50:0)){r.par=0;var v=d>f+90?330:200;a.corre96=v>240;ir(a,P.x,P.y,v,dt);return}r.par=1;if((r.t-=dt)<0){r.t=3+Math.random()*5;if(Math.random()<K.come*.6)a.come=clock+1.6}return}
/* galinha foge de quem chega correndo */
if(/^galinha|pintinho/.test(a.k)&&running&&Math.hypot(P.x-a.x,P.y-a.y)<130){var g=Math.atan2(a.y-P.y,a.x-P.x);a.corre96=1;r.m='Assustada';moveBody(a,Math.cos(g)*K.cor*dt,Math.sin(g)*K.cor*dt);a.mv=true;a.d=Math.cos(g)>0?1:-1;r.w=null;return}
c=lar(a);d=Math.hypot(c[0]-a.x,c[1]-a.y);
if(!sel&&dorme(a)){r.m='Dormindo';if(r.cm===undefined||r.cmW!==c){r.cmW=c;var q=meus().filter(function(b){return !b.seg&&lar(b)[0]===c[0]&&lar(b)[1]===c[1]}).indexOf(a);r.cm=pertoLivre(c[0]+(q%4-1.5)*T*1.3,c[1]+(q/4|0)*T*1.2,3)}
var p=r.cm>=0?px(r.cm):c;if(Math.hypot(p[0]-a.x,p[1]-a.y)>30&&!r.deit){ir(a,p[0],p[1],K.pas*1.8,dt);if(!a.mv)r.deit=1;return}r.deit=1;a.dorme=1;return}r.deit=0;
if(d>(K.r+1.6)*T||r.volta){r.volta=d>K.r*T*.6;r.m='Voltando para casa';a.corre96=d>T*9;ir(a,c[0],c[1],d>T*9?K.cor*.9:K.pas*2.2,dt);if(!a.mv){r.volta=0;/* sem passagem até em casa: pasta aqui mesmo por um tempo */if(d>T*2&&(r.falha=(r.falha||0)+dt)>2){r.falha=0;r.lar=[a.x,a.y];r.larT=clock+60}}r.w=null;return}r.falha=0;
if((r.t-=dt)<0)return escolhe(a,r);
if(r.w){a.corre96=r.cor;if(ir(a,r.w[0],r.w[1],r.cor?K.cor:K.pas,dt)<10){r.w=null;r.t=.4+Math.random()}}}
var st=step;step=function(a,dt){var K=E[a.k],ox=a.x,oy=a.y,m=K&&P.an.indexOf(a)>=0;if(!K)return st(a,dt);
if(!m){if(distraido(a,dt))return;if(a.come>clock){a.mv=false;a.est=a.est&&'IDLE';return}acabouDeComer(a);if(a.virou)return;st(a,dt);/* selvagem calmo também come */if(!a.mv&&!(a.medo>0)&&!(a.mad>0)&&a.est!=='ALERT'&&Math.random()<dt*.18)a.come=clock+1.5+Math.random()*2;return}
viver(a,dt);a.vel=Math.hypot(a.x-ox,a.y-oy)/Math.max(dt,.001);a.est=null;BICHOS89.rumo(a,ox,oy,dt);if(!a.mv)a.corre8=0;var r=rt(a);if(r.bote>clock){a.est='ATTACK';a.te=.42-(r.bote-clock)}};
var tk=0,uivo=40,up=updatePlayer;updatePlayer=function(dt){buscas=0;up(dt);if(!P.an)return;if(P.cv)return;
foes.concat(wild).forEach(function(e){if(!E[e.k])return;acabouDeComer(e);if(e.virou&&!(e.come>clock)){e.virou=0;domar(e)}});
ISCA=ISCA.filter(function(s){return !s.fim||s.ate>clock});CORA=CORA.filter(function(c){return(c.t+=dt)<1.1});
if((tk-=dt)<0){tk=1;var c=praca();doms().forEach(function(a){
/* chegou à vila ou a um abrigo com vaga: fica por lá */
if(a.seg&&a.novo){var l=E[a.k].luta,h=vaga(a,P.x,P.y,T*6);if(h>=0||c&&Math.hypot(P.x-c[0],P.y-c[1])<T*8){delete a.novo;if(!l){var tem=h>=0?(morar(a,px(h)[0],px(h)[1],T*2),1):(paraVila(a),a.h!=null);coracoes(a,4);toast(nome(a)+(tem?' gostou do '+(ABRIGO[a.k]==='curral'?'curral':'galinheiro'):' agora vive solt'+oa(a)+' na vila'));saveGame(true)}else toast(nome(a)+' chegou à vila. Fale com '+(E[a.k].f?'ela':'ele')+' para mandar ficar')}}
/* longe da tela não anda: vai direto para casa */
if(!a.seg&&Math.hypot(a.x-P.x,a.y-P.y)>1300){var p=lar(a);if(Math.hypot(p[0]-P.x,p[1]-P.y)>1100&&Math.hypot(p[0]-a.x,p[1]-a.y)>T*6){a.x=p[0];a.y=p[1]}}})}
/* a caminho de casa, fora do alcance do passo comum (1400): continua andando */
doms().forEach(function(a){if(!a.seg&&Math.hypot(a.x-P.x,a.y-P.y)>=1400){var p=lar(a);if(Math.hypot(p[0]-a.x,p[1]-a.y)>T*(E[a.k].r+1.6))step(a,dt)}else if(a.seg&&Math.hypot(a.x-P.x,a.y-P.y)>=1400)step(a,dt)});
if(isNight()&&(uivo-=dt)<0){uivo=50+Math.random()*60;var u=doms().filter(function(a){return a.k==='lobo'&&Math.hypot(a.x-P.x,a.y-P.y)<700})[0];if(u){rt(u).uivo=clock+1.6;if(AC&&CFG.sfx){beep(340,.5,'sine',.05);setTimeout(function(){beep(430,.9,'sine',.05)},350)}}}};
var sp=startPlay;startPlay=function(){sp();RT=new WeakMap();CORA=[];ISCA=[];LV.v=-1;(P.an||[]).forEach(function(a){['passa96','come','depois','manso','hp0','est','par8','corre96','corre8','dorme','isca','virou'].forEach(function(k){delete a[k]});
/* v95 e antes: ovelha, cabra e porco criados não tinham nome */if(E[a.k]&&/^(ovelha|cabra|porco)$/.test(a.k)&&a.h!=null&&!a.dom){a.dom=1;a.nome=NOMES[Math.random()*NOMES.length|0]}})};

/* ---------- cuidar ---------- */
function produto(a){return a.p&&G.time>=a.p?E[a.k].prod:null}
function comFome(a){return G.time>=(a.fed||0)}
function renda(a){return E[a.k].prod[1]+(a.am>=5?1:0)}
function alimentar(a){var p=E[a.k].prod,c=p?p[2]:1440;a.fed=G.time+c;if(p&&!a.p)a.p=G.time+c*.75*(a.dom&&a.h==null?1.35:1);a.come=clock+2.4;a.depois=1}
function coletar(a){var p=produto(a);if(!p||!give(p[0],renda(a)))return;var n=renda(a);a.p=0;beep(700,.15);coracoes(a,2);var x='';if(a.k==='javali'){var s='s_'+CROPS[Math.random()*CROPS.length|0][0];recebe(s,1);x=', +1 '+IT[s]}toast(p[3]+': +'+n+' '+IT[p[0]]+x);if(a.k==='vaca'||a.k==='ovelha')SOM85.falar(a,.7)}
function horas(m){return m<60?'menos de 1 h':Math.ceil(m/60)+' h'}
function estado(a){var p=E[a.k].prod;if(produto(a))return p[4]+' para coletar';if(comFome(a))return'Com fome';if(p&&a.p)return p[4]+' em '+horas(a.p-G.time);return'Bem alimentad'+oa(a)}
function fazendo(a){var r=rt(a);if(a.seg)return'Seguindo você';if(Math.hypot(a.x-P.x,a.y-P.y)>1400||P.cv)return dorme(a)?'Dormindo':'Na vila';return r.m||'Passeando'}
function menu(a,volta){var K=E[a.k],l=[],v=volta||close_,p=produto(a);function de(){menu(a,volta)}function perto(){if(!P.cv&&Math.hypot(a.x-P.x,a.y-P.y)<190)return true;toast('Chegue perto d'+(K.f?'ela':'ele'));return false}
if(p)l.push({ico:p[0],label:'Coletar '+p[4].toLowerCase(),fn:function(){if(!perto())return;coletar(a);de()}});
if(comFome(a))l.push({ico:'comida',label:'Alimentar (1 comida)',fn:function(){if(!perto())return;if(!count('comida'))return toast('Você está sem comida');take('comida',1);alimentar(a);beep(560,.1);close_();toast(nome(a)+' está comendo')}});
if(a.cd!==day())l.push({label:'Fazer carinho',fn:function(){if(!perto())return;a.cd=day();a.am=Math.min(5,(a.am||0)+1);coracoes(a,5);SOM85.falar(a,1);close_();toast(nome(a)+' gostou do carinho: amizade '+a.am+' de 5')}});
if(a.dom){if(a.seg)l.push({label:'Ficar aqui',fn:function(){var t=morar(a,a.x,a.y,T*6);close_();toast(nome(a)+(t?' vai morar no '+ABRIGO[a.k]:' vai ficar por aqui'));saveGame(true)}});
else l.push({label:'Vir comigo',fn:function(){if(seguindo().length>=SEGUE)return toast('Já tem '+SEGUE+' seguindo você');if(!perto())return;a.seg=1;delete a.novo;close_();toast(nome(a)+' vai com você')}});
var c=praca(),b=lar(a);if(a.seg||c&&Math.hypot(b[0]-c[0],b[1]-c[1])>T*14)l.push({label:'Mandar para a vila',fn:function(){paraVila(a);close_();toast(nome(a)+' vai para a vila');saveGame(true)}});
l.push({label:'Trocar nome',fn:function(){var u=doms().map(function(x){return x.nome}),i=NOMES.indexOf(a.nome);for(var n=1;n<=NOMES.length;n++){var s=NOMES[(i+n)%NOMES.length];if(u.indexOf(s)<0){a.nome=s;break}}var f=UI.i;de();UI.i=f}},
{label:'Soltar na natureza',fn:function(){open_('Soltar '+nome(a)+'?',[{label:'Cancelar',fn:de},{label:'Soltar',fn:function(){P.an=P.an.filter(function(b){return b!==a});if(a.k!=='lobo'&&Math.hypot(a.x-P.x,a.y-P.y)<1400){var w=mk(a.k,a.x,a.y);w.medo=4;wild.push(w)}close_();toast(nome(a)+' voltou para a natureza');saveGame(true)}}],'El'+(K.f?'a':'e')+' vai embora de vez.',1,de)}})}
l.push({label:volta?'Voltar':'Fechar',fn:v});
open_(nome(a)+(a.nome?' · '+raca(a):''),l,K.jeito+'\n'+estado(a)+(K.luta?'. Alimentad'+oa(a)+', bate mais forte':'')+'\nAmizade '+(a.am||0)+' de 5'+(K.prod?a.am>=5?' (produz mais)':' (com 5 produz mais)':'')+(a.dom&&K.prod&&a.h==null&&ABRIGO[a.k]?'\nCom um '+ABRIGO[a.k]+', produz mais rápido':''),1,v)}
ANIMAIS96.menu=menu;
var au=animalUse;animalUse=function(a){if(!E[a.k])return au(a);if(P.an.indexOf(a)<0)return oferecer(a);if(produto(a))return coletar(a);menu(a)};
/* quem está na frente, e a comida jogada ao lobo e ao javali */
var it=interact;interact=function(){var b=count('comida')?bravo():null;if(b&&!near2())return jogar(b);var a=frente();if(a){SOM85.falar(a,1);return animalUse(a)}it()};
/* o bicho na frente tem a vez, menos quando há gente, porta de casa ou o armazém ali */
function frente(){if(P.cv||placing||P.sit!=null||!P.an)return null;var a=near();return a&&E[a.k]&&!/conversar|entrar|armazém/.test(pr()||'')?a:null}
function near2(){var a=near();return a&&P.an.indexOf(a)>=0?a:null}
var pr=prompt_;prompt_=function(){if(P.cv||placing||P.sit!=null||!P.an)return pr();var b=bravo();if(b&&!near2()){var s=raca(b).toLowerCase(),f=(b.conf||0)+'/'+E[b.k].conf;return b.isca||b.come>clock?raca(b)+' está comendo':count('comida')?'OK: jogar comida ao '+s+' ('+f+')':'Com comida, dá para conquistar o '+s}
var n=pr(),a=near();if(!a||/conversar|entrar|armazém/.test(n||''))return n;if(a.k==='cao')return n?n:'OK: '+(!a.tame?'dar comida ao cão':a.stay?'chamar o cão':'mandar o cão ficar');if(!frente())return n;if(P.an.indexOf(a)<0)return'OK: oferecer comida · '+raca(a)+' ('+(a.conf||0)+'/'+E[a.k].conf+')';var p=produto(a);return p?'OK: coletar '+p[4].toLowerCase():'OK: cuidar de '+nome(a)};

/* ---------- serviço do agricultor (vila95.js): coleta e alimenta quem vive na vila ---------- */
ANIMAIS96.tarefa=function(est,poe,res,c){if(!P.an)return null;var m=null,mp=0;meus().forEach(function(a){var p=E[a.k].prod;if(!p||a.seg||!abrigoOk(a)&&!a.lar)return;var l=lar(a),i=tileOf(a);if(res[i]>clock||Math.hypot(l[0]/T-c[0],l[1]/T-c[1])>34)return;var n=produto(a)?2:comFome(a)&&!a.p&&est('comida')>=4?1:0;if(n>mp){mp=n;m=a}});if(!m)return null;
return{i:tileOf(m),x:m.x,y:m.y,dur:4,bicho:1,ok:function(){return P.an.indexOf(m)>=0&&!m.seg},fim:function(){if(produto(m)){var g={},p=E[m.k].prod;g[p[0]]=renda(m);m.p=0;coracoes(m,2);return g}if(comFome(m)&&est('comida')>0){poe('comida',-1);alimentar(m);return{}}return null}}};

/* ---------- desenho ---------- */
/* cabeça de cada um na folha: contorno, pivô, giro, descida; rem: pedaço do dorso que tapa o buraco [x,y,l,a,para x,para y] */
var CAB={vaca:[[28,3,56,3,56,28,41,28,36,23,28,17],[37,20],.42,9,[13,12,14,16,28,13]],ovelha:[[23,3,46,3,46,25,31,25,25,20,23,17],[31,17],.35,9,[4,8,15,20,23,9,1]],cabra:[[22,3,51,3,51,35,38,35,33,27,30,21,22,18],[32,27],1.2,5,[20,23,10,8,26,23]],porco:[[25,3,48,3,48,27,37,27,30,20],[33,17],.3,6,[10,7,14,14,24,8,1]],boi:[[16,2,59,2,59,32,36,32,28,28,16,17],[36,20],.14,8,[9,17,14,14,23,18]],
lobo:[[33,2,62,2,62,37,45,37,39,33,35,26],[41,29],.55,5,[24,22,14,15,33,22]],javali:[[45,9,70,9,70,38,50,38,45,32],[48,28],.42,4,[33,18,13,18,44,19]]},QC={};
function quadro(k,n){var c=QC[k]||(QC[k]=[]);if(c[n])return c[n];var B=BICHOS89.B[k],D=!B&&FOLHAS82[k],im=B?B[6]:D[4];if(!im.complete||!im.width)return null;var w=B?B[1]:D[0],h=B?B[2]:D[1],sx=(B?n%8:n%6)*w,sy=B?21*h:0,C=CAB[k],v=document.createElement('canvas'),g=v.getContext('2d'),m=12;v.width=w+m;v.height=h+m;g.imageSmoothingEnabled=false;
function cabeca(){g.beginPath();for(var i=0;i<C[0].length;i+=2)g[i?'lineTo':'moveTo'](C[0][i],C[0][i+1]);g.closePath()}
/* corpo sem a cabeça */g.save();g.beginPath();g.rect(0,0,w+m,h+m);for(var i=0;i<C[0].length;i+=2)g[i?'lineTo':'moveTo'](C[0][i],C[0][i+1]);g.closePath();g.clip('evenodd');g.drawImage(im,sx,sy,w,h,0,0,w,h);g.restore();
var q=C[4];g.globalCompositeOperation='destination-over';g.save();if(q[6]){/* espelhado: o contorno da garupa fecha o ombro */g.translate(q[4]*2+q[2],0);g.scale(-1,1)}g.drawImage(im,sx+q[0],sy+q[1],q[2],q[3],q[4],q[5],q[2],q[3]);g.restore();g.globalCompositeOperation='source-over';
/* cabeça baixa, mastigando */g.save();g.translate(C[1][0],C[1][1]+C[3]+(n&1));g.rotate(C[2]+(n%4===1?.06:0));g.translate(-C[1][0],-C[1][1]);cabeca();g.clip();g.drawImage(im,sx,sy,w,h,0,0,w,h);g.restore();return c[n]={c:v,w:w,h:h,e:B?B[4]:D[3],pe:B?B[3]:h-4}}
function comendo(a){var n=Math.floor(clock*6+a.x*.1)%8,q=CAB[a.k]&&quadro(a.k,n),o;if(!q)return false;shadow(a.x,a.y+18,(q.w-8)*q.e*.34);X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(a.x),Math.round(a.y+20));var g=a.g8,e=BICHOS89.B[a.k]&&g!==undefined?(g>=3&&g<=5?-1:1):a.d<0?-1:1;if(e<0)X.scale(-1,1);X.drawImage(q.c,-q.w*q.e/2,-q.pe*q.e,(q.w+12)*q.e,(q.h+12)*q.e);X.restore();
if(CFG.part&&Math.random()<fdt*7){o=e*q.w*q.e*.42;parts.push({x:a.x+o+Math.random()*12-6,y:a.y+14,vx:Math.random()*60-30,vy:-50-Math.random()*50,l:.3,c:a.k==='javali'||a.k==='porco'?'#7a5233':a.k==='lobo'?'#c98b6a':'#6fae4a'})}return true}
function bicar(a,da){/* galinha e pintinho: bicada no chão */var k=Math.max(0,Math.sin(clock*11+a.x))*.6,y=a.y+20;X.save();X.translate(a.x,y);X.rotate((a.d<0?-1:1)*k);X.translate(-a.x,-y);da(a);X.restore()}
function pulso(x,y,s,c){var m=['.11.11.','1221221','1223221','1222221','.12221.','..121..','...1...'];m.forEach(function(l,b){for(var i=0;i<7;i++)if(l[i]!=='.')box(x+(i-3.5)*s,y+b*s,s,s,l[i]==='1'?'#14301a':l[i]==='3'?'#e8ffe0':c)})}
var da=drawAnimal;drawAnimal=function(a){if(!E[a.k]||a.morto!==undefined)return da(a);var p=a.p,meu=P.an.indexOf(a)>=0,ave=/^galinha|pintinho/.test(a.k),r=meu?rt(a):null;a.p=0;/* o balão do produto substitui o sinal de exclamação */
try{if(a.k==='lobo')shadow(a.x,a.y+18,24);
if(a.dorme){X.save();X.translate(a.x,a.y+20);X.scale(1.04,.8+Math.sin(clock*1.6+a.x)*.015);X.translate(-a.x,-a.y-20);da(a);X.restore();text('z z',a.x+26,a.y-34+Math.sin(clock*2)*3,18,'#bcd8ff')}
else if(a.come>clock&&!a.mv&&!(a.dor>0)){if(ave)bicar(a,da);else if(!comendo(a))da(a)}
else if(a.mv&&a.vel>95&&!BICHOS89.B[a.k]){/* galope: o corpo sobe e inclina */var f=clock*13+a.x*.01,s=Math.sin(f),y=a.y+16;X.save();X.translate(a.x,y-Math.abs(s)*(ave?9:6));X.rotate(s*(ave?.16:.075));X.translate(-a.x,-y);da(a);X.restore();if(CFG.part&&Math.random()<fdt*9)parts.push({x:a.x-(a.d||1)*18,y:a.y+18,vx:Math.random()*40-20,vy:-50,l:.28,c:'#c9b48a'})}
else da(a)}finally{a.p=p}
if(r&&r.uivo>clock)text('Auuu',a.x,a.y-58,22,'#cfe0f5','center');
if(!meu){if(a.conf)marca(a);return}var d=Math.hypot(a.x-P.x,a.y-P.y),alto=(CAB[a.k]?66:42)+(a.k==='vaca'||a.k==='boi'?14:0);
if(produto(a)){var b=Math.sin(clock*3+a.x)*3,Y=a.y-alto-30+b;box(a.x-21,Y-2,42,38,'#14202c');box(a.x-19,Y,38,34,'#f4ead0');box(a.x-4,Y+34,8,6,'#f4ead0');icon(E[a.k].prod[0],a.x-15,Y+2,30)}
else if(a.dom&&d<240&&!a.dorme){text(nome(a),a.x,a.y-alto,20,'#a8f0a0','center');if(comFome(a)&&E[a.k].prod)icon('comida',a.x-12,a.y-alto-42,24)}};
function marca(a){var n=E[a.k].conf,y=a.y-76;for(var i=0;i<n;i++)pulso(a.x+(i-(n-1)/2)*24,y,3,i<a.conf?'#5fe06a':'#3a4a3e')}
/* o lobo selvagem é desenhado como inimigo */
var fr=frame;frame=function(sh,a,dir,f,x,y){if(sh==='lobo'&&a!==7){var e=foes.filter(function(e){return e.k==='lobo'&&e.x===x&&e.y===y})[0];if(e){if(e.conf)marca(e);if(e.come>clock&&comendo(e))return}}return fr(sh,a,dir,f,x,y)};
DESENHA_CHAO.push(function(list){if(P.cv)return;ISCA.forEach(function(s){var k=Math.min(1,s.t/.45),x=s.x0+(s.x-s.x0)*k,y=s.y0+(s.y-s.y0)*k-Math.sin(k*3.14)*70;list.push({y:s.y+6,fn:function(){icon('comida',x-15,y+2,30)}})});
CORA.forEach(function(c){if(c.t>0)list.push({y:1e7,fn:function(){X.globalAlpha=Math.min(1,(1.1-c.t)*2.5);pulso(c.x+Math.sin(c.t*6+c.x)*4,c.y-c.t*46,c.s,c.c);X.globalAlpha=1}})})});

/* ---------- aba Animais da Comunidade (vila95.js chama) ---------- */
function figura(a,x,y,t){box(x,y,t,t,'#4f8a4a');box(x,y+t*.72,t,t*.28,'#3f7340');X.save();X.beginPath();X.rect(x,y,t,t);X.clip();var c=JSON.parse(JSON.stringify({k:a.k})),e=CAB[a.k]?1.05:1.7;c.x=0;c.y=0;c.d=1;c.g8=0;c.par8=0;X.translate(x+t/2,y+t*.74);X.scale(e,e);da(c);X.restore()}
function lista(){return doms().concat(meus().filter(function(a){return !a.dom}),P.an.filter(function(a){return a.k==='cao'&&a.tame}))}
ANIMAIS96.aba=function(S,u,volta){var l=lista(),d=doms(),np=Math.max(1,Math.ceil(l.length/6));S.pg=Math.min(S.pg,np-1);
u.num(130,'Conquistados',d.length+'/'+MAX);u.num(548,'Seguindo',seguindo().length+'/'+SEGUE);u.num(966,'Para coletar',l.filter(function(a){return E[a.k]&&produto(a)}).length,'#8fe07a');var f=l.filter(function(a){return E[a.k]&&E[a.k].prod&&comFome(a)}).length;u.num(1384,'Com fome',f,f?'#ff8a7a':'#8fe07a');
if(!l.length){texto('Nenhum animal ainda.',960,450,40,'#fff4d6','center');quebra('Ofereça comida a galinhas, vacas, ovelhas, cabras e porcos. Para lobos e javalis, jogue a comida de longe e espere eles comerem.',30,1200).forEach(function(t,n){text(t,960,510+n*42,30,'#cfe0f5','center')})}
l.slice(S.pg*6,S.pg*6+6).forEach(function(a,n){var x=130+n%3*560,y=286+(n/3|0)*224,k='b'+n,on=S.f===k,c=a.k==='cao',p=!c&&produto(a),h=!c&&E[a.k].prod&&comFome(a)&&!p;u.el(k,x,y,540,206,function(){if(c)return animalUse(a);menu(a,function(){GENTE95.painel('bichos',volta)})});u.quadro(x,y,540,206,on?'#ffd23f':h?'#e0504a':p?'#8fe07a':'#6d5a3c',on?'#33406a':'#1d2738');figura(a,x+18,y+18,128);
texto(c?'Cão':nome(a),x+164,y+54,38,'#fff4d6',null,360);texto(c?'Companheiro':raca(a)+(a.h!=null?' · '+ABRIGO_NOME(a):a.dom?' · solt'+oa(a):''),x+164,y+100,28,'#a8f0a0',null,360);texto(c?(a.stay?'Esperando':'Seguindo você'):fazendo(a),x+164,y+138,24,'#cfe0f5',null,360);if(!c){texto(estado(a),x+18,y+182,24,h?'#ff9a8a':p?'#8fe07a':'#9fb0c4',null,330);texto('Amizade '+(a.am||0)+'/5',x+520,y+182,22,'#ff9ab4','right',170)}});
if(np>1){u.botao('pa','◀',130,758,200,76,S.pg>0,function(){S.pg=Math.max(0,S.pg-1)});text((S.pg+1)+' / '+np,960,806,32,'#cfe0f5','center');u.botao('pp','▶',1590,758,200,76,S.pg<np-1,function(){S.pg=Math.min(np-1,S.pg+1)})}
u.botao('av','Mandar todos à vila',130,900,540,110,seguindo().length>0,function(){var s=seguindo();if(!s.length)return toast('Nenhum animal está seguindo você');s.forEach(paraVila);toast(s.length+(s.length>1?' animais vão':' animal vai')+' para a vila');saveGame(true)});
u.botao('al','Alimentar os de perto',690,900,540,110,f>0,function(){var n=0;meus().forEach(function(a){if(!P.cv&&E[a.k].prod&&comFome(a)&&Math.hypot(a.x-P.x,a.y-P.y)<700&&count('comida')){take('comida',1);alimentar(a);n++}});toast(n?'Alimentou '+n:count('comida')?'Nenhum com fome por perto':'Você está sem comida')});
u.botao('aa','Como funciona',1250,900,540,110,true,function(){function v(){GENTE95.painel('bichos',volta)}open_('Animais',[{label:'Voltar',fn:v}],'Chegue perto e ofereça comida até o animal confiar em você.\nLobo e javali são bravos: jogue a comida de longe e espere. Se bater neles, a confiança some.\nQuem confia segue você. Leve até a vila.\nCurral: vaca, ovelha, cabra, porco e javali. Galinheiro: galinhas.\nAlimentado, cada um produz ovos, leite, lã ou raízes. O agricultor da vila também cuida deles.\nLobo e javali lutam ao seu lado e defendem a vila.',1,v)})};
function ABRIGO_NOME(a){var o=W.o[a.h]||surf&&surf.o&&surf.o[a.h];return o&&o.t==='galinheiro'?'galinheiro':'curral'}
ANIMAIS96._={E:E,rt:rt,meus:meus,doms:doms,domar:domar,lar:lar,livre:livre,bravo:bravo,jogar:jogar,produto:produto,alimentar:alimentar,coletar:coletar,paraVila:paraVila,morar:morar,dorme:dorme};
})();
