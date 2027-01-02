/* ===== v98: cavernas com identidade própria =====
   k 0 a 2: cavernas de sempre, com o mapa antigo intacto (o save guarda posições) e uma parte nova ao sul (y de 21 a 44).
   k 10 a 12: a masmorra embaixo de cada uma (chefes e inimigos em masmorras98.js).
   O chão e as paredes são montados uma vez por visita numa tela de 32 px por bloco, ampliada 2x como o resto do jogo.
   Save: P.cav98 = {ch:{k:{v vitórias,d dia}}, seg:{k:1}, raro:{k:1}, ent:{k:dia}, vis:{k:[linhas]}}. */
var CAV98;
(function(){
var M=48;/* lado do mapa usado */
var TEMA=[
{n:'Caverna do Bosque',s:'Raízes velhas e cogumelos que brilham',m:'Ninho da Rainha',ms:'Teias por toda parte. Algo enorme respira lá dentro.',raro:'Jardim Luminoso',gema:'ambar98',
 topo:['#27332b','#2f3d32','#38493a'],te:'#121a16',face:['#4c5c46','#5d6f51','#70845f'],fe:'#1f2a21',chao:['#4b3f2e','#544733','#5f5039'],laje:['#46503c','#505b44','#5b674d'],luz:'#6fe08a',esc:'rgba(5,18,13,.8)',liq:['#1f5a52','#2c7a68','#57b08c'],cris:'#4fd06a',bri:'#8ff0a0'},
{n:'Gruta do Leste',s:'Cristais antigos cantam no escuro',m:'Salão de Cristal',ms:'As paredes refletem alguém que não é você.',raro:'Geodo Azul',gema:'safira98',
 topo:['#222a4c','#29335c','#33406f'],te:'#10142b',face:['#414f86','#50619e','#6678b8'],fe:'#1a2144',chao:['#3a4270','#434c7e','#4d588c'],laje:['#45508a','#505c98','#5d6aa8'],luz:'#6fb4ff',esc:'rgba(8,9,42,.76)',liq:['#1d4c8f','#2b6cb8','#7cc4f0'],cris:'#5a8cff',bri:'#a8d4ff'},
{n:'Mina Funda',s:'Trilhos parados e calor que sobe do poço',m:'Poço do Capataz',ms:'O turno da noite ainda trabalha.',raro:'Veio Vermelho',gema:'rubi98',
 topo:['#2f2422','#3a2d28','#47372f'],te:'#150e0d',face:['#5d4539','#705443','#866651'],fe:'#271a16',chao:['#4c3c35','#57453c','#625044'],laje:['#574840','#64534a','#726055'],luz:'#ff8a3c',esc:'rgba(24,8,4,.82)',liq:['#b8340f','#e8641c','#ffc14a'],cris:'#e0484e',bri:'#ffb070'}];
function masm(k){return k>=10&&k<13}
function nossa(){return !!(P&&P.cv&&(P.cv.k<3||masm(P.cv.k)))}
function tema(){return P.cv.k%10}
function S(){var s=P.cav98||(P.cav98={});['ch','seg','raro','ent','vis'].forEach(function(k){s[k]=s[k]||{}});return s}
TEMA.forEach(function(t,k){CVN[10+k]=t.m});

/* ---------- itens ---------- */
var GEM={ambar98:['Âmbar','g_topaz','Resina antiga da Caverna do Bosque. Vai em amuletos.'],safira98:['Safira','g_sapphire','Pedra azul da Gruta do Leste. Vai em amuletos.'],rubi98:['Rubi','g_ruby','Pedra quente da Mina Funda. Vai em amuletos.'],nucleo98:['Núcleo ancestral','g_crystal-ball','Cai dos chefes das masmorras. Dá força aos amuletos.']};
for(var g in GEM){IT[g]=GEM[g][0];CAT[g]=1;DESC[g]=GEM[g][2];ICONE85[g]=GEM[g][1]}
IT.cogumelo98='Cogumelo luminoso';CAT.cogumelo98=2;DESC.cogumelo98='Comestível: +12 de fome e +6 de energia.';
var AMU={amu_ambar98:['Amuleto de âmbar','ambar98','Na mochila, cura 1 de vida a cada 3 segundos se você não estiver com fome.'],amu_safira98:['Amuleto de safira','safira98','Na mochila, reduz 20% do dano de criaturas.'],amu_rubi98:['Amuleto de rubi','rubi98','Na mochila, seus golpes causam 30% mais dano.']};
for(g in AMU){IT[g]=AMU[g][0];CAT[g]=6;DESC[g]=AMU[g][2];var c0={nucleo98:1,ferro:2};c0[AMU[g][1]]=5;REC.push([g,c0])}
var ic=icon;icon=function(id,x,y,s){var a=AMU[id],u=s/16;if(a){X.strokeStyle='#24160f';X.lineWidth=2.6*u;X.beginPath();X.ellipse(x+8*u,y+5.5*u,5*u,4.5*u,0,0,7);X.stroke();X.strokeStyle='#d9b45a';X.lineWidth=1.2*u;X.stroke();box(x+3.6*u,y+7*u,8.8*u,8*u,'#24160f');box(x+4.4*u,y+7.8*u,7.2*u,6.4*u,'#c9952e');return atlasIco(GEM[a[1]][1],x+4.6*u,y+7.6*u,6.8*u)}
if(id==='cogumelo98'){var c=cogu(0),z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x+s*.04,y+s*.02,s*.92,s*.92);X.imageSmoothingEnabled=z;return}ic(id,x,y,s)};
var us=useSlot;useSlot=function(i){var s=P.inv[i];if(!s||s.id!=='cogumelo98')return us(i);if(P.food>=100&&P.en>=100)return toast('Você não precisa disso agora');P.food=Math.min(100,P.food+12);P.en=Math.min(100,P.en+6);take('cogumelo98',1);toast('Comeu: Cogumelo luminoso');beep(520,.1)};
var da=danoArma;danoArma=function(){return da()*(count('amu_rubi98')?1.3:1)};

/* ---------- pincéis ---------- */
function tela(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
/* desenho em pontos com contorno automático, como os bichos originais do jogo */
function pix(w,h,fn,out){var px=new Array(w*h);function p(x,y,k){x=Math.round(x);y=Math.round(y);if(x>0&&y>0&&x<w-1&&y<h-1)px[y*w+x]=k}
function E(cx,cy,rx,ry,k){for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){var u=(x-cx)/rx,v=(y-cy)/ry;if(u*u+v*v<=1.05){var l=v+u*.35;p(x,y,typeof k==='string'?k:l<-.45?k[0]:l>.4?k[2]:k[1])}}}
function R(k,x,y,a,b){for(var j=0;j<b;j++)for(var i=0;i<a;i++)p(x+i,y+j,k)}
function L(k,x0,y0,x1,y1,g){var n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(var i=0;i<=n;i++)R(k,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),g||1,g||1)}
fn(E,R,L,p);var c=tela(w,h),q=c.getContext('2d'),o=out||'#1c1418';for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x,k=px[i];if(!k&&(x&&px[i-1]||x<w-1&&px[i+1]||px[i-w]||px[i+w]))k=o;if(k){q.fillStyle=k;q.fillRect(x,y,1,1)}}return c}
function por(c,x,y,e,esp,al){e=e||2;var s=X.imageSmoothingEnabled;X.save();X.imageSmoothingEnabled=false;if(al!=null)X.globalAlpha*=al;X.translate(Math.round(x),Math.round(y));if(esp)X.scale(-1,1);X.drawImage(c,-c.width*e/2,-c.height*e,c.width*e,c.height*e);X.restore();X.imageSmoothingEnabled=s}
var MEMO={};function memo(k,fn){return MEMO[k]||(MEMO[k]=fn())}
function hx(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
/* textura de pedra em 128x128 que se repete sem emenda: células irregulares com luz em cima e sombra embaixo */
function pedra(sem,cel,tons,borda,forca){var n=128/cel,r=rng(sem*7919+13),P_=[],c=tela(128,128),g=c.getContext('2d'),im=g.createImageData(128,128),t=tons.map(hx),b=hx(borda);r();r();
for(var i=0;i<n*n;i++)P_.push([(.15+r()*.7)*cel,(.15+r()*.7)*cel,r()*tons.length|0]);
for(var y=0;y<128;y++)for(var x=0;x<128;x++){var gx=x/cel|0,gy=y/cel|0,d1=1e9,d2=1e9,m=null,mx=0,my=0;for(var q=-1;q<=1;q++)for(var w=-1;w<=1;w++){var a=(gx+w+n)%n,h=(gy+q+n)%n,pt=P_[h*n+a],dx=x-((gx+w)*cel+pt[0]),dy=(y-((gy+q)*cel+pt[1]))*1.15,d=Math.sqrt(dx*dx+dy*dy);if(d<d1){d2=d1;d1=d;m=pt;mx=dx;my=dy}else if(d<d2)d2=d}
var k=(y*128+x)*4,v=t[m[2]],e=d2-d1,f=1;if(e<1.5){v=b}else if(e<3.2)f=mx+my<0?1+.28*forca:1-.3*forca;else if(mx+my<-cel*.38)f=1+.12*forca;else if(mx+my>cel*.42)f=1-.14*forca;if((x*31+y*17+((x*y)&7))%29===0)f*=1-.1*forca;
for(q=0;q<3;q++)im.data[k+q]=Math.min(255,v[q]*f);im.data[k+3]=255}g.putImageData(im,0,0);return c}
/* chão batido: manchas suaves, pedrinhas e riscos */
function terra(sem,tons){var c=pedra(sem,32,tons,tons[1],.35),g=c.getContext('2d'),r=rng(sem*131+7),e=hx(tons[0]).map(function(v){return v*.72|0}),l=hx(tons[2]).map(function(v){return Math.min(255,v*1.18|0)});for(var n=0;n<150;n++){var x=r()*126|0,y=r()*126|0,k=r();g.fillStyle='rgb('+(k<.5?e:l)+')';if(k<.16){g.fillRect(x,y,3,2);g.fillStyle='rgb('+l+')';g.fillRect(x,y,2,1)}else g.fillRect(x,y,k<.7?1:2,1)}return c}
/* lajes de masmorra: blocos de 32x16 desencontrados, com rachaduras */
function lajes(sem,tons){var c=tela(128,128),g=c.getContext('2d'),r=rng(sem*53+5);r();for(var y=0;y<8;y++)for(var x=-1;x<4;x++){var X0=x*32+(y%2?16:0),t=tons[r()*3|0],e='rgb('+hx(tons[0]).map(function(v){return v*.55|0})+')';[X0,X0+128].forEach(function(u){g.fillStyle=e;g.fillRect(u,y*16,32,16);g.fillStyle=t;g.fillRect(u+1,y*16+1,30,14);g.fillStyle='rgba(255,255,255,.13)';g.fillRect(u+1,y*16+1,30,1);g.fillRect(u+1,y*16+1,1,14);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(u+1,y*16+13,30,2)});if(r()<.3){g.fillStyle=e;var a=X0+6+r()*14|0;for(var n=0;n<7;n++)g.fillRect((a+n+128)%128,y*16+3+((n*5)%4)+n/2|0,1,2)}}return c}
function tex(k,m){return memo('tx'+k+m,function(){var t=TEMA[k];return{topo:pedra(11+k,16,t.topo,t.te,1),face:pedra(31+k,m?16:21.333333333333332,t.face,t.fe,1.15),chao:m?lajes(51+k,t.laje):terra(71+k,t.chao)}})}

/* ---------- peças de arte ---------- */
function cogu(v){return memo('cg'+v,function(){var c=[['#8ff7ff','#37b6c4','#1d7486'],['#b6ff9a','#52c26a','#2b7a4a'],['#ffb0a0','#d8483c','#8f2430']][v%3];return pix(32,32,function(E,R){E(16,24,4,6,['#fff3d6','#dcc6a0','#a68a68']);E(16,13,12,8,c);R('#dcc6a0',10,19,12,2);R('#a68a68',10,20,12,1);[[10,11],[17,8],[22,13],[14,15]].forEach(function(q){R('#fffbe8',q[0],q[1],3,2)})})})}
function cristais(k){return memo('cr'+k,function(){var t=TEMA[k],b=hx(t.cris),f=function(m){return'rgb('+b.map(function(v){return Math.min(255,v*m+(m>1?30:0))|0})+')'},a=f(1.5),m=f(1),e=f(.55);return pix(40,44,function(E,R,L,p){function ponta(x,y,w,h,inc){for(var j=0;j<h;j++){var l=j<w?Math.max(1,j/w*w|0):w,cx=x+inc*(h-j)/h*6;for(var i=0;i<l;i++)p(cx-l/2+i,y+j,i<l*.35?a:i>l*.68?e:m)}}ponta(11,16,7,25,-1);ponta(29,18,7,23,1);ponta(20,3,10,38,0);ponta(15,24,6,17,-.3);ponta(26,27,6,14,.4);R('#ffffff',18,9,1,7)})})}
function veio(k){return memo('ve'+k,function(){var t=TEMA[k],g=[['#ffe08a','#f0a020','#a85c10'],['#bfe0ff','#4a86f0','#1f3fa0'],['#ffc0b8','#e8363e','#8c1420']][k];return pix(40,36,function(E,R,L,p){E(20,24,17,10,t.face.slice().reverse());E(13,18,9,8,t.face.slice().reverse());E(26,17,9,9,t.face.slice().reverse());[[9,17],[19,11],[27,15],[15,25],[25,26],[32,24]].forEach(function(q){for(var j=0;j<6;j++){var l=j<3?j+1:6-j;for(var i=-l;i<l;i++)p(q[0]+i,q[1]+j,i<-l/3?g[0]:i>l/3?g[2]:g[1])}p(q[0]-1,q[1]+1,'#ffffff')})})})}
function bau(tipo,ab){return memo('bu'+tipo+ab,function(){var c=tipo===2?['#ffe79a','#e0a92e','#96651a']:tipo===1?['#b49ae0','#7a58b8','#4a3078']:['#c98a52','#96602f','#5f3a1c'],f=tipo===2?['#fff8d8','#c8442c','#7a2016']:['#ffe79a','#d8a030','#8a5c18'];return pix(40,40,function(E,R){R(c[1],6,20,28,15);R(c[0],6,20,28,2);R(c[2],6,32,28,3);if(ab){R(c[2],6,7,28,10);R(c[1],6,5,28,4);R('#2a1810',8,15,24,5);R('#ffd23f',10,15,20,4);[[12,13],[18,12],[24,13],[28,14]].forEach(function(q){R('#fff0a8',q[0],q[1],2,2)})}else{R(c[1],6,11,28,9);R(c[0],8,9,24,3);R(c[2],6,18,28,2)}[9,28].forEach(function(x){R(f[1],x,ab?20:10,3,ab?15:25);R(f[0],x,ab?20:10,1,ab?15:25)});if(!ab){R(f[1],17,17,6,7);R(f[0],17,17,6,2);R('#24160f',19,20,2,3)}})})}
function pedestal(){return memo('pd',function(){return pix(48,16,function(E,R){R('#9a9fa8',3,3,42,5);R('#c4c8cf',3,3,42,1);R('#6c717a',5,8,38,6);for(var n=0;n<4;n++)R('#4c5058',13+n*9,8,1,6)})})}
function escada(sobe){return memo('es'+sobe,function(){return sobe?pix(32,64,function(E,R){R('#a8713f',6,2,4,60);R('#d09a5e',6,2,1,60);R('#a8713f',22,2,4,60);R('#d09a5e',22,2,1,60);for(var y=6;y<60;y+=8){R('#d09a5e',9,y,14,3);R('#7d4f2b',9,y+2,14,1)}}):pix(40,36,function(E,R){R('#6c717a',2,2,36,32);R('#9a9fa8',2,2,36,2);R('#0a080c',6,6,28,26);for(var n=0;n<5;n++){R(['#8b9099','#6f747d','#555962','#3c3f47','#26282e'][n],6,27-n*5,28,4);R(['#b8bcc4','#8b9099','#6f747d','#4c5058','#33353c'][n],6,27-n*5,28,1)}})})}
function alavanca(on){return memo('al'+on,function(){return pix(32,36,function(E,R,L){R('#6c717a',6,24,20,9);R('#9a9fa8',6,24,20,2);R('#3c3f47',13,22,6,4);L('#a8713f',16,23,on?25:7,9,2);E(on?25:7,8,3,3,on?['#c8ffb0','#5fd06a','#2b7a4a']:['#ffb0a0','#d8483c','#8f2430'])})})}
function portao(k){return memo('pt'+k,function(){var t=TEMA[k];return pix(32,48,function(E,R){R('#3c3f47',1,2,30,45);for(var n=0;n<5;n++){R('#8f969c',3+n*6,3,3,43);R('#dfe6ee',3+n*6,3,1,43)}R('#656b72',1,12,30,4);R('#656b72',1,34,30,4);R('#b9bfc4',1,12,30,1);R('#b9bfc4',1,34,30,1);E(16,24,6,6,['#fff',t.cris,t.fe]);R('#24160f',15,22,2,5)})})}
function rachado(k){return memo('rc'+k,function(){return pix(32,44,function(E,R,L){var f=TEMA[k].face;E(16,24,15,19,[f[2],f[1],f[0]]);var e='#120c0e';L(e,15,7,12,16,2);L(e,12,16,19,24,2);L(e,19,24,14,33,2);L(e,14,33,18,42,2);L(e,12,16,6,20,1);L(e,19,24,26,21,1);L(e,14,33,8,37,1)})})}
function tocha(){return memo('tc',function(){return pix(16,24,function(E,R){R('#7d4f2b',7,8,3,13);R('#d09a5e',7,8,1,13);R('#656b72',5,6,7,4);R('#b9bfc4',5,6,7,1);R('#656b72',6,15,5,2)})})}
function teia(){return memo('te',function(){var c=tela(32,32),g=c.getContext('2d');g.strokeStyle='rgba(225,235,230,.55)';g.lineWidth=1;g.beginPath();[[32,4],[30,22],[20,32],[4,32]].forEach(function(p){g.moveTo(.5,.5);g.lineTo(p[0],p[1])});[8,15,23].forEach(function(r){g.moveTo(r,1);g.quadraticCurveTo(r*.72,r*.34,r*.72,r*.6);g.quadraticCurveTo(r*.42,r*.52,r*.5,r*.84);g.quadraticCurveTo(r*.2,r*.7,1,r)});g.stroke();return c})}
function carrinho(){return memo('cm',function(){return pix(40,34,function(E,R){R('#656b72',4,8,32,17);R('#9aa4b0',4,8,32,3);R('#474c52',4,21,32,4);R('#8f969c',9,12,3,9);R('#8f969c',28,12,3,9);E(12,7,6,4,['#b9bfc4','#8f969c','#5f6975']);E(23,6,8,5,['#ff9a7a','#c8442c','#7a2016']);E(11,28,4,4,['#9aa4b0','#5f6975','#33373d']);E(29,28,4,4,['#9aa4b0','#5f6975','#33373d'])})})}

/* ---------- geração ---------- */
function cavar(c){var r={};
r.p=function(x,y){x|=0;y|=0;if(x<2||y<2||x>M-3||y>M-3)return;var i=y*N+x;if(c.g[i]===1){c.g[i]=2;c.novo.push(i)}c.liq[i]=0};
r.ret=function(a,b,w,h){for(var y=b;y<b+h;y++)for(var x=a;x<a+w;x++)r.p(x,y)};
r.ova=function(cx,cy,rx,ry,irr){for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){var u=(x-cx)/rx,v=(y-cy)/ry;if(u*u+v*v<=1+(irr?((hsh(x,y)%100)/100-.6)*irr:0))r.p(x,y)}};
r.oct=function(cx,cy,q){for(var y=-q;y<=q;y++)for(var x=-q;x<=q;x++)if(Math.abs(x)+Math.abs(y)<=q*1.45)r.p(cx+x,cy+y)};
r.liq=function(cx,cy,rx,ry){for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){var u=(x-cx)/rx,v=(y-cy)/ry,i=y*N+x;if(u*u+v*v<=1){c.g[i]=1;c.liq[i]=1}}};return r}
function id(x,y){return y*N+x}
/* parte nova das três cavernas */
var NOVA=[
function(c,d){d.ret(20,20,2,6);d.ova(20,31,12,6.3,.5);d.ova(33,28,4,3,.3);d.liq(24,32,3.3,1.7);d.ret(8,33,3,2);d.ova(6,36,3.2,3.4,.2);d.ret(19,36,3,4);d.ova(20,42,4,2.4,.2);d.ret(31,33,4,1);d.ret(36,32,5,4);
return{seg:[35,33],segS:[36,32,5,4],raro:[3,33,7,8],desc:[20,43],bauR:[5,35],bauS:[39,33],veio:[[4,38],[7,38],[8,35],[38,35],[29,27]],cogu:[[12,29],[15,34],[28,28],[10,32],[17,28],[35,28],[26,35],[5,39],[8,38]]}},
function(c,d){d.ret(20,20,2,4);d.oct(20,27,4);d.ret(25,28,3,2);d.oct(32,31,5);d.ret(12,27,4,2);d.oct(9,30,5);d.liq(9,30.5,2.4,1.6);d.ret(31,36,2,2);d.oct(31,41,3);d.ret(8,35,2,3);d.oct(9,40,3);d.ret(38,30,2,1);d.ret(41,28,4,5);
return{seg:[40,30],segS:[41,28,4,5],raro:[5,37,9,7],desc:[31,43],bauR:[9,42],bauS:[43,30],veio:[[7,39],[11,39],[8,41],[43,32],[34,34]],cogu:[],cri:[[18,24],[23,29],[29,28],[35,28],[29,34],[6,28],[12,32],[33,42],[7,41]]}},
function(c,d){d.ret(20,20,2,6);d.ret(5,25,36,4);d.ret(7,29,3,10);d.ret(30,29,3,10);d.ret(7,38,27,4);d.ret(13,32,7,4);d.ret(16,36,1,2);d.ret(31,42,3,2);d.liq(24.5,34,3.4,2.2);d.ret(33,33,3,1);d.ret(37,31,5,5);
return{seg:[36,33],segS:[37,31,5,5],raro:[12,31,9,6],desc:[32,43],bauR:[16,32],bauS:[40,32],veio:[[13,33],[19,33],[13,35],[40,35],[6,28]],cogu:[],trilho:[[5,26,36,0],[8,27,13,1],[31,27,13,1],[8,40,26,0]],cart:[[11,26],[36,26],[14,40]]}}];
function gerarNova(c,k){c.liq={};c.novo=[];var d=cavar(c),r=NOVA[k](c,d),l=0;c.info=r;
function bota(p,o){var i=id(p[0],p[1]);if(c.g[i]!==2)d.p(p[0],p[1]);c.o[i]=o}
bota(r.seg,{t:'segredo98'});bota(r.desc,{t:'descida98'});bota(r.bauR,{t:'bau98',r:0});bota(r.bauS,{t:'bau98',r:1});
r.veio.forEach(function(p){bota(p,{t:'veio98',g:k})});r.cogu.forEach(function(p,n){bota(p,{t:'cogu98',v:n%2})});(r.cri||[]).forEach(function(p){bota(p,{t:'cristal'})});(r.cart||[]).forEach(function(p){bota(p,{t:'carro98'})})
c.sp=c.sp.concat(c.novo.filter(function(i){return c.g[i]===2&&!c.o[i]&&!dentro(i,r.segS)&&!(i%N>=18&&i%N<=23&&(i/N|0)<24)}));return c}
function dentro(i,a){var x=i%N,y=i/N|0;return x>=a[0]&&y>=a[1]&&x<a[0]+a[2]&&y<a[1]+a[3]}
/* masmorra: salão, duas alas com alavanca, portão e arena do chefe; a forma das salas muda em cada tema */
function gerarMasm(k){var c={seed:surf.seed,diff:{},seen:{},g:[],o:{},liq:{},novo:[]},t=k-10,d=cavar(c);for(var i=0;i<N*N;i++)c.g[i]=1;
function sala(x,y,w,h){if(t===0)d.ova(x+(w-1)/2,y+(h-1)/2,w/2+.3,h/2+.3,.12);else if(t===1){for(var b=0;b<h;b++)for(var a=0;a<w;a++){var q=Math.min(a,w-1-a)+Math.min(b,h-1-b);if(q>1)d.p(x+a,y+b)}}else d.ret(x,y,w,h)}
sala(16,36,9,7);d.ret(19,32,3,6);sala(13,26,15,8);d.ret(9,29,6,2);sala(3,25,8,10);d.ret(26,29,6,2);sala(30,25,8,10);d.ret(20,21,1,6);sala(9,6,23,16);d.ret(18,19,5,3);d.ret(38,29,1,1);d.ret(40,27,4,5);
if(t===2){d.liq(13,13,1.2,1.2);d.liq(27,13,1.2,1.2)}else if(t===0){d.liq(12.5,17.5,1.6,1.1)}
function o(x,y,v){d.p(x,y);c.o[id(x,y)]=v}
o(20,37,{t:'subida98'});o(5,28,{t:'alavanca98'});o(35,28,{t:'alavanca98'});o(20,23,{t:'portao98'});o(39,29,{t:'segredo98'});o(42,28,{t:'bau98',r:1});o(42,30,{t:'veio98',g:t});
o(6,33,{t:'veio98',g:t});o(34,33,{t:'veio98',g:t});o(15,28,{t:'veio98',g:t});o(t===0?25:26,31,t===2?{t:'carro98'}:t===1?{t:'crista98'}:{t:'cogu98',v:1});o(16,31,t===1?{t:'crista98'}:{t:'cogu98',v:t===2?2:0});
if(t===1)[[13,10],[27,10],[13,17],[27,17]].forEach(function(p){o(p[0],p[1],{t:'crista98'})});
c.info={seg:[39,29],segS:[40,27,4,5],arena:[9,6,23,16],alas:{w:[3,25,8,10],e:[30,25,8,10],h:[13,26,15,8]},trilho:t===2?[[9,10,23,0],[9,17,23,0]]:[]};
c.sp=c.novo.filter(function(i){var y=i/N|0,x=i%N;return c.g[i]===2&&!c.o[i]&&y>25&&y<35&&x<38&&x!==20&&x!==21&&y!==29&&y!==30});return c}
var mk=makeCave;makeCave=function(k){if(masm(k))return gerarMasm(k);var c=mk(k);return k<3?gerarNova(c,k):c};
['segredo98','descida98','subida98','bau98','veio98','cogu98','carro98','alavanca98','portao98','crista98'].forEach(function(k){SOLID[k]=1;USO[k]=k==='veio98'||k==='cogu98'?8:0});delete USO.portao98;delete USO.crista98;delete USO.carro98;

/* ---------- montagem do cenário ---------- */
var COZ=null,LUZ=[],ONDE=null;
function oculto(c,i){return !!(c.info&&c.o[id(c.info.seg[0],c.info.seg[1])]&&(i===id(c.info.seg[0],c.info.seg[1])||dentro(i,c.info.segS)))}
function assar(){var k=P.cv.k,t=TEMA[k%10],m=masm(k),tx=tex(k%10,m),c=W,cv=COZ&&COZ.width===M*32?COZ:tela(M*32,M*32),g=cv.getContext('2d'),r=rng(c.seed+k*41+9);r();LUZ=[];g.fillStyle=t.te;g.fillRect(0,0,M*32,M*32);
function pa(x,y){var i=id(x,y);return x<0||y<0||x>=M||y>=M||oculto(c,i)||c.g[i]===1&&!(c.liq&&c.liq[i])}
function q(a,b,w,h,f){g.fillStyle=f;g.fillRect(a,b,w,h)}
for(var y=0;y<M;y++)for(var x=0;x<M;x++){var u=x*32,v=y*32,i=id(x,y),h=hsh(x+k*5,y);
if(!pa(x,y)){
 if(c.liq&&c.liq[i]){q(u,v,32,32,t.liq[1]);for(var n=0;n<5;n++)q(u+(h>>n*3)%24,v+(h>>n*2+1)%30,5+(h>>n)%5,1,n%2?t.liq[2]:t.liq[0]);[[-1,0,0,0,3,32],[1,0,29,0,3,32],[0,-1,0,0,32,5],[0,1,0,29,32,3]].forEach(function(e){if(!c.liq[id(x+e[0],y+e[1])]){q(u+e[2],v+e[3],e[4],e[5],t.te);q(u+e[2]+(e[0]<0?3:e[0]>0?-1:0),v+e[3]+(e[1]<0?5:e[1]>0?-1:0),e[0]?1:32,e[0]?32:1,t.liq[2])}});if(h%3===0)LUZ.push([u*2+32,v*2+32,150,k%10===2?.5:0,1]);continue}
 g.drawImage(tx.chao,x%4*32,y%4*32,32,32,u,v,32,32);
 if(pa(x,y-1)){q(u,v,32,7,'rgba(0,0,0,.34)');q(u,v+7,32,4,'rgba(0,0,0,.16)')}if(pa(x-1,y))q(u,v,4,32,'rgba(0,0,0,.24)');if(pa(x+1,y))q(u+28,v,4,32,'rgba(0,0,0,.18)');
 if(!c.o[i])enfeite(g,q,u,v,h,k,t,m)}
else if(!pa(x,y+1)){/* paredão */g.drawImage(tx.face,x%4*32,y%4*32,32,32,u,v,32,32);q(u,v+24,32,8,'rgba(0,0,0,.28)');q(u,v,32,2,t.te);q(u,v+2,32,2,'rgba(255,255,255,.16)');if(!pa(x-1,y)||!pa(x-1,y+1)){q(u,v,2,32,t.te)}if(!pa(x+1,y)||!pa(x+1,y+1))q(u+30,v,2,32,t.te);
 parede(g,q,u,v,h,k,t,m,x,y,c)}
else{g.drawImage(tx.topo,x%4*32,y%4*32,32,32,u,v,32,32);var viz=0;[[0,-1,0,0,32,1],[-1,0,0,0,1,32],[1,0,31,0,1,32]].forEach(function(e){if(!pa(x+e[0],y+e[1])){viz=1;q(u+e[2]-(e[0]>0?1:0),v+e[3],e[4]+(e[0]?1:0),e[5]+(e[1]?1:0),t.te);q(u+(e[0]<0?2:e[0]>0?29:0),v+(e[1]?2:0),e[0]?1:32,e[0]?32:1,'rgba(255,255,255,.2)')}});
 var perto=viz;for(var a=-2;a<=2&&!perto;a++)for(var b=-2;b<=2;b++)if(!pa(x+a,y+b)){perto=1;break}if(!perto)q(u,v,32,32,'rgba(0,0,0,.5)')}}
/* trilhos */
(c.info&&c.info.trilho||[]).forEach(function(l){for(var n=0;n<l[2];n++){var x=l[0]+(l[3]?0:n),y=l[1]+(l[3]?n:0),u=x*32,v=y*32;if(pa(x,y))continue;if(l[3]){for(var z=2;z<32;z+=8)q(u+4,v+z,24,4,'#4a3020'),q(u+4,v+z,24,1,'#7d4f2b');[8,21].forEach(function(s){q(u+s,v,3,32,'#474c52');q(u+s,v,1,32,'#9aa4b0')})}else{for(z=2;z<32;z+=8)q(u+z,v+4,4,24,'#4a3020'),q(u+z,v+4,1,24,'#7d4f2b');[8,21].forEach(function(s){q(u,v+s,32,3,'#474c52');q(u,v+s,32,1,'#9aa4b0')})}}});
COZ=cv;ONDE=W}
/* miudezas do chão, uma lista por tema */
function enfeite(g,q,u,v,h,k,t,m){var e=h%19,x=u+5+(h>>5)%14,y=v+8+(h>>9)%14,z=k%10;if(e>6)return;
if(e===0){/* ossos */q(x,y+3,10,2,'#1c1418');q(x+1,y+3,8,1,'#d9d2c0');q(x-1,y+2,2,4,'#d9d2c0');q(x+9,y+2,2,4,'#d9d2c0')}
else if(e===1){/* pedrinhas */q(x,y,8,5,t.te);q(x+1,y+1,6,3,t.face[1]);q(x+1,y+1,4,1,t.face[2]);q(x+10,y+4,5,4,t.te);q(x+11,y+5,3,2,t.face[1])}
else if(z===0){if(e<5){/* musgo e cogumelinhos */q(x-2,y+6,14,3,'#3f6b3a');q(x,y+5,9,2,'#5c9148');if(e<4){q(x+2,y-1,8,4,'#1c1418');q(x+3,y-1,6,3,e===2?'#d8483c':'#37b6c4');q(x+4,y-1,2,1,'#fff');q(x+5,y+3,3,4,'#dcc6a0');if(e===3)LUZ.push([u*2+32,v*2+32,95,0])}}else{/* raiz */for(var n=0;n<18;n++)q(u+4+n,v+12+Math.round(Math.sin(n*.5+h)*3),2,3,n%5?'#5a3f28':'#7d5a38')}}
else if(z===1){if(e<5){/* cristalzinho */for(n=0;n<7;n++){var l=n<4?n+1:4;q(x+4-l,y-2+n*1.5,l*2,2,'#1a2144');q(x+5-l,y-1+n*1.5,l*2-2,2,n<3?t.bri:t.cris)}if(e===2)LUZ.push([u*2+32,v*2+32,90,0])}else{q(x-2,y+4,16,1,t.bri);q(x+3,y+6,9,1,t.liq[2])}}
else{if(e<4){/* brasas numa rachadura */for(n=0;n<14;n++)q(x+n,y+Math.round(Math.sin(n*.8+h)*2),2,2,n%4?'#e8641c':'#ffc14a');LUZ.push([u*2+32,v*2+32,80,.3])}else{/* tábua */q(x-3,y,18,6,'#1c1418');q(x-2,y+1,16,4,'#7d4f2b');q(x-2,y+1,16,1,'#a8713f');q(x+1,y+2,1,1,'#1c1418')}}}
function parede(g,q,u,v,h,k,t,m,x,y,c){var z=k%10;
if(m?h%6===0:z===2&&h%5===0||z!==2&&h%9===0&&y<20){LUZ.push([u*2+32,v*2+26,210,.55,2]);return}
if(z===0){if(h%3===0)for(var n=0;n<6;n++){var a=u+2+(h>>n)%26;q(a,v+2,2,6+(h>>n*2)%18,'#3f6b3a');q(a,v+2,1,5+(h>>n*2)%16,'#5c9148')}if(m&&h%4===1)g.drawImage(teia(),u,v)}
else if(z===1){if(h%3===0)for(n=0;n<3;n++){a=u+4+n*9;var l=8+(h>>n*3)%12;q(a,v+6,5,l,'#1a2144');q(a+1,v+6,3,l-2,t.cris);q(a+1,v+6,1,l-3,t.bri)}}
else if(x%5===0){/* escora de madeira */q(u+1,v,8,32,'#24160f');q(u+2,v,6,32,'#7d4f2b');q(u+2,v,2,32,'#a8713f');q(u-4,v,18,7,'#24160f');q(u-3,v+1,16,5,'#a8713f');q(u-3,v+1,16,1,'#d09a5e')}}
var tc=window.tileCaverna;window.tileCaverna=function(x,y,wall,luzes){if(!nossa())return tc?tc(x,y,wall,luzes):false;if(ONDE!==W||!COZ)assar();if(x>=M||y>=M){box(x*T,y*T,T,T,TEMA[tema()].te);return true}var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(COZ,x*32,y*32,32,32,x*T,y*T,T,T);X.imageSmoothingEnabled=s;return true};
/* espinhos e luzes de chão no mesmo traço */
function espinho(f){return memo('sp'+f,function(){return pix(32,32,function(E,R){[[6,9],[16,9],[26,9],[6,23],[16,23],[26,23]].forEach(function(p){R('#0e0a0e',p[0]-3,p[1]-1,7,4);var h=[0,4,8,12][f];for(var j=0;j<h;j++){var l=Math.max(1,(h-j)/h*5|0);R(j>h-4?'#dfe6ee':'#9aa4b0',p[0]-(l>>1),p[1]-j,l,1)}})},'#0e0a0e')})}
var cc=window.chaoCaverna;window.chaoCaverna=function(i,x,y,luzes){if(!nossa())return cc&&cc(i,x,y,luzes);var a=window.armadilhas&&armadilhas();a=a&&a[i];if(!a||W.o[i])return;if(a.t==='espinho'){var t=(clock+a.f)%3;por(espinho(t<1.7?0:t<2.1?1:t<2.3?2:3),x*T+32,y*T+64)}else{atlas('t_lantern',x*T+32,y*T+54,.8);luzes.push([x*T+32,y*T+30,170,.3])}};
/* objetos */
var oc=window.objCaverna;window.objCaverna=function(q){if(!nossa())return oc(q);var o=q.o,t=o.t,x=q.x+32,y=q.oy,k=tema(),L=LUZES;
if(t==='cristal'||t==='crista98'){shadow(x,y+56,28);por(cristais(k),x,y+66,t==='crista98'?2.4:2);L.push([x,y+30,170,0]);if((clock*2+x/64|0)%6===0)box(x-6,y+6+(x/64*7+y/64)%24,4,4,'#fff');return true}
if(t==='veio98'){shadow(x,y+56,34);por(veio(k),x,y+66);L.push([x,y+32,120,0]);if((clock*2.4+x/64+y/64|0)%5===0)box(x-14+(clock*7|0)%3*14,y+14,4,4,'#fff');return true}
if(t==='cogu98'){shadow(x,y+56,22);var s=1+Math.sin(clock*1.6+x)*.025;X.save();X.translate(x,y+62);X.scale(1/s,s);por(cogu(o.v||0),0,0,2.5);X.restore();L.push([x,y+20,190,0]);return true}
if(t==='bau98'||t==='cofre'||t==='bau_cav'){var r=t==='bau98'?o.r:t==='cofre'?1:0;if(r){por(pedestal(),x,y+70)}else shadow(x,y+56,30);por(bau(r,o.open?1:0),x,y+(r?54:64));if(!o.open){L.push([x,y+28,130,.25]);if((clock*2+x/64|0)%4===0)box(x+10-(clock*3|0)%3*10,y+4,4,4,'#fff6c0')}return true}
if(t==='descida98'){por(escada(0),x,y+68);L.push([x,y+30,190,.2]);return true}
if(t==='saida'||t==='subida98'){shadow(x,y+56,22);if(o.sai||t==='saida'||masm(P.cv.k))por(escada(1),x,y+60);var b=X.globalAlpha;X.globalAlpha=.12;X.fillStyle='#fff3c0';X.beginPath();X.moveTo(x-22,y-70);X.lineTo(x+22,y-70);X.lineTo(x+50,y+62);X.lineTo(x-50,y+62);X.fill();X.globalAlpha=b;L.push([x,y+10,240,.25]);return true}
if(t==='alavanca98'){shadow(x,y+56,22);por(alavanca(o.open?1:0),x,y+62);L.push([x,y+20,140,0]);return true}
if(t==='portao98'){por(portao(k),x,y+64,2);L.push([x,y+20,130,0]);return true}
if(t==='carro98'){shadow(x,y+54,34);por(carrinho(),x,y+62);return true}
if(t==='rachada'){por(rachado(k),x,y+66,2);return true}
if(t==='segredo98'){/* parece parede; de perto cai poeira pela fresta */if(Math.hypot(x-P.x,y+32-P.y)<190){X.globalAlpha=.55;var z=hsh(q.x/T,y/T);box(x-3,y+6,3,20,'#0c090c');box(x-7,y+24,3,16,'#0c090c');box(x-3,y+38,3,16,'#0c090c');X.globalAlpha=.7;for(var n=0;n<4;n++){var f=(clock*.6+n*.25+z%7/7)%1;box(x-12+n*7,y+8+f*48,3,3,'rgba(230,220,190,'+(1-f)+')')}X.globalAlpha=1}return true}
return oc(q)};

/* ---------- luz colorida, partículas e tochas ---------- */
function halo(cor){return memo('ha'+cor,function(){var c=tela(64,64),g=c.getContext('2d'),f=g.createRadialGradient(32,32,2,32,32,32),v=hx(cor);f.addColorStop(0,'rgba('+v+',.55)');f.addColorStop(.5,'rgba('+v+',.2)');f.addColorStop(1,'rgba('+v+',0)');g.fillStyle=f;g.fillRect(0,0,64,64);return c})}
window.ESCURO98=function(){return nossa()?TEMA[tema()].esc:null};
window.cenaCaverna=function(list,luzes){if(!nossa())return;var z=CFG.zoom||1.25,mx=960/z+220,my=540/z+220,t=TEMA[tema()];LUZ.forEach(function(l){if(Math.abs(l[0]-P.x)>mx||Math.abs(l[1]-P.y)>my)return;luzes.push([l[0],l[1],l[2]+(l[3]?Math.sin(clock*9+l[0])*8:0),l[3]]);if(l[4]===2)list.push({y:l[1]+30,fn:function(){por(tocha(),l[0],l[1]+30);atlas('fogo'+((clock*9+l[0]/64|0)%6),l[0]+1,l[1]-4,.62)}})});
if(CAV98.cena)CAV98.cena(list,luzes)};
var dr=drawWorld;drawWorld=function(ts){dr(ts);if(!nossa())return;var z=CFG.zoom||1.25,F=window.FOCO98&&FOCO98()||P,cx=F.x-960/z,cy=F.y-540/z,t=TEMA[tema()],n;X.save();X.scale(z,z);X.translate(-cx,-cy);X.globalCompositeOperation='lighter';
LUZES.slice(1).forEach(function(l){if(l[3])return;var r=l[2]*.95;X.globalAlpha=.42+Math.sin(clock*2+l[0])*.06;X.drawImage(halo(t.luz),l[0]-r,l[1]-r,r*2,r*2)});X.globalCompositeOperation='source-over';
if(CFG.part)for(n=0;n<26;n++){var a=n*137.5,w=1920/z+80,h=1080/z+80,s=tema()===2?-26:tema()===0?-9:4,x=cx-40+(((a*7.3+Math.sin(clock*.7+n)*24-cx)%w)+w)%w,y=cy-40+(((a*3.1+clock*s*(1+n%3*.4)-cy)%h)+h)%h;X.globalAlpha=.25+.35*Math.abs(Math.sin(clock*1.3+n));var q=n%4?3:5;box(x,y,q,q,tema()===2?(n%3?'#ff8a3c':'#ffd76a'):t.bri)}
X.restore();if(CAV98.sobre)CAV98.sobre()};

/* ---------- regras ---------- */
var GAN=[{ferro:5,cristal:4,curativo:2},{ferro:8,cristal:6,curativo:3,componentes:2},{ferro:12,cristal:8,curativo:4,componentes:3}];
function premio(r,k){var p=JSON.parse(JSON.stringify(GAN[r]));p[TEMA[k].gema]=[4,6,8][r];if(r===2){p.nucleo98=1;if(!S().ch[10+k]||S().ch[10+k].v<2)p.nucleo98=2}return p}
function trocar(k,onde){/* entre a caverna e a masmorra; o mundo de fora continua em surf */var v=P.cv,c;P.cdone[v.k]=W.diff;c=makeCave(k);preparar(k);c.diff=JSON.parse(JSON.stringify(P.cdone[k]||{}));for(var i in c.diff)if(c.diff[i])c.o[i]=c.diff[i];else delete c.o[i];P.cv={k:k,back:v.back};W=c;swapped();P.x=(onde[0]+.5)*T;P.y=(onde[1]+.5)*T;P.dx=0;P.dy=masm(k)?-1:1;chegou(k)}
/* veios e cogumelos voltam depois de 4 dias; a masmorra inteira volta 5 dias depois da vitória */
function preparar(k){var s=S(),e=s.ent[k],d=P.cdone[k];if(d&&masm(k)&&s.ch[k]&&s.ch[k].v&&day()-s.ch[k].d>=5&&!s.ch[k].novo){var g=NOVA_SEG(k);P.cdone[k]=s.seg[k]?g:{};s.ch[k].novo=1;s.ent[k]=day()}
else if(d&&e!=null&&day()-e>=4){var c=makeCave(k);for(var i in d)if(d[i]===null&&c.o[i]&&(c.o[i].t==='veio98'||c.o[i].t==='cogu98'))delete d[i];s.ent[k]=day()}else if(e==null)s.ent[k]=day()}
function NOVA_SEG(k){var o={};o[id(39,29)]=null;var d=P.cdone[k]||{};o[id(42,28)]=d[id(42,28)]||{t:'bau98',r:1};return o}
function chegou(k){ONDE=null;VIS=null;var t=TEMA[k%10];titulo(masm(k)?t.m:t.n,masm(k)?t.ms:t.s);if(CAV98.entrou)CAV98.entrou(k)}
var en=enter;enter=function(k){if(k<3){S();preparar(k)}en(k);if(k<3)chegou(k)};
var TIT=null;function titulo(n,s,forte){TIT={n:n,s:s,t:0,f:forte}}
function dica98(){var i=mira(),o=W.o[i];if(!o)return'';return{veio98:P.eq==='picareta'?'A: minerar '+IT[TEMA[tema()].gema]:'Equipe uma picareta para minerar',cogu98:'A: colher cogumelo',bau98:o.open?'':'A: abrir baú',descida98:'A: descer à masmorra',subida98:o.sai?'A: voltar à superfície':'A: subir para a caverna',alavanca98:o.open?'':'A: puxar alavanca',portao98:'Trancado: puxe as duas alavancas',segredo98:P.eq==='picareta'?'A: quebrar a parede':'Vem vento desta parede. Use uma picareta'}[o.t]||''}
function usar(i,o){var t=o.t,k=P.cv.k,x=i%N*T+32,y=(i/N|0)*T+32;
if(t==='veio98'){if(P.eq!=='picareta')return toast('Equipe uma picareta');if(P.en<3)return toast('Sem energia: descanse ou coma');P.en-=3;act(5);atkT=.2;wear('picareta');o.h=(o.h||0)+1;burst(x,y,TEMA[k%10].cris);beep(520+o.h*120,.1,'triangle');if(o.h<3)return;setObj(i,null);recebe(TEMA[k%10].gema,2);recebe('pedra',1);beep(1100,.25);return toast('Minerou: 2 '+IT[TEMA[k%10].gema])}
if(t==='cogu98'){setObj(i,null);act(5);burst(x,y,'#8ff7ff');recebe('cogumelo98',2);beep(660,.12);return toast('Colheu: 2 Cogumelo luminoso')}
if(t==='bau98'){if(o.open)return toast('Baú vazio');o.open=1;setObj(i,o);act(5);var r=o.r,p=premio(r,k%10);burst(x,y,'#ffd23f');burst(x,y-20,'#fff6c0');beep(660,.15);setTimeout(function(){beep(990,.35)},140);if(r===0&&k<3)S().raro[k]=1;ganhou(p,'Baú: ');return saveGame()}
if(t==='segredo98'){if(P.eq!=='picareta')return toast('Vem vento desta parede. Uma picareta quebra.');act(5);setObj(i,null);wear('picareta');S().seg[k]=1;ONDE=null;burst(x,y,'#b9a890');burst(x,y,'#8f969c');beep(90,.4,'square');setTimeout(function(){beep(784,.25,'triangle')},250);titulo('Sala secreta','Ninguém entrava aqui há muito tempo');return saveGame()}
if(t==='descida98')return trocar(10+k,[20,39]);
if(t==='subida98'){if(CAV98.preso&&CAV98.preso())return toast('O chefe bloqueia a saída!');if(o.sai){P.cdone[k]=W.diff;return leave()}var q=NOVA[k-10],info=makeCave(k-10).info;return trocar(k-10,[info.desc[0],info.desc[1]-1])}
if(t==='alavanca98'){if(o.open)return toast('A alavanca já foi puxada');if(CAV98.guardada&&CAV98.guardada(i))return toast('Derrote as criaturas desta sala primeiro');o.open=1;setObj(i,o);act(5);beep(120,.3,'square');beep(240,.2);abrePortao();return}
if(t==='portao98')return toast('Trancado. Puxe as alavancas das duas salas.')}
function alavancas(){return Object.keys(W.o).filter(function(i){return W.o[i].t==='alavanca98'&&W.o[i].open}).length}
function abrePortao(){var n=alavancas(),g=id(20,23);if(n<2)return toast('Uma trava se soltou. Falta a outra alavanca.');if(W.o[g]){setObj(g,null);beep(70,.8,'sawtooth',.12);burst(20.5*T,23.5*T,'#b9bfc4');toast('O portão se abriu!')}saveGame()}
var it=interact;interact=function(){if(nossa()&&P.sit==null){var i=front(),o=W.o[i];if(o&&/98$/.test(o.t)){usar(i,o);return}if(masm(P.cv.k))return toast('Nada para interagir')}it()};
/* amuletos */
var cu=0,up=updatePlayer;updatePlayer=function(dt){up(dt);if(P.hp>0&&P.hp<100&&P.food>20&&count('amu_ambar98')&&(cu+=dt)>3){cu=0;P.hp=Math.min(100,P.hp+1)}if(TIT&&(TIT.t+=dt)>3.2)TIT=null;if(nossa())ver()};
/* ---------- mapa do que já foi visto ---------- */
var VIS=null;function ver(){var k=P.cv.k,s=S();if(!VIS){VIS=(s.vis[k]||[]).map(function(l){return parseInt(l,36)||0});while(VIS.length<M)VIS.push(0);VIS.sujo=1}var cx=P.x/T|0,cy=P.y/T|0;if(VIS.x===cx&&VIS.y===cy)return;VIS.x=cx;VIS.y=cy;for(var y=Math.max(0,cy-4);y<=Math.min(M-1,cy+4);y++)for(var x=Math.max(0,cx-6);x<=Math.min(M-1,cx+6);x++)if(Math.hypot(x-cx,(y-cy)*1.3)<6.2&&!Math.floor(VIS[y]/Math.pow(2,x)%2)){VIS[y]+=Math.pow(2,x);VIS.sujo=1}
if(VIS.sujo){VIS.sujo=0;s.vis[k]=VIS.map(function(v){return v.toString(36)});VIS.cor=null}}
var MC=null;function miniatura(x,y){if(!VIS)return;if(!MC)MC=tela(M,M);if(!VIS.cor){var g=MC.getContext('2d'),t=TEMA[tema()];VIS.cor=1;g.clearRect(0,0,M,M);for(var b=0;b<M;b++)for(var a=0;a<M;a++){if(!Math.floor(VIS[b]/Math.pow(2,a)%2))continue;var i=id(a,b),o=W.o[i],l=W.liq&&W.liq[i];g.fillStyle=l?t.liq[1]:W.g[i]===1||oculto(W,i)?t.topo[2]:'#c9b892';if(o&&!oculto(W,i)){var c={saida:'#8fe07a',subida98:'#8fe07a',descida98:'#ffd23f',bau98:o.open?'':'#ff9a3c',cofre:o.open?'':'#ff9a3c',bau_cav:o.open?'':'#ff9a3c',portao98:'#e8504a',alavanca98:o.open?'':'#c97aff'}[o.t];if(c)g.fillStyle=c}g.fillRect(a,b,1,1)}}
var e=5.5,s=X.imageSmoothingEnabled;panel(x-8,y-8,M*e+16,M*e+16);X.imageSmoothingEnabled=false;X.drawImage(MC,x,y,M*e,M*e);X.imageSmoothingEnabled=s;if((clock*3|0)%3){box(x+P.x/T*e-5,y+P.y/T*e-5,10,10,'#1c1418');box(x+P.x/T*e-3,y+P.y/T*e-3,6,6,'#fff')}}
var so=setObj;setObj=function(i,o){so(i,o);if(VIS)VIS.cor=null};
var hud=drawHUD;drawHUD=function(){hud();if(!nossa()||P.hp<=0)return;if(!UI)miniatura(1588,138);var d=dica98();if(d&&!placing)dica(d);if(TIT&&!UI)faixa()};
function faixa(){var q=Math.min(1,TIT.t*2.5,(3.2-TIT.t)*2);X.save();if(TIT.f)X.translate(0,370);X.globalAlpha=q*.72;box(0,300,1920,190,'#07060b');X.globalAlpha=q;box(560,300,800,3,'#c9a86a');box(560,487,800,3,'#c9a86a');texto(TIT.n,960,396,TIT.f?84:70,TIT.f?'#ff8a6a':'#ffe9b0','center',1500);texto(TIT.s,960,452,32,'#cfe0f5','center',1500);X.restore()}
/* ---------- registro ---------- */
function linhas(){var s=S();return TEMA.map(function(t,k){var c=s.ch[10+k];return t.n+': '+(s.raro[k]?'achou '+t.raro:'área rara por achar')+', '+(s.seg[k]?'sala secreta aberta':'sala secreta escondida')+'.\n'+t.m+': '+(c&&c.v?'chefe vencido '+c.v+(c.v>1?' vezes':' vez')+(day()-c.d<5?', volta em '+(5-day()+c.d)+(5-day()+c.d>1?' dias':' dia'):', já voltou'):s.ent[10+k]!=null?'chefe à espera':'ainda não explorado')})}
var sp=startPlay;startPlay=function(){ONDE=null;VIS=null;TIT=null;sp()};
CAV98={bau:bau,pedra:pedra,lajes:lajes,faixa:function(){if(TIT&&!UI)faixa()},TEMA:TEMA,S:S,nossa:nossa,masm:masm,tema:tema,pix:pix,por:por,memo:memo,halo:halo,id:id,dentro:dentro,titulo:titulo,premio:premio,linhas:linhas,alavancas:alavancas,trocar:trocar,cristais:cristais,carrinho:carrinho,escada:escada,sujar:function(){ONDE=null},assar:assar,NOVA:NOVA};
})();
