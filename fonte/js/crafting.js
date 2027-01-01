var REC=[['machado',{madeira:3,pedra:2}],['picareta',{madeira:3,pedra:3}],['lanca',{madeira:5,pedra:2}],['tocha',{madeira:2,pedra:1}],['curativo',{comida:2,agua:1}],['espada',{ferro:3,madeira:2}]];
function cost(c){return Object.keys(c).map(k=>IT[k]+' '+count(k)+'/'+c[k]).join(', ')}
function canPay(c){return Object.keys(c).every(k=>count(k)>=c[k])}
function pay(c){for(var k in c)take(k,c[k])}
