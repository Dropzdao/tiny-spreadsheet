import fs from'node:fs'
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output'
const E=c=>({e:c}),VE=E('#VALUE!'),DE=E('#DIV/0!'),RE=E('#REF!'),NE=E('#N/A'),UE=E('#NUM!'),ME=E('#NAME?')
const e=v=>typeof v?.e==='string';
const fl=Math.floor,fin=x=>Number.isFinite(x)?x:UE
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2
function parse(s){const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const t=[...s.matchAll(TOK)];
let i=0;const op=v=>t[i]?.[5]===v;
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const s=x[3].replaceAll('$','').split(':'),p=at(s[0]),q=at(s[1]||s[0]);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),s[1]?0:1]}
if(x[4]){const w=x[4].toUpperCase();
if(op('(')){i++;const a=[];if(!op(')')){a.push(e2(4));while(op(',')){i++;a.push(e2(4))}}i++;return['f',w,a]}
return['l',w==='TRUE'?true:w==='FALSE'?false:ME]}
const y=e2(4);i++;return y};
const u2=()=>{let a=op('-')||op('+')?['n',t[i++][5],u2()]:prim();for(;op('%');i++)a=['p',0,a];return a};
const PL=['^','*/','+-','&','=<><=>=']
const e2=l=>{let a=l?e2(l-1):u2();while(PL[l].includes(t[i]?.[5]))a=['b',t[i++][5],a,l?e2(l-1):u2()];return a};
return e2(4)}
const dy=(y,m,d)=>{y-=m<=2?1:0;const q=fl(y/400),o=y-q*400;return q*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cv=z=>{z+=719468;const q=fl(z/146097),d=z-q*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+q*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1]};
const EP=dy(1899,12,30)
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>{if(rk(v)===0)return v;if(v===null)return 0;if(e(v))return v;if(v===true||v===false)return v?1:0;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):VE};
const T=v=>rk(v)===1?v:v===null?'':e(v)?v:v===true?'TRUE':v===false?'FALSE':v===0?'0':String(+v.toPrecision(15));
const B=v=>{if(v===true||v===false)return v;if(e(v))return v;if(v===null)return false;if(rk(v)===0)return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VE};
const bl=v=>rk(v)===0?0:rk(v)===1?'':false;
function ord(a,b){if(a===null||b===null){if(a===b)return 0;a=a===null?bl(b):a;b=b===null?bl(a):b}
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0}
let cells,gs;
function V(c,r){const x=cells.get(r*32+c);
if(!x)return null;if(!x.f)return x.v;if(x.circ)return E('#CIRC!');
if(x.v===undefined)x.v=ev(x.ast)??0;return x.v}
const Q=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
function G(a){const o=[];
for(const n of a){const q=Q(n);
if(q){for(const v of C(q)){if(e(v))return v;if(rk(v)===0)o.push(v)}}
else{const v=N(ev(n));if(e(v))return v;o.push(v)}}
return o}
function L(v,l,t){let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||e(x)||rk(x)!==rk(v))continue;
const o=ord(x,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break}
return f}
const tn=a=>{const v=N(ev(a));return e(v)?v:Math.trunc(v)};
const ac=(a,l,h)=>a.length>=l&&a.length<=h;
function sd(a,lf){if(!ac(a,1,2))return VE;const t=T(ev(a[0]));if(e(t))return t;
let n=a.length===2?tn(a[1]):1;if(e(n))return n;
if(n<0)return VE;return lf?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(a.length!==1)return VE;let n=N(ev(a[0]));if(e(n))return n;n=fl(n);
if(n<61||n>2958465)return UE;return cv(n+EP)[k]}
const ex=(a,hi)=>{const x=G(a);if(e(x))return x;let m=x.length?x[0]:0;for(const v of x)if(hi?v>m:v<m)m=v;return m};
const F={SUM:a=>{const x=G(a);return e(x)?x:fin(x.reduce((s,v)=>s+v,0))},AVERAGE:a=>{const x=G(a);if(e(x))return x;return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):DE},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);
if(q){for(const v of C(q))if(rk(v)===0)n++}
else{const v=ev(x);if(rk(v)===0)n++;else if(v===true||v===false||(rk(v)===1&&!e(N(v))))n++}}return n},
IF:a=>{if(!ac(a,2,3))return VE;const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!ac(a,3,4))return VE;const v=ev(a[0]);if(e(v))return v;if(v===null)return NE;
const q=Q(a[1]);if(!q)return VE;const col=tn(a[2]);if(e(col))return col;
const ap=a.length===4?B(ev(a[3])):true;if(e(ap))return ap;
if(col<1)return VE;if(col>q[2]-q[0]+1)return RE;
const k=L(v,C([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NE:V(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(!ac(a,2,3))return VE;const q=Q(a[0]);if(!q)return VE;
let r=tn(a[1]);if(e(r))return r;let c=1;
if(a.length===3){c=tn(a[2]);if(e(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RE;
return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ac(a,2,3))return VE;const v=ev(a[0]);if(e(v))return v;if(v===null)return NE;
const q=Q(a[1]);if(!q)return VE;
let t=1;if(a.length===3){t=tn(a[2]);if(e(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return NE;
const k=L(v,C(q),t);return k<0?NE:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);
for(const v of q?C(q):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return VE;const t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!==3)return VE;const p=[];
for(const x of a){const n=tn(x);if(e(n))return n;p.push(n)}
const[y,m,d]=p;if(y<1900||y>9999)return UE;
const mo=y*12+m-1,yy=fl(mo/12),s=dy(yy,mo-yy*12+1,1)+d-1-EP;
return s<61||s>2958465?UE:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){
if(op==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=ord(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(op==='^'){if(!x)return y?y<0?DE:0:UE;const p=Math.pow(x,y);return p!==p?UE:fin(p)}
if(op==='/')return y?fin(x/y):DE;
return fin(op==='+'?x+y:op==='-'?x-y:x*y)}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[5]?V(n[1],n[2]):VE;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:-x||0}
if(k==='p'){const x=N(ev(n[2]));return e(x)?x:x/100}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):ME}
return bn(n[1],ev(n[2]),ev(n[3]))}
const fv=v=>e(v)?v.e:rk(v)===1?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':String(v===0?0:v);
function W(text){cells=new Map();const od=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t');
const x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),ref};
if(s[0]==='='){x.f=1;x.ast=parse(s.slice(1));od.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(x.r*32+x.c,x)}
gs=[...cells.values()].filter(x=>x.f);
const nb=(f,cb)=>{const w=n=>{if(n[0]==='g'){if(n[5]){const g=cells.get(n[2]*32+n[1]);if(g&&g.f)cb(g)}else for(const g of gs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])cb(g)}else for(const a of n[0]==='f'?n[2]:n[0]==='b'?[n[2],n[3]]:[n[2]])if(a)w(a)};w(f.ast)};
for(const f of gs){const sn=[f],st=[];nb(f,y=>st.push(y));
while(st.length){const x=st.pop();if(x===f){f.circ=1;break}if(sn.includes(x))continue;sn.push(x);nb(x,y=>st.push(y))}}
return od.map(x=>x.ref+'\t'+fv(V(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(''+fs.readFileSync(I+'/'+id+'/workbook.txt')))}
