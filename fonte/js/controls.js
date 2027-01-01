var relT={},held={},running=false,lastTap={};
try{['ColorF0Red','ColorF1Green','ColorF2Yellow','ColorF3Blue','ChannelUp','ChannelDown','MediaPlayPause','MediaFastForward'].forEach(k=>tizen.tvinputdevice.registerKey(k))}catch(e){}
var MAP={37:'left',38:'up',39:'right',40:'down',13:'a',32:'a',403:'b',90:'b',404:'x',88:'x',405:'y',73:'y',427:'rb',69:'rb',428:'lb',81:'lb',10252:'start',80:'start',406:'select',77:'select',10009:'back',27:'back',8:'back',417:'run',48:'run'};
function press(k){audio();
if(k==='left'||k==='right'||k==='up'||k==='down'){var n=Date.now();if(n-(lastTap[k]||0)<300)running=true;held[k]=true}
if(k==='run'){running=!running;return}
if(SL)return;if(k==='b'&&(UI||mapOpen||placing)){if(!UI&&!mapOpen){placing=null;toast('Construção encerrada');return}k='back'}if(UI&&UI.key){UI.key(k);return}if(UI){var c=UI.cols,l=UI.items.length;
if(k==='left')UI.i--;if(k==='right')UI.i++;if(k==='up')UI.i-=c;if(k==='down')UI.i+=c;UI.i=(UI.i+l)%l;for(var z=0;z<l&&UI.items[UI.i].vazio;z++)UI.i=(UI.i+(k==='left'?-1:k==='up'?-c:k==='down'?c:1)+l)%l;
if(k==='a'){beep(440,.05);var ei=UI.items[UI.i];if(ei.fn)ei.fn()}
else if(k==='back'||(k==='y'&&G.playing)||(k==='start'&&G.playing))UI.back();return}
if(mapOpen){if(k==='back'||k==='select'||k==='a')mapOpen=false;return}
if(k==='a')placing?place():interact();
if(k==='b')attack();if(k==='x')useSlot(P.hot);if(k==='y')invMenu();
if(k==='rb')P.hot=(P.hot+1)%6;if(k==='lb')P.hot=(P.hot+5)%6;
if(k==='select')mapOpen=true;
if(k==='back'&&placing){placing=null;return}
if(k==='back'||k==='start')pauseMenu()}
function release(k){if(held[k]){held[k]=false;lastTap[k]=Date.now();if(!held.left&&!held.right&&!held.up&&!held.down)running=!!held.shift}}
addEventListener('keydown',e=>{if(e.keyCode===16){running=held.shift=true;return}var k=MAP[e.keyCode];if(k&&relT[k]){clearTimeout(relT[k]);relT[k]=0;e.preventDefault();return}if(k){e.preventDefault();if(!e.repeat&&!held[k])press(k)}});
addEventListener('keyup',e=>{if(e.keyCode===16){running=held.shift=false;return}var k=MAP[e.keyCode];if(k){clearTimeout(relT[k]);relT[k]=setTimeout(function(){relT[k]=0;release(k)},70)}});
addEventListener('blur',()=>{held={};running=false});
var PAD={0:'a',1:'b',2:'x',3:'y',4:'lb',5:'rb',7:'start',8:'select',9:'start',12:'up',13:'down',14:'left',15:'right'},padPrev={};
function pollPad(){var all=[],g=null;try{all=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}for(var n=0;n<all.length;n++)if(all[n]){g=all[n];break}if(!g)return;var ax=g.axes[0]||0,ay=g.axes[1]||0,st={12:ay<-.5,13:ay>.5,14:ax<-.5,15:ax>.5};for(var i in PAD){var v=!!(g.buttons[i]&&g.buttons[i].pressed)||!!st[i];if(v!==!!padPrev[i]){padPrev[i]=v;if(i<12){v?press(PAD[i]):release(PAD[i])}else{var k=PAD[i];if(v){if(relT[k]){clearTimeout(relT[k]);relT[k]=0}else press(k)}else relT[k]=setTimeout(function(k){relT[k]=0;release(k)},70,k)}}}}
