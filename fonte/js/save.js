var KEY='apoc_save',CFG={mus:1,sfx:1,part:1};
try{var c=JSON.parse(localStorage.getItem('apoc_cfg'));if(c)CFG=c}catch(e){}
function saveCfg(){try{localStorage.setItem('apoc_cfg',JSON.stringify(CFG))}catch(e){}}
var salvoT=0;/* mostra o selo discreto de jogo salvo */
