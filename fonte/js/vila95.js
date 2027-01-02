/* ===== v95: SOBREVIVENTES E VILA VIVA (etapa 2) =====
   Sobreviventes novos (fora de P.npc, para não mexer nas missões antigas), profissões, armazém da vila, moradias em obra e o painel da Comunidade.
   O motor de trabalho vale para todos: os novos (P.vila95.s) e os 6 moradores da história que já vivem na base (P.npc com home).
   No save: P.vila95 = {s:[{id,x,y,met,helped,vila,casa,role,fed,bom,salvo}], est:{item:n}, arm: quadrado do armazém, dia: último dia em que avisou da comida}.
   Obra: P.casas[id].ob = etapas prontas (some quando a casa fica pronta). Broto: {t:'broto95',u:minuto em que foi plantado}. */
/* n: nome, ico: ícone, fer: ferramenta na mão, faz: explicação */
var PROF95={
lenhador:{n:['Lenhador','Lenhadora'],ico:'machado',fer:'machado',cor:'#c98b4a',faz:'Derruba árvores em volta da vila e planta um broto no lugar. Traz madeira.'},
agricultor:{n:['Agricultor','Agricultora'],ico:'enxada',fer:'enxada',cor:'#8fd15a',faz:'Rega, colhe e replanta os canteiros e as estufas. Também alimenta os animais da vila e guarda ovos, leite e lã no armazém.'},
cozinheiro:{n:['Cozinheiro','Cozinheira'],ico:'ensopado',fer:null,cor:'#ff9a5a',faz:'Faz ensopado na fogueira da praça com a comida do armazém. Quem come ensopado trabalha mais rápido.'},
minerador:{n:['Minerador','Mineradora'],ico:'picareta',fer:'picareta',cor:'#a9b4c8',faz:'Quebra pedras. Traz pedra e, às vezes, ferro.'},
construtor:{n:['Construtor','Construtora'],ico:'martelo95',fer:'martelo95',cor:'#ffd23f',faz:'Ergue as moradias em obra. Sem obra, serra tábuas quando sobra madeira no armazém (30 ou mais).'},
guarda:{n:['Guarda','Guarda'],ico:'lanca',fer:'lanca',cor:'#7fb8ff',faz:'Faz a ronda da vila dia e noite e atira flechas nas criaturas.'}};
var GENTE95={};
(function(){
FERR.martelo95=['t_hammer',.6,34,37,-2.35,-2.1];
/* ícones das profissões (prof_...): os mesmos das ferramentas, sem a barra de durabilidade do jogador */
var ic=icon;icon=function(id,x,y,s){if(id.indexOf('prof_')){if(id==='martelo95')return atlasIco('t_hammer',x+s*.06,y+s*.06,s*.88);return ic(id,x,y,s)}var k=id.slice(5),u=s/16;
if(k==='construtor')return icon('martelo95',x,y,s);if(k==='cozinheiro'){box(x+u,y+6*u,14*u,2*u,'#24160f');box(x+2*u,y+7*u,12*u,8*u,'#24160f');box(x+3*u,y+8*u,10*u,6*u,'#8d969e');box(x+3*u,y+8*u,3*u,6*u,'#b8c0c8');box(x+3*u,y+6*u,10*u,2*u,'#d8772c');box(x+5*u,y+u,u,4*u,'#fff');box(x+9*u,y+2*u,u,3*u,'#fff');return}
var d=P&&P.dur;if(d)P.dur=null;try{ic(PROF95[k].ico,x,y,s)}finally{if(d)P.dur=d}};
/* corpo: folha de npcs.png. Cores: pele, cabelo, chapéu, camisa, calça. tal: profissão em que é melhor. onde: região do mapa. dia: quando aparece.
   cerco: está cercado por lobos; expulsá-los já é a ajuda */
var G95=[
{nome:'Jurema',f:1,corpo:0,pele:'#a8714a',cab:'#1e181e',chap:'#d9b25c',cam:'#c8553d',cal:'#3f5878',tal:'agricultor',onde:[55,53],dia:0,pede:{comida:2},jeito:'Animada',fala:'Andei três dias seguindo fumaça de fogueira. Tem lugar pra mais uma?',papo:['Terra boa a gente conhece pelo cheiro.','Planta não tem pressa. Eu aprendi com elas.','Quando a chuva vem, eu descanso o regador.']},
{nome:'Ícaro',f:0,corpo:4,pele:'#8a5a3c',cab:'#2b2326',chap:'#2b2326',cam:'#4f7d4a',cal:'#4a3d30',tal:'lenhador',onde:[32,58],dia:0,pede:{agua:2},jeito:'Tranquilo',fala:'Perdi o machado e quase perdi o rumo. Um gole de água já ajudava.',papo:['Cada árvore que cai, um broto no lugar. É a regra.','O machado faz metade. O resto é jeito.','Madeira de inverno queima melhor.']},
{nome:'Marta',f:1,corpo:2,pele:'#f0c4a0',cab:'#7a4a26',chap:'#7a4a26',cam:'#efe2c4',cal:'#8c3f3a',tal:'cozinheiro',onde:[34,33],dia:0,pede:{madeira:5},jeito:'Generosa',fala:'Tenho uma panela e nenhuma lenha. Você tem lenha?',papo:['Com cebola tudo melhora. Pena que não tem cebola.','Gente de barriga cheia briga menos.','O segredo é fogo baixo e paciência.']},
{nome:'Otávio',f:0,corpo:5,pele:'#e2ac82',cab:'#4a4038',chap:'#e07a2a',cam:'#4a6a8c',cal:'#3c3c48',tal:'minerador',onde:[47,19],dia:0,pede:{comida:1,agua:1},jeito:'Sério',fala:'Trabalhei na mina até o dia da névoa. Conheço essa pedra toda.',papo:['Pedra boa canta quando a picareta bate.','Onde tem mancha avermelhada, tem ferro.','Nunca cavo sozinho depois do meio-dia.']},
{nome:'Lívia',f:1,corpo:1,pele:'#f0c4a0',cab:'#d9a441',chap:'#2f6f7a',cam:'#39566e',cal:'#2d3440',tal:'guarda',onde:[72,46],dia:0,cerco:1,jeito:'Corajosa',fala:'Você chegou na hora certa. Mais um pouco e eles me pegavam.',papo:['Durmo de bota. Costume.','De noite, escuto antes de olhar.','Ninguém passa por mim sem eu ver.']},
{nome:'Zeca',f:0,corpo:3,pele:'#c98e62',cab:'#2a2020',chap:'#8c3030',cam:'#5f6674',cal:'#3a3228',tal:'construtor',onde:[20,46],dia:2,pede:{pedra:4},jeito:'Brincalhão',fala:'Eu levanto uma casa em um dia. Com café, em meio.',papo:['Martelo na mão, dedo pra dentro.','Casa torta também é casa. Mas a minha é reta.','Já morei em barraca, caixote e carroça. Casa é melhor.']},
{nome:'Nilo',f:0,corpo:0,pele:'#6e4630',cab:'#1e1614',chap:'#8a8f6a',cam:'#d8b04a',cal:'#4b4b58',tal:'lenhador',onde:[56,80],dia:4,pede:{curativo:1},jeito:'Calado',fala:'Cortei a perna fugindo. Se tiver um curativo, eu pago com trabalho.',papo:['Hum.','O mato está quieto hoje. Isso é bom.','Trabalho é conversa que não cansa.']},
{nome:'Celeste',f:1,corpo:2,pele:'#ecbc94',cab:'#c25a2a',chap:'#c25a2a',cam:'#6a9a8c',cal:'#5a4638',tal:'agricultor',onde:[24,81],dia:6,pede:{comida:2,agua:1},jeito:'Sonhadora',fala:'Eu cuidava de um jardim inteiro. Hoje cuido de uma sementinha no bolso.',papo:['Um dia vou plantar flor em volta da praça.','Olhou a lua ontem? Plantei olhando pra ela.','As abelhas voltaram. Isso quer dizer alguma coisa.']},
{nome:'Raul',f:0,corpo:4,pele:'#c98e62',cab:'#9a9aa2',chap:'#9a9aa2',cam:'#6b4a34',cal:'#3a4230',tal:'guarda',onde:[80,62],dia:8,cerco:1,jeito:'Experiente',fala:'Obrigado. Já não corro como antes, mas minha mira ainda é boa.',papo:['Já vi noite pior. Poucas.','Ronda boa é ronda chata.','Guarde a última flecha. Sempre.']},
{nome:'Aurora',f:1,corpo:5,pele:'#f0c4a0',cab:'#b0622e',chap:'#4f86b8',cam:'#8c5a86',cal:'#43424e',tal:'construtor',onde:[82,24],dia:10,pede:{ferro:2},jeito:'Curiosa',fala:'Estava desenhando as ruínas antes que caiam de vez. Me empresta dois ferros?',papo:['Desenhei a vila vista de cima. Ficou linda.','Toda parede conta uma história.','Se eu puser mais uma janela, você briga comigo?']}];
function F(s){return G95[s.id]}
function V(){return P.vila95||(P.vila95={s:[],est:{comida:12,s_cenoura:4},arm:null,dia:-1})}
function est(k){return V().est[k]||0}
function poeEst(k,n){V().est[k]=Math.max(0,Math.min(999,est(k)+n))}
function npcI(a){return P.npc.indexOf(a)}
GENTE95.nome=function(a){return a.sob?F(a).nome:PEOPLE[npcI(a)][0]};
function fem(a){return a.sob?F(a).f:[1,0,1,0,1,0][npcI(a)]}
function profN(a){var p=PROF95[a.role];return p?p.n[fem(a)?1:0]:'Sem profissão'}
/* quem vive na vila: novos + os 6 da história que foram para a base */
function moradores(){return V().s.filter(function(s){return s.vila}).concat(P.npc.filter(function(n){return n.home}))}
function centro(){var p=P.vila85&&P.vila85.praca;return p?[p[0]+5,p[1]+4]:[48,50]}
function hora(){return G.time%1440/60}
function mundo(f){var c=W;if(!P.cv)return f();W=surf;try{return f()}finally{W=c}}/* dentro de casa ou caverna, W é o interior */

/* ---------- desenhos: as folhas de npcs.png com outras cores ---------- */
var COR=[{pele:['d6a070'],cab:['3c281e'],chap:['f0d070','e0be60','806043'],cam:['568c46','49773b','406934'],cal:['785c3c','5a452d']},
{pele:['ecbc94'],cab:['824628'],chap:['783c8c'],cam:['96466e','7f3b5d','703452'],cal:['3c3c50','2d2d3c']},
{pele:['966448'],cab:['1e181e','282028'],chap:[],cam:['e2e6ea','c0c3c6','a9acaf'],cal:['466e8c','345269']},
{pele:['e2ac82'],cab:['be8c3c'],chap:['3c6e50','28503c'],cam:['b06e32','955d2a','845225'],cal:['40543c','303f2d']},
{pele:['f0c4a0'],cab:['a03228'],chap:[],cam:['465a82','3b4c6e','344361'],cal:['32323c','25252d']},
{pele:['b47e58'],cab:['5a5a60'],chap:['f6c430','c8961e'],cam:['c89632','aa7f2a','967025'],cal:['5a4638','43342a']}];
var FOLHA=[];
function hex(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function folha(id){if(FOLHA[id])return FOLHA[id];if(!NP.complete||!NP.width)return null;var g=G95[id],c=document.createElement('canvas'),x,d,m={};c.width=192;c.height=320;x=c.getContext('2d');x.drawImage(NP,0,g.corpo*320,192,320,0,0,192,320);
for(var k in COR[g.corpo])COR[g.corpo][k].forEach(function(h,n){m[parseInt(h,16)]=hex(g[k]).map(function(v){return v*[1,.84,.74][n]|0})});
if(g.corpo===2)m[0xc83232]=hex(g.cam).map(function(v){return v*.9|0});/* sem a cruz da médica */
d=x.getImageData(0,0,192,320);for(var i=0;i<d.data.length;i+=4){var q=d.data[i+3]&&m[d.data[i]<<16|d.data[i+1]<<8|d.data[i+2]];if(q){d.data[i]=q[0];d.data[i+1]=q[1];d.data[i+2]=q[2]}}x.putImageData(d,0,0);return FOLHA[id]=c}
/* retrato num quadrado de lado t */
function retrato(a,x,y,t){var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;box(x,y,t,t,'#3a4d3a');box(x,y+t*.7,t,t*.3,'#2c3b2c');
if(a.sob){var f=folha(a.id);if(f)X.drawImage(f,2,0,28,26,x,y+t*.08,t,t*.92)}else{var c=RETR[npcI(a)];if(!c){c=document.createElement('canvas');c.width=28;c.height=26;var g=c.getContext('2d'),i=npcI(a);if(RETRATO82(g,i))RETR[i]=c;else if([0,1,5].indexOf(i)<0&&NP.width){g.drawImage(NP,2,i*320,28,26,0,0,28,26);RETR[i]=c}}X.drawImage(c,x,y+t*.08,t,t*.92)}X.imageSmoothingEnabled=s}
var RETR=[];

/* ---------- lugar de cada um no mundo ---------- */
function livreAqui(i){var x=i%N,y=i/N|0;return x>2&&y>2&&x<N-3&&y<N-3&&!W.o[i]&&W.g[i]!==1&&!(P.floor&&P.floor[i])&&passa(i)}
function alcance(){var c=centro(),q=[],v=new Uint8Array(N*N);for(var r=0;r<9&&!q.length;r++)for(var b=-r;b<=r&&!q.length;b++)for(var a=-r;a<=r;a++){var i=(c[1]+b)*N+c[0]+a;if(passa(i)){v[i]=1;q.push(i);break}}
for(var k=0;k<q.length;k++)for(var d=0;d<4;d++){var j=q[k]+[1,-1,N,-N][d];if(!v[j]&&passa(j)){v[j]=1;q.push(j)}}return v}
function colocar(){var v=V(),al=null,hoje=seasonDay();G95.forEach(function(g,id){if(g.dia>hoje||v.s.some(function(s){return s.id===id}))return;al=al||alcance();var m=-1,md=1e9;
for(var y=4;y<N-4;y++)for(var x=4;x<N-4;x++){var i=y*N+x,d=Math.hypot(x-g.onde[0],y-g.onde[1]);if(d>=md||!al[i]||!livreAqui(i)||!livreAqui(i+1)||!livreAqui(i-1)||!livreAqui(i+N)||inside({x:x*T+32,y:y*T+32}))continue;
if(Math.hypot(x*T-P.x,y*T-P.y)<500||v.s.some(function(s){return Math.hypot(s.x/T-x,s.y/T-y)<6})||P.npc.some(function(n){return Math.hypot(n.x/T-x,n.y/T-y)<4}))continue;m=i;md=d}
if(m>=0)v.s.push({sob:1,id:id,x:m%N*T+32,y:(m/N|0)*T+32,ox:m%N*T+32,oy:(m/N|0)*T+32,d:0})})}
/* armazém: caixas ao lado da fogueira da praça */
function armazem(){var v=V();if(v.arm!=null&&W.o[v.arm]&&W.o[v.arm].t==='armazem95')return;var c=centro(),l=[];for(var r=2;r<12;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++)if(Math.max(Math.abs(a),Math.abs(b))===r)l.push([(c[1]+b)*N+c[0]+a,Math.hypot(a+3,b-1)]);
l.sort(function(p,q){return p[1]-q[1]});for(var k=0;k<l.length;k++){var i=l[k][0];if(livreAqui(i)&&livreAqui(i+N)&&VILA85.naoFecha(i)&&Math.hypot(i%N*T+32-P.x,(i/N|0)*T+32-P.y)>70){v.arm=i;setObj(i,{t:'armazem95'});return}}}
SOLID.armazem95=1;USO.armazem95=4;
VILA85.usa.armazem95=['abrir armazém',function(){painel('arm')}];
VILA85.usa.broto95=['arrancar broto',function(){var i=mira();setObj(i,null);burst(i%N*T+32,(i/N|0)*T+40,'#6fae4a');recebe('fibra',1)}];
function perto(){var v=V();return !P.cv&&v.arm!=null&&Math.hypot(v.arm%N*T+32-P.x,(v.arm/N|0)*T+32-P.y)<T*14}

/* ---------- moradia ---------- */
function camas(h){return h.o.reduce(function(a,t){return a+(t==='cama'||t==='tw_cama'||t==='d_tw_cama'?1:t==='cama2'?2:0)},0)}
GENTE95.vaga=function(h){var u=V().s.filter(function(s){return s.casa===h.id}).length;if(P.npc.some(function(n){return n.casa===h.id}))return 0;return camas(h)-u};
function abrigar(){var hs=CASAS.completas(),v=V();v.s.forEach(function(s){if(!s.vila)return;if(s.casa!=null&&!hs.some(function(h){return h.id===s.casa&&camas(h)}))delete s.casa;
if(s.casa==null){var h=hs.filter(function(h){return h.m==='moradia'&&GENTE95.vaga(h)>0})[0];if(h){s.casa=h.id;toast(F(s).nome+' se mudou para a moradia')}}})}
function vagas(){return CASAS.completas().filter(function(h){return h.m==='moradia'}).reduce(function(a,h){return a+Math.max(0,GENTE95.vaga(h))},0)}
function obras(){return P.casas.map(function(c,id){return c.ob!=null&&!c.del?id:-1}).filter(function(i){return i>=0})}
function avancar(id){var c=P.casas[id];if(!c||c.ob==null)return;c.ob++;if(c.ob>=10){delete c.ob;toast('Moradia pronta! Cabem 2 moradores');beep(520,.2,'triangle');beep(780,.35,'triangle');for(var k=0;k<3;k++)burst(c.i%N*T+32+k*40-40,(c.i/N|0)*T,'#ffd23f');mundo(abrigar);saveGame()}}
/* desenho da obra: a casa aparece de baixo para cima, com andaimes e a pilha de madeira */
window.OBRA95=function(c,x,y,w,casa){var p=c.ob/10,h=w*1.02,t=y+w-h*p;X.save();X.globalAlpha=.2;casa('moradia',x,y,w);X.globalAlpha=1;X.beginPath();X.rect(x-20,t,w+40,h);X.clip();casa('moradia',x,y,w);X.restore();
box(x+6,y+w-18,w-12,14,'#8b7757');[x+2,x+w-12].forEach(function(a){box(a,y+w*.2,10,w*.78,'#3a2213');box(a+2,y+w*.2,6,w*.76,'#a8713f')});[.35,.66].forEach(function(f){box(x-4,y+w*f,w+8,9,'#3a2213');box(x-2,y+w*f+1,w+4,5,'#c48d55')});
atlas('lenha',x+w+6,y+w+2,1.2);box(x+w*.2,y+w*.06,w*.6,16,'#05080f');box(x+w*.2+3,y+w*.06+3,(w*.6-6)*p,10,'#ffd23f');return true};

/* ---------- dia da vila: comida, horários, quem está longe ---------- */
function alimentar(){var v=V(),h=hora();if(h<6)return;var falta=0;moradores().forEach(function(a){if(a.fed>=day())return;if(est('ensopado')>0){poeEst('ensopado',-1);a.fed=day();a.bom=1}else if(est('comida')>0||est('ovo')>0||est('leite')>0||est('file103')>0){poeEst(est('comida')>0?'comida':est('file103')>0?'file103':est('ovo')>0?'ovo':'leite',-1);a.fed=day();a.bom=0}else falta++});
if(falta&&v.dia!==day()){v.dia=day();toast('Falta comida no armazém: '+falta+(falta>1?' moradores não vão':' morador não vai')+' trabalhar hoje')}}
function comeu(a){return a.fed>=day()||hora()<6&&a.fed>=day()-1}
function plano(s){var h=hora();if(s.role==='guarda'&&comeu(s))return h>=9&&h<14?'casa':P.wx.k==='temp'&&!isNight()?'casa':'';if(isNight()||h>=19.5||h<6||P.wx.k==='temp')return'casa';return h<7||h>=17||!comeu(s)||!s.role?'praca':''}
/* ritmo: talento e ensopado deixam mais rápido */
function ritmo(a){return((a.sob?F(a).tal:{0:'agricultor',5:'construtor'}[npcI(a)])===a.role?.7:1)*(a.bom?.8:1)}
function minutosDeTrabalho(a,b){var t=0;for(var d=Math.floor(a/1440);d<=Math.floor(b/1440);d++)t+=Math.max(0,Math.min(b,d*1440+1020)-Math.max(a,d*1440+420));return t}
/* longe da tela o trabalho é contado pelo relógio, no mesmo ritmo de quem trabalha à vista */
function render(a){var r=a.role;if(r==='lenhador')poeEst('madeira',3);else if(r==='minerador'){poeEst('pedra',2);if(Math.random()<.18)poeEst('ferro',1)}else if(r==='cozinheiro')cozinhar();
else if(r==='agricultor'){var t=mundo(function(){return tarefaRoca()||ANIMAIS96.tarefa(est,poeEst,{},centro())});if(t)mundo(function(){lancar(t.fim())})}else if(r==='construtor'){var o=obras();if(o.length)avancar(o[0]);else serrar()}}
function cozinhar(){if(est('comida')<4||est('ensopado')>=20)return false;poeEst('comida',-2);poeEst('ensopado',2);return true}
function serrar(){if(est('madeira')<30||est('tabua')>=60)return false;poeEst('madeira',-2);poeEst('tabua',1);return true}
function lancar(c){for(var k in c)poeEst(k,c[k])}
function aVista(a){return !P.cv&&a.dentro==null&&Math.hypot(a.x-P.x,a.y-P.y)<1500}
function contas(){moradores().forEach(function(a){if(a.tl==null||a.tl>G.time)a.tl=G.time;if(aVista(a)||!PROF95[a.role]||!comeu(a)){a.tl=G.time;return}
a.ac=(a.ac||0)+minutosDeTrabalho(a.tl,G.time)/ritmo(a);a.tl=G.time;for(var n=0;a.ac>=55&&n<30;n++){a.ac-=55;render(a)}})}

/* ---------- motor de trabalho ---------- */
var RT=new WeakMap(),RES={},QUEDA=[],FLECHA=[];
function rt(a){var r=RT.get(a);if(!r){r={e:'pausa',t:2+Math.random()*6,msg:'',w:null};RT.set(a,r)}return r}
/* se algo foi construído em cima da pessoa, ela sai para o quadrado livre mais perto */
function soltar(a){var i=tileOf(a);if(passa(i))return;for(var r=1;r<6;r++)for(var y=-r;y<=r;y++)for(var x=-r;x<=r;x++){var j=i+y*N+x;if(passa(j)){a.x=px(j)[0];a.y=px(j)[1];return}}}
function ir(a,x,y,dt){if(Math.hypot(a.x-P.x,a.y-P.y)>1500&&Math.hypot(x-P.x,y-P.y)>1100){a.x=x;a.y=y;a.mv=false;return 0}var d=Math.hypot(x-a.x,y-a.y);if(d>44)return ANDAR85(a,x,y,dt);
/* ANDAR85 para a 40 px do destino: aqui anda o resto, sem entrar em quadrado fechado */
if(d<4){a.mv=false;return 0}var v=Math.min(d,90*dt),nx=a.x+(x-a.x)/d*v,ny=a.y+(y-a.y)/d*v,t=(ny/T|0)*N+(nx/T|0);if(t!==tileOf(a)&&!passa(t)||naPedra(nx,ny).length>naPedra(a.x,a.y).length){a.mv=false;return 0}a.d=dirOf(x-a.x,y-a.y);a.x=nx;a.y=ny;a.mv=true;return d}
function px(i){return[i%N*T+32,(i/N|0)*T+32]}
/* a partir de onde a pessoa está, acha a pé o alvo mais perto: [onde ficar, alvo]. Assim nunca escolhe algo sem caminho */
function buscar(a,teste,raio){var c=centro(),ini=tileOf(a),q=[ini],v=new Uint8Array(N*N);v[ini]=1;for(var k=0;k<q.length;k++){var i=q[k],d,j;for(d=0;d<4;d++){j=i+[N,-N,1,-1][d];if(RES[j]>clock||Math.hypot(j%N-c[0],(j/N|0)-c[1])>raio)continue;if(teste(j))return[i,j]}
for(d=0;d<4;d++){j=i+[1,-1,N,-N][d];if(!v[j]&&passa(j)&&Math.hypot(j%N-c[0],(j/N|0)-c[1])<=raio+2){v[j]=1;q.push(j)}}}return null}
function ehT(t){return function(j){return W.o[j]&&W.o[j].t===t}}
function longeDoCentro(j,m){var c=centro();return Math.hypot(j%N-c[0],(j/N|0)-c[1])>=m}
function alvo(b,dur,fim,ok){RES[b[1]]=clock+110;return{x:px(b[0])[0],y:px(b[0])[1],i:b[1],dur:dur,fim:fim,ok:ok||function(){return true}}}
var ACHAR={
lenhador:function(a){var b=buscar(a,function(j){return ehT('arvore')(j)&&longeDoCentro(j,7)},30);return b?alvo(b,8,function(){var o=W.o[b[1]];if(!o||o.t!=='arvore')return null;QUEDA.push({i:b[1],t:0,l:a.x<px(b[1])[0]?1:-1});setObj(b[1],{t:'broto95',u:G.time});return{madeira:3}},function(){return ehT('arvore')(b[1])}):'Nenhuma árvore por perto'},
minerador:function(a){var b=buscar(a,ehT('pedra'),40);return b?alvo(b,9,function(){var c={pedra:2};if(Math.random()<.18)c.ferro=1;return c},function(){return ehT('pedra')(b[1])}):'Nenhuma pedra por perto'},
cozinheiro:function(a){if(est('comida')<4)return'Falta comida no armazém';if(est('ensopado')>=20)return'Panela cheia';var b=buscar(a,function(j){return ehT('fogueira')(j)},12);return b?alvo(b,12,function(){return cozinhar()?{}:null}):'Sem fogueira na praça'},
construtor:function(a){if(obras().length){var b=buscar(a,function(j){var o=W.o[j];return o&&(o.t==='casa'||o.t==='lote')&&P.casas[o.id]&&P.casas[o.id].ob!=null&&!P.casas[o.id].del},60);if(!b)return'Não chega até a obra';var id=W.o[b[1]].id,r=alvo(b,9,function(){avancar(id);return{}});RES[b[1]]=0;r.ok=function(){return P.casas[id].ob!=null&&!P.casas[id].del};return r}
if(est('madeira')<30)return'Sem obra e pouca madeira';if(est('tabua')>=60)return'Armazém cheio de tábuas';b=buscar(a,ehT('armazem95'),30);if(b){b=alvo(b,9,function(){return serrar()?{}:null});RES[b.i]=0}return b||'Não chega ao armazém'},
agricultor:function(a){var t=tarefaRoca()||ANIMAIS96.tarefa(est,poeEst,RES,centro());if(!t)return !plots().length?'Faltam canteiros':plots().some(function(k){return covas(W.o[k]).some(function(s){return !s})})?'Faltam sementes da estação':'Canteiros em dia';if(!passa(t.i)){var b=buscar(a,function(j){return j===t.i},60);if(!b){RES[t.i]=clock+120;return'Não chega até lá'}t.x=px(b[0])[0];t.y=px(b[0])[1]}RES[t.i]=clock+110;return t}};
/* próximo serviço da roça: colher, depois regar, depois plantar no que está vazio */
function boa(c){return CROPS[c][3][season()]>0}
function melhorSemente(o){var m=-1,v=0;CROPS.forEach(function(c,n){var e=est('s_'+c[0]),f=o.e?1:c[3][season()];if(e&&f>0&&f*100+Math.min(e,50)>v){v=f*100+Math.min(e,50);m=n}});return m}
function tarefaRoca(){var c=centro(),m=null,mp=0;plots().forEach(function(k){k=+k;var o=W.o[k];if(!o||RES[k]>clock||Math.hypot(k%N-c[0],(k/N|0)-c[1])>34)return;var v=covas(o),p=AGRO100.gigante(o)?0:/* a gigante fica para você */v.some(function(s){return s&&s.g>=1})?3:v.some(function(s){return s&&s.g<1&&!(s.w>120)})&&!(wet()&&!o.e)?2:v.some(function(s){return !s})&&melhorSemente(o)>=0?1:0;if(p>mp){mp=p;m=k}});
if(!mp)return null;return{x:px(m)[0],y:px(m)[1],i:m,dur:[0,7,6,7][mp],tipo:mp,ok:function(){return W.o[m]&&W.o[m].p},fim:function(){var o=W.o[m],g={};if(!o||!o.p)return null;grow();var v=covas(o);v.forEach(function(s,j){
if(mp===3&&s&&s.g>=1){var q=AGRO100.rende(o,s).g;for(var a in q)g[a]=(g[a]||0)+q[a];v[j]=null}
else if(mp===2&&s&&s.g<1)s.w=Math.max(s.w,1440);else if(mp===1&&!s){var n=melhorSemente(o);if(n>=0){poeEst('s_'+CROPS[n][0],-1);v[j]={c:n,g:0,w:0}}}});if(mp===1)v.forEach(function(s){if(s&&s.g<1)s.w=Math.max(s.w,720)});return g}}}
var FAZ={lenhador:'Cortando lenha',minerador:'Quebrando pedra',cozinheiro:'Cozinhando',construtor:'Construindo',agricultor:'Cuidando da roça'};
function passeia(a,r,dt){if(!r.w||(r.wt-=dt)<0){var c=centro(),g=Math.random()*6.28,d=1.5+Math.random()*4.5,i=(c[1]+Math.round(Math.sin(g)*d))*N+c[0]+Math.round(Math.cos(g)*d);r.w=passa(i)?px(i):null;r.wt=5+Math.random()*6;if(!r.w){a.mv=false;return}}if(Math.hypot(r.w[0]-a.x,r.w[1]-a.y)<18||r.wt<2){a.mv=false;return}ir(a,r.w[0],r.w[1],dt)}
function trabalhar(a,dt){soltar(a);if(a.role==='guarda')return guardar(a,dt);var r=rt(a),v;r.t-=dt;
if(r.e==='pausa'){passeia(a,r,dt);if(r.t>0||buscou===clock)return;buscou=clock;/* só uma busca por quadro */v=ACHAR[a.role](a);if(typeof v==='string'||!v){r.msg=v||'';r.t=9;return}r.a=v;r.e='ir';r.t=70;r.msg='Indo trabalhar';return}
if(r.e==='ir'){if(!r.a.ok()||r.t<0){r.e='pausa';r.t=3;return}if(ir(a,r.a.x,r.a.y,dt)<22){r.e='faz';r.t=r.a.dur*ritmo(a);r.g=.5;r.msg=FAZ[a.role]}return}
if(r.e==='faz'){a.mv=false;var p=px(r.a.i);if(tileOf(a)!==r.a.i)a.d=dirOf(p[0]-a.x,p[1]-a.y);else a.d=0;if(!r.a.ok()){r.e='pausa';r.t=3;return}
if((r.g-=dt)<0){r.g=.8;golpe(a,p)}if(r.t>0)return;var c=r.a.fim(a);r.c=c&&Object.keys(c).length?c:null;r.e=r.c?'levar':'pausa';r.t=r.c?70:26*ritmo(a);return}
if(r.e==='levar'){r.msg='Levando ao armazém';var s=V().arm,q=s==null?null:px(s);if(!q||r.t<0||ir(a,q[0],q[1]+T,dt)<30||Math.hypot(a.x-q[0],a.y-q[1])<T*1.3){lancar(r.c);if(q&&Math.hypot(a.x-P.x,a.y-P.y)<700)SOBE.push({x:a.x,y:a.y-60,t:0,c:r.c});r.c=null;r.e='pausa';r.t=30*ritmo(a);a.mv=false}}}
var buscou=-1,SOBE=[];
function golpe(a,p){var d=Math.hypot(a.x-P.x,a.y-P.y);if(d>800)return;var c={lenhador:'#d9a86a',minerador:'#c8ccd4',construtor:'#c48d55',agricultor:'#7a5233',cozinheiro:'#ffffff'}[a.role];if(CFG.part)for(var n=0;n<4;n++)parts.push({x:p[0]+Math.random()*16-8,y:p[1]-4,vx:Math.random()*120-60,vy:-60-Math.random()*90,l:.35,c:c});
if(d<420&&a.role!=='cozinheiro')beep({lenhador:150,minerador:620,construtor:260,agricultor:120}[a.role],.06,a.role==='minerador'?'triangle':'square',.035*(1-d/460))}
/* guarda: ronda em volta da vila; atira em criatura a até 9 quadrados */
function guardar(a,dt){var r=rt(a),e=null,m=620,c=centro();foes.forEach(function(f){if(!(f.hp>0)||Math.hypot(f.x/T-c[0],f.y/T-c[1])>30)return;var d=Math.hypot(f.x-a.x,f.y-a.y);if(d<m){m=d;e=f}});r.tiro=(r.tiro||0)-dt;
if(e){r.msg='Defendendo a vila';if(m>300)ir(a,e.x,e.y,dt);else{a.mv=false;a.d=dirOf(e.x-a.x,e.y-a.y)}if(m<340&&r.tiro<=0){r.tiro=1.15*ritmo(a);FLECHA.push({x:a.x,y:a.y-10,e:e,t:0});beep(700,.05,'triangle',.03)}return}
var ps=HORDAS97.posto(a);if(ps){r.msg='Esperando a horda';if(Math.hypot(ps[0]-a.x,ps[1]-a.y)>30)ir(a,ps[0],ps[1],dt);else a.mv=false;return}
r.msg=isNight()?'Vigiando a noite':'Fazendo a ronda';if(!r.p||(r.pt-=dt)<0||Math.hypot(r.p[0]-a.x,r.p[1]-a.y)<30){r.g6=((r.g6==null?a.id||0:r.g6)+1)%10;var g=r.g6*.628,i=0;for(var d=10;d>3;d-=1){i=(c[1]+Math.round(Math.sin(g)*d))*N+c[0]+Math.round(Math.cos(g)*d);if(passa(i))break}r.p=passa(i)?px(i):null;r.pt=22}
if(r.p)ir(a,r.p[0],r.p[1],dt);else a.mv=false}
GENTE95.flecha=function(x,y,e,dano){FLECHA.push({x:x,y:y,e:e,t:0,dano:dano})};
function flechas(dt){FLECHA=FLECHA.filter(function(f){f.t+=dt;if(f.t>2||!(f.e.hp>0))return false;var dx=f.e.x-f.x,dy=f.e.y-10-f.y,d=Math.hypot(dx,dy)||1,v=560*dt;f.a=Math.atan2(dy,dx);if(d<=v+12){f.e.hp-=f.dano||16;burst(f.e.x,f.e.y,'#8b2');return false}f.x+=dx/d*v;f.y+=dy/d*v;return true});
QUEDA=QUEDA.filter(function(q){return(q.t+=dt)<1.1});SOBE=SOBE.filter(function(q){return(q.t+=dt)<1.6})}
/* os 6 da história usam o mesmo motor quando têm profissão e estão em horário de trabalho */
var nw=npcWalk;npcWalk=function(n,tx,ty,dt){if(!P.cv&&n.dentro==null&&n.home&&PROF95[n.role]&&comeu(n)&&VILA85.plano(npcI(n))===''){trabalhar(n,dt);return 0}var r=RT.get(n);if(r){r.e='pausa';r.t=3}return nw(n,tx,ty,dt)};

/* ---------- vida dos novos ---------- */
var ANEL=[[3,5],[7,5],[4,6],[6,6],[3,3],[7,3],[4,2],[6,2],[2,4],[8,4]];
function lugarNaPraca(s){var p=P.vila85&&P.vila85.praca,c=centro(),q=ANEL[s.id],i=p?(p[1]+q[1])*N+p[0]+q[0]:c[1]*N+c[0]+s.id-5;if(passa(i))return px(i);for(var k=0;k<8;k++){var j=i+[N,1,-1,-N,N+1,N-1,1-N,-1-N][k];if(passa(j))return px(j)}return px(i)}
function viver(s,dt){soltar(s);var pl=plano(s),p,r=rt(s);s.sleep=false;
if(pl==='casa'){if(r.e!=='pausa'||r.c){if(r.c)lancar(r.c);r.c=null;r.e='pausa';r.t=3}
if(s.casa!=null&&P.casas[s.casa]){p=VILA85.porta(s.casa);if(ir(s,p.x,p.y,dt)<46){s.dentro=s.casa;s.mv=false}return}
p=lugarNaPraca(s);if(ir(s,p[0],p[1],dt)<22){s.mv=false;s.sleep=isNight()||hora()>=19.5||s.role==='guarda'}r.msg='Descansando';return}
if(pl==='praca'){if(!s.role||!comeu(s)){r.msg=comeu(s)?'Esperando uma profissão':'Com fome';return passeia(s,r,dt)}p=lugarNaPraca(s);r.msg='Na praça';if(ir(s,p[0],p[1],dt)<22){s.mv=false;var c=centro();s.d=dirOf(px(c[1]*N+c[0])[0]-s.x,px(c[1]*N+c[0])[1]-s.y)}return}
trabalhar(s,dt)}
/* ainda não resgatado: fica no acampamento; se estiver cercado, os lobos aparecem quando o jogador chega */
function esperar(s,dt){var g=F(s),d=Math.hypot(s.x-P.x,s.y-P.y);s.mv=false;s.sleep=isNight()&&d>200;if(d<260)s.d=dirOf(P.x-s.x,P.y-s.y);if(!g.cerco||s.helped)return;
if(!CERCO[s.id]&&d<620){CERCO[s.id]=1;for(var n=0;n<2;n++){var a=n*3.14+.6,e={x:s.x+Math.cos(a)*150,y:s.y+Math.sin(a)*120,k:'lobo',hp:KIND.lobo[0],c:1,w:0,mata:1,cerco:s.id};solta(e);foes.push(e)}toast('Alguém pede socorro: há lobos em volta!')}
if(CERCO[s.id]===1&&!foes.some(function(e){return e.cerco===s.id&&e.hp>0})){if(d<900){CERCO[s.id]=2;s.helped=1;s.salvo=1;toast('Você salvou um sobrevivente! Vá falar com '+(g.f?'ela':'ele'));beep(700,.2);saveGame()}else CERCO[s.id]=0}}
var CERCO={},seg=0,lento=0,feito=null;
function preparar(){if(feito===W||P.cv||!P.vila85||!P.npc||!P.casas)return;feito=W;V();colocar();armazem()}
function brotos(){Object.keys(W.diff).forEach(function(k){var o=W.diff[k];if(o&&o.t==='broto95'&&G.time-o.u>2880&&tileOf(P)!==+k&&Math.hypot(+k%N*T+32-P.x,(+k/N|0)*T+32-P.y)>90&&!moradores().some(function(a){return tileOf(a)===+k}))setObj(+k,{t:'arvore'})})}
var up=updatePlayer;updatePlayer=function(dt){up(dt);if(!P.npc||!P.casas||!P.vila85)return;if(!P.cv)preparar();if(!P.vila95)return;var v=V();
if((seg-=dt)<0){seg=1;alimentar();contas();if((lento-=1)<0){lento=4;if(!P.cv){colocar();brotos()}mundo(abrigar)}}
/* em casa: entra e sai na hora certa, mesmo com o jogador dentro de um interior */
v.s.forEach(function(s){if(!s.vila)return;var pl=plano(s);if(s.dentro!=null&&(pl!=='casa'||s.casa!==s.dentro||!P.casas[s.dentro])){var c=P.casas[s.dentro],p=c?VILA85.porta(s.dentro):null;delete s.dentro;if(p){s.x=p.x;s.y=p.y}}
if(P.cv&&pl==='casa'&&s.casa!=null&&s.dentro==null){s.dentro=s.casa;var q=VILA85.porta(s.casa);s.x=q.x;s.y=q.y}});
if(P.cv)return;flechas(dt);v.s.forEach(function(s){if(!s.vila)return esperar(s,dt);if(s.dentro!=null)return;if(Math.hypot(s.x-P.x,s.y-P.y)<84&&olhando(s))return;viver(s,dt)})};
/* para um instante quando o jogador chega de frente para conversar */
function olhando(s){if(s.pulo>clock)return false;if(!s.par)s.par=clock;if(clock-s.par>3){s.pulo=clock+8;s.par=0;return false}var x=s.x-P.x,y=s.y-P.y;if(x*P.dx+y*P.dy<=0||rt(s).e==='faz'){return false}s.mv=false;s.d=dirOf(P.x-s.x,P.y-s.y);return true}
var sp=startPlay;startPlay=function(){sp();feito=null;RT=new WeakMap();RES={};QUEDA=[];FLECHA=[];SOBE=[];CERCO={};seg=0;if(P.vila95)P.vila95.s.forEach(function(s){delete s.par;delete s.pulo})};

/* ---------- desenho ---------- */
/* ferramenta na mão; trabalhando, sobe e desce */
function naMao(a,atras){var p=PROF95[a.role],r=RT.get(a);if(!p||a.sleep||!r||!(r.e==='faz'||r.e==='ir'||a.role==='guarda'&&a.dentro==null)||(a.d===1)!==atras)return;var esp=a.d===2||a.d===1,l=esp?-1:1,x=a.x+l*15,y=a.y+4;
if(a.role==='cozinheiro'){if(r.e==='faz'){var q=Math.sin(clock*6)*7;box(x+q-2,y-20,4,24,'#3a2213');box(x+q-1,y-20,2,22,'#c48d55');box(x+q-4,y+2,8,6,'#8a5d36')}return}
var fer=p.fer,g;if(a.role==='agricultor'&&r.a&&r.a.tipo)fer=[0,'enxada','regador','foice'][r.a.tipo];if(a.role==='agricultor'&&r.a&&r.a.bicho)return;
if(r.e==='faz'){var k=1-Math.max(0,r.g)/.8,e=k<.6?k/.6*.3:.3+Math.min(1,(k-.6)/.25)*.7;g=fer==='regador'?.35+Math.sin(clock*5)*.1:-1.9+e*2.2;y-=(1-e)*8;if(fer==='regador')for(var n=0;n<3;n++)box(x+l*(26+n*4),y+4+((clock*60+n*9)%22),3,5,'#8fd0ff')}
else{var t=FERR[fer];g=t?t[5]:(FERR_ICO[fer]||[0,-.9])[1]}ferramenta(fer,x,y,g,esp);if(a.d!==1)dedos(x,y)}
function carga(a){var r=RT.get(a);if(!r||!r.c)return;var k=Object.keys(r.c)[0],y=a.y-92+Math.sin(clock*9)*2;icon(k,a.x-18,y+4,36)}
function nomeEm(a){var p=PROF95[a.role],n=F(a).nome;if(!a.met)return text('?',a.x,a.y-62,26,'#ffd23f','center');if(Math.hypot(a.x-P.x,a.y-P.y)<230||P.cv)text(n,a.x,a.y-62,22,'#ffe9b0','center')}
function desenhar(s){var f=folha(s.id);if(!f)return;if(s.sleep&&!s.mv){/* deitado no saco de dormir */shadow(s.x,s.y+16,34);box(s.x-36,s.y-2,72,24,'#24160f');box(s.x-34,s.y,68,20,'#7a4a8c');box(s.x-34,s.y,68,5,'#9a68ac');box(s.x+14,s.y,18,20,'#e8dcc0');X.save();X.imageSmoothingEnabled=false;X.translate(s.x+22,s.y+10);X.rotate(1.57);X.drawImage(f,4,0,24,22,-24,-26,48,44);X.restore();nomeEm(s);text('z z',s.x+44,s.y-18,20,'#bcd8ff');return}
shadow(s.x,s.y+20,20);naMao(s,true);X.drawImage(f,((clock*(s.mv?9:3)+s.id|0)%6)*32,((s.mv?4:0)+s.d)*40,32,40,Math.round(s.x-32),Math.round(s.y-56),64,80);naMao(s,false);if(!(rt(s).c))nomeEm(s);carga(s)}
var dn=drawNpc;drawNpc=function(n){if(!(n.home&&PROF95[n.role]))return dn(n);var c=rt(n).c;naMao(n,true);dn(n);naMao(n,false);if(c)carga(n)};
DESENHA_CHAO.push(function(list){if(P.cv||!P.vila95)return;var z=CFG.zoom||1.25,v=V();function ve(x,y){return x>cam.x-200&&y>cam.y-200&&x<cam.x+1920/z+200&&y<cam.y+1080/z+260}
v.s.forEach(function(s){if(s.dentro!=null||!ve(s.x,s.y))return;list.push({y:s.y+20,fn:function(){desenhar(s)}});
/* acampamento de quem ainda espera ajuda */
if(!s.vila){LUZES.push([s.x+62,s.y+10,210,.45]);list.push({y:s.y+24,fn:function(){shadow(s.x+62,s.y+22,20);atlas('fogo'+((clock*9+s.id|0)%6),s.x+62,s.y+30,1.1);shadow(s.x-62,s.y+18,22);atlas('suprimento',s.x-62,s.y+24,1.1)}})}});
QUEDA.forEach(function(q){var p=px(q.i);if(ve(p[0],p[1]))list.push({y:p[1]+30,fn:function(){var k=Math.min(1,q.t/.75);X.save();X.globalAlpha=q.t>.8?Math.max(0,1-(q.t-.8)/.3):1;X.translate(p[0],p[1]+26);X.rotate(q.l*k*k*1.5);X.translate(-p[0],-p[1]-26);drawArvore({x:p[0]-32,oy:p[1]-32,h:hsh(q.i%N,q.i/N|0)});X.restore()}})});
FLECHA.forEach(function(f){list.push({y:f.y+60,fn:function(){X.save();X.translate(f.x,f.y);X.rotate(f.a||0);box(-16,-2,28,4,'#3a2213');box(-14,-1,26,2,'#d8b070');box(12,-4,7,8,'#dfe6ee');box(-18,-4,6,3,'#e8504a');box(-18,1,6,3,'#e8504a');X.restore()}})});
SOBE.forEach(function(q){list.push({y:1e7,fn:function(){X.globalAlpha=1-q.t/1.6;Object.keys(q.c).slice(0,3).forEach(function(k,n){icon(k,q.x-40+n*52,q.y-q.t*40,32);text('+'+q.c[k],q.x-6+n*52,q.y-q.t*40+26,22,'#fff')});X.globalAlpha=1}})})});
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t,x=q.x+32,y=q.oy;
if(t==='armazem95'){shadow(x,y+58,40);atlas('suprimento',x-16,y+40,1.5);atlas('suprimento',x+18,y+60,1.5);atlas('lenha',x-18,y+64,1);atlas('t_bucket-of-water',x+22,y+26,.8);return true}
if(t==='broto95'){var v=G.time-q.o.u>1440;shadow(x,y+52,v?16:9);atlasOnda(v?'b_topiary-ball':'c_seedling',x,y+56,v?.85:2,brisa(q.x/T|0,y/T|0)*.5);return true}return dw(q)};
/* dentro da casa: cada morador ao lado de uma cama */
function aqui(){return P.cv&&P.cv.k>=100&&P.vila95?V().s.filter(function(s){return s.dentro===P.cv.k-100}):[]}
function cantos(){var l=[];for(var i in W.o){var o=W.o[i];if(!o||!/cama/.test(o.t))continue;var v=[+i+N,+i+1,+i-1];for(var k=0;k<3;k++){var j=v[k];if(W.g[j]===2&&!W.o[j]&&j!==17*N+20&&j!==18*N+20&&l.indexOf(j)<0){l.push(j);break}}}return l}
function pos(k){var l=cantos(),i=l.length?l[k%l.length]:16*N+20+k;return px(i)}
var dr=drawWorld;drawWorld=function(ts){dr(ts);var l=aqui();if(!l.length)return;var z=CFG.zoom||1.25;X.save();X.scale(z,z);X.translate(-Math.round(P.x-960/z),-Math.round(P.y-540/z));l.forEach(function(s,k){var x=s.x,y=s.y,p=pos(k);s.x=p[0];s.y=p[1];s.mv=false;s.d=0;s.sleep=false;desenhar(s);s.x=x;s.y=y});X.restore()};
function falaDentro(){var r=null;aqui().forEach(function(s,k){var p=pos(k);if(Math.hypot(p[0]-P.x-P.dx*44,p[1]-P.y-P.dy*44)<56)r=s});return r}
function obraNaFrente(){if(P.cv||placing||P.sit!=null)return null;var o=W.o[front()];return o&&(o.t==='casa'||o.t==='lote')&&P.casas[o.id]&&P.casas[o.id].ob!=null?o.id:null}
var it=interact;interact=function(){var s=!placing&&falaDentro();if(s)return falar(s);var b=obraNaFrente();if(b==null)return it();if(P.en<5)return toast('Sem energia: descanse ou durma');P.en-=5;act(5);beep(260,.07,'square');var c=P.casas[b];avancar(b);if(c.ob!=null)toast('Obra: '+c.ob+' de 10')};
var pr=prompt_;prompt_=function(){var s=!placing&&falaDentro();if(s)return'OK: conversar com '+F(s).nome;var b=obraNaFrente();return b==null?pr():'OK: ajudar na obra ('+P.casas[b].ob+'/10)'};

/* ---------- conversa ---------- */
GENTE95.fora=function(){return P.vila95&&!P.cv?V().s.filter(function(s){return s.dentro==null}):[]};
function falar(s){var g=F(s),l=[],novo=!s.met,n=g.nome;s.met=1;if(s.dentro==null)s.d=dirOf(P.x-s.x,P.y-s.y);if(novo){beep(620,.12);saveGame()}
if(g.cerco&&!s.helped)return say(n,'“Cuidado! Os lobos ainda estão por aí!”',[]);
if(!s.helped)l.push({label:'Ajudar ('+Object.keys(g.pede).map(function(k){return IT[k]+' '+count(k)+'/'+g.pede[k]}).join(', ')+')',fn:function(){if(!canPay(g.pede))return toast('Você ainda não tem o que foi pedido');pay(g.pede);s.helped=1;toast(n+' agradece a ajuda');saveGame();falar(s)}});
else if(!s.vila)l.push({label:'Convidar para a vila',fn:function(){s.vila=1;s.fed=day();s.tl=G.time;abrigar();saveGame();beep(760,.25);escolher(s,function(){falar(s)},s.casa==null?n+' vai dormir na praça até ter uma cama.\nErga uma moradia em Comunidade > Erguer moradia.':'')}});
else{l.push({label:'Profissão: '+profN(s),fn:function(){escolher(s,function(){falar(s)})}},{label:s.casa==null?'Escolher uma casa':'Mudar de casa',fn:function(){casaDele(s)}})}
if(s.helped)l.push({label:'Conversar',fn:function(){s.pf=((s.pf||0)+1)%g.papo.length;var f=s.vila&&!comeu(s)?'Estou com fome. O armazém está sem comida?':s.vila&&s.casa==null&&s.pf===0?'Dormir perto da fogueira é bom, mas uma cama seria melhor.':g.papo[s.pf];say(n,'“'+f+'”',[{label:'Continuar',fn:function(){falar(s)}}])}});
say(n+(s.vila?' · '+profN(s):''),g.jeito+'. Leva jeito para: '+PROF95[g.tal].n[g.f]+'.\n“'+(s.vila?s.casa!=null?'É bom ter um teto de novo.':'Obrigad'+(g.f?'a':'o')+' por me receber aqui.':g.fala)+'”'+(s.vila?'\n'+situacao(s):''),l)}
GENTE95.falar=falar;
function casaDele(s){var c=CASAS.completas().filter(function(h){return h.id!==s.casa&&GENTE95.vaga(h)>0});if(!c.length)return toast('Nenhuma casa com cama livre: erga uma moradia');open_('Casa de '+F(s).nome,c.map(function(h){return{label:'Casa '+(h.id+1)+': '+BUILD[h.m][0].split(' (')[0]+' ('+GENTE95.vaga(h)+(GENTE95.vaga(h)>1?' camas livres)':' cama livre)'),fn:function(){s.casa=h.id;toast(F(s).nome+' se mudou');saveGame();falar(s)}}}).concat({label:'Voltar',fn:function(){falar(s)}}),'',1,function(){falar(s)})}
/* escolha de profissão, a mesma para todos */
function escolher(a,volta,aviso){var i=a.sob?-1:npcI(a),t=a.sob?F(a).tal:{0:'agricultor',5:'construtor'}[i],l=Object.keys(PROF95).map(function(k){var p=PROF95[k];return{ico:'prof_'+k,label:p.n[fem(a)?1:0]+(k===t?'  ★ leva jeito':'')+(k===a.role?'  (atual)':''),fn:function(){a.role=k;RT.delete(a);a.tl=G.time;a.ac=0;saveGame();open_(GENTE95.nome(a)+': '+p.n[fem(a)?1:0],[{label:'Combinado',fn:close_}],p.faz,1)}}});
if(i>=0)l.push({label:'Buscar água',ico:'agua',fn:function(){a.role='agua';saveGame();volta()}},{label:'Função habitual',fn:function(){delete a.role;saveGame();volta()}});
open_('Profissão de '+GENTE95.nome(a),l.concat({label:'Voltar',fn:volta}),aviso||'',1,volta);var q=Object.keys(PROF95).indexOf(a.role||t);if(q>=0)UI.i=q}
GENTE95.escolher=escolher;
function situacao(a){if(!comeu(a))return'Com fome: falta comida no armazém';if(!PROF95[a.role])return a.role?'Busca água':'Sem profissão';if(a.dentro!=null)return'Em casa';var pl=a.sob?plano(a):VILA85.plano(npcI(a));if(pl==='casa')return'Descansando';if(pl==='praca')return'Na praça';return aVista(a)?rt(a).msg||'Trabalhando':'Trabalhando'}
/* avisos do mural e do rádio sobre quem ainda está lá fora */
GENTE95.pistas=function(rumo){if(!P.vila95)return[];return V().s.filter(function(s){return !s.vila}).map(function(s){if(!rumo)return'Um sobrevivente foi visto: '+region(s.ox/T,s.oy/T)+(F(s).cerco&&!s.helped?', cercado por lobos':'')+'.';return(s.met?F(s).nome:'Alguém')+(s.helped?' espera um convite: ':F(s).cerco?' pede socorro: ':' precisa de ajuda: ')+rumo(s.ox/T,s.oy/T)})};
GENTE95.mapa=function(add){if(!P.vila95)return;V().s.forEach(function(s){if(s.met&&s.dentro==null)add(s.x/T,s.y/T,'morador',F(s).nome);else if(!s.vila&&!s.met&&V().pista)add(s.ox/T,s.oy/T,'busca','Sobrevivente')})};

/* ---------- painel da Comunidade ---------- */
function quadro(x,y,w,h,c,f){box(x,y,w,h,'#0b0f18');box(x+3,y+3,w-6,h-6,c);box(x+8,y+8,w-16,h-16,f)}
window.painelVila95=function(a,v){painel(a,v)};
function painel(aba,volta){var S={cheia:1,f:aba==='arm'?'t1':aba==='bichos'?'t2':aba==='def'?'t3':'t0',aba:aba==='arm'?1:aba==='bichos'?2:aba==='def'?3:0,pg:0,sel:null,modo:0,els:[],back:volta||close_};
function el(id,x,y,w,h,fn){S.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function botao(id,t,x,y,w,h,on,fn,ico){el(id,x,y,w,h,fn);var f=S.f===id;quadro(x,y,w,h,f?'#ffd23f':on?'#c9a86a':'#4a4436',f?'#ffd23f':on?'#2f4a35':'#1b2231');if(ico)icon(ico,x+16,y+h/2-24,48);texto(t,x+w/2+(ico?26:0),y+h/2+12,32,f?'#161616':on?'#fff4d6':'#8b8f9a','center',w-(ico?96:36))}
function cartao(a,x,y,w,h,k){var f=S.f===k,p=PROF95[a.role],fome=!comeu(a);el(k,x,y,w,h,function(){if(a.sob)falar(a);else escolher(a,function(){painel('',volta)})});quadro(x,y,w,h,f?'#ffd23f':fome?'#e0504a':'#6d5a3c',f?'#33406a':'#1d2738');retrato(a,x+18,y+18,128);
texto(GENTE95.nome(a),x+164,y+54,38,'#fff4d6',null,w-184);if(p)icon('prof_'+a.role,x+160,y+68,40);texto(p?profN(a):a.sob?'Sem profissão':'Função habitual',x+(p?208:164),y+100,28,p?p.cor:'#a9b4c8',null,w-(p?226:184));
texto(situacao(a),x+164,y+138,24,fome?'#ff9a8a':'#cfe0f5',null,w-184);texto(a.sob?a.casa!=null?'Tem casa':'Dorme na praça':'Morador da história',x+18,y+182,24,a.sob&&a.casa==null?'#ffc46a':'#9fb0c4',null,w-40);if(a.bom&&!fome)texto('Bem alimentado',x+w-20,y+182,24,'#8fe07a','right',w*.5)}
function num(x,t,v,c){panel(x,176,404,84);texto(t,x+24,230,28,'#cfe0f5',null,240);text(String(v),x+380,232,38,c||'#ffd23f','right')}
S.draw=function(){var v=V(),m=moradores(),i;S.els=[];box(0,0,1920,1080,'rgba(6,10,18,.82)');panel(96,30,1728,1020);texto('Comunidade',140,106,50,'#ffd23f',null,330);
['Moradores','Armazém','Animais','Defesa'].forEach(function(t,n){var on=S.aba===n,x=490+n*268;el('t'+n,x,54,254,84,function(){S.aba=n;S.pg=0;S.f='t'+n;S.sel=null});quadro(x,54,254,84,S.f==='t'+n?'#ffd23f':'#c9a86a',on?'#3d4a2c':'#1b2231');texto(t,x+127,107,34,on?'#ffe9b0':'#a9b4c8','center')});
el('x',1580,54,200,84,S.back);quadro(1580,54,200,84,S.f==='x'?'#ffd23f':'#c9a86a',S.f==='x'?'#ffd23f':'#5a2620');texto('Fechar',1680,107,34,S.f==='x'?'#161616':'#fff4d6','center');
if(!S.aba){num(130,'Moradores',m.length);num(548,'Camas livres',vagas(),vagas()?'#8fe07a':'#ffc46a');var ref=est('comida')+est('file103')+est('ensopado')+est('ovo')+est('leite');num(966,'Refeições',ref,ref>=m.length?'#8fe07a':'#ff8a7a');num(1384,'Obras',obras().length);
if(!m.length){texto('Ninguém mora na vila ainda.',960,450,40,'#fff4d6','center');quebra('Procure sobreviventes pelo mundo, ajude e convide. O quadro de avisos da praça e o botão abaixo dizem para que lado ir.',30,1200).forEach(function(l,n){text(l,960,510+n*42,30,'#cfe0f5','center')})}
var np=Math.max(1,Math.ceil(m.length/6));S.pg=Math.min(S.pg,np-1);m.slice(S.pg*6,S.pg*6+6).forEach(function(a,n){cartao(a,130+n%3*560,286+(n/3|0)*224,540,206,'m'+n)});
if(np>1){botao('pa','◀',130,758,200,76,S.pg>0,function(){S.pg=Math.max(0,S.pg-1)});text((S.pg+1)+' / '+np,960,806,32,'#cfe0f5','center');botao('pp','▶',1590,758,200,76,S.pg<np-1,function(){S.pg=Math.min(np-1,S.pg+1)})}
botao('ob','Erguer moradia',130,900,540,110,canPay(BUILD.moradia[1])&&!P.cv,function(){if(P.cv)return toast('Saia primeiro: a obra é ao ar livre');if(!canPay(BUILD.moradia[1]))return toast('Precisa de '+cost(BUILD.moradia[1]));close_();placing='moradia';toast('Escolha o lugar e confirme')},'prof_construtor');
botao('pi','Onde procurar',690,900,540,110,GENTE95.pistas().length>0,function(){var l=GENTE95.pistas(VILA85.rumo);if(!l.length)return toast('Nenhum sinal de gente por enquanto');v.pista=1;open_('Sinais de gente',[{label:'Voltar',fn:function(){painel('',volta)}}],l.join('\n')+'\n\nOs lugares agora aparecem no mapa.',1,function(){painel('',volta)})});
botao('aj','Como funciona',1250,900,540,110,true,function(){open_('Vila viva',[{label:'Voltar',fn:function(){painel('',volta)}}],'Todo dia, às 6h, cada morador come 1 comida ou 1 ensopado do armazém.\nQuem comeu trabalha das 7h às 17h e leva tudo para o armazém da praça.\nQuem leva jeito (★) ou come ensopado trabalha mais rápido.\nQuem não tem cama dorme na praça. Cada moradia tem 2 camas.\nO guarda faz a ronda também à noite.',1,function(){painel('',volta)})});return}
if(S.aba===3)return HORDAS97.aba(S,{el:el,botao:botao,quadro:quadro,num:num},volta);
if(S.aba===2)return ANIMAIS96.aba(S,{el:el,botao:botao,quadro:quadro,num:num},volta);
/* armazém */
var fonte={};if(S.modo)P.inv.forEach(function(s){if(s&&!MAXD[s.id]&&CAT[s.id]!==6)fonte[s.id]=(fonte[s.id]||0)+s.n});else for(var k in v.est)if(v.est[k]>0)fonte[k]=v.est[k];var ks=Object.keys(fonte);
botao('m0','Retirar do armazém',130,172,540,84,!S.modo,function(){S.modo=0;S.sel=null});botao('m1','Guardar da mochila',690,172,540,84,!!S.modo,function(){S.modo=1;S.sel=null});texto(perto()?'Você está perto do armazém':'Longe: só dá para olhar',1790,226,28,perto()?'#8fe07a':'#ffc46a','right',520);
if(S.sel&&!fonte[S.sel])S.sel=null;if(!ks.length)texto(S.modo?'Nada na mochila para guardar.':'Armazém vazio. Guarde comida aqui para os moradores.',960,540,34,'#cfe0f5','center',1500);
ks.slice(0,21).forEach(function(k,n){var x=130+n%7*238,y=282+(n/7|0)*190,on=S.sel===k,f=S.f==='i'+n;el('i'+n,x,y,226,178,function(){S.sel=k});quadro(x,y,226,178,f?'#ffd23f':on?'#9dff9a':'#6d5a3c',on?'#2f4a35':'#1d2738');icon(k,x+73,y+18,80);text('x'+fonte[k],x+208,y+40,28,'#ffd23f','right');texto(IT[k].replace('Semente: ','Sem. ').replace(' de sobrevivência','').replace('Madeira processada','Tábua'),x+113,y+150,24,'#fff4d6','center',200)});
var q=S.sel?fonte[S.sel]:0;[['1',1],['10',10],['Tudo',1e9]].forEach(function(o,n){botao('q'+n,(S.modo?'Guardar ':'Retirar ')+(o[0]==='Tudo'?'tudo':o[0]),130+n*560,900,540,110,q>0&&perto(),function(){if(!S.sel)return toast('Escolha um item primeiro');if(!perto())return toast('Vá até o armazém, na praça');var k=S.sel,c=Math.min(o[1],fonte[k]);
if(S.modo){c=Math.min(c,999-est(k));if(c<=0)return toast('Armazém cheio');take(k,c);poeEst(k,c)}else{c=Math.min(c,room(k));if(c<=0||!quiet(k,c))return toast('Mochila cheia');poeEst(k,-c)}beep(600,.07)})})};
S.key=function(k){if(!S.els.length)S.draw();var c=S.els.filter(function(e){return e.id===S.f})[0]||S.els[0];if(k==='a'){beep(440,.05);c.fn();if(UI===S)S.draw();return}if(k==='back'||k==='y'||k==='start'||k==='b')return S.back();var d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];if(!d)return;var b=null,bs=1e9;
S.els.forEach(function(e){var dx=e.x+e.w/2-c.x-c.w/2,dy=e.y+e.h/2-c.y-c.h/2,p=dx*d[0]+dy*d[1],q=Math.abs(dx*d[1])+Math.abs(dy*d[0]);if(p>8&&q<p*3&&p+q*2<bs){bs=p+q*2;b=e}});if(b){S.f=b.id;beep(330,.03);S.draw()}};UI=S;S.draw()}
GENTE95.painel=painel;GENTE95._={V:V,moradores:moradores,est:est,rt:rt,avancar:avancar,obras:obras,plano:plano,comeu:comeu,trabalhar:trabalhar};/* para os testes */
community=function(){painel('',pauseMenu)};
})();
