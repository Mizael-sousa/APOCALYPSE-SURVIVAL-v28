/* v82: aparências dos moradores e dois sobreviventes novos. Carregar por último. */
(function(){
/* [parado (6 quadros), andando (8 quadros)] */
var S={farmer:['sprites/moradores82/farmer_idle.png','sprites/moradores82/farmer_walk.png'],merchant:[null,'sprites/moradores82/merchant_walk.png'],oldman:['sprites/moradores82/oldman_idle.png','sprites/moradores82/oldman_walk.png'],monk:['sprites/moradores82/monk_idle.png','sprites/moradores82/monk_walk.png'],clara:['sprites/moradores82/clara_idle.png','sprites/moradores82/clara_walk.png'],archer:['sprites/moradores82/archer_idle.png','sprites/moradores82/archer_walk.png']};
for(var k in S)S[k]=S[k].map(function(u){if(!u)return null;var i=new Image();i.src=u;return i});
/* Dara, Bento e Tomé; Rosa, Caio e Nina mantêm o desenho antigo */
var ROUPA={0:'farmer',1:'merchant',5:'oldman'},lado=new WeakMap();
function pronto(i){return i&&i.complete&&i.width}
function desenha(n,k,fase){var par=S[k][0],and=S[k][1],mv=!!n.mv,im=mv?and:par||and;if(!pronto(im))return false;
var q=im===par?6:8,w=im.width/q,h=im.height,f=mv?(clock*10+fase|0)%q:par?(clock*5+fase|0)%q:0;
if(n.d===2)lado.set(n,-1);else if(n.d===3)lado.set(n,1);
X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(n.x),Math.round(n.y+22));if(lado.get(n)<0&&k!=='clara')X.scale(-1,1);
X.drawImage(im,f*w,0,w,h,-w,-(h-4)*2,w*2,h*2);X.restore();return true}
window.ROUPA82=function(n,i){return ROUPA[i]?desenha(n,ROUPA[i],i*3):false};
window.RETRATO82=function(g,i){var k=ROUPA[i],s=k&&S[k],im=s&&(s[0]||s[1]);if(!pronto(im))return false;var w=im.width/(s[0]?6:8);g.imageSmoothingEnabled=false;g.drawImage(im,(w-28)/2,4,28,26,0,0,28,26);return true};

/* ===== sobreviventes novos (ficam fora de P.npc para não mexer nas missões antigas) ===== */
var NOVOS={
/* o id continua 'anselmo' por causa dos saves; o nome mudou porque o mineiro da gruta também é Anselmo */
anselmo:{nome:'Serafim',oficio:'Monge',roupa:'monk',casa:[32,72],pede:{agua:2},
fala:'Rezo à beira do lago por quem não voltou.',grato:'Descanse um pouco. Você parece cansado.',
acao:'Descansar e meditar (energia cheia)',dar:function(){P.en=100;return 'Você descansou: energia cheia'}},
lia:{nome:'Lia',oficio:'Arqueira',roupa:'archer',casa:[74,28],pede:{madeira:6},
fala:'Vigio a trilha das ruínas. Preciso de madeira para as flechas.',grato:'Sempre que passar, divido o que caçar.',
acao:'Receber parte da caça (+2 comida)',dar:function(){return give('comida',2)?'Lia dividiu a caça: +2 comida':null}},
/* v88: Clara cuida da vila. Anda entre a praça, o poço, a loja e as casas; à noite dorme na loja */
clara:{nome:'Clara',oficio:'Zeladora',roupa:'clara'}};
var vivos=[],de=null;
function ponto(c){for(var r=0;r<12;r++)for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var x=(c[0]+b)*T+32,y=(c[1]+a)*T+32;
if(!blocked(x,y)&&!blocked(x-24,y)&&!blocked(x+24,y)&&!inside({x:x,y:y}))return[x,y]}return[c[0]*T+32,c[1]*T+32]}
function preparar(){if(de===P&&(vivos.length===3||!P.vila85))return;de=P;P.v82=P.v82||{};vivos=Object.keys(NOVOS).filter(function(id){return id!=='clara'||P.vila85}).map(function(id,j){
var s=P.v82[id]||(P.v82[id]={}),p=s.p||(s.p=ponto(NOVOS[id].casa||(P.vila85.praca?[P.vila85.praca[0]+5,P.vila85.praca[1]+6]:[48,50])));
return{viaj:id,x:p[0],y:p[1],ox:p[0],oy:p[1],d:0,t:0,mv:false,alvo:null,fase:j*5+2}})}
window.VIAJ82=function(){if(!P||!P.npc||P.cv)return[];preparar();return vivos.filter(function(n){return !n.dentro})};
var up=updatePlayer;updatePlayer=function(dt){up(dt);if(P.cv||!P.npc)return;preparar();var noite=isNight();
vivos.forEach(function(n){if(n.viaj==='clara')return passeio(n,dt,noite);if(Math.hypot(n.x-P.x,n.y-P.y)>1500)return;
if((n.t-=dt)<0){n.t=3+Math.random()*4;var g=Math.random()*6.28;n.alvo=noite||Math.random()<.4?null:[n.ox+Math.cos(g)*150,n.oy+Math.sin(g)*100]}
var a=noite?[n.ox,n.oy]:n.alvo,ox=n.x,oy=n.y;
if(a){var dx=a[0]-n.x,dy=a[1]-n.y,d=Math.hypot(dx,dy);if(d>12){moveBody(n,dx/d*60*dt,dy/d*60*dt);n.d=dirOf(dx,dy)}}
n.mv=Math.hypot(n.x-ox,n.y-oy)>.3;n.sleep=noite&&!n.mv})};
/* ---------- Clara ---------- */
window.CLARA88=function(){return vivos.filter(function(n){return n.viaj==='clara'})[0]};
/* pontos por onde ela passa: lugares da praça, quadro de avisos, poço, porta da loja e portas das casas */
function rotaDela(){var l=[],p=P.vila85.praca;if(p)[[4,5],[6,5],[5,2],[8,2],[2,2],[5,7],[7,6]].forEach(function(q){l.push([(p[0]+q[0]+.5)*T,(p[1]+q[1]+.5)*T])});
P.casas.forEach(function(c,i){if(c.dono==null||c.del)return;var q=VILA85.porta(i);if(!p||Math.hypot(q.x/T-p[0]-5,q.y/T-p[1]-4)<22)l.push([q.x,q.y+(c.loja?10:24)])});return l}
function passeio(n,dt,noite){var s=VILA85.loja(),chuva=wet()&&!noite,longe=Math.hypot(n.x-P.x,n.y-P.y)>1500,q;
if(s>=0&&(noite||chuva)){if(n.dentro)return;q=VILA85.porta(s);if(longe||Math.hypot(n.x-q.x,n.y-q.y)<56){n.dentro=1;n.mv=false;n.sleep=false;n.x=q.x;n.y=q.y;n.alvo=null;return}
ANDAR85(n,q.x,q.y,dt);return}
n.dentro=0;n.sleep=noite;if(longe||noite){n.mv=false;return}
/* para e olha quando o jogador chega perto */
if(Math.hypot(n.x-P.x,n.y-P.y)<84&&!(n.pulou>0)){n.mv=false;n.parada=(n.parada||0)+dt;if(n.parada>6){n.pulou=8;n.parada=0}return}n.pulou=(n.pulou||0)-dt;
if(n.t>0){n.t-=dt;n.mv=false;return}
if(!n.alvo){var l=rotaDela();if(!l.length){n.t=5;return}n.alvo=l[Math.random()*l.length|0];n.anda=0}
var d=ANDAR85(n,n.alvo[0],n.alvo[1],dt);n.anda+=dt;n.freio=n.mv?0:(n.freio||0)+dt;if(d<=46||n.anda>40||n.freio>.8){n.freio=0;n.alvo=null;n.mv=false;n.t=3+Math.random()*6}}
/* conversas: um assunto por opção, a fala muda a cada vez e acompanha o que acontece no jogo */
var ASSUNTO=[['Como está a vila?',function(){var aj=P.npc.filter(function(n){return n.helped}).length;return[aj<2?'Cada um no seu canto, com medo do outro. Você anda por aí, dá uma força pra eles.':aj<5?'Já tem mais gente acenando de manhã. Faz tempo que eu não via isso.':'A praça enche no fim da tarde. Parece até a vila de antes.','Varro a praça todo dia. Se a gente larga, o mato toma conta em uma semana.','Às cinco todo mundo se junta na fogueira. Aparece lá.']}],
['Falta alguma coisa?',function(){var l=['Comida a gente guarda pro inverno. Abóbora e batata aguentam bem.','Tábua boa anda rara. Duas madeiras dão uma, se você serrar com calma.','A água do poço é limpa. A do rio eu fervo.'];if(season()===3)l.unshift('No inverno quase nada brota. Quem tem estufa divide com quem não tem.');if(P.food<35)l.unshift('Você está com cara de fome. Come antes de sair andando por aí.');return l}],
['E os bichos da mata?',function(){var l=['O urso para e encara antes de correr. Quando ele encarar, você já tem que estar indo embora.','Javali corre reto e pesado. Muda de direção que ele passa.','O veado só avança se você chegar perto demais. Ferido, ele foge.','Lobo vem em curva e não larga fácil. Entra em casa e fecha a porta.'];if(isNight())l.unshift('De noite eles enxergam mais longe que a gente. Fica perto da luz.');return l}],
['O que você acha das construções?',function(){var n=CASAS.completas().length;return[n?'Vi a sua obra. '+(n>1?'Já são '+n+' casas de pé!':'Ficou firme.'):'Começa com uma casa de palha. É simples, mas segura a chuva.','Palha se junta cortando arbusto. Madeira pede tábua. Pedra demora, mas não tem frio que passe.','A loja estava caindo aos pedaços. O telhado novo quem fez foi o Tomé.']}],
['Fala dos outros moradores',function(){return['A Dara conversa com as plantas. Não ri, que funciona.','O Bento reclama de tudo, mas nunca deixou ninguém sem comida.','O Tomé fala pouco. Ele ajudou a erguer aquele laboratório e isso pesa.','A Nina conserta até o que não quebrou.',P.v82&&P.v82.lia&&P.v82.lia.irma?'Soube da Lia e do Caio. Chorei, não vou mentir.':'O Caio olha pra estrada toda tarde. Espera alguém, mas não diz quem.']}],
['Como você sobreviveu?',function(){return['Eu costurava pra metade da cidade. Quando a névoa veio, me tranquei no porão com sete vizinhos.','Saímos quatro. Viemos andando até ver a fumaça da fogueira da praça.','Regra minha: água antes de tudo, luz antes de escurecer, e nunca sozinha na mata.']}]];
function falaClara(txt){var s=P.v82.clara;s.met=1;s.k=s.k||{};say('Clara · Zeladora','"'+(txt||(isNight()?'Já é tarde. Entra, que a noite não perdoa.':wet()?'Que chuva! Pelo menos enche o reservatório.':s.oi?'Oi de novo! Precisa de alguma coisa?':'Oi! Eu sou a Clara. Cuido da praça e fico de olho em todo mundo.'))+'"',
ASSUNTO.map(function(a,i){return{label:a[0],fn:function(){var l=a[1](),k=s.k[i]||0;s.k[i]=(k+1)%l.length;falaClara(l[k%l.length])}}}));s.oi=1}
var da=drawAnimal;drawAnimal=function(a){if(!a.viaj)return da(a);var c=NOVOS[a.viaj],s=P.v82[a.viaj];
shadow(a.x,a.y+20,20);desenha(a,c.roupa,a.fase);
text(s.met?c.nome:'?',a.x,a.y-54,22,'#ffe9b0','center');if(a.sleep)text('z z',a.x+30,a.y-36,20,'#bcd8ff')};
function conversa(n){if(n.viaj==='clara')return falaClara();var c=NOVOS[n.viaj],s=P.v82[n.viaj],l=[];s.met=1;
if(!s.helped)l.push({label:'Ajudar ('+Object.keys(c.pede).map(function(k){return IT[k]+' '+count(k)+'/'+c.pede[k]}).join(', ')+')',fn:function(){
if(!canPay(c.pede))return toast('Você ainda não tem o que foi pedido');pay(c.pede);s.helped=1;saveGame();toast(c.nome+' agradece a ajuda');conversa(n)}});
else l.push({label:c.acao,fn:function(){if(s.dia===day())return toast('Volte amanhã');var m=c.dar();if(!m)return toast('Mochila cheia');s.dia=day();saveGame();toast(m)}});
say(c.nome+' · '+c.oficio,'"'+(s.helped?c.grato:c.fala)+'"',l)}
window.CONVERSA82=conversa;conversa.nome=function(n){return NOVOS[n.viaj].nome};
var it=interact;interact=function(){if(P.sit==null&&!P.cv&&!placing){var fx=P.x+P.dx*44,fy=P.y+P.dy*44,
n=VIAJ82().filter(function(n){return Math.hypot(n.x-fx,n.y-fy)<56})[0];if(n)return conversa(n)}it()};
})();
