/* ===== OFICINA: receitas + construção numa tela só ===== */
var craftMenu,buildMenu;
(function(){
/* largura de cada aba: cabem todas na tela */window.abaW=function(){return Math.min(228,1596/(TABS.length+2)|0)};
function abas(){return[['Itens',REC.map(function(r){return r[0]})]].concat(TABS,[['Mochila',[]]])}
/* a aba Mochila abre a mochila; fechar volta para a Oficina como estava */
function mochila(S){invMenu();UI.volta=function(){S.top=false;UI=S}}
function custo(t,id){return t?BUILD[id][1]:REC.filter(function(r){return r[0]===id})[0][1]}
function linhas(s,x,y){var l='';String(s||'').split(' ').forEach(function(p){if((l+p).length>42){ink(l,x,y,24,null,'center');y+=30;l=''}l+=p+' '});ink(l,x,y,24,null,'center')}
function abrir(tab){var S={tab:tab,i:0,top:false,back:close_};S.ehMochila=function(t){return t===TABS.length+1};S.mochila=function(){if(S.ehMochila(S.tab)){S.tab=S.ult||0;S.i=0}mochila(S)};
S.draw=function(){composeA();var T_=abas(),l=T_[S.tab][1],bolsa=S.ehMochila(S.tab),id=l[S.i],c=bolsa?0:custo(S.tab,id),item=!S.tab;
box(0,0,1920,1080,'#0008');panelW(130,70,1660,950);panelW(690,30,540,110);ink('Oficina',960,108,52,null,'center');if(window.OF99)OF99.barra(190,112,450);
T_.forEach(function(t,n){var on=n===S.tab,p=abaW(),x=190+n*p;panelW(x,on?166:178,p-10,on?96:84);if(S.top&&on)box(x+20,186,p-50,56,'#ffe96e');texto(t[0],x+(p-10)/2,224,t[0].length>10?25:30,'#4a2410','center',p-30)});
if(bolsa){thumb('bau',880,400,160);ink('Mochila '+P.inv.filter(Boolean).length+'/24',960,640,44,null,'center');return ink('OK: abrir a mochila',960,710,32,'#2f6b1c','center')}
var cartas=!item&&T_[S.tab][0]==='Tipo de casa';if(cartas){S.c0=Math.max(S.i-2,Math.min(S.c0||0,S.i));if(l.length>3){ink('◀',240,895,44,S.c0?'#a8321e':'#c9a070','center');ink((S.i+1)+' de '+l.length,660,892,32,null,'center');ink('▶',1080,895,44,S.c0+3<l.length?'#a8321e':'#c9a070','center')}}if(cartas)l.forEach(function(k,n){if(n<S.c0||n>=S.c0+3)return;var x=205+(n-S.c0)*303,on=n===S.i;box(x,300,291,540,on&&!S.top?'#d8341c':'#a8642a');box(x+7,307,277,526,on?'#fff0bc':'#e3b56a');thumb(k,x+5,330,281);ink(BUILD[k][0],x+145,690,30,null,'center');ink(INFO(k).split('.')[0],x+145,740,26,null,'center');ink(canPay(BUILD[k][1])?'Pode construir':'Faltam materiais',x+145,790,24,canPay(BUILD[k][1])?'#2f6b1c':'#b3261e','center')});
var fil=S.i/5|0,tot=Math.ceil(l.length/5);if(S.pri===undefined||S.i===0)S.pri=0;S.pri=Math.max(fil-2,Math.min(S.pri,fil));/* três fileiras por vez */
if(S.pri>0)ink('▲',1122,330,30,'#a8321e','center');if(S.pri+3<tot)ink('▼',1122,870,30,'#a8321e','center');
if(!cartas)l.forEach(function(k,n){if(n<S.pri*5||n>=S.pri*5+15)return;var x=205+n%5*182,y=290+((n/5|0)-S.pri)*200,on=n===S.i;box(x,y,170,188,on&&!S.top?'#d8341c':'#a8642a');box(x+6,y+6,158,176,on?'#fff0bc':'#e3b56a');var tv=!item&&window.OF99&&OF99.trava(k);X.globalAlpha=canPay(custo(S.tab,k))&&!tv?1:.4;if(item)icon(k,x+33,y+42,104);else thumb(k,x+37,y+22,96);X.globalAlpha=1;if(tv)ink(tv.replace(/.* /,'Nível '),x+85,y+172,24,'#8a2a1a','center')});
panelW(1140,270,600,710);var nome=item?IT[id]:BUILD[id][0];ink(nome,1440,340,nome.length>22?30:38,null,'center');
if(item){icon(id,1368,375,144);linhas(DESC[id],1440,550);ink('Você tem: '+count(id),1440,615,24,null,'center')}else{thumb(id,1368,370,144);if(window.INFO)linhas(INFO(id),1440,565)}
var r=Object.keys(c);ink(r.length?'Materiais':id==='catalogo101'?'Escolha por categoria':id==='demolir'?'Devolve metade dos materiais':'',1190,655,30);
r.forEach(function(m,n){var y=675+n*66,ok=count(m)>=c[m];icon(m,1190,y,52);ink(IT[m],1260,y+36,30);ink(count(m)+' / '+c[m],1690,y+36,32,ok?'#2f6b1c':'#b3261e','right')});
var tr=!item&&window.OF99&&OF99.trava(id);ink(tr||(canPay(c)?(item?'OK: fabricar':id==='catalogo101'?'OK: abrir catálogo':id==='demolir'||id==='mover'?'OK: começar':'OK: posicionar'):'Faltam materiais'),1440,Object.keys(c).length>3?960:940,32,canPay(c)&&!tr?'#2f6b1c':'#b3261e','center');
ink('Setas: escolher   Cima: abas   Voltar: fechar'+(tot>3?'   ('+(fil+1)+'/'+tot+')':''),660,960,26,null,'center')};
function usar(){var id=abas()[S.tab][1][S.i];if(id==='catalogo101')return LAR101.abrir(({'Estruturas':2,'Móveis':3})[TABS[S.tab-1][0]]);var c=custo(S.tab,id);
if(!S.tab){if(MAXD[id]&&owned(id))return toast('Você já tem: repare na mochila');if(!canPay(c))return toast('Faltam materiais');pay(c);if(give(id,1)){P.stats['f_'+id]=1;if(window.OF99)OF99.fez(id);toast('Fabricado: '+IT[id]);beep(800,.2)}else for(var k in c)give(k,c[k]);return}
if(window.OF99&&OF99.trava(id))return toast('Precisa de: '+OF99.trava(id).toLowerCase());if(P.cv&&!(P.cv.k>=100&&window.MOVEL&&MOVEL(id)))return toast(P.cv.k>=100?'Só móveis dentro de casa':window.BIO105&&BIO105.em()?'Só dá para construir no vale':'Não dá para construir na caverna');if(!canPay(c))return toast('Faltam materiais');placing=id;close_();toast('A: colocar   B: cancelar')}
S.key=function(k){var T_=abas(),l=T_[S.tab][1],tabm=function(d){if(!S.ehMochila(S.tab))S.ult=S.tab;S.tab=(S.tab+d+T_.length)%T_.length;S.i=0;if(S.ehMochila(S.tab))S.top=true};
if(k==='back'||k==='y'||k==='start')return close_();if(k==='rb')return tabm(1);if(k==='lb')return tabm(-1);
if(S.ehMochila(S.tab)&&(k==='a'||k==='down'))return S.mochila();if(S.top){if(k==='left')tabm(-1);if(k==='right')tabm(1);if(k==='down'||k==='a')S.top=false;return}
if(k==='left')S.i=(S.i+l.length-1)%l.length;if(k==='right')S.i=(S.i+1)%l.length;if(k==='up'){if(S.i<5)S.top=true;else S.i-=5}if(k==='down'&&T_[S.tab][0]!=='Tipo de casa')S.i=Math.min(l.length-1,S.i+5);
if(k==='a')return usar();beep(360,.04)};
UI=S}
craftMenu=function(){abrir(0)};buildMenu=function(){abrir(1)};
var pm=pauseMenu;pauseMenu=function(){pm();UI.items=UI.items.filter(function(i){return i.label!=='Construir'});UI.items.forEach(function(i){if(i.label==='Receitas')i.label='Construir e Receitas'})};
})();
