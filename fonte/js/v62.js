/* ===== v62: desbloqueios. Sprites: Tiny Wonder Farm Free (Butter Milk), somente uso não comercial ===== */
(function(){
function im(u){var i=new Image();i.src=u;return i}
var TW={mov:im('sprites/v62/img01.png'),itens:im('sprites/v62/img02.png'),casa:im('sprites/v62/img03.png'),npc:[im('sprites/v62/img04.png'),im('sprites/v62/img05.png'),im('sprites/v62/img06.png')]};
function liso(i,a){if(!i.complete||!i.width)return;X.imageSmoothingEnabled=false;X.drawImage.apply(X,[i].concat(a))}
function V(){return P.v62||(P.v62={visto:{},pos:{},dia:{}})}
function feita(q){return typeof q==='string'?(P.camp&&P.camp.c>=+q.slice(1)):!!(P.mis&&P.mis.ok[q])}
function missao(q){return typeof q==='string'?'Capítulo '+q.slice(1)+': '+CAMP.C[q.slice(1)-1][0]:MIS.Q[q][0]+' ('+PEOPLE[MIS.Q[q][1]][0]+')'}
var U=[];function u(id,cat,n,q,uso,desc,ico){U.push({id:id,cat:cat,n:n,q:q,uso:uso,desc:desc,ico:ico})}
/* receitas: id, nome, missão, ingredientes, fome, vida, energia, recorte */
var R={sopa:['Sopa do cozinheiro',0,{agua:2,s_batata:1,s_cenoura:1},60,0,10,[0,0]],
ensopado:['Ensopado de sobrevivência','c2',{comida:3,agua:1},80,15,0,[34,0]],
reforco:['Refeição reforçada',5,{comida:2,s_tomate:2},50,30,30,[65,0]],
caldo:['Caldo da Dara','c3',{agua:1,s_milho:2,s_trigo:2},50,10,50,[49,0]]};
Object.keys(R).forEach(function(k){var r=R[k];IT[k]=r[0];CAT[k]=2;DESC[k]='Fome +'+r[3]+', vida +'+r[4]+', energia +'+r[5]+'.';u(k,'Receitas',r[0],r[1],'Fabricar (aba Itens)','Ingredientes: '+Object.keys(r[2]).map(function(i){return r[2][i]+' '+IT[i]}).join(', ')+'. '+DESC[k],k)});
var ic=icon;icon=function(id,x,y,s){var r=R[id];if(!r)return ic(id,x,y,s);liso(TW.itens,[r[6][0],r[6][1],16,16,x,y,s,s])};
var us=useSlot;useSlot=function(i){var s=P.inv[i],r=s&&R[s.id];if(!r)return us(i);P.food=Math.min(100,P.food+r[3]);P.hp=Math.min(100,P.hp+r[4]);P.en=Math.min(100,P.en+r[5]);take(s.id,1);toast('Comeu '+r[0])};
/* móveis: id, nome, missão, custo, recorte, tipo */
var F=[['tw_cama','Cama de colcha vermelha','c2',{madeira:8,tecido:2},[0,0,14,28],'s'],['tw_jantar','Mesa de jantar',0,{madeira:8},[28,0,20,12],'s'],['tw_abajur','Luminária antiga',6,{ferro:2,vidro:1},[33,32,13,16],'sl'],['tw_quadro','Quadro da colheita','c3',{madeira:2},[17,34,14,14],'p'],['tw_banco','Banqueta de Bento',4,{madeira:3},[2,38,12,10],'s'],['tw_armario','Armário do mecânico',1,{madeira:8,ferro:2},[14,0,14,26],'sg']];
F.forEach(function(f){addDec(f[0],f[1],3,f[3],[[TW.mov].concat(f[4])],f[5]);u('d_'+f[0],'Móveis',f[1],f[2],'Construir, aba Exclusivos, dentro de casa pronta','Móvel do pacote Tiny Wonder.','d_'+f[0])});
/* construções */
var B={oficina_e:['Oficina',3,'Bancada para fabricar; ao entrar, conserta a ferramenta equipada 1x por dia.','#48a8ff'],deposito_e:['Depósito',4,'Sala cheia de baús e armários.','#d99a3a'],bunker_e:['Bunker reforçado','c4','Abrigo de pedra com cama e armários.','#8d969e'],melhorada:['Casa melhorada',5,'Dormir, cozinhar e guardar.','#8ac850'],comunitario:['Centro comunitário','c5','Ponto de encontro: os moradores deixam 3 comidas por dia.','#ff6a8a']};
Object.keys(B).forEach(function(k){u(k,'Construções',B[k][0],B[k][1],'Construir, aba Estruturas',B[k][2])});
window.desenhaEsp=function(k,x,y,w){var b=B[k];if(!b)return;var h=w*123/88;liso(TW.casa,[x,y+w-h,w,h]);box(x+w*.1,y+w*.52,w*.8,w*.15,'#24160c');text(b[0],x+w/2,y+w*.63,Math.max(10,w*.09),b[3],'center');return 1};
var en=enter;enter=function(k){en(k);var c=k>=100&&P.casas[k-100];if(!c)return;var v=V();if(v.dia[c.m]===day())return;
if(c.m==='comunitario'){v.dia[c.m]=day();recebe('comida',3);toast('Os moradores deixaram 3 comidas')}
if(c.m==='oficina_e'&&P.eq){v.dia[c.m]=day();delete P.dur[P.eq];toast('Ferramenta consertada na oficina')}};
/* comerciantes: nome, missão, ofertas [dá, qtd, recebe, qtd, capítulo mínimo] */
var C=[['Comerciante de sementes',0,[['madeira',8,'s_batata',3,0],['madeira',8,'s_cenoura',3,0],['pedra',6,'s_tomate',3,0],['ferro',2,'comida',6,0],['comida',4,'madeira',10,0]]],
['Comerciante de materiais',4,[['comida',3,'madeira',15,0],['comida',3,'pedra',12,0],['madeira',20,'ferro',3,0],['ferro',8,'espada',1,3],['pedra',15,'componentes',1,3]]],
['Comerciante de raridades',7,[['ferro',6,'cristal',2,0],['cristal',3,'curativo',5,0],['cristal',6,'colete',1,4],['comida',12,'reliquia',1,5]]]];
C.forEach(function(c,i){SOLID['tw_com'+i]=1;u('com'+i,'Comerciantes',c[0],c[1],'No mapa, onde você estava ao liberar (ponto rosa). Trocas por itens.','Alguns produtos só aparecem em capítulos mais avançados.')});
function loja(i){var c=C[i];open_(c[0],c[2].filter(function(o){return P.camp.c>=o[4]}).map(function(o){return{ico:o[2],label:o[1]+' '+IT[o[0]]+' → '+o[3]+' '+IT[o[2]],fn:function(){if(count(o[0])<o[1])return toast('Falta '+IT[o[0]]);take(o[0],o[1]);recebe(o[2],o[3]);beep(700,.1);loja(i)}}}).concat({label:'Sair',fn:close_}),'Troca direta: não há moedas.',1)}
/* áreas: nome, missão, centro, itens */
var A={mercado:['Mercado saqueado',7,[55,30],{comida:8,agua:5,s_milho:4}],industria:['Área industrial',6,[30,30],{sucata:8,pecas:3,ferro:6}]};
Object.keys(A).forEach(function(k){u(k,'Áreas',A[k][0],A[k][1],'Marcada no minimapa (ponto laranja)','Ruínas com caixas, um estoque único e zumbis.')});
function vaga(x,y,w,h){for(var r=0;r<25;r++)for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++){var px=x+a,py=y+b;if(px>3&&py>3&&px<N-w-4&&py<N-h-4&&freeArea(px,py,w,h))return[px,py]}}
function montar(){var v=V(),novo=[];
U.forEach(function(x){if(feita(x.q)&&!v.visto[x.id]){v.visto[x.id]=1;novo.push(x.n)}});
if(P.cv)return novo;
C.forEach(function(c,i){if(!feita(c[1])||v.pos['com'+i]!=null)return;var s=vaga((P.x/T|0)+2+i*3,(P.y/T|0)+2,2,2);if(!s)return;var k=s[1]*N+s[0];clear(s[0],s[1],1,1);setObj(k,{t:'tw_com'+i});v.pos['com'+i]=k});
Object.keys(A).forEach(function(id){var a=A[id];if(!feita(a[1])||v.pos[id]!=null)return;var s=vaga(a[2][0],a[2][1],7,5);if(!s)return;clear(s[0],s[1],7,5);
[[0,0,'ruina'],[1,0,'ruina'],[2,0,'ruina'],[4,0,'ruina'],[6,0,'ruina'],[0,1,'ruina'],[6,1,'ruina'],[0,3,'ruina'],[1,2,'caixa'],[5,1,'caixa'],[3,4,'caixa'],[3,2,'tw_estoque']].forEach(function(o){setObj((s[1]+o[1])*N+s[0]+o[0],{t:o[2],area:id})});v.pos[id]=(s[1]+2)*N+s[0]+3});
return novo}
function sync(){var n=montar();
Object.keys(R).forEach(function(k){var i=REC.map(function(r){return r[0]}).indexOf(k),on=feita(R[k][1]);if(on&&i<0)REC.push([k,R[k][2]]);if(!on&&i>=0)REC.splice(i,1)});
var t=TABS.filter(function(t){return t[0]==='Exclusivos'})[0],l=F.filter(function(f){return feita(f[2])}).map(function(f){return'd_'+f[0]});
TABS.forEach(function(t){for(var i=t[1].length-1;i>=0;i--)if(t[0]!=='Exclusivos'&&(t[1][i].indexOf('d_tw_')===0||B[t[1][i]]&&!feita(B[t[1][i]][1])))t[1].splice(i,1);if(t[0]==='Estruturas')Object.keys(B).forEach(function(k){if(feita(B[k][1])&&t[1].indexOf(k)<0)t[1].push(k)})});
if(t){t[1].length=0;Array.prototype.push.apply(t[1],l);if(!l.length)TABS.splice(TABS.indexOf(t),1)}else if(l.length)TABS.push(['Exclusivos',l]);
return n}
var fila=[],t=0,ck=checkQuests;checkQuests=function(dt){ck(dt);if((t-=dt)>0||P.hp<=0)return;t=.7;fila=fila.concat(sync());if(fila.length&&!UI){say('Desbloqueado!',fila.join('\n')+'\n\nVeja em Pausa → Desbloqueios.',[]);fila=[];saveGame()}
Object.keys(A).forEach(function(id){var k=V().pos[id],v=V();if(k==null||v.dia[id]===day()||P.cv)return;var x=(k%N+.5)*T,y=((k/N|0)+.5)*T;if(Math.hypot(P.x-x,P.y-y)<6*T){v.dia[id]=day();[-1,1].forEach(function(d){foes.push({x:x+d*3*T,y:y+2*T,k:'zumbi',hp:KIND.zumbi[0],c:1})});toast(A[id][0]+': há zumbis por aqui')}})};
var mg=migrate;migrate=function(){mg();V();fila=[];sync()};
var it=interact;interact=function(){var i=front(),o=W.o[i];if(!P.cv&&o){if(/^tw_com/.test(o.t))return loja(+o.t.slice(6));if(o.t==='tw_estoque'){var a=A[o.area];for(var k in a[3])recebe(k,a[3][k]);setObj(i,null);toast('Estoque de '+a[0]+' recolhido');return saveGame()}}it()};
var pr=prompt_;prompt_=function(){var o=!P.cv&&W.o[front()];return o&&/^tw_com/.test(o.t)?'OK: negociar':o&&o.t==='tw_estoque'?'OK: recolher estoque':pr()};
/* desenho dentro da ordem do mundo (arte85.js chama) */
function npcV(k,x,y){shadow(x+32,y+56,24);liso(TW.npc[k],[((clock*5|0)%5)*16,0,16,16,x-8,y-20,80,80]);text(C[k][0].replace('Comerciante de ',''),x+32,y-22,18,'#ffe9a8','center')}
function estoqueV(x,y){shadow(x+32,y+58,28);liso(TW.itens,[18,32,14,16,x+4,y,56,64])}
function tela(cat){var l=U.filter(function(x){return x.cat===cat}).map(function(x){var on=feita(x.q);return{ico:x.ico,label:(on?'✔ ':'[Bloqueado] ')+x.n,fn:function(){open_(x.n,[{label:'Voltar',fn:function(){tela(cat)}}],(on?'Liberado':'Bloqueado')+'\n'+x.desc+'\nMissão: '+missao(x.q)+'\nOnde usar: '+x.uso,1,function(){tela(cat)})}}});open_(cat,l.concat({label:'Voltar',fn:geral}),'',1,geral)}
function geral(){open_('Desbloqueios',['Receitas','Móveis','Construções','Comerciantes','Áreas'].map(function(c){var a=U.filter(function(x){return x.cat===c});return{label:c+' '+a.filter(function(x){return feita(x.q)}).length+'/'+a.length,fn:function(){tela(c)}}}).concat({label:'Voltar',fn:pauseMenu}),'',1,pauseMenu)}
var pm=pauseMenu;pauseMenu=function(){pm();UI.items.splice(2,0,{label:'Desbloqueios',fn:geral})};
window.V62={C:C,npc:npcV,estoque:estoqueV,U:U,feita:feita,sync:sync,loja:loja,geral:geral};
})();
