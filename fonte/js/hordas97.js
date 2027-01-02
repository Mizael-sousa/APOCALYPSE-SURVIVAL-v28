/* ===== v97: hordas noturnas =====
   A cada 3 dias uma horda ataca a vila em ondas, às 20h. O aviso sai de manhã, com o lado do ataque.
   As criaturas da horda têm motor próprio (campo de distância até o armazém), quebram defesas no caminho,
   saqueiam o armazém e fogem com a carga. Defesas: paliçada, estrepes, braseiro e torre, com três níveis.
   Estado salvo em P.h97: nv nível, prox dia do ataque, lado 0 a 7, at ataque em curso (onda e perdas), v vitórias, off desligada. */
(function(){
/* ---------- criaturas ---------- */
/* nome, peso na ameaça, nível em que aparece, golpe em construções */
var C={zumbi:['Zumbi',1,1,9],goblin:['Goblin',1,1,7],rapido:['Zumbi veloz',1.3,1,6],esqueleto:['Esqueleto',1.8,2,10],guerreiro:['Esqueleto guerreiro',2.5,3,16],noturno:['Noturno',2.6,4,14],orc:['Orc',3,4,24],bomba:['Goblin-bomba',2,5,110],golem:['Golem',5,7,40],bruto97:['Brutamontes',7,2,45]};
KIND.bruto97=[240,52,18];
/* o brutamontes é o orc do jogo, maior e com armadura escurecida */
var fr=frame;frame=function(k,a,d,f,x,y){if(k!=='bruto97')return fr(k,a,d,f,x,y);X.save();X.translate(x,y+22);X.scale(1.55,1.55);X.translate(-x,-y-22);fr('orc',a,d,f,x,y);X.restore()};
/* ---------- defesas ---------- */
var D={palicada97:{n:'Paliçada',c:{madeira:5},v:[200,380,620],s:1,t:'Barra a horda. Os espinhos ferem quem bate nela.',m:[{ferro:2,madeira:4},{ferro:3,pedra:6,medalha97:1}]},
estrepe97:{n:'Estrepes',c:{madeira:3},v:[90,170,260],t:'Estacas no chão: ferem as criaturas que passam. Você passa sem se ferir.',m:[{ferro:1,madeira:2},{ferro:2,medalha97:1}]},
braseiro97:{n:'Braseiro',c:{pedra:5,madeira:4},v:[130,220,320],s:1,t:'Ilumina a noite e deixa lentas as criaturas por perto.',m:[{pedra:5,ferro:1},{ferro:3,medalha97:1}]},
torre97:{n:'Torre de vigia',c:{madeira:12,pedra:8,ferro:3},v:[260,440,700],s:1,t:'Atira flechas sozinha em criaturas até 6 passos.',m:[{madeira:8,ferro:4},{pedra:10,ferro:6,medalha97:1}]},
estandarte97:{n:'Estandarte da vitória',c:{madeira:3,tecido:2,medalha97:1},t:'Bandeira da vila. Quem defende a vila perto dela recupera vida.'}};
/* construções comuns que a horda também pode quebrar */
var VIDA={cerca:60,portao:110,porta:90,parede:130,paredep:280,janela:70,janelap:190,/* v101 */cpedra101:170,cferro101:150,csebe101:80,gferro101:190};
var ALC=[390,440,500],DANO=[13,18,25];
IT.medalha97='Medalha da vila';CAT.medalha97=1;DESC.medalha97='Prêmio por vencer uma horda. Melhora defesas ao nível 3 e faz o estandarte.';
Object.keys(D).forEach(function(k){BUILD[k]=[D[k].n,D[k].c];if(D[k].s)SOLID[k]=1;BLOCOS85[k]=1;if(D[k].m)USO[k]=8});SOLID.estandarte97=1;
TABS.splice(3,0,['Defesa',Object.keys(D)]);
var inf=window.INFO;window.INFO=function(k){return D[k]?D[k].t:inf(k)};
function vidaMax(o){return D[o.t]&&D[o.t].v?D[o.t].v[(o.n||1)-1]:VIDA[o.sk]||VIDA[o.t]||0}
function quebravel(i){var o=W.o[i];return !!(o&&W.diff[i]===o&&SOLID[o.t]&&!o.open&&vidaMax(o))}

/* ---------- estado ---------- */
var L=[],FL=null,FLV=-1,FLT=0,SAI=null,DEF=[],defT=0,esp=0,RAST=0,pausa=0,quebrouT=0,golpeT=0;
var LADO=['leste','sudeste','sul','sudoeste','oeste','noroeste','norte','nordeste'];
function H(){if(!P.h97)P.h97={nv:1,prox:Math.max(3,day()+2),lado:Math.random()*8|0,v:0,av:0};return P.h97}
function centro(){var p=P.vila85&&P.vila85.praca;return p?[p[0]+5,p[1]+4]:[48,50]}
function px(i){return[(i%N+.5)*T,((i/N|0)+.5)*T]}
function longe(){var c=centro();return Math.hypot(P.x/T-c[0],P.y/T-c[1])>40}
function inicio(h){return h.prox*1440+1200}
function fimNoite(h){return(h.prox+1)*1440+360}
function hoje(){var h=H();return !h.off&&G.time>=h.prox*1440&&G.time<fimNoite(h)}
function ondas(nv){return Math.min(5,2+(nv>>1))}
/* mesma lista para prever no painel e para criar: depende só do dia, do nível e da onda */
function grupo(h,o){var r=rng(h.prox*977+h.nv*31+o*7+3),b=3.2+h.nv*1.5+o*(1.2+h.nv*.25),l=[],n=ondas(h.nv);
if(o===n-1&&h.nv>=2){l.push('bruto97');b-=4;if(h.nv>=8){l.push('bruto97');b-=5}}
var ks=Object.keys(C).filter(function(k){return k!=='bruto97'&&C[k][2]<=h.nv});
while(b>0&&l.length<14){var k=ks[Math.min(ks.length-1,Math.pow(r(),.8)*ks.length|0)];l.push(k);b-=C[k][1]}return l}
function peso(l){return l.reduce(function(s,k){return s+C[k][1]},0)}
function ameaca(h,de){var s=0;for(var o=de||0;o<ondas(h.nv);o++)s+=peso(grupo(h,o));return s*(1+.06*(h.nv-1))}
function ladoDa(h,o){return h.nv>=4&&o%2?(h.lado+3)%8:h.lado}
function listar(){DEF=[];if(P.cv)return;var c=centro();for(var i in W.diff){var o=W.diff[i];if(o&&vidaMax(o)&&W.o[i]===o&&Math.hypot(i%N-c[0],(i/N|0)-c[1])<34)DEF.push(+i)}}
function guardas(){return P.vila95?P.vila95.s.concat(P.npc).filter(function(a){return a.role==='guarda'&&(a.sob?a.vila:a.home)&&a.fed>=day()-1}).length:0}
function feras(){return P.an.filter(function(a){return a.dom&&(a.k==='lobo'||a.k==='javali')&&!a.seg}).length}
function forca(){var s=guardas()*6+feras()*4,q={cerca:.1,portao:.2,parede:.25,paredep:.4,porta:.1,janela:.1,janelap:.2,palicada97:.7,estrepe97:.9,braseiro97:1.2,torre97:5};DEF.forEach(function(i){var o=W.o[i];if(o)s+=(q[o.t]||0)*(1+.5*((o.n||1)-1))*(1-(o.v||0)/vidaMax(o))});return s}

/* ---------- campo de distância (Dijkstra com baldes): construção do jogador custa mais do que dar a volta ---------- */
function campo(alvo){var F=new Int32Array(N*N).fill(1e9),B=[[alvo]],feito=0;F[alvo]=0;
for(var c=0;c<B.length&&c<900;c++){var b=B[c];if(!b)continue;for(var k=0;k<b.length;k++){var i=b[k];if(F[i]!==c)continue;
for(var n=0;n<4;n++){var j=i+[1,-1,N,-N][n];if(j<0||j>=N*N||n<2&&(j/N|0)!==(i/N|0))continue;var w=passa(j)?1:quebravel(j)?6+(vidaMax(W.o[j])-(W.o[j].v||0))/45|0:0;
if(w&&c+w<F[j]){F[j]=c+w;(B[c+w]=B[c+w]||[]).push(j)}}}B[c]=null}
return F}
function armazem(){var a=P.vila95&&P.vila95.arm;if(a!=null&&W.o[a])return a;var c=centro();return c[1]*N+c[0]}
function caminho(dt){FLT-=dt;if(!FL||FLV!==MAPA_V&&FLT<0||FLT<-6){FL=campo(armazem());FLV=MAPA_V;FLT=1.5}return FL}
function entrada(lado){var f=FL||campo(armazem()),c=centro(),l=[];for(var n=0;n<90;n++){var g=lado*.7854+(Math.random()-.5)*.9,d=17+Math.random()*7,x=c[0]+Math.cos(g)*d|0,y=c[1]+Math.sin(g)*d|0,i=y*N+x;
if(x<2||y<2||x>N-3||y>N-3||f[i]>1e8||!passa(i)||preso((x+.5)*T,(y+.5)*T)||inside({x:(x+.5)*T,y:(y+.5)*T})||Math.hypot(x+.5-P.x/T,y+.5-P.y/T)<12)continue;l.push(i)}return l}

/* ---------- avisos ---------- */
function berrante(){[0,700,1400].forEach(function(t){setTimeout(function(){beep(98,.62,'sawtooth',.1);beep(147,.62,'triangle',.09)},t)})}
function sino(){[0,330,660,990].forEach(function(t){setTimeout(function(){beep(880,.3,'triangle',.09);beep(1320,.22,'sine',.05)},t)})}
function marcar(h){/* escolhe um lado por onde dá para chegar */FL=null;caminho(0);for(var n=0;n<8;n++){if(entrada(h.lado).length>6)return;h.lado=(h.lado+1)%8}}
function avisa(h){var t=G.time-h.prox*1440,a=h.av||0;
if(a<1&&t>=480){h.av=1;marcar(h);toast('Rastros perto da vila: uma horda ataca hoje às 20h');toast('Ela vem do '+LADO[h.lado]+'. Veja em Menu > Comunidade > Defesa');beep(140,.5,'sawtooth',.08);saveGame()}
else if(a<2&&t>=1080){h.av=2;sino();toast('O sino da vila tocou: 2 horas para o ataque, pelo '+LADO[h.lado])}
else if(a<3&&t>=1170){h.av=3;sino();toast('A horda está chegando! Prepare-se')}}

/* ---------- ondas ---------- */
function nascer(h,lista,lado){var l=entrada(lado);for(var n=1;n<8&&l.length<4;n++)l=entrada((lado+n)%8);if(!l.length)return false;
/* um grupo junto: nasce em volta do primeiro ponto */
var b=l[0],m=1+.06*(h.nv-1);l.sort(function(p,q){return Math.hypot(p%N-b%N,(p/N|0)-(b/N|0))-Math.hypot(q%N-b%N,(q/N|0)-(b/N|0))});SAI=null;esp=b;
lista.forEach(function(k,n){var p=px(l[n%l.length]),v=Math.round(KIND[k][0]*m);L.push({x:p[0]+(n%3-1)*9,y:p[1]+(n%2)*9,k:k,hp:v,max:v,c:1,w:n,h97:1,vel:.92+Math.random()*.2,t:0})});return true}
function comecaOnda(h){var a=h.at,o=a.o,n=ondas(h.nv),l=ladoDa(h,o);if(!nascer(h,grupo(h,o),l))return false;a.t=0;berrante();toast((o===n-1?'Última onda':'Onda '+(o+1)+' de '+n)+': vem do '+LADO[l]);a.vivos=L.length;if(o===n-1&&h.nv>=2)toast('Um brutamontes lidera a horda!');return true}
function limite(){return Math.ceil(total(P.vila95&&P.vila95.est||{})*.4)}
function comecar(h){h.at={o:0,t:0,perdeu:{},quebrou:0,ab:0,lim:limite()};caminho(0);if(!comecaOnda(h))h.at=null}
function proxima(h){h.prox=Math.max(h.prox,day()-(G.time%1440<360?1:0))+3;h.lado=Math.random()*8|0;h.av=0;h.at=null;L=[];FL=null;listar()}
function total(c){var s=0;for(var k in c)s+=c[k];return s}
function nomes(c){return Object.keys(c).map(function(k){return c[k]+' '+IT[k]}).join(', ')}
/* fim com o jogador presente ou depois de uma noite sem ele */
function fim(h,ven,semVoce){var a=h.at||{perdeu:{},quebrou:0,ab:0},r=total(a.perdeu),est=!ven||(a.fug||0)>a.ab?0:r?1:a.quebrou?2:3,nv=h.nv,p={};
if(est){h.v++;if(est>1)h.nv++;var f=semVoce?.5:est===1?.6:1;
p={madeira:6+2*nv,pedra:5+2*nv,ferro:1+nv,sucata:2+nv,medalha97:est===3?2:1};if(nv>=3)p.componentes=1+(nv/3|0);if(nv>=4)p.cristal=1+(nv/3|0);if(est===3)p.curativo=2;for(var k in p)if(k!=='medalha97')p[k]=Math.min(30,Math.max(1,Math.round(p[k]*f)));
for(k in p)recebe(k,p[k])}
P.stats.hordas=h.v;proxima(h);saveGame();if(est)[523,659,784,1046].forEach(function(f,n){setTimeout(function(){beep(f,.28,'triangle',.1)},n*150)});else beep(110,.8,'sawtooth',.1);
relatorio(est,nv,p,a,semVoce)}
function relatorio(est,nv,p,a,sem){var ks=Object.keys(p),S={cheia:1,f:'ok',els:[],back:close_};
S.draw=function(){S.els=[];box(0,0,1920,1080,'rgba(6,10,18,.72)');panel(410,120,1100,840);
texto(est===3?'Defesa perfeita!':est?'A vila resistiu!':'A vila foi saqueada',960,222,62,est?'#ffd23f':'#ff8a7a','center',1000);
for(var n=0;n<3;n++)estrela(840+n*120,300,42,n<est);
texto('Horda de nível '+nv+(sem?' (você estava longe)':''),960,396,32,'#cfe0f5','center',1000);
var l=[];if(total(a.perdeu))l.push('Levaram: '+nomes(a.perdeu));else if(est)l.push('Nada foi roubado do armazém.');if(a.quebrou)l.push('Construções quebradas: '+a.quebrou);if(!est)l.push('Reforce as defesas e escolha guardas. O nível não aumenta.');else if(est>1)l.push('A próxima horda será mais forte: nível '+(nv+1)+'.');
var y=450;l.forEach(function(t){quebra(t,28,980).slice(0,3).forEach(function(q){text(q,960,y,28,'#fff4d6','center');y+=38})});
if(ks.length){var w=118,x0=960-ks.length*w/2;text('Recompensas',960,y+36,32,'#8fe07a','center');ks.forEach(function(k,n){box(x0+n*w+4,y+60,w-8,128,'#0b0f18');box(x0+n*w+7,y+63,w-14,122,'#25324a');icon(k,x0+n*w+27,y+70,64);texto('+'+p[k],x0+n*w+w/2,y+174,30,'#fff','center')})}
S.els.push({id:'ok',x:760,y:830,w:400,h:100});box(760,830,400,100,'#0b0f18');box(764,834,392,92,'#ffd23f');texto('Continuar',960,892,40,'#161616','center')};
S.key=function(k){if(k==='a'||k==='back'||k==='start')close_()};UI=S}
function estrela(x,y,r,on){X.beginPath();for(var n=0;n<10;n++){var g=-1.5708+n*.6283,q=n%2?r*.45:r;X.lineTo(x+Math.cos(g)*q,y+Math.sin(g)*q)}X.closePath();X.fillStyle=on?'#ffd23f':'#2b3550';X.fill();X.lineWidth=5;X.strokeStyle='#0b0f18';X.stroke()}
/* a noite passou sem o jogador lutar até o fim: as defesas decidem */
function semJogador(h){var d=L.reduce(function(s,e){return s+C[e.k][1]*e.hp/e.max},0),a=h.at;if(!P.cv)listar();var t=d+ameaca(h,a?a.o+1:0),f=forca();a=h.at=a||{o:0,perdeu:{},quebrou:0,ab:0,lim:limite()};
var ven=f>=t*.85;if(f<t){var q=Math.round((t-f)*(ven?1:1.6));while(q-->0&&a.lim-->0&&furta(a.perdeu,1));}a.fug=0;
fim(h,ven,true)}
function furta(c,n){var e=P.vila95&&P.vila95.est,ks=e?Object.keys(e).filter(function(k){return e[k]>0}):[];if(!ks.length)return 0;var k=ks[Math.random()*ks.length|0];n=Math.min(n,e[k]);e[k]-=n;c[k]=(c[k]||0)+n;return n}

/* ---------- movimento e golpes ---------- */
function poeira(x,y,c){if(CFG.part)for(var n=0;n<6;n++)parts.push({x:x+Math.random()*30-15,y:y,vx:Math.random()*140-70,vy:-50-Math.random()*90,l:.4,c:c})}
function ferir(e,d){e.hp-=d;burst(e.x,e.y,'#8b2')}
function quebrar(i,e){var o=W.o[i],p=px(i),m=vidaMax(o),h=H();e.c=1.2;e.ax=p[0];e.ay=p[1];o.v=(o.v||0)+C[e.k][3]*(1+.05*(h.nv-1));o.h97=clock;poeira(p[0],p[1],/pedra|paredep|janelap|braseiro/.test(o.t)?'#9aa0a6':'#a8713f');
if(Math.hypot(p[0]-P.x,p[1]-P.y)<700&&clock-golpeT>.12){golpeT=clock;beep(95,.12,'square',.06)}
if(o.t==='palicada97'&&e.k!=='bomba')ferir(e,4+3*(o.n||1));
if(o.v>=m){var nome=BUILD[o.t][0];setObj(i,null);FLT=-1;if(h.at)h.at.quebrou++;burst(p[0],p[1],'#c9a86a');beep(70,.35,'sawtooth',.1);if(clock-quebrouT>2.5){quebrouT=clock;toast(nome+': a horda quebrou!')}}}
function estoura(e){e.hp=0;e.estourou=1;burst(e.x,e.y,'#ffb020');burst(e.x,e.y,'#ff6a20');beep(70,.4,'sawtooth');if(!P.cv&&Math.hypot(P.x-e.x,P.y-e.y)<90)P.hp-=16;for(var b=-1;b<=1;b++)for(var a=-1;a<=1;a++){var i=tileOf(e)+b*N+a;if(quebravel(i))quebrar(i,e)}}
/* segue o campo; devolve o bloco à frente quando há construção para quebrar */
function segue(e,F,v,dt){var t=tileOf(e),m=F[t],j=-1;for(var n=0;n<4;n++){var k=t+[1,-1,N,-N][n];if(k>=0&&k<N*N&&F[k]<m){m=F[k];j=k}}if(j<0)return F[t]<1e9?-1:-3;
var p=px(j),dx=p[0]-e.x,dy=p[1]-e.y,d=Math.hypot(dx,dy)||1;if(quebravel(j)&&!passa(j)){if(d<66)return j;}
else if(!passa(j))return -1;/* o próprio alvo */
if(e.solta>clock){e.x+=dx/d*v*dt;e.y+=dy/d*v*dt;return -2}
var ox=e.x,oy=e.y;moveBody(e,dx/d*v*dt,dy/d*v*dt);
if(Math.hypot(e.x-ox,e.y-oy)<v*dt*.25){if((e.par=(e.par||0)+dt)>.5){e.par=0;/* preso numa quina: desliza até o centro do próximo bloco livre */if(passa(j))e.solta=clock+Math.min(1.4,d/v)}}else e.par=0;return -2}
/* caminho reto livre até o jogador; com parede no meio a criatura segue o campo e quebra ou dá a volta */
function aVista(e,d){for(var q=30;q<d-20;q+=26){var x=e.x+(P.x-e.x)*q/d,y=e.y+(P.y-e.y)*q/d;if(!passa((y/T|0)*N+(x/T|0)))return false}return true}
function agir(e,dt,F,h){var K=KIND[e.k],br=0;e.c-=dt;e.t+=dt;if(e.c<.6)e.ax=null;
var o=W.o[tileOf(e)];if(o&&o.t==='estrepe97'&&!(e.furo>clock)){e.furo=clock+.7;ferir(e,8+6*(o.n||1));o.v=(o.v||0)+5;if(o.v>=vidaMax(o)){setObj(tileOf(e),null);}}
BRA.forEach(function(b){if(Math.hypot(b[0]-e.x,b[1]-e.y)<b[2])br=1});var v=K[1]*e.vel*(br?.55:1)*1.1;
if(e.leva){/* com a carga: volta por onde veio */if(!SAI)SAI=campo(esp);e.fuga+=dt;var r=segue(e,SAI,Math.max(70,v*1.1),dt);if(r>=0&&e.c<0)quebrar(r,e);if(SAI[tileOf(e)]<=1||r===-3||e.fuga>45){e.foi=1;h.at.fug=(h.at.fug||0)+1;for(var k in e.leva)h.at.perdeu[k]=(h.at.perdeu[k]||0)+e.leva[k];if(total(e.leva))toast('Uma criatura fugiu com '+nomes(e.leva))}return}
var dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
if(d<300&&P.hp>0&&!(e.teima>clock)&&!sheltered()&&aVista(e,d)){if(e.k==='bomba'&&d<58)return estoura(e);
if(d>52){var ox=e.x,oy=e.y;moveBody(e,dx/d*v*dt,dy/d*v*dt);if(Math.hypot(e.x-ox,e.y-oy)<v*dt*.3){if((e.par=(e.par||0)+dt)>.5){e.par=0;e.nt=Math.min(4,(e.nt||0)+1);e.teima=clock+2.5*e.nt}}else e.par=0}
else if(e.c<0){e.c=1.2;P.hp-=K[2]*(1+.05*Math.min(12,h.nv-1));levantar();beep(90,.2,'sawtooth');burst(P.x,P.y,'#c33')}return}
var s=segue(e,F,v,dt);if(s>=0){if(e.k==='bomba')return estoura(e);if(e.c<0)quebrar(s,e)}
else if(s===-3){var i=tileOf(e);solta(e);if(tileOf(e)===i&&(e.par=(e.par||0)+dt)>4){var l=entrada(h.lado);if(l.length){var p=px(l[0]);e.x=p[0];e.y=p[1]}e.par=0}}
else if(s===-1){/* chegou ao armazém */if(e.k==='bomba')return estoura(e);if(e.c<0){e.c=1.2;e.saq=(e.saq||0)+1;var q=px(armazem());e.ax=q[0];e.ay=q[1];poeira(q[0],q[1],'#c9a86a');beep(180,.1,'square',.06);if(!h.at.saq){h.at.saq=1;toast('Estão saqueando o armazém! Derrote quem leva a carga')}
if(e.saq>=4){/* leva até 4 coisas; a horda toda leva no máximo 40% do armazém */e.leva={};e.fuga=0;for(var n=0;n<4&&h.at.lim>0&&furta(e.leva,1);n++)h.at.lim--}}}}
function junta(dt){for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++){var a=L[i],b=L[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy),m=a.k==='bruto97'||b.k==='bruto97'?50:34;if(d<m){if(!d){dx=1;d=1}var p=Math.min((m-d)/2,70*dt);moveBody(a,dx/d*p,dy/d*p);moveBody(b,-dx/d*p,-dy/d*p)}}}
var BRA=[];
function morreu(e,h){corpses.push({k:e.k,x:e.x,y:e.y,d:e.d||0,t:0});if(h.at)h.at.ab++;
if(e.leva&&total(e.leva)){var v=P.vila95.est;for(var k in e.leva)v[k]=(v[k]||0)+e.leva[k];if(h.at)h.at.lim+=total(e.leva);toast('Carga recuperada: '+nomes(e.leva))}}
/* torres atiram em qualquer criatura, com ou sem horda */
function torres(dt){DEF.forEach(function(i){var o=W.o[i];if(!o||o.t!=='torre97')return;var t=TIRO[i]=(TIRO[i]||0)-dt;if(t>0)return;var n=(o.n||1)-1,p=px(i),b=null,m=ALC[n];foes.concat(L).forEach(function(e){if(!(e.hp>0))return;var d=Math.hypot(e.x-p[0],e.y-p[1]);if(d<m){m=d;b=e}});
if(!b){TIRO[i]=.25;return}TIRO[i]=1.35-n*.2;MIRA[i]=[Math.atan2(b.y-p[1]+50,b.x-p[0]),clock];GENTE95.flecha(p[0],p[1]-62,b,DANO[n]);if(Math.hypot(p[0]-P.x,p[1]-P.y)<900)beep(640,.06,'triangle',.04)})}
var TIRO={},MIRA={},dono=null,cura=0;
var ue=updateEnemies;updateEnemies=function(dt){
if(!P.npc||!P.vila85||P.cv&&!P.h97)return ue(dt);var h=H();
if(P.cv){ue(dt);if(!h.off&&G.time>=fimNoite(h))semJogador(h);return}
var luta=!!h.at,antes=luta?foes.filter(function(e){return !e.h97}):null;foes=foes.filter(function(e){return !e.h97});ue(dt);
/* durante o ataque não aparecem outras criaturas, só as que já estavam */
if(luta)foes=foes.filter(function(e){return antes.indexOf(e)>=0||e.k==='lobo'&&e.mata});
if((defT-=dt)<0){defT=1;listar();BRA=DEF.filter(function(i){return W.o[i].t==='braseiro97'}).map(function(i){return px(i).concat(150+30*(W.o[i].n||1))});if(luta&&P.hp<100)for(var i in W.diff){var b=W.diff[i];if(b&&b.t==='estandarte97'&&Math.hypot(px(i)[0]-P.x,px(i)[1]-P.y)<260){P.hp=Math.min(100,P.hp+1);break}}}
torres(dt);if(h.off&&!h.at)return;
if(G.time>=fimNoite(h))return semJogador(h);
if(!h.at){if(G.time>=h.prox*1440)avisa(h);if(G.time>=inicio(h)){if(!longe())comecar(h);else if(!h.lo){h.lo=1;toast('A vila está sob ataque! Volte para defender')}}return}
h.lo=0;if(longe()){foes=foes.concat(L);return}
/* jogo carregado no meio do ataque: a onda recomeça */
if(!L.length&&!h.at.fimOnda&&!h.at.vivos0){h.at.vivos0=1;if(!comecaOnda(h))return fim(h,true)}
var F=caminho(dt),a=h.at;a.t+=dt;L.forEach(function(e){if(e.hp>0)agir(e,dt,F,h)});junta(dt);
L=L.filter(function(e){if(e.hp<=0){morreu(e,h);return false}return !e.foi});
var n=ondas(h.nv);if(a.o<n-1){if(!L.length&&!a.fimOnda){a.fimOnda=1;pausa=9;toast('Onda vencida! A próxima chega já');beep(660,.2)}
if(a.fimOnda?(pausa-=dt)<=0:a.t>95&&L.length<6){a.fimOnda=0;a.o++;comecaOnda(h)}}
else if(!L.length)return fim(h,true);
foes=foes.concat(L)};
var sp=startPlay;startPlay=function(){L=[];FL=SAI=null;DEF=[];defT=0;TIRO={};MIRA={};BRA=[];sp();if(P.h97&&P.h97.at){P.h97.at.vivos0=0;P.h97.at.fimOnda=0}};

/* ---------- arte das defesas: telas pequenas, ampliadas 2x como o resto do cenário ---------- */
var ARTE={};function arte(n,w,h,fn){var c=ARTE[n];if(!c){c=ARTE[n]=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');fn(function(x,y,a,b,k){g.fillStyle=k;g.fillRect(x,y,a,b)})}return c}
function por(c,x,y,e){e=e||2;var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,Math.round(x-c.width*e/2),Math.round(y-c.height*e),c.width*e,c.height*e);X.imageSmoothingEnabled=s}
var O_='#24160f',M=['#d09a5e','#a8713f','#7d4f2b','#5a3721'],P_=['#b9bfc4','#8f969c','#656b72','#474c52'],FE=['#dfe6ee','#9aa4b0','#5f6975'];
function toras(r,n,dano){for(var k=0;k<4;k++){var x=k*8,a=[3,0,2,1][k]+(dano&&k%2?7:0);
if(dano&&k%2){r(x,a+2,8,46-a,O_);r(x+1,a,2,3,O_);r(x+5,a+1,2,2,O_);r(x+1,a+3,6,45-a,M[1])}
else{r(x+3,a,2,2,O_);r(x+2,a+2,4,2,O_);r(x+1,a+4,6,2,O_);r(x,a+6,8,42-a,O_);r(x+3,a+2,2,2,n>1?FE[0]:M[0]);r(x+2,a+4,4,3,n>1?FE[1]:M[0]);r(x+1,a+7,6,41-a,M[1])}
r(x+1,a+8,2,39-a,M[0]);r(x+5,a+8,2,39-a,M[2]);r(x+3,14+k*3,1,5,M[2]);r(x+4,30-k*2,1,6,M[2]);r(x+2,38,1,4,M[3])}
[20,36].forEach(function(y){r(0,y-1,32,6,O_);if(n>1){r(0,y,32,4,FE[1]);r(0,y,32,1,FE[0]);r(0,y+3,32,1,FE[2]);for(var q=3;q<32;q+=8)r(q,y+1,2,2,FE[2])}else{r(0,y,32,4,'#c9b07a');for(var c=0;c<32;c+=4)r(c,y,2,2,'#e6d3a2');r(0,y+3,32,1,'#8f7748')}});
if(n>2){r(0,40,32,8,O_);for(var b=0;b<4;b++){r(b*8+1,41,6,6,P_[1]);r(b*8+1,41,6,2,P_[0]);r(b*8+1,46,6,1,P_[2])}}
if(dano){r(9,26,1,8,O_);r(10,30,2,1,O_);r(22,12,1,7,O_);r(21,15,1,1,O_)}}
function pontas(r,n){[[1,15],[12,13],[23,15],[6,28],[18,28]].forEach(function(p){var x=p[0],y=p[1];r(x-1,y-1,10,4,'rgba(20,12,6,.4)');r(x,y-2,8,4,'#4a3520');r(x+1,y-1,6,2,'#6b4d2e');
for(var q=0;q<12;q++){var w=q<5?6:q<9?4:2;r(x+4-w/2,y-1-q,w,1,O_);if(w>2)r(x+5-w/2,y-1-q,w-2,1,q>6&&n>1?FE[1]:M[1]);if(w>2)r(x+5-w/2,y-1-q,1,1,q>6&&n>1?FE[0]:M[0])}r(x+3,y-12,2,3,n>1?FE[0]:'#ead0a0');if(n>2)r(x+1,y-4,6,2,FE[1])})}
function torre(r,n){/* telhado */for(var k=0;k<11;k++){r(21-k*1.8|0,k,k*3.6+3|0,1,O_);if(k)r(22-k*1.8|0,k,k*3.6+1|0,1,k%3===0?'#74362c':k<5?'#c25a42':'#9a4a37')}r(1,11,41,3,O_);r(2,11,39,2,'#74362c');
/* vão do vigia */r(6,14,31,14,'#1a120d');r(6,14,3,16,O_);r(7,14,1,15,M[0]);r(34,14,3,16,O_);r(35,14,1,15,M[1]);
/* parapeito */r(2,26,39,11,O_);for(k=0;k<6;k++){r(3+k*6.3|0,27,5,9,M[1]);r(3+k*6.3|0,27,5,2,M[0]);r(7+k*6.3|0,27,1,9,M[2])}r(1,36,41,4,O_);r(2,37,39,2,M[0]);
if(n>1){r(2,31,39,2,FE[1]);r(2,31,39,1,FE[0])}
/* pernas e travessas */[5,33].forEach(function(x){r(x,40,6,32,O_);r(x+1,40,4,31,M[1]);r(x+1,40,1,31,M[0]);r(x+4,40,1,31,M[3])});for(k=0;k<22;k++){r(11+k,44+k,2,3,O_);r(31-k,44+k,2,3,O_)}for(k=0;k<22;k++){r(11+k,45+k,2,1,M[1]);r(31-k,45+k,2,1,M[0])}
/* escada */r(18,40,8,32,O_);r(19,40,1,31,M[0]);r(24,40,1,31,M[1]);for(k=42;k<72;k+=4)r(20,k,4,2,M[0]);
if(n>2){[3,31].forEach(function(x){r(x,62,10,10,O_);r(x+1,63,8,8,P_[1]);r(x+1,63,8,2,P_[0]);r(x+4,65,1,6,P_[2])})}}
function bacia(r,n){var c=n>1?FE:['#b9bfc4','#7d848b','#4d5359'];/* pés */[[6,16],[14,18],[22,16]].forEach(function(p){r(p[0],p[1],4,13,O_);r(p[0]+1,p[1],2,12,c[2])});
r(3,8,26,10,O_);r(5,17,22,3,O_);r(4,9,24,7,c[1]);r(6,16,20,2,c[2]);r(4,9,24,2,c[0]);r(6,10,20,2,'#ff9a2e');r(9,10,14,1,'#ffd76a');if(n>2){r(14,12,4,4,O_);r(15,13,2,2,'#ffd23f')}}
function mastro(r){r(6,2,4,70,O_);r(7,3,2,68,M[0]);r(8,3,1,68,M[2]);r(5,0,6,4,O_);r(6,1,4,2,'#ffd23f');r(2,68,12,4,O_);r(3,69,10,2,P_[1])}
function desenhaDef(o,x,y){/* x centro, y base do bloco */var t=o.t,n=o.n||1,m=vidaMax(o),f=o.v&&o.v>m*.5?1:0;
if(t==='palicada97'){por(arte('p'+n+f,32,48,function(r){toras(r,n,f)}),x,y)}
else if(t==='estrepe97')por(arte('e'+n,32,32,function(r){pontas(r,n)}),x,y);
else if(t==='braseiro97'){shadow(x,y-4,26);por(arte('b'+n,32,32,function(r){bacia(r,n)}),x,y);atlas('fogo'+((clock*9+x/64|0)%6),x,y-38,1.15+.12*n)}
else if(t==='estandarte97'){shadow(x,y-4,16);por(arte('m',16,72,mastro),x-22,y);/* pano ao vento, em colunas */for(var q=0;q<26;q++){var d=Math.round(Math.sin(clock*3.2-q*.35)*q*.12)*2,h=44-(q>19?(q-19)*3:0),c=q%9<4?'#b53a34':'#9a2c2c';box(x-16+q*2,y-138+d,2,h+4,O_);box(x-16+q*2,y-136+d,2,h,c);box(x-16+q*2,y-136+d,2,4,'#e0b040');if(q>7&&q<16){var e=q<12?q-7:16-q;box(x-16+q*2,y-114+d-e*3,2,e*6,'#ffd23f')}}}
else{shadow(x,y-4,38);por(arte('t'+n,43,72,function(r){torre(r,n)}),x,y);}}
function balista(i,x,y){var a=MIRA[i],g=a?a[0]:Math.sin(clock*.5+i)*.5+(i%2?3.14:0),rec=a&&clock-a[1]<.2?4:0;X.save();X.translate(x,y-98);X.rotate(g);box(-12-rec,-4,28,8,O_);box(-10-rec,-2,24,4,M[0]);box(8-rec,-16,6,32,O_);box(10-rec,-14,2,28,M[1]);box(-4-rec,-13,12,2,'#e6d3a2');box(-4-rec,11,12,2,'#e6d3a2');box(14-rec,-3,8,6,FE[0]);X.restore()}
var dw=window.drawWall;window.drawWall=function(q){var o=q.o,d=D[o.t];if(!d){var r=dw(q);if(o.v)barra(q,o);return r}var x=q.x+32,y=q.oy+(o.t==='estrepe97'?62:64);desenhaDef(o,x,y);
if(o.t==='torre97')balista((q.oy/T|0)*N+(q.x/T|0),x,y);if(o.t==='braseiro97')LUZES.push([x,y-40,250+50*(o.n||1)+Math.sin(clock*10+x)*8,.55]);if(o.v)barra(q,o);return true};
function barra(q,o){var m=vidaMax(o);if(!m||!(clock-o.h97<6||Math.hypot(q.x+32-P.x,q.oy+32-P.y)<110))return;var y=q.oy+(o.t==='torre97'?-92:-40);box(q.x+6,y,52,9,'#200c12');box(q.x+7,y+1,50*Math.max(0,1-o.v/m),7,o.v>m*.6?'#e8504a':o.v>m*.3?'#ffc14a':'#7ed06a')}
var th=thumb;thumb=function(k,x,y,w){if(!D[k])return th(k,x,y,w);var e=w/({torre97:150,estandarte97:150,palicada97:100}[k]||72);X.save();X.translate(x+w/2,y+w*1.12);X.scale(e,e);desenhaDef({t:k},0,0);if(k==='torre97')balista(0,0,0);X.restore()};
var ic=icon;icon=function(id,x,y,s){if(id!=='medalha97')return ic(id,x,y,s);var u=s/16;box(x+4*u,y+u,3*u,6*u,O_);box(x+9*u,y+u,3*u,6*u,O_);box(x+4.6*u,y+u,2*u,5.6*u,'#b53a34');box(x+9.4*u,y+u,2*u,5.6*u,'#3f6fb5');
box(x+4*u,y+6*u,8*u,9*u,O_);box(x+3*u,y+7*u,10*u,7*u,O_);box(x+4*u,y+7*u,8*u,7*u,'#ffd23f');box(x+5*u,y+7*u,5*u,u,'#fff0a8');box(x+4*u,y+12*u,8*u,2*u,'#c98f1e');box(x+7*u,y+8*u,2*u,5*u,'#fff4d6');box(x+6*u,y+9*u,4*u,2*u,'#fff4d6')};

/* ---------- melhorar e reparar ---------- */
function reparo(o){var c=D[o.t]?D[o.t].c:BUILD[o.t][1],r={},f=(o.v||0)/vidaMax(o);for(var k in c)if(k==='madeira'||k==='pedra')r[k]=Math.max(1,Math.ceil(c[k]*f*.6));if(!Object.keys(r).length)r.madeira=1;return r}
function menuDef(i){var o=W.o[i],d=D[o.t],n=o.n||1,m=vidaMax(o),l=[];if(o.v){var r=reparo(o);l.push({ico:'martelo',label:'Reparar ('+cost(r)+')',fn:function(){if(!canPay(r))return toast('Precisa de '+cost(r));pay(r);delete o.v;setObj(i,o);beep(260,.1,'square');act(5);saveGame();menuDef(i)}})}
if(n<3){var c=d.m[n-1];l.push({label:'Melhorar para nível '+(n+1)+' ('+cost(c)+')',fn:function(){if(!canPay(c))return toast('Precisa de '+cost(c));pay(c);o.n=n+1;delete o.v;setObj(i,o);beep(520,.12);beep(780,.2);burst(px(i)[0],px(i)[1],'#ffd23f');act(5);saveGame();menuDef(i)}})}
l.push({label:'Fechar',fn:close_});open_(d.n+' · nível '+n,l,d.t+'\nResistência: '+Math.round(m-(o.v||0))+' de '+m+(o.t==='torre97'?'\nDano da flecha: '+DANO[n-1]:'')+(n===2?'\nA medalha vem de vencer hordas.':''),1)}
function naFrente(){if(P.cv||placing||P.sit!=null)return -1;var i=mira(),o=W.o[i];return o&&D[o.t]&&D[o.t].m?i:-1}
function corre(){var h=P.h97;return !!(h&&h.at)}
var it=interact;interact=function(){var i=naFrente();if(i<0||near()||P.npc.concat(GENTE95.fora()).some(function(n){return n.dentro==null&&Math.hypot(n.x-P.x-P.dx*44,n.y-P.y-P.dy*44)<56}))return it();menuDef(i)};
var pr=prompt_;prompt_=function(){var i=naFrente(),s=pr();if(i<0||s)return s;var o=W.o[i];return'OK: '+(o.v?'reparar ':(o.n||1)<3?'melhorar ':'ver ')+D[o.t].n.toLowerCase()};
/* dormir numa noite de horda: avisa antes */
var sl=sleep;sleep=function(){if(corre()&&!longe())return toast('A horda está atacando: não dá para dormir');sl();if(UI&&UI.title==='Cama'&&hoje())UI.info='A horda ataca esta noite!\nSe você dormir, só as defesas e os guardas protegem a vila.\nDefesa '+Math.round(forca())+' contra ameaça '+Math.round(ameaca(H()))+'.'};

/* ---------- faixa do ataque e setas ---------- */
var hud=drawHUD;drawHUD=function(){hud();var h=P&&P.h97;if(!h||h.off||UI||mapOpen||P.hp<=0||!hoje())return;var t=G.time-h.prox*1440,a=h.at,x=960,y=104;
if(!a){if(t<1020)return;X.globalAlpha=.88;box(x-250,y,500,50,'#2a1216');X.globalAlpha=1;box(x-250,y+47,500,3,'#e8504a');var f=Math.ceil(1200-t);texto(f>0?'Horda em '+(f>=60?(f/60|0)+' h '+(f%60?f%60+' min':''):f+' min')+' · vem do '+LADO[h.lado]:'A vila está sob ataque! Volte',x,y+35,26,'#ffd9c0','center',470);return}
var n=ondas(h.nv),s=0,m=0;L.forEach(function(e){s+=Math.max(0,e.hp);m+=e.max});a.m=Math.max(a.mo===a.o?a.m||0:0,m);a.mo=a.o;X.globalAlpha=.88;box(x-290,y,580,72,'#2a1216');X.globalAlpha=1;box(x-290,y+69,580,3,'#e8504a');
texto(P.cv||longe()?'A vila está sob ataque! Volte':a.fimOnda?'Próxima onda em '+Math.ceil(Math.max(0,pausa))+' s':(a.o===n-1?'Última onda':'Onda '+(a.o+1)+' de '+n)+' · '+L.length+(L.length===1?' criatura':' criaturas'),x,y+33,27,'#ffe3cf','center',550);
box(x-250,y+45,500,14,'#0b0f18');box(x-248,y+47,496*Math.min(1,a.m?s/a.m:0),10,'#e8504a');
if(P.cv||!cam)return;var z=CFG.zoom||1.25,k=0;L.slice().sort(function(p,q){return Math.hypot(p.x-P.x,p.y-P.y)-Math.hypot(q.x-P.x,q.y-P.y)}).forEach(function(e){var sx=(e.x-cam.x)*z,sy=(e.y-cam.y)*z;if(k>4||sx>-20&&sx<1940&&sy>-20&&sy<1100)return;k++;var g=Math.atan2(sy-540,sx-960),r=Math.min(640/Math.abs(Math.cos(g)||.001),300/Math.abs(Math.sin(g)||.001));
X.save();X.translate(960+Math.cos(g)*r,540+Math.sin(g)*r);X.rotate(g);X.globalAlpha=.65+Math.sin(clock*6)*.25;X.beginPath();X.moveTo(24,0);X.lineTo(-14,-18);X.lineTo(-6,0);X.lineTo(-14,18);X.closePath();X.fillStyle=e.leva?'#ffd23f':'#e8504a';X.fill();X.lineWidth=4;X.strokeStyle='#200c12';X.stroke();X.restore()})};
/* criatura levando a carga: saco nas costas */
DESENHA_CHAO.push(function(list){if(P.cv)return;L.forEach(function(e){if(e.leva)list.push({y:e.y+21,fn:function(){atlas('suprimento',e.x,e.y-30+Math.sin(clock*9)*2,.9)}})})});

/* ---------- aba Defesa na Comunidade ---------- */
function repararTudo(){var n=0,falta=0;DEF.forEach(function(i){var o=W.o[i];if(!o||!o.v)return;var r=reparo(o);if(!canPay(r)){falta++;return}pay(r);delete o.v;setObj(i,o);n++});if(n){beep(260,.12,'square');saveGame()}toast(n?'Reparadas: '+n+(falta?'. Faltou material para '+falta:''):falta?'Faltam materiais para reparar':'Nada para reparar')}
function quando(h){var d=h.prox-day();if(h.at)return'Agora';if(h.off)return'Desligada';if(d<=0)return'Hoje';return d===1?'Amanhã':'Em '+d+' dias'}
function aba(S,K,volta){var h=H();if(!P.cv)listar();var f=Math.round(forca()),t=Math.round(ameaca(h)),n=ondas(h.nv),de=function(){painelVila95('def',volta)};
K.num(130,'Horda',quando(h),h.at||h.prox<=day()?'#ff8a7a':'#ffd23f');K.num(548,'Nível da horda',h.nv);K.num(966,'Guardas',guardas(),guardas()?'#8fe07a':'#ffc46a');K.num(1384,'Vitórias',h.v,'#8fe07a');
/* ondas previstas */K.quadro(130,286,800,400,'#6d5a3c','#1d2738');texto('O que vem aí'+(h.av?': pelo '+LADO[h.lado]:''),160,338,32,'#ffd23f',null,740);
for(var o=0;o<n;o++){var g=grupo(h,o),c={},y=372+o*60;g.forEach(function(k){c[k]=(c[k]||0)+1});text('Onda '+(o+1),160,y+32,24,'#cfe0f5');Object.keys(c).slice(0,6).forEach(function(k,q){var x=290+q*104;X.save();X.beginPath();X.rect(x-10,y-6,60,54);X.clip();X.translate(x+20,y+44);X.scale(k==='bruto97'?.42:.58,k==='bruto97'?.42:.58);X.translate(-P.x-500,-P.y-22);frame(k,1,1,0,P.x+500,P.y);X.restore();text('x'+c[k],x+52,y+34,24,'#fff4d6')})}
/* balança */K.quadro(960,286,830,400,'#6d5a3c','#1d2738');texto('Defesa sem você',990,338,32,'#ffd23f');var mx=Math.max(f,t,1);[['Defesa da vila',f,'#7ed06a'],['Ameaça da horda',t,'#e8504a']].forEach(function(v,q){text(v[0],990,384+q*66,25,'#cfe0f5');text(String(v[1]),1760,384+q*66,28,'#fff','right');box(990,394+q*66,770,20,'#0b0f18');box(993,397+q*66,764*v[1]/mx,14,v[2])});
var cont={},av=0;DEF.forEach(function(i){var b=W.o[i];if(!b)return;cont[b.t]=(cont[b.t]||0)+1;if(b.v)av++});['palicada97','estrepe97','braseiro97','torre97'].forEach(function(k,q){var x=1000+q*190;thumb(k,x,516,70);text('x'+(cont[k]||0),x+84,570,30,cont[k]?'#fff4d6':'#7f8798')});
texto('Lobos e javalis de vigia: '+feras()+'   ·   Danificadas: '+av,990,656,25,av?'#ffc46a':'#cfe0f5',null,770);
quebra(f>=t?'As defesas dão conta sozinhas desta horda. Com você lutando, melhor ainda.':'Sem você, a vila seria saqueada. Construa defesas, escolha guardas ou lute ao lado deles.',27,1600).slice(0,2).forEach(function(l,q){text(l,960,736+q*36,27,f>=t?'#8fe07a':'#ffc46a','center')});
K.botao('dc','Construir defesas',130,800,540,100,!P.cv,function(){if(P.cv)return toast('Saia primeiro: a construção é ao ar livre');buildMenu();UI.tab=1+TABS.findIndex(function(t){return t[0]==='Defesa'});UI.i=0});
K.botao('dr','Reparar tudo',690,800,540,100,av>0,repararTudo);
var pode=!h.at&&!h.off&&h.prox>day()&&G.time%1440<1080&&!(G.time%1440<360);
K.botao('dh','Chamar horda hoje',1250,800,540,100,pode,function(){if(!pode)return toast(h.off?'Hordas desligadas':h.prox<=day()?'A horda já vem hoje':'Só entre 6h e 18h');open_('Chamar a horda',[{label:'Sim, enfrentar hoje às 20h',fn:function(){h.prox=day();h.av=0;berrante();saveGame();de()}},{label:'Voltar',fn:de}],'O berrante atrai a horda de nível '+h.nv+' ainda hoje.',1,de)});
K.botao('do',h.off?'Ligar hordas':'Desligar hordas',130,920,540,100,!h.at,function(){if(h.at)return toast('Termine esta batalha primeiro');h.off=h.off?0:1;if(!h.off){h.prox=day()+2;h.av=0}toast(h.off?'As hordas não atacam mais':'As hordas voltam em 2 dias');saveGame()});
K.botao('dj','Como funciona',1250,920,540,100,true,function(){open_('Hordas noturnas',[{label:'Voltar',fn:de}],'A cada 3 dias uma horda ataca a vila às 20h, em ondas.\nDe manhã você fica sabendo de que lado ela vem.\nAs criaturas vão até o armazém, roubam e fogem. Derrote quem leva a carga para recuperar.\nPaliçadas e muros atrasam, estrepes ferem, braseiros deixam lentas e torres atiram.\nChegue perto de uma defesa para reparar ou melhorar.\nSem roubo, a próxima horda sobe de nível e o prêmio cresce.',1,de)})}

/* posto dos guardas durante o dia da horda: do lado do ataque */
function posto(a){var h=P.h97;if(!h||h.off||!hoje()||G.time<h.prox*1440+1110)return null;var c=centro(),g=ladoDa(h,h.at?h.at.o:0)*.7854+((a.id||0)%3-1)*.35;for(var d=8;d>2;d--){var i=Math.round(c[1]+Math.sin(g)*d)*N+Math.round(c[0]+Math.cos(g)*d);if(passa(i))return px(i)}return null}
function mural(){var h=H();return h.off?[]:['Horda: '+(h.at?'atacando agora':(h.prox<=day()?'hoje às 20h':quando(h).toLowerCase()))+(h.av?', vem do '+LADO[h.lado]:'')+'.']}
window.HORDAS97={aba:aba,posto:posto,mural:mural,_:{H:H,D:D,grupo:grupo,ameaca:ameaca,forca:forca,lista:function(){return L},campo:campo,armazem:armazem,listar:listar,menuDef:menuDef,ondas:ondas,vidaMax:vidaMax,LADO:LADO,relatorio:relatorio}};
})();
