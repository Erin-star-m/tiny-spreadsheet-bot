import{mkdirSync as a,readFileSync as b,writeFileSync as c,readdirSync as d}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const J={e:'#VALUE!'},K={e:'#N/A'},U={e:'#NUM!'},D={e:'#DIV/0!'},M={e:'#REF!'},A0={e:'#NAME?'},C0={e:'#CIRC!'},q=v=>v&&typeof v==='object'&&v.e,f=x=>isFinite(x)?x:U,A=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const E0=Date.UTC(1899,11,30)
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function P(src){const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<src.length&&(m=TK.exec(src)))t.push(m);let i=0;const o=v=>t[i]&&t[i][5]===v,b=(n,a)=>()=>{let c=n();while(t[i]&&a.includes(t[i][5]))c=['b',t[i++][5],c,n()];return c},h=()=>{const u=t[i++];if(u[1]||u[2])return['l',u[1]?+u[1]:u[2].slice(1,-1).replaceAll('""','"')];if(u[3]){const[p,k]=u[3].replaceAll('$','').split(':'),a=A(p);if(k===undefined)return['r',a[0],a[1]];const d=A(k);return['g',Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[0],d[0]),Math.max(a[1],d[1])]}if(u[4]){const w=u[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(z());while(o(',')){i++;a.push(z())}}i++;return['f',w,a]}return{TRUE:['l',true],FALSE:['l',false]}[w]||['n',w]}const g=z();i++;return g},u=()=>{let a=o('-')||o('+')?['u',t[i++][5],u()]:h();for(;o('%');i++)a=['p',a];return a},v=b(u,['^']),w=b(v,['*','/']),s=b(w,['+','-']),c=b(s,['&']),z=b(c,['=','<>','<','>','<=','>=']);return z()}
function W(n,g){if(n[0]==='r')g.push(['g',n[1],n[2],n[1],n[2]]);else if(n[0]==='g')g.push(n);else if(n[0]==='b'){W(n[2],g);W(n[3],g)}else if(n[0]==='u')W(n[2],g);else if(n[0]==='p')W(n[1],g);else if(n[0]==='f')for(const a of n[2])W(a,g)}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>{if(v==null||typeof v==='number')return v||0;if(q(v))return v;if(typeof v==='boolean')return+v;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:J}
const T=v=>{if(typeof v==='string'||v===null)return v||'';if(q(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15))}
const B=v=>{if(v===null)return false;if(typeof v==='boolean'||q(v))return v;if(typeof v==='number')return!!v;const u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??J}
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:2
const Nl=(v,t)=>v===null?[0,'',false][t]:v
const Z=(a,b)=>{a=Nl(a,Y(b));b=Nl(b,Y(a));const x=Y(a),y=Y(b);if(x!==y)return(x>y)-(x<y);if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m)}const p=+a,s=+b;return(p>s)-(p<s)}
const L=(v,A,t)=>{let f=-1,k=-1;for(const x of A){k++;if(x===null||v===null||q(x)||q(v)||Y(x)!==Y(v))continue;const o=Z(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f}
const R=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null
const Cm={'=':d=>d===0,'<>':d=>d!==0,'<':d=>d<0,'>':d=>d>0,'<=':d=>d<=0,'>=':d=>d>=0}
function wb(tx){
const at={},fs=[]
for(const ln of tx.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),[c,r]=A(rf),x={c,r,ref:rf};if(ct[0]==='='){x.a=P(ct.slice(1));x.f=1;fs.push(x)}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;at[x.r*32+x.c]=x}
const ci=new Set(),rc=(x,t,n)=>{const g=[];W(x.a,g);for(const k of g)for(const y of fs)if(y.c>=k[1]&&y.c<=k[3]&&y.r>=k[2]&&y.r<=k[4]){if(y===t)return 1;if(!n.has(y)){n.add(y);if(rc(y,t,n))return 1}}return 0}
for(const x of fs)if(rc(x,x,new Set([x])))ci.add(x)
const vl=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(ci.has(x))return C0;x.v??=Ev(x.a)??0;return x.v}
const cf=k=>{const o=[];for(let r=k[2];r<=k[4];r++)for(let c=k[1];c<=k[3];c++)o.push(vl(c,r));return o}
const nm=a=>{const o=[];for(const n of a){const k=R(n);if(k!==null){for(const v of cf(k)){if(q(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(Ev(n));if(q(v))return v;o.push(v)}}return o}
const Z2=n=>{const v=N(Ev(n));return q(v)?v:Math.trunc(v)}
function Ev(n){switch(n[0]){case 'l':return n[1];case 'r':return vl(n[1],n[2]);case 'g':return J;case 'n':return A0;case 'u':{const v=Ev(n[2]);if(n[1]==='+')return v;const x=N(v);return q(x)?x:-x||0}case 'p':{const x=N(Ev(n[1]));return q(x)?x:x/100}case 'f':return Object.hasOwn(Fn,n[1])?Fn[n[1]](n[2]):A0;case 'b':return Bn(n[1],Ev(n[2]),Ev(n[3]))}}
function Bn(o,a,b){if(o==='&'){const s=T(a);if(q(s))return s;const t=T(b);return q(t)?t:s+t}if(o in Cm){if(q(a))return a;if(q(b))return b;return Cm[o](Z(a,b))}const x=N(a);if(q(x))return x;const y=N(b);if(q(y))return y;if(o==='+')return f(x+y);if(o==='-')return f(x-y);if(o==='*')return f(x*y);if(o==='/')return y===0?D:f(x/y);if(x===0)return y<0?D:y===0?U:0;const p=x**y;return p!==p?U:f(p)}
const Sd=(a,l)=>{if(a.length<1||a.length>2)return J;const t=T(Ev(a[0]));if(q(t))return t;const n=a.length===2?Z2(a[1]):1;if(q(n))return n;if(n<0)return J;return l?t.slice(0,n):t.slice(t.length-n)}
const Pt=(a,k)=>{if(a.length!==1)return J;let n=N(Ev(a[0]));if(q(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const sm=a=>a.reduce((s,n)=>s+n,0)
const W2=fn=>a=>{const x=nm(a);return q(x)?x:fn(x)}
const Fn={
SUM:W2(x=>f(sm(x))),
AVERAGE:W2(x=>x.length?f(sm(x)/x.length):D),
MIN:W2(x=>x.reduce((m,n)=>n<m?n:m,x.length?x[0]:0)),
MAX:W2(x=>x.reduce((m,n)=>n>m?n:m,x.length?x[0]:0)),
COUNT(a){let n=0;for(const x of a){const k=R(x);if(k!==null){n+=cf(k).filter(v=>typeof v==='number').length;continue}const v=Ev(x);if(v!==null&&!q(v)&&(typeof v!=='string'||!q(N(v))))n++}return n},
IF(a){if(a.length<2||a.length>3)return J;const c=B(Ev(a[0]));if(q(c))return c;return c?Ev(a[1]):a.length===3?Ev(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return J;let v=Ev(a[0]);if(v===null)v=K;if(q(v))return v;const k=R(a[1]);if(k===null)return J;const c=Z2(a[2]);if(q(c))return c;const ap=a.length===4?B(Ev(a[3])):true;if(q(ap))return ap;if(c<1)return J;if(c>k[3]-k[1]+1)return M;const i=L(v,cf(['g',k[1],k[2],k[1],k[4]]),ap?1:0);if(i<0)return K;return vl(k[1]+c-1,k[2]+i)},
INDEX(a){if(a.length<2||a.length>3)return J;const k=R(a[0]);if(k===null)return J;let r=Z2(a[1]);if(q(r))return r;let c=1;if(a.length===3){c=Z2(a[2]);if(q(c))return c}else if(k[2]===k[4]&&k[3]>k[1]){c=r;r=1}if(r<1||c<1)return J;if(r>k[4]-k[2]+1||c>k[3]-k[1]+1)return M;return vl(k[1]+c-1,k[2]+r-1)},
MATCH(a){if(a.length<2||a.length>3)return J;let v=Ev(a[0]);if(v===null)v=K;if(q(v))return v;const k=R(a[1]);if(k===null)return J;let t=1;if(a.length===3){t=Z2(a[2]);if(q(t))return t;t=Math.sign(t)}if(k[2]!==k[4]&&k[1]!==k[3])return K;const i=L(v,cf(k),t);return i<0?K:i+1},
CONCAT(a){let s='';for(const n of a){const k=R(n);for(const v of k!==null?cf(k):[Ev(n)]){const t=T(v);if(q(t))return t;s+=t}}return s},
LEFT(a){return Sd(a,true)},
RIGHT(a){return Sd(a,false)},
LEN(a){if(a.length!==1)return J;const t=T(Ev(a[0]));return q(t)?t:t.length},
DATE(a){if(a.length!==3)return J;const p=a.map(Z2);if(p.find(q))return p.find(q);const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-E0)/864e5;if(s<61||s>2958465)return U;return s},
YEAR(a){return Pt(a,0)},
MONTH(a){return Pt(a,1)},
DAY(a){return Pt(a,2)}}
const Fm=v=>q(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0)
return fs.map(x=>x.ref+'\t'+Fm(vl(x.c,x.r))).join('\n')+(fs.length?'\n':'')
}
for(const id of d(I)){a(O+'/'+id,{recursive:true});c(O+'/'+id+'/values.txt',wb(b(I+'/'+id+'/workbook.txt','utf8')))}
