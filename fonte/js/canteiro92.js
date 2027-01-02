/* ===== v92: canteiros =====
   Colocar: com a enxada na mão, um bloco no chão ao lado do jogador mostra onde o canteiro vai ficar; OK confirma.
   Cuidar: OK ou toque no canteiro abre a interface com os 9 slots (3x3). Cada slot guarda a própria planta em o.cv (ver farm.js).
   A estufa usa a mesma interface. */
(function(){
/* ----- lugar do canteiro novo ----- */
function lado(){var h=Math.abs(P.dx)>=Math.abs(P.dy);return(P.y/T|0)*N+(P.x/T|0)+(h?(P.dx<0?-1:1):(P.dy<0?-N:N))}
/* por que não dá para abrir aqui; null quando dá */
function impede(i){var x=i%N,y=i/N|0,cx=(x+.5)*T,cy=(y+.5)*T;if(x<2||y<2||x>N-3||y>N-3)return'fim do mapa';if(W.g[i]===1)return'é água';if(W.o[i])return'espaço ocupado';
if(!ehGrama(x,y))return'só na grama';if([[0,0],[-24,-24],[24,-24],[-24,24],[24,24]].some(function(c){return blocked(cx+c[0],cy+c[1])||naPedra(cx+c[0],cy+c[1]).length}))return'espaço ocupado';
if(foes.some(function(e){return tileOf(e)===i}))return'há um inimigo';return null}
function livre(){return P&&(!P.cv||P.cv.k>=100)&&!placing&&P.sit==null}/* v100: também dentro da estufa de vidro */
function preparando(){return livre()&&!P.cv&&P.eq==='enxada'}
function abrirTerra(i){var m=impede(i);if(m)return toast('Aqui não dá: '+m);if(P.en<4)return toast('Sem energia: descanse ou durma');
P.en-=4;act(5);setObj(i,{t:'canteiro',p:1,cv:semPlantas(),u:G.time,e:0});P.stats.c_canteiro=(P.stats.c_canteiro||0)+1;wear('enxada');burst(i%N*T+32,(i/N|0)*T+40,'#7a5233');beep(160,.12,'square');toast('Canteiro aberto')}
/* o que OK faz agora: ['abrir', quadrado], ['cuidar', quadrado], ['nao', quadrado, motivo] ou null (o resto do jogo) */
function agora(){if(!livre())return null;var l=preparando()?lado():-1,m=l<0?null:impede(l);if(l>=0&&!m)return['abrir',l];
var i=mira(),o=W.o[i];if(o&&o.p)return['cuidar',i];return l>=0&&!o&&W.g[i]!==1&&!W.o[l]&&W.g[l]!==1?['nao',l,m]:null}
var it=interact;interact=function(){var a=agora();if(!a)return it();if(a[0]==='cuidar')return interfaceCanteiro(a[1]);abrirTerra(a[1])};
var pr=prompt_;prompt_=function(){var a=agora();if(!a)return pr();if(a[0]==='abrir')return'OK: abrir canteiro aqui'+sair();if(a[0]==='nao')return'Aqui não dá: '+a[2]+sair();
var p=plantas(W.o[a[1]]),c=p.filter(madura).length,s=p.filter(seca).length;return'OK: '+(W.o[a[1]].e?'ver estufa':'ver canteiro')+(p.length?'  ·  '+p.length+'/'+COVAS+' plantas':'  ·  vazio')+(c?'  ·  '+c+' para colher':'')+(s?'  ·  '+s+' sem água':'')+(preparando()?sair():'')};
/* v93: BATER sai do modo de abrir canteiro e devolve o que estava na mão antes. Com inimigo perto, já bate no mesmo toque */
var antes=null;function sair(){return'    '+{tv:'Vermelho',teclado:'Z',toque:'BATER',pad:'B'}[ENTRADA]+': sair'}
var ps=press;press=function(k){if(k!=='b'||UI||mapOpen||SL||!G.playing||P.hp<=0||!preparando())return ps(k);
P.eq=antes&&count(antes)&&P.dur[antes]!==0?antes:null;toast('Enxada guardada'+(P.eq?': '+IT[P.eq]+' na mão':''));if(foes.some(function(e){return e.hp>0&&Math.hypot(e.x-P.x,e.y-P.y)<160}))return ps(k);audio();beep(360,.05)};
var us=useSlot;useSlot=function(i){var s=P.inv[i],e=s&&s.id==='enxada';if(e&&P.eq!=='enxada')antes=P.eq;us(i);if(!e||P.eq!=='enxada')return;if(UI)close_();toast(P.cv?'Canteiro só ao ar livre':'Escolha o lugar e confirme com '+TECLA[ENTRADA].OK)};
/* marcas no chão */
window.ALVO92=function(){if(UI)return -1;var a=agora();return a&&a[0]==='cuidar'?a[1]:-1};
window.cantos92=function(x,y,c){[[2,2,14,3],[2,2,3,14],[48,2,14,3],[59,2,3,14],[2,59,14,3],[2,48,3,14],[48,59,14,3],[59,48,3,14]].forEach(function(q){box(x+q[0],y+q[1],q[2],q[3],c)})};
DESENHA_CHAO.push(function(){if(UI||!preparando())return;var i=lado();if(W.o[i]&&W.o[i].p)return;var m=impede(i),x=i%N*T,y=(i/N|0)*T,p=.5+Math.sin(clock*5)*.5;
if(!m&&TERRA){X.globalAlpha=.6+p*.2;X.drawImage(TERRA[0],x,y);X.globalAlpha=1}
box(x,y,T,T,m?'rgba(230,60,50,.38)':'rgba(90,220,110,'+(.14+p*.14)+')');X.strokeStyle=m?'#ff6a5a':'#9dff9a';X.lineWidth=3;X.strokeRect(x+2,y+2,T-4,T-4);cantos92(x,y,'#fff')});

/* ----- plantas ----- */
window.seca=function(s){return !!s&&s.g<1&&!(s.w>0)};
function madura(s){return !!s&&s.g>=1}
function podeRegar(s){return !!s&&s.g<1&&s.w<1200}
var ETAPA=['Semente plantada','Brotando','Crescendo','Florescendo','Pronta para colher'];
function etapa(s){return AGRO100.etapa(s)}
function sementes(){return CROPS.map(function(c,n){return{c:n,id:'s_'+c[0],nome:c[1],n:count('s_'+c[0])}}).filter(function(s){return s.n})}
function ritmo(o,c){return o.e?1:CROPS[c][3][season()]}
/* quanto cresce por minuto molhado, com adubo e estufa melhorada */function passo(o,s){return ritmo(o,s.c)*AGRO100.fator(o,s)}
function gota(i,j){for(var n=0;n<5;n++)parts.push({x:(i%N)*T+j%3*21+4+Math.random()*14,y:(i/N|0)*T+(j/3|0)*20-12+Math.random()*18,vx:0,vy:60,l:.35,c:'#8fd0ff'})}
/* conta a colheita na hora para o pedido da Dara e para a campanha */
function contar(){if(P.sq&&P.sq[0])P.sq[0].n++;var s=CAMP.S();if(s.c===2&&s.e===2)s.h++}
function colher(i,j,foice){var v=covas(W.o[i]),s=v[j];if(!madura(s))return false;var c=CROPS[s.c],q=AGRO100.rende(W.o[i],s),g=q.g,um=g.comida?'comida':Object.keys(g)[0];if(!give(um,g[um]))return false;/* mochila cheia: a planta fica */
for(var a in g)if(a!==um)recebe(a,g[a]);AGRO100.anota(s,q.q);v[j]=null;burst(i%N*T+11+j%3*21,(i/N|0)*T+10+(j/3|0)*20,'#8fd15a');P.stats.colheitas=(P.stats.colheitas||0)+1;contar();if(foice)recebe('comida',window.NT99?NT99('foice'):1);return c[1]+(q.q?' ('+AGRO100.QUAL[q.q][0].toLowerCase()+')':'')}
function plantar(i,j,n){var o=W.o[i],v=covas(o),id='s_'+CROPS[n][0];if(v[j]||!count(id))return false;
grow();/* acerta o relógio do canteiro antes: a planta nova não herda tempo passado */take(id,1);v[j]={c:n,g:0,w:0};act(4);beep(300,.09,'triangle');return true}
/* uma carga por planta que precisa; vazio, pronta ou já molhada não recebe nem gasta. Pouca água: primeiro as mais secas */
function regar(i,l){var v=covas(W.o[i]);l=l.filter(function(j){return podeRegar(v[j])}).sort(function(a,b){return v[a].w-v[b].w||a-b});if(!l.length)return[];
if(!count('regador')){toast('Precisa de um regador (Oficina: 2 ferro e 1 madeira)');return[]}if(!(P.rega>0)){toast('Regador vazio: encha na água, no poço ou no reservatório');return[]}
grow();P.eq='regador';l=l.slice(0,P.rega);P.rega-=l.length;l.forEach(function(j){v[j].w=1440;gota(i,j)});act(4);beep(620,.08,'sine',.06);beep(480,.14,'sine',.05);
toast((l.length>1?l.length+' plantas regadas':CROPS[v[l[0]].c][1]+': regada')+'   Regador '+P.rega+'/'+REGA85);return l}

/* ----- interface dos 9 slots ----- */
var TODOS=[0,1,2,3,4,5,6,7,8],GX=150,GY=196,LS=252,PASSO=268,ultima=null;
function tempo(m){m=Math.max(1,Math.ceil(m));var d=m/1440|0,h=(m%1440)/60|0;return d?d+(d>1?' dias':' dia')+(h?' e '+h+' h':''):h?h+' h':m+' min'}
function interfaceCanteiro(i){var o=W.o[i],S={canteiro:i,voa:[],adu:0,f:'c0',j:0,esc:null,els:[],pop:{},t0:Date.now(),esc_:[],back:close_};
function v(){return covas(W.o[i])}
function quer(){return TODOS.filter(function(j){return podeRegar(v()[j])})}
function prontas(){return TODOS.filter(function(j){return madura(v()[j])})}
function vazio(j){for(var n=0;n<COVAS;n++){var k=(j+n)%COVAS;if(!v()[k])return k}return -1}
function pula(j,c){S.pop[j]=[Date.now(),c]}
/* abre a lista de sementes para o slot j, já na última usada ou na que está na barra rápida */
function escolher(j){var l=sementes(),h=P.inv[P.hot];S.j=j;if(!l.length){S.esc=null;S.f='c'+j;return toast('Você não tem sementes')}
S.esc=j;var a=l.filter(function(s){return s.id===ultima})[0]||l.filter(function(s){return h&&s.id===h.id})[0]||l[0];S.f='m'+a.c}
function semear(n){var j=S.esc;if(!plantar(i,j,n))return;ultima='s_'+CROPS[n][0];pula(j,'#9dff9a');var r=ritmo(o,n);toast(CROPS[n][1]+' no slot '+(j+1)+(r?'':': não cresce nesta estação'));
var k=vazio(j+1);if(k>=0&&sementes().length)return escolher(k);S.esc=null;S.j=j;S.f=quer().length&&count('regador')?'rt':'c'+j}
function aguar(l){regar(i,l).forEach(function(j){pula(j,'#6fc4ff')})}
function voar(j,s){S.voa.push({c:s.c,x:GX+j%3*PASSO+LS/2,y:GY+(j/3|0)*PASSO+LS/2,t:Date.now()+S.voa.length%9*45,q:AGRO100.qualidade(o,s)})}
/* nove plantas iguais, adubadas e prontas viram uma só, gigante */
function gigante(){var s=v()[0],n=CROPS[s.c][1];if(!AGRO100.colherGigante(i))return toast('Mochila cheia');for(var j=0;j<9;j++){S.voa.push({c:s.c,x:GX+PASSO*1.5,y:GY+PASSO*1.5,t:Date.now()+j*70,q:3});pula(j,'#ffd23f')}contar();act(4);[523,659,784,1046].forEach(function(f,k){setTimeout(function(){beep(f,.22,'triangle',.1)},k*100)});toast('Colheita gigante: '+n+'!')}
function ceifar(){if(AGRO100.gigante(o))return gigante();var n=0;prontas().forEach(function(j,k){var s=v()[j];if(P.dur.foice>0&&count('foice')&&colher(i,j,true)){n++;voar(j,s);pula(j,'#ffd23f')}});if(!n)return toast(P.dur.foice>0?'Mochila cheia':'Foice quebrada: repare na mochila');
var eq=P.eq;P.eq='foice';for(var k=0;k<Math.ceil(n/3)&&P.eq;k++)wear('foice');if(P.eq)P.eq=eq;act(4);beep(700,.15);beep(880,.2);toast('Colheu '+n+(n>1?' plantas':' planta'))}
function tocar(j){var s=v()[j];S.j=j;if(!s)return escolher(j);S.esc=null;S.f='c'+j;
if(madura(s)){if(AGRO100.gigante(o))return gigante();var n=colher(i,j);if(n){voar(j,s);pula(j,'#ffd23f');act(4);beep(700,.15);beep(880,.2);toast('Colheu: '+n)}return}
pula(j,'#ffffff');beep(500,.05)}
function el(id,x,y,w,h,fn){S.els.push({id:id,x:x,y:y,w:w,h:h,fn:fn})}
function quadro(x,y,w,h,c,f){box(x,y,w,h,'#0b0f18');box(x+3,y+3,w-6,h-6,c);box(x+8,y+8,w-16,h-16,f);/* cantos recortados */[[x,y],[x+w-8,y],[x,y+h-8],[x+w-8,y+h-8]].forEach(function(p){box(p[0],p[1],8,8,'#0b0f18')})}
function botao(id,t,x,y,w,on,fn,ic){el(id,x,y,w,84,fn);var f=S.f===id;quadro(x,y,w,84,f?'#ffd23f':on?'#c9a86a':'#4a4436',f?'#ffd23f':on?'#2f4a35':'#1b2231');if(ic)icon(ic,x+18,y+14,56);texto(t,x+w/2+(ic?30:0),y+54,32,f?'#161616':on?'#fff4d6':'#8b8f9a','center',w-(ic?110:40))}
function barra(x,y,w,h,f,c){box(x,y,w,h,'#05080f');box(x+3,y+3,w-6,h-6,'#2a3448');if(f>0)box(x+3,y+3,Math.max(4,(w-6)*f),h-6,c)}
function desenhaPlanta(s,cx,base,k){var st=etapa(s),n=(st>1?st<4?'jc_':'c_':'')+(st>1?PLANTA85[CROPS[s.c][0]]:'c_seedling'),r=ATLAS85[n];if(!r||!ATLAS.width)return;
var alt=(st===0?30:st===1?40+s.g*80:st===4?140:60+s.g*68)*k,e=Math.min(alt/r[3],150*k/r[2]),w=r[2]*e,h=r[3]*e,q=Math.sin(Date.now()/600+cx)*3*k;X.drawImage(ATLAS,r[0],r[1],r[2],r[3]*.55|0,cx-w/2+q,base-h,w,(r[3]*.55|0)*e);X.drawImage(ATLAS,r[0],r[1]+(r[3]*.55|0),r[2],r[3]-(r[3]*.55|0),cx-w/2,base-h+(r[3]*.55|0)*e,w,(r[3]-(r[3]*.55|0))*e);if(st===3)AGRO100.flores(cx+q,base-h,w,h,3.2*k,s.c);
if(s.a)AGRO100.graos(cx,base,5*k,s.a)}
function cor(s){return !s?'#6d5a3c':madura(s)?'#ffd23f':seca(s)?'#e0813c':'#7fb45a'}
function slot(j){var s=v()[j],x=GX+j%3*PASSO,y=GY+(j/3|0)*PASSO,f=S.f==='c'+j,alvo=S.esc===j,z=S.esc_[j]||0,agoraT=Date.now();el('c'+j,x,y,LS,LS,function(){tocar(j)});
z+=((f||alvo?1:0)-z)*.25;S.esc_[j]=z;var p=S.pop[j],k=p?(agoraT-p[0])/320:1,e=1+z*.025+(k<1?Math.sin(k*Math.PI)*.07:0);
X.save();X.translate(x+LS/2,y+LS/2);X.scale(e,e);X.translate(-x-LS/2,-y-LS/2);
var on=f||alvo,puls=madura(s)?.5+Math.sin(agoraT/260)*.5:0;if(on)box(x-7,y-7,LS+14,LS+14,alvo?'#9dff9a':'#fff3b0');if(puls)box(x-4,y-4,LS+8,LS+8,'rgba(255,210,63,'+(.25+puls*.5)+')');
quadro(x,y,LS,LS,cor(s),s?'#1d2a2a':'#171d2b');
var molha=s&&s.w>0||(wet()&&!o.e),r=ATLAS85[molha?'solo_m':'solo'];if(r&&ATLAS.width){X.globalAlpha=s?1:.45;X.drawImage(ATLAS,r[0],r[1]+r[3]*.35,r[2],r[3]*.45,x+22,y+128,LS-44,48);X.globalAlpha=1}
texto(j+1,x+24,y+44,28,'#c8d2e6');if(s&&madura(s))AGRO100.estrelas(AGRO100.qualidade(o,s),x+LS-24,y+40,22,'right');
if(!s){texto('+',x+LS/2,y+122,92,alvo?'#9dff9a':'#c9a86a','center');texto(alvo?'Escolha a semente':'Vazio',x+LS/2,y+222,alvo?27:32,alvo?'#9dff9a':'#c8d2e6','center',LS-24)}
else{desenhaPlanta(s,x+LS/2,y+158,1);if(!madura(s)){X.globalAlpha=s.w>0?1:.35;icon('sede',x+LS-58,y+16,40);X.globalAlpha=1}
texto(CROPS[s.c][1],x+LS/2,y+204,30,'#fff4d6','center',LS-28);if(madura(s))texto('Colher!',x+LS/2,y+237,30,'#ffd23f','center');else{barra(x+18,y+214,LS-36,24,s.g,seca(s)?'#e0813c':'#8ac850');texto(Math.floor(s.g*100)+'%',x+LS/2,y+234,22,'#fff','center')}}
if(k<1&&p){X.globalAlpha=(1-k)*.5;box(x+8,y+8,LS-16,LS-16,p[1]);X.globalAlpha=1}X.restore()}
/* painel da direita: lista de sementes ou detalhes do slot */
function lista(x,y,w){var l=sementes(),pgs=Math.ceil(l.length/15);/* as que crescem bem agora vêm primeiro; 15 por página */l.sort(function(a,b){return ritmo(o,b.c)-ritmo(o,a.c)||a.c-b.c});S.pg=pgs>1?(S.pg||0)%pgs:0;S.pgs=pgs;l=l.slice(S.pg*15,S.pg*15+15);var c=l.length>8?3:2,lw=(w-(c-1)*14)/c,lh=c===3?114:146;texto('Semente para o slot '+(S.esc+1),x,y+36,38,'#ffd23f',null,w);
l.forEach(function(s,n){var a=x+n%c*(lw+14),b=y+60+(n/c|0)*(lh+12),f=S.f==='m'+s.c,r=ritmo(o,s.c);el('m'+s.c,a,b,lw,lh,function(){semear(s.c)});
quadro(a,b,lw,lh,f?'#ffd23f':'#c9a86a',f?'#3d4a2c':'#1f2940');var t=lh-24,tx=a+t+24,tw=lw-t-38;icon(s.id,a+12,b+12,t);texto(s.nome,tx,b+(c===3?48:52),c===3?26:34,'#fff4d6',null,tw);texto('x'+s.n,tx,b+(c===3?88:92),c===3?30:34,'#ffd23f');
if(c===2)texto((r>=1?'Boa estação':r>0?'Cresce devagar':AGRO100.soEstufa(s.c)?'Só em estufa':'Não cresce agora')+' · '+tempo(CROPS[s.c][2]),tx,b+124,24,r>=1?'#8fe07a':r>0?'#ffc46a':'#ff8a7a',null,tw);else box(a+lw-34,b+70,16,16,r>=1?'#8fe07a':r>0?'#ffc46a':'#ff8a7a')})}
function detalhe(x,y,w){var s=v()[S.j];if(AGRO100.gigante(o)){texto('Colheita gigante!',x,y+60,50,'#ffd23f',null,w);texto('As nove plantas se uniram em uma só.',x,y+112,30,'#fff4d6',null,w);return}texto('Slot '+(S.j+1),x,y+36,32,'#c8d2e6');
if(!s){texto('Vazio',x,y+84,44,'#fff4d6');texto(sementes().length?'Toque no slot para escolher uma semente.':'Você não tem sementes.',x,y+132,28,'#c8d2e6',null,w);if(!sementes().length)texto('Procure nos arbustos ou troque com comerciantes.',x,y+170,28,'#c8d2e6',null,w)}
else{var c=CROPS[s.c],r=ritmo(o,s.c),st=etapa(s);quadro(x+w-176,y,176,176,cor(s),'#1d2a2a');desenhaPlanta(s,x+w-88,y+158,1);
texto(c[1],x,y+84,46,'#ffd23f',null,w-190);texto(ETAPA[st],x,y+126,32,st===4?'#ffd23f':'#9fe08a',null,w-190);
[0,1,2,3,4].forEach(function(n){var q=(w-48)/5;box(x+n*(q+12),y+192,q,20,'#05080f');box(x+n*(q+12)+3,y+195,q-6,14,n<=st?st===4?'#ffd23f':'#8ac850':'#2a3448')});
var ql=AGRO100.qualidade(o,s);texto((st<4?'Qualidade prevista: ':'Qualidade: ')+AGRO100.QUAL[ql][0]+(s.a?'   ·   '+IT[AGRO100.ADUBO[s.a]]:''),x,y+340,28,AGRO100.QUAL[ql][1],null,w);
if(st<4){texto(wet()&&!o.e&&s.w<1440?'A chuva está regando':seca(s)?'Sem água: parou de crescer':'Água para '+tempo(s.w),x,y+256,30,seca(s)?'#ffa05c':'#8fd0ff',null,w);texto(r?'Falta '+tempo((1-s.g)*c[2]/passo(o,s))+' com a terra molhada':AGRO100.soEstufa(s.c)?'Só cresce em estufa':'Não cresce em: '+SEASONS[season()],x,y+298,28,r?'#c8d2e6':'#ff8a7a',null,w)}else texto('Toque no slot para colher.',x,y+256,30,'#fff4d6')}}
S.draw=function(){if(S.t!==G.time){grow();S.t=G.time}S.els=[];var k=Math.min(1,(Date.now()-S.t0)/180),l=v(),p=plantas(W.o[i]),c=prontas().length,q=quer(),rg=count('regador');
X.save();X.imageSmoothingEnabled=false;X.globalAlpha=k;box(0,0,1920,1080,'rgba(4,8,14,.62)');X.translate(0,(1-k)*40);
box(96,40,1728,1000,'rgba(8,13,22,.9)');X.strokeStyle='#6d5a3c';X.lineWidth=6;X.strokeRect(99,43,1722,994);X.strokeStyle='#c9a86a';X.lineWidth=2;X.strokeRect(109,53,1702,974);[[90,34],[1798,34],[90,1014],[1798,1014]].forEach(function(a){box(a[0],a[1],32,32,'#3b2414');box(a[0]+5,a[1]+5,22,22,'#c9a86a');box(a[0]+11,a[1]+11,10,10,'#3b2414')});
texto(o.e?'Estufa'+((o.n||1)>1?' nível '+o.n:''):'Canteiro',150,124,(o.n||1)>1?42:56,'#ffd23f');texto(SEASONS[season()]+'  ·  '+p.length+'/'+COVAS+' plantas'+(c?'  ·  '+c+(c>1?' prontas':' pronta'):''),(o.n||1)>1?470:o.e?370:420,122,(o.n||1)>1?28:32,'#c8d2e6',null,o.e?690:null);box(150,152,1620,3,'#6d5a3c');if(o.e&&!P.cv&&(o.n||1)<3)botao('up','Melhorar estufa',1180,66,410,AGRO100.podeMelhorar(o),function(){AGRO100.melhorar(i);o=W.o[i]},'vidro');
el('x',1610,70,160,70,close_);var fx=S.f==='x';quadro(1610,70,160,70,fx?'#ffd23f':'#c9a86a',fx?'#ffd23f':'#5a2620');texto('Fechar',1690,116,32,fx?'#161616':'#fff4d6','center');
var ord=TODOS.filter(function(j){return S.f!=='c'+j&&S.esc!==j}).concat(TODOS.filter(function(j){return S.f==='c'+j||S.esc===j}));ord.forEach(slot);
var x=984,y=196,w=786;box(x-22,186,2,800,'#6d5a3c');
if(S.adu){AGRO100.lista(S,o,i,x,y,w,el,quadro,pula);botao('v','Voltar',x,892,w,true,function(){S.adu=0;S.f='ad'})}
else if(S.esc!=null){lista(x,y,w);var mp=S.pgs>1;botao('v','Voltar',x,892,mp?w/2-8:w,true,function(){S.f='c'+S.esc;S.esc=null});if(mp)botao('pg','Mais sementes '+(S.pg+1)+'/'+S.pgs,x+w/2+8,892,w/2-8,true,function(){S.pg++})}
else{detalhe(x,y,w);var s=l[S.j],pr=podeRegar(s),foice=c&&count('foice');
texto(rg?'Regador: '+(P.rega||0)+'/'+REGA85:'Sem regador',x,y+388,30,rg&&P.rega>0?'#8fd0ff':'#ffa05c');if(rg)barra(x+w-380,y+364,380,28,(P.rega||0)/REGA85,'#4db4f5');
botao('r1','Regar o slot '+(S.j+1),x,620,w,rg&&pr,function(){if(!s)return toast('Slot vazio');if(!pr)return toast(madura(s)?'Pronta: não precisa de água':'Terra ainda molhada');aguar([S.j])},'sede');
botao('rt',q.length?'Regar todas ('+q.length+')':p.length?'Nenhuma precisa de água':'Nada plantado',x,716,w,rg&&q.length,function(){if(!q.length)return toast('Nenhuma planta precisa de água');aguar(q)},'sede');
if(AGRO100.gigante(o))botao('fo','Colher a planta gigante',x,812,w,true,gigante,'s_'+CROPS[l[0].c][0]);else if(foice)botao('fo','Foice: colher todas ('+c+')',x,812,w,true,ceifar,'foice');
var ab=AGRO100.adubos(),fa=AGRO100.semAdubo(l);botao('ad',!ab?'Sem adubo: faça na composteira':fa.length?'Adubar':p.length?'Tudo adubado':'Adubo: plante primeiro',x,908,w,ab&&fa.length,function(){if(!ab)return toast('Construa uma composteira na Oficina, aba Fazenda');if(!fa.length)return toast(p.length?'Todas já têm adubo':'Plante primeiro');S.adu=1;S.f='a0'},'adubo100')}
S.voa=AGRO100.voar(S.voa);
X.restore();if(!S.els.some(function(e){return e.id===S.f}))S.f=S.esc!=null||S.adu?'v':'c'+S.j};
S.key=function(k){if(!S.els.length)S.draw();var c=S.els.filter(function(e){return e.id===S.f})[0];if(!c)c=S.els[0];
if(k==='a'){c.fn();if(UI===S)S.draw();return}
if(k==='back'&&S.adu){S.adu=0;S.f='ad';return S.draw()}if(k==='back'&&S.esc!=null){S.f='c'+S.esc;S.esc=null;return S.draw()}if(k==='back'||k==='y'||k==='start')return close_();if(k==='x')return aguar(quer());
var d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];if(!d)return;var b=null,bs=1e9;
S.els.forEach(function(e){var dx=e.x+e.w/2-c.x-c.w/2,dy=e.y+e.h/2-c.y-c.h/2,p=dx*d[0]+dy*d[1],q=Math.abs(dx*d[1])+Math.abs(dy*d[0]);if(d[0]){q=Math.max(0,Math.max(e.y-c.y-c.h,c.y-e.y-e.h))+q*.2}else if(Math.min(e.x+e.w,c.x+c.w)-Math.max(e.x,c.x)<=0)return;if(p>8&&p+q*2.5<bs){bs=p+q*2.5;b=e}});
if(b){S.f=b.id;if(/^c\d/.test(b.id)&&S.esc==null)S.j=+b.id.slice(1);beep(330,.03);S.draw()}};
grow();var c=prontas(),e=vazio(0);S.j=c.length?c[0]:e>=0?e:0;S.f=P.eq==='regador'&&P.rega>0&&quer().length?'rt':'c'+S.j;UI=S;beep(420,.06)}
window.CANTEIRO92=interfaceCanteiro;

/* ----- tocar ou clicar no canteiro do mundo (no celular, também na área da alavanca, se for só um toque) ----- */
window.cam92=function(){return cam||{x:0,y:0}};
var ini=null,tela=document.getElementById('c');
addEventListener('pointerdown',function(e){ini=!UI&&G.playing&&!mapOpen&&(e.target===tela||e.target.id==='alav')?{id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now()}:null},true);
addEventListener('pointerup',function(e){var a=ini;ini=null;if(!a||a.id!==e.pointerId||UI||!G.playing||mapOpen||!livre()||P.hp<=0||Date.now()-a.t>400||Math.hypot(e.clientX-a.x,e.clientY-a.y)>14)return;
var r=tela.getBoundingClientRect(),s=Math.min(r.width/1920,r.height/1080),x=(e.clientX-r.left-(r.width-1920*s)/2)/s,y=(e.clientY-r.top-(r.height-1080*s)/2)/s,z=CFG.zoom||1.25,cam=P.cv?{x:P.x-960/z,y:P.y-540/z}:window.cam92();if(x<0||y<0||x>1920||y>=900)return;
var i=Math.floor((cam.y+y/z)/T)*N+Math.floor((cam.x+x/z)/T),o=W.o[i];if(!(o&&o.p)&&W.o[i+N]&&W.o[i+N].e&&W.o[i+N].p){i+=N;o=W.o[i]}
if(o&&o.p){if(Math.hypot((i%N+.5)*T-P.x,((i/N|0)+.5)*T-P.y)>T*2)return toast('Chegue mais perto');return interfaceCanteiro(i)}
if(preparando()&&i===lado())abrirTerra(i)},true);
})();
