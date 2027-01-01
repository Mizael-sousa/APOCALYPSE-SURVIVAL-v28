var Q=[['Primeiro dia','Explore e junte o básico.',[['Madeira','madeira',10],['Pedra','pedra',8],['Achar fonte de água (OK no rio ou lago)','fonte',1]],['comida',3]],
['Sobrevivência','Prepare-se para a noite.',[['Comida','comida',5],['Água no inventário','agua',3],['Fabricar machado','f_machado',1],['Fabricar tocha','f_tocha',1]],['curativo',2]],
['Primeiro abrigo','Cerque um espaço com paredes e porta.',[['Casa fechada','casa',1],['Porta','c_porta',1],['Cama','c_cama',1],['Fogueira','c_fogueira',1]],['madeira',10]],
['Primeira noite','Entre, feche a porta e durma (após 18:00).',[['Ficar protegido em casa','abrigado',1],['Dormir','sono',1]],['pedra',10]],
['Exploração','Vasculhe o mundo. Ferro está nas rochas das montanhas.',[['Caixas abertas','caixas',3],['Visitar as ruínas','ruinas',1],['Ferro','ferro',3],['Relíquias (diários)','reliquia',2]],['espada',1]]];
var HUNT=['Caçador (secundária)','Derrote criaturas.',[['Criaturas','abates',5]],['curativo',3]],qT=0;
function done(q){return q[2].every(function(o){return(P.stats[o[1]]||0)>=o[2]})}
function reward(q){if(!give(q[3][0],q[3][1]))return false;toast('Missão concluída: '+q[0]+'  +'+q[3][1]+' '+IT[q[3][0]]);beep(880,.5);return true}
function checkQuests(dt){if((qT-=dt)>0)return;qT=.5;if(houses().length)P.stats.casa=1;var cc=window.CASAS?CASAS.completas():[];if(cc.length){P.stats.casa=P.stats.c_porta=1;if(cc.some(function(h){return h.o.some(function(t){return t==='cama'||t==='cama2'})}))P.stats.c_cama=1}if(P.cv&&P.cv.k>=100&&P.q>=3)P.stats.abrigado=1;if(sheltered())P.stats.abrigado=P.q>=3?1:0;if(region(P.x/T,P.y/T)==='Ruínas')P.stats.ruinas=1;
if(Q[P.q]&&done(Q[P.q])&&reward(Q[P.q])){P.q++;saveGame()}if(!P.hunt&&done(HUNT)&&reward(HUNT))P.hunt=1}
function qText(q){return q[0]+': '+q[1]+'\n'+q[2].map(function(o){var v=Math.min(o[2],P.stats[o[1]]||0);return(v>=o[2]?'✔ ':'• ')+o[0]+'  '+v+'/'+o[2]}).join('\n')+'\nRecompensa: '+q[3][1]+' '+IT[q[3][0]]}
function questMenu(){open_('Missões',[{label:'Voltar',fn:pauseMenu}],(Q[P.q]?qText(Q[P.q]):'Campanha concluída!')+'\n \n'+(P.hunt?'✔ Caçador':qText(HUNT))+'\nConcluídas: '+(Q.slice(0,P.q).map(function(q){return q[0]}).join(', ')||'nenhuma'),1,pauseMenu)}
