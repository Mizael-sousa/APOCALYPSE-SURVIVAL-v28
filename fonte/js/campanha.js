(function(){
function S(){var s=P.camp||(P.camp={c:0,e:0,h:0,cofre:0,ripe:{},v:61});if(!s.v){if(s.c===0&&s.e>=2)s.e+=2;else if(s.c===0&&s.e===1)s.e=1;s.v=61}s.docs=s.docs||{};return s}
var DOC=['Registro 1, manutenção: “A broca do Projeto Raiz passou dos 400 m. A chefia mandou ignorar o cheiro de gás.”','Registro 2, enfermaria: “Quem respirou a névoa não dorme. Ao sol ela se desfaz. Fiquem na luz.”','Registro 3, diretor: “Selei o cofre com os dados. Havia uma segunda perfuração, e ninguém a desligou.”'];
function doc(i){var s=S();if(s.docs[i])return;s.docs[i]=1;saveGame();say('Documento abandonado',DOC[i],[])}
function g(l,v,m){return[l,Math.min(m,+v||0),m]}
/* objetos construídos no mundo e dentro das casas, contados de qualquer lugar */
function sup(){return P.cv?surf:W}
function objs(t){var s=sup(),n=Object.keys(s.diff).filter(function(k){var o=s.o[k];return o&&t.indexOf(o.t)>=0}).length;casas().forEach(function(h){n+=h.o.filter(function(x){return t.indexOf(x)>=0}).length});return n}
function canteiros(plantado){var s=sup();return Object.keys(s.diff).filter(function(k){var o=s.o[k];return o&&o.p&&(!plantado||plantas(o).length)}).length}
function tem(h,t){return h.o.some(function(x){return t.indexOf(x)>=0})}
function casas(){return CASAS.completas()}
var BED=['cama','cama2'],BAU=['bau','baug'];
function melhor(){var s=[0,0,0,0];casas().forEach(function(h){var a=[1,+tem(h,BED),+tem(h,['mesa']),+tem(h,BAU)];if(a[1]+a[2]+a[3]+a[0]>s[0]+s[1]+s[2]+s[3])s=a});return s}
function ajudou(i){return g('Ajudar '+PEOPLE[i][0],P.npc[i].helped,1)}
function sementes(){return P.inv.reduce(function(a,s){return a+(s&&s.id.indexOf('s_')===0?s.n:0)},0)}
function moradores(){return P.npc.filter(function(n){return n.home}).length}
/* capítulo: nome, personagem, recompensa, fim, etapas [título, fala, objetivos] */
var C=[
['O sinal perdido','Nina',{ferro:6,curativo:3},'Agora sabemos de onde veio a névoa. Não dá para desfazer o passado, mas dá para reconstruir.',[
['Um chiado no escuro','Ouvi uma voz no meio da estática. Me ajude e eu conserto um rádio para você.',function(){return[g('Conseguir o rádio de Nina',P.story>=1,1)]}],
['Peças do rádio','O transmissor queimou. Vasculhe as casas abandonadas, a noroeste.',function(){return[g('Procurar nas casas abandonadas',region(P.x/T,P.y/T)==='Casas abandonadas',1)]}],
['Restauração','Há uma placa boa aqui. Traga ferro para refazer os contatos.',function(){return[g('Ferro para o conserto',count('ferro'),3)]},'ferro',3],
['A torre','Esse rádio é fraco. Com uma torre captamos a mensagem inteira.',function(){return[g('Construir e usar a Torre de rádio',P.story>=2,1)]}],
['Instalação abandonada','As coordenadas apontam um laboratório. Cuidado à noite.',function(){return[g('Chegar ao laboratório',P.story>=3,1),g('Abrir a porta e ler o terminal',P.story>=4,1)]}],
['A origem','Caio e Tomé conhecem aqueles documentos. Depois volte ao terminal.',function(){return[g('Ouvir Caio e Tomé',P.story>=5,1),g('Descobrir a origem do sinal',P.story>=6,1)]}]]],
['Um lugar para chamar de lar','Rosa',{madeira:30,pedra:20},'Há quanto tempo eu não dormia sem vigiar a porta. Obrigada.',[
['O pedido','Cuido de quem precisa, mas não tenho onde me deitar. Primeiro preciso ficar de pé.',function(){return[ajudou(2)]}],
['A casa','Construa uma casa completa (menu Construir, aba Casas), com telhado, porta e interior.',function(){return[g('Construir uma casa completa',melhor()[0],1)]}],
['O interior','Uma casa precisa de cama, mesa e um baú para os remédios. Tudo dentro dela.',function(){var m=melhor();return[g('Cama dentro da casa',m[1],1),g('Mesa dentro da casa',m[2],1),g('Baú dentro da casa',m[3],1)]}],
['A entrega','Está pronta? Venha me convidar para a base.',function(){return[g('Convidar Rosa para morar',P.npc[2].home,1)]}]]],
['A última colheita','Dara',{s_cenoura:6,s_milho:6,s_tomate:6,s_trigo:6},'Cheiro de terra molhada... minha mãe ia gostar de ver isso.',[
['Sementes perdidas','Perdi tudo quando fugi. Me ajude e procure sementes nos arbustos.',function(){return[ajudou(0),g('Ter sementes (ou já ter plantado)',canteiros(1)+sementes(),4)]}],
['A terra','Quatro canteiros plantados já alimentam gente.',function(){return[g('Canteiros plantados',canteiros(1),4)]}],
['A colheita','Agora é cuidar, regar e esperar.',function(){return[g('Colher plantações',S().h,4)]}],
['A produção','Traga a comida para eu repartir com os outros.',function(){return[g('Comida para entregar',count('comida'),10)]},'comida',10]]],
['Segredos subterrâneos','Caio',{cristal:8,curativo:6},'Então eles sabiam do risco. Guarde esses papéis: ninguém deve repetir isso.',[
['A informação','Sei de um bunker antigo. Me tire do aperto e eu conto.',function(){return[ajudou(3)]}],
['Preparativos','Lá embaixo é escuro e tem coisa viva. Não desça de mãos vazias.',function(){return[g('Tocha',count('tocha'),1),g('Curativos',count('curativo'),3)]}],
['A entrada','Procure um vilarejo destruído. A escotilha fica entre os escombros.',function(){return[g('Encontrar um vilarejo',P.villages.some(function(v){return v[2]}),1),g('Descer ao bunker',P.cv&&(P.cv.k===3||P.cv.k===4),1)]}],
['O que aconteceu','Ligue a energia, ache a chave e abra o cofre.',function(){return[g('Abrir o cofre do bunker',S().cofre,1)]}],
['Os registros','Leia o que deixaram para trás: cada sala conta um pedaço.',function(){return[g('Registros encontrados',Object.keys(S().docs||{}).length,3)]}]]],
['Uma comunidade em construção','Todos',{ferro:20,pedra:60,madeira:80,espada:1},'Isto já não é um acampamento. É um lar, e foi você que começou.',[
['Abrigos','Cada um precisa de um teto. Três casas completas com cama.',function(){return[g('Casas completas com cama',casas().filter(function(h){return tem(h,BED)}).length,3)]}],
['Mantimentos','Guardar e produzir: é isso que nos leva até a primavera.',function(){return[g('Baús',objs(BAU),3),g('Canteiros',canteiros(),8),g('Cozinha (fogueira ou fogão)',objs(['fogueira','fogao']),1)]}],
['Muros firmes','Madeira apodrece. Vamos reforçar com pedra.',function(){return[g('Paredes de pedra',objs(['paredep']),12)]}],
['O assentamento','Chame os outros. Há lugar para eles agora.',function(){return[g('Moradores na base',moradores(),3)]}]]]];
function atual(){var c=C[S().c];return c&&c[4][S().e]}
function feito(o){return o.every(function(x){return x[1]>=x[2]})}
function premio(r){return Object.keys(r).map(function(k){return r[k]+' '+IT[k]}).join(', ')}
function avancar(){var s=S(),c=C[s.c],info;s.e++;
if(s.e>=c[4].length){for(var k in c[2])P.over[k]=(P.over[k]||0)+c[2][k];s.c++;s.e=0;info='“'+c[3]+'”\n\nRecompensa: '+premio(c[2])+(C[s.c]?'\n\nPróximo capítulo: '+C[s.c][0]:'\n\nCampanha concluída!')}
else info='“'+c[4][s.e][1]+'”';
beep(880,.5);saveGame();say(c[1]+' · '+c[0],info,[])}
var t=0,chk=checkQuests;checkQuests=function(dt){chk(dt);if((t-=dt)>0||P.hp<=0)return;t=.5;var s=S();
if(P.cv){if((P.cv.k===3||P.cv.k===4)&&!UI){var a=Object.keys(W.o).map(function(k){return W.o[k]});var on=a.some(function(o){return o.t==='gerador'&&o.open}),cof=a.some(function(o){return o.t==='cofre'&&o.open});if(cof)s.cofre=1;if(on&&!s.docs[0])doc(0);else if(on&&!a.some(function(o){return o.t==='rachada'})&&!s.docs[1])doc(1);else if(cof)doc(2)}}
var e=atual();if(e&&(!P.mis||P.mis.on==='m')&&!e[3]&&!UI&&feito(e[2]()))avancar()};
function painel(){var s=S(),c=C[s.c],e=atual(),l=[{label:'Voltar',fn:pauseMenu}];
var txt=C.map(function(x,i){return(i<s.c?'✔ ':i===s.c?'▶ ':'• ')+(i+1)+'. '+x[0]}).join('\n');
if(e){var o=e[2]();txt+='\n \n'+e[0]+' (etapa '+(s.e+1)+'/'+c[4].length+')\n'+c[1]+': “'+e[1]+'”\n'+o.map(function(x){return(x[1]>=x[2]?'[Concluído] ':x[1]?'[Em andamento] ':'[Pendente] ')+x[0]+' '+x[1]+'/'+x[2]}).join('\n')+'\nRecompensa do capítulo: '+premio(c[2]);
if(e[3]&&feito(o))l.unshift({label:'Entregar '+e[4]+' '+IT[e[3]],fn:function(){if(atual()!==e||count(e[3])<e[4])return;take(e[3],e[4]);close_();avancar()}})}
open_('Campanha',l,txt,1,pauseMenu)}
var mg=migrate;migrate=function(){mg();S()};
var pm=pauseMenu;pauseMenu=function(){pm();UI.items.splice(1,0,{label:'Campanha',fn:painel})};
window.CAMP={objs:objs,canteiros:canteiros,C:C,S:S,atual:atual,painel:painel,premio:premio,g:g,casas:casas,tem:tem,DOC:DOC};
})();
