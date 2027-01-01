/* v81: três plantações novas, receitas no fogão e sons de porta e móveis */
(function(){
/* id, nome, minutos, ritmo por estação, comida */
var NV=[['abobora','Abóbora',2880,[.8,1,1.3,0],3],
['alface','Alface',1440,[1.3,.7,1,.4],2],
['morango','Morango',2160,[1.3,1,.6,0],2]];
NV.forEach(function(v){CROPS.push(v);var s='s_'+v[0];IT[s]='Semente: '+v[1];CAT[s]=1;DESC[s]='Plante em um canteiro ou estufa.';
IT[v[0]]=v[1];CAT[v[0]]=2;DESC[v[0]]='Ingrediente. Cozinhe no fogão.'});
/* sementes: brinde em jogo novo ou salvo, e nos arbustos */
var mg=migrate;migrate=function(){mg();if(P.v81)return;P.v81=1;P.over=P.over||{};NV.forEach(function(v){P.over['s_'+v[0]]=(P.over['s_'+v[0]]||0)+2})};
var REC=[['Sopa de abóbora',{abobora:1,agua:1},45,25,10],['Salada',{alface:1,comida:1},30,15,20],['Doce de morango',{morango:2},20,5,45],['Torta de abóbora',{abobora:1,comida:2},65,0,25]];
var ids=['sopaabo','salada','doce','torta'];/* 'sopa' já é a Sopa do cozinheiro, de v62.js */
var FOTO=new Image();FOTO.src='sprites/novo/comidas88.png';
REC.forEach(function(r,k){var id=ids[k];IT[id]=r[0];CAT[id]=2;DESC[id]='Recupera '+r[2]+' de fome, '+r[3]+' de sede e '+r[4]+' de energia.'});
var i2=icon;icon=function(id,x,y,s){var k=ids.indexOf(id);if(k<0)return i2(id,x,y,s);if((k===0||k===3)&&FOTO.width){var sm=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(FOTO,k?52:0,0,52,52,x,y,s,s);X.imageSmoothingEnabled=sm;return}var u=s/16;box(x+2*u,y+8*u,12*u,6*u,'#24160f');box(x+3*u,y+9*u,10*u,4*u,'#d9d2c5');box(x+4*u,y+6*u,8*u,3*u,['#e07b22','#5fae3c','#d93a55','#d8742a'][k])};
var us=useSlot;useSlot=function(i){var s=P.inv[i],k=s?ids.indexOf(s.id):-1;if(k<0)return us(i);var r=REC[k];P.food=Math.min(100,P.food+r[2]);P.water=Math.min(100,P.water+r[3]);P.en=Math.min(100,P.en+r[4]);take(s.id,1);toast('Comeu: '+r[0]);beep(520,.1)};
function fazer(k){var r=REC[k];for(var a in r[1])if(count(a)<r[1][a])return toast('Falta: '+IT[a]);if(!give(ids[k],1))return;for(a in r[1])take(a,r[1][a]);toast(r[0]+': pronto');som('fogao')}
/* sons */
var SOM={porta:[[140,.25,'sawtooth'],[95,.3,'sawtooth'],[60,.12,'square']],cama:[[196,.3,'sine'],[147,.4,'sine']],cama2:[[196,.3,'sine'],[147,.4,'sine']],
bau:[[110,.08,'square'],[330,.15,'triangle']],baug:[[90,.1,'square'],[260,.2,'triangle']],armario:[[170,.15,'sawtooth'],[120,.08,'square']],bancada:[[800,.05,'square'],[500,.05,'square'],[800,.05,'square']],fogao:[[1200,.05,'sawtooth'],[1500,.05,'sawtooth'],[1100,.12,'sawtooth']]};
function som(t){(SOM[t]||[]).forEach(function(n,i){setTimeout(function(){beep(n[0],n[1],n[2],.08)},i*110)})}
var en=enter;enter=function(k){en(k);if(k>=100)som('porta')};
var lv=leave;leave=function(){var casa=P.cv&&P.cv.k>=100;lv();if(casa)som('porta')};
var it=interact;interact=function(){var o=P.cv&&P.cv.k>=100&&!placing&&W.o[mira()];it();if(!o)return;som(o.t);
if(o.t==='fogao'&&UI)Array.prototype.unshift.apply(UI.items,REC.map(function(r,k){return{label:r[0]+' ('+Object.keys(r[1]).map(function(a){return r[1][a]+' '+IT[a]}).join(', ')+')',fn:function(){close_();fazer(k)}}}))};
var bi=interact;interact=function(){var i=front(),b=!P.cv&&W.o[i]&&W.o[i].t==='arbusto';bi();if(b&&!W.o[i]&&Math.random()<.25){var id='s_'+NV[Math.random()*3|0][0];if(give(id,1))toast('Encontrou '+IT[id])}};
})();
