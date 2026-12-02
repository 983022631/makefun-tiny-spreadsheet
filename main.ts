import*as F from'node:fs'
const I='/input',O='/output',E=c=>['e',c],e=v=>v[0]=='e',N=x=>['n',x],EV=E('#VALUE!'),ED=E('#DIV/0!'),EN=E('#NUM!'),ER=E('#REF!'),EA=E('#N/A'),EM=E('#NAME?'),M=Math,th=x=>{throw x},tn=v=>{if(v[0]=='n')return v[1];if(v[0]=='b')return v[1]?1:0;if(v[0]=='z')return 0;const m=/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(%)?$/i.exec(v[1].trim());if(!m)th(EV);const x=+m[1]/(m[4]?100:1);return isFinite(x)?x:th(EN)},tt=v=>v[0]=='s'?v[1]:v[0]=='z'?'':v[0]=='b'?(v[1]?'TRUE':'FALSE'):String(Number(v[1].toPrecision(15))),tb=v=>{if(v[0]=='b')return v[1];if(v[0]=='n')return v[1]!=0;if(v[0]=='z')return false;const t=v[1].toLowerCase();if(t=='true'||t=='false')return t=='true';th(EV)},cm=(a,b)=>{if(a[0]=='z'&&b[0]=='z')return 0;const r=v=>'nsb'.indexOf(v[0]),d=v=>[N(0),['s',''],['b',false]][r(v)];if(a[0]=='z')a=d(b);if(b[0]=='z')b=d(a);if(r(a)!=r(b))return r(a)<r(b)?-1:1;if(a[0]=='b')return a[1]==b[1]?0:a[1]?1:-1;const x=a[0]=='n'?a[1]:a[1].toLowerCase(),y=b[0]=='n'?b[1]:b[1].toLowerCase();return x<y?-1:x>y?1:0},chk=s=>s<61||s>2958465?th(EN):s,lex=s=>{const t=[];for(const m of s.matchAll(/"((?:""|[^"])*)"|\d+\.?\d*|\.\d+|[$\w]+|<=|>=|<>|\S/g))t.push(m[0][0]=='"'?'"'+m[1].replace(/""/g,'"'):m[0]);return t},parse=s=>{const t=lex(s),LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];let p=0;const pk=()=>t[p],nx=()=>t[p++]
const lv=i=>{if(i>4)return un();let l=lv(i+1);while(LV[i].includes(pk())){const o=nx();l=['B',o,l,lv(i+1)]}return l}
const un=()=>{if('-+'.includes(pk())){const o=nx();return[o=='-'?'m':'u',un()]}let l=prim();while(pk()=='%'){nx();l=['p',l]}return l}
const rf=w=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m?['r',(m[1].charCodeAt(0)|32)-97,+m[2]]:null}
const prim=()=>{const k=nx();if(!k)return['x'];if(k[0]=='"')return['s',k.slice(1)];if(/[\d.]/.test(k[0]))return['n',+k];if(k=='('){const q=lv(0);nx();return q}
if(/[$\w]/.test(k[0])){const u=k.toUpperCase();if(pk()=='('){nx();const a=[];while(pk()!=')'){a.push(lv(0));if(pk()==',')nx()}nx();return['c',u,a]}
if(u=='TRUE'||u=='FALSE')return['o',u=='TRUE'];const r=rf(k)
if(r){if(pk()==':'&&t[p+1]&&/[$\w]/.test(t[p+1][0])){const q=rf(t[p+1]);if(q){p+=2;return['g',M.min(r[1],q[1]),M.min(r[2],q[2]),M.max(r[1],q[1]),M.max(r[2],q[2])]}}return r}}
return['x']}
return lv(0)}
const run=s=>{const C=new Map(),Q=[]
for(const l of s.split('\n'))if(l){const[ref,ct]=l.split('\t'),x={ref,c:ref.charCodeAt(0)-65,r:+ref.slice(1)}
if(ct[0]=='='){x.ast=parse(ct.slice(1));Q.push(x)}else x.v=ct[0]=="'"?['s',ct.slice(1)]:ct=='TRUE'||ct=='FALSE'?['b',ct=='TRUE']:/^-?\d+(\.\d+)?$/.test(ct)?N(+ct):['s',ct]
C.set(x.c*1000+x.r,x)}
const deps=(n,o)=>{if(n[0]=='r'){const x=C.get(n[1]*1000+n[2]);if(x&&x.ast)o.add(x)}else if(n[0]=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const x=C.get(c*1000+r);if(x&&x.ast)o.add(x)}}else for(const c of n[0]=='B'?[n[2],n[3]]:n[0]=='c'?n[2]:Array.isArray(n[1])?[n[1]]:[])deps(c,o)}
for(const x of Q){x.deps=new Set();deps(x.ast,x.deps)}
for(const x of Q){const s=new Set(),st=[...x.deps];while(st.length){const y=st.pop();if(y===x){x.circ=1;break}if(s.has(y))continue;s.add(y);st.push(...y.deps)}}
const cv=(c,r)=>{const x=C.get(c*1000+r);if(!x)return['z',0];if(x.circ)return['e','#CIRC!'];if(!x.ast||x.done)return x.v;x.done=1;try{x.v=ev(x.ast)}catch(q){x.v=q}return x.v}
const cvt=(c,r)=>{const v=cv(c,r);if(e(v))th(v);return v}
const rc=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='g'?[n[1],n[2],n[3],n[4]]:null
const rv=n=>{const q=rc(n);if(!q)return null;const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
const lk=(v,l,ty)=>{let cd=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x[0]=='z'||e(x)||x[0]!=v[0])continue;const c=cm(x,v);if(ty==0){if(c==0)return i}else if(c*ty<=0)cd=i;else break}return cd}
const ev=n=>{const k=n[0]
if(k=='n')return isFinite(n[1])?N(n[1]):th(EN);if(k=='s'||k=='o')return[k=='s'?'s':'b',n[1]];if(k=='x')th(EM);if(k=='r')return cvt(n[1],n[2]);if(k=='g')th(EV)
if(k=='p'||k=='m')return N(tn(ev(n[1]))/(k=='p'?100:-1));if(k=='u')return ev(n[1]);if(k=='c')return fn(n[1],n[2])
const o=n[1],l=ev(n[2])
if(o=='&')return['s',tt(l)+tt(ev(n[3]))]
if('+-*/^'.includes(o)){const x=tn(l),y=tn(ev(n[3]));if(o=='/'&&y===0)th(ED);if(o=='^'&&x===0&&y<=0)th(y===0?EN:ED);const z=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:x**y;return isFinite(z)?N(z):th(EN)}
const c=cm(l,ev(n[3]));return['b',o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0]}
const fn=(f,a)=>{const L=a.length,g=i=>ev(a[i]),ei=n=>M.trunc(tn(ev(n)));if(!L)th(EV)
const each=(cb,skip)=>{for(const h of a){const vs=rv(h);if(vs){for(const v of vs)cb(v,1)}else if(skip){try{cb(ev(h),0)}catch(q){}}else cb(ev(h),0)}}
const vq=()=>{const v=g(0);if(v[0]=='z')th(EA);const q=rc(a[1]);if(!q)th(EV);return[v,q]}
if(['SUM','AVERAGE','MIN','MAX'].includes(f)){let s=0,cnt=0,lo=Infinity,hi=-Infinity;const add=x=>{s+=x;cnt++;lo=M.min(lo,x);hi=M.max(hi,x)}
each((v,isR)=>{if(isR){if(e(v))th(v);if(v[0]=='n')add(v[1])}else add(tn(v))})
if(f=='SUM'||f=='AVERAGE'){if(f=='AVERAGE'&&!cnt)th(ED);return isFinite(s)?N(f=='SUM'?s:s/cnt):th(EN)}return N(cnt?(f=='MIN'?lo:hi):0)}
if(f=='COUNT'){let cnt=0;each((v,isR)=>{if(isR){if(v[0]=='n')cnt++}else if(v[0]!='z'){if(v[0]=='s')tn(v);cnt++}},1);return N(cnt)}
if(f=='CONCAT'){let o='';each(v=>{if(e(v))th(v);o+=tt(v)});return['s',o]}
if(f=='IF'){if(L<2||L>3)th(EV);return tb(g(0))?g(1):L==3?g(2):['b',false]}
if(f=='VLOOKUP'){if(L<3||L>4)th(EV);const[v,q]=vq(),col=ei(a[2]),ap=L==4?tb(g(3)):true;if(col<1)th(EV);if(col>q[2]-q[0]+1)th(ER);const i=lk(v,rv(['g',q[0],q[1],q[0],q[3]]),ap?1:0);if(i<0)th(EA);return cvt(q[0]+col-1,q[1]+i)}
if(f=='INDEX'){if(L<2||L>3)th(EV);const q=rc(a[0]);if(!q)th(EV);const w=q[2]-q[0]+1,h=q[3]-q[1]+1;let row,col
if(L==2){const iv=ei(a[1]),t=h==1&&w>1;row=t?1:iv;col=t?iv:1}else{row=ei(a[1]);col=ei(a[2])}
if(row<1||col<1)th(EV);if(row>h||col>w)th(ER);return cvt(q[0]+col-1,q[1]+row-1)}
if(f=='MATCH'){if(L<2||L>3)th(EV);const[v,q]=vq(),ty=L==3?M.sign(ei(a[2])):1;if(q[3]>q[1]&&q[2]>q[0])th(EA);const i=lk(v,rv(a[1]),ty);if(i<0)th(EA);return N(i+1)}
if(f=='LEFT'||f=='RIGHT'){if(L>2)th(EV);const s=tt(g(0)),n=L==2?ei(a[1]):1;if(n<0)th(EV);return['s',f=='LEFT'?s.slice(0,n):s.slice(M.max(0,s.length-n))]}
if(f=='LEN'){if(L!=1)th(EV);return N(tt(g(0)).length)}
if(f=='DATE'){if(L!=3)th(EV);const ds=a.map(ei);if(ds[0]<1900||ds[0]>9999)th(EN);return N(chk(Date.UTC(ds[0],ds[1]-1,ds[2])/864e5+25569))}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){if(L!=1)th(EV);const d=new Date((chk(M.floor(tn(g(0))))-25569)*864e5);return N(f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate())}
th(EM)}
return Q.map(x=>{const v=cv(x.c,x.r);return`${x.ref}\t${v[0]=='z'?0:v[0]=='n'?v[1]:v[0]=='s'?JSON.stringify(v[1]):v[0]=='b'?(v[1]?'TRUE':'FALSE'):v[1]}\n`}).join('')}
for(const id of F.readdirSync(I)){F.mkdirSync(`${O}/${id}`,{recursive:true});F.writeFileSync(`${O}/${id}/values.txt`,run(F.readFileSync(`${I}/${id}/workbook.txt`,'utf8')))}
