/* ===== ETAPA 6: madeira processada ===== */
(function(){
IT.tabua='Madeira processada';CAT.tabua=1;DESC.tabua='Tábuas serradas para móveis e casas melhores.';
REC.push(['tabua',{madeira:2}]);
var ic=icon;icon=function(id,x,y,s){if(id!=='tabua')return ic(id,x,y,s);var u=s/16;
[3,7,11].forEach(function(r){box(x+u,y+r*u,14*u,4*u,'#24160f');box(x+2*u,y+(r+.5)*u,12*u,3*u,'#d59a55');box(x+2*u,y+(r+.5)*u,12*u,u,'#f0c27e');box(x+11*u,y+(r+2)*u,2*u,u,'#8a5a2c')})};
/* cada tábua substitui 2 madeiras: o custo total em troncos não muda */
var T={mesa:2,armario:3,prateleira:2,cama2:4,baug:6,reforcada:6,casagrande:15};
for(var k in T){var c=BUILD[k]&&BUILD[k][1];if(!c)continue;c.madeira-=T[k]*2;c.tabua=T[k];if(c.madeira<=0)delete c.madeira}
})();
