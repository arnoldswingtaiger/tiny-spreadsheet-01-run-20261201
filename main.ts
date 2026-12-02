import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',D=process.env.MAKEFUN_OUTPUT_DIR??'/output',DB=Date.UTC(1899,11,30),Q={e:'#DIV/0!'},V={e:'#VALUE!'},H={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},J={e:'#CIRC!'};
const isE=v=>v&&v.e,fin=x=>isFinite(x)?x:U,tr=Math.trunc,R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const N=v=>{if(typeof v!='string')return v==null?0:isE(v)?v:typeof v=='number'?v:v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
const T=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15);
const Bo=v=>typeof v=='boolean'?v:isE(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const O=(a,b)=>{a=a??[0,'',false][R(b)];b=b??[0,'',false][R(a)];const x=R(a),y=R(b);if(x!=y)return(x>y)-(x<y);if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
const t=[],ns=[];let m;while(m=TK.exec(s))t.push(m);
let i=0;const op=v=>t[i]?.[5]==v,bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(t[i]?.[5]))a=['o',t[i++][5],a,nx()];return a;};
const prim=()=>{if(op('-')||op('+'))return['u',t[i++][5],prim()];const x=t[i++];if(x[1]||x[2])return['v',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const q=x[3].replaceAll('$','').split(':'),a=cc(q[0]),b=q[1]?cc(q[1]):a,u=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];ns.push(u);return q[1]?['g',u]:['c',u];}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(nx());if(op(','))i++;}i++;return['f',w,a];}return w=='TRUE'||w=='FALSE'?['v',w=='TRUE']:['w',w];}const e=nx();i++;return e;};
const pc=()=>{let a=prim();while(op('%')){i++;a=['p',a];}return a;};let nx=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])nx=bin(nx,o);
return[nx(),ns];
}
function wb(text){
const K=[],ord=[];
for(const[,ref,s]of text.matchAll(/([A-Z]\d+)\t(.*)/g)){const[c,r]=cc(ref),x={c,r,ref};if(s[0]=='='){const z=P(s.slice(1));x.a=z[0];x.q=z[1];ord.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;K[r*32+c]=x;}
const Fs=ord,circ=new Set();
const deps=w=>{const o=[];for(const q of w.q)for(const h of Fs)if(h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3])o.push(h);return o;};
for(const f of Fs){const s=new Set(),q=[f];let b=0;while(q.length){const w=q.pop();if(s.has(w))continue;s.add(w);for(const u of deps(w))u==f?b=1:q.push(u);}if(b)circ.add(f);}
const val=(c,r)=>{const x=K[r*32+c];return!x?null:!x.a?x.v:circ.has(x)?J:x.v===undefined?x.v=ev(x.a)??0:x.v;};
const G=n=>n[0]=='g'||n[0]=='c'?n[1]:null;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=G(n);if(q){for(const v of cells(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(isE(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;const w=R(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||R(x)!=w)continue;const o=O(x,v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const Z=f=>a=>{const x=nums(a);return isE(x)?x:f(x);};
const W=n=>{const v=N(ev(n));return isE(v)?v:tr(v);};
const A2=(b,f)=>(a,...r)=>a.length<b[0]||a.length>b[1]?V:f(a,...r);
const F={
SUM:Z(x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:Z(x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):Q),
MIN:Z(x=>x.length?Math.min(...x):0),
MAX:Z(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0,v;for(const x of a){const q=G(x);if(q)n+=cells(q).filter(v=>typeof v=='number').length;else n+=(v=ev(x))!=null&&!isE(N(v))?1:0;}return n;},
IF:A2('23',a=>{const c=Bo(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;}),
VLOOKUP:A2('34',a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=G(a[1]);if(!q)return V;const c=W(a[2]);if(isE(c))return c;const p=a.length==4?Bo(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return H;const k=L(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:val(q[0]+c-1,q[1]+k);}),
INDEX:A2('23',a=>{const q=G(a[0]);if(!q)return V;let r=W(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=W(a[2]);if(isE(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return H;return val(q[0]+c-1,q[1]+r-1);}),
MATCH:A2('23',a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=G(a[1]);if(!q)return V;let t=a.length==3?W(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=L(v,cells(q),t);return k<0?A:k+1;}),
CONCAT:a=>{const o=[];for(const n of a){const q=G(n);for(const v of q?cells(q):[ev(n)])o.push(T(v));}const e=o.find(isE);return e||o.join('');},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:A2('11',a=>{const t=T(ev(a[0]));return isE(t)?t:t.length;}),
DATE:A2('33',a=>{const p=a.map(W),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-DB)/864e5;return s!=s||s<61||s>2958465?U:s;}),
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
};
const side=A2('12',(a,l)=>{const t=T(ev(a[0]));if(isE(t))return t;let n=a.length==2?W(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(t.length-n);});
const part=A2('11',(a,k)=>{let n=N(ev(a[0]));if(isE(n))return n;n=tr(n);if(n<61||n>2958465)return U;const d=new Date(DB+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];});
function ev(n){switch(n[0]){case 'v':return n[1];case 'c':return val(n[1][0],n[1][1]);case 'g':return V;case 'w':return M;case 'u':{const v=ev(n[2]),x=N(v);return n[1]=='+'?v:isE(x)?x:-x||0;}case 'p':{const x=N(ev(n[1]));return isE(x)?x:x/100;}case 'f':return Object.hasOwn(F,n[1])?F[n[1]](n[2]):M;default:return Y(n[1],ev(n[2]),ev(n[3]));}}
function Y(o,a,b){if(o=='&'){const s=T(a),t=T(b);return isE(s)?s:isE(t)?t:s+t;}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(isE(a))return a;if(isE(b))return b;const r=O(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}const x=N(a),y=N(b);if(isE(x))return x;if(isE(y))return y;if(o=='/')return y==0?Q:fin(x/y);if(o=='^'){const p=x**y;return x==0&&y<=0?(y?Q:U):p!=p?U:fin(p);}return fin(o=='+'?x+y:o=='-'?x-y:x*y);}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return ord.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(D+'/'+id,{recursive:true});fs.writeFileSync(D+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
