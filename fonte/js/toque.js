/* ===== ETAPA 12: toque direto na mochila, baú e Oficina ===== */
(function(){
document.getElementById('c').addEventListener('pointerdown',function(e){var S=UI;if(!S||!S.draw||!S.key)return;
var r=this.getBoundingClientRect(),s=Math.min(r.width/1920,r.height/1080),x=(e.clientX-r.left-(r.width-1920*s)/2)/s,y=(e.clientY-r.top-(r.height-1080*s)/2)/s;
function em(a,b,w,h){return x>=a&&x<a+w&&y>=b&&y<b+h}
if(S.els){var v=S.els.filter(function(a){return em(a.x,a.y,a.w,a.h)}).pop();if(v){S.f=v.id;S.key('a')}return}
if(S.tab===undefined)return;
if(y>=166&&y<262){var t=Math.floor((x-190)/abaW());if(S.ehMochila(t))return S.mochila();if(t>=0&&t<TABS.length+1){S.tab=t;S.i=0;S.top=false}return}
if(em(1095,290,60,60)||em(1095,830,60,60)){S.key(y<500?'up':'down');return}
if(S.ehMochila(S.tab))return S.mochila();if(S.tab&&TABS[S.tab-1][0]==='Tipo de casa'){if(em(190,850,930,70)){S.key(x<660?'left':'right');return}var c=Math.floor((x-205)/303);if(y>=300&&y<840&&c>=0&&c<3&&c+(S.c0||0)<TABS[S.tab-1][1].length){S.i=c+(S.c0||0);S.top=false;return}}
else if(em(205,290,910,600)){var n=(Math.floor((y-290)/200)+(S.pri||0))*5+Math.floor((x-205)/182),l=S.tab?TABS[S.tab-1][1]:REC;if(n<l.length){S.i=n;S.top=false}return}
if(em(1140,880,600,100)){S.top=false;S.key('a')}});
})();
