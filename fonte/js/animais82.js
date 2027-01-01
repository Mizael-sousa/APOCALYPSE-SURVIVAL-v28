/* v82: sprites dos animais (parado 6 quadros, andando 8). Carregar por último. */
(function(){
/* largura e altura do quadro, lado para onde o desenho olha, escala, parado, andando */
var D={vaca:[58,50,1,1.667,'sprites/animais82/cow_idle.png','sprites/animais82/cow_walk.png'],
porco:[50,41,1,1.394,'sprites/animais82/pig_idle.png','sprites/animais82/pig_walk.png'],
ovelha:[48,44,1,1.444,'sprites/animais82/sheep_idle.png','sprites/animais82/sheep_walk.png'],
cabra:[51,58,1,1.16,'sprites/animais82/goat_idle.png','sprites/animais82/goat_walk.png'],
boi:[60,54,1,1.652,'sprites/animais82/highland_idle.png','sprites/animais82/highland_walk.png']};/* urso, javali e veado: bichos89.js */
function img(u){var i=new Image();i.src=u;return i}
for(var k in D){D[k][4]=img(D[k][4]);D[k][5]=img(D[k][5])}
/* espécies novas: [nome, semente, velocidade, tamanho, comida, qtd, tempo, som] */
AK.cabra=['Cabra',8,45,58,null,0,0,600];AK.urso=['Urso',9,38,84,null,0,0,110];AK.javali=['Javali',10,60,54,null,0,0,180];
window.FOLHAS82=D;
var fase=new WeakMap(),seq=0;
var da=drawAnimal;drawAnimal=function(a){var s=D[a.k],im=s&&s[a.mv?5:4];
if(!s||!im.complete||!im.width)return da(a);
var w=s[0],h=s[1],e=s[3],n=a.mv?8:6,ph=fase.get(a);
if(ph===undefined){ph=(seq+=5)%24;fase.set(a,ph)}
var f=(Math.floor(clock*(a.mv?(a.vel>60?13:9):5))+ph)%n,dw=w*e,dh=h*e,pes=(h-4)*e;
shadow(a.x,a.y+18,(w-8)*e*.36);
X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(a.x),Math.round(a.y+20));
if((a.d<0?-1:1)!==s[2])X.scale(-1,1);
X.drawImage(im,f*w,0,w,h,-dw/2,-pes,dw,dh);X.restore();
if(a.p&&G.time>=a.p)text('!',a.x,a.y+20-pes-6,32,'#ffd23f','center')};
/* perseguição de urso, javali e veado: animais88.js */
window.nascer=function(){};/* onde e quando cada espécie nasce: fauna86.js */

})();
