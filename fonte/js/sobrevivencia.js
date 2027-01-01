/* ===== ETAPA 9: sobrevivência ===== */
(function(){
/* comida quente, só no fogão */
IT.ensopado='Ensopado';CAT.ensopado=2;DESC.ensopado='Recupera 60 de fome, 20 de sede e 30 de energia.';
var ic=icon;icon=function(id,x,y,s){if(id!=='ensopado')return ic(id,x,y,s);var u=s/16;
box(x+2*u,y+7*u,12*u,7*u,'#24160f');box(x+3*u,y+8*u,10*u,5*u,'#8d969e');box(x+3*u,y+7*u,10*u,2*u,'#d8772c');box(x+5*u,y+2*u,u,4*u,'#fff');box(x+9*u,y+u,u,4*u,'#fff')};
var us=useSlot;useSlot=function(i){var s=P.inv[i];if(!s||s.id!=='ensopado')return us(i);
P.food=Math.min(100,P.food+60);P.water=Math.min(100,P.water+20);P.en=Math.min(100,P.en+30);take('ensopado',1);toast('Comeu ensopado');beep(520,.1)};
function cozinhar(){if(count('comida')<2||count('agua')<1)return toast('Precisa de 2 comidas e 1 água');if(!give('ensopado',1))return;take('comida',2);take('agua',1);toast('Ensopado pronto');beep(800,.2)}
var it=interact;interact=function(){var o=P.cv&&P.cv.k>=100&&!placing&&W.o[mira()];if(!o||o.t!=='fogao')return it();
open_('Fogão',[{label:'Cozinhar ensopado (2 comidas, 1 água)',fn:function(){close_();cozinhar()}},{label:'Fabricar',fn:craftMenu},{label:'Fechar',fn:close_}],'',1)};
/* base: dentro de casa gasta metade e descansa mais; avisos de nível baixo */
var baixo={};
var up=updatePlayer;updatePlayer=function(dt){var f=P.food,w=P.water;up(dt);
if(P.cv&&P.cv.k>=100){if(f>P.food)P.food+=(f-P.food)/2;if(w>P.water)P.water+=(w-P.water)/2;P.en=Math.min(100,P.en+3*dt)}
[['food','Você está com fome'],['water','Você está com sede'],['en','Energia baixa: descanse']].forEach(function(a){var v=P[a[0]]<=25;if(v&&!baixo[a[0]])toast(a[1]);baixo[a[0]]=v})};
/* galinha: antes gastava 1 comida e devolvia 1 */
AK.galinha[5]=2;
})();
