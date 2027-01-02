/* ===== v105: cinco biomas além do vale =====
   Cada bioma é um mapa próprio de 96x96, a céu aberto, ligado por um portal na borda do vale (nada do vale muda de lugar).
   Usa o mesmo caminho das cavernas: P.cv = {k:20..24, back}, mudanças em P.cdone[k], mundo de fora em surf.
   W.b = tipo de cada bloco: 0 chão, 1 maciço (rocha, gelo, mata), 2 água, 3 piso ou estrada, 4 terreno fofo, 5 ponte, 6 gelo liso.
   Save em P.bio: t portais no vale, v visitados, vis {k:[linhas de 24 células]}, m marcos, a animais, pg páginas, g guardiões, r relíquias, e dia da última renovação, al dia em que alimentou. */
var BIO105;
(function(){
var C=CAV98,A=BART105,pix=C.pix,por=C.por,memo=C.memo,g5=C.G,X0=12,X1=83,Y0=10,Y1=77;
var B=[
{id:'deserto',n:'Deserto Rubro',s:'O sol cobra caro de quem vem sem água',cor:'#ffb45a',alvo:[90,60],ent:[17,46],tem:[70,22],ms:[[34,22],[46,62],[72,56]],lago:[[40,40,5,3.6]],lig:[[0,1],[0,2],[1,4],[2,3],[3,4],[1,2]],
 mc:[['tendad','Acampamento dos Nômades','As brasas ainda estão mornas. Alguém partiu às pressas para o leste.',{agua:3,comida:2,tecido:2}],['arco','Arco dos Ventos','O vento passa pela pedra e canta sempre a mesma nota.',{areia105:3}],['costela','Gigante de Ossos','Nenhum bicho de hoje tem este tamanho.',{reliquia:1,ferro:3}]],
 tn:'Templo do Sol',tt:'No alto da porta está escrito: "O sol guarda. A sombra espera."',rel:['Sol de Ouro','O coração de rubi ainda é morno.'],gd:['escorp','Rei Escorpião'],
 pag:'Dia 12. A água acabou ao meio-dia. Os cactos salvaram a minha vida: a fruta vermelha mata a sede. O templo fica a nordeste, mas algo enorme se mexe debaixo da areia.',
 chao:['#d9a65c','#e3b469','#ecc27a','#f4d090'],alt:['#e8bd70','#f0ca82','#f8d896','#ffe6ac'],ag:['#1f7f92','#2f9cab','#5fc4c8','#c8f4ec'],mar:'#8fae50',topo:['#a85838','#b8663f','#c8764a'],te:'#5a2a1c',fa:['#8f4630','#a85a3a','#c47248','#dd8c5a'],piso:['#c89858','#d6a866','#e2b876'],
 gema:{a:'areia105',f:'figo105'},bic:['camelo','lagarto'],ini:[['escorp',.65],['mumia',.35]],lento:.8,mapa:['#dcae66','#9c5036','#3fa4b4','#b98a50','#efcb86'],
 veg:[['saguaro',.045,1],['opuntia',.03,0],['rochad',.022,2],['areia',.022,0],['palmeira',0],['costela',.0015,0],['vaso',.005,0]]},
{id:'gelo',n:'Floresta Congelada',s:'Até o silêncio congela aqui',cor:'#9fe0ff',alvo:[30,7],ent:[48,72],tem:[48,20],ms:[[24,54],[74,48],[26,26]],lago:[[56,44,8,5]],lig:[[0,1],[0,2],[1,3],[3,4],[2,4],[1,2]],
 mc:[['iglu','Iglu do Explorador','Um fogareiro aceso e uma cama de peles. O dono voltou há pouco.',{comida:3,tecido:2,curativo:1}],['navio','Navio Preso no Gelo','Chama-se Aurora. O último registro tem mais de cem anos.',{barra99:2,tabua:4}],['totemg','Olho do Inverno','Cristais crescem em volta, sempre apontados para o norte.',{gelo105:3}]],
 tn:'Santuário Glacial',tt:'Dentro do gelo da parede, uma chama azul queima sem derreter nada.',rel:['Floco Eterno','Nunca derrete, nem na palma da mão.'],gd:['yeti','Yeti Ancião'],
 pag:'Dia 31. Sem a tocha acesa o frio me venceria em um minuto. As amoras azuis aquecem por dentro. O gigante branco guarda o santuário ao norte: avisa antes de atacar, levanta os dois braços.',
 chao:['#c9dcec','#d8e7f3','#e6f0f8','#f4f9fd'],alt:['#dbe9f5','#e9f2fa','#f5fafe','#ffffff'],ag:['#1d5a8c','#2f7ab0','#5aa8d4','#d8f4ff'],mar:'#a8c8e0',topo:['#dfeaf4','#eef5fb','#ffffff'],te:'#3a5878',fa:['#4a7ca8','#5f98c4','#84bce0','#b4dcf2'],piso:['#8fb4d0','#a4c6de','#b8d6ea'],
 gema:{a:'gelo105',f:'amora105'},bic:['pinguim','raposa'],ini:[['lobog',.7],['yeti',.3]],lento:.62,mapa:['#dfeaf4','#6f97b8','#3b84b8','#9cc0da','#ffffff'],
 veg:[['pinheiro',.1,1],['pinho',.045,1],['gelo',.018,2],['amora',.022,0],['rochan',.016,2],['troncon',.006,0]]},
{id:'pantano',n:'Pântano das Névoas',s:'A água escura esconde mais do que reflete',cor:'#a8e07a',alvo:[10,84],ent:[78,18],tem:[22,60],ms:[[56,26],[30,26],[66,62]],lago:[[46,46,6,4]],lig:[[0,1],[0,3],[1,2],[2,4],[3,4],[1,3]],
 mc:[['cabana','Cabana de Palafita','A panela ainda está quente. Na porta: "Não siga as luzes".',{comida:2,cogumelo98:3}],['barcoa','Barco Engolido','A lama subiu até o convés. Ainda há uma caixa presa na proa.',{tabua:3,fibra:4,escama103:1}],['salgueirao','Salgueiro Chorão','Debaixo dele nenhum bicho faz barulho.',{lotus105:3}]],
 tn:'Altar Afundado',tt:'A caveira olha para o sul. Alguém trocou os olhos dela por pedras verdes.',rel:['Olho do Lodo','Pisca quando ninguém está olhando.'],gd:['jacare','Mandíbula'],
 pag:'Dia 40. A lama segura as pernas: prefiro as pontes. As luzes verdes não são lanternas. Vi flores de lótus na beira da água; dão ótimas botas impermeáveis.',
 chao:['#4f5f34','#5a6b3a','#667842','#73864c'],alt:['#4a3e2c','#554833','#61523a','#6e5e44'],ag:['#26423a','#305246','#416a56','#86a86a'],mar:'#3a3022',topo:['#2f4230','#3a5038','#486144'],te:'#141c14',fa:['#33291f','#44372a','#564634','#6a5740'],piso:['#5f6854','#6c765f','#7a846b'],
 gema:{a:'lotus105',f:'cogumelo98'},bic:['sapo','garca'],ini:[['jacare',.55],['fatuo',.45]],lento:.55,mapa:['#647542','#26331f','#3a6254','#8a7448','#55483a'],
 veg:[['mortaa',.055,1],['salgueiro',.016,1],['taboa',.06,0],['lotus',.02,0],['cogv',.016,0],['turfa',.014,0]]},
{id:'densa',n:'Mata Sem Fim',s:'O céu some atrás das folhas',cor:'#8ae07a',alvo:[5,44],ent:[78,46],tem:[26,24],ms:[[58,62],[56,26],[28,62]],lago:[[42,42,4,3]],lig:[[0,1],[0,2],[2,4],[1,3],[3,4],[1,2]],
 mc:[['aviao','Avião Perdido','As plantas já moram na cabine. O rádio ainda chia.',{pecas:3,sucata:4}],['gigante','Árvore-Mãe','São precisas dez pessoas para abraçar este tronco.',{seiva105:3}],['idolo','Ídolo Esquecido','Ele sorri. Ou está mostrando os dentes.',{reliquia:1,cacau105:3}]],
 tn:'Templo Coberto',tt:'Os degraus foram gastos por milhares de pés. Depois, por ninguém.',rel:['Máscara de Jade','Dizem que quem a usa nunca se perde.'],gd:['planta','Flor Devoradora'],
 pag:'Dia 53. Os cipós fecham as passagens, mas um bom golpe de machado, foice ou espada abre caminho. Não chegue perto das flores de dente. A maior delas criou raiz bem na frente do templo.',
 chao:['#3a5a2c','#446733','#4f753a','#5b8442'],alt:['#4a4a28','#565530','#636138','#717042'],ag:['#1c5a5c','#277476','#46a09a','#b8f0d8'],mar:'#5c4a2c',topo:['#1f4a26','#2b5e2e','#3a7638'],te:'#0e1f12',fa:['#33241a','#463222','#5a422e','#6e543a'],piso:['#747866','#82866f','#90947c'],
 gema:{a:'seiva105',f:'cacau105'},bic:['macaco','arara'],ini:[['onca',.6],['planta',.4]],lento:.85,mapa:['#4e7239','#1c3f22','#2f8684','#8a8e76','#646238'],
 veg:[['selva',.1,1],['samam',.1,0],['cacau',.022,1],['seringa',.02,1],['florg',.014,0],['gigantep',.008,1]]},
{id:'cidade',n:'Cidade Silenciosa',s:'Os sinais continuam fechados para ninguém',cor:'#ffd27a',alvo:[89,12],ent:[18,70],tem:[70,20],ms:[[42,58],[70,56],[28,26]],lago:[],lig:[[0,1],[1,2],[1,3],[3,4],[2,4]],rua:1,
 mc:[['posto','Posto da Saída','Na placa: "Última gasolina antes da fronteira".',{sucata:4,pecas:2}],['torre5','Torre de Rádio','Ela transmite um bipe a cada minuto. Há quarenta anos.',{circuito105:3}],['onibus','Ônibus da Evacuação','Ficaram mochilas pequenas nos bancos.',{tecido:3,lata105:2}]],
 tn:'Instituto Aurora',tt:'"Projeto Névoa: suspenso." A data é a véspera do primeiro dia.',rel:['Núcleo Aurora','A máquina que começou tudo. Agora, só um brilho.'],gd:['drone','Sentinela Alfa'],
 pag:'Dia 70. Foi aqui. O instituto abriu a fenda e a névoa saiu por ela. As máquinas ainda patrulham. Os barris furados queimam a pele: fique longe do verde.',
 chao:['#6f7456','#7b8060','#878b6a','#949876'],alt:['#77736a','#858076','#938e82','#a19c8f'],ag:['#3a4a3c','#4a5c48','#647a58','#a8c880'],mar:'#5a564c',topo:['#75726c','#86827a','#98948a'],te:'#2c2a2a',fa:['#56504c','#6a625c','#7f766e','#958b81'],piso:['#4a4b50','#525358','#5b5c61'],
 gema:{a:'circuito105',f:'lata105'},bic:['corvo','gato'],ini:[['zumbi',.4],['rapido',.25],['drone',.35]],lento:.85,mapa:['#868a68','#4a4745','#4a5c48','#33343a','#938e82'],
 veg:[['entulho5',.02,0],['mortaa',.02,1],['carro',.006,0],['lixeira',.008,0],['quadro',.008,0],['barril',.007,0],['maquina',.004,0],['poste',.004,0]]}];
var NB=B.length;
function em(){return !!(P&&P.cv&&P.cv.k>=20&&P.cv.k<20+NB)}
function K(){return P.cv.k-20}
function S(){var s=P.bio||(P.bio={});['v','vis','m','a','pg','g','r','e','al','bau'].forEach(function(q){s[q]=s[q]||{}});return s}
function id(x,y){return y*N+x}

/* ---------- itens ---------- */
var ITEM={areia105:['Areia dourada',1,'Do Deserto Rubro. Derrete em vidro fino para cantis.'],gelo105:['Gelo eterno',1,'Da Floresta Congelada. Não derrete nunca.'],lotus105:['Flor de lótus',1,'Do Pântano das Névoas. A água escorre por ela.'],seiva105:['Seiva dourada',1,'Da Mata Sem Fim. Brilha no escuro.'],circuito105:['Circuito antigo',1,'Da Cidade Silenciosa. Ainda funciona.'],
figo105:['Figo-de-cacto',2,'Comestível: +14 de fome e +25 de sede.'],amora105:['Amora-da-neve',2,'Comestível: +12 de fome e aquece o corpo.'],cacau105:['Cacau',2,'Comestível: +18 de fome e +15 de energia.'],lata105:['Comida enlatada',2,'Comestível: +35 de fome.'],
cantil105:['Cantil de vidro',6,'Na mochila, a sede cai 40% mais devagar, e o calor do deserto incomoda pouco.'],casaco105:['Casaco polar',6,'Na mochila, o frio não faz efeito em você.'],botas105:['Botas de brejo',6,'Na mochila, areia, neve e lama não deixam você lento.'],lampiao105:['Lampião de seiva',6,'Na mochila, ilumina muito mais longe no escuro.'],radar105:['Radar de expedição',6,'Na mochila, mostra baús, páginas e animais no mapa dos biomas.'],
estrela105:['Estrela do Explorador',6,'Na mochila: viaje direto para qualquer bioma em Menu > Expedições.']};
for(var q in ITEM){IT[q]=ITEM[q][0];CAT[q]=ITEM[q][1];DESC[q]=ITEM[q][2]}
[['cantil105',{areia105:6,couro:2}],['casaco105',{gelo105:5,couro:3,tecido:3}],['botas105',{lotus105:5,couro:3}],['lampiao105',{seiva105:5,ferro:3}],['radar105',{circuito105:5,pecas:3}]].forEach(function(r){REC.push(r)});
if(window.MERC104){var V=MERC104.V;V.areia105=3;V.gelo105=4;V.lotus105=4;V.seiva105=4;V.circuito105=6;V.figo105=2;V.amora105=2;V.cacau105=3;V.lata105=4}
var COME={figo105:[14,25,0],amora105:[12,5,0,1],cacau105:[18,0,15],lata105:[35,0,0]};
B.forEach(function(b,k){var r='relq'+k+'_105',f='f_relq'+k,c={};IT[r]=b.rel[0];CAT[r]=1;DESC[r]=b.rel[1]+' Use para escolher onde expor.';c[r]=1;LAR101.ART[f]=function(){return memo('expo'+k,function(){return pix(36,52,function(E,R,L,p){R('#7d4f2b',6,38,24,12);R('#a8713f',6,38,24,3);R('#d09a5e',4,35,28,4);R('#54331b',6,48,24,2);R('#ffd23f',13,42,10,3);A.REL[k](function(x,y,a,d,e){E(x+2,y+3,a,d,e)},function(q,x,y,w,h){R(q,x+2,y+3,w,h)},function(q,x,y,u,v,g){L(q,x+2,y+3,u+2,v+3,g)})})})};LAR101.novo(f,b.rel[0],6,c,{l:'a',d:'Relíquia: '+b.n+'.'})});
/* enfeites feitos com o que os biomas dão */
var DEC={f_cacto105:['Cacto no vaso',{areia105:2,figo105:1},[34,50],function(E,R,L,p){R('#c86a3c',9,36,16,11);R('#f0a070',7,34,20,4);R('#7e3c22',21,38,4,9);var c=['#9ccc5c','#5f9a3c','#356a2c'];LEND102.curva(E,[[17,35],[17,10]],5,5,c);LEND102.curva(E,[[17,26],[8,24],[7,15]],3,2.6,c);LEND102.curva(E,[[17,22],[26,20],[27,12]],3,2.6,c);for(var y=10;y<34;y+=4){p(15,y,'#f0f0c8');p(20,y+2,'#f0f0c8')}E(17,5,3,2.4,'#ff8ab8')},'a'],
f_neve105:['Boneco de neve',{gelo105:3,madeira:1},[40,54],function(E,R,L){var n=['#ffffff','#dcecf8','#a8c4dc'];E(20,42,13,10,n);E(20,27,9,8,n);E(20,15,7,7,n);R('#2a2c30',13,8,15,3);R('#2a2c30',16,2,9,7);R('#c8443c',16,7,9,2);R('#1c1210',17,13,2,2);R('#1c1210',22,13,2,2);L('#ff8a3a',20,16,14,17,2);L('#7d5a3a',12,26,3,20,1);L('#7d5a3a',28,26,37,20,1);R('#c8443c',13,21,15,3);R('#c8443c',24,23,4,7);R('#1c1210',20,27,2,2);R('#1c1210',20,31,2,2)},'f'],
f_lotus105:['Laguinho de lótus',{lotus105:3,pedra:5},[56,34],function(E,R,L){E(28,20,26,12,['#b4b4b0','#85878a','#55585e']);E(28,19,22,9,['#8fd0d8','#3f94a4','#256a7c']);E(18,20,7,3,['#8fc468','#5c9448','#356434']);E(38,22,7,3,['#8fc468','#5c9448','#356434']);[[38,17],[18,15]].forEach(function(q){E(q[0]-4,q[1]+1,3,2.4,'#f49ad0');E(q[0]+4,q[1]+1,3,2.4,'#f49ad0');E(q[0],q[1]-1,3,5,['#fff6fc','#ffb8e0','#d070b0'])});R('#e0fbff',27,14,5,1)},'f'],
f_orq105:['Flor gigante',{seiva105:3,fibra:3},[44,54],function(E,R,L){LEND102.curva(E,[[22,51],[20,38],[22,26]],2.4,2,['#9ad85c','#4f9a3c','#2a682e']);LEND102.curva(E,[[21,48],[8,42]],4,1.4,['#9ad85c','#4f9a3c','#2a682e']);LEND102.curva(E,[[21,46],[36,40]],4,1.4,['#9ad85c','#4f9a3c','#2a682e']);[[10,18],[34,18],[15,8],[29,8],[22,28]].forEach(function(q){E(q[0],q[1],8,7,['#ffb0e0','#e85aa8','#9a2c6c'])});E(22,17,8,7,['#ffe08a','#f0a020','#a85c10'])},'a'],
f_neon105:['Letreiro de neon',{circuito105:3,vidro:2},[44,52],function(E,R,L){R('#55585e',20,28,4,21);R('#85878a',13,46,18,4);R('#1c1a2c',3,5,38,24);R('#4c4870',3,5,38,2);L('#ff5ab0',9,11,14,23,2);L('#ff5ab0',14,23,19,11,2);L('#5fe0ff',23,11,23,23,2);R('#5fe0ff',27,11,7,2);R('#5fe0ff',27,11,2,13);R('#5fe0ff',27,16,6,2);R('#5fe0ff',27,22,7,2)},'a',[36,210]]};
Object.keys(DEC).forEach(function(k){var d=DEC[k],o={l:d[4],d:'Feito com achados dos biomas.'};if(d[5])o.luz=d[5];LAR101.ART[k]=function(){return memo('dc'+k,function(){return pix(d[2][0],d[2][1],d[3])})};LAR101.novo(k,d[0],6,d[1],o)});
var ICO={areia105:function(E,R){E(10,13,8,5,['#ffe8a8','#f0c464','#c08a34']);E(10,9,5,4,['#fff4c8','#f8d47c','#d09a40']);R('#fff',8,8,1,1);R('#fff',13,12,1,1)},gelo105:function(E,R,L){R('#8fd4f8',7,3,6,14);R('#fff',7,3,2,14);R('#3f8ccc',11,4,2,13);R('#8fd4f8',3,9,4,8);R('#fff',3,9,1,8);R('#8fd4f8',13,8,4,9);R('#3f8ccc',15,9,2,8)},lotus105:function(E,R){E(10,15,8,3,['#8fc468','#5c9448','#356434']);E(5,11,3.4,3,['#ffe4f4','#f49ad0','#b8549a']);E(15,11,3.4,3,['#ffe4f4','#f49ad0','#b8549a']);E(10,8,4,6,['#fff6fc','#ffb8e0','#d070b0'])},seiva105:function(E,R){R('#b8d8e0',6,3,8,3);R('#a8713f',7,1,6,3);E(10,12,6,6,['#ffe9a0','#f0a82c','#a8641a']);R('#fff8d8',7,9,2,4)},circuito105:function(E,R,L){R('#2f7a4a',3,4,14,12);R('#5fb07a',3,4,14,1);R('#1c1f24',7,7,6,6);R('#ffd23f',4,6,2,1);R('#ffd23f',4,9,2,1);R('#ffd23f',4,12,2,1);R('#ffd23f',14,6,2,1);R('#ffd23f',14,9,2,1);R('#ffd23f',14,12,2,1);R('#5fe0ff',9,9,2,2)},
figo105:function(E,R){E(10,11,5.6,7,['#ff9ab0','#e0345c','#8c1c3c']);R('#9ccc5c',7,3,6,2);R('#f4f4d0',8,9,1,1);R('#f4f4d0',12,12,1,1);R('#f4f4d0',8,14,1,1)},amora105:function(E,R){[[7,8],[13,8],[6,13],[14,13],[10,11],[10,16]].forEach(function(q){E(q[0],q[1],3,3,['#a8c8ff','#4a6ad8','#2a3a8a'])});R('#7ab08a',8,2,4,3);R('#fff',6,6,1,1)},cacau105:function(E,R,L){E(10,10,5,8,['#ffb46a','#d8642c','#8a3418']);L('#8a3418',10,3,10,17,1);L('#ffdca0',7,5,7,14,1);R('#7c4e2c',9,1,2,2)},lata105:function(E,R){R('#9aa8b2',5,4,10,13);R('#c8443c',5,7,10,7);R('#ff8a7a',5,7,2,7);E(10,4,5,1.6,['#fff','#dfe6ee','#9aa8b2']);R('#ffe9a8',8,9,5,3);R('#56626c',5,16,10,1)},
cantil105:function(E,R){E(10,12,6,6,['#d8f4ff','#7cc4e0','#3a84a8']);R('#a8713f',8,2,4,4);R('#8a5a34',4,11,12,2);R('#fff',7,8,2,2)},casaco105:function(E,R){R('#4a7ab0',4,6,12,12);R('#7ca8d8',4,6,3,12);R('#f4f8fc',5,3,10,4);R('#f4f8fc',4,16,12,2);R('#4a7ab0',2,7,3,8);R('#4a7ab0',15,7,3,8);R('#f4f8fc',2,14,3,2);R('#f4f8fc',15,14,3,2);R('#f4f8fc',9,7,2,9)},botas105:function(E,R){[3,11].forEach(function(x){R('#5c8a3a',x,4,5,11);R('#8fb85a',x,4,2,11);R('#5c8a3a',x,13,7,4);R('#365a28',x,16,7,1);R('#ffb8e0',x,4,5,2)})},lampiao105:function(E,R){R('#56626c',6,16,8,2);R('#56626c',7,3,6,3);R('#9aa8b2',9,1,2,2);E(10,10.5,5,5.4,['#fff6c8','#ffc83c','#d8861c']);R('#fff',9,8,2,5);R('#56626c',4,6,1,10);R('#56626c',15,6,1,10)},radar105:function(E,R,L){R('#56626c',3,3,14,14);R('#9aa8b2',3,3,14,2);E(10,11,5,5,['#1c5a3a','#123a28','#0a2418']);L('#5fe06a',10,11,13,7,1);R('#c8ffb0',7,10,1,1);R('#c8ffb0',12,13,1,1);R('#ff5a4a',14,1,2,3)},
estrela105:function(E,R,L,p){for(var n=0;n<5;n++){var a=-1.57+n*1.2566;L('#ffd23f',10,10,10+Math.cos(a)*7.5,10+Math.sin(a)*7.5,3)}E(10,10,4,4,['#fff8d0','#ffd23f','#c8901c']);E(10,10,2,2,'#5fe0ff')}};
var ic=icon;icon=function(i,x,y,s){var m=/^relq(\d)_105$/.exec(i||''),c=m?A.relic(+m[1]):ICO[i]&&memo('i5'+i,function(){return pix(20,20,ICO[i])});if(!c)return ic(i,x,y,s);var z=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(c,x,y,s,s);X.imageSmoothingEnabled=z};
var us=useSlot;useSlot=function(i){var s=P.inv[i],c=s&&s.id,m=/^relq(\d)_105$/.exec(c||''),f=COME[c];if(m){if(em()||P.cv&&P.cv.k<100)return toast('Exponha em casa ou no vale');if(UI)close_();placing='f_relq'+m[1];return toast('Escolha o lugar e aperte '+(TECLA[ENTRADA]||TECLA.tv).OK)}
if(c&&ITEM[c]&&CAT[c]===6)return toast(c==='estrela105'?'Abra Menu > Expedições para viajar':'Funciona só de estar na mochila');
if(!f)return us(i);if(P.food>=100&&!(f[1]&&P.water<100)&&!(f[2]&&P.en<95)&&!(f[3]&&P.temp<36))return toast('Você não precisa disso agora');P.food=Math.min(100,P.food+f[0]);P.water=Math.min(100,P.water+f[1]);P.en=Math.min(100,P.en+f[2]);if(f[3])P.temp=Math.min(37,P.temp+1.5);take(c,1);toast('Comeu: '+IT[c]);beep(520,.1)};

/* ---------- objetos: [sólido, uso, prêmio, dica, largura e altura da base em blocos] ---------- */
var OB={saguaro:[1],opuntia:[1,'colhe',{figo105:2},'colher figo-de-cacto'],palmeira:[1,'corta',{madeira:4},'cortar'],rochad:[1,'mina',{pedra:4},'minerar'],arco:[1,0,0,0,5,1],areia:[0,'pega',{areia105:2},'juntar areia dourada'],costela:[1,0,0,0,2,1],vaso:[1,'quebra',0,'quebrar o vaso'],colunad:[1],mured:[1],templo0:[1,0,0,0,5,2],tendad:[1,0,0,0,3,1],
pinheiro:[1,'corta',{madeira:5},'cortar'],pinho:[1,'corta',{madeira:3},'cortar'],gelo:[1,'mina',{gelo105:2},'minerar gelo eterno'],rochan:[1,'mina',{pedra:4},'minerar'],amora:[1,'colhe',{amora105:2},'colher amoras'],troncon:[1,'corta',{madeira:4},'cortar'],murog:[1],colunag:[1],iglu:[1,0,0,0,3,1],navio:[1,0,0,0,6,2],totemg:[1,0,0,0,1,1],templo1:[1,0,0,0,5,2],
mortaa:[1,'corta',{madeira:3},'cortar'],salgueiro:[1,'corta',{madeira:5,fibra:2},'cortar'],taboa:[0,'pega',{fibra:2},'colher taboa'],lotus:[0,'colhe',{lotus105:2},'colher lótus'],cogv:[1,'cogu',{cogumelo98:2},'colher cogumelos'],turfa:[1,'quebra',{carvao99:2},'cavar turfa'],cabana:[1,0,0,0,3,2],barcoa:[1,0,0,0,2,1],salgueirao:[1,0,0,0,1,1],murop:[1],templo2:[1,0,0,0,5,2],
gigante:[1,0,0,0,2,1],gigantep:[1],selva:[1,'corta',{madeira:5},'cortar'],samam:[0],cipo:[1,'cipo',{fibra:3},'abrir caminho'],cacau:[1,'colhe',{cacau105:2},'colher cacau'],seringa:[1,'colhe',{seiva105:2},'recolher seiva'],florg:[1],murom:[1],colunam:[1],aviao:[1,0,0,0,5,1],idolo:[1,0,0,0,1,1],templo3:[1,0,0,0,5,2],
predio:[1,0,0,0,4,3],carro:[1,'quebra',{pecas:1,sucata:2},'procurar peças',2,1],onibus:[1,0,0,0,4,1],poste:[1],semaf:[1],barril:[1],lixeira:[1,'quebra',0,'revirar'],maquina:[1,'colhe',{lata105:2},'forçar a máquina'],quadro:[1,'colhe',{circuito105:2},'retirar circuitos'],entulho5:[1,'quebra',{sucata:2,pedra:2},'vasculhar'],murou:[1],posto:[1,0,0,0,4,1],torre5:[1,0,0,0,2,1],templo4:[1,0,0,0,5,2],
pagina:[1,'pagina',0,'ler a página do diário'],pedest:[1,'relic',0,''],volta:[1,'volta',0,'voltar ao vale'],fogo:[1],bau:[1,'bau',0,'abrir o baú'],bloq:[1],trilha:[1]};
var ART_={totemg:'gelo',salgueirao:'salgueiro',gigantep:'gigante',torre5:'torre'},ESC={totemg:3.4,salgueirao:3,gigante:2.6,gigantep:1.7,arco:2,idolo:2.4,costela:2.4,barcoa:2.6};
for(q in OB){if(OB[q][0])SOLID[q+'105']=1;if(OB[q][1])USO[q+'105']=OB[q][0]?8:12}USO.trilha105=0;USO.bloq105=10;
B.forEach(function(b){b.mc.forEach(function(m){USO[m[0]+'105']=6})});[0,1,2,3,4].forEach(function(k){USO['templo'+k+'105']=6});
function nome(o){return o.t.slice(0,-3)}
function marco(k,t){for(var n=0;n<3;n++)if(B[k].mc[n][0]===t)return n;return -1}

/* ---------- ruído ---------- */
function ruido(sem){var r=rng(sem*31+7),t=new Float32Array(4096);r();for(var i=0;i<4096;i++)t[i]=r();return function(x,y){var a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=(b&63)*64,q=((b+1)&63)*64,c=a&63,d=(a+1)&63,m=t[p+c]+(t[p+d]-t[p+c])*u,n=t[q+c]+(t[q+d]-t[q+c])*u;return m+(n-m)*v}}

/* ---------- geração: sempre a mesma para a mesma partida ---------- */
function gerar(k){var b=B[k],r=rng((surf?surf.seed:W.seed)+k*1319+77),rd=ruido((surf?surf.seed:W.seed)%9999+k*17+3),t=new Uint8Array(N*N).fill(1),tr=new Uint8Array(N*N),pr=new Uint8Array(N*N),o={},x,y,i,n;r();r();
function J(p,a){return[p[0]+Math.round((r()-.5)*a),p[1]+Math.round((r()-.5)*a)]}
var ent=b.ent,tem=J(b.tem,3),ms=b.ms.map(function(p){return J(p,b.rua?0:5)}),nos=[ent].concat(ms,[tem]);
for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){var bd=Math.min(x-X0,X1-x,y-Y0,Y1-y),f=rd(x/8,y/8)*.66+rd(x/3.4+20,y/3.4)*.34+Math.min(0,(bd-4)*.06);if(f>(b.rua?.2:k===3?.4:.36))t[id(x,y)]=0}
function disco(cx,cy,rx,ry,v,so){for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){if(x<X0-3||y<Y0-3||x>X1+3||y>Y1+3)continue;var u=(x-cx)/rx,w=(y-cy)/ry;if(u*u+w*w<=1+(rd(x/2,y/2)-.5)*.5)so?so(id(x,y)):t[id(x,y)]=v}}
/* água: lagos marcados; no pântano, poças por toda parte */
b.lago.forEach(function(l){disco(l[0],l[1],l[2]+2,l[3]+2,0);disco(l[0],l[1],l[2],l[3],k===1?6:2);if(k===1)disco(l[0]+1,l[1],2.4,1.6,2)});
if(k===2)for(i=0;i<N*N;i++)if(!t[i]&&rd((i%N)/4.5+9,(i/N|0)/4.5+30)>.6)t[i]=2;
/* caminhos entre os pontos */
function anda(x0,y0,x1,y1){var px=x0,py=y0,m=Math.hypot(x1-x0,y1-y0),nx=-(y1-y0)/m,ny=(x1-x0)/m,fa=r()*6;for(var s=0;s<=m*2;s++){var q=s/(m*2),w=b.rua?0:Math.sin(q*3.14)*Math.sin(q*7+fa)*4;passo(x0+(x1-x0)*q+nx*w,y0+(y1-y0)*q+ny*w)}}
function passo(cx,cy){for(var y=-2;y<=2;y++)for(var x=-2;x<=2;x++){if(Math.hypot(x,y)>(b.rua?2.9:1.9))continue;var i=id(Math.round(cx)+x,Math.round(cy)+y);if(b.rua)t[i]=3;else if(t[i]===2){if(Math.hypot(x,y)<1.3)t[i]=5}else if(t[i]===1)t[i]=0;if(Math.hypot(x,y)<1.5)tr[i]=1;pr[i]=1}}
var linhas=[];b.lig.forEach(function(l){var a=nos[l[0]],c=nos[l[1]].slice(),d=a;c=l[1]===4?[c[0],c[1]+7]:[c[0],c[1]+3];d=l[0]===4?[d[0],d[1]+7]:l[0]?[d[0],d[1]+3]:d;if(b.rua){anda(d[0],d[1],c[0],d[1]);anda(c[0],d[1],c[0],c[1]);linhas.push([d[0],d[1],c[0],d[1]],[c[0],d[1],c[0],c[1]])}else anda(d[0],d[1],c[0],c[1])});
if(b.rua){/* ruas cruzadas da cidade */[[14,40,82,40],[54,14,54,74]].forEach(function(l){anda(l[0],l[1],l[2],l[3]);linhas.push(l)})}
/* clareiras dos lugares importantes */
disco(ent[0],ent[1],5,4,0);ms.forEach(function(p){disco(p[0],p[1]+1,6.5,5,0)});disco(tem[0],tem[1]+4,10,8.5,0);
var perto=function(x,y,d){return nos.some(function(p,n){return Math.hypot(x-p[0],y-(p[1]+(n===4?4:1)))<(n===4?d+3:n?d:d-1)})};
/* piso do templo */for(y=tem[1]-2;y<tem[1]+8;y++)for(x=tem[0]-5;x<=tem[0]+5;x++)if(Math.abs(x-tem[0])+Math.max(0,y-tem[1]-4)*1.6<6.6||hsh(x,y)%5===0)t[id(x,y)]=3;
/* terreno fofo */for(i=0;i<N*N;i++){x=i%N;y=i/N|0;if(t[i]===0&&!tr[i]&&!perto(x,y,4)){var mo=0;if(k===2)for(n=0;n<4;n++)if(t[i+[1,-1,N,-N][n]]===2)mo=.16;if(rd(x/5+40,y/5+11)+mo>.64)t[i]=4}}
/* blocos soltos do maciço somem; o que não se alcança vira maciço */
for(n=0;n<2;n++)for(i=N;i<N*N-N;i++)if(t[i]===1&&(t[i-1]===1)+(t[i+1]===1)+(t[i-N]===1)+(t[i+N]===1)<2)t[i]=0;
function enche(solto){var v=new Uint8Array(N*N),f=[id(ent[0],ent[1]+1)];v[f[0]]=1;for(var h=0;h<f.length;h++)[1,-1,N,-N].forEach(function(d){var j=f[h]+d;if(!v[j]&&t[j]!==1&&t[j]!==2&&!(solto&&o[j]&&SOLID[o[j].t])){v[j]=1;f.push(j)}});v.l=f;return v}
var al=enche();for(i=0;i<N*N;i++)if(!al[i]&&t[i]!==2)t[i]=1;
function livre(x,y){var i=id(x,y);return al[i]&&!o[i]&&t[i]!==5&&t[i]!==6}
function bota(nm,x,y,e){var d=OB[nm],w=d[4]||1,h=d[5]||1,a=id(x,y),l=w-1>>1;for(var v=0;v<h;v++)for(var u=0;u<w;u++){var j=id(x-l+u,y-v);if(t[j]===1||t[j]===2)t[j]=0;o[j]=j===a?Object.assign({t:nm+'105'},e):{t:'bloq105',a:a}}return a}
/* construções */
var info={ent:ent,tem:tem,ms:ms,linhas:linhas,baus:[],ruas:tr};
bota('templo'+k,tem[0],tem[1]);info.ped=bota('pedest',tem[0],tem[1]+2);ms.forEach(function(p,n){bota(b.mc[n][0],p[0],p[1])});
bota('volta',ent[0],ent[1]-1);bota('fogo',ent[0]+2,ent[1]-1);
[[-4,2],[4,2],[-4,5],[4,5]].forEach(function(q,n){var cn=['colunad','colunag','murop','colunam','poste'][k],x=tem[0]+q[0],y=tem[1]+q[1];if(!o[id(x,y)])bota(cn,x,y,{f:n>1?1:0})});
if(k===1)ms.forEach(function(p,n){var q=[[3,2],[5,2],[2,2]][n];bota('fogo',p[0]+q[0],p[1]+q[1])});
function bau(x,y,q){var i=bota('bau',x,y,{q:q});info.baus.push(i)}
bau(tem[0]-2,tem[1]+2,2);bau(ms[1][0]+(k===1?-3:k===0?3:-2),ms[1][1]+1,1);
info.pag=bota('pagina',ms[0][0]-(k===3?-3:3),ms[0][1]+1);
/* ruínas com baú dentro */
var mu=['mured','murog','murop','murom','murou'][k],nr=0;for(n=0;n<900&&nr<3;n++){x=X0+4+(r()*(X1-X0-12)|0);y=Y0+5+(r()*(Y1-Y0-12)|0);if(perto(x+2,y+2,10)||info.baus.some(function(j){return Math.hypot(j%N-x-2,(j/N|0)-y-2)<12}))continue;var ok=1;for(var v=-1;v<6&&ok;v++)for(var u=-1;u<6;u++){var j=id(x+u,y+v);if(!al[j]||o[j]||pr[j]||t[j]===5||t[j]===6||t[j]===2){ok=0;break}}if(!ok)continue;nr++;
for(v=0;v<5;v++)for(u=0;u<5;u++){t[id(x+u,y+v)]=3;if((u===0||u===4||v===0||v===4)&&!(v===4&&u===2)&&hsh(x+u,y+v)%5)bota(mu,x+u,y+v)}bau(x+2,y+1,0);if(k===3)bota('cipo',x+2,y+4)}
/* prédios ao longo das ruas */
if(k===4){var np=0;for(n=0;n<1600&&np<17;n++){x=X0+3+(r()*(X1-X0-8)|0);y=Y0+6+(r()*(Y1-Y0-8)|0);if(perto(x,y-1,8))continue;ok=1;for(v=-3;v<=1&&ok;v++)for(u=-2;u<=3;u++){j=id(x+u,y+v);if(o[j]||pr[j]||!al[j]&&t[j]!==1||x+u>X1||y+v<Y0){ok=0;break}}if(!ok)continue;bota('predio',x,y,{f:np%2});np++}
linhas.forEach(function(l,m){var w=Math.hypot(l[2]-l[0],l[3]-l[1]),h=l[1]===l[3];for(var s=5;s<w-4;s+=6){var q=s/w,cx=Math.round(l[0]+(l[2]-l[0])*q),cy=Math.round(l[1]+(l[3]-l[1])*q),z=hsh(cx,cy+m)%7;if(perto(cx,cy,5))continue;if(z<2&&h&&!o[id(cx,cy-1)]&&!o[id(cx+1,cy-1)])bota('carro',cx,cy-1,{f:z});else if(z===3){var px=h?cx:cx+3,py=h?cy-3:cy;if(livre(px,py))bota(s%4?'poste':'semaf',px,py)}}})}
/* oásis, margens */
b.lago.concat(k===2?[[0,0,0,0]]:[]).forEach(function(l){for(y=Y0;y<Y1;y++)for(x=X0;x<X1;x++){i=id(x,y);if(!livre(x,y)||tr[i]||t[i]===3)continue;var ma=[1,-1,N,-N].some(function(d){return t[i+d]===2});if(!ma)continue;var z=r();if(k===0&&z<.34)bota('palmeira',x,y);else if(k===2&&z<.16)bota('lotus',x,y);else if(k===2&&z<.36)bota('taboa',x,y);else if(k===3&&z<.2)bota('samam',x,y)}});
/* cipós fecham atalhos da mata */
if(k===3){var nc=0;for(n=0;n<3000&&nc<9;n++){x=X0+4+(r()*(X1-X0-8)|0);y=Y0+4+(r()*(Y1-Y0-8)|0);i=id(x,y);if(livre(x,y)&&!pr[i]&&t[i-1]===1&&!perto(x,y,7)){for(u=x;u<x+4&&t[id(u,y)]===0&&!o[id(u,y)];u++);if(t[id(u,y)]!==1)continue;for(v=x;v<u;v++)bota('cipo',v,y);nc++}}}
/* vegetação em grupos */
for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){i=id(x,y);if(!livre(x,y)||tr[i]||t[i]===3||perto(x,y,4.6)||Object.keys(info.baus).some(function(a){var j=info.baus[a];return Math.abs(j%N-x)<2&&Math.abs((j/N|0)-y)<3}))continue;
var z=r(),den=.45+rd(x/6+70,y/6+5)*1.25,ac=0;for(n=0;n<b.veg.length;n++){var vg=b.veg[n];if(!vg[1])continue;ac+=vg[1]*(vg[2]===1?den*den:1);if(z<ac){var d=OB[vg[0]],w=d[4]||1;ok=1;for(u=0;u<w;u++)if(!livre(x-(w-1>>1)+u,y))ok=0;/* árvores grandes não se encostam */if(vg[2]===1&&(o[i-1]&&OB[nome(o[i-1])][1]==='corta'||o[i-N]&&o[i-N].t===vg[0]+'105'))ok=0;if(t[i]===4&&k===2&&vg[2]===1)ok=0;if(ok)bota(vg[0],x,y);break}}}
/* garante passagem até cada coisa importante, tirando só vegetação */
function removivel(q){if(q.a!=null)q=o[q.a]||q;var nm=nome(q);return b.veg.some(function(v){return v[0]===nm})||/^(carro|cipo)$/.test(nm)}
function alcanca(j,v){return[1,-1,N,-N].some(function(d){return v[j+d]})}
var precisa=info.baus.concat([info.ped,info.pag],ms.map(function(p){return id(p[0],p[1])}));for(n=0;n<precisa.length;n++){v=enche(1);if(alcanca(precisa[n],v))continue;/* rota que atravessa vegetação */var de=new Int32Array(N*N).fill(-1),fi=[precisa[n]],fim=-1;de[fi[0]]=fi[0];for(var h=0;h<fi.length&&fim<0;h++)for(var d4=0;d4<4;d4++){j=fi[h]+[N,1,-1,-N][d4];if(de[j]>=0||t[j]===1||t[j]===2)continue;var oo=o[j];if(oo&&SOLID[oo.t]&&!removivel(oo))continue;de[j]=fi[h];fi.push(j);if(v[j]){fim=j;break}}while(fim>=0&&fim!==precisa[n]){if(o[fim]&&SOLID[o[fim].t]&&o[fim].t!=='cipo105'){var an=o[fim].a!=null?o[fim].a:fim;for(j=an-2;j<an+3;j++)if(o[j]&&o[j].a===an)delete o[j];delete o[an]}fim=de[fim]}}
/* mundo no formato que o jogo entende */
var g=[],liq={};for(i=0;i<N*N;i++){g[i]=t[i]===1||t[i]===2?1:0;if(t[i]===2)liq[i]=1}
v=enche(1);var sp=v.l.filter(function(i){return !o[i]&&t[i]!==5&&Math.hypot(i%N-ent[0],(i/N|0)-ent[1])>9});
var cel={};v.l.forEach(function(i){cel[(i%N>>2)+','+((i/N|0)>>2)]=1});info.cel=Object.keys(cel).length;
return{seed:surf?surf.seed:W.seed,diff:{},seen:{},g:g,o:o,sp:sp,liq:liq,b:t,info:info,bk:k}}
var mk=makeCave;makeCave=function(k){return k>=20&&k<20+NB?gerar(k-20):mk(k)};

/* ---------- portais no vale ---------- */
function portais(){var s=S();if(s.t)return;s.t=[];var f=HORDAS97._.campo(id(48,48)),novo=1;B.forEach(function(b,k){var m=null;for(var r=0;r<26&&!m;r++)for(var v=-r;v<=r&&!m;v++)for(var u=-r;u<=r;u++){if(Math.max(Math.abs(u),Math.abs(v))!==r)continue;var x=b.alvo[0]+u,y=b.alvo[1]+v,i=id(x,y);if(x<4||y<5||x>N-5||y>N-6||!freeArea(x,y,2,2)||P.road&&P.road[i]||f[i+N]>=1e8||LEND102.naArena(i)!=null)continue;if(s.t.some(function(j){return j!=null&&Math.hypot(j%N-x,(j/N|0)-y)<8}))continue;m=i;break}
if(m==null){s.t.push(null);return}for(v=-1;v<=2;v++)for(u=-1;u<=1;u++)if(W.o[m+v*N+u])setObj(m+v*N+u,null);setObj(m,{t:'trilha105',k:k});s.t.push(m)});s.novo=1}
var mg=migrate;migrate=function(){mg();S();if(!P.cv)portais()};
/* ninguém constrói em cima nem na frente do portal */
function noPortal(i){return !P.cv&&P.bio&&P.bio.t&&P.bio.t.some(function(j){return j!=null&&(i===j||i===j+N||i===j+N-1||i===j+N+1)})}
var cp=canPlace;canPlace=function(){return noPortal(front())?false:cp()};
var pl=place;place=function(){if(placing&&noPortal(front()))return toast('Deixe livre a passagem da trilha');pl()};

/* ---------- entrar e sair ---------- */
var TR=0,TRF=null,BIC=[],GU=null,VIS=null,MC=null,sx=0,sy=0,aviso=0,tc=0;
function viajar(k){if(TR>0||!P||P.hp<=0)return;if(LEND102.lt())return toast('A lenda não deixa você fugir assim');UI=null;TR=.9;TRF=function(){if(em())sair();if(P.cv)return;P.remo=0;P.sit=null;entrar(k)};beep(392,.3,'triangle',.08);beep(523,.4,'triangle',.06)}
function entrar(k){var s=S(),pri=!s.v[k];preparar(k);enter(20+k);var e=W.info.ent;P.x=(e[0]+.5)*T;P.y=(e[1]+1.4)*T;P.dx=0;P.dy=1;s.v[k]=1;chegou(k);C.titulo(B[k].n,B[k].s);if(pri){[523,659,784,1046].forEach(function(f,n){setTimeout(function(){beep(f,.35,'triangle',.09)},n*150)})}saveGame(true)}
function sair(){var k=K(),i=S().t[k];leave();g5.limpa();BIC=[];GU=null;if(i!=null){P.x=(i%N+.5)*T;P.y=((i/N|0)+1.45)*T;P.dx=0;P.dy=1}P.temp=Math.max(P.temp,35)}
function preparar(k){/* plantas e minérios voltam depois de 4 dias */var s=S(),d=P.cdone[20+k],e=s.e[k];if(d&&e!=null&&day()-e>=4){var w=surf;surf=W;var c=gerar(k);surf=w;for(var i in d){var o=c.o[i];if(!o)continue;var u=OB[nome(o)][1];if(/corta|mina|colhe|pega|quebra|cogu/.test(u||''))delete d[i]}s.e[k]=day()}else if(e==null)s.e[k]=day()}
function chegou(k){g5.limpa();BLO={};BN=0;OBRA=null;VIS=null;MC=null;GU=null;BIC=[];STORM=0;PRX=40+Math.random()*50;sx=sy=0;nasce=4;bichos(k)}
var st=startPlay;startPlay=function(){st();TR=0;TRF=null;BIC=[];GU=null;if(P.bio&&P.bio.novo&&!P.cv){delete P.bio.novo;setTimeout(function(){if(P&&G.playing)toast('Cinco trilhas se abriram nas bordas do vale: Menu > Expedições')},9000)}};

/* ---------- criaturas ---------- */
var M={escorp:{n:'Escorpião',hp:45,v:92,d:9,ti:['veneno5',250,240],da:{couro:1}},mumia:{n:'Múmia',hp:75,v:50,d:13,da:{tecido:2}},lobog:{n:'Lobo do gelo',hp:45,v:145,d:9,inv:1,da:{comida:2,couro:1}},yeti:{n:'Yeti',hp:110,v:60,d:15,ti:['neve5',330,260],da:{gelo105:2}},jacare:{n:'Jacaré',hp:85,v:72,d:14,inv:1,da:{couro:2}},fatuo:{n:'Fogo-fátuo',hp:34,v:78,d:8,ti:['fogo5',330,210],voa:1,da:{cogumelo98:1}},onca:{n:'Onça',hp:60,v:150,d:12,inv:1,da:{couro:2}},planta:{n:'Flor de dente',hp:60,v:0,d:12,ti:['veneno5',300,230],da:{fibra:3}},drone:{n:'Sentinela',hp:50,v:84,d:9,ti:['laser5',350,380],voa:1,da:{circuito105:1}}};
for(q in M)KIND[q+'105']=[M[q].hp,M[q].v,M[q].d];
function dd(e){return Math.hypot(P.x-e.x,P.y-e.y)}
function novo(k,x,y,o){return g5.novo(M[k]?k+'105':k,x,y,o)}
var nasce=3;
function perigo(x,y){/* perto do sinal de volta é lugar seguro */var e=W.info.ent;return Math.hypot(x/T-e[0]-.5,y/T-e[1]-.5)>7}
function inimigos(dt){var k=K(),b=B[k],nt=isNight(),max=nt?7:4;
if(P.hp>0&&(nasce-=dt)<0){nasce=nt?4:7.5;if(foes.length<max&&perigo(P.x,P.y))for(var n=0;n<14;n++){var i=W.sp[Math.random()*W.sp.length|0],x=(i%N+.5)*T,y=((i/N|0)+.5)*T,d=Math.hypot(x-P.x,y-P.y);if(d<620||d>1150||W.o[i]||!perigo(x,y)||S().g[k]==null&&Math.hypot(i%N-W.info.tem[0],(i/N|0)-W.info.tem[1]-4)<9)continue;var r=Math.random(),q=b.ini[0][0];for(var m=0;m<b.ini.length;m++)if((r-=b.ini[m][1])<0){q=b.ini[m][0];break}novo(q,x,y);break}}
/* guardião acorda quando chegam perto da relíquia */
if(!GU&&!S().g[k]&&P.hp>0){var t=W.info.tem;if(Math.hypot(P.x/T-t[0]-.5,P.y/T-t[1]-4)<6.2){var q=b.gd[0],hp=q==='planta'?480:540;GU=novo(q,(t[0]+.5)*T,(t[1]+4.6)*T,{gr:1,c:1.6,viu:1});GU.hp=GU.max=hp;solta(GU);C.titulo(b.gd[1],'Guarda a relíquia deste lugar',1);beep(60,1.2,'sawtooth',.14);g5.treme(.7);burst(GU.x,GU.y,b.cor);burst(GU.x,GU.y-20,'#fff')}}
foes.forEach(function(e){if(e.hp>0)cerebro(e,dt)});g5.rota(dt);g5.efeitos(dt);
foes=foes.filter(function(e){if(e.hp<=0){var k5=nome2(e.k);corpses.push({k:e.k,x:e.x,y:e.y,d:e.d||0,t:0,gr:e.gr});if(e.gr)venceu(e);else{var p=M[k5]&&M[k5].da;if(p&&Math.random()<.75)ganhou(p,'Achou: ');else if(!p&&Math.random()<.4)ganhou({sucata:1},'Achou: ')}return false}if(e===GU&&dd(e)>1250){GU=null;return false}return e.gr||dd(e)<1500});
parts=parts.filter(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;return(p.l-=dt)>0})}
function nome2(k){return k.replace(/105$/,'')}
function cerebro(e,dt){var Z=M[nome2(e.k)]||{v:KIND[e.k][1],d:KIND[e.k][2]},d=dd(e),g=Math.atan2(P.y-e.y,P.x-e.x),al=e.gr?78:54,v=Z.v*(e.gr?1.05:1)*(e.ira?1.3:1);e.c-=dt;e.mv=0;if(!(e.solto>clock)){e.solto=clock+1;solta(e)}
if(!e.gr&&!perigo(P.x,P.y)){/* fogueira da entrada: afastam-se */e.viu=0;if(d<420&&v)g5.anda(e,2*e.x-P.x,2*e.y-P.y,v*.7,dt);return}
if(d>(e.viu?620:380)||P.hp<=0){e.viu=e.gr?1:0;if(!e.gr){e.w=(e.w||0)+dt*.5;if(Z.v)moveBody(e,Math.cos(e.w)*24*dt,Math.sin(e.w)*24*dt);return}}e.viu=1;
if(e.gr&&!e.ira&&e.hp<e.max*.5){e.ira=1;g5.treme(.5);beep(75,.8,'sawtooth',.13);toast(B[K()].gd[1]+' está em fúria!')}
if(e.corre>0){e.corre-=dt;e.mv=1;var ox=e.x,oy=e.y,ve=e.gr?440:360;moveBody(e,Math.cos(e.g)*ve*dt,Math.sin(e.g)*ve*dt);if(d<al+8&&!e.deu){e.deu=1;g5.dano(Z.d*(e.gr?1.5:1))}if(Math.hypot(e.x-ox,e.y-oy)<ve*dt*.3||e.corre<=0){e.corre=0;e.c=e.gr?1.3:2}return}
if(e.prep>0){e.prep-=dt;if(e.prep<=0){if(e.ac==='inv'){e.corre=e.gr?.8:.55;e.deu=0;e.g=g;beep(120,.3,'sawtooth',.06)}else if(e.ac==='ti'){var n=e.gr?(e.ira?2:1):0,t=Z.ti||['neve5',300,260];for(var m=-n;m<=n;m++)g5.tiro(e.x,e.y-(e.gr?30:14),Math.atan2(P.y-e.y+(e.gr?30:14),P.x-e.x)+m*.26,t[2],t[0],Z.d);beep(t[0]==='laser5'?980:430,.14,t[0]==='laser5'?'square':'sawtooth',.05);e.c=e.gr?1.2:2.3}else e.c=1.1}return}
if(e.c<0){if(d<al&&(!e.gr||!e.alt)){e.alt=1;e.c=e.gr?1.1:1.25;e.bate=.3;return g5.dano(Z.d)}
if(e.gr){e.alt=0;var r=Math.random();if(r<.45){e.ac='chao';e.prep=.5;var nn=e.ira?4:2;for(n=0;n<nn;n++)g5.area(P.x+(n?Math.cos(n*2.1+e.w)*125:0),P.y+(n?Math.sin(n*2.1+e.w)*125:0),84,1+n*.14,18,['#d8341c','#1c6ae0','#b8ff3a','#ff5a9a','#ff5a2a'][K()])}else if(r<.75||!Z.v){e.ac='ti';e.prep=.6}else{e.ac='inv';e.prep=.6}return}
if(Z.ti&&d<Z.ti[1]&&d>90&&limpo(e)){e.ac='ti';e.prep=.5;return}if(Z.inv&&d<230&&d>80&&limpo(e)){e.ac='inv';e.prep=.42;return}}
if(e.bate>0)e.bate-=dt;if(!Z.v)return;if(Z.ti&&!e.gr&&d<170&&Z.voa){g5.anda(e,2*e.x-P.x,2*e.y-P.y,v*.8,dt);return}if(d>al-6)g5.vai(e,v,dt)}
function limpo(e){var d=dd(e);for(var q=30;q<d-20;q+=28)if(!passa(id((e.x+(P.x-e.x)*q/d)/T|0,(e.y+(P.y-e.y)*q/d)/T|0)))return false;return true}
function venceu(e){var s=S(),k=K();s.g[k]=1;GU=null;P.stats.chefes=(P.stats.chefes||0)+1;g5.limpa();foes.forEach(function(f){f.hp=f.gr?f.hp:0});for(var n=0;n<5;n++)burst(e.x+Math.random()*100-50,e.y-Math.random()*80,['#ffd23f','#fff',B[k].cor][n%3]);[392,523,659,784,1046].forEach(function(f,n){setTimeout(function(){beep(f,.3,'triangle',.1)},n*130)});C.titulo(B[k].gd[1]+' caiu!','O caminho até a relíquia está livre');ganhou({nucleo98:1},'Achou: ');saveGame(true)}
/* guardião não é empurrado pelos golpes */
var at=attack;attack=function(){var e=em()&&GU,x=e&&e.x,y=e&&e.y;at();if(e){e.x=x;e.y=y}};

/* ---------- animais mansos ---------- */
var AN={camelo:['Camelo',34,{agua:3},1.9],lagarto:['Lagarto-do-sol',120,{areia105:1},1.7],pinguim:['Pinguim',38,{file103:1},1.9],raposa:['Raposa-do-ártico',100,{gelo105:1},1.8],sapo:['Sapo-boi',60,{lotus105:1},1.8],garca:['Garça',46,{fibra:2},1.9],macaco:['Macaco',80,{cacau105:2},1.9],arara:['Arara',70,{fibra:1,seiva105:1},1.8,1],corvo:['Corvo',60,{sucata:2},1.9,1],gato:['Gato de rua',90,{lata105:1},1.8]};
function bichos(k){BIC=[];for(var n=0;n<9;n++){var i=W.sp[Math.random()*W.sp.length|0];if(i!=null)BIC.push({k:B[k].bic[n%2],x:(i%N+.5)*T,y:((i/N|0)+.5)*T,t:Math.random()*3,h:0,f:Math.random()<.5,w:0})}/* dois perto da chegada */var e=W.info.ent,l=W.sp.filter(function(i){return Math.hypot(i%N-e[0],(i/N|0)-e[1])<14});for(n=0;n<2&&l.length;n++){i=l[Math.random()*l.length|0];BIC[n].x=(i%N+.5)*T;BIC[n].y=((i/N|0)+.5)*T}}
function animais(dt){BIC.forEach(function(a){var Z=AN[a.k],d=dd(a);a.t-=dt;if(d>1500){/* longe: reaparece noutro canto */if(a.t<-4&&W.sp.length){var i=W.sp[Math.random()*W.sp.length|0],x=(i%N+.5)*T,y=((i/N|0)+.5)*T;if(Math.hypot(x-P.x,y-P.y)>900&&Math.hypot(x-P.x,y-P.y)<1500){a.x=x;a.y=y;a.t=1}}return}
if(a.come>0){a.come-=dt;a.mv=0;return}
var foge=d<(running?210:95)&&!a.manso&&(held.left||held.right||held.up||held.down)||foes.some(function(e){return Math.hypot(e.x-a.x,e.y-a.y)<130});
if(foge&&!(a.fg>0)){a.fg=1.1;var g=Math.atan2(a.y-P.y,a.x-P.x)+(Math.random()-.5);a.vx=Math.cos(g);a.vy=Math.sin(g);if(Z[4])a.voa=2.2}
if(a.fg>0)a.fg-=dt;else if(a.t<=0){a.t=1.5+Math.random()*3.5;if(Math.random()<.55){a.vx=a.vy=0}else{g=Math.random()*6.28;a.vx=Math.cos(g);a.vy=Math.sin(g)}}
var v=Z[1]*(a.fg>0?2.1:.7),mx=(a.vx||0)*v*dt,my=(a.vy||0)*v*dt;a.mv=mx||my?1:0;if(a.voa>0){a.voa-=dt;a.h=Math.min(70,a.h+120*dt);a.x+=mx*1.4;a.y+=my*1.4}else if(a.h>0){/* só pousa em chão livre */if(passa(tileOf(a)))a.h=Math.max(0,a.h-90*dt);else{a.x+=mx*1.4;a.y+=my*1.4;if(!a.vx&&!a.vy){a.vx=1;a.vy=.3}}var ti=tileOf(a);if(a.x<X0*T||a.x>X1*T)a.vx=a.x<X0*T?1:-1;if(a.y<Y0*T||a.y>Y1*T)a.vy=a.y<Y0*T?1:-1}
else if(a.mv){var ox=a.x,oy=a.y;if(preso(a.x,a.y))solta(a);moveBody(a,mx,my);if(Math.hypot(a.x-ox,a.y-oy)<Math.hypot(mx,my)*.4){a.vx=-(a.vx||0)+(Math.random()-.5);a.vy=-(a.vy||0)+(Math.random()-.5);a.t=Math.min(a.t,.8)}}
if(a.vx>.15)a.f=1;else if(a.vx<-.15)a.f=0;
if(d<430&&!S().a[a.k]&&(a.vi=(a.vi||0)+dt)>.8){S().a[a.k]=1;toast('Novo animal no diário: '+Z[0]);beep(880,.2,'triangle',.08);beep(1175,.3,'triangle',.07);saveGame(true)}})}
function animalPerto(){if(placing||P.sit!=null)return null;var m=null,md=96;BIC.forEach(function(a){var dx=a.x-P.x,dy=a.y-P.y,d=Math.hypot(dx,dy);if(a.h<10&&d<md&&dx*P.dx+dy*P.dy>-10){md=d;m=a}});return m}
function alimenta(a){var Z=AN[a.k],s=S();if(s.al[a.k]===day())return toast(Z[0]+' já comeu hoje');if(!count('comida'))return toast('Leve comida para oferecer');take('comida',1);s.al[a.k]=day();a.come=2.5;a.manso=1;a.cor=2.5;act(4);beep(700,.12);beep(940,.18);ganhou(Z[2],Z[0]+' gostou e deixou: ')}

/* ---------- usar ---------- */
function loot(l){var n=Math.random()*l.length|0;ganhou(l[n],'Achou: ')}
var GAN=[[{ferro:5,curativo:2},{pecas:3,cristal:3}],[{barra99:3,curativo:2,componentes:1},{aco99:1,cristal:5}],[{aco99:2,componentes:3,curativo:3}]];
function usar(i,o){var k=K(),t=nome(o),d=OB[t],u=d[1],x=i%N*T+32,y=(i/N|0)*T+32,da=d[2],s=S(),n=marco(k,t);
if(n>=0)return examina(k,n,i,o);if(/^templo/.test(t))return open_(B[k].tn,[{label:'Fechar',fn:close_}],B[k].tt+(s.g[k]?'':'\n'+B[k].gd[1]+' ainda ronda por aqui.'),1);
if(u==='colhe'){if(o.f)return toast('Volte daqui a alguns dias');act(4);setObj(i,Object.assign({},o,{f:1}));burst(x,y,B[k].cor);beep(600,.1);return ganhou(da,'Colheu: ')}
if(u==='pega'){act(4);setObj(i,null);burst(x,y,B[k].cor);beep(600,.1);return ganhou(da)}
if(u==='corta'||u==='mina'){var id_=u==='corta'?'machado':'picareta',tem=P.eq===id_;if(P.en<3)return toast('Sem energia: descanse ou coma');if(u==='mina'&&t==='gelo'&&!tem)return toast('Equipe uma picareta');P.en-=3;act(u==='corta'?3:5);atkT=.2;o.h=(o.h||0)+(tem?2+NT99(id_)-1:1);if(tem)wear(id_);beep(u==='corta'?140:220,.08,'square');burst(x,y,u==='corta'?'#a8713f':'#d8e4ee');if(o.h<6)return;setObj(i,null);beep(90,.25,'sawtooth',.06);return ganhou(da)}
if(u==='cogu'){act(4);setObj(i,null);g5.nuvem({x:x,y:y,r:88,t:2.6});burst(x,y,'#d89af0');beep(200,.3,'triangle',.07);toast('Afaste-se dos esporos!');return ganhou(da)}
if(u==='cipo'){if(!/machado|foice|espada/.test(P.eq||''))return toast('Equipe machado, foice ou espada');act(3);atkT=.2;wear(P.eq);o.h=(o.h||0)+1;burst(x,y,'#5c9148');beep(300,.08,'square',.05);if(o.h<2)return;setObj(i,null);return ganhou(da)}
if(u==='quebra'){if(P.en<2)return toast('Sem energia: descanse ou coma');P.en-=2;act(5);setObj(i,null);/* carro ocupa dois blocos */for(var w=-2;w<3;w++)if(W.o[i+w]&&W.o[i+w].a===i)setObj(i+w,null);burst(x,y,'#c8a070');burst(x,y-10,'#e8e0d0');beep(180,.15,'square',.07);if(da)return ganhou(da,'Achou: ');return loot(t==='vaso'?[{areia105:2},{cristal:1},{reliquia:1},{figo105:2}]:[{sucata:2},{lata105:1},{tecido:2},{pecas:1}])}
if(u==='bau'){if(o.open)return toast('Baú vazio');setObj(i,Object.assign({},o,{open:1}));act(5);burst(x,y,'#ffd23f');burst(x,y-20,'#fff6c0');beep(660,.15);setTimeout(function(){beep(990,.35)},140);var p=Object.assign({},GAN[o.q][o.q<2?hsh(i,k)%2:0]);p[B[k].gema.a]=[3,4,6][o.q];ganhou(p,'Baú: ');s.bau[k]=(s.bau[k]||0)+1;return saveGame(true)}
if(u==='pagina'){if(!s.pg[k]){s.pg[k]=1;beep(700,.2,'triangle');give('reliquia',1);saveGame(true)}var np=Object.keys(s.pg).length;return open_('Diário da exploradora ('+np+' de 5)',[{label:'Fechar',fn:close_}],B[k].pag+(np===5?'\n\nNo verso da última página: "Se você leu as cinco, já sabe mais do que eu. Cuide do vale. — Aurora"':''),1)}
if(u==='relic'){if(s.r[k])return toast('O pedestal está vazio');if(!s.g[k])return toast(B[k].gd[1]+' ainda guarda a relíquia');s.r[k]=1;setObj(i,Object.assign({},o,{f:1}));recebe('relq'+k+'_105',1);burst(x,y-40,'#ffd23f');burst(x,y-50,'#fff');[659,784,1046,1318].forEach(function(f,n){setTimeout(function(){beep(f,.4,'triangle',.1)},n*160)});C.titulo(B[k].rel[0],'Relíquia '+Object.keys(s.r).length+' de 5');if(Object.keys(s.r).length===5&&!s.est){s.est=1;recebe('estrela105',1);setTimeout(function(){toast('As cinco relíquias reunidas: você ganhou a Estrela do Explorador!')},1800)}return saveGame(true)}
if(u==='volta')return pergunta_()}
function pergunta_(){viajarVale()}
function viajarVale(){if(TR>0)return;TR=.9;TRF=function(){if(em())sair();saveGame(true)};beep(523,.3,'triangle',.07);beep(392,.4,'triangle',.06)}
function examina(k,n,i,o){var m=B[k].mc[n],s=S(),ch='x'+k+n;if(s.m[ch])return open_(m[1],[{label:'Fechar',fn:close_}],m[2],1);s.m[ch]=1;act(4);open_(m[1],[{label:'Fechar',fn:close_}],m[2],1);ganhou(m[3],'Achou: ');beep(700,.15);saveGame(true)}
function alvo(){var i=mira(),o=W.o[i];if(o&&o.t==='bloq105'){i=o.a;o=W.o[i]}return o&&/105$/.test(o.t)?[i,o]:null}
function aguaNaFrente(){return W.b[front()]===2}
function serve(o){var t=nome(o),d=OB[t];return !!(d&&d[1])||marco(K(),t)>=0||/^templo/.test(t)}
var it=interact;interact=function(){if(TR>0)return;if(!em()){var i=!P.cv&&!placing&&P.sit==null&&mira(),o=i!==false&&W.o[i];if(o&&o.t==='trilha105'&&!(P.h97&&P.h97.at&&0))return viajar(o.k);return it()}
if(P.sit!=null||placing)return it();var q=alvo(),a=animalPerto();if(a&&(!q||!serve(q[1])||dd(a)<70))return alimenta(a);if(q&&serve(q[1])){var vx=(q[0]%N+.5)*T-P.x,vy=((q[0]/N|0)+.5)*T-P.y;if(Math.abs(vx)>Math.abs(vy)){P.dx=Math.sign(vx);P.dy=0}else{P.dx=0;P.dy=Math.sign(vy)}return usar(q[0],q[1])}
if(P.eq!=='vara103'&&aguaNaFrente()){if(K()===2||K()===4)return toast('Esta água não serve para beber');if(P.water>90)give('agua',1);P.water=Math.min(100,P.water+30);beep(400,.15);return toast('Água coletada / bebida')}
if(P.eq==='vara103')return it();toast('Nada para interagir')};
function dica5(){var q=alvo(),a=animalPerto(),k=K();if(a&&(!q||!serve(q[1])||dd(a)<70))return S().al[a.k]===day()?AN[a.k][0]:count('comida')?'OK: oferecer comida: '+AN[a.k][0]:AN[a.k][0]+' (leve comida)';
if(q){var t=nome(q[1]),d=OB[t],o=q[1],n=marco(k,t);if(n>=0)return'OK: examinar '+B[k].mc[n][1];if(/^templo/.test(t))return'OK: ler a entrada';if(o.f&&d[1]==='colhe')return'Colhido. Cresce de novo em alguns dias';if(o.open)return'';if(d[1]==='relic')return S().r[k]?'':S().g[k]?'OK: pegar '+B[k].rel[0]:'Protegida por '+B[k].gd[1];if(d[1]==='cipo'&&!/machado|foice|espada/.test(P.eq||''))return'Cipós: use machado, foice ou espada';if(d[3])return'OK: '+d[3]}
if(P.eq!=='vara103'&&aguaNaFrente()&&K()!==2&&K()!==4)return'OK: beber';return''}
var pr=prompt_;prompt_=function(){if(!P.cv&&!placing&&P.sit==null){var o=W.o[mira()];if(o&&o.t==='trilha105')return'OK: seguir a trilha para '+(S().v[o.k]?B[o.k].n:'o desconhecido')}return pr()};

/* ---------- clima e corpo ---------- */
var STORM=0,PRX=60;
function aquecido(){return nearObj('fogo105',3)||P.eq==='tocha'||count('casaco105')||count('capa99')||count('rel_neve')}
var up=updatePlayer;updatePlayer=function(dt){if(TR>0){var a=TR;TR-=dt;if(a>.45&&TR<=.45&&TRF){var f=TRF;TRF=null;f()}held={};return}
var w0=P.water,x=P.x,y=P.y,e0=em();up(dt);if(count('cantil105')&&P.water<w0)P.water=w0-(w0-P.water)*.6;if(!em()){return}if(!e0||P.hp<=0)return;
var k=K(),t=W.b[tileOf(P)],h=G.time%1440,dia=h>570&&h<1020,dx=P.x-x,dy=P.y-y;
/* terreno fofo segura as pernas; gelo liso escorrega */
if(t===4&&!count('botas105')&&Math.hypot(dx,dy)<40){P.x=x+dx*B[k].lento;P.y=y+dy*B[k].lento}
if(t===6&&!count('botas105')){if(dx||dy){sx+=(dx/dt-sx)*Math.min(1,dt*2.2);sy+=(dy/dt-sy)*Math.min(1,dt*2.2);P.x=x;P.y=y;moveBody(P,sx*1.12*dt,sy*1.12*dt)}else{moveBody(P,sx*dt,sy*dt);sx*=1-dt*1.3;sy*=1-dt*1.3}}else sx=sy=0;
/* temperatura */
var al=36.5,vel=.02;if(k===1&&!aquecido()){al=isNight()||STORM>0?29.5:31;vel=.012}else if(k===1)vel=.12;else if(k===0)al=dia?38.4:isNight()&&!aquecido()?34.4:36.5;P.temp+=(al-P.temp)*dt*vel;
if(k===0&&dia)P.water=Math.max(0,P.water-dt*(count('cantil105')?.06:.2));
if(P.temp<34)P.hp-=dt*.7;if(k===1&&P.temp<35.1&&clock>aviso){aviso=clock+14;toast('Você está congelando! Use a tocha, chegue a uma fogueira ou coma amoras')}
if(k===0&&dia&&P.water<25&&clock>aviso){aviso=clock+20;toast('O calor aperta: beba no oásis ou coma figo-de-cacto')}
/* barris vazando */if(k===4&&(tc-=dt)<0){tc=.7;if(nearObj('barril105',1)){P.hp-=3;burst(P.x,P.y,'#8ad83c');beep(160,.1,'sawtooth',.04);if(clock>aviso){aviso=clock+8;toast('Lixo tóxico: afaste-se do barril!')}}}
/* tempestades do lugar */if(k<2){if(STORM>0){STORM-=dt}else if((PRX-=dt)<0){STORM=16;PRX=70+Math.random()*70;toast(k?'Uma nevasca está chegando':'Tempestade de areia!')}}
animais(dt);descobre()};
function descobre(){var k=K(),s=S();W.info.ms.forEach(function(p,n){var c='v'+k+n;if(!s.m[c]&&Math.hypot(P.x/T-p[0]-.5,P.y/T-p[1]-1)<6){s.m[c]=1;C.titulo(B[k].mc[n][1],'Lugar descoberto');beep(660,.25,'triangle',.08);beep(880,.35,'triangle',.07);saveGame(true)}});var c='t'+k,t=W.info.tem;if(!s.m[c]&&Math.hypot(P.x/T-t[0]-.5,P.y/T-t[1]-3)<9){s.m[c]=1;C.titulo(B[k].tn,'Algo antigo espera aqui');beep(330,.5,'triangle',.1);beep(247,.7,'triangle',.08);saveGame(true)}ver()}
function ver(){var k=K(),s=S(),i;if(!VIS){VIS=(s.vis[k]||[]).slice();while(VIS.length<24)VIS.push(0);VIS.x=-1}var cx=P.x/T/4|0,cy=P.y/T/4|0;if(VIS.x===cx&&VIS.y===cy)return;VIS.x=cx;VIS.y=cy;for(var y=Math.max(0,cy-2);y<=Math.min(23,cy+2);y++)for(var x=Math.max(0,cx-2);x<=Math.min(23,cx+2);x++)if(Math.abs(x-cx)+Math.abs(y-cy)<4)VIS[y]|=1<<x;s.vis[k]=VIS.slice();MC=null}
function visto(x,y){return !!(VIS&&VIS[y>>2]>>(x>>2)&1)}
function quanto(k){var s=S(),n=0;if(!s.v[k])return 0;[0,1,2].forEach(function(m){if(s.m['v'+k+m])n+=10;if(s.m['x'+k+m])n+=4});if(s.m['t'+k])n+=8;if(s.pg[k])n+=8;if(s.g[k])n+=10;if(s.r[k])n+=12;B[k].bic.forEach(function(a){if(s.a[a])n+=5});n+=Math.min(5,s.bau[k]||0)*2;return Math.min(100,n)}

/* ---------- chão: pedaços de 8x8 blocos pintados ponto a ponto e guardados ---------- */
var BLO={},BN=0,RD=null,CRU=[],TX={};
function hx(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function textura(k){if(TX[k])return TX[k];var b=B[k],c;if(k===3||k===2){/* copas vistas de cima */c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),r=rng(k*77+5),l=[];r();g.fillStyle=b.topo[0];g.fillRect(0,0,128,128);for(var n=0;n<64;n++)l.push([r()*128|0,r()*128|0,8+r()*7|0]);l.forEach(function(q){for(var a=-1;a<2;a++)for(var d=-1;d<2;d++){var x=q[0]+a*128,y=q[1]+d*128;if(x<-20||y<-20||x>148||y>148)continue;[[0,2,0,b.te],[0,1,-1,b.topo[0]],[0,0,-2,b.topo[1]],[-2,-3,-6,b.topo[2]]].forEach(function(z){g.fillStyle=z[3];var R=Math.max(2,q[2]+z[2]);for(var j=-R;j<=R;j++){var w=Math.sqrt(R*R-j*j)|0;w+=(hsh(j+50,q[0])%3)-1;if(w>0)g.fillRect(x+z[0]-w,y+z[1]+j,w*2,1)}});g.fillStyle=b.topo[2];for(j=0;j<5;j++){var h=hsh(q[0]+j,q[1]);g.fillRect(x-q[2]/2+h%q[2],y-q[2]/2+(h>>5)%q[2],2,1)}}})}else c=C.pedra(k+201,k===1?32:16,b.topo,k===1?'#b4cce0':b.te,k===1?.5:1);
var t={topo:c.getContext('2d').getImageData(0,0,128,128).data,piso:k===4?null:C.lajes(k+301,b.piso).getContext('2d').getImageData(0,0,128,128).data};return TX[k]=t}
/* pintura em fatias: adiantada, usa poucos milésimos por quadro; se o pedaço já aparece, termina na hora */
function*pinta(bx,by){var k=W.bk,b=B[k],PD=34,Wd=256+8,Hd=256+PD+10,cl=new Uint8Array(Wd*Hd),t=W.b,tx=textura(k),x,y,i,j,c=document.createElement('canvas');if(!RD||RD.k!==k){RD=ruido(k*91+W.seed%997);RD.k=k}c.width=c.height=256;var g=c.getContext('2d'),im=g.createImageData(256,256),D=im.data,gx=bx*256,gy=by*256,q={ch:b.chao.map(hx),al:b.alt.map(hx),ag:b.ag.map(hx),te:hx(b.te),fa:b.fa.map(hx),mar:hx(b.mar)},we=[0,0,0,0,0,0,0];
/* que tipo de chão é cada ponto: mistura os quatro blocos vizinhos, com borda irregular */
for(y=0;y<Hd;y++){if(y%12===11)yield;var wy=gy+y-10;for(x=0;x<Wd;x++){var wx=gx+x-4,n1=RD(wx/11,wy/11)-.5,n2=RD(wx/4.5+31,wy/4.5)-.5,u=wx/32-.5+n1*.55+n2*.22,v=wy/32-.5+(RD(wx/11+50,wy/11+9)-.5)*.5,a=Math.floor(u),d=Math.floor(v);if(a<0)a=0;if(d<0)d=0;if(a>N-2)a=N-2;if(d>N-2)d=N-2;i=d*N+a;var A_=t[i],B_=t[i+1],C_=t[i+N],D_=t[i+N+1],r=A_;
if(A_!==B_||A_!==C_||A_!==D_){var fx=u-a,fy=v-d;we[0]=we[1]=we[2]=we[3]=we[4]=we[5]=we[6]=0;we[A_]+=(1-fx)*(1-fy);we[B_]+=fx*(1-fy);we[C_]+=(1-fx)*fy;we[D_]+=fx*fy;var m=-1;for(j=0;j<7;j++)if(we[j]>m){m=we[j];r=j}}
/* pisos e pontes são retos */var rt=t[(wy>>5)*N+(wx>>5)];if(rt===3||rt===5)r=rt;else if(r===3||r===5)r=rt===1||rt===2?rt:0;cl[y*Wd+x]=r}}
var ALT=k===1?26:k===3||k===2?20:28;
for(x=4;x<260;x++){if(x%10===9)yield;var ab=99;/* distância até o pé do maciço, de baixo para cima */
for(y=Hd-1;y>=10;y--){i=y*Wd+x;var r=cl[i];if(r===1)ab=ab>=99&&y===Hd-1?60:ab>60?61:ab+1;else ab=0;if(y>=266)continue;var wx=gx+x-4,wy=gy+y-10,o=((y-10)*256+x-4)*4,p,f=1,h=Math.imul(wx*3731+wy,2654435761|0),e=(Math.imul(h^h>>>15,1597334677)>>>9)%100;
if(r===1){if(ab<=ALT){/* paredão */var z=ab/ALT;if(k===0){j=((wy+(RD(wx/14,wy/9)*7|0))>>2)&3;p=q.fa[[1,2,1,3][j]]}else if(k===1){j=RD(wx/3,wy/26)*4|0;p=q.fa[Math.min(3,j)]}else if(k===4){j=(RD(wx/5,wy/5)*4)|0;p=q.fa[Math.min(3,j)];if(wy%9===0)f=.75}else{j=(RD(wx/2.6,wy/30)*4)|0;p=q.fa[Math.min(3,j)];if(ab>ALT-7&&e<60)p=hx2(b.topo[1])}f*=.72+z*.34;if(ab<3)f*=.7}
else if(ab<=ALT+2){p=q.te;f=1.1}else{j=((wy&127)*128+(wx&127))*4;p=[tx.topo[j],tx.topo[j+1],tx.topo[j+2]];if(ab<ALT+5)f=1.18;/* contorno de cima e dos lados */if(cl[i-Wd]!==1||cl[i-1]!==1||cl[i+1]!==1)p=q.te,f=1;else if(cl[i-3*Wd]!==1||cl[i-3]!==1)f=1.2;else if(cl[i+3]!==1)f=.82;else if(ab>60||ab>ALT+34)f=.84}}
else if(r===2){j=RD(wx/13+7,wy/5)*4.2|0;p=q.ag[j>3?2:j>1?1:0];if((RD(wx/9,wy/2.4+60)>.78))p=q.ag[2];var mg=cl[i-Wd]!==2||cl[i-3*Wd]!==2;if(cl[i-5*Wd]!==2&&cl[i-5*Wd]!==5){p=q.mar;f=mg?.7:.9}else if(cl[i-7*Wd]!==2&&cl[i-7*Wd]!==5||cl[i-3]!==2||cl[i+3]!==2||cl[i+3*Wd]!==2){p=q.ag[cl[i-3]!==2&&cl[i-1]===2||cl[i+3]!==2&&cl[i+1]===2||cl[i-7*Wd]!==2?3:2]}}
else if(r===6){j=RD(wx/18,wy/10);p=j>.6?[196,230,246]:j>.35?[170,214,238]:[148,198,228];if(Math.abs(RD(wx/16+90,wy/16)-.5)<.018)p=[236,248,255];if(((wx+wy*2)%64)<2&&RD(wx/20,wy/20+40)>.55)p=[240,250,255];if(cl[i-3*Wd]!==6)f=.86}
else if(r===5){var lx=wx&31,ly=wy&31;p=hx2(ly%8===7?'#3a2a1c':lx<2||lx>29?'#4a3626':['#8a6a48','#7a5c3e','#94734e'][(wy>>3)%3]);if(ly%8===0)f=1.15;if((lx===5||lx===26)&&ly%8===3)p=[40,30,24];if(cl[i-4*Wd]===2)f*=.9}
else if(r===3){if(k===4){/* asfalto */j=RD(wx/6,wy/6)*3|0;p=hx2(b.piso[Math.min(2,j)]);if(e<7)f=1.14;else if(e<12)f=.86;if(Math.abs(RD(wx/13+5,wy/13+70)-.5)<.014)f=.6;if(RD(wx/9+33,wy/9+12)>.8)p=q.ch[e%3]}else{j=((wy&127)*128+(wx&127))*4;p=[tx.piso[j],tx.piso[j+1],tx.piso[j+2]];if(RD(wx/8+12,wy/8+80)>.74)p=q.ch[1+e%2]}for(j=1;j<4;j++)if(k===4&&(cl[i-j]!==3||cl[i+j]!==3||cl[i-j*Wd]!==3||cl[i+j*Wd]!==3)){p=[150,148,142];f=j===1?.7:1;break}}
else{var al=r===4,n=RD(wx/17,wy/17)*.6+RD(wx/6+11,wy/6+3)*.4;
if(k===0){var on=Math.sin(wy*.42+RD(wx/22,wy/22+5)*11);j=(n*3.4+on*(al?.95:.45)+.2);p=(al?q.al:q.ch)[j<0?0:j>3?3:j|0]}
else if(k===1){j=n*4.4+(al?.3:0);p=(al?q.al:q.ch)[j>3?3:j|0];if(al&&RD(wx/7,wy/3.4+20)<.27)f=.94;if(e===0)p=[255,255,255]}
else{j=n*4.6-.3;p=(al?q.al:q.ch)[j<0?0:j>3?3:j|0];if(k===2&&al&&RD(wx/8+3,wy/4+44)>.7)p=[92,104,88];if(k===3&&!al&&e<5)p=e<2?[116,92,48]:[126,168,78];if(k===4&&al&&Math.abs(RD(wx/10,wy/10+30)-.5)<.02)f=.7}
if(e>96)f*=1.08;else if(e<3)f*=.9;/* beira da poça e do terreno fofo */if(al&&cl[i-2*Wd]===0)f*=k===1?.93:.84;
if(!al&&k<4&&W.info.ruas[(wy+(RD(wx/10+3,wy/10)-.5)*46>>5)*N+(wx+(RD(wx/10,wy/10+77)-.5)*46>>5)]&&RD(wx/5+2,wy/5+2)>.36){/* trilha batida */f*=k===1?.93:k===0?.95:1;if(k===2)p=[112,92,62];if(k===3)p=[118,96,58];if(e<12)f*=.92}}
if(r!==1){/* sombra do maciço */for(j=1;j<=9;j+=2)if(cl[i-j*Wd]===1){f*=j<4?.66:.8;break}if(cl[i-3]===1)f*=.82}
D[o]=Math.min(255,p[0]*f);D[o+1]=Math.min(255,p[1]*f);D[o+2]=Math.min(255,p[2]*f);D[o+3]=255}}
g.putImageData(im,0,0);miudos(g,bx,by,k);return c}
var HX={};function hx2(c){return HX[c]||(HX[c]=hx(c))}
/* capim, flores, pedrinhas, marcas da rua */
function miudos(g,bx,by,k){var b=B[k];function q(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}for(var y=0;y<8;y++)for(var x=0;x<8;x++){var X_=bx*8+x,Y_=by*8+y,i=id(X_,Y_),t=W.b[i],h=hsh(X_*3+k,Y_*5),u=x*32+3+(h>>3)%18,v=y*32+4+(h>>9)%18,e=h%13;
if(t===2){if((k===2||k===3)&&e<4){q(u,v,9,5,'#1f3a28');q(u+1,v,7,4,k===2?'#5c9448':'#4f9a4a');q(u+2,v,4,1,'#8fc468');q(u+5,v+2,3,2,b.ag[1]);if(e===1){q(u+2,v-3,4,4,'#ffb8e0');q(u+3,v-3,2,2,'#fff')}}continue}
if(t!==0&&t!==4||W.o[i]&&SOLID[W.o[i].t])continue;
if(k===0){if(e===0){q(u,v,4,2,'#a8683c');q(u,v,3,1,'#dca070');q(u+6,v+2,3,2,'#a8683c')}else if(e===1){for(var n=0;n<4;n++)q(u+n*2,v-n%2*2,1,5+n%2*2,n%2?'#b8b050':'#8a8a3c')}else if(e===2&&t===0){q(u,v,9,2,'#fff0cc');q(u-1,v-1,3,4,'#fff0cc');q(u+8,v-1,3,4,'#fff0cc');q(u,v+2,9,1,'#b8864a')}}
else if(k===1){if(e<2){q(u,v,7,3,'#a8c4dc');q(u,v-1,7,2,'#fff')}else if(e===2){for(n=0;n<3;n++)q(u+n*3,v-n%2*2,1,6,'#6a9a88')}else if(e===3){q(u+2,v,1,5,'#8fd4f8');q(u,v+2,5,1,'#8fd4f8')}}
else if(k===2){if(e<4&&t===0){for(n=0;n<4;n++)q(u+n*2,v-(h>>n)%4,1,6+(h>>n)%4,n%2?'#8aa458':'#3f5530')}else if(e===4){q(u,v,5,3,'#7a5ca0');q(u+1,v,2,1,'#d8b0f0');q(u+2,v+3,1,3,'#c8c0a0')}else if(e===5&&t===4){q(u,v,6,4,'#3a3022');q(u+1,v,4,2,'#8a9a80')}}
else if(k===3){if(e<4){for(n=0;n<5;n++)q(u+n*2,v-(h>>n)%5,1,6+(h>>n)%5,n%2?'#7cb04c':'#2c5426')}else if(e<6){q(u,v,3,3,['#ff7ab0','#ffd23f','#9a7aff'][h%3]);q(u+1,v+1,1,1,'#fff');q(u+1,v+3,1,4,'#2c5426')}else if(e===6){q(u,v,6,3,'#8a5a2c');q(u+1,v,3,1,'#c88a4a')}}
else{if(e<4&&t===0){for(n=0;n<4;n++)q(u+n*2,v-(h>>n)%4,1,6+(h>>n)%4,n%2?'#a4a868':'#5a6040')}else if(e===4){q(u,v,7,5,'#d8d4c4');q(u+1,v+1,4,1,'#8a8880');q(u+1,v+3,3,1,'#8a8880')}else if(e===5){q(u,v,5,3,'#6a655c');q(u,v,4,1,'#b0aa9c');q(u+7,v+2,4,2,'#98644e')}}}
if(k===4){/* faixas das ruas */g.fillStyle='rgba(226,206,120,.75)';W.info.linhas.forEach(function(l){var hz=l[1]===l[3],a=Math.min(hz?l[0]:l[1],hz?l[2]:l[3]),z=Math.max(hz?l[0]:l[1],hz?l[2]:l[3]);for(var n=a;n<z;n++){var i=hz?id(n,l[1]):id(l[0],n);if(hsh(n,l[0])%5===0||W.b[i]!==3)continue;if(hz)g.fillRect(n*32+6-bx*256,l[1]*32+15-by*256,18,3);else g.fillRect(l[0]*32+15-bx*256,n*32+6-by*256,3,18)}})}}
function bloco(x,y,forca){var c=x+','+y,v=BLO[c];if(v){v.u=clock;return v.c}if(!forca)return null;var ks=Object.keys(BLO);if(ks.length>40){ks.sort(function(a,b){return BLO[a].u-BLO[b].u});for(var n=0;n<8;n++)delete BLO[ks[n]]}var j=OBRA&&OBRA.c===c&&OBRA.w===W?OBRA.g:pinta(x,y),a;if(OBRA&&OBRA.c===c)OBRA=null;do a=j.next();while(!a.done);BN++;BLO[c]={c:a.value,u:clock};return a.value}
var OBRA=null;
function adianta(x,y){var c=x+','+y;if(!OBRA||OBRA.w!==W)OBRA={c:c,x:x,y:y,w:W,g:pinta(x,y)};var t=performance.now(),a;do a=OBRA.g.next();while(!a.done&&performance.now()-t<3);if(a.done){BN++;BLO[OBRA.c]={c:a.value,u:clock,ok:1};OBRA=null}}

/* ---------- o que se vê ---------- */
g5.arte.t_veneno5=function(p){bola(p,'#1c5a1c','#6ad83c','#e0ffb0','#8ad83c')};g5.arte.t_neve5=function(p){bola(p,'#5a84a8','#dcecf8','#ffffff','#bfe8ff')};g5.arte.t_fogo5=function(p){bola(p,'#1c6a3a','#5fe06a','#f4ffe0','#9aff8a')};
g5.arte.t_laser5=function(p){X.drawImage(C.halo('#ff5a3a'),p.x-30,p.y-30,60,60);X.save();X.translate(p.x,p.y);X.rotate(Math.atan2(p.vy,p.vx));box(-16,-4,32,8,'#8c1420');box(-14,-2,28,4,'#ff6a4a');box(-10,-1,20,2,'#fff');X.restore()};
function bola(p,a,b,c,h){X.drawImage(C.halo(h),p.x-28,p.y-28,56,56);box(p.x-10,p.y-8,20,16,a);box(p.x-8,p.y-10,16,20,a);box(p.x-8,p.y-8,16,16,b);box(p.x-5,p.y-6,7,7,c)}
function sprite(o){var t=nome(o),a=ART_[t]||t;return A.o[a]?A.obj(a,o.f||0):null}
function objeto(q,L){var o=q.o,t=nome(o),x=q.x+32,y=q.oy+64,k=K(),e=ESC[t]||2,w=OB[t][4]||1;if(w%2===0)x+=32;
if(t==='bloq')return;
if(t==='bau'){shadow(x,y-6,30);por(C.bau(o.q,o.open?1:0),x,y);if(!o.open){L.push([x,y-34,120,.2]);if((clock*2+x/64|0)%4===0)box(x+10-(clock*3|0)%3*10,y-58,4,4,'#fff6c0')}return}
if(t==='fogo'){atlas('campfire',x,y-4,1)||0;fogo(x,y);L.push([x,y-30,330+Math.sin(clock*9)*12,.55]);return}
var s=sprite(o);if(!s)return;var W2=s.width*e/2,H2=s.height*e,al=1;/* quem está atrás aparece */if(H2>110&&P.y<y-26&&P.y>y-H2+30&&Math.abs(P.x-x)<W2*.8)al=.45;
if(OB[t][0]&&w<2)shadow(x,y-5,Math.min(46,W2*.6));
var sw=0;if(/corta/.test(OB[t][1]||'')||t==='taboa'||t==='samam'||t==='gigantep'||t==='salgueirao')sw=Math.sin(clock*1.3+q.x*.013)*.012*(STORM>0?3:1);
if(o.h&&o.tr!==o.h){o.tr=o.h;o.trT=clock}if(clock-(o.trT||-9)<.22)sw+=Math.sin(clock*70)*.02;
if(t==='lotus'||t==='areia')y-=8;if(sw){X.save();X.translate(x,y);X.transform(1,0,sw,1,0,0);por(s,0,0,e,0,al);X.restore()}else por(s,x,y,e,0,al);
if(t==='pedest'){if(!S().r[k]){var by=Math.sin(clock*2)*5;X.globalAlpha=.9;X.drawImage(C.halo('#ffd23f'),x-70,y-150+by,140,140);X.globalAlpha=1;por(A.relic(k),x,y-62+by,2);L.push([x,y-70,190,.25])}return}
if(t==='gelo'||t==='totemg')L.push([x,y-40,t==='gelo'?120:260,0]);if(t==='barril'){L.push([x,y-10,120,0]);if((clock*3+x|0)%4===0)box(x+14,y-14-(clock*20%18),4,4,'#b8ff6a')}
if(t==='torre5'){if((clock*1.2|0)%2)X.drawImage(C.halo('#ff4a3a'),x-50,y-s.height*e-40,100,100);L.push([x,y-H2+10,(clock*1.2|0)%2?150:60,0])}
if(t==='cabana'){L.push([x-52,y-98,170,.35]);L.push([x+44,y-98,170,.35]);L.push([x+88,y-76,130,0])}if(t==='iglu')L.push([x+44,y-26,170,.45]);if(/^templo/.test(t))L.push([x,y-90,220,k===1||k===2?0:.3]);if(t==='poste'&&hsh(q.x/T|0,q.oy/T|0)%3===0&&(clock*7|0)%9)L.push([x+26,y-130,200,.3]);if(t==='cogv')L.push([x,y-40,100,0]);if(t==='seringa'&&!o.f)L.push([x,y-36,90,.2])}
function fogo(x,y){if(!ATLAS.width)return;if(!ATLAS85.campfire){/* lenha e pedras desenhadas quando o atlas não tem a peça */por(memo('len5',function(){return pix(36,18,function(E,R,L){for(var n=0;n<7;n++)E(5+n*4.4,12+Math.sin(n*1.05)*3,3,2.6,['#b4b4b0','#85878a','#55585e']);L('#7d4f2b',10,10,26,13,3);L('#a8713f',26,9,11,13,3)})}),x,y-2,2)}atlas('fogo'+((clock*9+x/64|0)%6),x,y-16,1)}
function criatura(e,a){var k=nome2(e.k),Z=M[k],mo=a===7;if(!Z){if(mo)return frame(e.k,7,e.d||0,Math.min(5,e.t*9|0),e.x,e.y);shadow(e.x,e.y+20,20);frame(e.k,e.c>.85&&e.c<1.25?3:e.mv?2:0,e.d||0,(clock*(e.mv?11:7)+e.w|0)%6,e.x,e.y);return vida(e)}
var q=e.mv||Z.voa||k==='planta'?(clock*(k==='drone'?16:8)+(e.w||0)|0)%4:0,ac=!mo&&(e.prep>0||e.corre>0||e.bate>0||e.c>.95&&e.c<1.2)?1:0,im=A.bicho(k,q,ac),es=e.gr?3.5:2,esq=P.x>e.x?1:0,dy=Z.voa?-16+Math.sin(clock*4+(e.w||0))*6:0,al=1;
if(mo){var t=e.t;if(t>1.7)al=Math.max(0,1-(t-1.7)/.7);X.save();X.globalAlpha=al;X.translate(e.x,e.y+24);var u=Math.min(1,t/.5);X.scale(1+u*.25,1-u*.6);por(im,0,0,es,esq);X.restore();return}
if(!e.semS)shadow(e.x,e.y+20,e.gr?56:im.width*.55);if(clock-e.hurt<.13&&(clock*30|0)%2)al=.45;X.save();X.globalAlpha=al;if(e.prep>0)X.translate(Math.sin(clock*60)*2.5,0);
/* jacaré parado na lama quase some */if(k==='jacare'&&!e.viu&&!e.gr)X.globalAlpha=.55;por(im,e.x,e.y+24+dy,es,esq);X.restore();if(!e.gr)vida(e)}
function vida(e){var m=e.max||KIND[e.k][0];if(e.hp>=m&&dd(e)>420)return;box(e.x-30,e.y-74,60,8,'#200c12');box(e.x-29,e.y-73,58*Math.max(0,e.hp)/m,6,'#e8504a')}
function animalD(a){var Z=AN[a.k],q=a.mv||a.h>0?(clock*(a.h>0?12:7)|0)%4:0,im=A.bicho(a.k,q);X.globalAlpha=a.h>5?.5:1;shadow(a.x,a.y+18,im.width*.45);X.globalAlpha=1;por(im,a.x,a.y+22-a.h+(a.come>0?Math.abs(Math.sin(clock*9))*3:0),Z[3],a.f);if(a.come>0)for(var n=0;n<2;n++){var y=a.y-60-((clock*40+n*22)%44);text('♥',a.x-10+n*18,y,24,'#ff6a8a','center')}}
function noiteK(){var h=G.time%1440/60,ne=CLIMA94.noite();return h<5||h>20?ne:h<7?ne*(7-h)/2:h>18?ne*(h-18)/2:0}
function desenha(ts){if(W.bk==null)return;var k=K(),b=B[k],z=CFG.zoom||1.25,F=window.FOCO98&&FOCO98()||P,vw=1920/z,vh=1080/z,cx=Math.round((F.x-960/z)*z)/z,cy=Math.round((F.y-540/z)*z)/z,list=[],x,y,i,o,pi=0,tem=count('lampiao105'),lu=tem?520:count('lanterna')||P.eq==='tocha'?360:170;LUZES=[[P.x,P.y,lu,tem||P.eq==='tocha'||count('lanterna')?.4:0]];var L=LUZES;
box(0,0,1920,1080,b.mapa[1]);X.save();X.scale(z,z);X.translate(-cx,-cy);var sm=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;
var bx0=Math.floor(cx/512),by0=Math.floor(cy/512),bx1=Math.floor((cx+vw)/512),by1=Math.floor((cy+vh)/512),falta=[];
for(y=by0;y<=by1;y++)for(x=bx0;x<=bx1;x++){if(x<0||y<0||x>11||y>11)continue;var c=bloco(x,y,BN<16||pi<1);if(!BLO[x+','+y]||BLO[x+','+y].u===clock&&!BLO[x+','+y].ok){pi++;if(BLO[x+','+y])BLO[x+','+y].ok=1}if(c)X.drawImage(c,x*512,y*512,512,512)}
/* adianta os pedaços em volta, primeiro os do lado para onde se anda */if(!pi){var me=null,md=1e9,mx=(cx+vw/2)/512,my=(cy+vh/2)/512;if(OBRA&&OBRA.w===W&&!BLO[OBRA.c])me=[OBRA.x,OBRA.y];else for(y=Math.max(0,by0-1);y<=Math.min(11,by1+1);y++)for(x=Math.max(0,bx0-1);x<=Math.min(11,bx1+1);x++)if(!BLO[x+','+y]){var dd_=Math.hypot(x+.5-mx-P.dx*1.2,y+.5-my-P.dy*1.2);if(dd_<md){md=dd_;me=[x,y]}}if(me)adianta(me[0],me[1])}
X.imageSmoothingEnabled=sm;
var x0=Math.max(0,(cx/T|0)-4),x1=Math.min(N,(cx+vw)/T+5),y0=Math.max(0,(cy/T|0)-1),y1=Math.min(N,(cy+vh)/T+6);
for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){i=y*N+x;if(W.b[i]===2&&hsh(x,y)%3===0){var r=(clock*.5+hsh(x,y)%10/10)%1;X.globalAlpha=(1-r)*.5;box(x*T+20+hsh(y,x)%20,y*T+24+hsh(x,y+3)%22,10+r*18,2,b.ag[3]);X.globalAlpha=1}o=W.o[i];if(o&&/105$/.test(o.t)&&o.t!=='bloq105'){var t=nome(o);list.push({y:y*T+(t==='lotus'||t==='areia'||t==='samam'?30:56),o:o,x:x*T,oy:y*T})}}
foes.forEach(function(e){if(e.x<cx-200||e.x>cx+vw+200||e.y<cy-200||e.y>cy+vh+260)return;var dx=P.x-e.x,dy=P.y-e.y;e.d=dirOf(dx,dy);list.push({y:e.y+20,fn:function(){criatura(e)}});if(/fatuo|drone/.test(e.k))L.push([e.x,e.y-10,150,0])});
corpses.forEach(function(c){list.push({y:c.y-1e5,fn:function(){criatura(c,7)}})});BIC.forEach(function(a){if(Math.abs(a.x-cx-vw/2)<vw/2+100&&Math.abs(a.y-cy-vh/2)<vh/2+160)list.push({y:a.y+20+(a.h>5?90:0),fn:function(){animalD(a)}})});
list.push({y:P.y+20,fn:function(){desenhaJogador();/* pernas dentro da lama, neve ou areia */var q=W.b[tileOf(P)];if(q===4&&k!==3&&k!==4&&!count('botas105')){X.fillStyle=b.alt[1];X.globalAlpha=.85;X.beginPath();X.ellipse(P.x,P.y+21,19,7,0,0,7);X.fill();X.globalAlpha=1}}});
g5.golpes(list,L);if(window.cenaCaverna)cenaCaverna(list,L);if(window.PESCA103&&PESCA103.cena)PESCA103.cena(list,L);
list.sort(function(p,q){return p.y-q.y}).forEach(function(q){if(q.fn)q.fn();else objeto(q,L)});
parts.forEach(function(p){box(p.x,p.y,6,6,p.c)});
if(CFG.part)ar(k,cx,cy,vw,vh,1);X.restore();
/* luz do dia */var hr=G.time%1440/60,n=noiteK(),warm=Math.max(0,1-Math.abs(hr-18)/1.5,1-Math.abs(hr-6.5)/1.5);if(warm>0)box(0,0,1920,1080,'rgba(255,130,50,'+warm*.16+')');
var base=k===3?.4:k===2?.16:0,esc=Math.max(n,base);if(esc){L.forEach(function(l){if(l[3])l[3]*=Math.min(1,esc*1.1)});escurece(n>base?'rgba(12,14,52,'+esc+')':k===3?'rgba(6,26,18,'+esc+')':'rgba(20,30,24,'+esc+')',cx,cy,z)}
X.save();X.scale(z,z);X.translate(-cx,-cy);if(CFG.part)ar(k,cx,cy,vw,vh,2);X.restore();veu(k,n)}
/* ---------- ar de cada lugar ---------- */
function volta(v,a,w){return a+((v-a)%w+w)%w}
function ar(k,cx,cy,vw,vh,cam_){var n,x,y,t=clock,w=vw+120,h=vh+120,ax=cx-60,ay=cy-60,nt=isNight();
if(cam_===1){if(k===0){/* bola de mato seco */for(n=0;n<2;n++){x=volta(t*(150+n*40)+n*900,ax,w*1.8);y=volta(n*517+Math.sin(t*.2+n)*60,ay,h);if(x<ax+w){var pu=Math.abs(Math.sin(t*4+n))*26;shadow(x,y+18,18);X.save();X.translate(x,y-pu);X.rotate(t*5);X.strokeStyle='#5a3c1c';X.lineWidth=3;for(var m=0;m<4;m++){X.beginPath();X.ellipse(0,0,18,7+m*3,m*.8,0,7);X.stroke()}X.strokeStyle='#a87c44';X.lineWidth=1.5;for(m=0;m<3;m++){X.beginPath();X.ellipse(1,1,16,6+m*4,m*1.1,0,7);X.stroke()}X.restore()}}}return}
if(k===0){var st=STORM>0?Math.min(1,STORM/3,(16-STORM)/3):0,nn=18+st*70|0;for(n=0;n<nn;n++){x=volta(n*173.3+t*(260+n%5*90)*(1+st),ax,w);y=volta(n*97.7+Math.sin(t*1.3+n)*30,ay,h);X.globalAlpha=.25+st*.35;box(x,y,14+n%4*8+st*22,2,n%3?'#ffe6b0':'#d8a060')}}
else if(k===1){st=STORM>0?Math.min(1,STORM/3,(16-STORM)/3):0;nn=70+st*120|0;for(n=0;n<nn;n++){x=volta(n*131.7+t*(-22-n%4*14-st*340)+Math.sin(t+n)*14,ax,w);y=volta(n*71.3+t*(60+n%5*18+st*120),ay,h);X.globalAlpha=.55+n%3*.2;var q=n%5?3:5;box(x,y,q+st*6,q,'#fff')}}
else if(k===2){for(n=0;n<12;n++){x=volta(n*191+t*(14+n%3*7),ax-220,w+440);y=volta(n*137+Math.sin(t*.2+n)*40,ay,h);X.globalAlpha=.2;X.drawImage(C.halo('#c8d8c0'),x-240,y-100,480,200)}if(nt)for(n=0;n<22;n++){x=volta(n*157+Math.sin(t*.6+n*2)*60,ax,w);y=volta(n*89+Math.cos(t*.5+n)*40,ay,h);X.globalAlpha=Math.max(0,Math.sin(t*1.7+n*1.9));X.drawImage(C.halo('#c8ff8a'),x-16,y-16,32,32);box(x-2,y-2,4,4,'#f4ffd0')}}
else if(k===3){if(!nt)for(n=0;n<6;n++){/* fachos de sol entre as copas */x=volta(n*330,ax,w+200);X.globalAlpha=.07+.035*Math.sin(t*.5+n*2);X.fillStyle='#fff6b0';X.beginPath();X.moveTo(x,cy-20);X.lineTo(x+70+n%3*30,cy-20);X.lineTo(x-150+n%3*30,cy+vh+20);X.lineTo(x-260,cy+vh+20);X.fill()}for(n=0;n<16;n++){x=volta(n*157+Math.sin(t*.9+n)*40+t*10,ax,w);y=volta(n*113+t*(nt?6:26),ay,h);if(nt){X.globalAlpha=Math.max(0,Math.sin(t*1.5+n*1.7));X.drawImage(C.halo('#ffe08a'),x-14,y-14,28,28);box(x-2,y-2,4,4,'#fff8d0')}else if(n%4===0){/* borboletas */X.globalAlpha=1;var a=Math.abs(Math.sin(t*9+n))*7+1,c=['#ffb04a','#7ab8ff','#ff8ad0','#fff'][n/4%4];box(x-a,y-5,a,8,c);box(x+2,y-5,a,8,c);box(x,y-5,2,9,'#1c1418')}else{X.globalAlpha=.8;box(x,y,6,3,n%2?'#8ab84a':'#c89a4a')}}}
else{for(n=0;n<30;n++){x=volta(n*141+t*(18+n%4*9),ax,w);y=volta(n*83+t*(16+n%3*9)+Math.sin(t+n)*18,ay,h);X.globalAlpha=.5;box(x,y,n%4?3:5,n%4?3:4,n%3?'#c8c4b8':'#8a8680')}for(n=0;n<3;n++){x=volta(n*611+t*120,ax,w*1.4);y=volta(n*307+Math.sin(t*1.7+n)*50,ay,h);X.globalAlpha=.9;X.save();X.translate(x,y);X.rotate(t*3+n);box(-8,-6,16,12,'#e8e2d0');box(-5,-3,9,1,'#8a8680');box(-5,1,7,1,'#8a8680');X.restore()}}
X.globalAlpha=1}
function veu(k,n){var d=1-n,st=STORM>0?Math.min(1,STORM/3,(16-STORM)/3):0;if(k===0){box(0,0,1920,1080,'rgba(255,170,70,'+(.07*d+st*.3)+')')}else if(k===1)box(0,0,1920,1080,'rgba('+(st>0?'225,238,250,':'150,200,255,')+(.07+st*.34)+')');else if(k===2)box(0,0,1920,1080,'rgba(120,150,110,.13)');else if(k===4)box(0,0,1920,1080,'rgba(150,140,110,'+.12*d+')');
if(k===1&&P.temp<35.2&&P.hp>0){/* gelo nas beiras da tela */var a=Math.min(1,(35.2-P.temp)/1.6),g=X.createRadialGradient(960,540,430,960,540,1080);g.addColorStop(0,'rgba(200,236,255,0)');g.addColorStop(1,'rgba(210,240,255,'+.75*a+')');X.fillStyle=g;X.fillRect(0,0,1920,1080)}}
/* lampião também no vale e nas cavernas */
DESENHA_CHAO.push(function(){if(!P.cv&&count('lampiao105'))LUZES.push([P.x,P.y,500,.35])});

/* ---------- portal no vale ---------- */
var dw=window.drawWall;window.drawWall=function(q){var o=q.o;if(o.t!=='trilha105')return dw(q);var x=q.x+32,y=q.oy+62,b=B[o.k];shadow(x,y-4,50);X.globalAlpha=.75+Math.sin(clock*2+o.k)*.2;X.drawImage(C.halo(b.cor),x-52,y-120,104,130);X.globalAlpha=1;por(A.obj('trilha'+o.k),x,y+4,2);if(CFG.part)for(var n=0;n<5;n++){var f=(clock*.35+n*.2)%1;X.globalAlpha=(1-f)*.9;box(x-26+hsh(n,o.k)%52+Math.sin(clock*2+n)*6,y-10-f*90,4,4,b.cor)}X.globalAlpha=1;LUZES.push([x,y-50,190,0]);
if(Math.hypot(x-P.x,y-P.y)<230){var nm=S().v[o.k]?b.n:'Trilha desconhecida';X.font='bold 20px sans-serif';var w=X.measureText(nm).width+20;box(x-w/2,y-164,w,28,'rgba(12,14,22,.72)');text(nm,x,y-143,20,b.cor,'center')}return true};

/* ---------- painel e mapas ---------- */
var hud=drawHUD;drawHUD=function(){hud();if(em()&&P.hp>0){if(!UI&&!mapOpen){var h=G.time%1440,k=K();panel(76,276,450,62);text(P.temp.toFixed(0)+' °C   Dia '+(1+Math.floor(G.time/1440))+'   '+(h/60|0)+':'+('0'+(h%60|0)).slice(-2),300,318,28,P.temp<35?'#8fd8ff':P.temp>37.6?'#ffb07a':'#ffe9b0','center');
mapinha(1588,138,264);panel(1580,414,280,52);texto(B[k].n,1720,449,26,B[k].cor,'center',260);C.faixa();if(GU&&GU.hp>0)g5.barra(GU,B[k].gd[1],[.5],88);if(!placing){var d=dica5();if(d)dica(d)}}}
if(TR>0)box(0,0,1920,1080,'rgba(4,6,10,'+Math.min(1,(1-Math.abs(TR-.45)/.45)*1.6)+')')};
function folha(){if(MC)return MC;var c=document.createElement('canvas'),b=B[W.bk];c.width=c.height=N;var g=c.getContext('2d');g.fillStyle='#141a24';g.fillRect(0,0,N,N);for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(visto(x,y)){var i=id(x,y),t=W.b[i],o=W.o[i];g.fillStyle=t===1?b.mapa[1]:t===2?b.mapa[2]:t===3||t===5?b.mapa[3]:t===4?b.mapa[4]:t===6?'#bfe4f6':b.mapa[0];g.fillRect(x,y,1,1);if(o&&/corta/.test((OB[nome(o)]||[])[1]||'')){g.fillStyle='rgba(20,40,20,.35)';g.fillRect(x,y,1,1)}}return MC=c}
function marcas(f){var s=S(),k=K(),I=W.info,r=count('radar105');f(I.ent[0],I.ent[1],'#8fe07a','Saída para o vale');I.ms.forEach(function(p,n){if(s.m['v'+k+n])f(p[0],p[1],'#5fe0ff',B[k].mc[n][1])});if(s.m['t'+k])f(I.tem[0],I.tem[1],s.r[k]?'#c9a86a':'#ffd23f',B[k].tn);I.baus.forEach(function(j){var o=W.o[j];if(o&&!o.open&&(r||visto(j%N,j/N|0)))f(j%N,j/N|0,'#ff9a3c','Baú')});if(!s.pg[k]&&(r||visto(I.pag%N,I.pag/N|0)))f(I.pag%N,I.pag/N|0,'#ffffff','Página do diário');if(r)BIC.forEach(function(a){f(a.x/T,a.y/T,'#ff8ad0','Animal')})}
function mapinha(x,y,l){var c=folha(),q=46,ox=Math.max(X0-3,Math.min(X1+3-q,P.x/T-q/2)),oy=Math.max(Y0-3,Math.min(Y1+3-q,P.y/T-q/2)),e=l/q,s=X.imageSmoothingEnabled;panel(x-8,y-8,l+16,l+16);X.imageSmoothingEnabled=false;X.drawImage(c,ox,oy,q,q,x,y,l,l);X.imageSmoothingEnabled=s;marcas(function(a,b,cor){var u=x+(a+.5-ox)*e,v=y+(b+.5-oy)*e;if(u<x+5||v<y+5||u>x+l-5||v>y+l-5)return;box(u-7,v-7,14,14,'#10151d');box(u-5,v-5,10,10,cor)});seta(x+(P.x/T-ox)*e,y+(P.y/T-oy)*e,9)}
function seta(x,y,r){X.save();X.translate(x,y);X.rotate(Math.atan2(P.dy,P.dx));X.fillStyle='#fff';X.strokeStyle='#10151d';X.lineWidth=4;X.beginPath();X.moveTo(r*1.4,0);X.lineTo(-r,-r);X.lineTo(-r*.4,0);X.lineTo(-r,r);X.closePath();X.stroke();X.fill();X.restore()}
var dm=drawMap;drawMap=function(x,y,s,all){if(!em()||!all)return dm(x,y,s,all);if(!mapOpen)return;var k=K(),l=900,ox=510,oy=90,q=X1-X0+8,e=l/q,z=X.imageSmoothingEnabled;box(0,0,1920,1080,'#0a0e14ee');panel(ox-12,oy-12,l+24,l+24);X.imageSmoothingEnabled=false;X.drawImage(folha(),X0-4,Y0-4,q,q,ox,oy,l,l);X.imageSmoothingEnabled=z;
marcas(function(a,b,cor,nm){var u=ox+(a+.5-X0+4)*e,v=oy+(b+.5-Y0+4)*e;box(u-11,v-11,22,22,'#10151d');box(u-8,v-8,16,16,cor);if(nm!=='Animal'&&nm!=='Baú'){X.lineWidth=6;X.strokeStyle='#10151d';X.font='bold 24px sans-serif';X.textAlign='center';X.strokeText(nm,Math.max(ox+130,Math.min(ox+l-130,u)),v-18);text(nm,Math.max(ox+130,Math.min(ox+l-130,u)),v-18,24,'#fff3cf','center')}});seta(ox+(P.x/T-X0+4)*e,oy+(P.y/T-Y0+4)*e,13);
panel(40,60,420,500);texto(B[k].n,250,116,36,B[k].cor,'center',390);[['#8fe07a','Saída para o vale'],['#5fe0ff','Lugar descoberto'],['#ffd23f','Templo da relíquia'],['#ff9a3c','Baú fechado'],['#ffffff','Página do diário']].concat(count('radar105')?[['#ff8ad0','Animal']]:[]).forEach(function(a,n){box(76,158+n*56,26,26,'#10151d');box(79,161+n*56,20,20,a[0]);texto(a[1],118,181+n*56,26,'#fff',null,320)});texto('Explorado: '+quanto(k)+'%',76,524,30,'#ffe9b0');panel(1500,846,380,74);text('Fechar',1690,893,28,'#fff','center')};
var ps=press;press=function(k){if(mapOpen&&!UI&&em()){if(/^(back|select|b|a|start)$/.test(k))mapOpen=false;return}if(TR>0&&G.playing&&!UI)return;ps(k)};

/* ---------- Expedições: o diário dos biomas ---------- */
function diario(volta){var U={cheia:1,f:'x',els:[],back:volta||close_};U.draw=function(){var s=S(),Z=OF99.quadro;U.els=[];function bt(i,tx,x,y,w,h,fn){U.els.push({id:i,x:x,y:y,w:w,h:h,fn:fn});var f=U.f===i;Z(x,y,w,h,f?'#ffd23f':'#c9a86a',f?'#ffd23f':'#2f4a35');texto(tx,x+w/2,y+h/2+11,30,f?'#161616':'#fff4d6','center',w-16)}
X.save();X.imageSmoothingEnabled=false;box(0,0,1920,1080,'rgba(4,6,12,.8)');Z(60,30,1800,1020,'#c9a86a','#141a24');texto('Expedições',104,106,52,'#ffd23f');texto(count('estrela105')?'A Estrela do Explorador leva você direto a qualquer bioma':'Reúna as cinco relíquias para ganhar a Estrela do Explorador',420,102,28,'#cfe0f5',null,1180);bt('x','Fechar',1640,56,196,78,U.back);
B.forEach(function(b,k){var y=156+k*174,v=s.v[k],p=quanto(k);Z(92,y,1744,162,v?b.cor:'#39445a',v?'#22304a':'#1d2738');X.save();X.beginPath();X.rect(104,y+10,140,142);X.clip();box(104,y+10,140,142,v?b.mapa[1]:'#26344c');X.globalAlpha=v?1:.55;por(A.obj('trilha'+k),174,y+150,2.2);X.restore();
texto(v?b.n:'Trilha desconhecida',268,y+54,36,v?b.cor:'#8b93a6',null,430);texto(v?b.s:['A leste, onde o capim seca','Ao norte, atrás das montanhas','A sudoeste, depois do lago','A oeste, onde a mata fecha','A nordeste, além das ruínas'][k],268,y+92,24,'#c8d2e6',null,430);if(v){box(268,y+112,300,20,'#0c111b');box(271,y+115,294*p/100,14,b.cor);texto(p+'%',584,y+131,26,'#ffe9b0')}
if(v){var ma=0,ex=0;[0,1,2].forEach(function(m){if(s.m['v'+k+m])ma++});texto('Lugares',740,y+46,24,'#8fd0ff');texto(ma+(s.m['t'+k]?1:0)+'/4',740,y+104,34,'#fff4d6');texto('Animais',890,y+46,24,'#8fd0ff');b.bic.forEach(function(a,m){var im=A.bicho(a,0),e=Math.min(58/im.width,70/im.height);X.globalAlpha=1;por(s.a[a]?im:sombra('a'+a,im),918+m*72,y+132,e);X.globalAlpha=1});texto('Diário',1062,y+46,24,'#8fd0ff');texto(s.pg[k]?'lido':'falta',1062,y+102,28,s.pg[k]?'#9fe08a':'#8b93a6');texto('Relíquia',1190,y+46,24,'#8fd0ff');por(s.r[k]?A.relic(k):sombra('r'+k,A.relic(k)),1238,y+136,2.4);icon(b.gema.a,1340,y+48,58);icon(b.gema.f,1410,y+48,58)}
var i=s.t&&s.t[k];if(em()&&K()===k)texto('Você está aqui',1664,y+92,28,'#9fe08a','center',310);else if(count('estrela105')&&v)bt('m'+k,'Viajar',1500,y+36,310,88,function(){if(P.cv&&!em())return toast('Saia para o ar livre primeiro');if(longeDoPerigo())return toast('Agora não: a vila está sob ataque');close_();viajar(k)});else if(i!=null&&!P.cv)bt('m'+k,'Ver no mapa',1500,y+36,310,88,function(){P.mapa.dest={x:i%N+.5,y:(i/N|0)+1.5,n:v?b.n:'Trilha desconhecida'};close_();mapOpen=true;saveGame(true)})});X.restore()};
U.key=function(c){if(!U.els.length)U.draw();var e=U.els.filter(function(e){return e.id===U.f})[0]||U.els[0];if(c==='a')return e.fn();if(c==='back'||c==='start')return U.back();var b=OF99.vizinho(U.els,e,c);if(b)U.f=b.id};UI=U;U.draw()}
function sombra(n,im){return memo('so5'+n,function(){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#4a5878';g.fillRect(0,0,c.width,c.height);return c})}
function longeDoPerigo(){return !!(P.h97&&P.h97.at)}
var pm=pauseMenu;pauseMenu=function(){pm();var a=UI.items,n=-3;for(var i=0;i<a.length;i+=3)if(!a[i].vazio)n=i;n+=3;while(a.length<=n+2)a.push({vazio:1,label:''});a[n]={label:'Expedições',fn:function(){diario(pauseMenu)}}};

BIO105={B:B,M:M,AN:AN,OB:OB,S:S,em:em,gerar:gerar,inimigos:inimigos,desenha:desenha,viajar:viajar,entrar:entrar,sair:sair,diario:diario,quanto:quanto,usar:usar,bichos:function(){return BIC},guarda:function(){return GU},tempestade:function(v){if(v!=null)STORM=v;return STORM},zona:function(){return['lago','serra','lago','rio','rio'][K()]},vento:function(){return[.07,.12,.02,.02,.05][K()]*(STORM>0?2.2:1)},pinta:pinta,preparar:preparar,troca:function(){return TR},
mapa:function(add){var s=P.bio;if(s&&s.t)s.t.forEach(function(i,k){if(i!=null&&(s.v[k]||W.seen&&W.seen[((i%N)/8|0)+','+((i/N|0)/8|0)]))add(i%N,i/N|0,'trilha',s.v[k]?B[k].n:'Trilha desconhecida')})}};
})();
