/* v47: conforto de cada casa (recupera vida enquanto está dentro) */
(function(){
var C=window.CONF101={cabana:12,casinha:20,casapedra:30,reforcada:40,casagrande:60,refugio:25,bunkercasa:80,casa_palha:12,casa_madeira:22,moradia:22,casa_pedra:35,loja_vila:0,oficina_e:12,deposito_e:12,bunker_e:50,melhorada:40,comunitario:25,tora101:24,chale101:32,tijolo101:45,casarao101:60};
var up=updatePlayer;updatePlayer=function(dt){up(dt);if(P.cv&&P.cv.k>=100&&P.hp>0&&P.hp<100)P.hp=Math.min(100,P.hp+(C[P.casas[P.cv.k-100].m]||0)*dt/60+(window.LAR101?LAR101.conforto()*dt/60:0))};
var inf=window.INFO;window.INFO=function(k){return inf(k)+(C[k]?' Conforto: +'+C[k]+' de vida por minuto.':'')};
})();

