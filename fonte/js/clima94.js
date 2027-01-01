/* ===== v94: CLIMA DINÂMICO (etapa 1) =====
   Tudo do tempo fica aqui: previsão, transições, chuva, poças, raios, neblina, sol, noite e a tela Clima e calendário.
   farm.js só define as estações (pickWx), o efeito no corpo e o crescimento das plantas.
   No save: P.wx = {k clima, t0 início, until fim, fila próximos [clima, minutos], log chuvas passadas [início, fim]} e P.umid (0 a 1, chão molhado).
   1 minuto do jogo = 1 segundo. */
var CLIMA94={};
(function(){
var DUR={sol:[420,420],nub:[240,240],chuva:[260,300],temp:[170,170],nev:[200,220],neve:[260,300]};
var ESCURO={nub:1,chuva:1,temp:1,neve:.6,nev:.35};
/* quanto cada efeito está aparecendo agora (0 a 1); anda devagar até o alvo, por isso nada muda de repente */
var I={chuva:0,forte:0,nev:0,neve:0,sol:0,nuvem:0},dono=null,QUAL=1,media=16,aviso=null;
var raios=[],marca=null,clarao=0,tRaio=4,pingo=0;
function sorte(a){return a[0]+Math.random()*a[1]}

/* ---------- previsão ---------- */
/* a próxima etapa combina com a anterior: tempestade vem depois de céu fechado e termina em chuva fraca */
function completar(){var w=P.wx;w.fila=w.fila||[];while(w.fila.length<3){var ant=w.fila.length?w.fila[w.fila.length-1][0]:w.k,k=pickWx();if(k===ant)k=pickWx();
if(ant==='temp'&&k!=='chuva'&&Math.random()<.6)w.fila.push(['chuva',90+Math.random()*90]);
if(k==='temp'&&ant!=='chuva'&&ant!=='nub')w.fila.push(['nub',80+Math.random()*60]);
w.fila.push([k,sorte(DUR[k])])}}
function molha(k){return k==='chuva'||k==='temp'}
function trocar(){var w=P.wx;completar();var p=w.fila.shift(),t=w.until;
if(molha(w.k)){w.log=(w.log||[]).concat([[w.t0,t]]).slice(-4)}
if(p[0]==='neve'&&season()!==3)p[0]='nub';
w.k=p[0];w.t0=t;w.until=t+p[1];if(w.k==='temp')w.dano=1;completar()}
/* minutos de chuva entre a e b (vale também para o tempo que passou dormindo) */
CLIMA94.choveu=function(a,b){var w=P.wx,s=0;function c(x,y){s+=Math.max(0,Math.min(b,y)-Math.max(a,x))}if(molha(w.k))c(w.t0,w.until);(w.log||[]).forEach(function(l){c(l[0],l[1])});return s};
function definir(k,min){P.wx.until=G.time;P.wx.fila=[[k,min||300]];trocar()}
CLIMA94.definir=definir;CLIMA94.raio=function(x,y){marca={x:x,y:y,t:1.3}};/* para eventos do jogo e testes */
function relogio(dt){var w=P.wx;if(!w.fila)completar();
if(G.time>=w.until){for(var n=0;n<20&&G.time>=w.until;n++)trocar();if(G.time>=w.until)w.until=G.time+120;aviso=null}
var p=w.fila[0],falta=w.until-G.time;
if(falta<60&&p&&aviso!==w.t0&&!P.cv){aviso=w.t0;if(p[0]==='temp')toast('Trovões ao longe: tempestade chegando. Proteja-se!');else if(p[0]==='chuva'&&!molha(w.k))toast('Nuvens carregadas: vai chover nos canteiros');else if(p[0]==='nev')toast('A neblina está descendo')}
if(w.dano&&!P.cv&&G.time-w.t0>20){delete w.dano;if(G.time<w.until&&plots().length)storm()}
/* chão: encharca em 1 hora de chuva e seca em umas 6 */
var u=P.umid||0;P.umid=Math.max(0,Math.min(1,u+dt*(w.k==='temp'?1/40:w.k==='chuva'?1/70:-(w.k==='sol'?1/300:1/420))))}
function niveis(dt){var k=P.wx.k,novo=dono!==P;dono=P;
var v={chuva:molha(k)?1:0,forte:k==='temp'?1:0,nev:k==='nev'?1:0,neve:k==='neve'?1:season()===3&&k!=='sol'?.35:0,sol:k==='sol'?1:0,nuvem:ESCURO[k]||0};
for(var n in v)I[n]=novo?v[n]:I[n]+Math.max(-dt/9,Math.min(dt/9,v[n]-I[n]));if(novo){raios=[];marca=null;clarao=0;aviso=null}}
CLIMA94.nivel=function(){return I};
/* lua: 8 noites de nova a cheia e de volta. Noite sem nuvem e com lua cheia é mais clara */
function lua(){return(1-Math.cos((day()+(G.time%1440>720?1:0))%8/8*Math.PI*2))/2}
CLIMA94.noite=function(){return .84-.2*lua()*(1-I.nuvem)};
function escuridao(){var h=G.time%1440/60;return h<5||h>20?1:h<7?(7-h)/2:h>18?(h-18)/2:0}

/* ---------- raios ---------- */
function forcaClarao(){return CFG.raio===0?.14:.5}/* CFG.raio 0 = clarões suaves */
/* caminho quebrado em degraus, do alto da tela ao chão, com ramos */
function caminho(x0,y0,x1,y1,g){var l=[[x0,y0]],n=Math.max(4,Math.hypot(x1-x0,y1-y0)/52|0);for(var i=1;i<n;i++){var t=i/n;l.push([x0+(x1-x0)*t+(Math.random()-.5)*g,y0+(y1-y0)*t+(Math.random()-.5)*26])}l.push([x1,y1]);return l}
function raio(x,y){var t=caminho(x+(Math.random()-.5)*420,y-900,x,y,90),r=[t];for(var i=2;i<t.length-1;i++)if(Math.random()<.5){var a=Math.random()<.5?-1:1,p=t[i];r.push(caminho(p[0],p[1],p[0]+a*(70+Math.random()*130),p[1]+70+Math.random()*130,46))}
raios.push({x:x,y:y,l:r,t:0});clarao=1;if(window.SOM85)SOM85.trovao(Math.min(1,Math.hypot(x-P.x,y-P.y)/900))}
/* o raio cai: árvore fica rachada (um golpe derruba), criaturas e jogador perto se ferem */
function cair(m){raio(m.x,m.y);var i=(m.y/T|0)*N+(m.x/T|0),o=W.o[i];
for(var n=0;n<3;n++)burst(m.x,m.y-10,n?'#bfe3ff':'#fff');
if(o&&o.t==='arvore'&&(o.h||0)<5){o.h=5;setObj(i,o);if(Math.hypot(m.x-P.x,m.y-P.y)<700)toast('O raio rachou uma árvore: um golpe derruba')}
foes.forEach(function(e){if(Math.hypot(e.x-m.x,e.y-m.y)<110)e.hp-=60});
if(Math.hypot(P.x-m.x,P.y-m.y)<78&&!abrigado()&&P.hp>20){P.hp=Math.max(10,P.hp-18);toast('Atingido por um raio! Saia da marca azul')}}
function abrigado(){return !!(P.cv||inside(P)||nearObj('abrigo',2))}
function tempestade(dt){clarao=Math.max(0,clarao-dt*3.2);raios=raios.filter(function(r){return(r.t+=dt)<.42});
if(marca&&(marca.t-=dt)<=0){var m=marca;marca=null;if(!P.cv)cair(m)}
if(I.forte<.5)return;if((tRaio-=dt)>0)return;tRaio=4+Math.random()*7;
if(P.cv){if(window.SOM85)SOM85.trovao(.4+Math.random()*.5);return}
/* a maior parte cai longe; às vezes perto do jogador, sempre com a marca no chão antes */
var perto=Math.random()<.4,a=Math.random()*6.28,d=perto?60+Math.random()*200:280+Math.random()*420,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.7,i,c;
if(Math.random()<.5)for(var q=0;q<30;q++){var u=(x/T|0)+(Math.random()*7|0)-3,v=(y/T|0)+(Math.random()*7|0)-3;i=v*N+u;if(W.o[i]&&W.o[i].t==='arvore'){x=u*T+32;y=v*T+50;break}}
x=Math.max(T,Math.min((N-1)*T,x));y=Math.max(T,Math.min((N-1)*T,y));c=W.o[(y/T|0)*N+(x/T|0)];
if(inside({x:x,y:y})||c&&c.t!=='arvore'){clarao=.7;if(window.SOM85)SOM85.trovao(.8);return}/* nunca em construções */
marca={x:x,y:y,t:1.3}}

var an=animate;animate=function(dt){an(dt);if(!P||!P.wx||P.hp<=0)return;relogio(dt);niveis(dt);tempestade(dt);
media+=(Math.min(60,dt*1000)-media)*.02;QUAL=media>34?.45:media>25?.7:1;/* aparelho lento: menos gotas e camadas */
if(!P.cv&&P.umid>.35&&ACT.a>0&&ACT.a<3&&CFG.part&&Math.random()<dt*(ACT.a===2?14:6))parts.push({x:P.x+Math.random()*20-10,y:P.y+18,vx:Math.random()*120-60,vy:-90-Math.random()*50,l:.25,c:'#9cc8ee'})
/* a chuva enche o regador devagar */
if(!P.cv&&I.chuva>.6&&count('regador')&&(P.rega||0)<REGA85&&!inside(P)&&(pingo+=dt)>12){pingo=0;P.rega=(P.rega||0)+1}};

/* ---------- texturas feitas uma vez ---------- */
function tela(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c}
/* ruído que se repete sem emenda, usado na neblina e na sombra das nuvens */
function nuvens(L,corte,cor){return tela(L,L,function(g){var r=rng(91),o=[4,8,16,32].map(function(n){var v=[];for(var i=0;i<n*n;i++)v.push(r());return[n,v]}),d=g.createImageData(L,L);
for(var y=0;y<L;y++)for(var x=0;x<L;x++){var s=0,p=.5;o.forEach(function(q){var n=q[0],u=x/L*n,v=y/L*n,a=u|0,b=v|0,c=u-a,e=v-b;c=c*c*(3-2*c);e=e*e*(3-2*e);function k(i,j){return q[1][(j%n)*n+i%n]}
s+=p*((k(a,b)*(1-c)+k(a+1,b)*c)*(1-e)+(k(a,b+1)*(1-c)+k(a+1,b+1)*c)*e);p/=2});
var i=(y*L+x)*4;d.data[i]=cor[0];d.data[i+1]=cor[1];d.data[i+2]=cor[2];d.data[i+3]=255*Math.max(0,Math.min(1,(s-corte)*3.2))}g.putImageData(d,0,0)})}
var NEV=nuvens(350,.3,[206,216,224]),NEVN=nuvens(350,.3,[92,108,146]),SOMBRA=nuvens(300,.5,[16,26,54]);
/* borda da neblina: fecha a visão longe do jogador */
function borda(c){return tela(240,135,function(g){var r=g.createRadialGradient(120,67,30,120,67,128);r.addColorStop(0,'rgba('+c+',0)');r.addColorStop(.55,'rgba('+c+',.42)');r.addColorStop(1,'rgba('+c+',.86)');g.fillStyle=r;g.fillRect(0,0,240,135)})}
var BORDA=borda('200,211,220'),BORDAN=borda('62,76,112');
/* feixes de sol, em diagonal */
var FEIXE=tela(240,135,function(g){[[10,26],[52,12],[86,34],[140,16],[176,40]].forEach(function(f){var q=g.createLinearGradient(0,0,0,135);q.addColorStop(0,'rgba(255,232,160,.55)');q.addColorStop(1,'rgba(255,220,130,0)');g.fillStyle=q;g.beginPath();g.moveTo(f[0]+50,0);g.lineTo(f[0]+50+f[1],0);g.lineTo(f[0]+f[1]-34,135);g.lineTo(f[0]-34,135);g.fill()})});
/* poças em pixel art (32x20, desenhadas em dobro) */
var POCA=[[[8,14,0],[5,20,2],[3,24,4],[2,25,6],[4,22,10],[9,13,13]],[[11,10,1],[6,19,3],[4,20,5],[6,23,8],[12,14,11]],[[9,15,2],[5,23,4],[6,22,7],[10,13,10]]].map(function(f){return tela(32,20,function(g){function q(m,c){g.fillStyle=c;f.forEach(function(l){g.fillRect(l[0]+m,l[2]+2+(m?1:0),l[1]-2*m,m?3:4)})}
q(0,'#2c4254');q(1,'#3f6d8c');q(3,'#5088ab');g.fillStyle='#b9dcf0';g.fillRect(f[1][0]+3,f[1][2]+3,6,1);g.fillRect(f[1][0]+11,f[1][2]+3,2,1)})});
function temPoca(x,y){var i=y*N+x,g=W.g[i];return hsh(x+31,y+7)%13===3&&(g===0||g===3)&&!W.o[i]&&!P.floor[i]&&!(window.ehPonte&&ehPonte(x,y))}
function visiveis(f){var z=CFG.zoom||1.25,x0=Math.max(0,cam.x/T|0),y0=Math.max(0,cam.y/T|0),x1=Math.min(N-1,(cam.x+1920/z)/T|0),y1=Math.min(N-1,(cam.y+1080/z)/T|0);for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)f(x,y)}
/* ---------- no chão, antes dos objetos ---------- */
DESENHA_CHAO.unshift(function(){if(P.cv||!cam)return;var z=CFG.zoom||1.25,u=P.umid||0;if(u>.02)box(cam.x-8,cam.y-8,1920/z+16,1080/z+16,'rgba(14,26,44,'+.2*u+')');
var a=Math.min(1,(u-.3)*2);if(a>0){var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;visiveis(function(x,y){if(!temPoca(x,y))return;var h=hsh(x,y),px=x*T+h%9-4,py=y*T+12;X.globalAlpha=a*.85;X.drawImage(POCA[h%3],px,py,64,40);X.globalAlpha=1;
if(I.chuva>.3)for(var n=0;n<2;n++){var t=(clock*1.6+h%10*.1+n*.5)%1,r=3+t*9;X.globalAlpha=(1-t)*a*.8;box(px+18+n*18-r,py+16+n*6,r*2,2,'#d6ecfa');X.globalAlpha=1}});X.imageSmoothingEnabled=s}
/* a luz do raio afasta a escuridão em volta dele */
raios.forEach(function(r){if(r.t<.25)LUZES.push([r.x,r.y,620,0])});
if(marca){LUZES.push([marca.x,marca.y,120,0]);var k=1-marca.t/1.3,r=74*(1.25-k*.35);X.globalAlpha=.35+.45*k;X.strokeStyle=(clock*12|0)%2?'#e8f6ff':'#6fb8ff';X.lineWidth=4;X.beginPath();X.ellipse(marca.x,marca.y,r,r*.5,0,0,7);X.stroke();X.globalAlpha=1;for(var n=0;n<4;n++){var g=clock*9+n*1.57;box(marca.x+Math.cos(g)*r-3,marca.y+Math.sin(g)*r*.5-3,6,6,'#dff2ff')}}});

/* ---------- por cima do mundo ---------- */
/* repete uma textura na tela, presa ao mundo e com vento próprio */
function camada(im,L,fx,fy,a){if(a<.01)return;X.globalAlpha=a;var x=-Math.round(volta(fx,L)),y=-Math.round(volta(fy,L));for(var v=y;v<1080;v+=L)for(var u=x;u<1920;u+=L)X.drawImage(im,u,v,L,L);X.globalAlpha=1}
var GOTA=Array.from({length:300},function(){return[Math.random(),Math.random(),.75+Math.random()*.5,Math.random()]});
function volta(v,L){return((v%L)+L)%L}
/* cada gota cai num ponto do chão, risca o ar inclinada pelo vento e termina num respingo */
function chuva(z,ve,cx,cy){var n=(CFG.part?150+I.forte*150:60)*QUAL*I.chuva|0,inc=ve*(.22+I.forte*.25),alt=620,c1=I.forte>.5?'rgba(205,228,255,.72)':'rgba(190,216,250,.62)',pal='#dcefff';
for(var i=0;i<n;i++){var p=GOTA[i],per=.62/p[2],t=clock/per+p[3],q=t-Math.floor(t),s=Math.floor(t)*.618,
x=volta((p[0]+s)*2100-cx,2100)-90,y=volta((p[1]+s*.7)*1240-cy,1240)-60;
if(q<.72){var f=q/.72,h=(1-f)*alt,L=5+(I.forte*3|0);X.fillStyle=c1;for(var k=0;k<L;k++)X.fillRect(Math.round(x-(h+k*9)*inc),Math.round(y-h-k*9),3,9)}
else{var e=(q-.72)/.28,r=3+e*9;X.globalAlpha=1-e;X.fillStyle=pal;X.fillRect(x-r,y-e*7,3,3);X.fillRect(x+r,y-e*7,3,3);if(e<.5)X.fillRect(x-1,y-6-e*10,3,3);X.globalAlpha=1}}}
function neve(cx,cy){var n=(CFG.part?170:60)*QUAL*I.neve|0;X.fillStyle='#fff';for(var i=0;i<n;i++){var p=GOTA[i],s=3+(p[3]*3|0)*1.5,y=volta(p[1]*1120+clock*95*p[2]-cy,1120)-20,x=volta(p[0]*1960+Math.sin(clock*.9+i)*34+clock*30-cx,1960)-20;X.globalAlpha=.55+p[3]*.45;X.fillRect(x|0,y|0,s,s)}X.globalAlpha=1}
function desenhaRaio(r,z,cx,cy){var on=r.t<.14||r.t>.2&&r.t<.3,a=on?1:.35;X.globalAlpha=a*(1-Math.max(0,r.t-.3)*6);
[['rgba(70,140,255,.35)',16,8],['#9fd0ff',8,4],['#ffffff',4,2]].forEach(function(c){X.fillStyle=c[0];r.l.forEach(function(l,ramo){var w=ramo?c[2]:c[1];for(var i=1;i<l.length;i++){var ax=l[i-1][0]*z-cx,ay=l[i-1][1]*z-cy,bx=l[i][0]*z-cx,by=l[i][1]*z-cy,n=Math.max(1,Math.hypot(bx-ax,by-ay)/6|0);for(var k=0;k<=n;k++)X.fillRect(Math.round((ax+(bx-ax)*k/n-w/2)/4)*4,Math.round((ay+(by-ay)*k/n-w/2)/4)*4,w,w+4)}})});
var g=170*(1+clarao);X.globalCompositeOperation='lighter';X.globalAlpha=a*.6;X.drawImage(brilhoAzul,r.x*z-cx-g,r.y*z-cy-g*.7,g*2,g*1.4);X.globalCompositeOperation='source-over';X.globalAlpha=1}
function luz(c){return tela(64,64,function(g){var r=g.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba('+c+',1)');r.addColorStop(.35,'rgba('+c+',.35)');r.addColorStop(1,'rgba('+c+',0)');g.fillStyle=r;g.fillRect(0,0,64,64)})}
var brilhoAzul=luz('120,180,255'),VAGA=luz('190,255,90');
function grama(wx,wy){var x=wx/T|0,y=wy/T|0;return x>0&&y>0&&x<N&&y<N&&W.g[y*N+x]===0}
/* borboletas nos dias de sol, vaga-lumes nas noites de tempo bom: presos ao mundo, em volta da câmera */
function bichinhos(z,cx,cy,esc){var q=season(),t=clock,i,p,wx,wy,x,y;if(!CFG.part||I.chuva>.1||I.nev>.5)return;
if(esc<.15&&q<2)for(i=0;i<9;i++){p=GOTA[i+60];wx=volta(p[0]*2000+Math.sin(t*.5+i*2)*120+t*9*(i%2?1:-1)-cam.x,2000)+cam.x-100;wy=volta(p[1]*1300+Math.sin(t*.8+i)*70-cam.y,1300)+cam.y-80;if(!grama(wx,wy))continue;x=Math.round(wx*z-cx);y=Math.round(wy*z-cy+Math.sin(t*6+i)*5);
var c=['#ffd23f','#ff9ec4','#ffffff','#8fd6ff'][i%4],a=(t*9+i|0)%2;X.globalAlpha=I.sol;X.fillStyle='rgba(10,14,30,.25)';X.fillRect(x-5,y+26,10,3);X.fillStyle=c;if(a){X.fillRect(x-7,y-5,6,7);X.fillRect(x+2,y-5,6,7);X.fillRect(x-5,y+2,4,4);X.fillRect(x+2,y+2,4,4)}else{X.fillRect(x-3,y-6,3,9);X.fillRect(x+2,y-6,3,9)}X.fillStyle='#2a1a14';X.fillRect(x-1,y-5,3,10);X.globalAlpha=1}
if(esc>.35&&q<3){X.globalCompositeOperation='lighter';var n=q===2?10:26;for(i=0;i<n*QUAL;i++){p=GOTA[i+100];wx=volta(p[0]*2000+Math.sin(t*.35+i*1.7)*90-cam.x,2000)+cam.x-100;wy=volta(p[1]*1300+Math.cos(t*.42+i*2.3)*70-cam.y,1300)+cam.y-80;if(!grama(wx,wy))continue;
var b=Math.max(0,Math.sin(t*(.9+p[3])+i*2.1))*esc*(1-I.nuvem*.7);if(b<.05)continue;x=wx*z-cx;y=wy*z-cy;X.globalAlpha=b;X.drawImage(VAGA,x-20,y-20,40,40);X.fillStyle='#f6ffb0';X.fillRect(x-2,y-2,4,4)}X.globalCompositeOperation='source-over';X.globalAlpha=1}}
CLIMA94.desenha=function(){if(!cam||!P.wx)return;if(dono!==P)niveis(0);var z=CFG.zoom||1.25,cx=Math.round(cam.x*z),cy=Math.round(cam.y*z),esc=escuridao(),t=clock,v=ventoForca(),h=G.time%1440/60,sm=X.imageSmoothingEnabled;
X.imageSmoothingEnabled=true;
/* sombra das nuvens passando pelo chão */
if(QUAL>.6)camada(SOMBRA,1500,cx+t*26,cy+t*11,(.3*I.sol+.42*I.nuvem*(1-I.chuva))*(1-esc));
/* céu fechado: tom azul, mais fundo na tempestade */
if(I.nuvem>.01)box(0,0,1920,1080,'rgba(24,38,76,'+(.13*I.nuvem+.1*I.chuva+.16*I.forte)*(1-esc*.55)+')');
/* sol: luz quente e feixes de manhã e à tarde */
if(I.sol>.01&&esc<1){var fx=Math.max(0,1-Math.abs(h-8)/2.6,1-Math.abs(h-16.3)/2.6)*I.sol*(1-esc);X.globalCompositeOperation='lighter';box(0,0,1920,1080,'rgba(255,214,120,'+.05*I.sol*(1-esc)+')');
if(fx>.01&&QUAL>.6&&season()!==3){X.globalAlpha=fx*(.3+Math.sin(t*.5)*.07);X.drawImage(FEIXE,0,0,240,135,Math.sin(t*.12)*60-60,0,2040,1080);X.globalAlpha=1}X.globalCompositeOperation='source-over'}
/* luar e reflexos na água */
if(esc>.3){var l=lua()*(1-I.nuvem)*esc;if(l>.05){box(0,0,1920,1080,'rgba(120,160,255,'+.07*l+')');X.fillStyle='#dbe8ff';visiveis(function(x,y){if(W.g[y*N+x]!==1)return;var q=hsh(x,y);if(q%4)return;var b=Math.sin(t*1.7+q%20);if(b<.2)return;X.globalAlpha=b*l*.8;X.fillRect((x*T+q%40)*z-cx,(y*T+(q>>5)%50)*z-cy,10,3);X.fillRect((x*T+q%40)*z-cx+4,(y*T+(q>>5)%50)*z-cy+5,5,2)});X.globalAlpha=1}}
bichinhos(z,cx,cy,esc);
/* neblina: duas camadas em velocidades diferentes e a borda que fecha a visão */
if(I.nev>.01){var d=I.nev*(1-esc),e=I.nev*esc;camada(NEV,1400,cx*1.05+t*22,cy*1.05-t*6,.5*d);camada(NEVN,1400,cx*1.05+t*22,cy*1.05-t*6,.55*e);if(QUAL>.6)camada(NEV,2100,cx*1.25-t*34,cy*1.25+t*9,.3*d);
X.globalAlpha=d;X.drawImage(BORDA,0,0,1920,1080);X.globalAlpha=e;X.drawImage(BORDAN,0,0,1920,1080);X.globalAlpha=1}
if(I.chuva>.01)chuva(z,v>=0?1:-1,cx,cy);if(I.neve>.01)neve(cx,cy);
raios.forEach(function(r){desenhaRaio(r,z,cx,cy)});
if(clarao>0)box(0,0,1920,1080,'rgba(206,226,255,'+clarao*clarao*forcaClarao()+')');
X.imageSmoothingEnabled=sm};

/* ---------- ícones do tempo, em pixels (16x16) ---------- */
var SOL=[[6,0,2,2],[6,12,2,2],[0,6,2,2],[12,6,2,2],[2,2,2,2],[10,2,2,2],[2,10,2,2],[10,10,2,2]],NUV=[[5,4,6,2],[3,6,10,2],[1,8,14,3],[2,11,12,1]];
CLIMA94.agora=function(){var k=P.wx.k;return k==='sol'&&isNight()?'lua':k};
CLIMA94.icone=function(k,x,y,s){var u=s/16;function b(l,c,dx,dy){l.forEach(function(r){box(x+(r[0]+(dx||0))*u,y+(r[1]+(dy||0))*u,r[2]*u+.5,r[3]*u+.5,c)})}
if(k==='sol'){b(SOL,'#ffb52e',1,1);b([[4,3,6,8],[3,4,8,6]],'#ffd23f',1,1);b([[5,4,3,3]],'#fff0a8',1,1);return}
if(k==='lua'){var f=Math.round(lua()*8);b([[5,2,6,12],[3,4,10,8],[4,3,8,10]],'#3b4a6e');for(var n=0;n<10;n++){var w=[4,6,8,8,10,10,8,8,6,4][n]*f/8;if(w>0)b([[3+10-(10-[4,6,8,8,10,10,8,8,6,4][n])/2-w,3+n,w,1]],'#f2ecc4')}return}
if(k==='nev'){[3,6,9,12].forEach(function(l,n){b([[n%2?3:1,l,11,2]],n%2?'#9fb0c4':'#d5dfea')});return}
b(NUV,k==='nub'?'#c3cfdf':k==='temp'?'#5d6b8c':'#94a6c2',0,k==='nub'?1:-2);b([[5,4,5,1],[3,6,4,1]],k==='temp'?'#8695b8':'#eef4fb',0,k==='nub'?1:-2);
if(k==='chuva')b([[4,11,1,3],[8,12,1,3],[12,11,1,3]],'#5db6ff');if(k==='temp'){b([[8,9,3,2],[6,11,4,1],[7,12,2,2],[6,14,2,1]],'#ffd23f');b([[3,11,1,3],[13,11,1,3]],'#5db6ff')}if(k==='neve')b([[3,11,2,2],[8,13,2,2],[12,11,2,2]],'#fff')};

/* ---------- tela Clima e calendário ---------- */
var DICA={sol:'Bom para explorar e colher. A terra seca mais rápido.',nub:'Céu fechado: o tempo pode virar.',chuva:'Rega os canteiros ao ar livre e enche o regador.',temp:'Raios caem onde aparece a marca azul. Plantas fora da estufa podem se ferir.',nev:'Pouca visão e mais criaturas por perto.',neve:'Faz frio: fique perto do fogo ou use a tocha.'};
var FASES=['Nova','Crescente','Quarto crescente','Quase cheia','Cheia','Quase cheia','Quarto minguante','Minguante'];
function hora(t){var m=t%1440;return(m/60|0)+':'+('0'+(m%60|0)).slice(-2)}
window.calendar=function(){if(!P.wx.fila)completar();var volta=UI?pauseMenu:close_,S={f:'v',back:volta,els:[]},w=P.wx;
S.draw=function(){var x=260,l=1400;S.els=[{id:'v',x:760,y:912,w:400,h:84,fn:volta}];box(0,0,1920,1080,'rgba(6,10,18,.78)');panel(x-30,50,l+60,980);
text('Clima e calendário',960,122,48,'#ffd23f','center');
panel(x,158,660,300);CLIMA94.icone(CLIMA94.agora(),x+32,196,150);texto(w.k==='sol'&&isNight()?'Céu limpo':WX[w.k],x+214,250,46,'#fff4d6',null,420);text('até umas '+hora(w.until),x+214,300,30,'#cfe0f5');quebra(DICA[w.k],27,600).forEach(function(s,i){text(s,x+32,388+i*36,27,'#d6e0ec')});
panel(x+700,158,700,300);text(SEASONS[season()],x+732,218,42,'#fff4d6');text('dia '+(seasonDay()%SLEN+1)+' de '+SLEN,x+1368,216,30,'#cfe0f5','right');
for(var i=0;i<SLEN;i++)box(x+732+i*91,240,82,22,i<=seasonDay()%SLEN?'#8ac850':'#2a3448');
text('Depois: '+SEASONS[(season()+1)%4],x+732,306,30,'#cfe0f5');text('Lua: '+FASES[(day()+(G.time%1440>720?1:0))%8],x+732,356,30,'#cfe0f5');CLIMA94.icone('lua',x+1290,290,84);
var u=P.umid||0;text('Terra lá fora',x+732,420,30,'#cfe0f5');box(x+940,396,428,28,'#05080f');box(x+943,399,422*u,22,'#4db4f5');
text('Previsão',x,520,36,'#ffd23f');var t=w.until;w.fila.slice(0,3).forEach(function(p,i){var a=x+i*476;panel(a,544,448,330);texto((Math.floor(t/1440)>day()?'Amanhã, ':'Hoje, ')+hora(t),a+224,596,32,'#ffe9b0','center',420);CLIMA94.icone(p[0],a+152,622,144);texto(WX[p[0]],a+224,822,38,'#fff4d6','center',420);texto('por umas '+Math.max(1,Math.round(p[1]/60))+' h',a+224,858,26,'#cfe0f5','center',420);t+=p[1]});
box(760,912,400,84,'#ffd23f');text('Voltar',960,966,34,'#161616','center')};
S.key=function(k){if(k==='a'||k==='back'||k==='y'||k==='start'||k==='b')volta()};UI=S};

/* clarões suaves: opção para quem se incomoda com a tela piscando */
var st=settings;settings=function(b){st(b);UI.items.splice(3,0,{label:'Clarão dos raios: '+(CFG.raio===0?'suave':'normal'),fn:function(){CFG.raio=CFG.raio===0?1:0;saveCfg();settings(b);UI.i=3}})};
/* entrar no jogo já com o tempo do save, sem transição */
var sp=startPlay;startPlay=function(){sp();dono=null};
})();
