/* ===== v58: moldura de seleção, decoração, vitrola e rádio =====
   Moldura: Complete UI Essential Pack (Crusenho, CC BY 4.0). Móveis: Top-Down Retro Interior. Vitrola e rádio: desenho próprio. */
(function(){
function img(u){var i=new Image();i.src=u;return i}
var SEL=['sprites/decor58/img01.png', 'sprites/decor58/img02.png', 'sprites/decor58/img03.png', 'sprites/decor58/img02.png'].map(img),F=img('sprites/decor58/img04.png'),S=img('sprites/decor58/img05.png');
function liso(fn){var a=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;fn();X.imageSmoothingEnabled=a}
window.moldura=function(x,y,w,h){var i=SEL[(Date.now()/180|0)%4];if(!i.width)return;var k=3,m=12;liso(function(){
[[0,0],[1,0],[0,1],[1,1]].forEach(function(c){X.drawImage(i,c[0]*16,c[1]*16,16,16,c[0]?x+w+m-16*k:x-m,c[1]?y+h+m-16*k:y-m,16*k,16*k)})})};
var p0=panel;panel=function(x,y,w,h,on){if(w===138&&h===112){p0(x,y,w,h,false);if(on)moldura(x,y,w,h);return}p0(x,y,w,h,on)};
var CATS=['Decoração','Iluminação','Eletrônicos','Móveis','Utensílios','Armazenamento'],D={},CH={};window.CHAO=CH;
/* id, nome, categoria, custo, recorte(s), tipo: s=sólido p=parede c=chão l=luz g=guarda m=música */
function add(id,n,cat,c,q,t){id='d_'+id;D[id]={n:n,cat:cat,q:q,t:t||''};BUILD[id]=[n,c];INT[id]=1;USO[id]=0;IT[id]=n;if(/s/.test(t))SOLID[id]=1;if(/c/.test(t))CH[id]=1}
function f(x,y,w,h){return[F,x,y,w,h]}function m(c,r){return[S,c*16,r*16,16,16]}
var M={madeira:4},P1={madeira:2},T1={tecido:2},V={vidro:1};
add('quadro','Quadro',0,P1,[m(0,1)],'p');add('paisagem','Quadro largo',0,P1,[m(1,1)],'p');add('relparede','Relógio de parede',0,{madeira:1,pecas:1},[m(5,1)],'p');
add('espelho','Espelho',0,{madeira:2,vidro:2},[f(116,114,24,43)],'s');add('relogio','Relógio de pêndulo',0,{madeira:6,pecas:2},[f(70,113,20,45)],'s');
add('planta','Vaso de planta',0,{pedra:1,fibra:1},[f(3,168,9,23),m(6,1),m(7,1)],'s');add('vaso','Vaso de barro',0,{pedra:2},[m(5,3)],'s');add('aquario','Aquário',0,{vidro:3},[m(3,3)],'s');add('livros','Livro aberto',0,{fibra:2},[m(0,3)],'c');
add('tapete','Tapete grande',0,{tecido:4},[f(161,33,46,30)],'c');add('passadeira','Passadeira',0,T1,[f(129,33,30,14),f(114,33,13,30)],'c');add('oval','Tapete oval',0,T1,[f(133,50,22,12)],'c');
add('abajur','Abajur',1,{madeira:1,tecido:1},[f(2,261,12,23)],'sl');add('luzchao','Luminária de chão',1,{ferro:1,tecido:1},[f(97,113,15,44)],'sl');add('vela','Vela',1,{fibra:1},[m(2,3)],'l');
add('vitrola','Vitrola antiga',2,{madeira:6,pecas:2,sucata:2},null,'sm');add('radio','Rádio antigo',2,{madeira:3,componentes:1,sucata:2},null,'sm');
add('branca','Cadeira clara',3,P1,[f(81,4,14,27),f(97,4,14,27),f(113,10,14,21)],'s');add('redonda','Mesa redonda',3,M,[f(176,2,16,24)],'s');add('banco','Banquinho',3,P1,[f(193,17,14,14)],'s');add('centro','Mesa de centro',3,M,[f(84,44,24,19)],'s');add('mesalonga','Mesa longa',3,{madeira:7},[f(1,32,46,30)],'s');
add('poltrona','Poltrona',3,{madeira:4,tecido:3},[f(145,160,30,31)],'s');add('sofa','Sofá',3,{madeira:6,tecido:5},[f(89,161,48,30)],'s');add('cabide','Cabideiro',3,P1,[f(49,114,14,45)],'s');
add('talheres','Utensílios pendurados',4,{ferro:1},[f(68,241,24,14)],'p');add('panela','Panela',4,{ferro:1},[m(4,4)],'');add('chaleira','Chaleira',4,{ferro:1},[m(7,7)],'');add('garrafas','Garrafas',4,V,[m(1,5),m(2,5),m(3,5),m(0,5)],'');add('potes','Conservas',4,V,[m(0,7),m(2,7)],'');
add('estante','Estante de livros',5,{madeira:6},[f(49,35,30,28)],'s');add('estantona','Estante grande',5,{madeira:10},[f(34,65,44,45)],'s');add('geladeira','Geladeira',5,{sucata:6,pecas:2},[f(35,196,26,54)],'sg');add('caixa','Caixa',5,M,[m(6,2)],'sg');add('caixote','Caixote',5,M,[m(7,2)],'sg');
function desenhar(id,o,x,y,esc){var d=D[id];o=o||{};if(d.q){var q=d.q[(o.r||0)%d.q.length],i=q[0];if(!i.width)return;var k=esc?esc/Math.max(q[3],q[4]):d.k||Math.min(3,100/q[3]),w=q[3]*k,h=q[4]*k;
var dy=esc?y:/p/.test(d.t)?y-58:/c/.test(d.t)?y+32-h/2:y+62-h;var dx=x+(esc?(esc-w)/2:32-w/2);liso(function(){X.save();if(q[5]){X.translate(2*dx+w,0);X.scale(-1,1)}X.drawImage(i,q[1],q[2],q[3],q[4],dx,dy,w,h);X.restore()});return}
var u=(esc||64)/16;function b(a,c,w,h,cor){box(x+a*u,y+c*u,w*u,h*u,cor)}
if(id==='d_vitrola'){b(1,9,14,7,'#3b1f10');b(2,10,12,5,'#8a4a22');b(3,7,10,3,'#1b1b1f');b(7,8,2,1,o.on&&clock*6%2<1?'#e8c84a':'#c0392b');b(9,6,2,2,'#c9a227');b(10,3,2,3,'#c9a227');b(9,0,6,4,'#8a6a1c');b(10,1,4,2,'#e8c84a');b(4,12,8,1,'#c9a227')}
else{b(1,4,14,12,'#3b1f10');b(2,5,12,10,'#9a5b32');b(3,7,6,6,'#2a1a10');for(var n=0;n<3;n++)b(4,8+n*2,4,1,'#c9a86a');b(10,7,3,3,o.on?'#ffe96e':'#d9c9a3');b(10,11,1,2,'#222');b(12,11,1,2,'#222');b(12,0,1,5,'#8d969e')}
if(o.on&&!esc)text('♪',x+10+(clock*30%40),y-6-(clock*24%24),30,'#ffe9a8')}
window.DEC=D;window.desenhar=desenhar;window.addDec=add;
var dw=window.drawWall;window.drawWall=function(q){var d=D[q.o.t];if(!d)return dw(q);
if(/l/.test(d.t)&&!q.o.off){X.save();X.globalAlpha=.16;X.fillStyle='#ffd56a';[90,60].forEach(function(r){X.beginPath();X.arc(q.x+32,q.oy+20,r,0,7);X.fill()});X.restore()}desenhar(q.o.t,q.o,q.x,q.oy);return true};
var th=thumb;thumb=function(k,x,y,w){if(!D[k])return th(k,x,y,w);desenhar(k,null,x,y,w)};
var ic=icon;icon=function(id,x,y,s){if(!D[id])return ic(id,x,y,s);desenhar(id,null,x,y,s)};
function dentro(){return !!(P.cv&&P.cv.k>=100)}
var it=interact;interact=function(){var i=dentro()&&!placing&&mira(),o=i!==false&&W.o[i],d=o&&D[o.t];if(!d)return it();
if(/m/.test(d.t)){o.on=o.on?0:1;toast(d.n+(o.on?' ligad':' desligad')+(o.t==='d_radio'?'o':'a'))}else if(/l/.test(d.t)){o.off=o.off?0:1}
else if(/g/.test(d.t)){o.items=o.items||{};setObj(i,o);return chestMenu(i,o)}else if(d.q.length>1)o.r=((o.r||0)+1)%d.q.length;else return toast(d.n);setObj(i,o);beep(500,.06)};
var pr=prompt_;prompt_=function(){var o=dentro()&&!placing&&W.o[mira()],d=o&&D[o.t];if(!d)return pr();return /[ml]/.test(d.t)?'OK: ligar/desligar':/g/.test(d.t)?'OK: abrir':d.q.length>1?'OK: girar':d.n};
function colocar(id){var d=D[id];if(!dentro())return toast('Entre em uma casa para decorar');if(!canPay(BUILD[id][1]))return toast('Falta: '+cost(BUILD[id][1]));placing=id;close_();toast('OK: colocar   Voltar: cancelar')}
function lista(c){var ids=Object.keys(D).filter(function(k){return D[k].cat===c});open_(CATS[c],ids.map(function(k){return{ico:k,label:D[k].n,fn:function(){open_(D[k].n,[{label:'Posicionar',fn:function(){colocar(k)}},{label:'Voltar',fn:function(){lista(c)}}],'Materiais (tem/precisa): '+cost(BUILD[k][1]),1,function(){lista(c)})}}}).concat({label:'Voltar',fn:decorar}),'',2,decorar)}
function decorar(){open_('Mobília e decoração',CATS.map(function(n,c){return{label:n,fn:function(){lista(c)}}}).concat({label:'Voltar',fn:pauseMenu}),'',1,pauseMenu)}
var pm=pauseMenu;pauseMenu=function(){pm();UI.items.splice(2,0,{label:'Mobília e decoração',fn:decorar})};
var pl=place;place=function(){var i=front(),d=D[placing];if(d&&/p/.test(d.t)&&dentro()&&W.g[i-N]===2)return toast('Coloque junto à parede do fundo');pl()};
var it2=interact;interact=function(){if(placing&&D[placing]&&/p/.test(D[placing].t)&&W.g[front()-N]===2)return toast('Coloque junto à parede do fundo');it2()};
/* músicas originais, geradas na hora */
var VIT=[392,494,587,494,440,523,659,523,349,440,523,440,392,494,587,0],RAD=[294,0,330,370,0,330,294,0,247,0,294,0],passo=0,prox=0,tocando=null;
function nota(f,d,v,tipo){var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(saida());o.start(t);o.stop(t+d)}
var bp=beep;beep=function(f,d,t,v,mus){if(mus&&tocando)return;bp(f,d,t,v,mus)};
var an=animate;animate=function(dt){tocando=null;if(dentro())for(var k in W.o){var m=[W.o[k]].concat(W.o[k].s||[]).filter(function(o){return o.on&&(o.t==='d_radio'||o.t==='d_vitrola')})[0];if(m){tocando=m.t;break}}window.tocando=tocando;an(dt);
if(!tocando||!AC||!CFG.mus||(prox-=dt)>0)return;var v=tocando==='d_vitrola',q=v?VIT:RAD,n=q[passo++%q.length];prox=v?.34:.5;if(n)nota(n,v?.6:.45,.07,v?'triangle':'square');if(v&&passo%4===1)nota(n/2||196,1.2,.05,'sine');if(!v)nota(2000+Math.random()*3000,.03,.008,'sawtooth')};
})();
