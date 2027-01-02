(function(){
var K=CAMP,g=K.g;
function M(){var m=P.mis||(P.mis={on:'m',pilha:[],e:{},ok:{}});return m}
function casa(f){return K.casas().some(f)?1:0}
function n(h,t){return h.o.filter(function(x){return t.indexOf(x)>=0}).length}
var ARM=['bau','baug','armario'],CAMA=['cama','cama2'];
function obj(l,f,m){return function(){return[g(l,f(),m||1)]}}
function ir(r){return obj('Explorar: '+r,function(){return!P.cv&&region(P.x/T,P.y/T)===r})}
function dar(t,l,id,q){return[t,l,function(){return[g(IT[id],count(id),q)]},id,q]}
function et(t,l,f){return[t,l,f]}
var oficina=obj('Oficina: casa completa com bancada e baú',function(){return casa(function(h){return h.m==='oficina_e'||n(h,['bancada'])&&n(h,ARM)})});
var deposito=obj('Depósito: casa completa com 3 baús ou armários',function(){return casa(function(h){return h.m==='deposito_e'||n(h,ARM)>=3})});
var bunker=obj('Bunker: construção Bunker com cama e baú',function(){return casa(function(h){return(h.m==='bunker_e'||h.m==='bunkercasa')&&n(h,CAMA)&&n(h,ARM)})});
var abrigo=obj('Casa completa com cama, mesa e luminária',function(){return casa(function(h){return n(h,CAMA)&&n(h,['mesa'])&&n(h,['luminaria'])})});
/* título, quem, convite, recompensa, despedida, etapas */
var Q=[
['O cozinheiro',1,'Meu cozinheiro adoeceu e tem gente com fome. Faz um bom negócio pra nós dois, que tal?',{s_batata:6,s_cenoura:6},'Sopa quente! Isso vale mais que ouro, e olha que eu entendo de preço.',[dar('Despensa','Começa pela água. Sem água não tem caldo.','agua',3),et('Fogo aceso','Agora preciso de um lugar pra cozinhar.',obj('Fogueira ou fogão',function(){return Math.min(1,K.objs(['fogueira','fogao']))})),dar('O jantar','Traz os ingredientes e eu sirvo a turma.','comida',8)]],
['O mecânico',5,'A bomba d’água emperrou. Sei consertar, mas não sei buscar. Você busca.',{ferro:12},'Escuta esse barulho. Máquina viva. Bom trabalho.',[et('Ferro-velho','Tinha uma caminhonete lá no acampamento, a leste.',ir('Acampamento')),dar('Peças','Ferro. Do bom.','ferro',5),dar('Calibragem','Cristal no lugar do fusível. Improviso.','cristal',1)]],
['Vozes do passado',3,'Minha irmã, Lia, sumiu na primeira noite da névoa. Você me ajuda a procurar?',{curativo:5,cristal:3},'Ela saiu viva. Pela primeira vez eu tenho por onde começar.',[et('A casa dela','Ela morava nas casas abandonadas.',ir('Casas abandonadas')),et('A pista','Um bilhete na porta: “fui com o grupo para o lago”.',ir('Lago')),et('O rastro','No lago há cinzas e uma fita azul. Ela seguiu para as ruínas.',ir('Ruínas')),dar('Luz para o caminho','Vou atrás dela quando der. Me arranja tochas?','tocha',2)]],
['Uma oficina para sobreviver',5,'Ferramenta no chão enferruja. Quero uma oficina de verdade.',{ferro:8,madeira:30},'Bancada firme, porta que fecha. Agora dá pra trabalhar.',[dar('Material','Madeira primeiro.','madeira',20),et('A oficina','Casa completa com bancada e baú dentro.',oficina)]],
['Estoque de emergência',1,'Comerciante sem estoque é só um sujeito falante. Preciso de um depósito!',{comida:15,agua:8},'Tudo contado e guardado. Inverno, pode vir.',[et('O depósito','Uma casa completa com três baús ou armários.',deposito),dar('Mantimentos','Agora enche as prateleiras.','comida',10),dar('Remédios','E um pouco de cuidado médico.','curativo',2)]],
['Um teto seguro',2,'Os feridos precisam de um lugar limpo e claro. Pode me ajudar, com calma?',{curativo:10},'Eles finalmente dormiram. Obrigada por cuidar junto comigo.',[dar('Bandagens','Antes de tudo, curativos.','curativo',2),et('O abrigo','Cama para deitar, mesa para os remédios, luz para eu enxergar.',abrigo),et('Ronda','Veja se o lago está seguro para buscar água.',ir('Lago'))]],
['O gerador',4,'Há uma estação parada no acampamento. Com energia eu escuto muito mais longe.',{cristal:6,ferro:6},'Ligou! E captei outra voz. Ainda há gente por aí.',[et('Inspeção','Vá ver a estação.',ir('Acampamento')),dar('Bobinas','Preciso de ferro para as bobinas.','ferro',6),dar('Núcleo','E cristais para o núcleo.','cristal',3)]],
['A estrada abandonada',3,'Larguei meus mapas na estrada, perto das ruínas. Sem eles ando às cegas.',{colete:1},'Meus mapas! Toma meu colete, você anda mais por aí do que eu.',[et('A estrada','Siga para as ruínas, a leste.',ir('Ruínas')),et('O desvio','Só há pegadas. Alguém levou a mochila para as montanhas.',ir('Montanhas')),dar('Sinalização','Vamos marcar o caminho de volta.','tocha',3)]],
['O pequeno assentamento',0,'Semente sozinha não vinga. Gente também não. Vamos juntar esse povo.',{s_trigo:10,pedra:40},'Olha só: casa, fogo e vizinho. Criou raiz.',[et('Tetos','Duas casas completas com cama.',obj('Casas com cama',function(){return K.casas().filter(function(h){return n(h,CAMA)}).length},2)),et('Armazém','Um depósito para todos.',deposito),et('A horta','Seis canteiros para alimentar o grupo.',obj('Canteiros',function(){return K.canteiros()},6))]],
['O último pedido',5,'Eu ajudei a selar o laboratório. Deixei um colega lá embaixo. Me ajuda a fazer o certo.',{espada:1,cristal:8},'O nome dele era Davi. Agora alguém além de mim vai lembrar.',[et('O laboratório','Volte até lá por mim.',obj('Chegar ao laboratório',function(){return!P.cv&&P.lab&&Math.hypot(P.x/T-P.lab[0],P.y/T-P.lab[1])<6})),et('O refúgio','Construa o abrigo que não construímos para ele: de pedra.',bunker),dar('A vigília','Uma luz em memória.','tocha',1)]]];
function nome(id){return id==='m'?(K.C[K.S().c]||['Campanha concluída'])[0]:Q[id][0]}
function etapa(id){return id==='m'?K.atual():Q[id][5][M().e[id]||0]}
function acompanhar(id){var m=M();if(m.on===id)return;m.pilha=m.pilha.filter(function(x){return x!==id&&x!==m.on});m.pilha.push(m.on);m.on=id;saveGame();toast('Acompanhando: '+nome(id))}
function aceitar(i){var m=M();if(m.e[i]!=null||m.ok[i])return;m.e[i]=0;acompanhar(i);say(PEOPLE[Q[i][1]][0]+' · '+Q[i][0],'“'+Q[i][5][0][1]+'”',[])}
function avancar(){var m=M(),i=m.on,q=Q[i],info;if(i==='m'||m.ok[i])return;m.e[i]++;
if(m.e[i]>=q[5].length){m.ok[i]=1;for(var k in q[3])P.over[k]=(P.over[k]||0)+q[3][k];do{m.on=m.pilha.pop()}while(m.on!=null&&m.ok[m.on]);if(m.on==null)m.on='m';info='“'+q[4]+'”\n\nRecebido: '+K.premio(q[3])+'\nRetomando: '+nome(m.on)}
else info='“'+q[5][m.e[i]][1]+'”';beep(880,.5);saveGame();say(PEOPLE[q[1]][0]+' · '+q[0],info,[])}
function linhas(o){return o.map(function(x){return(x[1]>=x[2]?'[Concluído] ':x[1]?'[Em andamento] ':'[Pendente] ')+x[0]+' '+x[1]+'/'+x[2]}).join('\n')}
function ver(id){if(id==='m')return K.painel();var m=M(),q=Q[id],e=etapa(id),l=[{label:'Voltar',fn:diario}],txt=PEOPLE[q[1]][0]+': “'+q[2]+'”\nRecompensa: '+K.premio(q[3]);
if(m.ok[id])txt+='\n\nConcluída. “'+q[4]+'”';
else if(m.e[id]!=null){var o=e[2]();txt+='\n\n'+e[0]+' (etapa '+(m.e[id]+1)+'/'+q[5].length+')\n“'+e[1]+'”\n'+linhas(o);
if(m.on!==id)l.unshift({label:'Acompanhar esta missão',fn:function(){acompanhar(id);ver(id)}});
else if(e[3]&&count(e[3])>=e[4])l.unshift({label:'Entregar '+e[4]+' '+IT[e[3]],fn:function(){if(etapa(id)!==e||count(e[3])<e[4])return;take(e[3],e[4]);close_();avancar()}})}
else txt+='\n\nFale com '+PEOPLE[q[1]][0]+' para aceitar.';
open_(q[0],l,txt,1,diario)}
function lista(tit,ids,pg){pg=pg||0;var l=ids.slice(pg,pg+5).map(function(id){return{label:nome(id),fn:function(){ver(id)}}});if(ids.length>pg+5)l.push({label:'Mais...',fn:function(){lista(tit,ids,pg+5)}});l.push({label:'Voltar',fn:diario});open_(tit,l,ids.length?'':'Nada aqui por enquanto.',1,diario)}
function diario(){var m=M(),ids=Object.keys(Q).map(Number),sus=ids.filter(function(i){return m.e[i]!=null&&!m.ok[i]&&m.on!==i});if(m.on!=='m'&&K.atual())sus.unshift('m');
function cat(t,a){return{label:t+' ('+a.length+')',fn:function(){lista(t,a)}}}
var l=[{label:'Ativa: '+nome(m.on),fn:function(){ver(m.on)}},cat('Suspensas',sus),cat('Secundárias aceitas',ids.filter(function(i){return m.e[i]!=null&&!m.ok[i]})),cat('Disponíveis',ids.filter(function(i){return m.e[i]==null})),cat('Concluídas',ids.filter(function(i){return m.ok[i]})),{label:'Campanha principal',fn:K.painel}];
var d=Object.keys(K.S().docs);if(d.length)l.push({label:'Documentos ('+d.length+'/3)',fn:function(){open_('Documentos',[{label:'Voltar',fn:diario}],d.map(function(i){return K.DOC[i]}).join('\n\n'),1,diario)}});
l.push({label:'Indicações no mapa: '+(m.gps===false?'desligadas':'ligadas'),fn:function(){m.gps=m.gps===false;saveGame();diario()}});l.push({label:'Voltar',fn:pauseMenu});open_('Diário de missões',l,'',1,pauseMenu)}
var tk=talk;talk=function(i){tk(i);if(!UI)return;var m=M();Q.forEach(function(q,id){if(q[1]!==i||m.ok[id])return;
UI.items.unshift(m.e[id]==null?{label:'! Missão: '+q[0],fn:function(){say(PEOPLE[i][0]+' · '+q[0],'“'+q[2]+'”\nRecompensa: '+K.premio(q[3]),[{label:'Aceitar',fn:function(){aceitar(id)}}])}}:{label:'Sobre: '+q[0],fn:function(){ver(id)}})})};
var t=0,hud='',ck=checkQuests;checkQuests=function(dt){ck(dt);if((t-=dt)>0||P.hp<=0)return;t=.5;var m=M(),e=etapa(m.on);if(!e){hud='';return}
var o=e[2](),f=o.filter(function(x){return x[1]<x[2]})[0];hud=nome(m.on)+': '+(f?f[0]+' '+f[1]+'/'+f[2]:'entregar no Diário');
if(m.on!=='m'&&!UI&&!e[3]&&!f)avancar()};
var dh=drawHUD;drawHUD=function(){dh();if(hud&&!UI&&P.hp>0&&!(window.LEND102&&LEND102.lt()))faixaMissao(hud)};
var mg=migrate;migrate=function(){mg();M();hud=''};
var pm=pauseMenu;pauseMenu=function(){pm();UI.items=UI.items.filter(function(x){return x.label!=='Campanha'});UI.items.splice(1,0,{label:'Diário de missões',fn:diario})};
window.MIS={Q:Q,M:M,aceitar:aceitar,acompanhar:acompanhar,avancar:avancar,etapa:etapa,diario:diario,ver:ver,oficina:oficina,bunker:bunker};
})();
