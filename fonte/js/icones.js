/* ===== Ícones dos recursos (substituem os quadrados com letra) ===== */
(function(){
var P_={k:'#24160f',g:'#8fbf4a',G:'#4f7f32',b:'#d9c9a3',B:'#a8946c',m:'#9a5b32',M:'#6b3a1e',s:'#aab3bc',S:'#6c747d',r:'#b0603a',
v:'#9fe3f2',V:'#4fa8c4',w:'#ffffff',y:'#e0b83a',Y:'#96761c',c:'#3fae6a',C:'#1f6b42',n:'#22262b'};
var D={
fibra:['................','..k.....k...k...','.kgk...kgk.kgk..','.kgk...kgk.kgk..','..kgk..kgkkgk...','..kgGk.kgkkgk...','...kgk.kgkgGk...','...kgGkkGkgk....','....kgkgGgk.....','....kbbbbbk.....','....kBBBBBk.....','....kgGkgGk.....','...kgk.kg.kk....','...kgk.kGk......','....k...k.......','................'],
tecido:['................','................','...kkkkkkkkk....','..kbbbbbbbbbk...','..kbBbbbbbbbbk..','..kBbbbbbbbbbk..','..kkkkkkkkkkkk..','..kbbbbbbbbbBk..','..kbbbbbbbbbBk..','..kkkkkkkkkkkk..','..kbbbbbbbbbBk..','..kBbbbbbbbbBk..','...kBBBBBBBBk...','....kkkkkkkk....','................','................'],
couro:['................','..kk........kk..','..kmk..kk..kmk..','..kmmkkmmkkmmk..','...kmmmmmmmmk...','....kmmmmmmk....','...kmmMmmmmMk...','...kmmmmmmmMk...','...kmmmmMmmMk...','...kmmmmmmmMk...','....kmMmmmMk....','...kmmmmmmmMk...','..kmmMkkkkMmMk..','..kmkk....kkMk..','..kk........kk..','................'],
sucata:['................','................','.........kkk....','........ksssk...','....kk..kskSk...','...kssk.kskSk...','..kssSSkkssSk...','..ksSk.kksSk....','...kk.kssSk.....','.....ksrSk.kkk..','....ksSSk.kssSk.','...krrsskkssSSk.','..ksssssssrrSSk.','.kSSSrrSSSSSSSk.','.kkkkkkkkkkkkkk.','................'],
vidro:['................','..kkkkkkkkkkkk..','..kvvvvvvvvvVk..','..kvwwvvvvvvVk..','..kvwvvvvvvwVk..','..kvvvvvvvwvVk..','..kvvvvvvwvvVk..','..kvvvvvwvvvVk..','..kvvvvvvvvvVk..','..kvvwvvvvvvVk..','..kvwvvvvvvvVk..','..kvvvvvvvvvVk..','..kVVVVVVVVVVk..','..kkkkkkkkkkkk..','................','................'],
pecas:['................','......kkkk......','..kk..kyyk..kk..','.kyyk.kyyk.kyyk.','.kyyykyyyykyyyk.','..kyyyyyyyyyyk..','...kyyYkkYyyk...','.kkyyYk..kYyykk.','.kyyyyk..kyyyyk.','.kkkyyYkkYyykkk.','...kyyyyyyyyk...','..kyyyyyyyyyyk..','.kyyYkyyyykYyyk.','..kk..kyyk..kk..','......kkkk......','................'],
componentes:['................','...k..k..k..k...','..kykkykkykkyk..','..kkkkkkkkkkkk..','.kkccccccccccyk.','..kccnnnnnccCk..','.kkccnwnnnccCyk.','..kccnnnnnccCk..','.kkccnnnnncccyk.','..kcycccccyccCk..','.kkcccyyycccCyk.','..kCCCCCCCCCCk..','..kkkkkkkkkkkk..','..kykkykkykkyk..','...k..k..k..k...','................'],
armadura:['................','...kk......kk...','..kmmk....kmmk..','..kmmmkkkkmmmk..','..kmmmmMMmmmmk..','..kMkmmmmmmkMk..','...k.kmMMmk.k...','.....kmmmmk.....','....kmmyymmk....','....kmmmmmmk....','....kMMMMMMk....','....kmmmmmMk....','....kmmmmmMk....','.....kkkkkk.....','................','................']};
var C={};for(var id in D){var c=C[id]=document.createElement('canvas');c.width=c.height=16;var g=c.getContext('2d');
D[id].forEach(function(l,y){for(var x=0;x<16;x++){var k=P_[l[x]];if(k){g.fillStyle=k;g.fillRect(x,y,1,1)}}})}
var ic=icon;icon=function(id,x,y,s){if(!C[id])return ic(id,x,y,s);var a=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(C[id],x,y,s,s);X.imageSmoothingEnabled=a};
})();
