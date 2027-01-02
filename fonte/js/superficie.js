/* ===== v59: cadeiras nas 4 direções, objetos sobre móveis e sprites enviados pelo jogador ===== */
(function(){
var J={"vit": ["sprites/superficie/vit.png", 34, 37], "mesacoz": ["sprites/superficie/mesacoz.png", 28, 38], "criado": ["sprites/superficie/criado.png", 18, 21], "verde": ["sprites/superficie/verde.png", 26, 34], "luz": ["sprites/superficie/luz.png", 16, 42], "lixo": ["sprites/superficie/lixo.png", 15, 22]},D=DEC;
function sp(n){var i=new Image();i.src=J[n][0];return[i,0,0,J[n][1],J[n][2]]}
/* cadeiras: 0 frente, 1 direita, 2 costas, 3 esquerda (lado espelhado) */
var b=D.d_branca.q;b.push(b[1].concat(1));
var F=D.d_redonda.q[0][0],m=[[F,129,4,14,27],[F,145,4,14,27],[F,161,10,14,21],[F,145,4,14,27,1]];
['cadeira','cadeirap'].forEach(function(t){D[t]={n:'Cadeira',cat:-1,q:m,t:'s'};USO[t]=0});
D.d_vitrola.q=[sp('vit')];D.d_vitrola.k=2;
function novo(id,n,cat,c,img,k,t){addDec(id,n,cat,c,[sp(img)],t);D['d_'+id].k=k}
novo('mesacoz','Mesa de cozinha',3,{madeira:5},'mesacoz',2.5,'s');novo('criado','Criado-mudo',3,{madeira:3},'criado',3,'s');
novo('verde','Poltrona verde',3,{madeira:4,tecido:3},'verde',3,'s');novo('luz2','Luminária amarela',1,{ferro:1,vidro:1},'luz',2.5,'sl');novo('lixo','Lixeira',0,{sucata:2},'lixo',2.5,'s');
var S_=D.d_panela.q[0][0];function cel(c,r){return[S_,c*16,r*16,16,16]}
addDec('prato','Prato com comida',4,{vidro:1,comida:1},[cel(1,4),cel(2,4),cel(3,4)],'');addDec('caneca','Caneca',4,{pedra:1},[cel(5,6),cel(6,6)],'');addDec('pao','Pão',4,{comida:1},[cel(5,7)],'');
/* espaços que cada objeto ocupa; SO = só vai em cima de móvel */
var PEQ={d_vela:1,d_panela:1,d_chaleira:1,d_garrafas:1,d_potes:1,d_livros:1,d_prato:1,d_caneca:1,d_pao:1,d_vaso:1,d_planta:1,d_abajur:1,d_aquario:2,d_radio:2,d_vitrola:2};
var SO={d_vela:1,d_panela:1,d_chaleira:1,d_livros:1,d_prato:1,d_caneca:1,d_pao:1};
var COZ='d_panela d_chaleira',EST='d_livros d_garrafas d_potes d_vaso d_planta d_caneca d_chaleira',CRI='d_vela d_abajur d_livros d_vaso d_caneca d_planta';
/* móvel: [espaços, altura do tampo, largura do espaço, aceitos (vazio = todos)] */
var SUP={mesa:[2,40,30],d_tw_jantar:[2,40,30],d_redonda:[1,50,40],d_centro:[2,38,30],d_mesalonga:[3,44,30],d_mesacoz:[2,62,30],d_criado:[1,56,40,CRI],d_estante:[2,76,36,EST],d_estantona:[3,96,30,EST],prateleira:[2,56,26,EST],armario:[2,80,26,EST],fogao:[2,62,28,COZ]};
/* v101: modelo novo de móvel (o.sk) pode ter o próprio tampo */function SS(o){return SUP[o.sk]||SUP[o.t]}window.SUP59=SUP;window.PEQ59=function(k){return !PEQ[k]?0:SO[k]?2:1};
function usados(o){return(o.s||[]).reduce(function(a,u){return a+PEQ[u.t]},0)}
function motivo(id,o){var S=o&&SS(o);if(!S)return SO[id]?'Coloque em cima de um móvel':o?'Lugar ocupado':'';if(!PEQ[id]||S[3]&&S[3].indexOf(id)<0)return'Não combina com este móvel';
if(PEQ[id]>S[0])return'Grande demais para este móvel';return usados(o)+PEQ[id]>S[0]?'Sem espaço neste móvel':''}
function dentro(){return !!(P.cv&&P.cv.k>=100)}
function pos(o,slot,tam,x,y){var S=SS(o);return[x+32+(slot+tam/2-S[0]/2)*S[2],y+62-S[1]]}
function item(u,cx,base){var d=D[u.t],q=d.q&&d.q[(u.r||0)%d.q.length];if(/l/.test(d.t)&&!u.off){X.save();X.globalAlpha=.18;X.fillStyle='#ffd56a';X.beginPath();X.arc(cx,base-20,60,0,7);X.fill();X.restore()}
var k=u.t==='d_vitrola'?1.3:u.t==='d_abajur'?2:2.4,e=q?Math.max(q[3],q[4])*k:40,h=q?q[4]*k:40;desenhar(u.t,u,cx-e/2,base-h,e);
if(u.on)text('♪',cx-6+(clock*30%30),base-h-4-(clock*24%20),28,'#ffe9a8')}
var it=interact;interact=function(){if(!dentro())return it();var i=placing?front():mira(),o=W.o[i];
if(placing&&D[placing]&&(o||SO[placing])){var e=motivo(placing,o);if(e)return toast(e);if(!canPay(BUILD[placing][1]))return toast('Faltam materiais');pay(BUILD[placing][1]);o.s=o.s||[];o.s.push({t:placing,x:usados(o)});setObj(i,o);placing=null;return beep(300,.15,'square')}
if(!placing&&o){var u=(o.s||[]).filter(function(u){return /[ml]/.test(D[u.t].t)}).pop();if(u){if(/m/.test(D[u.t].t))u.on=u.on?0:1;else u.off=u.off?0:1;setObj(i,o);return beep(500,.06)}}it()};
window.SOBRE59=function(q){var o=q.o;if(o.s)o.s.forEach(function(u){var p=pos(o,u.x,PEQ[u.t],q.x,q.oy);item(u,p[0],p[1])})};
var dw=window.drawWall;window.drawWall=function(q){var r=dw(q),o=q.o;SOBRE59(q);
if(o.on&&o.t==='d_vitrola')text('♪',q.x+20+(clock*30%30),q.oy-20-(clock*24%20),28,'#ffe9a8');return r};
/* prévia: verde quando pode, vermelha quando não pode */
var dr=drawWorld;drawWorld=function(ts){dr(ts);if(!dentro()||!placing||!D[placing])return;var z=CFG.zoom||1.25,i=front(),o=W.o[i],x=i%N*T,y=(i/N|0)*T,ok=!motivo(placing,o)&&(!!o||W.g[i]===2&&i!==17*N+20);
X.save();X.scale(z,z);X.translate(-Math.round(P.x-960/z),-Math.round(P.y-540/z));box(x+2,y+2,60,60,ok?'rgba(80,230,110,.4)':'rgba(240,70,60,.45)');X.globalAlpha=.7;
if(o&&SS(o)&&PEQ[placing]){var p=pos(o,Math.min(usados(o),SS(o)[0]-1),PEQ[placing],x,y);item({t:placing,r:LAR101.giro()},p[0],p[1])}else desenhar(placing,{r:LAR101.giro()},x,y);X.restore();dica(motivo(placing,o)||'OK: colocar '+DEC[placing].n+'    VOLTAR: sair')};
})();
