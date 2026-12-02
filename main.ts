import{mkdirSync as mk,readFileSync as rd,writeFileSync as wr,readdirSync as ls}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const e=c=>({e:c}),q=v=>v&&typeof v==='object'&&v.e,f=x=>isFinite(x)?x:e('#NUM!');
const E0=Date.UTC(1899,11,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(src){const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<src.length&&(m=TK.exec(src)))t.push(m);let i=0;const A=s=>[s.charCodeAt(0)-64,+s.slice(1)],o=v=>t[i]&&t[i][5]===v,b=(n,a)=>()=>{let c=n();while(t[i]&&a.includes(t[i][5]))c=['b',t[i++][5],c,n()];return c},h=()=>{const u=t[i++];if(u[1]||u[2])return['l',u[1]?+u[1]:u[2].slice(1,-1).replaceAll('""','"')];if(u[3]){const[p,k]=u[3].replaceAll('$','').split(':'),a=A(p);if(k===undefined)return['r',a[0],a[1]];const d=A(k);return['g',Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[0],d[0]),Math.max(a[1],d[1])]}if(u[4]){const w=u[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(z());while(o(',')){i++;a.push(z())}}i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}const g=z();i++;return g},u=()=>{let a=o('-')||o('+')?['u',t[i++][5],u()]:h();while(o('%')){i++;a=['p',a]}return a},v=b(u,['^']),w=b(v,['*','/']),s=b(w,['+','-']),c=b(s,['&']),z=b(c,['=','<>','<','>','<=','>=']);return z()}
function W(n,g){if(n[0]==='r')g.push(['g',n[1],n[2],n[1],n[2]]);else if(n[0]==='g')g.push(n);else if(n[0]==='b'){W(n[2],g);W(n[3],g)}else if(n[0]==='u')W(n[2],g);else if(n[0]==='p')W(n[1],g);else if(n[0]==='f')for(const a of n[2])W(a,g)}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(q(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);return m===null?e('#VALUE!'):m[2]?+m[1]/100:+m[1]};
const T=v=>{if(typeof v==='string')return v;if(v===null)return'';if(q(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return ''+Number(v.toPrecision(15))};
const B=v=>{if(typeof v==='boolean')return v;if(q(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:e('#VALUE!')};
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Nl=(v,t)=>v===null?(t===1?'':t?false:0):v;
const Z=(a,b)=>{a=Nl(a,Y(b));b=Nl(b,Y(a));const x=Y(a),y=Y(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}const p=+a,s=+b;return p<s?-1:+(p>s)};
const L=(v,A,t)=>{let f=-1,k=-1;for(const x of A){k++;if(x===null||v===null||q(x)||q(v)||Y(x)!==Y(v))continue;const o=Z(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const H=v=>q(v)?v:Math.trunc(v);
const R=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const Cm={'=':d=>d===0,'<>':d=>d!==0,'<':d=>d<0,'>':d=>d>0,'<=':d=>d<=0,'>=':d=>d>=0};
function wb(tx){
const at=new Map(),fs=[];
for(const ln of tx.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),x={c:rf.charCodeAt(0)-64,r:+rf.slice(1),ref:rf};if(ct[0]==='='){x.a=P(ct.slice(1));x.f=1;fs.push(x)}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;at.set(x.r*32+x.c,x)}
for(const x of fs){const g=[];W(x.a,g);const o=new Set();for(const k of g)for(const y of fs)if(y.c>=k[1]&&y.c<=k[3]&&y.r>=k[2]&&y.r<=k[4])o.add(y);x.d=o}
const ci=new Set(),rc=(x,t,n)=>{for(const y of x.d){if(y===t)return 1;if(!n.has(y)){n.add(y);if(rc(y,t,n))return 1}}return 0};
for(const x of fs)if(rc(x,x,new Set([x])))ci.add(x);
const vl=(c,r)=>{const x=at.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(ci.has(x))return e('#CIRC!');if(x.v===undefined){x.v=Ev(x.a);if(x.v===null)x.v=0}return x.v};
const cf=k=>{const o=[];for(let r=k[2];r<=k[4];r++)for(let c=k[1];c<=k[3];c++)o.push(vl(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const k=R(n);if(k!==null){const vs=cf(k),er=vs.find(q);if(er)return er;for(const v of vs)if(typeof v==='number')o.push(v)}else{const v=N(Ev(n));if(q(v))return v;o.push(v)}}return o};
function Ev(n){switch(n[0]){case 'l':return n[1];case 'r':return vl(n[1],n[2]);case 'g':return e('#VALUE!');case 'n':return e('#NAME?');case 'u':{const v=Ev(n[2]);if(n[1]==='+')return v;const x=N(v);return q(x)?x:-x||0}case 'p':{const x=N(Ev(n[1]));return q(x)?x:x/100}case 'f':return Object.hasOwn(Fn,n[1])?Fn[n[1]](n[2]):e('#NAME?');case 'b':return Bn(n[1],Ev(n[2]),Ev(n[3]))}}
function Bn(o,a,b){if(o==='&'){const s=T(a);if(q(s))return s;const t=T(b);return q(t)?t:s+t}if(o in Cm){if(q(a))return a;if(q(b))return b;return Cm[o](Z(a,b))}const x=N(a);if(q(x))return x;const y=N(b);if(q(y))return y;if(o==='+')return f(x+y);if(o==='-')return f(x-y);if(o==='*')return f(x*y);if(o==='/')return y===0?e('#DIV/0!'):f(x/y);if(x===0)return y<0?e('#DIV/0!'):y===0?e('#NUM!'):0;const p=x**y;return p!==p?e('#NUM!'):f(p)}
const Sd=(a,l)=>{if(a.length<1||a.length>2)return e('#VALUE!');const t=T(Ev(a[0]));if(q(t))return t;const n=a.length===2?H(N(Ev(a[1]))):1;if(q(n))return n;if(n<0)return e('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Pt=(a,k)=>{if(a.length!==1)return e('#VALUE!');let n=N(Ev(a[0]));if(q(n))return n;n=F(n);if(n<61||n>2958465)return e('#NUM!');const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sm=a=>{let s=0;for(const n of a)s+=n;return s};
const W2=fn=>a=>{const x=nm(a);return q(x)?x:fn(x)};
const Fn={
SUM:W2(x=>f(sm(x))),
AVERAGE:W2(x=>x.length?f(sm(x)/x.length):e('#DIV/0!')),
MIN:W2(x=>{let m=x.length?x[0]:0;for(const n of x)if(n<m)m=n;return m}),
MAX:W2(x=>{let m=x.length?x[0]:0;for(const n of x)if(n>m)m=n;return m}),
COUNT(a){let n=0;for(const x of a){const k=R(x);if(k!==null){for(const v of cf(k))if(typeof v==='number')n++;continue}const v=Ev(x);if(v!==null&&!q(v)&&(typeof v!=='string'||!q(N(v))))n++}return n},
IF(a){if(a.length<2||a.length>3)return e('#VALUE!');const c=B(Ev(a[0]));if(q(c))return c;if(c)return Ev(a[1]);return a.length===3?Ev(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return e('#VALUE!');const v=Ev(a[0]);if(q(v))return v;if(v===null)return e('#N/A');const k=R(a[1]);if(k===null)return e('#VALUE!');const c=H(N(Ev(a[2])));if(q(c))return c;const ap=a.length===4?B(Ev(a[3])):true;if(q(ap))return ap;if(c<1)return e('#VALUE!');if(c>k[3]-k[1]+1)return e('#REF!');const i=L(v,cf(['g',k[1],k[2],k[1],k[4]]),ap?1:0);if(i<0)return e('#N/A');return vl(k[1]+c-1,k[2]+i)},
INDEX(a){if(a.length<2||a.length>3)return e('#VALUE!');const k=R(a[0]);if(k===null)return e('#VALUE!');let r=H(N(Ev(a[1])));if(q(r))return r;let c=1;if(a.length===3){c=H(N(Ev(a[2])));if(q(c))return c}else if(k[2]===k[4]&&k[3]>k[1]){c=r;r=1}if(r<1||c<1)return e('#VALUE!');if(r>k[4]-k[2]+1||c>k[3]-k[1]+1)return e('#REF!');return vl(k[1]+c-1,k[2]+r-1)},
MATCH(a){if(a.length<2||a.length>3)return e('#VALUE!');const v=Ev(a[0]);if(q(v))return v;if(v===null)return e('#N/A');const k=R(a[1]);if(k===null)return e('#VALUE!');let t=1;if(a.length===3){t=H(N(Ev(a[2])));if(q(t))return t;t=Math.sign(t)}if(k[2]!==k[4]&&k[1]!==k[3])return e('#N/A');const i=L(v,cf(k),t);return i<0?e('#N/A'):i+1},
CONCAT(a){let s='';for(const n of a){const k=R(n);for(const v of k!==null?cf(k):[Ev(n)]){const t=T(v);if(q(t))return t;s+=t}}return s},
LEFT(a){return Sd(a,true)},
RIGHT(a){return Sd(a,false)},
LEN(a){if(a.length!==1)return e('#VALUE!');const t=T(Ev(a[0]));return q(t)?t:t.length},
DATE(a){if(a.length!==3)return e('#VALUE!');const p=[];for(const n of a){const x=H(N(Ev(n)));if(q(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return e('#NUM!');const s=(Date.UTC(y,m-1,d)-E0)/864e5;if(s<61||s>2958465)return e('#NUM!');return s},
YEAR(a){return Pt(a,0)},
MONTH(a){return Pt(a,1)},
DAY(a){return Pt(a,2)}};
const Fm=v=>q(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
const o=fs.map(x=>x.ref+'\t'+Fm(vl(x.c,x.r)));
return o.length?o.join('\n')+'\n':'';
}
for(const id of ls(I)){mk(O+'/'+id,{recursive:true});wr(O+'/'+id+'/values.txt',wb(rd(I+'/'+id+'/workbook.txt','utf8')))}
