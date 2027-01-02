var STEP=0,ax=0,ay=0,fdt=.016,IMG={},ACT={a:0,t:0},cam=null,clock=0,lastHp=100,corpses=[];
['cenario','chao','icones'].forEach(n=>{IMG[n]=new Image();IMG[n].src='sprites/'+n+'.png'});
var OBJ='arvore0 arvore1 arvore2 pedra rocha arbusto ruina parede porta cerca bau caixa bancada cama abrigo fogueira nota paredep janela'.split(' ');
var ICO='madeira pedra comida agua machado picareta lanca tocha curativo reliquia vida fome sede energia ferro espada'.split(' ');
var light=document.createElement('canvas');light.width=light.height=128;(function(){var g=light.getContext('2d'),r=g.createRadialGradient(64,64,8,64,64,64);r.addColorStop(0,'#000');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128)})();
dark.width=480;dark.height=270;
function act(a){ACT={a:a,t:0}}
function icon(id,x,y,s){X.drawImage(IMG.icones,ICO.indexOf(id)*32,0,32,32,x,y,s,s)}
function frame(sheet,a,d,f,x,y){if(!IMG[sheet]||!IMG[sheet].width)return;X.drawImage(IMG[sheet],f*32,(a*4+d)*40,32,40,Math.round((x-32)*(CFG.zoom||1.25))/(CFG.zoom||1.25),Math.round((y-56)*(CFG.zoom||1.25))/(CFG.zoom||1.25),64,80)}
function dirOf(x,y){return Math.abs(x)>Math.abs(y)?(x<0?2:3):(y<0?1:0)}
function shadow(x,y,w){X.fillStyle='rgba(10,14,30,.3)';X.beginPath();X.ellipse(x,y,w,w*.35,0,0,7);X.fill()}
function hsh(x,y){return((x*73856093)^(y*19349663))>>>3}
var TRAILS=[[48,48,36,42],[36,42,20,36],[48,48,76,32],[48,48,78,72],[48,48,44,14]];
function trilhaEm(x,y){return TRAILS.some(t=>{var dx=t[2]-t[0],dy=t[3]-t[1],k=Math.max(0,Math.min(1,((x-t[0])*dx+(y-t[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-t[0]-k*dx,y-t[1]-k*dy)<.8})}
var TRILHA=null;function isTrail(x,y){if(!TRILHA){TRILHA=new Uint8Array(N*N);for(var b=0;b<N;b++)for(var a=0;a<N;a++)TRILHA[b*N+a]=trilhaEm(a,b)?1:0}return x>=0&&y>=0&&x<N&&y<N&&TRILHA[y*N+x]===1}
function animate(dt){clock+=dt;fdt=dt;ACT.t+=dt;var dist=Math.hypot(P.x-ax,P.y-ay),moving=dist>.3&&dist<60;ax=P.x;ay=P.y;if(moving)STEP+=dist;
if(P.hp<=lastHp-3&&P.hp>0)act(6);lastHp=P.hp;
if(ACT.a>2&&ACT.a<7&&ACT.t>.45)act(0);
if(ACT.a<3){var a=moving?(running&&P.en>1?2:1):0;if(a!==ACT.a)act(a);if(a&&CFG.part&&Math.random()<dt*(a===2?22:8))parts.push({x:P.x-P.dx*14,y:P.y+18,vx:Math.random()*30-15,vy:-70,l:.3,c:'#c9b48a'})}
if(CFG.part&&Math.random()<dt*2)parts.push({x:P.x+Math.random()*1200-600,y:P.y-400+Math.random()*500,vx:40,vy:-150,l:1.6,c:'#c9a23e'});
corpses=corpses.filter(c=>(c.t+=dt)<(c.k==='lobo'?BICHOS89.DURA:2.4))}
/* ===== chão: blocos de 8x8 quadrados desenhados uma vez e guardados ===== */
var ESTC=new Image(),ARV=new Image();ESTC.src='sprites/novo/chao_estacoes.png';ARV.src='sprites/novo/arvores.png';
var SEMG={};/* quadrados sem capim: arenas das lendas */
var BLOCO={},blocoN=0,blocoDe=null,LUZES=[],DESENHA_CHAO=[];
function sujaChao(){BLOCO={};blocoN=0}
function ehGrama(x,y){if(x<0||y<0||x>=N||y>=N)return true;var i=y*N+x;return W.g[i]===0&&!isTrail(x,y)&&!(P.road&&P.road[i])&&!P.floor[i]}
function ehAgua(x,y){return x>=0&&y>=0&&x<N&&y<N&&W.g[y*N+x]===1}
function pintaBloco(g,bx,by,est){g.imageSmoothingEnabled=false;
for(var v=0;v<8;v++)for(var u=0;u<8;u++){var x=bx*8+u,y=by*8+v;if(x>=N||y>=N)continue;var i=y*N+x,t=W.g[i],h=hsh(x,y),px=u*32,py=v*32,via=t===0&&(isTrail(x,y)||P.road&&P.road[i]),s,n;
function b(c,a,d,w,e){g.fillStyle=c;g.fillRect(px+a,py+d,w,e)}
if(t===1){/* margem: areia, linha molhada e espuma; a água aparece por baixo */
 var c=!ehAgua(x,y-1),f=!ehAgua(x,y+1),l=!ehAgua(x-1,y),r=!ehAgua(x+1,y);
 if(c){b('#cdbb80',0,0,32,5);b('#a8925c',0,5,32,1);b('rgba(225,242,250,.75)',(h%5)*3,7,14,1)}if(f){b('#d8c98e',0,30,32,2)}
 if(l){b('#d8c98e',0,0,4,32);b('#a8925c',4,c?5:0,1,32);b('rgba(225,242,250,.6)',6,6+h%9,1,10)}if(r){b('#d8c98e',28,0,4,32);b('#a8925c',27,c?5:0,1,32);b('rgba(225,242,250,.6)',25,10+h%9,1,10)}
 [[-1,-1,0,0],[1,-1,28,0],[-1,1,0,29],[1,1,28,29]].forEach(function(q){if(!ehAgua(x+q[0],y+q[1])&&ehAgua(x+q[0],y)&&ehAgua(x,y+q[1]))b('#d8c98e',q[2],q[3],4,q[3]?3:4)})}
else if(t===0&&!via)g.drawImage(ESTC,h%4*32,est*32,32,32,px,py,32,32);
else if(t===2){if(h%6){b('#797870',0,0,32,32);for(s=0;s<6;s++)b(s%2?'#85847b':'#6f6e67',(h>>>s*3)%15*2,(h>>>(s*3+5))%15*2,2,2)}else g.drawImage(IMG.chao,(8+h%2)*32,0,32,32,px,py,32,32);if(est===3)b('rgba(214,226,240,.42)',0,0,32,32)}
else{g.drawImage(IMG.chao,(via?11:x>52&&x<72?12:10)*32,0,32,32,px,py,32,32);if(est===3)b('rgba(214,226,240,.3)',0,0,32,32)}
if(P.floor[i]){if(FLOOR[P.floor[i]]<90)g.drawImage(IMG.chao,FLOOR[P.floor[i]]*32,0,32,32,px,py,32,32);else LAR101.piso(g,P.floor[i],x,y,px,py,h)}
else if(!ehGrama(x,y)&&!(window.ehPonte&&ehPonte(x,y)))for(n=0;n<4;n++){var d=[[0,-1],[0,1],[-1,0],[1,0]][n];if(ehGrama(x+d[0],y+d[1])&&(t!==1||n!==1))g.drawImage(ESTC,(7+n)*32,est*32,32,t===1?8:32,px,py-(t===1&&n===0?3:0),32,t===1?8:32)}
PEDRINHAS88(g,x,y,px,py,h)}}
function blocoChao(bx,by,est){var k=bx+','+by,c=BLOCO[k];if(c){c.uso=clock;return c}
if(blocoN>44){var velho=null;for(var j in BLOCO)if(!velho||BLOCO[j].uso<BLOCO[velho].uso)velho=j;c=BLOCO[velho];delete BLOCO[velho];blocoN--;c.getContext('2d').clearRect(0,0,256,256)}else{c=document.createElement('canvas');c.width=c.height=256}
pintaBloco(c.getContext('2d'),bx,by,est);c.uso=clock;BLOCO[k]=c;blocoN++;return c}
/* brilho quente das luzes, somado depois da escuridão */
var brilho=document.createElement('canvas');brilho.width=brilho.height=64;(function(){var g=brilho.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,170,70,.55)');r.addColorStop(.5,'rgba(255,130,40,.2)');r.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=r;g.fillRect(0,0,64,64)})();
function escurece(cor,cx,cy,z){D.globalCompositeOperation='source-over';D.clearRect(0,0,480,270);D.fillStyle=cor;D.fillRect(0,0,480,270);D.globalCompositeOperation='destination-out';var q=z/4;
LUZES.forEach(function(l){D.drawImage(light,(l[0]-cx-l[2])*q,(l[1]-cy-l[2])*q,l[2]*2*q,l[2]*2*q)});X.drawImage(dark,0,0,1920,1080);
X.globalCompositeOperation='lighter';LUZES.forEach(function(l){if(l[3]){var r=l[2]*.62;X.globalAlpha=Math.min(1,l[3]*1.15);X.drawImage(brilho,(l[0]-cx-r)*z,(l[1]-cy-r)*z,r*2*z,r*2*z)}});X.globalAlpha=1;X.globalCompositeOperation='source-over'}
/* ferramentas na mão. Cada uma: [desenho no atlas, escala, ponto do cabo onde a mão segura (x,y no desenho), direção do cabo para a ponta, inclinação em repouso] */
var FERR={machado:['t_wood-axe',.68,8,30,-.95,-.8],picareta:['t_pickaxe',.68,9,31,-.87,-.8],enxada:['t_hoe',.74,23,12,2.15,1.05],foice:['t_sickle',.56,17,36,-.95,-.8],regador:['t_watering-can',.52,4,14,0,0]};
/* as que usam o ícone 16x16: [lado, inclinação em repouso] */
var FERR_ICO={espada:[28,-.9],lanca:[44,-1.15],tocha:[28,-.9]};
/* centro da mão em cada quadro dos desenhos do personagem (pixels do quadro 32x32; frente, lado, costas) */
var MAO_PARADO=[[[19,19],[19,20],[20,20],[20,20],[19,20],[19,19]],[[19,19],[19,20],[20,20],[20,20],[19,20],[19,19]],[[11,19],[11,20],[11,19],[11,19],[11,20],[11,19]]],
MAO_ANDA=[[[20,17],[20,18],[20,19],[20,17],[20,18],[20,19]],[[20,17],[20,18],[20,19],[20,17],[19,18],[20,19]],[[11,17],[11,18],[11,19],[11,17],[11,18],[11,19]]],
MAO_GOLPE=[[[20,18],[20,19],[21,18],[20,19]],[[22,19],[21,18],[20,18],[20,19]],[[11,18],[11,18],[11,19],[11,19]]];
/* desenha com a mão em (x,y) e a ponta no ângulo g; esp espelha */
function ferramenta(id,x,y,g,esp,lado){var f=FERR[id],s=X.imageSmoothingEnabled;X.save();X.translate(x,y);if(esp)X.scale(-1,1);
if(f){var r=ATLAS85[f[0]];if(r&&ATLAS.width){X.rotate(g-f[4]);X.imageSmoothingEnabled=true;X.drawImage(ATLAS,r[0],r[1],r[2],r[3],-f[2]*f[1],-f[3]*f[1],r[2]*f[1],r[3]*f[1])}}
else{var t=lado||(FERR_ICO[id]||[30])[0];X.rotate(g+.785);X.imageSmoothingEnabled=false;(icon.cru||icon)(id,-t*.2,-t*.8,t)}
X.restore();X.imageSmoothingEnabled=s}
/* os dedos por cima do cabo */
function dedos(x,y){box(x-4,y-4,8,8,'#0e071b');box(x-3,y-3,6,6,'#f6ca9f')}
var MAOS=new Image(),GOLPE=new Image();MAOS.src='sprites/novo/player_maos.png';GOLPE.src='sprites/cute_player.png';
/* personagem com ferramenta: o mesmo desenho no mundo, nas cavernas e nas casas */
function desenhaJogador(){var a=ACT.a,d=dirOf(P.dx,P.dy),x=P.x,y=P.y,f=a===0?(clock*5|0)%6:a<3?(STEP/(a===2?22:17)|0)%6:Math.min(5,ACT.t*(a===7?5:14)|0),lado=d===1?2:d===0?0:1,esp=d===2,eq=a===7||P.sit!=null?null:P.eq,m;
function mao(p){return[x+(p[0]-16)*3*(esp?-1:1),y-48+p[1]*3]}
shadow(x,y+20,20);
if((a===3||a===5)&&MAOS.width&&P.sit==null){var q=Math.min(3,ACT.t/.1|0),k=Math.min(1,ACT.t/.34),esp_=eq==='espada';
 function corpo(){var s=X.imageSmoothingEnabled;X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(x),Math.round(y));if(esp)X.scale(-1,1);X.drawImage(esp_?GOLPE:MAOS,q*32,(esp_?192:0)+lado*32,32,32,-48,-48,96,96);X.restore();X.imageSmoothingEnabled=s}
 function arma(){if(!eq||esp_||eq==='regador')return;m=mao(MAO_GOLPE[lado][q]);
  if(eq==='lanca'){var av=Math.sin(k*3.14)*18-4,lx=Math.sin(k*3.14)*14-10,g0=[1.57,-1.57,0,0][d];ferramenta(eq,m[0]+[0,0,-lx,lx][d],m[1]+[av,-av,0,0][d],g0,esp,50);if(d!==1)dedos(m[0]+[0,0,-lx,lx][d],m[1]+[av,0,0,0][d]);return}
  /* arco do golpe: erguida ao lado da cabeça, desce até o alvo; a mão sobe um pouco no começo */
  var e=k*k*(3-2*k),ang=[-1.15+e*2.6,2.6+e*1.6,-1.3+e*1.95,-1.3+e*1.95][d],mx=m[0]+[2,-3-e*3,-2-(1-e)*3,2+(1-e)*3][d],my=m[1]-(d===1?e:1-e)*7;
  ferramenta(eq,mx,my,ang,esp);if(d!==1)dedos(mx,my)}
 if(d===1)arma();corpo();if(d!==1)arma();return}
function segura(){if(!eq)return;m=mao((a===1||a===2?MAO_ANDA:MAO_PARADO)[lado][f]);var t=FERR[eq];ferramenta(eq,m[0],m[1],t?t[5]:(FERR_ICO[eq]||[0,-.9])[1],esp||d===1);if(d!==1)dedos(m[0],m[1])}
if(d===1)segura();frame('player',a,d,f,x,y);if(d!==1)segura()}
function ventoForca(){return window.VENTO84?VENTO84():0}
function drawArvore(q){var e=season(),h=q.h%3;if(h===1&&e!==3&&q.h%9!==1)h=q.h%2*2;/* árvore seca é rara fora do inverno */
var x=q.x+32-54,y=q.oy+64-144,f=ventoForca(),a=(1.1+f*1.9)*(h===1?.35:1),s=Math.sin(clock*(1.3+f*.5)+q.h%17)*a+Math.sin(clock*.7+q.h%11)*a*.4+f*1.5,im=ARV.width?ARV:IMG.cenario,l=ARV.width?e*64:0;
X.drawImage(im,h*48,l,48,20,x+s,y,108,45);X.drawImage(im,h*48,l+20,48,20,x+s*.55,y+45,108,45);X.drawImage(im,h*48,l+40,48,24,x+s*.15,y+90,108,54)}
function drawWorld(){var z=CFG.zoom||1.25,vw=1920/z,vh=1080/z,F=window.FOCO98&&FOCO98()||P,tx=Math.max(0,Math.min(N*T-vw,F.x-vw/2)),ty=Math.max(0,Math.min(N*T-vh,F.y-vh/2));
if(!cam||Math.hypot(cam.x-tx,cam.y-ty)>600)cam={x:tx,y:ty};var sm=1-Math.exp(-12*fdt);cam.x+=(tx-cam.x)*sm;cam.y+=(ty-cam.y)*sm;
var cx=Math.round(cam.x*z)/z,cy=Math.round(cam.y*z)/z,list=[],est=season(),x,y,i,o,h,t;LUZES=[[P.x,P.y,P.eq==='tocha'||count('lanterna')?340:150,P.eq==='tocha'||count('lanterna')?.5:0]];
if(!blocoDe||blocoDe[0]!==W||blocoDe[1]!==est||blocoDe[2]!==P.road){blocoDe=[W,est,P.road];sujaChao()}
X.save();X.scale(z,z);X.translate(-cx,-cy);
var x0=Math.max(0,(cx/T|0)-1),x1=Math.min(N,(cx+vw)/T+1),y0=Math.max(0,cy/T|0),y1=Math.min(N,(cy+vh)/T+2);
for(y=y0;y<y1;y++)for(x=x0;x<x1;x++)if(W.g[y*N+x]===1)X.drawImage(IMG.chao,(4+((clock*4+x+y)|0)%4)*32,0,32,32,x*T,y*T,T,T);
for(y=cy/512|0;y*512<cy+vh&&y*8<N;y++)for(x=cx/512|0;x*512<cx+vw&&x*8<N;x++)X.drawImage(blocoChao(x,y,est),x*512,y*512,512,512);
DESENHA_CHAO.forEach(function(f){f(list)});
for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){i=y*N+x;o=W.o[i];h=hsh(x,y);
if(W.g[i]===3&&window.ehPonte&&ehPonte(x,y))desenhaPonte(x,y);
else if(!o&&h%7<2&&!SEMG[i]&&ehGrama(x,y))X.drawImage(ESTC,(h%59===1?5+h%2:4)*32,est*32,32,32,x*T+Math.sin(clock*2+x)*2,y*T,T,T);
if(o)list.push({y:o.t==='pedra'?y*T+38+((h>>>8)%7)-3:o.t==='portao'?y*T+(o.open?8:36):y*T+60,o:o,x:x*T,oy:y*T,h:h})}
foes.forEach(e=>{if(e.px===undefined){e.px=e.x;e.py=e.y;e.ph=e.hp;e.dor=0;e.d=0}var dx=e.x-e.px,dy=e.y-e.py,m=Math.hypot(dx,dy)/Math.max(.001,fdt);if(m>18)e.d=dirOf(dx,dy);if(e.hp<e.ph){e.dor=.3;e.hurt=clock}e.dor-=fdt;e.px=e.x;e.py=e.y;e.ph=e.hp;
var a=e.dor>0?6:e.c>.75?3:m>96?2:m>6?1:0;if(a===3)e.d=e.ax!=null?dirOf(e.ax-e.x,e.ay-e.y):dirOf(P.x-e.x,P.y-e.y);list.push({y:e.y+20,e:e,a:a,f:a===3?Math.min(5,(1.2-e.c)*13|0):(clock*(a===2?14:8)+e.w*9|0)%6})});
/* mortos ficam no chão: desenhados antes de tudo que está em pé */corpses.forEach(c=>list.push({y:c.y-1e5,c:c}));ABATIDOS.forEach(a=>list.push({y:a.y-1e5,an:a}));list.push({y:P.y+20,p:1});/* só quem está na tela (com folga para nomes e balões) */var naTela=a=>a.x>cx-260&&a.x<cx+vw+260&&a.y>cy-200&&a.y<cy+vh+260;P.npc.forEach(a=>{if(a.dentro==null&&naTela(a))list.push({y:a.y+20,np:a})});P.an.concat(wild,VIAJ82()).forEach(a=>{if(naTela(a))list.push({y:a.y+20,an:a})});
list.sort((a,b)=>a.y-b.y).forEach(q=>{if(q.fn)q.fn();else if(q.o&&window.drawWall&&drawWall(q)){}else if(q.o){var o=q.o,tree=o.t==='arvore';
X.globalAlpha=o.open?.35:(tree&&Math.abs(P.x-q.x-32)<50&&P.y<q.y&&P.y>q.y-130?.45:1);shadow(q.x+32,q.oy+58,tree?34:24);
if(tree)drawArvore(q);else if(OBJ.indexOf(o.t)>=0)X.drawImage(IMG.cenario,OBJ.indexOf(o.t)*48,0,48,64,q.x-16,q.oy-64,96,128);X.globalAlpha=1}
else if(q.e){var e=q.e;if(!e.semS)shadow(e.x,e.y+20,e.chefe?58:20);X.globalAlpha=q.a===6?.6:1;frame(e.k,q.a,e.d,q.f,e.x,e.y);X.globalAlpha=1;if(!e.chefe&&!e.eco&&(e.hp<(e.max||KIND[e.k][0])||Math.hypot(e.x-P.x,e.y-P.y)<420)){var tp={golem:90,orc:76,bruto97:112}[e.k]||62;box(e.x-30,e.y-tp,60,8,'#200c12');box(e.x-29,e.y-tp+1,58*Math.max(0,e.hp)/(e.max||KIND[e.k][0]),6,'#e8504a')}}
else if(q.c)frame(q.c.k,7,q.c.d,Math.min(5,q.c.t*9|0),q.c.x,q.c.y);
else if(q.an)drawAnimal(q.an);else if(q.np)drawNpc(q.np);else desenhaJogador()});
if(window.drawRoofs)drawRoofs();
if(placing){var fr=front(),px=fr%N*T,py=(fr/N|0)*T;X.globalAlpha=.6;box(px,py,T,T,canPlace()?'#4f4':'#f44');if(window.BLOCOS85&&BLOCOS85[placing])thumb(placing,px,py-10,64);else if(OBJ.indexOf(placing)>=0)X.drawImage(IMG.cenario,OBJ.indexOf(placing)*48,0,48,64,px-16,py-64,96,128);X.globalAlpha=1}
parts.forEach(p=>box(p.x,p.y,6,6,p.c));X.restore();
var hr=G.time%1440/60,ne=CLIMA94.noite(),k=hr<5||hr>20?ne:hr<7?ne*(7-hr)/2:hr>18?ne*(hr-18)/2:0,warm=Math.max(0,1-Math.abs(hr-18)/1.5,1-Math.abs(hr-6.5)/1.5);
if(warm>0)box(0,0,1920,1080,'rgba(255,130,50,'+warm*.16+')');
if(k){LUZES.forEach(function(l){if(l[3])l[3]*=k});escurece('rgba(12,14,52,'+k+')',cx,cy,z)}}
function panel(x,y,w,h,on){box(x,y,w,h,on?'#ffd23f':'#c9a86a');box(x+4,y+4,w-8,h-8,'#182233ee')}
function drawHUD(){panel(76,54,450,252);[['vida',P.hp,'#e0504a','Vida'],['fome',P.food,'#e0a040','Fome'],['sede',P.water,'#48a8e0','Sede'],['energia',P.en,'#8ac850','Energia']].forEach((b,i)=>{var y=68+i*48;icon(b[0],92,y,40);box(146,y+6,356,30,'#0a0f18');box(149,y+9,Math.max(0,b[1])*3.5,24,b[2]);box(149,y+9,Math.max(0,b[1])*3.5,7,'#fff4');text(b[3]+' '+Math.ceil(b[1]),158,y+29,22)});
var h=G.time%1440;text(P.temp.toFixed(0)+' °C   Dia '+(1+Math.floor(G.time/1440))+'   '+(h/60|0)+':'+('0'+(h%60|0)).slice(-2),300,290,28,'#ffe9b0','center');
if(Q[P.q]){var q=Q[P.q],ob=q[2].filter(function(o){return(P.stats[o[1]]||0)<o[2]})[0];panel(76,320,450,86);text(q[0],96,354,26,'#ffd23f');if(ob)text(ob[0]+' '+(P.stats[ob[1]]||0)+'/'+ob[2],96,390,20)}var pr=prompt_();if(pr)dica(pr);
drawMap(1648,70,2);
for(var i=0;i<6;i++){var x=525+i*146,s=P.inv[i];panel(x,916,138,112,i===P.hot);if(s){icon(s.id,x+37,924,64);var um=s.n===1&&TOOLS.indexOf(s.id)>=0;if(!um)text('x'+s.n,x+126,1012,26,'#ffd23f','right');text(IT[s.id].replace("Semente: ",""),x+12,1012,19,null,null,um?116:74)}}}
