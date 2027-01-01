/* v49: baú pequeno (10) e baú grande (40) */
(function(){
BUILD.bau[0]='Baú pequeno (10 itens)';BUILD.baug=['Baú grande (40 itens)',{madeira:18,ferro:3}];SOLID.baug=1;USO.baug=0;
TABS.forEach(function(t){if(t[1].indexOf('bau')>=0)t[1].splice(t[1].indexOf('bau')+1,0,'baug')});
var th=thumb;thumb=function(k,x,y,w){if(k!=='baug')return th(k,x,y,w);th('bau',x-w*.14,y-w*.16,w*1.28);box(x+w*.12,y+w*.5,w*.76,w*.07,'#ffd23f')};
var dw=window.drawWall;window.drawWall=function(q){if(q.o.t!=='baug')return dw(q);thumb('baug',q.x,q.oy,64);return true};
var p0=place;place=function(){var o=W.o[front()];if(placing==='demolir'&&o&&o.items&&Object.keys(o.items).length&&!(P.cv&&P.cv.k>=100))return toast('Esvazie antes de remover');p0()};
})();
