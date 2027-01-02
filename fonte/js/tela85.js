/* ===== v85: telas =====
   Avisos em fila, painéis do HUD, menus com toque, menu de pausa por assunto e menu principal com cenário. */
/* texto que encolhe até caber em m pixels */
function texto(s,x,y,t,c,al,m){if(m){X.font='bold '+t+'px sans-serif';var w=X.measureText(s).width;if(w>m)t=Math.max(12,Math.floor(t*m/w))}text(s,x,y,t,c,al)}
/* quebra em linhas de até m pixels */
function quebra(s,t,m){X.font='bold '+t+'px sans-serif';var r=[];String(s).split('\n').forEach(function(l){var a='';l.split(' ').forEach(function(p){var n=a?a+' '+p:p;if(a&&X.measureText(n).width>m){r.push(a);a=p}else a=n});r.push(a)});return r}
/* ---------- qual controle está em uso: muda o nome dos botões nas dicas ---------- */
var ENTRADA=window.tizen?'tv':('ontouchstart' in window&&innerWidth<1400?'toque':'tv');
var TECLA={tv:{OK:'OK',VOLTAR:'Voltar'},teclado:{OK:'Enter',VOLTAR:'Esc'},toque:{OK:'USAR',VOLTAR:'VOLTAR'},pad:{OK:'A',VOLTAR:'B'}};
addEventListener('keydown',function(e){ENTRADA=window.tizen||e.keyCode===403||e.keyCode===10009?'tv':'teclado'},true);
addEventListener('pointerdown',function(e){if(e.pointerType==='touch')ENTRADA='toque'},true);
(function(){var pp=pollPad;pollPad=function(){var a=JSON.stringify(padPrev);pp();if(JSON.stringify(padPrev)!==a)ENTRADA='pad'}})();
function teclas(s){var t=ENTRADA==='toque'&&placing&&!UI?{OK:'COLOCAR',VOLTAR:'PRONTO'}:TECLA[ENTRADA];return String(s).replace(/(^|\s)(OK|A|USAR): /g,'$1'+t.OK+': ').replace(/(^|\s)(VOLTAR|B): /g,'$1'+t.VOLTAR+': ')}
var dicaT=-9;function dica(s){if(!s||UI||mapOpen)return;s=teclas(s);X.font='bold 28px sans-serif';var w=Math.min(1100,X.measureText(s).width+48);dicaT=clock;X.globalAlpha=.82;box(960-w/2,852,w,48,'#10182a');X.globalAlpha=1;box(960-w/2,898,w,3,'#c9a86a');texto(s,960,886,28,'#ffe9b0','center',w-30)}
/* ---------- avisos ---------- */
var FILA=[];function avisar(m){m=teclas(m);for(var i=0;i<FILA.length;i++)if(FILA[i].m===m){FILA[i].t=Math.max(FILA[i].t,2.2);return}FILA.push({m:m,t:2.4+Math.min(2,m.length*.02),n:0});if(FILA.length>4)FILA.shift()}
function avisos(dt){if(msgT>0)msgT-=dt;
if(salvoT>0){salvoT-=dt;X.globalAlpha=Math.min(1,salvoT);text('✓ salvo',1896,1060,22,'#9fe6a0','right');X.globalAlpha=1}
FILA=FILA.filter(function(a){return(a.t-=dt)>0});var tela=UI&&UI.draw,y=UI?0:784;
FILA.slice().reverse().forEach(function(a,k){a.n=Math.min(1,a.n+dt*7);if(UI&&k)return;X.font='bold 27px sans-serif';var w=Math.min(tela?470:1100,X.measureText(a.m).width+60),x=960-w/2;X.globalAlpha=Math.min(1,a.t*3)*a.n;
var h=UI?44:52;box(x,y,w,h,'#0b111de8');box(x,y,5,h,'#ffd23f');texto(a.m,x+w/2,y+h-16,27,'#fff','center',w-36);X.globalAlpha=1;y+=UI?58:-58})}
/* ---------- HUD ---------- */
function painelLugar(){if(P.cv)return;var b=P.bases&&(P.bases.find(function(b){return b.main})||P.bases[0]),h=b?112:82;panel(1604,318,280,h);
texto(region(P.x/T,P.y/T),1744,350,25,'#fff','center',250);CLIMA94.icone(CLIMA94.agora(),1618,358,32);texto(SEASONS[season()]+' · '+WX[P.wx.k],1762,382,21,'#cfe0f5','center',222);if(b)texto('⌂ '+b.name+': '+Math.round(Math.hypot(b.i%N+.5-P.x/T,(b.i/N|0)+.5-P.y/T))+' m',1744,412,21,'#ffd23f','center',250)}
function faixaMissao(h){var k=h.indexOf(': '),a=h.slice(0,k),b=h.slice(k+2);X.font='bold 24px sans-serif';var w=Math.max(X.measureText(a).width*.9,X.measureText(b).width)+56;w=Math.min(900,w);X.globalAlpha=.85;box(960-w/2,18,w,74,'#10182a');X.globalAlpha=1;box(960-w/2,18,w,3,'#c9a86a');texto(a,960,47,21,'#ffd23f','center',w-30);texto(b,960,78,24,'#fff','center',w-30)}
/* ---------- menus comuns ---------- */
var LOGO='Apocalypse Survival';
function drawUI(){if(UI.draw){UI.rects=null;return UI.draw()}var ini=UI.title===LOGO;
if(ini)cenarioMenu();else if(G.playing)box(0,0,1920,1080,'rgba(6,10,18,.78)');else{cenarioMenu();box(0,0,1920,1080,'rgba(6,10,18,.72)')}
var it=UI.items,n=it.length,c=UI.cols,w=c===6?270:c===3?560:c===2?620:900,t=28,ln=UI.info?quebra(teclas(UI.info),t,1500):[];
if(ln.length>9){t=23;ln=quebra(teclas(UI.info),t,1560)}var lh=t+11,y0=ini?330:118;
if(ini){X.globalAlpha=.55;text('APOCALYPSE',964,186,112,'#000','center');text('SURVIVAL',964,282,92,'#000','center');X.globalAlpha=1;text('APOCALYPSE',960,180,112,'#ffd23f','center');text('SURVIVAL',960,276,92,'#f4efe0','center');ln.forEach(function(l,i){text(l,960,y0+i*lh,t,'#dfe8f2','center')});
 text(VERSAO,1890,1056,24,'#cfd8e6','right')}
else if(ln.length&&w*c<1500){/* textos longos quebram na largura da caixa */X.font='bold '+t+'px sans-serif';if(ln.some(function(l){return X.measureText(l).width>Math.max(900,w*c)}))ln=quebra(teclas(UI.info),t,Math.max(900,w*c))}
var top=(ini?y0-10:y0+10)+ln.length*lh+(ln.length?16:0),rows=Math.ceil(n/c);
if(UI.grupos)top+=40;
var vis=Math.max(1,Math.min(rows,Math.floor((1040-top)/60))),rh=Math.min(ini?82:86,(1040-top)/vis),pr=Math.max(0,Math.min(rows-vis,Math.floor(UI.i/c)-Math.floor(vis/2)));
if(!ini){var cw=Math.max(940,w*c+44),ch=Math.min(1008,top+vis*rh+14-48);X.globalAlpha=.92;box(960-cw/2,48,cw,ch,'#111a2a');X.globalAlpha=1;box(960-cw/2,48,cw,4,'#c9a86a');texto(UI.title,960,104,44,'#ffd23f','center',cw-40);
 ln.forEach(function(l,i){text(l,960,y0+34+i*lh,t,'#d6e0ec','center')})}
if(UI.grupos)UI.grupos.forEach(function(g,i){text(g,960-c*w/2+(i+.5)*w,top-16,28,'#8fd6ff','center')});
UI.rects=[];
it.forEach(function(m,i){var r=Math.floor(i/c)-pr;if(m.vazio||r<0||r>=vis)return;var x=960-c*w/2+i%c*w,y=top+r*rh,on=i===UI.i;if(ini){x+=150;w=600}box(x+6,y+4,w-12,rh-8,on?'#ffd23f':'#263a33');if(m.ico)icon(m.ico,x+18,y+rh/2-22,44);
texto(teclas(m.label),x+w/2+(m.ico?22:0),y+rh/2+10,c===6?24:28,on?'#111':'#eee','center',w-(m.ico?120:60));UI.rects.push([x+6,y+4,w-12,rh-8,i]);if(ini){x-=150;w=900}});
if(pr>0)text('▲',960,top-2,24,'#ffd23f','center');if(pr+vis<rows)text('▼',960,1054,24,'#ffd23f','center')}
/* toque nos menus: vale quando o dedo desce e sobe no mesmo botão; arrastar rola a lista */
(function(){var c=document.getElementById('c'),ini=null;
function pos(e){var r=c.getBoundingClientRect(),s=Math.min(r.width/1920,r.height/1080);return[(e.clientX-r.left-(r.width-1920*s)/2)/s,(e.clientY-r.top-(r.height-1080*s)/2)/s]}
function acha(p){return UI&&!UI.draw&&UI.rects?UI.rects.filter(function(r){return p[0]>=r[0]&&p[0]<r[0]+r[2]&&p[1]>=r[1]&&p[1]<r[1]+r[3]})[0]:null}
c.addEventListener('pointerdown',function(e){var p=pos(e),r=acha(p);ini=UI&&!UI.draw?{ui:UI,r:r&&r[4],y:p[1],rolou:false}:null;if(r)UI.i=r[4]});
c.addEventListener('pointermove',function(e){if(!ini||ini.ui!==UI)return;var p=pos(e),d=ini.y-p[1];if(Math.abs(d)>64){ini.rolou=true;ini.y=p[1];var n=UI.i+UI.cols*(d>0?1:-1);if(n>=0&&n<UI.items.length&&!UI.items[n].vazio)UI.i=n}});
c.addEventListener('pointerup',function(e){var a=ini;ini=null;if(!a||a.ui!==UI||a.rolou||a.r==null)return;var r=acha(pos(e));if(r&&r[4]===a.r){UI.i=a.r;press('a');release('a')}});
c.addEventListener('pointercancel',function(){ini=null})})();
/* ---------- menu de pausa por assunto ---------- */
(function(){var G3=[['Personagem',['Inventário','Construir e Receitas','Construir e decorar','Agricultura','Status','Desbloqueios']],['Mundo',['Mapa','Diário de missões','Missões','Pedidos dos moradores','Comunidade','Respeito e confiança','História','Rádio','Clima e calendário','Descobertas das cavernas','Lendas','Pesca']],['Jogo',['Voltar ao jogo','Salvar','Configurações','Créditos','Apoiar o jogo','Menu principal (salva)']]];
var pm=pauseMenu;pauseMenu=function(){pm();var l=UI.items,col=G3.map(function(g){return g[1].map(function(n){var a=l.filter(function(i){return i.label===n})[0];if(a)l=l.filter(function(i){return i!==a});return a}).filter(Boolean)});
col[2]=col[2].concat(l);/* nada some: o que não está na lista vai para a última coluna */var m=Math.max(col[0].length,col[1].length,col[2].length),o=[];for(var r=0;r<m;r++)for(var k=0;k<3;k++)o.push(col[k][r]||{vazio:1,label:''});UI.items=o;UI.cols=3;UI.grupos=G3.map(function(g){return g[0]});UI.i=2};
/* créditos da tela inicial e dia do save */
var mm=mainMenu;mainMenu=function(){mm();try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.time)UI.info='Jogo salvo: dia '+(1+Math.floor(s.time/1440))}catch(e){}UI.i=0}})();
/* ---------- cenário da tela inicial: acampamento à noite ---------- */
function cenarioMenu(){if(!ATLAS.width||!ESTC.width||!ARV.width){return box(0,0,1920,1080,'#10221c')}
var salvo=[W,P,cam,LUZES,G.time,clock],t=performance.now()/1000,x,y,i;clock=t;LUZES=[];X.save();X.imageSmoothingEnabled=false;
for(y=0;y<17;y++)for(x=0;x<30;x++){i=hsh(x,y);X.drawImage(ESTC,i%4*32,0,32,32,x*T,y*T,T,T);if(i%7<2)X.drawImage(ESTC,(i%59===1?5:4)*32,0,32,32,x*T+Math.sin(t*2+x)*2,y*T,T,T)}
var l=[];for(x=0;x<16;x++){i=hsh(x,3);l.push([x*128-20+i%50,150+i%60,i],[x*128+40-i%50,290+i%50+(x>3&&x<11?-90:0),i+2])}for(y=0;y<5;y++){i=hsh(y,9);l.push([-30+i%70,430+y*150,i],[1740+i%80,420+y*150,i+1])}l.sort(function(a,b){return a[1]-b[1]});
l.forEach(function(a){var f=1,h=a[2]%3===1?0:a[2]%3,s=Math.sin(t*1.3+a[2]%17)*2;shadow(a[0]+54,a[1]+6,34);X.drawImage(ARV,h*48,0,48,42,a[0]+s*.6,a[1]-144,108,95);X.drawImage(ARV,h*48,42,48,22,a[0],a[1]-49,108,49)});
X.drawImage(IMG.cenario,OBJ.indexOf('abrigo')*48,0,48,64,250,520,190,253);atlas('carro',300,980,2.4);atlas('lenha',560,760,2);
shadow(560,912,46);atlas('fogo'+(t*9|0)%6,560,930,2.8);LUZES.push([560,880,640+Math.sin(t*11)*16,1],[1500,760,300,.4]);
var b=decor84IM['wooden-bench'];if(b.width)X.drawImage(b,500,700,96,64);if(GOLPE.width){X.drawImage(GOLPE,(t*5|0)%6*32,0,32,32,380,806,112,112)}
b=decor84IM['street-lantern'];if(b.width)X.drawImage(b,1480,700,45,138);b=decor84IM['wooden-signpost'];if(b.width)X.drawImage(b,1330,900,85,100);X.restore();
escurece('rgba(10,12,44,.72)',0,0,1);W=salvo[0];P=salvo[1];cam=salvo[2];LUZES=salvo[3];clock=salvo[5]}
/* pausa o som e guarda o progresso quando o aplicativo sai da tela */
document.addEventListener('visibilitychange',function(){if(document.hidden){held={};running=false;if(G.playing&&P&&P.hp>0&&!SL)saveGame();if(AC&&AC.suspend)AC.suspend()}else if(AC&&AC.resume)AC.resume()});
