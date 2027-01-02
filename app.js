const APPV='2027-01-02d';
{
const D=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const T=s=>{const d=(typeof S!=='undefined'&&S.date)||D,[h,m]=String(s).split(':').map(Number);return new Date(new Date(`${d}T00:00:00+09:00`).getTime()+((h||0)*60+(m||0))*60000)};
const hm=d=>`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);

const ICON={
ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="none" stroke="currentColor" stroke-width="2"/>',
need:'<rect x="4" y="8" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/>',
other:'<circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="11" r="2.2"/><path d="M14 10h4M14 14h4M6 16h6" stroke="currentColor" stroke-width="2"/>',
goods:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
};
// 色相環の並び（赤→黄→緑→青→紫）
const CATS=[
{id:'ticket',name:'チケット',c:'#ff6f59',fg:'#fff'},
{id:'need',name:'必需',c:'#f4c430',fg:'#2b2306'},
{id:'other',name:'その他',c:'#63d6c1',fg:'#0c2630'},
{id:'id',name:'証明書',c:'#3782d1',fg:'#fff'},
{id:'goods',name:'グッズ',c:'#ed45a1',fg:'#fff'}
];
const cat=id=>CATS.find(c=>c.id===id)||CATS[2];
const dot=id=>{const c=cat(id);return `<span class="dot" style="background:${c.c};color:${c.fg}"><svg viewBox="0 0 24 24" fill="currentColor">${ICON[c.id]}</svg></span>`};

const ITEMS0=[
{id:'a1',name:'新幹線のチケット（行き）',cat:'ticket',must:true,at:'shin'},
{id:'a2',name:'新幹線のチケット（帰り）',cat:'ticket',must:true,at:'tokyo2'},
{id:'a3',name:'美術館の前売り券',cat:'ticket',must:true,at:'mus'},
{id:'a4',name:'交通系ICカード',cat:'ticket',must:false,at:['t1','c1']},
{id:'a5',name:'財布',cat:'need',must:true},
{id:'a6',name:'モバイルバッテリー',cat:'need'},
{id:'a7',name:'折りたたみ傘',cat:'need'},
{id:'a8',name:'イヤホン',cat:'other'}
];
const atOf=i=>[].concat(i.at||[]);

const CHS0=[{n:'行き',ph:'go'},{n:'東京で',ph:'here'},{n:'帰り',ph:'home'}];
const PLAN0=[
{k:'st',id:'home',ch:'行き',t:'07:20',b:'家を出る',u:'までに出発',p:'駅まで徒歩10分を逆算',ph:'pre'},
{k:'mv',id:'w1',ch:'行き',tag:'徒歩',f:'07:20',to:'07:30',n:'最寄り駅まで 約10分',dest:'最寄り駅'},
{k:'st',id:'sta',ch:'行き',t:'07:30',b:'最寄り駅'},
{k:'mv',id:'t1',ch:'行き',tag:'電車',f:'07:35',to:'07:55',n:'JR 新大阪まで',pl:'2番のりば',dest:'新大阪'},
{k:'st',id:'shin',ch:'行き',t:'07:55',b:'新大阪',p:'新幹線のりばへ（乗換15分）'},
{k:'mv',id:'s1',ch:'行き',tag:'新幹線',f:'08:10',to:'10:40',n:'のぞみ号 東京行',pl:'自由席',dest:'東京',p:'約2時間30分',stops:[['京都','08:24'],['名古屋','09:00'],['品川','10:33']]},
{k:'st',id:'tokyo',ch:'行き',t:'10:40',b:'東京'},
{k:'ev',id:'lunch',ch:'東京で',f:'11:00',to:'12:00',b:'ランチ',who:'友だち'},
{k:'mv',id:'c1',ch:'東京で',tag:'電車',f:'12:10',to:'12:30',n:'JR 山手線 上野まで',pl:'5番線',dest:'上野'},
{k:'ev',id:'mus',ch:'東京で',f:'12:30',to:'15:00',b:'美術館 → 公園を散歩'},
{k:'mv',id:'c2',ch:'東京で',tag:'電車',f:'15:20',to:'15:40',n:'JR 上野から東京まで',dest:'東京駅'},
{k:'ev',id:'shop',ch:'東京で',f:'15:40',to:'17:00',b:'東京駅でお土産'},
{k:'mv',id:'tokyo2',ch:'帰り',tag:'新幹線',f:'17:30',to:'20:00',n:'のぞみ号 新大阪行',pl:'7号車 10番C席',dest:'新大阪',p:'指定席・約2時間30分'},
{k:'st',id:'shin3',ch:'帰り',t:'20:00',b:'新大阪',p:'在来線で最寄り駅へ'},
{k:'st',id:'home2',ch:'帰り',t:'',b:'家',p:'帰りの電車はまだ入っていません'}
];
const nDays=()=>S.end&&S.end>S.date?Math.round((new Date(S.end+'T00:00:00Z')-new Date(S.date+'T00:00:00Z'))/864e5)+1:1;
const hh=t=>{if(!t)return '';const [a,b]=String(t).split(':');let h=+a;if(h>=24&&nDays()>1)h%=24;return h+':'+b};
const dayOfCh=n=>{const c=S.chs.find(x=>x.n===n);return c&&c.d>0?c.d:0};
// 通し時刻（3桁の時）："2日目 7:00" → "031:00"。並べ替えと時刻の計算に使う
const ab=(r,t)=>{if(!t)return t;const [a,b]=String(t).split(':');return String(+a+24*dayOfCh(r.ch)).padStart(3,'0')+':'+b};
const isWalk=r=>/徒歩/.test(r.tag||'');
const chPh=n=>(S.chs.find(c=>c.n===n)||{ph:'here'}).ph;
const tOf=r=>r.k==='st'?r.t:r.f;
function sortPlan(){const ci=n=>{const i=S.chs.findIndex(c=>c.n===n);return i<0?99:i};
const key=new Map(),last={};S.plan.forEach(r=>{const t=tOf(r);if(t)last[r.ch]=t;key.set(r,t||last[r.ch]||'')});
S.plan=S.plan.map((r,i)=>[r,i]).sort((a,b)=>ci(a[0].ch)-ci(b[0].ch)||key.get(a[0]).localeCompare(key.get(b[0]))||a[1]-b[1]).map(x=>x[0])}
let PH=[],SCN=[];
function buildPH(){const out=[],P=S.plan,PR={'本命':2,'予定中':6,'次に乗る':5,'乗車中':4,'やること':3,'次の予定':1,'移動':0};
P.forEach((r,i)=>{const ph=r.ph||chPh(r.ch);
const prevSt=[...P.slice(0,i)].reverse().find(x=>x.k==='st'),nextSt=P.slice(i+1).find(x=>x.k==='st');
if(r.k==='st'&&r.t&&r.u)out.push({end:ab(r,r.t),k:'やること',ttl:r.b,big:hh(r.t),u:r.u,det:r.p||'',at:[r.id],ph});
if(r.k==='mv'){if(isWalk(r)){if(r.to)out.push({end:ab(r,r.to),k:'移動',ttl:r.n,big:hh(r.to),u:'着',det:r.p||'',at:[r.id],ph})}
else{if(r.f)out.push({end:ab(r,r.f),k:'次に乗る',ttl:r.n,big:hh(r.f),u:'発',plat:r.pl||'',det:r.p||'',at:[r.id,prevSt?prevSt.id:''],ph});
if(r.to)out.push({end:ab(r,r.to),k:'乗車中',ttl:r.dest?r.dest+'に着く':'到着',big:hh(r.to),u:'着',plat:/号車/.test(r.pl||'')?r.pl:'',det:'',stops:r.stops&&r.stops.map(s=>[s[0],ab(r,s[1])]),at:[r.id,nextSt?nextSt.id:''],ph})}}
if(r.k==='ev'){const pa=prevSt&&prevSt.t===r.f?prevSt.id:'';if(r.f)out.push({end:ab(r,r.f),k:'次の予定',ttl:r.b,big:hh(r.f),u:'から',det:r.p||'',at:[r.id,pa],ph});
if(r.to)out.push({end:ab(r,r.to),k:'予定中',ttl:r.b,big:hh(r.to),u:'まで',det:r.p||(r.who?`「${r.who}」といっしょ`:''),at:[r.id,pa],ph});
if(!r.f&&!r.to){const nx=P.slice(i+1).find(x=>tOf(x)),e0=nx?ab(nx,tOf(nx)):ab(r,'23:59');if(e0){const [H,M]=e0.split(':').map(Number),mm=H*60+M-1,nd=String(Math.floor(mm/60)).padStart(3,'0')+':'+String(mm%60).padStart(2,'0');
const l=out.find(x=>x.star&&x.end===nd);if(l)l.det=(l.det?l.det+'・':'')+`そのあと ${r.b}`;else out.push({end:nd,k:'本命',ttl:r.b,big:'',u:'',det:r.p||'',nx:nx?`次は ${hh(tOf(nx))} ${nx.k==='mv'?(nx.n&&nx.n!==nx.tag?nx.n:nx.tag):nx.b}`:'',at:[r.id],ph,star:true})}}}});
out.sort((a,b)=>a.end.localeCompare(b.end));
const ded=[];for(const e of out){const l=ded[ded.length-1];if(l&&l.end===e.end){const [keep,drop]=PR[e.k]>PR[l.k]?[e,l]:[l,e];if(keep.k==='予定中'&&drop.k==='次に乗る')keep.det=`そのあと ${drop.big}発 ${drop.ttl}`+(drop.plat?`（${drop.plat}）`:'');ded[ded.length-1]=keep}else ded.push(e)}
const todo=P.filter(r=>r.k==='mv'&&!tOf(r)).length,lastPh=P.length?(P[P.length-1].ph||chPh(P[P.length-1].ch)):'home';
if(!P.length)ded.push({end:null,k:'これから',ttl:'まだ予定がありません',big:'',u:'',det:'タイムラインの「追加」や「メモから作る」で入れられます',at:[],ph:'pre'});else{const noRet=!P.some(r=>(r.ph||chPh(r.ch))==='home');ded.push({end:null,k:todo||noRet?'まだ決まっていない予定':'おつかれさま',ttl:todo?`時刻の入っていない移動が${todo}つあります`:noRet?'帰りの予定がまだありません':'予定はすべて終わりました',big:'',u:'',det:noRet&&!todo?'タイムラインの「帰り」から足せます':'',at:[],ph:lastPh})}
PH=ded}
function buildSCN(){SCN=S.plan.filter(r=>r.id).map(r=>[r.id,(r.k==='mv'?r.n:r.b)+(tOf(r)?' '+(nDays()>1?(dayOfCh(r.ch)+1)+'日目 ':'')+hh(tOf(r)):''),ab(r,tOf(r))||''])}
function fixChs(){const nd=nDays();let prev=0;
// 前の読み取りでできた「帰り】の新幹線」のような章名を「帰り」に直す
S.chs.forEach(c=>{const m=String(c.n).match(/^【?([^】]+)】/);if(m){const to=m[1].trim(),old=c.n;S.plan.forEach(r=>{if(r.ch===old)r.ch=to});if(S.chs.some(x=>x!==c&&x.n===to))c.n='';else c.n=to}});S.chs=S.chs.filter(c=>c.n);for(const n of new Set(S.plan.map(r=>r.ch)))if(n&&!S.chs.find(c=>c.n===n))S.chs.push({n,ph:'here'});
S.chs.forEach(c=>{if(typeof c.d!=='number'){const m=String(c.n).match(/^(\d+)日目/);c.d=m?+m[1]-1:prev}c.d=Math.max(0,Math.min(nd-1,c.d));prev=c.d});
S.chs=S.chs.map((c,i)=>[c,i]).sort((a,b)=>a[0].d-b[0].d||a[1]-b[1]).map(x=>x[0])}
function recompute(){fixChs();$('htitle').textContent=`${S.name} ${dlabel()}`;sortPlan();buildPH();buildSCN();
{const keep=$('rvscn').value;$('rvscn').innerHTML=sceneOpts(keep||'day',true);$('rvlabel').hidden=$('rvscn').value!=='custom'}delete $('mscn').dataset.touched;
const tim=S.plan.filter(r=>tOf(r));if(tim.length){const a=tim[0],z=tim[tim.length-1];$('hsub').textContent=`${a.k==='mv'?a.n:a.b} ${hh(tOf(a))} → ${z.k==='mv'?(z.dest||z.n):z.b} ${hh(z.k==='mv'?(z.to||z.f):tOf(z))}`}else $('hsub').textContent='まだ予定がありません'}

const MC=[['交通','#00b4d8'],['食事','#ff6f59'],['グッズ','#ed45a1'],['お土産','#f4c430'],['宿','#3782d1'],['その他','#63d6c1']];
const MONEY0=[
{id:'m1',name:'新幹線 行き（自由席）',cat:'交通',yen:13870,at:'shin'},
{id:'m2',name:'新幹線 帰り（指定席）',cat:'交通',yen:14720,at:'tokyo2'},
{id:'m3',name:'美術館の前売り券',cat:'その他',yen:1800,at:'mus'}
];
const CHS_DEF=[{n:'行き',ph:'go'},{n:'現地',ph:'here'},{n:'帰り',ph:'home'}];
const TK='tabibi-trip:',LEG='t-legacy';
let S={tid:LEG,name:'東京（見本）',place:'東京',date:D,end:D,who:'',plan:PLAN0,chs:CHS0,items:ITEMS0,money:MONEY0,budget:null,demo:false,dm:400,sel:0,rot:0,edit:false};
let NOTRIP=false;
// 旅行は1つずつ別々に保存する（この端末の localStorage に控え、IndexedDB にも同じものを置く）
const tripData=()=>({home:S.home||'',wxlog:S.wxlog||null,cover:S.cover||'',tid:S.tid,sid:S.sid||'',ro:!!S.ro,ts0:S.ts0||0,name:S.name,place:S.place||'',date:S.date,end:S.end||S.date,who:S.who||'',chs:S.chs,plan:S.plan,items:S.items,money:S.money,budget:S.budget,ts:Date.now()});
const readTrip=tid=>{try{const v=JSON.parse(localStorage.getItem(TK+tid)||'null');return v&&Array.isArray(v.plan)?Object.assign(v,{tid}):null}catch(e){return null}};
const allTrips=()=>{const a=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(TK)){const v=readTrip(k.slice(TK.length));if(v)a.push(v)}}}catch(e){}return a};
function applyTrip(v){S.home=typeof v.home==='string'?v.home:'';if(Array.isArray(v.plan)){const seen=new Set();v.plan=v.plan.filter(r=>{if(!r||!r.id)return true;if(seen.has(r.id))return false;seen.add(r.id);return true})}S.cover=v.cover||'';S.wxlog=v.wxlog&&typeof v.wxlog==='object'&&typeof v.wxlog.code==='number'?v.wxlog:null;S.tid=v.tid;S.sid=v.sid||'';S.ro=!!v.ro;S.tmp=false;S.view=null;S.ts0=v.ts0||0;S.name=v.name||'旅行';S.place=typeof v.place==='string'?v.place:'';if(v.date)S.date=v.date;S.end=v.end&&v.end>=S.date?v.end:S.date;S.who=typeof v.who==='string'?v.who:'';S.plan=Array.isArray(v.plan)?v.plan:[];S.chs=Array.isArray(v.chs)&&v.chs.length?v.chs:CHS_DEF.map(c=>Object.assign({},c));S.items=Array.isArray(v.items)?v.items:[];S.money=Array.isArray(v.money)?v.money:[];S.budget=v.budget!=null?v.budget:null}
try{let cur=localStorage.getItem('tabibi-cur');
if(cur===null){cur='';const old=JSON.parse(localStorage.getItem('tabibi-v1')||'null');// 前の版（旅行1つだけ）のデータを最初の旅として引き継ぐ。はじめての人は空の一覧から
if(old&&Array.isArray(old.plan)&&old.plan.length){cur=LEG;localStorage.setItem(TK+LEG,JSON.stringify(Object.assign({},old,{tid:LEG,ts:Date.now()})))}
localStorage.setItem('tabibi-cur',cur)}
const v=readTrip(cur);if(v)applyTrip(v);else{const a=allTrips();if(a.length){applyTrip(a[0]);localStorage.setItem('tabibi-cur',a[0].tid)}else NOTRIP=true}}catch(e){}
let PEND=null,saveTm=0;
const saveLocal=()=>{if(NOTRIP||S.tmp)return;try{localStorage.setItem(TK+S.tid,JSON.stringify(tripData()))}catch(e){}};
const flush=()=>{clearTimeout(saveTm);if(PEND&&MDB){const p=PEND;PEND=null;MDB.doc('trips/'+p.tid).set(p.data).catch(()=>{})}};
const save=()=>{if(NOTRIP||S.tmp)return;saveLocal();PEND={tid:S.tid,data:tripData()};clearTimeout(saveTm);saveTm=setTimeout(flush,400)};
const savePlan=save;

const now=()=>S.demo?new Date(T('00:00').getTime()+S.dm*60000):new Date();
const left=ms=>{let m=Math.ceil(ms/60000);if(m<=0)return 'まもなく';const d=Math.floor(m/1440);if(d>=1)return `あと ${d}日 ${Math.floor(m%1440/60)}時間`;const h=Math.floor(m/60);m%=60;return h?`あと ${h}時間${m}分`:`あと ${m}分`};
const WD='日月火水木金土';const dateOf=i=>{const d=new Date(new Date(S.date+'T12:00:00+09:00').getTime()+i*864e5);return `${d.getMonth()+1}/${d.getDate()}（${WD[d.getDay()]}）`};
const md=s=>{const [,m,d]=s.split('-');return `${+m}/${+d}`};
const dlabel=()=>nDays()>1?`${md(S.date)}〜${S.end.slice(5,7)===S.date.slice(5,7)?+S.end.slice(8):md(S.end)}`:dateOf(0);
const dayTag=n=>{const a=n.toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo'}),b=T('12:00').toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo'});return a===b?'':(n<T('00:00')?dateOf(0)+' ':'')};

const PHN={pre:'出発前',go:'行き',here:'現地',home:'帰り',mem:'思い出'};const RM0=matchMedia('(prefers-reduced-motion:reduce)');
const phOf=p=>p.ph||'here';
function drawNext(){
const n=now(),ci=PH.findIndex(x=>!x.end||n<T(x.end)),pi=S.peek!=null&&S.peek>ci&&S.peek<=Math.min(ci+3,PH.length-1)?S.peek:ci,p=PH[pi],ph=phOf(p);CI=ci;PI=pi;
let det=p.det;
if(p.stops&&pi===ci){const s=p.stops.find(([,t])=>n<T(t));det=s?`次は${s[0]} ${hh(s[1])}着`:''}
const use=(p.at||[]).filter(Boolean).length?S.items.filter(i=>atOf(i).some(a=>p.at.includes(a))):[];
const rem=p.end&&!p.star?T(p.end)-n:0,urgent=pi===ci&&!p.star&&p.end&&rem>0&&rem<=10*60000;
$('next').dataset.ph=ph;$('next').classList.toggle('urgent',!!urgent);
const cd=pi!==ci||p.star?'':p.end?left(rem):'',lab=p.plat?(/号車/.test(p.plat)?'座席':'のりば'):'',dots=`<span class="dots">${use.map(i=>dot(i.cat)).join('')}</span>`;
let prog='';
if(ph==='pre'){const m=S.items.filter(i=>i.must),d=m.filter(i=>i.done).length;prog=`<p class="prog">持ち物 必須 ${d}/${m.length}${d<m.length?' <i>まだ'+(m.length-d)+'つ</i>':''}</p>`;prog+=wxCardHTML()}
const dayM=!p.end&&pi===ci&&typeof MEM!=='undefined'?((S.home&&MEM.find(m=>m.asset===S.home))||MEM.find(m=>m.scene==='day'&&m.kind==='video')):null;
if(dayM){$('next').dataset.ph='mem';const tot=S.money.reduce((a,m)=>a+m.yen,0),key=['mem',dayM.asset,dayM.note,tot,MEM.length,S.name,S.date].join('|');
if($('f1').dataset.key!==key){$('f1').dataset.key=key;
$('f1').innerHTML=`<div class="memv">${dayM.kind==='video'?`<video src="${TabiStore.url(dayM.asset)}#t=0.1" muted loop playsinline preload="metadata"${RM0.matches?'':' autoplay'}></video>`:`<img src="${TabiStore.url(dayM.asset)}" alt="">`}</div><div class="memo"><span class="ph">思い出</span><p class="mt">${esc(S.name)}の1日</p><p class="md">${dlabel()}${dayM.note?'・'+esc(dayM.note):''}</p></div>`;
$('f2').innerHTML=`<div class="top"><span class="ph">思い出</span><span class="hint">↻</span></div><h3>${esc(S.name)}の1日のまとめ</h3><div class="mst"><span>使った金額<b>${yen(tot)}</b></span><span>記録<b>${MEM.length}件</b></span><span>予定<b>${S.plan.length}件</b></span></div><span class="det">写真や動画は「記録」のページで見られます</span>`}}
else{$('f1').dataset.key='';
$('f1').innerHTML=`<div class="main"><div class="top"><span class="ph">${PHN[ph]}</span>${urgent?'<span class="urg">急いで</span>':`<span class="hint">${use.length?'裏に使うもの ↻':'↻'}</span>`}</div><p class="k">${dayTag(n)}${p.k}</p><p class="ttl${p.star?' ttl-star':''}">${p.ttl}</p>${p.star&&p.nx?`<p class="nxt">${esc(p.nx)}</p>`:''}${prog}<div class="row">${p.big?`<span class="big">${p.big}<small>${p.u}</small></span>`:''}</div></div>`+
`<div class="stub">${lab?`<small>${lab}</small><span class="v">${p.plat.replace(' ','<br>')}</span><span class="cd">${cd}</span>${dots}`:`<small>${cd?'あと':''}</small><span class="v cdv">${cd.replace('あと ','').replace('時間','時間<br>').replace('日 ','日<br>')}</span>${dots}`}</div>`;
$('f2').innerHTML=`<div class="top"><span class="ph">${PHN[ph]}</span><span class="hint">↻</span></div><h3>${use.length?'この場面で使うもの':'この場面で使うものはありません'}</h3>${use.map(i=>`<span class="use">${dot(i.cat)}${esc(i.name)}</span>`).join('')}${det?`<span class="det">${det}</span>`:''}`}
$('prev').hidden=false;$('prevBack').hidden=pi===ci;
if(dayM){$('prevt').innerHTML=`<span class="stp"><em style="margin:0">当日の記録</em></span>`;$('whint').textContent='タップで裏返す・写真や動画は「記録」のページへ'}else{$('whint').textContent='上下になぞると予定を切り替え・タップで裏返す';const last=Math.min(ci+3,PH.length-1);let h='';for(let k=ci;k<=last;k++)h+=`<i class="${k===pi?'on':''}"></i>`;$('prevt').innerHTML=`<span class="stp">${h}<em>${pi===ci?'いま':(pi-ci)+'つ先'}</em></span>`}
const b1=PH[pi+1],b2=PH[pi+2];
let prevPh=ph,sh=0;[[b1,'bk1'],[b2,'bk2']].forEach(([q,id])=>{const el=$(id);if(q){el.hidden=false;const qp=phOf(q);sh=qp===prevPh?sh+1:0;prevPh=qp;const c=SHADE[qp][Math.min(sh,2)];el.style.setProperty('--bc',c[0]);el.style.setProperty('--bi',c[1]);el.innerHTML=`<span>${q.big||''} ${q.ttl}</span>`;el.setAttribute('aria-label',`${q.big||''} ${q.ttl} を前に出す`)}else el.hidden=true});
$('wallet').style.setProperty('--wb',(b2?52:b1?26:0)+'px');
const nx=PH.slice(ci+1,ci+3).map(q=>`<div class="nr"><i style="background:${PCOL[phOf(q)]}"></i><b>${q.big||''}</b><span>${q.ttl}</span></div>`);
$('peeks').innerHTML=nx.length?`<p class="nh">このあと</p>${nx.join('')}`:'';
}
let CI=0,PI=0;
const SHADE={pre:[['#ff6f59','#2a1410'],['#ff9b8b','#2a1410'],['#e85a45','#fff']],go:[['#00b4d8','#0c2630'],['#6fd6ee','#0c2630'],['#0a8fb0','#fff']],here:[['#f4c430','#2b2306'],['#f9dc7a','#2b2306'],['#d9a300','#2b2306']],home:[['#1f2f57','#f3f1fa'],['#3c5088','#f3f1fa'],['#5a4a7a','#f3f1fa']]};
const PCOL={pre:'#ff6f59',go:'#00b4d8',here:'#f4c430',home:'#1f2f57'};
const PVARS={pre:'--tint:#fff3f0;--pat:#ff6f5924;--edge:#ffd3ca',go:'--tint:#eaf8fc;--pat:#00b4d824;--edge:#bfe9f4',here:'--tint:#fff8e2;--pat:#e0a80033;--edge:#f2dd9c',home:'--tint:#eef0f7;--pat:#1f2f5720;--edge:#cfd4e6'};

const phr=t=>String(t).replace(/(、|・)/g,'$1\u0001').replace(/(ここから)/g,'\u0001$1').split('\u0001').filter(Boolean).map(x=>`<span class="nb">${x}</span>`).join('');
function drawTL(){
const insB=r=>S.ro?'':`<li class="ins"><button type="button" data-ins="${esc(r.id)}" aria-label="このあとに予定を足す"><span>＋</span></button></li>`;
// タイムラインは上から下へ、いつも時刻の順の1本。「行き・現地・帰り」は行の左の色と、切りかわる所の目印で見せる
const n=now(),h=hh,MD=nDays()>1,E=x=>esc(x||'');
const chips=id=>S.items.filter(i=>atOf(i).includes(id)).map(i=>`<span class="chip">${dot(i.cat)}${esc(i.name)}</span>`).join('');
const PHN={go:'行き',here:'現地',home:'帰り',pre:'出発前'},plain=c=>['行き','現地','帰り'].includes(c.n)||/^\d+日目$/.test(c.n);
const F=[];S.chs.forEach(c=>{const rs=S.plan.filter(r=>r.ch===c.n);if(rs.length)rs.forEach(r=>F.push({r,c}));else if(!S.chs.some(o=>o!==c&&(o.d||0)===(c.d||0)&&(o.ph||'here')===(c.ph||'here')&&S.plan.some(r=>r.ch===o.n)))F.push({c,empty:true})});
const endT=r=>r.k==='st'?r.t:(r.to||r.f),isDone=r=>{const e=endT(r);return !!e&&n>=T(ab(r,e))};
// 章ごとにたためる。終わった章は、はじめからたたんでおく
const chInfo=new Map();S.chs.forEach(c=>{const rs=S.plan.filter(r=>r.ch===c.n);if(!rs.length)return;const ts=rs.map(tOf).filter(Boolean).sort(),es=rs.map(endT).filter(Boolean).sort();
chInfo.set(c,{rs,done:rs.every(r=>!tOf(r)||isDone(r))&&rs.some(r=>tOf(r)),a:ts[0],z:es[es.length-1]})});
const opened=c=>{const i=chInfo.get(c),k=S.tid+'|'+c.n;return S.open&&k in S.open?S.open[k]:!(i&&i.done)};
const tog=(c,o)=>`<button type="button" class="chtog" data-ch="${E(c.n)}">${o?'たたむ ▴':'ひらく ▸'}</button>`;
let out='',lastD=-1,lastC=null,prev=null,skip=null;
F.forEach((x,idx)=>{const c=x.c,d=c.d||0,ph=c.ph||'here';
if(MD&&d!==lastD)out+=`<li class="dayh">${d+1}日目 <small>${dateOf(d)}</small></li>`;
if(skip===c){lastD=d;prev=x.r||prev;return}
if(c!==lastC&&!x.empty&&!opened(c)){const i=chInfo.get(c);out+=`<li class="chx ph-${ph}"><button data-ch="${E(c.n)}"><span><b>${E(c.n)}</b>　${i.done?'済み ':''}${i.a?h(i.a)+'〜'+h(i.z||i.a):i.rs.length+'件'}</span><span>ひらく ▸</span></button></li>`;
skip=c;lastC=c;lastD=d;prev=i.rs[i.rs.length-1];return}
if(c!==lastC){const T0=x.empty?'':tog(c,true);const phChanged=!lastC||(lastC.ph||'here')!==ph||(MD&&d!==lastD&&!plain(c));
if(phChanged){let lab=PHN[ph]||c.n,sent=false;if(ph==='here'&&prev&&prev.k==='mv'&&prev.dest&&(lastC&&lastC.ph==='go')&&(sent=true))lab=`${prev.to?h(prev.to)+' ':''}${E(prev.dest)}に着いたら、ここから現地`;
else if(ph==='home'&&lastC)lab='ここから帰り';if(!plain(c)&&!sent)lab+=`・${E(c.n)}`;
if(!(MD&&d!==lastD&&ph==='here'&&plain(c)&&lastC&&lastC.ph==='here'))out+=`<li class="phm ph-${ph}"><span>${phr(lab)}</span>${T0}</li>`;else out+=`<li class="phm ph-${ph}"><span>${/^\d+日目$/.test(c.n)?(PHN[ph]||'現地'):E(c.n)}</span>${T0}</li>`}
else out+=/^\d+日目$/.test(c.n)?`<li class="phm ph-${ph}"><span>${PHN[ph]||'現地'}</span>${T0}</li>`:`<li class="chn">${E(c.n)} ${T0}</li>`}
lastD=d;lastC=c;
if(x.empty){out+=`<li class="tlempty"><button type="button" data-addch="${E(c.n)}">＋ ここに予定を足す</button></li>`;return}
const r=x.r;let cls=r.k+' ph-'+(r.ph==='pre'?'pre':ph),here='';
if(r.k!=='st'&&r.f&&r.to){if(n>=T(ab(r,r.to)))cls+=' done';else if(n>=T(ab(r,r.f))){cls+=' now';here=' <span class="here">いまここ</span>'}}
else if(r.k==='st'&&r.t&&n>T(ab(r,r.t)))cls+=' done';
if(!tOf(r))cls+=' todo';
const ed=` data-edit="${E(r.id)}"`,pv=prev;prev=r;
if(r.k==='st'){out+=`<li class="${cls}"${ed}><span class="t">${r.t?h(r.t):''}</span><span class="rail"></span><div class="c"><b>${E(r.b)}</b>${r.p?`<p>${E(r.p)}</p>`:''}${r.addr?`<details><summary>住所・地図</summary><p>${E(r.addr)}</p>${/^https:/.test(r.link||'')?`<p><a href="${E(r.link)}">マップで開く</a></p>`:''}</details>`:''}${chips(r.id)}</div></li>`+insB(r);return}
if(r.k==='ev'){out+=`<li class="${cls}"${ed}><span class="t">${r.f?h(r.f):''}${r.to?`<small>〜${h(r.to)}</small>`:''}</span><span class="rail"></span><div class="c"><div class="evc"><b>${E(r.b)}</b>${here}${r.p?`<p>${E(r.p)}</p>`:''}${r.who?`<div class="who"><i>友</i>「${E(r.who)}」といっしょ</div>`:''}${chips(r.id)}</div></div></li>`+insB(r);return}
const dep=!isWalk(r)&&r.f&&!(pv&&pv.k==='st'&&pv.t===r.f);
const st=r.stops&&r.stops.length?`<details><summary>停車駅 ${r.stops.length}駅</summary><ul>${r.stops.map(([s,t])=>`<li>${h(t)} ${E(s)}</li>`).join('')}</ul></details>`:'';
const nx=F[idx+1]&&F[idx+1].r,arr=r.to&&!(nx&&nx.k==='st'&&nx.t===r.to);
out+=`<li class="${cls} ${isWalk(r)?'walk':'train'}${!dep&&!arr?' notime':''}"${ed}><span class="t">${dep?h(r.f):''}${arr?`<span class="tarr">${h(r.to)}${dep?'':'<small>着</small>'}</span>`:''}</span><span class="rail"></span><div class="c"><div class="mvc"><span class="mode">${E(r.tag||'移動')}</span>${r.from&&r.dest?`<span class="route">${E(r.from)} → ${E(r.dest)}</span>${r.n&&r.n!==r.tag?`<span>${E(r.n)}</span>`:''}`:(r.n&&r.n!==r.tag?`<b>${E(r.n)}</b>`:'')}${r.pl?`<span class="mplat">${E(r.pl)}</span>`:''}${here}${r.apl||r.seat?`<div>${r.apl?`<span class="aplat">着 ${E(r.apl)}</span>`:''}${r.seat?`<span class="seat">${E(r.seat)}</span>`:''}</div>`:''}${r.p?`<p>${E(r.p)}</p>`:''}</div>${st}${chips(r.id)}</div></li>`+insB(r)});
$('tl').innerHTML=out;railFit()}
// 移動の線を、出発の時刻から到着の時刻までの長さにする（行全体には伸ばさない）
function railFit(){document.querySelectorAll('#tl li.train,#tl li.walk').forEach(li=>{const rl=li.querySelector('.rail'),t=li.querySelector('.t'),a=li.querySelector('.tarr');if(!rl||!t)return;const R=rl.getBoundingClientRect();if(!R.height)return;
const y0=t.getBoundingClientRect().top-R.top+12;let y1=R.height-10;if(a){y1=a.getBoundingClientRect().bottom-R.top-11}rl.style.setProperty('--rt',Math.max(0,y0)+'px');rl.style.setProperty('--rh',Math.max(24,y1-y0)+'px')})}
try{document.fonts.ready.then(()=>railFit())}catch(e){}
addEventListener('resize',()=>{clearTimeout(railFit.t);railFit.t=setTimeout(railFit,150)});

function itemBtn(i){return `<button class="it" data-id="${esc(i.id)}" aria-pressed="${!!i.done}"><span class="ck"></span>${dot(i.cat)}<span class="nm">${esc(i.name)}</span></button>`}
function drawItems(){
const m=S.items.filter(i=>i.must),r=S.items.filter(i=>!i.must);
$('must').innerHTML=m.map(itemBtn).join('')||'<p class="note">必須品はまだありません</p>';
$('rest').innerHTML=r.map(itemBtn).join('');
$('mustc').textContent=`${m.filter(i=>i.done).length}/${m.length}`;
$('restc').textContent=`${r.filter(i=>i.done).length}/${r.length}`;
}

function arc(a0,a1,r0,r1){const p=(a,r)=>[130+r*Math.cos(a*Math.PI/180),130+r*Math.sin(a*Math.PI/180)];const[x0,y0]=p(a0,r1),[x1,y1]=p(a1,r1),[x2,y2]=p(a1,r0),[x3,y3]=p(a0,r0);return `M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`}
// 持ち物の名前：ダブルタップ（キーボードはEnter）で書き換える
const renStart=sp=>{const i=S.items.find(x=>x.id===sp.dataset.rn);if(!i)return;const inp=document.createElement('input');inp.className='ern ern-on';inp.value=i.name;inp.maxLength=60;inp.enterKeyHint='done';inp.setAttribute('aria-label',i.name+'の名前');
let done=false;const fin=ok=>{if(done)return;done=true;const v=inp.value.trim();if(ok&&v&&v!==i.name){i.name=v;save();drawItems();toast('名前を変えました')}drawEd();snap()};
inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fin(true)}if(e.key==='Escape'){e.preventDefault();fin(false)}});inp.addEventListener('blur',()=>fin(true));
sp.replaceWith(inp);inp.focus();inp.select()};
let RNT=0,RNID='';
$('elist').addEventListener('pointerup',e=>{const sp=e.target.closest('span[data-rn]');if(!sp)return;const now=Date.now();
if(RNID===sp.dataset.rn&&now-RNT<350){RNT=0;RNID='';e.preventDefault();renStart(sp)}else{RNT=now;RNID=sp.dataset.rn}});
$('elist').addEventListener('dblclick',e=>{const sp=e.target.closest('span[data-rn]');if(sp){e.preventDefault();renStart(sp)}});
$('elist').addEventListener('keydown',e=>{const sp=e.target.closest('span[data-rn]');if(sp&&(e.key==='Enter'||e.key==='F2')){e.preventDefault();renStart(sp)}});
$('wg').innerHTML=CATS.map((c,i)=>{const a0=-90-36+i*72,a1=a0+72,m=(a0+36)*Math.PI/180,x=130+92*Math.cos(m),y=130+92*Math.sin(m);
return `<g class="sg" data-i="${i}"><path d="${arc(a0+1,a1-1,62,124)}" fill="${c.c}"/><g transform="translate(${x-12} ${y-12})" color="${c.fg}" fill="${c.fg}" pointer-events="none"><svg width="24" height="24" viewBox="0 0 24 24">${ICON[c.id]}</svg></g></g>`}).join('');

const selOf=r=>((Math.round(r/72)%5)+5)%5;
function light(){const sel=selOf(S.rot);$('spot').style.transform=`rotate(${S.rot}deg)`;document.querySelectorAll('.sg').forEach(g=>g.classList.toggle('sel',+g.dataset.i===sel));$('wc').textContent=CATS[sel].name;return sel}
function drawEd(){
const sel=light();S.sel=sel;const c=CATS[sel];
$('wheel').setAttribute('aria-label',`カテゴリ：${c.name}（光を動かして選ぶ）`);
$('tabs').innerHTML=CATS.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===sel}"><i style="background:${x.c}"></i>${x.name}</button>`).join('');
const list=S.items.filter(i=>i.cat===c.id);
$('elist').innerHTML=list.map(i=>`<div class="er"><span class="ern" data-rn="${esc(i.id)}" tabindex="0" role="button" aria-label="${esc(i.name)}（ダブルタップで名前を変える）">${esc(i.name)}</span><button data-must="${esc(i.id)}" aria-pressed="${!!i.must}">必須</button><button data-del="${esc(i.id)}" aria-label="${esc(i.name)}を削除">削除</button></div>`).join('')||'<p class="note">このカテゴリの持ち物はまだありません</p>';
$('ed').classList.toggle('on',S.edit);$('editBtn').setAttribute('aria-expanded',S.edit);$('editBtn').style.display=S.edit?'none':'block';
}
const goto=i=>{const cur=selOf(S.rot);let d=i-cur;if(d>2)d-=5;if(d<-2)d+=5;S.rot=Math.round(S.rot/72)*72+d*72;drawEd();snap()};

const yen=v=>'¥'+Math.round(v).toLocaleString('ja-JP');
const scnName=id=>(SCN.find(x=>x[0]===id)||[,''])[1];
$('mcat').innerHTML=MC.map(([c])=>`<option>${c}</option>`).join('');
function drawMoney(){
const tot=S.money.reduce((a,m)=>a+m.yen,0);
$('mspent').textContent=yen(tot);
const b=S.budget;
$('mrest').className=b!=null&&tot>b?'over':'rest';
$('mrest').innerHTML=b!=null?`<small>${tot>b?'予算オーバー':'残り予算'}（予算 ${yen(b)}）</small><b>${yen(Math.abs(b-tot))}</b>`:'<small>予算を入れると残りが出ます</small>';
const by=MC.map(([c,col])=>[c,col,S.money.filter(m=>m.cat===c).reduce((a,m)=>a+m.yen,0)]).filter(x=>x[2]>0);
const base=Math.max(tot,b||0)||1;
$('mbar').innerHTML=by.map(([c,col,v])=>`<i style="width:${v/base*100}%;background:${col}" title="${c}"></i>`).join('');
$('mleg').innerHTML=by.map(([c,col,v])=>`<li><i style="background:${col}"></i>${c} ${yen(v)}</li>`).join('');
$('mline').innerHTML=b!=null?`残り予算：<b>${yen(b-tot)}</b>`:`使った金額：<b>${yen(tot)}</b>`;
const n=now();let cur=SCN[0]?SCN[0][0]:'';for(const [id,,t] of SCN)if(t&&T(t)<=n)cur=id;
if(!$('mscn').dataset.touched){$('mscn').innerHTML=SCN.map(([id,l])=>`<option value="${esc(id)}"${id===cur?' selected':''}>場面：${esc(l)}</option>`).join('')+'<option value="custom">その他（手入力）</option>';$('mscl').hidden=true}
const list=[...S.money].sort((a,b)=>(SCN.findIndex(x=>x[0]===a.at))-(SCN.findIndex(x=>x[0]===b.at)));
$('mlist').innerHTML=list.length?'':'<li class="empty" style="display:block"><b>¥</b>まだ記録はありません</li>';if(list.length)$('mlist').innerHTML=list.map(m=>{const col=(MC.find(x=>x[0]===m.cat)||MC[5])[1];
return `<li style="--mc:${col}"${MEDIT===m.id?' class="editing"':''}><span class="mband" aria-hidden="true"></span><div class="mbody"><div class="mtop"><span class="nm2">${wbr(m.name)}</span><b>${yen(m.yen)}</b></div><div class="mbot"><span class="mmeta">${esc(m.cat)}・${esc(m.at==='custom'?(m.atl||'その他'):scnName(m.at))}</span><button data-medt="${esc(m.id)}" aria-label="${esc(m.name)}を編集">編集</button><button data-mdel="${esc(m.id)}" aria-label="${esc(m.name)}を削除">削除</button></div></div></li>`}).join('');
}
const wbr=t=>esc(t).split(/([（(][^）)]*[）)])/).map(x=>/^[（(]/.test(x)?`<wbr><span class="nw">${x}</span><wbr>`:x.replace(/([ 　])/g,'$1<wbr>')).join('');
const dot0=c=>{const col=(MC.find(x=>x[0]===c)||MC[5])[1];return `<span class="dot" style="background:${col}"></span>`};

let ASSETS=null,MDB=null,MEM=[],ALLMEM=[],delArm=null,EDM=null;
function sceneOpts(sel,withDay){return (withDay?`<option value="day"${sel==='day'?' selected':''}>1日のまとめ（setlogなど）</option>`:'')+SCN.map(([id,l])=>`<option value="${esc(id)}"${id===sel?' selected':''}>場面：${esc(l)}</option>`).join('')+`<option value="custom"${sel==='custom'?' selected':''}>その他（手入力）</option>`}
const mname=m=>m.scene==='day'?'1日のまとめ':m.scene==='custom'?(m.label||'その他'):(scnName(m.scene)||'場面なし');
const gkey=m=>m.grp||(m.kind==='image'?['a',m.scene,m.label||'',m.note||'',Math.floor((m.ts||0)/120000)].join('|'):m.id);
const groupsOf=()=>{const order=id=>id==='day'?-1:id==='custom'?9999:SCN.findIndex(x=>x[0]===id);const g=new Map();
[...MEM].sort((a,b)=>order(a.scene)-order(b.scene)||(a.ts||0)-(b.ts||0)||String(a.id).localeCompare(String(b.id))).forEach(m=>{const k=gkey(m);if(!g.has(k))g.set(k,[]);g.get(k).push(m)});return [...g.entries()]};
const media=(m,alt)=>{const src=TabiStore.url(m.asset);return m.kind==='video'?`<video src="${src}" controls playsinline preload="metadata"></video>`:`<img src="${src}" alt="${esc(alt)}" loading="lazy">`};
const homeA=()=>{const m=(S.home&&MEM.find(x=>x.asset===S.home))||MEM.find(x=>x.scene==='day'&&x.kind==='video');return m?m.asset:''};
function drawMem(){
const GG=groupsOf();$('mems').innerHTML=GG.length?'':'<li class="empty"><b>◇</b>まだ記録はありません<br>旅のあとに写真や動画を入れてみましょう</li>';if(GG.length)$('mems').innerHTML=GG.map(([k,ms])=>{const m=ms[0],K=esc(k),n=ms.length;
const body=n>1?`<div class="car" data-car="${K}" tabindex="0" aria-label="${esc(mname(m))}の写真 ${n}枚（左右にスライド）">${ms.map((x,i)=>`<div class="slide">${media(x,mname(m)+'の写真 '+(i+1)+'/'+n)}</div>`).join('')}</div><div class="carnav"><button type="button" data-cprev="${K}" aria-label="前の写真">‹</button><span class="cnt" data-cnt="${K}">1 / ${n}</span><button type="button" data-cnext="${K}" aria-label="次の写真">›</button></div>`:media(m,mname(m)+'の写真');
const cap=EDM===k?`<form class="medit" data-mform="${K}"><select data-mscene aria-label="場面">${sceneOpts(m.scene,true)}</select><input data-mlabel placeholder="場面の名前（例：ホテル）" aria-label="場面の名前" value="${esc(m.label||'')}"${m.scene==='custom'?'':' hidden'}><input data-mnote placeholder="ひとこと" aria-label="ひとこと" value="${esc(m.note||'')}">${n>1?`<p class="note" style="margin:0">${n}枚まとめて変わります</p>`:''}<div class="mebtn"><button type="button" data-mcancel>やめる</button><button>保存</button></div></form>`:`<div class="cap"><div><b>${esc(mname(m))}</b>${m.note?`<span>${esc(m.note)}</span>`:''}</div><button data-mhome="${K}" aria-pressed="${ms.some(x=>x.asset===homeA())}">${ms.some(x=>x.asset===homeA())?'ホーム ✓':'ホームに出す'}</button><button data-medit="${K}">編集</button><button data-mem="${K}">削除</button></div>`;
return `<li>${body}${cap}</li>`}).join('');
document.querySelectorAll('#mems .car').forEach(c=>c.addEventListener('scroll',()=>{const i=Math.round(c.scrollLeft/Math.max(1,c.clientWidth)),el=document.querySelector(`[data-cnt="${CSS.escape(c.dataset.car)}"]`);if(el)el.textContent=`${i+1} / ${c.children.length}`},{passive:true}));
if(ASSETS&&MDB&&!$('rvst').textContent.startsWith('アップロード'))$('rvst').textContent=MEM.length?`${MEM.length}件の記録`:'';
}
const carOf=k=>document.querySelector(`.car[data-car="${CSS.escape(k)}"]`);
const carIdx=c=>c?Math.round(c.scrollLeft/Math.max(1,c.clientWidth)):0;
const carGo=(k,d)=>{const c=carOf(k);if(!c)return;const L=c.children.length,i=(carIdx(c)+d+L)%L;c.scrollTo({left:i*c.clientWidth,behavior:RM0.matches?'auto':'smooth'})};
(async()=>{
const tm=setTimeout(()=>{if(!MDB)$('rvst').textContent='読み込みに時間がかかっています…'},10000);
try{const st=await window.TabiStore?.ready;ASSETS=st?st.assets:null;MDB=st?st.db:null}catch(e){}
clearTimeout(tm);
if(!ASSETS||!MDB){$('rvst').textContent='この端末では写真を保存できません。プライベートブラウズを切ると使えることがあります。';$('rvbtn').disabled=true;return}
try{// 前の版でこの端末のIndexedDBに入れた予定も、最初の旅へ
if(!readTrip(LEG)){const a=await MDB.doc('trip/plan').get(),b=await MDB.doc('trip/state').get();if(a.exists){const x=a.data(),y=b.exists?b.data():{};
const v={tid:LEG,name:x.name||'旅行',place:x.place||'',date:x.date||S.date,chs:x.chs,plan:x.items||[],items:y.items||[],money:y.money||[],budget:y.budget??null,ts:Date.now()};
localStorage.setItem(TK+LEG,JSON.stringify(v));if(NOTRIP||S.tid===LEG){NOTRIP=false;switchTrip(LEG)}}}}catch(e){}
try{MDB.collection('trips').onSnapshot(q=>{const ids=new Set();q.docs.forEach(d=>{ids.add(d.id);const v=d.data(),loc=readTrip(d.id);
if(v&&Array.isArray(v.plan)&&(!loc||(v.ts||0)>(loc.ts||0))){try{localStorage.setItem(TK+d.id,JSON.stringify(Object.assign({},v,{tid:d.id})))}catch(e){}if(d.id===S.tid&&!PEND&&!NOTRIP){applyTrip(Object.assign({},v,{tid:d.id}));all()}}});
allTrips().forEach(t=>{if(!ids.has(t.tid))MDB.doc('trips/'+t.tid).set(t).catch(()=>{})});if(!$('tlist').hidden)drawList()})}catch(e){}
try{MDB.collection('memories').onSnapshot(q=>{ALLMEM=q.docs.map(d=>Object.assign({id:d.id},d.data()));MEM=ALLMEM.filter(mine);if(!EDM)drawMem();drawNext();if(!$('tlist').hidden)drawList()},e=>{$('rvst').textContent='記録を読み込めませんでした'})}catch(e){$('rvst').textContent='記録を読み込めませんでした'}
})();
$('rvf').addEventListener('submit',async e=>{e.preventDefault();
const fs=[...$('rvfile').files];if(!fs.length){$('rvst').textContent='ファイルを選んでください';return}
const MAXB=500*1024*1024,big=fs.filter(f=>f.size>MAXB);let ok=fs.filter(f=>f.size<=MAXB);
// スマホの空きが足りないときは、保存する前に知らせる
try{const es=await navigator.storage?.estimate?.();if(es&&es.quota){const need=ok.reduce((a,f)=>a+f.size,0),free=es.quota-(es.usage||0);if(need>free*0.9){$('rvst').textContent=`スマホの空きが足りません（あと約${Math.max(0,Math.floor(free/1048576))}MB）。小さい動画にするか、ほかの記録を消してください。`;return}}}catch(e){}
const scene=$('rvscn').value,label=scene==='custom'?$('rvlabel').value.trim():'',note=$('rvnote').value.trim(),grp=ok.length>1?'g'+Date.now():'';
$('rvbtn').disabled=true;let done=0,fail=0,lastErr='';$('rvbar').hidden=!ok.length;$('rvbari').style.width='0';
for(const f of ok){$('rvst').textContent=`アップロード中… ${done+fail+1}/${ok.length}`;$('rvbari').style.width=((done+fail)/ok.length*100)+'%';
try{if(!ASSETS||!MDB)throw new Error('この端末では保存できません');const isV=/^video\//.test(f.type)||/\.(mov|mp4|m4v|webm|3gp)$/i.test(f.name),ty=f.type||(isV?(/\.mov$/i.test(f.name)?'video/quicktime':'video/mp4'):'image/jpeg');
const r=await ASSETS.upload(f,ty);const id='m'+Date.now()+'_'+done;await MDB.doc('memories/'+id).set({trip:S.tid,asset:r.id,kind:isV?'video':'image',scene,label,note,grp,ts:Date.now()});done++}catch(err){fail++;lastErr=(err&&(err.name||err.message))||'不明'}}
$('rvbari').style.width='100%';setTimeout(()=>{$('rvbar').hidden=true},600);
$('rvfile').value='';$('rvnote').value='';$('rvlabel').value='';
$('rvst').textContent='';toast(`${done}件を保存しました`)
;if(fail||big.length)$('rvst').textContent=[fail?`${fail}件は保存できませんでした（${lastErr}）`:'',big.length?`500MBを超えた${big.length}件は入れられませんでした`:''].filter(Boolean).join('・');
$('rvbtn').disabled=false});
$('rvscn').addEventListener('change',()=>{$('rvlabel').hidden=$('rvscn').value!=='custom';if(!$('rvlabel').hidden)$('rvlabel').focus()});
$('mems').addEventListener('keydown',e=>{const c=e.target.closest('.car');if(!c)return;if(e.key==='ArrowRight'){e.preventDefault();carGo(c.dataset.car,1)}if(e.key==='ArrowLeft'){e.preventDefault();carGo(c.dataset.car,-1)}});
$('mems').addEventListener('change',e=>{const sel=e.target.closest('[data-mscene]');if(!sel)return;const lab=sel.parentNode.querySelector('[data-mlabel]');lab.hidden=sel.value!=='custom';if(!lab.hidden)lab.focus()});
$('mems').addEventListener('submit',async e=>{const f=e.target.closest('[data-mform]');if(!f)return;e.preventDefault();const id=f.dataset.mform,sc=f.querySelector('[data-mscene]').value;
const data={scene:sc,label:sc==='custom'?f.querySelector('[data-mlabel]').value.trim():'',note:f.querySelector('[data-mnote]').value.trim()};
const btn=f.querySelector('button:not([type])');btn.disabled=true;
try{const ms=MEM.filter(x=>gkey(x)===id);for(const m of ms){await MDB.doc('memories/'+m.id).update(data)}ms.forEach(m=>Object.assign(m,data));EDM=null;drawMem();drawNext();toast('保存しました')}catch(err){btn.disabled=false;$('rvst').textContent='保存できませんでした。もう一度試してください'}});
$('mems').addEventListener('click',async e=>{if(e.target.closest('[data-mcancel]')){EDM=null;drawMem();return}
const hm=e.target.closest('[data-mhome]');if(hm){const k=hm.dataset.mhome,ms=(groupsOf().find(([g])=>g===k)||[])[1]||[];if(!ms.length)return;
// まとまり（カルーセル）なら、いま見ている1枚を選ぶ
const c=carOf(k),i=c?Math.round(c.scrollLeft/Math.max(1,c.clientWidth)):0,m=ms[Math.min(i,ms.length-1)];S.home=m.asset;save();drawMem();drawNext();toast('ホームに出す記録を変えました');return}
const ed=e.target.closest('[data-medit]');if(ed){EDM=ed.dataset.medit;delArm=null;drawMem();const inp=document.querySelector('[data-mform] [data-mnote]');if(inp)inp.focus();return}
const cp=e.target.closest('[data-cprev]');if(cp){carGo(cp.dataset.cprev,-1);return}
const cn=e.target.closest('[data-cnext]');if(cn){carGo(cn.dataset.cnext,1);return}
const ba=e.target.closest('[data-memall]');if(ba){const k=ba.dataset.memall;const ms=MEM.filter(x=>gkey(x)===k);if(!await confirmModal(`${ms.length}枚をまとめて削除しますか？`,'削除した写真は元に戻せません。\nスマホに入っている元の写真は消えません。',`${ms.length}枚を削除`))return;let bad=0;$('rvst').textContent=`削除中… 0/${ms.length}`;
for(const [i,m] of ms.entries()){try{await MDB.doc('memories/'+m.id).delete();if(ASSETS)await ASSETS.delete(m.asset)}catch(err){bad++}$('rvst').textContent=`削除中… ${i+1}/${ms.length}`}
$('rvst').textContent='';toast(bad?`${bad}件は削除できませんでした`:`${ms.length}枚を削除しました`);return}
const b=e.target.closest('[data-mem]');if(!b)return;const k=b.dataset.mem;
const ms=MEM.filter(x=>gkey(x)===k),cur=ms[carIdx(carOf(k))]||ms[0];if(!ms.length)return;
let targets;
if(ms.length>1){const v=await askModal(`${ms.length}枚の写真をどう削除しますか？`,'削除すると元に戻せません。\nスマホに入っている元の写真は消えません。',[{label:'キャンセル',value:null},{label:'表示中の1枚だけ削除',value:'one',danger:true},{label:`${ms.length}枚すべて削除`,value:'all',danger:true}]);if(!v)return;targets=v==='all'?ms:[cur]}
else{if(!await confirmModal(cur.kind==='video'?'この動画を削除しますか？':'この写真を削除しますか？','削除すると元に戻せません。\nスマホに入っている元のファイルは消えません。'))return;targets=[cur]}
let bad=0;for(const m of targets){try{await MDB.doc('memories/'+m.id).delete();if(ASSETS)await ASSETS.delete(m.asset)}catch(err){bad++}}
toast(bad?`${bad}件は削除できませんでした`:(targets.length>1?`${targets.length}枚を削除しました`:'削除しました'))});

const nT=v=>{v=String(v||'').replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[：.]/g,':').trim();if(!v)return '';let m=v.match(/^(\d{1,2}):(\d{2})$/)||v.match(/^(\d{1,2})(\d{2})$/);if(!m)return null;const h=+m[1],mi=+m[2];if(h>29||mi>59)return null;return String(h).padStart(2,'0')+':'+m[2]};
const TAGS=['電車','新幹線','地下鉄','バス','徒歩','飛行機','その他'];
let EDID=null,delArm2=false,PARSED=null,repArm=false;
const curCh=()=>{const n=now();const r=S.plan.find(x=>{const e=x.k==='st'?x.t:(x.to||x.f);return e&&T(ab(x,e))>n});return r?r.ch:(S.chs[S.chs.length-1]||{n:'行き'}).n};
// 時刻から章を決める：その時刻より前にある、いちばん近い予定と同じ章。行きの電車を降りたあとなら、次の「現地」の章
function chFor(t,d){const cs=S.chs.filter(c=>(c.d||0)===(d||0));if(!cs.length)return curCh();
const names=new Set(cs.map(c=>c.n)),rows=S.plan.filter(r=>names.has(r.ch)&&tOf(r)).sort((a,b)=>tOf(a).localeCompare(tOf(b)));
let prev=null;for(const r of rows)if(tOf(r)<=t)prev=r;if(!prev)return cs[0].n;
const i=cs.findIndex(c=>c.n===prev.ch),c=cs[i],nx=cs[i+1];
if(c&&c.ph==='go'&&prev.k==='mv'&&nx&&nx.ph!=='go'&&(prev.to||prev.f)<=t&&!rows.some(r=>r.ch===c.n&&tOf(r)>(prev.to||prev.f)))return nx.n;return prev.ch}
// 時刻の順と章の順がくいちがう予定を、いちばん少ない移動で直す（1日ごと）
function reflow(){let moved=0;const nd=nDays();for(let d=0;d<nd;d++){const cs=S.chs.filter(c=>(c.d||0)===d),idx=new Map(cs.map((c,i)=>[c.n,i]));
const rows=S.plan.map((r,o)=>({r,o})).filter(x=>idx.has(x.r.ch)&&tOf(x.r)).sort((a,b)=>tOf(a.r).localeCompare(tOf(b.r))||a.o-b.o);if(rows.length<2)continue;
const seq=rows.map(x=>idx.get(x.r.ch)),tails=[],tailI=[],prevI=new Array(seq.length).fill(-1);
seq.forEach((v,i)=>{let lo=0,hi=tails.length;while(lo<hi){const m=(lo+hi)>>1;if(tails[m]<=v)lo=m+1;else hi=m}tails[lo]=v;tailI[lo]=i;prevI[i]=lo>0?tailI[lo-1]:-1});
const keep=new Set();for(let i=tailI[tails.length-1];i>=0;i=prevI[i])keep.add(i);
rows.forEach((x,i)=>{if(keep.has(i))return;let j=i-1;while(j>=0&&!keep.has(j))j--;let k=i+1;while(k<rows.length&&!keep.has(k))k++;
const to=j>=0?rows[j].r.ch:rows[k].r.ch;if(x.r.ch!==to){x.r.ch=to;moved++}})}return moved}
function fillCh(sel,v,withNew){const MD=nDays()>1;if($('pchd')){$('pchd').innerHTML=Array.from({length:nDays()},(_,i)=>`<option value="${i}">${i+1}日目</option>`).join('');$('pchd').hidden=!MD;$('pchd').value=String(dayOfCh(v))}sel.innerHTML=S.chs.map(c=>`<option value="${esc(c.n)}">${MD&&!/日目/.test(c.n)?(c.d+1)+'日目・':''}${esc(c.n)}${c.n===PHN[c.ph]?'':'（'+PHN[c.ph]+'の色）'}</option>`).join('')+(withNew?'<option value="__new">＋ 新しい章</option>':'');sel.value=v}
const setK=k=>{$('pform').dataset.k=k;document.querySelectorAll('[name=pk]').forEach(r=>r.checked=r.value===k)};
function openSheet(el,first){el.hidden=false;el._ret=document.activeElement;setTimeout(()=>first&&first.focus(),30)}
function closeSheet(el){el.hidden=true;try{el._ret&&el._ret.focus()}catch(_){}}
function openEditor(id){EDID=id;delArm2=false;const r=id?S.plan.find(x=>x.id===id):null;PSTOPS=null;PEXTRA=null;document.querySelectorAll('#sheet [data-rt]').forEach(b=>{b.open=false;b.querySelector('[data-rtmsg]').textContent='';b.querySelector('[data-rttx]').value=''});$('perr').textContent='';
$('shT').textContent=r?'予定を編集':'予定を追加';$('pdel').hidden=!r;$('pdel').textContent='削除';
fillCh($('pch'),r?r.ch:curCh(),true);$('pch').dataset.auto=r?'':'1';$('pch').onchange=()=>{$('pch').dataset.auto=''};$('pnewch').hidden=true;$('pchn').value='';
const v=(x)=>x||'';setK(r?r.k:'st');
$('pt').value=v(r&&r.t);$('pb').value=r&&r.k==='st'?v(r.b):'';$('pu').value=v(r&&r.u);
$('ptag').value=r&&r.k==='mv'&&TAGS.includes(r.tag)?r.tag:'電車';$('pn').value=v(r&&r.n);$('pmf').value=r&&r.k==='mv'?v(r.f):'';$('pmto').value=r&&r.k==='mv'?v(r.to):'';$('pdest').value=v(r&&r.dest);$('pfrom').value=v(r&&r.from);$('papl').value=v(r&&r.apl);$('pseat').value=v(r&&r.seat);{const fm=r&&S.money.find(m=>m.ref===r.id);$('pfare').value=fm?String(fm.yen):''}$('ppl').value=v(r&&r.pl);
$('peb').value=r&&r.k==='ev'?v(r.b):'';$('pef').value=r&&r.k==='ev'?v(r.f):'';$('peto').value=r&&r.k==='ev'?v(r.to):'';$('pwho').value=v(r&&r.who);
$('pp').value=v(r&&r.p);{const ci=!!(r&&r.k==='st'&&/チェックイン/.test(r.p||''));$('pciL').hidden=!ci;$('ptL').hidden=ci;$('ptT').hidden=true;
document.querySelectorAll('[data-chips=pci] [data-tag]').forEach(b=>b.setAttribute('aria-pressed',String(ci&&!!r.t&&b.dataset.tag===r.t)));
if(ci&&r.t&&!['14:00','15:00','16:00'].includes(r.t)){document.querySelector('[data-chips=pci] [data-tag=other]').setAttribute('aria-pressed','true');$('ptT').hidden=false;$('ptT').value=r.t.length===5&&+r.t.slice(0,2)<24?r.t:''}}
openSheet($('sheet'),document.querySelector('[name=pk]:checked'))}
document.querySelectorAll('[name=pk]').forEach(r=>r.addEventListener('change',()=>setK(r.value)));
document.querySelector('[data-chips=pci]').addEventListener('click',e=>{const b=e.target.closest('[data-tag]');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';
document.querySelectorAll('[data-chips=pci] [data-tag]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(on));const t=b.dataset.tag;
$('ptT').hidden=!(on&&t==='other');$('pt').value=on&&/^\d/.test(t)?t:on&&t==='other'?$('ptT').value:'';if(!$('ptT').hidden)$('ptT').focus()});
$('ptT').addEventListener('input',()=>{$('pt').value=$('ptT').value});
$('pch').addEventListener('change',()=>{$('pnewch').hidden=$('pch').value!=='__new';if(!$('pnewch').hidden)$('pchn').focus()});
$('pform').addEventListener('submit',e=>{e.preventDefault();const k=$('pform').dataset.k;
let ch=$('pch').value;if(ch==='__new'){ch=$('pchn').value.trim();if(!ch){$('perr').textContent='新しい章の名前を入れてください';return}if(!S.chs.find(c=>c.n===ch))S.chs.push({n:ch,ph:$('pchp').value,d:+($('pchd').value||0)})}
const old=EDID?S.plan.find(x=>x.id===EDID):null;const base=old&&old.k===k?Object.assign({},old):{id:old?old.id:'p'+Date.now()};
let r=Object.assign(base,{k,ch,p:$('pp').value.trim()});
const bad=['pt','pmf','pmto','pef','peto'].find(i=>$(i).closest('[data-for]').dataset.for===k&&nT($(i).value)===null);if(bad){$('perr').textContent='時刻は「22:57」や「24:02」のように入れてください';return}
if(k==='st'){const b=$('pb').value.trim();if(!b){$('perr').textContent='名前を入れてください';return}Object.assign(r,{t:nT($('pt').value),b,u:$('pu').value.trim()})}
if(k==='mv'){const n=$('pn').value.trim();if(!n){$('perr').textContent='便名・路線を入れてください（徒歩なら「駅まで歩く」など）';return}const f=nT($('pmf').value),to=nT($('pmto').value);if(f&&to&&to<f){$('perr').textContent='到着が出発より前になっています';return}Object.assign(r,{tag:old&&old.k==='mv'?$('ptag').value:guessTag(n+' '+$('ptag').value),n,f,to,dest:$('pdest').value.trim(),from:$('pfrom').value.trim(),pl:$('ppl').value.trim(),apl:$('papl').value.trim(),seat:$('pseat').value.trim()});if(PSTOPS)r.stops=PSTOPS}
if(k==='ev'){const b=$('peb').value.trim();if(!b){$('perr').textContent='名前を入れてください';return}const f=nT($('pef').value),to=nT($('peto').value);if(f&&to&&to<f){$('perr').textContent='終了が開始より前になっています';return}Object.assign(r,{b,f,to,who:$('pwho').value.trim()})}
if(old)S.plan[S.plan.indexOf(old)]=r;else{if($('pch').dataset.auto==='1'&&tOf(r))r.ch=chFor(tOf(r),dayOfCh(r.ch));S.plan.push(r)}if(PEXTRA&&r.k==='mv'){PEXTRA.forEach((l,i)=>S.plan.push(Object.assign({k:'mv',id:'p'+Date.now()+'x'+i,ch:r.ch},l,l.stops&&l.stops.length?{}:{stops:undefined})));PEXTRA=null}
let fareMsg='';if(r.k==='mv'){const y=parseInt($('pfare').value.replace(/[^\d]/g,''),10),i=S.money.findIndex(m=>m.ref===r.id);
if(y>0){const nm=(r.from&&r.dest?`${r.from}→${r.dest} `:'')+(r.n&&r.n!==r.tag?r.n:(r.tag||'移動'));const e={id:i>=0?S.money[i].id:'f'+r.id,ref:r.id,name:nm.slice(0,60),cat:'交通',yen:y,at:r.id,atl:''};if(i>=0){if(S.money[i].yen!==y)fareMsg='・運賃を直しました';S.money[i]=Object.assign(S.money[i],e)}else{S.money.push(e);fareMsg='・運賃をお金に入れました'}save();drawMoney()}
else if(i>=0){S.money.splice(i,1);save();drawMoney();fareMsg='・運賃をお金から外しました'}}
savePlan();all();snap();closeSheet($('sheet'));toast((old?'保存しました':'予定を追加しました')+fareMsg)});
$('pdel').onclick=()=>{const i=S.plan.findIndex(x=>x.id===EDID);if(i<0)return;const r=S.plan[i];S.plan.splice(i,1);const fi=S.money.findIndex(m=>m.ref===r.id),fm=fi>=0?S.money.splice(fi,1)[0]:null;if(fm){save();drawMoney()}savePlan();all();snap();closeSheet($('sheet'));toast(fm?'予定と運賃を削除しました':'予定を削除しました',()=>{S.plan.splice(i,0,r);if(fm){S.money.splice(fi,0,fm);save();drawMoney()}savePlan();all();snap()})};
$('pcancel').onclick=()=>closeSheet($('sheet'));
$('addPlan').onclick=()=>openEditor(null);
$('qadd').addEventListener('submit',e=>{e.preventDefault();const v=$('qin').value.trim();if(!v)return;const r=parseMemo(v,curCh());
if(!r.items.length){const it={k:'st',id:'p'+Date.now(),ch:curCh(),t:'',b:v};S.plan.push(it)}else{const d0=nDays()>1?+$('qday').value||0:dayOfCh(curCh());r.items.forEach(it=>{const t=tOf(it);if(t)it.ch=chFor(t,d0)});S.plan=S.plan.concat(r.items)}
$('qin').value='';savePlan();all();snap();toast('予定を追加しました');const id=(r.items[0]||{}).id;setTimeout(()=>{const li=id&&document.querySelector(`[data-edit="${id}"]`);if(li){li.scrollIntoView({block:'center',behavior:'smooth'});li.animate&&li.animate([{background:'#fff6d6'},{background:'transparent'}],{duration:1200})}},50)});
$('tripBtn').onclick=()=>{$('tname').value=S.name;$('tdate').value=S.date;$('tend').value=S.end||S.date;$('tplace').value=S.place||'';openSheet($('tsheet'),$('tname'))};
$('tcancel').onclick=()=>closeSheet($('tsheet'));
$('tform').addEventListener('submit',e=>{e.preventDefault();S.name=$('tname').value.trim()||'旅行';if($('tdate').value)S.date=$('tdate').value;{const e=$('tend').value;S.end=e&&e>S.date?e:S.date;const nd=nDays();for(let i=0;i<nd;i++)if(nd>1&&!S.chs.some(c=>(c.d||0)===i))S.chs.push({n:`${i+1}日目`,ph:'here',d:i})}S.place=$('tplace').value.trim();savePlan();all();loadWx();snap();closeSheet($('tsheet'))});
$('tl').addEventListener('click',e=>{if(S.ro)return;if(DRAGGED){DRAGGED=false;return}
const mk=e.target.closest('li.st>.rail,li.ev>.rail');if(mk){const li=mk.closest('[data-edit]'),i=S.plan.findIndex(x=>x.id===li.dataset.edit);if(i<0)return;const r=S.plan[i],old=Object.assign({},r);
const nr=r.k==='st'?Object.assign({},r,{k:'ev',f:r.t||'',to:'',who:r.who||''}):Object.assign({},r,{k:'st',t:r.f||''});if(nr.k==='ev')delete nr.t;else{delete nr.f;delete nr.to}
S.plan[i]=nr;savePlan();all();snap();toast(nr.k==='ev'?`「${r.b}」を★本命にしました`:`「${r.b}」を○予定にしました`,()=>{const j=S.plan.findIndex(x=>x.id===old.id);if(j>=0)S.plan[j]=old;savePlan();all();snap()});return}
const ib=e.target.closest('[data-ins]');if(ib){openIns(ib.dataset.ins);return}const ac=e.target.closest('[data-addch]');if(ac){openEditor(null);$('pch').value=ac.dataset.addch;return}if(e.target.closest('a,summary,details,[data-ch]'))return;const li=e.target.closest('[data-edit]');if(li)openEditor(li.dataset.edit)});
let DRAGGED=false;
(()=>{const tl=$('tl');let lt=0,st=null,drag=null;
const rows=()=>[...tl.querySelectorAll('li[data-edit]')];
const scroller=()=>tl.closest('.pg')||document.scrollingElement;
const cancel=()=>{clearTimeout(lt);st=null};
tl.addEventListener('pointerdown',e=>{if(S.ro||e.button>0)return;const li=e.target.closest('li[data-edit]');if(!li||e.target.closest('a,button,summary,details,.rail'))return;
st={li,x:e.clientX,y:e.clientY,id:e.pointerId};clearTimeout(lt);lt=setTimeout(()=>begin(e),450)});
addEventListener('pointermove',e=>{if(st&&!drag&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>8)cancel();if(drag)move(e.clientY)});
addEventListener('pointerup',()=>{if(drag)drop();else cancel()});addEventListener('pointercancel',()=>{if(drag)end(false);else cancel()});
document.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
function begin(){if(!st)return;const li=st.li,R=li.getBoundingClientRect();drag={li,id:li.dataset.edit,y0:st.y,top:R.top,h:R.height,tgt:null,after:false};window.TLDRAG=true;
try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}document.body.classList.add('tldragging');li.classList.add('lifted');move(st.y)}
function move(y){const d=drag;d.li.style.transform=`translateY(${y-d.y0}px) scale(1.02)`;
const sc=scroller(),vh=innerHeight;if(y<90)sc.scrollTop-=12;else if(y>vh-110)sc.scrollTop+=12;
let best=null,bd=1e9;rows().forEach(li=>{if(li===d.li)return;const R=li.getBoundingClientRect(),m=R.top+R.height/2,dist=Math.abs(y-m);if(dist<bd){bd=dist;best={li,after:y>m}}});
tl.querySelectorAll('.drop-b,.drop-a').forEach(x=>x.classList.remove('drop-b','drop-a'));if(best){best.li.classList.add(best.after?'drop-a':'drop-b');d.tgt=best.li.dataset.edit;d.after=best.after}}
function end(ok){const d=drag;drag=null;st=null;window.TLDRAG=false;document.body.classList.remove('tldragging');tl.querySelectorAll('.drop-b,.drop-a').forEach(x=>x.classList.remove('drop-b','drop-a'));if(d){d.li.classList.remove('lifted');d.li.style.transform=''}return d}
function drop(){const d=end(true);DRAGGED=true;setTimeout(()=>{DRAGGED=false},400);if(!d||!d.tgt||d.tgt===d.id)return;
const before=S.plan.map(r=>Object.assign({},r)),i=S.plan.findIndex(r=>r.id===d.id);if(i<0)return;const r=S.plan.splice(i,1)[0],tg=S.plan.find(x=>x.id===d.tgt);if(!tg){S.plan.splice(i,0,r);return}
r.ch=tg.ch;let j=S.plan.indexOf(tg)+(d.after?1:0);S.plan.splice(j,0,r);
const want=S.plan.indexOf(r);sortPlan();const moved=S.plan.indexOf(r)!==want;savePlan();all();snap();
toast(moved&&tOf(r)?`時刻（${tOf(r)}）の順に並べました`:'予定を動かしました',()=>{S.plan=before;savePlan();all();snap()})}})();
// memo parser
const TM=/(99|\d{1,2})[:：](\d{2})/;
const pad=(h,m)=>h==='99'?'':String(+h).padStart(2,'0')+':'+m;
const TRAIN=/(のぞみ|ひかり|こだま|さくら|みずほ|つばめ|はやぶさ|新幹線|号|線|バス|行き|行|快速|特急|電車|地下鉄|メトロ)/;
function guessTag(x){return /新幹線|のぞみ|ひかり|こだま|さくら|みずほ|はやぶさ/.test(x)?'新幹線':/バス/.test(x)?'バス':/地下鉄|メトロ|東山線|御堂筋/.test(x)?'地下鉄':/徒歩|歩く/.test(x)?'徒歩':/飛行機|便/.test(x)?'飛行機':'電車'}
function guessPh(n){return /帰/.test(n)?'home':/前|準備/.test(n)?'pre':/行き|往路/.test(n)?'go':'here'}
// メモを予定に変える。時刻のない行も、ひとつずつの予定として順番どおりに残す
// ・「到着次第」「〜終了後」のような行 → 次の予定のメモ
// ・「あれば」「できれば」「※」で始まる行 → ひとつ前の予定のメモ
// ・「栄駅〜名古屋駅」だけの行 → 次の移動の出発駅・到着駅
function parseMemo(txt,defCh){const items=[],chs=[],goods=[];let ch=defCh,mode='plan',pend=null,skipped=0,id=Date.now(),notes=[],route=null;
const J=(a,b)=>!a?b:!b?a:/[^\x00-\x7f]$/.test(a)&&/^[^\x00-\x7f]/.test(b)?a+b:a+' '+b;
let exp=false;const push=it=>{if(notes.length){it.p=notes.join('・')+(it.p?'・'+it.p:'');notes=[]}if(exp)it.exp=true;items.push(it);return it};
const nid=()=>'q'+(id++);
const st=x=>x.replace(/駅$/,'').trim();
const RT=/^(.{1,10}?)駅?\s*[〜~～ー\-→]\s*(.{1,10}?)駅?(?:へ向かう|へ|まで)?$/;
const seatOf=x=>{const m=x.match(/(自由席|指定席|グリーン車|\d+号車\s*\d+番?[A-E]?席?)/);return m?m[1]:''};
const isMv=x=>!/までの|探す|買う|食べる|見る/.test(x)&&(TRAIN.test(x)||/線|乗る|乗車|乗り換え|新幹線/.test(x));
function mkMv(text,t,from){let n=text,dest='',fr=from||'';const r=n.match(/(\S{1,10}?)駅?\s*[〜~～→]\s*(\S{1,10}?)駅?(?:へ向かう|へ|まで)?(?=\s|$)/);
if(r){fr=fr||st(r[1]);dest=st(r[2]);n=n.replace(r[0],' ')}
const fm=n.match(/(\S{1,10}?)駅?発/);if(fm){fr=fr||st(fm[1]);n=n.replace(fm[0],' ')}
const seat=seatOf(n);if(seat)n=n.replace(seat,' ');
n=n.replace(/に?(乗る|乗車|乗り換え)/g,' ').replace(/\s+/g,' ').replace(/^に\s*/,'').trim()||'移動';
if(route){fr=fr||route[0];dest=dest||route[1];route=null}
const mv={k:'mv',id:nid(),ch,tag:guessTag(text),f:t||'',to:'',n};if(fr)mv.from=fr;if(dest)mv.dest=dest;if(seat)mv.seat=seat;
const pl=text.match(/(\d+[・,]?\d*番(?:線|のりば))/);if(pl)mv.pl=pl[1];return mv}
for(let raw of txt.split(/\r?\n/)){let l=raw.replace(/^[\s◦•・\-*|｜📌￼▪︎●○]+/u,'').replace(/[\s　]+/g,' ').trim();if(!l||/^\|+$/.test(l))continue;
if(/^持ち物$/.test(l)){mode='items';continue}
// 【帰り】の新幹線 → 章は「帰り」
const hb=l.match(/^【([^】]+)】/);
const hd=hb?[l,hb[1]]:(l.match(/^(?:#+\s*|■\s*)(.+)$/)||(/^(行き|帰り|現地|往路|復路|出発前|\d日目)$/.test(l)?[l,l]:null));
if(hd){ch=hd[1].trim();exp=true;mode='plan';if(!chs.find(c=>c.n===ch))chs.push({n:ch,ph:guessPh(ch)});continue}
if(mode==='items'&&!TM.test(l)){goods.push(l);continue}
mode='plan';
const rg=l.match(/(99|\d{1,2})[:：](\d{2})\s*[-〜~～]\s*(99|\d{1,2})[:：](\d{2})\s*(.*)/);
if(rg){const b=(l.slice(0,rg.index)+' '+rg[5]).trim()||'予定';push({k:'ev',id:nid(),ch,f:pad(rg[1],rg[2]),to:pad(rg[3],rg[4]),b});pend=null;continue}
const m=l.match(TM);
if(!m){
if(l.length<=14&&/(次第|終了後|のあと|の後|以降|ごろ|頃)$/.test(l)){notes.push(l);continue}
if(/^(あれば|できれば|余裕があれば|もし|※)/.test(l)){const last=items[items.length-1];if(last)last.p=(last.p?last.p+'・':'')+l;else notes.push(l);continue}
const r=l.match(RT);if(r&&!isMv(l)){route=[st(r[1]),st(r[2])];continue}
if(isMv(l)){push(mkMv(l,'',''));pend=null;continue}
push({k:'ev',id:nid(),ch,f:'',to:'',b:l});pend=null;continue}
const t=pad(m[1],m[2]),before=l.slice(0,m.index).trim(),after=l.slice(m.index+m[0].length).trim();
const pre=/[〜~～]$/.test(before),b0=before.replace(/[〜~～]$/,'').trim();
let rest=after.replace(/^(発|着|までに|まで)\s*/,'').trim(),suf=(after.match(/^(発|着|までに|まで)/)||[''])[0];
const txt2=J(b0,rest);
if(suf==='着'&&pend&&!pend.to){pend.to=t;if(!pend.dest)pend.dest=st(txt2);pend=null;continue}
if(pre||suf==='までに'||suf==='まで'||/までに/.test(rest)){if(!/乗る/.test(l)){push({k:'st',id:nid(),ch,t,b:txt2.replace(/までに/,'').trim()||'出発',u:'までに'});pend=null;continue}}
if(suf==='発'||isMv(l)){
// 「名古屋19:03 ひかり721号」→ 名古屋 を出発駅に
const from=suf==='発'?st(b0):(!isMv(b0)&&b0&&b0.length<=8?st(b0):'');
const text=suf==='発'?rest:(from?rest:J(b0,rest));
const mv=push(mkMv(text||'移動',t,from));pend=mv;continue}
push({k:'st',id:nid(),ch,t,b:txt2||(suf==='着'?'到着':'地点')});pend=null}
if(notes.length){const last=items[items.length-1];if(last)last.p=(last.p?last.p+'・':'')+notes.join('・');else skipped+=notes.length}
return {items,chs,goods,skipped}}
const kindL={st:'地点',mv:'移動',ev:'予定'};
function showParsed(){const P=PARSED;if(!P)return;
$('pprev').innerHTML=P.items.map(r=>`<li><i>${kindL[r.k]}</i><b>${r.k==='st'?(r.t?hh(r.t):'—'):(r.f?hh(r.f):'—')}</b><span>${esc(r.k==='mv'?(r.from||r.dest?`${r.from||'?'} → ${r.dest||'?'}　`:'')+r.n+(r.seat?' '+r.seat:'')+(r.to?` ${hh(r.to)}着`:''):r.b+(r.k==='ev'&&r.to?`（〜${hh(r.to)}）`:'')+(r.u?' '+r.u:''))}<br><small style="color:var(--sub)">章：${esc(r.ch)}${r.p?'　メモ：'+esc(r.p):''}</small></span></li>`).join('');
$('pinfo').textContent=P.items.length?`予定 ${P.items.length}件${P.goods.length?`・持ち物 ${P.goods.length}件`:''}を読み取りました${P.skipped?`（読み取れなかった行 ${P.skipped}）`:''}。内容を確かめてから追加してください。`:'予定を読み取れませんでした。時刻（例：15:30）が入った行があるか確かめてください。';
$('pappend').hidden=!P.items.length;$('preplace').hidden=!P.items.length;repArm=false;$('preplace').textContent='置き換える'}
$('pasteBtn').onclick=()=>{PARSED=null;$('pprev').innerHTML='';$('pinfo').textContent='';$('pappend').hidden=$('preplace').hidden=true;fillCh($('pmch'),curCh(),false);openSheet($('psheet'),$('pmemo'))};
$('pparse').onclick=()=>{PARSED=parseMemo($('pmemo').value,$('pmch').value);showParsed()};
let INSAT=null;
// 「編集」を押したときだけ、行のあいだに＋を出す
$('tlEdit').onclick=()=>{const on=!document.body.classList.contains('tledit-on');document.body.classList.toggle('tledit-on',on);$('tlEdit').setAttribute('aria-pressed',String(on));$('tlEdit').textContent=on?'完了':'編集する';if(on)toast('＋を押すと、そこに予定を足せます')};
function openIns(id){const r=S.plan.find(x=>x.id===id);if(!r)return;INSAT=id;$('iin').value='';
$('isT').textContent=`「${(r.k==='mv'?(r.from&&r.dest?r.from+' → '+r.dest:r.n):r.b)||'予定'}」のあとに足す`;openSheet($('isheet'),$('iin'))}
$('iform').addEventListener('submit',e=>{e.preventDefault();const v=$('iin').value.trim();if(!v)return;const at=S.plan.find(x=>x.id===INSAT);if(!at){closeSheet($('isheet'));return}
const ls=v.split(/\r?\n/).filter(x=>x.trim());let pos=S.plan.indexOf(at)+1,n=0;
for(const l of ls){const P=parseMemo(l,at.ch);const it=P.items.length?P.items:[{k:'ev',id:'p'+Date.now()+n,ch:at.ch,f:'',to:'',b:l.trim()}];
it.forEach(r=>{delete r.exp;if(tOf(r))r.ch=chFor(tOf(r),dayOfCh(at.ch));else r.ch=at.ch;S.plan.splice(pos++,0,r);n++})}
savePlan();all();snap();closeSheet($('isheet'));toast(`${n}件を足しました`)});
$('icancel').onclick=()=>closeSheet($('isheet'));
$('isheet').addEventListener('click',e=>{if(e.target===$('isheet'))closeSheet($('isheet'))});$('isheet').addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet($('isheet'))});
let MERGED=[0,0];
function mergeParsed(replace){const P=PARSED;if(!P)return;
if(replace){P.items.forEach(r=>delete r.exp);const used=[...new Set(P.items.map(r=>r.ch))];S.chs=used.map(n=>S.chs.find(c=>c.n===n)||P.chs.find(c=>c.n===n)||{n,ph:guessPh(n)});S.plan=P.items}
else{for(const c of P.chs)if(!S.chs.find(x=>x.n===c.n))S.chs.push(c);
const d0=nDays()>1?+$('qday').value||0:dayOfCh($('pmch').value),it=P.items;
it.forEach(r=>{if(!r.exp&&tOf(r))r.ch=chFor(tOf(r),d0)});
{let pv=null;const fix=r=>!r.exp&&!tOf(r);it.forEach(r=>{if(fix(r)){if(pv)r.ch=pv}else pv=r.ch});let nx=null;for(let i=it.length-1;i>=0;i--){const r=it[i];if(fix(r)&&!it.slice(0,i).some(x=>!fix(x))&&nx)r.ch=nx;if(!fix(r))nx=r.ch}}
it.forEach(r=>delete r.exp);
// 同じ予定がすでにあれば、足さずに中身を新しくする（同じメモを何度読み込んでも二重にならない）
const nm=r=>String(r.k==='mv'?r.n:r.b||'').replace(/[\s　・]/g,'').replace(/駅/g,''),same=(a,b)=>a.k===b.k&&(tOf(a)||'')===(tOf(b)||'')&&(nm(a)===nm(b)||(a.k==='mv'&&!!tOf(a)));
let up=0;const add=[];it.forEach(r=>{const x=S.plan.find(y=>same(y,r));if(x){const keep={id:x.id,ch:x.ch};Object.assign(x,r,keep);up++}else add.push(r)});
S.plan=S.plan.concat(add);MERGED=[add.length,up]}
for(const g of P.goods)if(!S.items.find(i=>i.name===g))S.items.push({id:'g'+Date.now()+Math.random().toString(36).slice(2,6),name:g,cat:'need'});
savePlan();all();snap();closeSheet($('psheet'));$('pmemo').value='';if(!replace)toast(MERGED[1]?`${MERGED[0]}件を追加、${MERGED[1]}件はすでにあったので更新しました`:`${MERGED[0]}件を追加しました`)}
$('pappend').onclick=()=>mergeParsed(false);
$('preplace').onclick=async()=>{if(await confirmModal('いまの予定と置き換えますか？','今入っている予定は消えて、読み取った予定だけになります。','置き換える'))mergeParsed(true)};
$('pcancel2').onclick=()=>closeSheet($('psheet'));
[$('sheet'),$('psheet'),$('tsheet')].forEach(sh=>{sh.addEventListener('click',e=>{if(e.target===sh)closeSheet(sh)});sh.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet(sh)})});

let toastTm=0,toastUndo=null;
function toast(msg,undo){toastUndo=undo||null;$('toastT').textContent=msg;$('toastU').hidden=!undo;$('toast').hidden=false;clearTimeout(toastTm);toastTm=setTimeout(()=>{$('toast').hidden=true;toastUndo=null},undo?6000:2200)}
$('toastU').onclick=()=>{const u=toastUndo;$('toast').hidden=true;toastUndo=null;if(u)u()};
function askModal(title,body,btns){return new Promise(res=>{const m=$('modal'),ret=document.activeElement;$('mdT').textContent=title;$('mdB').textContent=body;$('modal').style.zIndex='60';
const box=$('mdBtns');box.classList.toggle('vert',btns.length>2);box.innerHTML=btns.map((b,i)=>`<button type="button" data-i="${i}"${b.danger?' class="danger"':''}>${esc(b.label)}</button>`).join('');m.hidden=false;
const all=[...box.querySelectorAll('button')];setTimeout(()=>all[0].focus(),20);
const done=v=>{m.hidden=true;box.onclick=m.onclick=m.onkeydown=null;try{ret&&ret.focus()}catch(_){}res(v)};
box.onclick=e=>{const b=e.target.closest('button');if(b)done(btns[+b.dataset.i].value)};m.onclick=e=>{if(e.target===m)done(null)};
m.onkeydown=e=>{if(e.key==='Escape')done(null);if(e.key==='Tab'){e.preventDefault();const i=all.indexOf(document.activeElement);all[(i+(e.shiftKey?all.length-1:1))%all.length].focus()}}})}
const confirmModal=(title,body,ok)=>askModal(title,body,[{label:'キャンセル',value:false},{label:ok||'削除する',value:true,danger:true}]).then(v=>!!v);

function all(){if(!S.ro&&S.plan.length>1){fixChs();if(reflow()&&!S.tmp){saveLocal();PEND={tid:S.tid,data:tripData()};clearTimeout(saveTm);saveTm=setTimeout(flush,400)}}document.body.classList.toggle('ro',!!S.ro);document.body.classList.toggle('rotmp',!!S.tmp);$('robar').hidden=!S.ro;$('robarT').textContent=S.tmp?'見る専用（リンクから開いています）':'見る専用（予定は送った人が変えます）';recompute();$('dm').max=nDays()*1440+120;{const nd=nDays(),q=$('qday'),v=q.value;q.hidden=nd<2;if(nd>1){q.innerHTML=Array.from({length:nd},(_,i)=>`<option value="${i}">${i+1}日目</option>`).join('');const t0=todayJ(),cur=S.date<=t0&&t0<=S.end?dayDiff(t0,S.date):0;q.value=v!==''&&+v<nd&&q.dataset.trip===S.tid?v:String(cur);q.dataset.trip=S.tid}}drawMoney();drawNext();drawTL();drawItems();drawEd();$('dmt').textContent=S.demo?`試している時刻：${dlabel()} ${Math.floor(S.dm/60)}:${String(S.dm%60).padStart(2,'0')}`:'いまの時刻で表示中'}

document.addEventListener('click',e=>{
const it=e.target.closest('.it');if(it){const i=S.items.find(x=>x.id===it.dataset.id);i.done=!i.done;save();drawItems();drawNext();snap();return}
const m=e.target.closest('[data-must]');if(m){const i=S.items.find(x=>x.id===m.dataset.must);i.must=!i.must;save();drawItems();drawEd();snap();return}
const d=e.target.closest('[data-del]');if(d){const i=S.items.findIndex(x=>x.id===d.dataset.del);if(i<0)return;const r=S.items[i];S.items.splice(i,1);save();all();snap();toast(`「${r.name}」を削除しました`,()=>{S.items.splice(i,0,r);save();all();snap()});return}
const pk=e.target.closest('[data-peek]');if(pk){S.peek=+pk.dataset.peek===S.peek?null:+pk.dataset.peek;drawNext();return}
const chb=e.target.closest('[data-ch]');if(chb){const c=S.chs.find(x=>x.n===chb.dataset.ch);S.open=S.open||{};const k=S.tid+'|'+chb.dataset.ch,li=chb.closest('li'),was=!li.classList.contains('chx');S.open[k]=!was;drawTL();return}
const md=e.target.closest('[data-mdel]');if(md){const i=S.money.findIndex(x=>x.id===md.dataset.mdel);if(i<0)return;const r=S.money[i];S.money.splice(i,1);save();drawMoney();snap();toast('使った金額を削除しました',()=>{S.money.splice(i,0,r);save();drawMoney();snap()});return}
const t=e.target.closest('#tabs button');if(t){goto(+t.dataset.i);return}
});
$('prevBack').onclick=()=>{S.peek=null;drawNext()};
const fl=()=>$('next').classList.toggle('back');
const RM=matchMedia('(prefers-reduced-motion:reduce)');
const EASE='cubic-bezier(.22,.9,.24,1)';
const setT=(el,t,dur,op)=>{el.style.transition=dur?`transform ${dur}ms ${EASE},opacity ${dur}ms ${EASE}`:'none';el.style.transform=t;if(op!=null)el.style.opacity=op};
const clearT=el=>{el.style.transition='none';el.style.transform='';el.style.opacity=''};
let busy=false;
function target(d){const last=Math.min(CI+3,PH.length-1);let t=PI+d;if(t>last)t=d>1?last:CI;if(t<CI)return null;return t}
function apply(t){S.peek=t===CI?null:t;$('next').classList.remove('back');drawNext()}
function shift(d,fromDrag){const t=target(d);if(t==null||busy){if(fromDrag)springBack();return}
const c=$('next'),b1=$('bk1'),b2=$('bk2');
if(RM.matches||d<0){apply(t);clearT(c);clearT(b1);clearT(b2);return}
busy=true;const dur=300;
setT(c,`translateY(${c.offsetHeight*0.9}px) rotate(3deg) scale(.94)`,dur,0);
if(!b1.hidden)setT(b1,'translateY(0) scale(1)',dur);
if(!b2.hidden)setT(b2,'translateY(26px) scale(.985)',dur);
setTimeout(()=>{apply(t);clearT(b1);clearT(b2);setT(c,'translateY(0) scale(.98)',0,0);
requestAnimationFrame(()=>requestAnimationFrame(()=>{setT(c,'translateY(0) scale(1)',180,1);setTimeout(()=>{clearT(c);busy=false},200)}))},dur)}
function springBack(){const c=$('next');setT(c,'translateY(0)',320,1);setT($('bk1'),'',320);setT($('bk2'),'',320);setTimeout(()=>{clearT(c)},340)}
{const c=$('next'),b1=$('bk1'),b2=$('bk2');let st=null,raf=0;const STEP=44;
const last=()=>Math.min(CI+3,PH.length-1);
const nudge=d=>{setT(c,`translateY(${d*10}px)`,0);requestAnimationFrame(()=>requestAnimationFrame(()=>setT(c,'translateY(0)',160)))};
const paint=()=>{raf=0;if(!st||!st.drag)return;const raw=Math.trunc(st.dy/STEP);let idx=Math.max(CI,Math.min(last(),st.base+raw));
if(idx!==PI){const d=idx>PI?1:-1;apply(idx);nudge(d)}else{const r=st.dy-raw*STEP;c.style.transition='none';c.style.transform=`translateY(${r*.25}px)`}};
const begin=(x,y)=>{if(busy)return;st={x,y,dy:0,drag:false,base:PI}};
const move=(x,y,ev)=>{if(!st)return;const dx=x-st.x,dy=y-st.y;if(!st.drag&&Math.abs(dy)>6&&Math.abs(dy)>Math.abs(dx))st.drag=true;
if(st.drag){ev&&ev.cancelable&&ev.preventDefault();st.dy=dy;if(!raf)raf=requestAnimationFrame(paint)}};
const end=()=>{if(!st)return;const {drag}=st;st=null;if(!drag){fl();return}setT(c,'translateY(0)',200)};
c.addEventListener('touchstart',e=>{const t=e.touches[0];begin(t.clientX,t.clientY)},{passive:true});
c.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY,e)},{passive:false});
c.addEventListener('touchend',e=>{e.cancelable&&e.preventDefault();end()},{passive:false});
c.addEventListener('touchcancel',()=>{st=null;springBack()});
c.addEventListener('mousedown',e=>begin(e.clientX,e.clientY));
addEventListener('mousemove',e=>{if(st)move(e.clientX,e.clientY,e)});
addEventListener('mouseup',()=>{if(st)end()});
$('bk1').addEventListener('click',()=>shift(1));$('bk2').addEventListener('click',()=>shift(2));
c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fl()}if(e.key==='ArrowDown'){e.preventDefault();shift(1)}if(e.key==='ArrowUp'){e.preventDefault();shift(-1)}}}
$('editBtn').onclick=()=>{S.edit=true;drawEd();snap()};
$('doneBtn').onclick=()=>{S.edit=false;drawEd();snap();$('editBtn').focus()};
$('addf').addEventListener('submit',e=>{e.preventDefault();const v=$('addi').value.trim();if(!v)return;S.items.push(Object.assign({id:'u'+Date.now(),name:v,cat:CATS[S.sel].id,must:false},S.ro?{mine:true}:{}));$('addi').value='';save();all();snap()});
$('budf').addEventListener('submit',e=>{e.preventDefault();const v=$('budi').value;S.budget=v===''?null:Math.max(0,+v);save();drawMoney();snap();toast(S.budget==null?'予算を消しました':'予算を保存しました')});
$('mscn').addEventListener('change',()=>{$('mscn').dataset.touched=1;$('mscl').hidden=$('mscn').value!=='custom';if(!$('mscl').hidden)$('mscl').focus()});
// 使った金額の編集：上の入力欄に読み込んで、保存で書き換える
let MEDIT=null;const mEditEnd=()=>{MEDIT=null;$('mamt').value='';$('mname').value='';$('mscl').value='';$('mscl').hidden=true;delete $('mscn').dataset.touched;$('maddb').textContent='使った金額を追加';$('mcancel').hidden=true;drawMoney()};
$('mcancel').onclick=mEditEnd;
$('mlist').addEventListener('click',e=>{const b=e.target.closest('[data-medt]');if(!b)return;const m=S.money.find(x=>x.id===b.dataset.medt);if(!m)return;MEDIT=m.id;
$('mamt').value=m.yen;$('mcat').value=m.cat;$('mname').value=m.name;if([...$('mscn').options].some(o=>o.value===m.at))$('mscn').value=m.at;$('mscn').dataset.touched=1;$('mscl').value=m.atl||'';$('mscl').hidden=m.at!=='custom';
$('maddb').textContent='変更を保存';$('mcancel').hidden=false;drawMoney();$('maddf').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>$('mamt').focus({preventScroll:true}),300)});
$('maddf').addEventListener('submit',e=>{e.preventDefault();const v=+$('mamt').value;if(!v)return;
if(MEDIT){const m=S.money.find(x=>x.id===MEDIT);if(m){Object.assign(m,{name:$('mname').value.trim()||$('mcat').value,cat:$('mcat').value,yen:v,at:$('mscn').value,atl:$('mscn').value==='custom'?$('mscl').value.trim():''});save();snap();toast('変更を保存しました')}mEditEnd();return}
S.money.push({id:'u'+Date.now(),name:$('mname').value.trim()||$('mcat').value,cat:$('mcat').value,yen:v,at:$('mscn').value,atl:$('mscn').value==='custom'?$('mscl').value.trim():''});$('mamt').value='';$('mname').value='';$('mscl').value='';delete $('mscn').dataset.touched;save();drawMoney();snap();toast(`${yen(v)}を追加しました`)});
$('demo').onchange=e=>{S.demo=e.target.checked;all();snap()};
$('dm').oninput=e=>{S.dm=+e.target.value;if(!S.demo){S.demo=true;$('demo').checked=true}all();snap()};

const W=$('wheel');let drag=false;
const ang=e=>{const r=W.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI+90};
const follow=e=>{let a=ang(e);let d=a-S.rot;d=((d%360)+540)%360-180;S.rot+=d;light()};
W.addEventListener('pointerdown',e=>{drag=true;W.setPointerCapture(e.pointerId);$('spot').style.transition='none';follow(e)});
W.addEventListener('pointermove',e=>{if(drag)follow(e)});
W.addEventListener('pointerup',()=>{if(!drag)return;drag=false;$('spot').style.transition='';S.rot=Math.round(S.rot/72)*72;drawEd();snap()});
W.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowDown'){goto((S.sel+1)%5);e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){goto((S.sel+4)%5);e.preventDefault()}});

const TABS=[...document.querySelectorAll('.tabs2 a')],PG=$('pager'),P1=$('pg1'),DOTS=[...document.querySelectorAll('.dots3 button')];
const pgIdx=()=>Math.round(PG.scrollLeft/Math.max(1,PG.clientWidth));
const goPg=i=>PG.scrollTo({left:i*PG.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const spy=()=>{const pi=pgIdx();DOTS.forEach((b,i)=>b.setAttribute('aria-current',i===pi));let cur;
if(pi===1)cur=TABS.find(a=>a.hash==='#sec-mo');else if(pi===2)cur=TABS.find(a=>a.hash==='#sec-rv');else{cur=TABS[0];for(const a of TABS.slice(0,3)){const el=document.querySelector(a.hash);if(el&&el.getBoundingClientRect().top<innerHeight*0.4)cur=a}}
TABS.forEach(a=>a.setAttribute('aria-current',a===cur))};
TABS.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const h=a.hash;if(h==='#sec-mo')return goPg(1);if(h==='#sec-rv')return goPg(2);if(pgIdx()!==0)goPg(0);const el=h==='#sec-tl'?(document.querySelector('#tl .now')||document.querySelector('#tl li:not(.done):not(.chx):not(.ch)')||document.querySelector(h)):document.querySelector(h);P1.scrollTo({top:h==='#top'?0:el.getBoundingClientRect().top-P1.getBoundingClientRect().top+P1.scrollTop-12,behavior:'smooth'})}));
DOTS.forEach(b=>b.addEventListener('click',()=>goPg(+b.dataset.pg)));
addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea,[role=listbox],.sheet'))return;if(e.key==='ArrowRight'){goPg(Math.min(2,pgIdx()+1))}if(e.key==='ArrowLeft'){goPg(Math.max(0,pgIdx()-1))}});
const TB=$('topbar');const tbUpd=()=>{const show=$('tlist').hidden&&(pgIdx()!==0||P1.scrollTop>260);TB.hidden=!show;if(show){const p=PH[CI]||{};$('topt').textContent=`${S.name} ${dlabel()}`+(p.big?`・${p.big}${p.u||''} ${p.ttl||''}`:'')}};
TB.onclick=()=>{const sm=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';if(pgIdx()!==0)goPg(0);P1.scrollTo({top:0,behavior:sm});S.peek=null;drawNext();setTimeout(()=>$('next').focus({preventScroll:true}),400)};
document.querySelectorAll('.pg').forEach(el=>el.addEventListener('scroll',tbUpd,{passive:true}));PG.addEventListener('scroll',tbUpd,{passive:true});
PG.addEventListener('scroll',spy,{passive:true});P1.addEventListener('scroll',spy,{passive:true});spy();tbUpd();

const H=null;
function snap(){H?.snapshot?.(()=>({name:S.name,date:S.date,plan:S.plan,chs:S.chs,items:S.items,money:S.money,budget:S.budget,demo:S.demo,dm:S.dm,rot:S.rot,edit:S.edit}))}
function start(d){if(d&&Array.isArray(d.items))Object.assign(S,d);if(S.budget!=null)$('budi').value=S.budget;$('demo').checked=S.demo;$('dm').value=S.dm;all();setInterval(()=>{if(!S.demo){drawNext();drawTL()}},15000)}

// ===== 天気（Open-Meteo・登録不要の無料API） =====
// 旅行先の天気：場所の名前だけを送る。現在地の天気：座標を約1kmに丸めて送り、どこにも保存しない。
const WXC={0:'晴れ',1:'晴れ',2:'くもり時々晴れ',3:'くもり',45:'霧',48:'霧',51:'小雨',53:'小雨',55:'雨',56:'みぞれ',57:'みぞれ',61:'雨',63:'雨',65:'強い雨',66:'みぞれ',67:'みぞれ',71:'雪',73:'雪',75:'大雪',77:'雪',80:'にわか雨',81:'にわか雨',82:'激しい雨',85:'にわか雪',86:'にわか雪',95:'雷雨',96:'雷雨',99:'雷雨'};
let WXD=null,WXHERE=null;
const wxPlace=()=>(S.place||S.name||'').replace(/[（(].*?[）)]/g,'').trim();
const todayJ=()=>new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const dayDiff=(a,b)=>Math.round((new Date(a+'T00:00:00Z')-new Date(b+'T00:00:00Z'))/864e5);
async function getJSON(url){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);
try{const r=await fetch(url,{signal:ac.signal,referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store'});if(!r.ok)throw new Error('http '+r.status);return await r.json()}finally{clearTimeout(t)}}
// よく行く地名は手元の表で引く（外に名前を送らずに済み、日本語の地名で見つからないことも防ぐ）
const GEO_JP={'札幌':[43.06,141.35],'函館':[41.77,140.73],'小樽':[43.19,141],'旭川':[43.77,142.37],'青森':[40.82,140.74],'盛岡':[39.7,141.15],'仙台':[38.27,140.87],'秋田':[39.72,140.1],'山形':[38.24,140.36],'福島':[37.75,140.47],'水戸':[36.37,140.47],'宇都宮':[36.56,139.88],'日光':[36.75,139.6],'前橋':[36.39,139.06],'高崎':[36.32,139],'さいたま':[35.86,139.65],'大宮':[35.91,139.62],'千葉':[35.61,140.12],'舞浜':[35.63,139.88],'東京':[35.68,139.77],'新宿':[35.69,139.7],'渋谷':[35.66,139.7],'池袋':[35.73,139.71],'上野':[35.71,139.77],'秋葉原':[35.7,139.77],'お台場':[35.63,139.78],'横浜':[35.44,139.64],'川崎':[35.53,139.7],'鎌倉':[35.32,139.55],'箱根':[35.23,139.1],'新潟':[37.92,139.04],'富山':[36.7,137.21],'金沢':[36.56,136.66],'福井':[36.06,136.22],'甲府':[35.66,138.57],'長野':[36.65,138.18],'軽井沢':[36.34,138.63],'岐阜':[35.42,136.76],'静岡':[34.98,138.38],'浜松':[34.71,137.73],'名古屋':[35.17,136.88],'栄':[35.17,136.91],'津':[34.73,136.51],'伊勢':[34.49,136.71],'大津':[35.02,135.85],'京都':[35.01,135.77],'大阪':[34.69,135.5],'梅田':[34.7,135.5],'難波':[34.66,135.5],'なんば':[34.66,135.5],'ユニバ':[34.67,135.43],'神戸':[34.69,135.19],'三ノ宮':[34.69,135.2],'三宮':[34.69,135.2],'姫路':[34.83,134.69],'明石':[34.65,134.99],'奈良':[34.69,135.8],'和歌山':[34.23,135.17],'白浜':[33.68,135.35],'鳥取':[35.5,134.24],'松江':[35.47,133.05],'出雲':[35.37,132.75],'岡山':[34.66,133.92],'倉敷':[34.6,133.77],'広島':[34.39,132.46],'宮島':[34.3,132.32],'尾道':[34.41,133.2],'山口':[34.19,131.47],'下関':[33.96,130.94],'徳島':[34.07,134.56],'高松':[34.34,134.05],'松山':[33.84,132.77],'高知':[33.56,133.53],'福岡':[33.59,130.4],'博多':[33.59,130.42],'天神':[33.59,130.4],'北九州':[33.88,130.88],'小倉':[33.88,130.88],'佐賀':[33.25,130.3],'長崎':[32.75,129.88],'熊本':[32.8,130.71],'大分':[33.24,131.61],'別府':[33.28,131.49],'宮崎':[31.91,131.42],'鹿児島':[31.6,130.56],'那覇':[26.21,127.68],'沖縄':[26.21,127.68]};
function geoLocal(name){const n=String(name).replace(/[都府県市駅]$/,'').replace(/\s/g,'');if(GEO_JP[n])return {lat:GEO_JP[n][0],lon:GEO_JP[n][1],label:n};
const k=Object.keys(GEO_JP).filter(x=>x.length>=2&&n.startsWith(x)).sort((a,b)=>b.length-a.length)[0];return k?{lat:GEO_JP[k][0],lon:GEO_JP[k][1],label:k}:null}
async function geocode(name){const lc=geoLocal(name);if(lc)return lc;const key='tabibi-geo:'+name;try{const c=JSON.parse(localStorage.getItem(key)||'null');if(c&&typeof c.lat==='number')return c}catch(e){}
const j=await getJSON('https://geocoding-api.open-meteo.com/v1/search?count=1&language=ja&format=json&name='+encodeURIComponent(name));
const g=j&&Array.isArray(j.results)&&j.results[0];if(!g||typeof g.latitude!=='number')return null;
const v={lat:+g.latitude.toFixed(2),lon:+g.longitude.toFixed(2),label:String(g.name||name)};try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}return v}
const fmtWx=w=>`<b>${esc(WXC[w.code]??'—')}</b> ${Math.round(w.max)}℃／${Math.round(w.min)}℃${w.pop!=null?'・降水'+w.pop+'%':''}${w.past&&w.rain>=1?'・降水量 '+Math.round(w.rain)+'mm':''}`;
function wxCardHTML(){if(!WXD||WXD.place!==wxPlace())return '';
if(WXD.past)return `<p class="wx">${esc(WXD.label)}の当日は${fmtWx(WXD)}</p>`;
const t=new Date(WXD.at);return `<p class="wx">${esc(WXD.label)}は${fmtWx(WXD)}<br><span>${t.getMonth()+1}/${t.getDate()} ${t.getHours()}:${String(t.getMinutes()).padStart(2,'0')}時点の予報</span></p>`}
function drawWx(msg){const el=$('wx');if(!el)return;let s='';
if(msg)s=`<span>${esc(msg)}</span>`;else if(WXD&&WXD.place===wxPlace())s=`<span>${esc(WXD.label)}${WXD.past?' 当日は':''} ${fmtWx(WXD)}</span>`;
// 現在地の天気は出さない。行き先の天気だけ
el.innerHTML=s;el.hidden=!s}
async function loadWx(){const place=wxPlace(),t0=todayJ(),date=S.date<=t0&&t0<=(S.end||S.date)?t0:S.date;if(!place)return drawWx('');
const d=dayDiff(date,todayJ());if(d<0&&S.wxlog&&S.wxlog.date===date){WXD=Object.assign({},S.wxlog,{place,past:true});drawWx();drawNext();return}
if(d<-60){WXD=null;drawWx('');drawNext();return}
if(d>15){WXD=null;drawWx(`天気予報は旅行の16日前から出ます`);drawNext();return}
const ck='tabibi-wx:'+place+':'+date;try{const c=JSON.parse(sessionStorage.getItem(ck)||'null');if(c&&Date.now()-c.at<36e5){WXD=c;drawWx();drawNext();return}}catch(e){}
try{const g=await geocode(place);if(!g){drawWx(`「${place}」では天気が見つかりません（✎で場所を変更）`);return}
const j=await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${g.lat}&longitude=${g.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,${d<0?'precipitation_sum':'precipitation_probability_max'}&timezone=Asia%2FTokyo&start_date=${date}&end_date=${date}`);
const y=j&&j.daily;if(!y||!Array.isArray(y.weather_code)||!y.weather_code.length)throw new Error('no data');
WXD={past:d<0,place,date,label:g.label,code:y.weather_code[0],max:y.temperature_2m_max[0],min:y.temperature_2m_min[0],pop:d<0?null:(y.precipitation_probability_max?.[0]??null),rain:d<0&&Array.isArray(y.precipitation_sum)?y.precipitation_sum[0]:null,at:Date.now()};
try{sessionStorage.setItem(ck,JSON.stringify(WXD))}catch(e){}
// 終わった旅の当日の天気は、旅の記録として残す（あとで見返せるように）
if(d<0){S.wxlog={date,label:g.label,code:WXD.code,max:WXD.max,min:WXD.min,rain:Array.isArray(y.precipitation_sum)?y.precipitation_sum[0]:null};save()}
drawWx();drawNext()}catch(e){if(d<0){WXD=null;drawWx('');return}drawWx(navigator.onLine===false?'オフラインのため天気を読み込めません':'天気を読み込めませんでした')}}
function hereWx(){const b=$('wxHere');if(!('geolocation' in navigator)){toast('この端末では現在地を使えません');return}
if(b){b.disabled=true;b.textContent='現在地を確認中…'}
navigator.geolocation.getCurrentPosition(async p=>{
// 約1kmに丸める。座標は画面にも端末にも残さない
const lat=p.coords.latitude.toFixed(2),lon=p.coords.longitude.toFixed(2);
try{const j=await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=Asia%2FTokyo`);
const c=j&&j.current;if(!c)throw new Error('no data');WXHERE={code:c.weather_code,temp:c.temperature_2m};drawWx()}
catch(e){drawWx();toast('天気を読み込めませんでした')}},
e=>{drawWx();toast(e.code===1?'位置情報がオフです（設定 → Safari → 位置情報）':'現在地がわかりませんでした')},
{enableHighAccuracy:false,maximumAge:600000,timeout:12000})}
$('wx').addEventListener('click',e=>{if(e.target.closest('#wxHere'))hereWx()});

// ===== バックアップ（書き出し・読み込み） =====
// 書き出す：予定・持ち物・お金に加えて、その旅の写真・動画も1つのファイルにまとめる
$('bkOut').onclick=async()=>{const data={app:'tabibi',v:1,exported:new Date().toISOString(),name:S.name,place:S.place||'',date:S.date,end:S.end||S.date,who:S.who||'',chs:S.chs,plan:S.plan,items:S.items,money:S.money,budget:S.budget,wxlog:S.wxlog||null};
const ms=ALLMEM.filter(m=>(m.trip||LEG)===S.tid);const fn=`tabibi-${(S.name||'trip').replace(/[^\p{L}\p{N}_-]+/gu,'')}-${S.date}.json`;let parts;
if(ms.length&&ASSETS&&ASSETS.blob){const b64=bl=>new Promise((ok,ng)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=ng;r.readAsDataURL(bl)});
parts=['{"app":"tabibi-media","v":1,"trip":',JSON.stringify({name:S.name,date:S.date}),',"tripData":',JSON.stringify(data),',"media":['];let n=0;
for(const [i,m] of ms.entries()){toast(`まとめています… ${i+1}/${ms.length}`);try{const bl=await ASSETS.blob(m.asset);if(!bl)continue;const type=bl.type||(m.kind==='video'?'video/mp4':'image/jpeg');
const meta={src:m.src||m.asset,kind:m.kind,type,scene:m.scene||'',label:m.label||'',note:m.note||'',grp:m.grp||'',ts:m.ts||0};
parts.push((n?',':'')+JSON.stringify(meta).slice(0,-1)+',"data":"',await b64(bl),'"}');n++}catch(e){}}parts.push(']}')}
else parts=[JSON.stringify(data,null,1)];
const file=new File(parts,fn,{type:'application/json'});
try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});toast('書き出しました');return}}catch(e){if(e&&e.name==='AbortError'){toast('書き出しをやめました');return}}
const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);toast('書き出しました（ファイルアプリの「ダウンロード」に入ります）')};
$('bkIn').onclick=()=>$('bkFile').click();$('tlImp').onclick=()=>$('bkFile').click();try{const vv=document.createElement('small');vv.className='tlver';vv.textContent='版 '+APPV;$('tlImp').parentNode.appendChild(vv)}catch(e){}
// 引っぱって更新：ホーム画面のアプリにはSafariのような引っぱって更新が無いので自前で用意する
(()=>{const SA=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;if(!SA)return;
const ind=document.createElement('div');ind.className='ptr';ind.setAttribute('aria-hidden','true');ind.innerHTML='<span class="ptr-i">↓</span>';document.body.appendChild(ind);
const TH=80;let sc=null,y0=0,x0=0,dy=0,on=false,busy=false;
const set=(d,txt)=>{ind.style.transform=`translate(-50%,${Math.min(d,110)-56}px)`;ind.style.opacity=String(Math.min(1,d/TH));ind.classList.toggle('ready',d>=TH)};
addEventListener('touchstart',e=>{if(busy||e.touches.length!==1)return;const t=e.target;if(t.closest('input,textarea,select,.sheet:not([hidden]),#wheel,[contenteditable]'))return;
sc=t.closest('.pg,.tlist');if(!sc||sc.scrollTop>0){sc=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;on=false},{passive:true});
addEventListener('touchmove',e=>{if(!sc||window.TLDRAG)return;const t=e.touches[0],d=t.clientY-y0,dx=t.clientX-x0;
if(!on){if(Math.abs(dx)>Math.abs(d)||d<=0||sc.scrollTop>0){if(Math.abs(dx)>8||d<0)sc=null;return}on=true;ind.style.transition='none'}
dy=d*.55;set(dy)},{passive:true});
const end=()=>{if(!sc)return;const go=on&&dy>=TH;sc=null;on=false;ind.style.transition='';
if(go){busy=true;ind.classList.add('spin');ind.style.transform='translate(-50%,24px)';ind.style.opacity='1';try{flush()}catch(_){}posSave();setTimeout(()=>location.reload(),350)}
else{ind.style.transform='translate(-50%,-56px)';ind.style.opacity='0';ind.classList.remove('ready')}};
addEventListener('touchend',end,{passive:true});addEventListener('touchcancel',end,{passive:true})})();
const strOK=v=>v==null||typeof v==='string';
const cleanArr=(a,keys)=>Array.isArray(a)?a.filter(x=>x&&typeof x==='object'&&!Array.isArray(x)).slice(0,500).map(x=>{const o={};for(const k of keys)if(k in x)o[k]=x[k];return o}):null;
$('bkFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
if(f.size>200*1024*1024){toast('ファイルが大きすぎます');return}
let d;try{d=JSON.parse(await f.text())}catch(err){toast('読み込めないファイルです');return}
if(d&&d.app==='tabibi-media'){importMedia(d);return}
if(f.size>2*1024*1024){toast('ファイルが大きすぎます');return}
importData(d)});
// 写真・動画のまとめファイル（app:'tabibi-media'）を、旅の記録に入れる
async function importMedia(d){const L=Array.isArray(d.media)?d.media.filter(m=>m&&typeof m.data==='string'&&/^(image|video)\//.test(m.type||'')):[];
if(!L.length){toast('写真や動画が入っていません');return}if(!ASSETS||!MDB){toast('この端末では写真を保存できません');return}
const t=d.trip||{};let cand=allTrips().find(x=>x.name===t.name&&x.date===t.date),fresh=false;
// 旅そのものも入っているファイルなら、旅がまだ無いときは先に旅を作る（1ファイルで済むように）
if(!cand&&d.tripData&&d.tripData.app==='tabibi'){await importData(d.tripData);cand=allTrips().find(x=>x.name===t.name&&x.date===t.date);fresh=!!cand;if(!cand)return}
let tid=cand?cand.tid:null;
if(!tid&&NOTRIP){const nm=String(t.name||'旅').slice(0,60),dt=/^\d{4}-\d{2}-\d{2}$/.test(t.date||'')?t.date:todayJ();
if(!await askModal(`「${nm}」の旅を作って入れますか？`,`写真・動画 ${L.length}件を入れる旅を、${dt} の日付で作ります。\n予定はあとから入れられます。`,[{label:'キャンセル',value:false},{label:'作って入れる',value:true}]))return;
flush();tid=newTid();S.tid=tid;NOTRIP=false;S.name=nm;S.place='';S.date=dt;S.end=dt;S.who='';S.plan=[];S.items=[];S.money=[];S.budget=null;S.wxlog=null;save();fresh=true;cand={tid,name:nm}}
if(!tid){
if(!await askModal(`「${S.name}」に入れますか？`,`このファイルは「${String(t.name||'')} ${String(t.date||'')}」の記録です。\n同じ旅が見つからなかったので、いま開いている旅に入れます。`,[{label:'キャンセル',value:false},{label:'入れる',value:true}]))return;tid=S.tid}
else if(!fresh&&!await askModal(`「${cand.name}」に記録を入れますか？`,`写真・動画 ${L.length}件を、旅の「記録」に入れます。`,[{label:'キャンセル',value:false},{label:'入れる',value:true}]))return;
closeSheet($('tsheet'));if(!$('tlist').hidden)closeList();if(S.tid!==tid)switchTrip(tid,2);else{PG.scrollTo({left:2*PG.clientWidth})}
const have=new Set(ALLMEM.map(m=>m.src).filter(Boolean));let n=0,skip=0,bad=0;
for(const [i,m] of L.entries()){if(have.has(m.src)){skip++;continue}$('rvst').textContent=`記録を入れています… ${i+1}/${L.length}`;
try{const b=atob(m.data),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);
const r=await ASSETS.upload(new Blob([a],{type:m.type}),m.type);
await MDB.doc('memories/m'+Date.now()+'_'+i).set({trip:tid,asset:r.id,kind:m.type.startsWith('video')?'video':'image',scene:String(m.scene||'day'),label:String(m.label||'').slice(0,40),note:String(m.note||'').slice(0,400),grp:String(m.grp||''),src:String(m.src||''),ts:Number(m.ts)||Date.now()});n++}catch(e){bad++}}
$('rvst').textContent='';toast(`記録を${n}件入れました`+(skip?`（${skip}件はもう入っていました）`:'')+(bad?`・${bad}件は入れられませんでした`:''))}
async function importData(d){
if(!d||d.app!=='tabibi'||!Array.isArray(d.plan)){toast('Tabibiのバックアップではありません');return}
const plan=cleanArr(d.plan,['k','id','ch','t','u','b','p','ph','tag','f','to','n','from','dest','pl','apl','seat','stops','who','addr','link']);
const items=cleanArr(d.items,['id','name','cat','must','at','done']),money=cleanArr(d.money,['id','name','cat','yen','at','atl','ref']),chs=cleanArr(d.chs,['n','ph','d']);
if(!plan||plan.some(r=>!['st','mv','ev'].includes(r.k)||!strOK(r.t)||!strOK(r.f)||!strOK(r.to))){toast('予定の形が正しくありません');return}
plan.forEach(r=>{if(r.link&&!/^https:\/\//.test(String(r.link)))delete r.link;if(r.stops&&!Array.isArray(r.stops))delete r.stops});
if(money)money.forEach(m=>{m.yen=Math.max(0,Number(m.yen)||0)});
const nm=typeof d.name==='string'?d.name.slice(0,60):'旅行';
const dd=/^\d{4}-\d{2}-\d{2}$/.test(d.date||'')?d.date:'',same=allTrips().map(x=>x.tid===S.tid&&!NOTRIP?tripData():x).find(x=>x.name===nm&&x.date===dd&&!(x.plan||[]).length);
const ok=await askModal(`「${nm}」を読み込みますか？`,same?'予定のまだない同じ旅に、予定と持ち物を入れます。':'新しい旅として一覧に追加します。\nいまの旅はそのまま残ります。',[{label:'キャンセル',value:false},{label:same?'入れる':'追加する',value:true}]);if(!ok)return;flush();const tid=same?same.tid:newTid();if(same&&S.tid!==tid){const v=readTrip(tid);if(v){applyTrip(v)}}S.tid=tid;NOTRIP=false;
S.name=nm;S.place=typeof d.place==='string'?d.place.slice(0,60):'';if(/^\d{4}-\d{2}-\d{2}$/.test(d.date||''))S.date=d.date;S.end=/^\d{4}-\d{2}-\d{2}$/.test(d.end||'')&&d.end>=S.date?d.end:S.date;S.who=typeof d.who==='string'?d.who.slice(0,40):'';
S.plan=plan;if(chs&&chs.length)S.chs=chs;if(items)S.items=items;if(money)S.money=money;S.budget=typeof d.budget==='number'&&d.budget>=0?d.budget:null;{const w=d.wxlog;S.wxlog=w&&typeof w==='object'&&typeof w.code==='number'&&typeof w.date==='string'?{date:w.date.slice(0,10),label:String(w.label||'').slice(0,40),code:w.code,max:+w.max,min:+w.min,rain:typeof w.rain==='number'?w.rain:null}:null}
save();closeSheet($('tsheet'));switchTrip(tid);toast('一覧に追加しました');
// 見本の旅が残っていたら、消すか聞く
const sm=allTrips().filter(x=>/（見本）$/.test(x.name||'')&&x.tid!==tid);
if(sm.length&&await askModal('見本の旅を消しますか？',`「${sm.map(x=>x.name).join('」「')}」は、最初に入っていた見本です。`,[{label:'残す',value:false},{label:'消す',value:true,danger:true}])){
for(const x of sm){try{localStorage.removeItem(TK+x.tid);if(MDB)await MDB.doc('trips/'+x.tid).delete()}catch(e){}}toast('見本の旅を消しました')}}
// 「#i=」のリンク：旅をまるごと受け取って、自分の旅として追加する（中身はリンクの中だけにある）
async function openImport(){const code=location.hash.slice(3);history.replaceState(null,'',location.pathname+location.search);
let d=null;try{d=await unpackTrip(code)}catch(e){}if(!d){toast('リンクを読み込めませんでした');return}
if(!NOTRIP)pickStart();importData(d)}

// ===== ホーム画面アプリ（オフライン・保存の保護） =====
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
try{navigator.storage?.persist?.()}catch(e){}


// ===== 旅の一覧 =====
function mine(m){return (m.trip||LEG)===S.tid}
function newTid(){return 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function switchTrip(tid,page){flush();document.body.classList.remove('tledit-on');$('tlEdit').setAttribute('aria-pressed','false');$('tlEdit').textContent='編集する';const v=readTrip(tid);if(!v)return;NOTRIP=false;applyTrip(v);try{localStorage.setItem('tabibi-cur',tid)}catch(e){}
S.peek=null;S.demo=false;S.edit=false;$('demo').checked=false;$('budi').value=S.budget!=null?S.budget:'';EDM=null;MEM=ALLMEM.filter(mine);WXD=null;
all();drawMem();drawWx('');loadWx();closeList();
const pg=page!=null?page:0;setTimeout(()=>{PG.scrollTo({left:pg*PG.clientWidth});P1.scrollTo({top:0})},0)}
const dlab=ds=>{const d=new Date(ds+'T12:00:00+09:00');return `${d.getMonth()+1}/${d.getDate()}<small>（${WD[d.getDay()]}）</small>`};
function drawList(){const t=todayJ(),a=allTrips().map(x=>x.tid===S.tid&&!NOTRIP?tripData():x);
const need=a.filter(x=>x.cover&&!TabiStore.url(x.cover));if(need.length)Promise.all(need.map(x=>TabiStore.ensure(x.cover))).then(()=>{if(need.some(x=>TabiStore.url(x.cover))&&!$('tlist').hidden)drawList()});
const up=a.filter(x=>(x.end||x.date)>=t).sort((p,q)=>p.date.localeCompare(q.date)),past=a.filter(x=>(x.end||x.date)<t).sort((p,q)=>q.date.localeCompare(p.date));
$('tlUp').innerHTML=up.map(x=>{const dd=dayDiff(x.date,t),nd=dayDiff(x.end||x.date,x.date)+1,it=x.items||[],dn=it.filter(i=>i.done).length;
return `<li><button type="button" class="tk" data-trip="${esc(x.tid)}"${x.tid===S.tid&&!NOTRIP?' aria-current="true"':''}><span class="tkd"><b>${dlab(x.date)}</b><i>${dd<0?'旅行中':dd===0?'今日':dd===1?'あした':'あと'+dd+'日'}</i></span><span class="tkm"><b>${esc(x.name)}${x.ro?' <em class="rotag">見る専用</em>':''}</b><small>${nd>1?(nd-1)+'泊'+nd+'日・':''}${x.who?esc(x.who)+'と・':''}持ち物 ${dn}/${it.length}</small></span></button></li>`}).join('')||(NOTRIP&&!past.length?'<li class="empty"><b>◇</b>まだ旅はありません<br>右下の「＋ 新しい旅」から作れます</li>':'<li class="empty">これからの旅はまだありません</li>');
$('tlPast').innerHTML=past.map(x=>{const ms=ALLMEM.filter(m=>(m.trip||LEG)===x.tid).sort((p,q)=>(p.ts||0)-(q.ts||0)),own=x.cover&&!ms.some(m=>m.asset===x.cover)&&TabiStore.url(x.cover)?{asset:x.cover,kind:'image'}:null,cv=own||(x.cover&&ms.find(m=>m.asset===x.cover))||ms.find(m=>m.kind==='image')||ms[0],u=cv?TabiStore.url(cv.asset):'';
const img=u?(cv.kind==='video'?`<video src="${u}#t=0.1" muted playsinline preload="metadata"></video>`:`<img src="${u}" alt="" loading="lazy">`):'<span class="mmph">◇</span>';
return `<li><button type="button" class="mm" data-trip="${esc(x.tid)}"><span class="mmi">${img}</span><span class="mmt"><b>${esc(x.name)}</b><small>${dlab(x.date)}・記録 ${ms.length}件</small></span></button></li>`}).join('')||'<li class="empty">終わった旅はここに並びます</li>'}
function openList(force){drawList();$('tlBack').hidden=!!force||NOTRIP;$('tlBackT').textContent=S.name+' にもどる';$('tlist').hidden=false;TB.hidden=true;$('tlist').scrollTop=0;setTimeout(()=>$('tlT').focus({preventScroll:true}),30);coverTip()}
// 長押しは裏機能。写真が2枚以上ある終わった旅ができたときに、1回だけ教える
function coverTip(){try{if(localStorage.getItem('tabibi-tip-cover'))return;const t=todayJ();
if(!allTrips().some(x=>(x.end||x.date)<t&&ALLMEM.filter(m=>(m.trip||LEG)===x.tid).length>=2))return;
localStorage.setItem('tabibi-tip-cover','1');setTimeout(()=>toast('旅のカードを長押しすると、表紙の写真を選べます'),600)}catch(e){}}
function closeList(){$('tlist').hidden=true;tbUpd()}
const inTrip=(x,t)=>x.date<=t&&t<=(x.end||x.date);
function pickStart(){const t=todayJ();if(inTrip(S,t))return;const td=allTrips().find(x=>inTrip(x,t));if(td)return switchTrip(td.tid,0);openList()}
$('listBtn').onclick=()=>{flush();openList()};
$('tlBack').onclick=()=>{closeList();$('listBtn').focus()};
$('tlist').addEventListener('click',e=>{const b=e.target.closest('[data-trip]');if(!b)return;if(LPDONE){LPDONE=false;e.preventDefault();return}switchTrip(b.dataset.trip)});
// 旅のカードを長押し（パソコンでは右クリック）→ サムネイルや名前を変える
let LPT=0,LPDONE=false,LPXY=null,CMT=null;
// 押している間はカードがゆっくり沈み、メニューが出る瞬間にふわっと浮く（iPhoneの長押しと同じ考え方）
let LPB=null;const lpOff=()=>{clearTimeout(LPT);if(LPB){LPB.classList.remove('lp-hold');LPB=null}};
$('tlist').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-trip]');if(!b||e.button>0)return;LPXY=[e.clientX,e.clientY];lpOff();LPB=b;b.classList.add('lp-hold');
LPT=setTimeout(()=>{LPDONE=true;b.classList.remove('lp-hold');b.classList.remove('lp-pop');void b.offsetWidth;b.classList.add('lp-pop');setTimeout(()=>b.classList.remove('lp-pop'),400);LPB=null;try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}setTimeout(()=>openTripMenu(b.dataset.trip),120)},500)});
$('tlist').addEventListener('pointermove',e=>{if(LPXY&&Math.hypot(e.clientX-LPXY[0],e.clientY-LPXY[1])>10)lpOff()});
['pointerup','pointercancel','pointerleave','scroll'].forEach(t=>$('tlist').addEventListener(t,lpOff,{passive:true,capture:t==='scroll'}));
$('tlist').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-trip]');if(!b)return;e.preventDefault();if(!LPDONE)openTripMenu(b.dataset.trip)});
function putTrip(tid,patch){if(tid===S.tid&&!NOTRIP){Object.assign(S,patch);save();return}const v=readTrip(tid);if(!v)return;Object.assign(v,patch,{ts:Date.now()});
try{localStorage.setItem(TK+tid,JSON.stringify(v))}catch(e){}if(MDB)MDB.doc('trips/'+tid).set(v).catch(()=>{})}
function openTripMenu(tid){try{localStorage.setItem('tabibi-tip-cover','1')}catch(e){}const x=tid===S.tid&&!NOTRIP?tripData():readTrip(tid);if(!x)return;CMT=tid;
const past=(x.end||x.date)<todayJ(),ms0=ALLMEM.filter(m=>(m.trip||LEG)===tid).sort((p,q)=>(p.ts||0)-(q.ts||0)),own=x.cover&&!ms0.some(m=>m.asset===x.cover)&&TabiStore.url(x.cover)?[{asset:x.cover,kind:'image',note:'自分で選んだ写真'}]:[],ms=own.concat(ms0),cur=(x.cover&&ms.find(m=>m.asset===x.cover))||ms.find(m=>m.kind==='image')||ms[0];
$('cmT').textContent=x.name||'旅';
$('cmGrid').innerHTML=`<button type="button" class="cmup" id="cmUp"><b>＋</b>写真を選ぶ</button>`+(ms.length?ms.map(m=>{const u=TabiStore.url(m.asset);return `<button type="button" data-cover="${esc(m.asset)}" aria-pressed="${cur&&cur.asset===m.asset}" aria-label="${esc((m.note||'').slice(0,20)||'記録')}を表紙にする">${m.kind==='video'?`<video src="${u}#t=0.1" muted playsinline preload="metadata"></video>`:`<img src="${u}" alt="" loading="lazy">`}</button>`}).join(''):'');
$('cmCover').hidden=!past;$('cmGrid').hidden=!past;openSheet($('cmenu'),$('cmName'))}
$('cmGrid').addEventListener('click',e=>{if(e.target.closest('#cmUp')){$('cmFile').click();return}const b=e.target.closest('[data-cover]');if(!b)return;{const x=CMT===S.tid&&!NOTRIP?tripData():readTrip(CMT),old=x&&x.cover;putTrip(CMT,{cover:b.dataset.cover});if(old&&old!==b.dataset.cover&&!ALLMEM.some(m=>m.asset===old))ASSETS.delete(old).catch(()=>{})}
document.querySelectorAll('#cmGrid [data-cover]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawList();toast('表紙を変えました');openTripMenu(CMT)});
$('cmName').onclick=()=>{const t=CMT;closeSheet($('cmenu'));switchTrip(t,0);setTimeout(()=>$('tripBtn').click(),300)};
$('cmClose').onclick=()=>closeSheet($('cmenu'));
// 表紙だけに使う写真を選ぶ（記録には入れない）。長い辺1600pxに縮めて保存
$('cmFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f||!CMT)return;if(!/^image\//.test(f.type)){toast('写真を選んでください');return}if(!ASSETS){toast('この端末では写真を保存できません');return}
try{const bm=await createImageBitmap(f),sc=Math.min(1,1600/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));const r=await ASSETS.upload(bl,'image/jpeg');
const x=CMT===S.tid&&!NOTRIP?tripData():readTrip(CMT),old=x&&x.cover;putTrip(CMT,{cover:r.id});
if(old&&!ALLMEM.some(m=>m.asset===old))ASSETS.delete(old).catch(()=>{});
drawList();openTripMenu(CMT);toast('表紙を変えました')}catch(err){toast('この写真は読み込めませんでした')}});
$('cmenu').addEventListener('click',e=>{if(e.target===$('cmenu'))closeSheet($('cmenu'))});$('cmenu').addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet($('cmenu'))});
$('tlist').addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('tlBack').hidden)$('tlBack').click()});

// ===== 乗換案内（WESTER・駅探など）の文字から、移動を読み取る =====
// iPhoneのテキスト認識表示でコピーした文字・アプリの共有文のどちらでも読めるように、行の切れ方や全角に強くしている
// 乗り換えがあるときは、電車ごとに1本ずつの移動に分ける
const RT_TRAIN=/((?:のぞみ|ひかり|こだま|みずほ|さくら|つばめ|はやぶさ|はやて|やまびこ|なすの|こまち|つばさ|かがやき|はくたか|あさま|つるぎ|とき|たにがわ|かもめ|サンダーバード|しらさぎ|はるか|くろしお|やくも|南風|ひだ|しなの|あずさ|かいじ|ひたち|ときわ|踊り子|スーパーはくと|はまかぜ)\s*\d+号)/;
const RT_NOISE=/クーポン|構内図|未反映|非対応|停車駅一覧|停車駅|迂回ルートを検索|路線運行情報|運行情報あり|リアルタイム\s*(?:ON|OFF)|IC優先|番線情報|所要時間\(概算\)|閉じる|詳しく見る|チケット予約|予約する|お得!?|新幹線\+ホテル|\(当駅始発\)|当駅始発/g;
const RT_TM=/(\d{1,2}):(\d{2})\s*(発|着)/g,RT_PL=/(\d+)\s*番\s*(線|のりば)/;
const rtHasTime=s=>/(\d{1,2}):(\d{2})/.test(s);
const rtIsSt=s=>s.length>=1&&s.length<=12&&!/\d|分|円|行|号|線|のりば|乗換|時間|駅一覧|始発|:|\[|\]|!|！|♪|。|席|予約|きっぷ|〜/.test(s);
const rtIsName=s=>!rtHasTime(s)&&!/ダイヤ|始発|のりば|番線|運行|情報|停車|予約|検索|円/.test(s)&&s.length<=32&&(RT_TRAIN.test(s)||(/線|快速|特急|急行|普通|各停|メトロ|地下鉄|バス|新幹線/.test(s)&&(/行き?$/.test(s)||/(新快速|快速|特急|急行|普通|各停)/.test(s))));
const rtPad=t=>String(+t.split(':')[0]).padStart(2,'0')+':'+t.split(':')[1];
const rtAdd24=t=>String(+t.slice(0,2)+24).padStart(2,'0')+t.slice(2);
function rtLines(raw){const z=s=>s.replace(/[０-９Ａ-Ｚａ-ｚ]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[：]/g,':').replace(/［/g,'[').replace(/］/g,']').replace(/[（]/g,'(').replace(/[）]/g,')').replace(/[→⇒➡]/g,'→').replace(/\u3000/g,' ');
return z(String(raw||'')).split(/\r?\n/).filter(s=>!/ダイヤ/.test(s)).map(s=>s.replace(RT_NOISE,' ').replace(/\s+/g,' ').trim()).filter(Boolean)}
function rtEvents(L){const ev=[];
L.forEach((line,i)=>{const ms=[...line.matchAll(RT_TM)];ms.forEach((m,j)=>{const end=m.index+m[0].length,nx=ms[j+1]?ms[j+1].index:line.length;
let rest=line.slice(end,nx).trim(),pl='';const pm=rest.match(RT_PL);if(pm){pl=pm[1]+'番'+pm[2];rest=rest.replace(pm[0],' ')}
rest=rest.replace(/\d+分/g,' ').replace(/\s+/g,' ').trim();let st=rtIsSt(rest)?rest:'';
// 駅名が次の行にある形（テキスト認識表示でよくある）
if(!st||!pl)for(let k=i+1;k<Math.min(L.length,i+4);k++){const s=L[k];if(rtHasTime(s)||rtIsName(s))break;
const p2=s.match(/^(\d+)\s*番\s*(線|のりば)/);if(p2&&!pl){pl=p2[1]+'番'+p2[2];continue}
const s2=s.replace(RT_PL,' ').replace(/\d+分/g,' ').trim();if(!st&&rtIsSt(s2)){st=s2;const p3=s.match(RT_PL);if(p3&&!pl)pl=p3[1]+'番'+p3[2];continue}
if(st)break}
ev.push({t:rtPad(m[1]+':'+m[2]),k:m[3],st,pl,line:i})})});
// 「08:19着」「08:21発」「京都」のように着の駅名が抜けたら、すぐあとの発の駅名をもらう
ev.forEach((e,i)=>{if(!e.st&&e.k==='着'&&ev[i+1]&&ev[i+1].k==='発')e.st=ev[i+1].st});return ev}
function rtName(s){s=s.replace(/\s+/g,'');const tn=s.match(RT_TRAIN);if(tn){const d=s.slice(tn.index+tn[0].length).match(/^[・\s]*([^\s・]+?)行き?$/);return tn[1]+(d?` ${d[1]}行`:'')}return s}
function rtLeg(o){let {f,to}=o;if(f&&to&&to<f)to=rtAdd24(to);
return {n:o.n,tag:guessTag(o.n||o.all||''),f,to,from:o.dep?o.dep.st:'',dest:o.arr?o.arr.st:'',pl:o.depPl||'',apl:o.arrPl||'',seat:o.seat||'',p:'',stops:o.stops||[]}}
function parseRoute(raw){const L=rtLines(raw),ev=rtEvents(L),all=L.join('\n');
const names=L.map((s,i)=>({s,i})).filter(x=>rtIsName(x.s));
// 乗り換えあり：電車の名前の行ごとに、その前の「発」とその後の「着」で1本
if(names.length>=2){const legs=[];names.forEach((nm,j)=>{const nextLine=names[j+1]?names[j+1].i:L.length;
const dep=[...ev].reverse().find(e=>e.k==='発'&&e.line<=nm.i),arr=ev.find(e=>e.k==='着'&&e.line>nm.i);if(!dep&&!arr)return;
const block=L.slice(nm.i+1,arr?Math.max(arr.line,nm.i+1):nextLine).join('\n');
const pd=block.match(/\[発\]\s*(\d+)\s*番\s*(線|のりば)/),pa=block.match(/\[着\]\s*(\d+)\s*番\s*(線|のりば)/),seat=(block.match(/指定席|自由席|グリーン車/)||[''])[0];
legs.push(rtLeg({n:rtName(nm.s),all:nm.s,f:dep?dep.t:'',to:arr?arr.t:'',dep,arr,depPl:pd?pd[1]+'番'+pd[2]:dep&&dep.pl||'',arrPl:pa?pa[1]+'番'+pa[2]:arr&&arr.pl||'',seat}))});
// 夜中をまたいだら、そのあとの電車も24時台にする
for(let i=1;i<legs.length;i++){const pv=legs[i-1].to||legs[i-1].f;if(pv&&legs[i].f&&legs[i].f<pv){legs[i].f=rtAdd24(legs[i].f);if(legs[i].to&&legs[i].to<legs[i].f)legs[i].to=rtAdd24(legs[i].to)}}
return legs.length?{legs}:null}
// 乗り換えなし（1本の電車の停車駅一覧も含む）
const dep=ev.find(e=>e.k==='発'),arr=[...ev].reverse().find(e=>e.k==='着');
let f=dep?dep.t:'',to=arr?arr.t:'';
if(!f){const a=all.match(/(\d{1,2}):(\d{2})\s*[-→〜~～]\s*(\d{1,2}):(\d{2})/);if(a){f=rtPad(a[1]+':'+a[2]);to=rtPad(a[3]+':'+a[4])}}
if(!f&&!to)return null;
const n=names.length?rtName(names[0].s):'';
const pd=all.match(/\[発\]\s*(\d+)\s*番\s*(線|のりば)/),pa=all.match(/\[着\]\s*(\d+)\s*番\s*(線|のりば)/),seat=(all.match(/指定席|自由席|グリーン車/)||[''])[0];
const stops=[];if(dep&&arr){const i0=ev.indexOf(dep),i1=ev.indexOf(arr),seen=new Set([dep.st,arr.st]);for(const e of ev.slice(i0+1,i1))if(e.st&&!seen.has(e.st)){seen.add(e.st);stops.push([e.st,e.t])}}
return {legs:[rtLeg({n,all,f,to,dep,arr,depPl:pd?pd[1]+'番'+pd[2]:dep?dep.pl:'',arrPl:pa?pa[1]+'番'+pa[2]:arr?arr.pl:'',seat,stops})]}}
let PSTOPS=null,PEXTRA=null;const WZX={go:null,ret:null};
const legsText=ls=>ls.map(l=>`${l.n||'移動'} ${l.f?hh(l.f)+'発':''}${l.to?'→'+hh(l.to)+'着':''}`).join('、');
function rtFill(k,legs){const a=legs[0],z=legs[legs.length-1];
if(k==='p'){$('pn').value=a.n||$('pn').value;if(a.f)$('pmf').value=a.f;if(a.to)$('pmto').value=a.to;if(a.pl)$('ppl').value=a.pl;if(a.dest)$('pdest').value=a.dest;if(a.from)$('pfrom').value=a.from;if(a.apl)$('papl').value=a.apl;if(a.seat)$('pseat').value=a.seat;if(TAGS.includes(a.tag))$('ptag').value=a.tag;if(a.p&&!$('pp').value.trim())$('pp').value=a.p;
PSTOPS=a.stops&&a.stops.length?a.stops:PSTOPS;PEXTRA=legs.length>1?legs.slice(1):null;return}
const P=k==='go'?'wzGo':'wzRet';$(P+'N').value=legs.map(l=>l.n).filter(Boolean).join(' → ');if(a.f)$(P+'F').value=a.f;if(z.to)$(P+'T').value=z.to;if(z.dest)$(P+'D').value=z.dest;
const tg=legs.some(l=>l.tag==='新幹線')?'新幹線':a.tag;document.querySelectorAll(`[data-chips="${k}"] [data-tag]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tag===tg)));
WZX[k]={legs,sig:[$(P+'F').value,$(P+'T').value].join('|')}}
function rtRead(box){const k=box.dataset.rt,r=parseRoute(box.querySelector('[data-rttx]').value),msg=box.querySelector('[data-rtmsg]');
if(!r||!r.legs.length){msg.textContent='時刻（例：08:06発）が見つかりませんでした。時刻と駅名が入った部分をコピーしてください。';return}
rtFill(k,r.legs);msg.textContent='';const n=r.legs.length;
toast(n>1?`乗り換えをふくめて${n}本の移動を読み取りました：${legsText(r.legs)}`:`${legsText(r.legs)} を入れました`);
box.open=false;box.querySelector('[data-rttx]').value=''}

// ===== スクショから読む：スマホの中で文字を読み取る（Tesseract.js・画像はどこにも送らない） =====
let OCRW=null,OCRMSG=()=>{};
async function ocrWorker(){if(OCRW)return OCRW;
if(!window.Tesseract)await new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='ocr/tesseract.min.js';sc.onload=res;sc.onerror=()=>rej(new Error('読み取りの部品を読み込めませんでした'));document.head.appendChild(sc)});
const base=new URL('ocr/',location.href).href;
OCRW=await Tesseract.createWorker('jpn',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base,gzip:true,workerBlobURL:false,
logger:m=>{if(m.status==='recognizing text')OCRMSG(`読み取り中… ${Math.round(m.progress*100)}%`);else OCRMSG('読み取りの準備中…（はじめてのときは少し時間がかかります）')}});return OCRW}
// 読み取った文字を、行ごとの文章に戻す。アイコンの読み違いは、位置と自信の低さで落とす
function ocrText(d,W){const lines=(d.blocks||[]).flatMap(b=>(b.paragraphs||[]).flatMap(p=>p.lines||[]));
const TIME=/^\d{1,2}[:：.]\d{2}$/,LEFT=/^\d{1,2}[:：.]\d{2}$|^[発着]$|^\d+$|^分$|^\d+分$/,CJK=/[\u3040-\u30ff\u3400-\u9fff・ー々]/;
// 本文（駅名や電車の名前）が始まる位置。時刻の行でこれより左にある記号は、アイコンの読み違い
const xs=lines.filter(l=>(l.words||[]).some(w=>TIME.test(w.text))).map(l=>(l.words||[]).find(w=>!LEFT.test(w.text)&&w.confidence>=60&&CJK.test(w.text))).filter(Boolean).map(w=>w.bbox.x0).sort((a,b)=>a-b);
const cx=xs.length?xs[Math.floor(xs.length/2)]:0;
return lines.map(l=>{const W0=l.words||[],hasT=W0.some(w=>TIME.test(w.text));let pastT=false;
const ws=W0.filter(w=>{const t=w.text,c=w.confidence,x=w.bbox.x0;
if(c<30)return false;if(x>W*0.72&&c<70)return false;
if(hasT){if(TIME.test(t)||/^[発着]$/.test(t)){pastT=true;return true}if(pastT&&cx&&x<cx-W*0.02)return false;if(x>W*0.6&&t.length===1&&!/[\d番線分]/.test(t))return false}
if(t.length===1&&!CJK.test(t)&&!/[\d\[\]()]/.test(t)&&c<80)return false;return true}).map(w=>w.text);
let s='';ws.forEach((t,i)=>{const p=ws[i-1];if(p&&!(CJK.test(p.slice(-1))&&CJK.test(t[0]))&&!(/\d$/.test(p)&&/^[番号分円]/.test(t))&&!/^[\]\)]/.test(t)&&!/[\[\(]$/.test(p))s+=' ';s+=t});return s})
.filter(Boolean).map(s=>s.replace(/大孤/g,'大阪').replace(/犬阪/g,'大阪').replace(/(^|[^の])ぞみ(\s*\d+号)/g,'$1のぞみ$2').replace(/(\d)\s*[.：]\s*(\d{2})\s*([発着])/g,'$1:$2$3').replace(/(\d)\s+(?=\d+\s*番)/g,'$1').replace(/\s\d$/,'')).join('\n')}
async function ocrFile(f){const bm=await createImageBitmap(f),sc=Math.min(1,1400/bm.width),cv=document.createElement('canvas');cv.width=Math.round(bm.width*sc);cv.height=Math.round(bm.height*sc);
cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);bm.close&&bm.close();const w=await ocrWorker();const r=await w.recognize(cv,{},{blocks:true,text:true});return ocrText(r.data,cv.width)}
document.addEventListener('change',async e=>{const inp=e.target.closest&&e.target.closest('[data-rtimg]');if(!inp)return;const f=inp.files[0];inp.value='';if(!f)return;
const box=inp.closest('[data-rt]'),msg=box.querySelector('[data-rtmsg]');OCRMSG=t=>{msg.textContent=t};msg.textContent='読み取りの準備中…';
try{const t=await ocrFile(f);box.querySelector('[data-rttx]').value=t;msg.textContent='';rtRead(box)}catch(err){msg.textContent='読み取れませんでした。文字をコピーして貼る方法も試してください。'}});
document.addEventListener('click',async e=>{const box=e.target.closest('[data-rt]');if(!box)return;
if(e.target.closest('[data-rtgo]')){rtRead(box);return}
if(e.target.closest('[data-rtpaste]')){const tx=box.querySelector('[data-rttx]');try{const t=await navigator.clipboard.readText();if(t){tx.value=t;rtRead(box);return}}catch(err){}
box.querySelector('[data-rtmsg]').textContent='貼り付けできませんでした。下の欄を長押しして「ペースト」してください。';tx.focus()}});
// ===== 新しい旅：質問に答えて作る =====
// 0 どこへ / 1 いつ / 2 行き / 3 泊まるところ（泊まりのときだけ） / 4 帰り / 5 確認
document.addEventListener('input',e=>{const el=e.target;if(!el.matches||!el.matches('input[data-time]'))return;
const d=el.value.replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/\D/g,'').slice(0,4);
el.value=d.length<=2?d:d.slice(0,d.length-2)+':'+d.slice(-2)});
const WZTAG=['新幹線','電車','バス','飛行機','車','その他'];let WZS=0;
document.querySelectorAll('[data-chips=go],[data-chips=ret],[data-chips=in]').forEach(g=>{if(g.dataset.chips!=='in')g.innerHTML=WZTAG.map(t=>`<button type="button" aria-pressed="false" data-tag="${t}">${t}</button>`).join('');
g.addEventListener('click',e=>{const b=e.target.closest('[data-tag]');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';
if(g.dataset.chips!=='in'){b.setAttribute('aria-pressed',String(on));const L=[...g.querySelectorAll('[data-tag]')].filter(x=>x.getAttribute('aria-pressed')==='true'&&x!==b).sort((p,q)=>p.dataset.ord-q.dataset.ord);if(on)L.push(b);else b.removeAttribute('data-ord');L.forEach((x,i)=>x.dataset.ord=i+1);return}
g.querySelectorAll('[data-tag]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(on));if(g.dataset.chips==='in'){$('wzIn').hidden=!(on&&b.dataset.tag==='other');if(!$('wzIn').hidden)$('wzIn').focus()}})});
const wzCheckin=()=>{const t=wzTag('in');return t==='other'?nT($('wzIn').value)||'':/^\d/.test(t)?t:''};
const wzTags=k=>[...document.querySelectorAll(`[data-chips="${k}"] [aria-pressed=true]`)].sort((p,q)=>(p.dataset.ord||0)-(q.dataset.ord||0)).map(b=>b.dataset.tag);
const wzTag=k=>wzTags(k)[0]||'';
const wzDays=()=>{const s=$('wzS').value,e=$('wzE').value;return s&&e&&e>s?dayDiff(e,s)+1:1};
const wzList=()=>{const nd=wzDays(),M=[...Array(nd).keys()].map(i=>60+i);return nd>1?[0,1,...M,2,3,4,5]:[0,1,60,2,4,5]};
let WZM=[];const wzSaveM=()=>{if(WZS>=60)WZM[WZS-60]=$('wzMain').value.trim().slice(0,60)};
const WZF={0:['wzName','wzWho'],60:['wzMain'],2:['wzGoN','wzGoF','wzGoT','wzGoD'],3:['wzHotel','wzIn'],4:['wzRetN','wzRetF','wzRetT','wzRetD']};
const wzMv=k=>{const p=k==='go'?'wzGo':'wzRet';return {tags:wzTags(k),tag:wzTag(k),n:$(p+'N').value.trim(),f:nT($(p+'F').value)||'',to:nT($(p+'T').value)||'',dest:$(p+'D').value.trim()}};
const wzHas=m=>!!(m.tag||m.n||m.f||m.to||m.dest);
const mvText=m=>wzHas(m)?[m.n||(m.tags&&m.tags.length?m.tags.join(' → '):m.tag),m.f?hh(m.f)+'発':'',m.to?hh(m.to)+'着':'',m.dest?'→ '+m.dest:''].filter(Boolean).join(' '):'';
function wzLen(){const s=$('wzS').value,e=$('wzE').value,nd=wzDays();$('wzLen').textContent=nd>1?`${nd-1}泊${nd}日`:'日帰り';
if(s&&e&&e<s)$('wzLen').textContent='帰る日が出発の日より前です'}
function wzSum(){const nd=wzDays(),go=wzMv('go'),ret=wzMv('ret'),ht=$('wzHotel').value.trim(),ci=wzCheckin();
const row=(k,v)=>`<li class="${v?'':'skip'}"><b>${k}</b><span>${v?esc(v):'あとで'}</span></li>`;
const s=$('wzS').value,e=$('wzE').value,d=x=>{const t=new Date(x+'T12:00:00+09:00');return `${t.getMonth()+1}/${t.getDate()}（${WD[t.getDay()]}）`};
$('wzSum').innerHTML=row('行き先',$('wzName').value.trim()+($('wzWho').value.trim()?`（${$('wzWho').value.trim()}と）`:''))+row('日程',s?(nd>1?`${d(s)}〜${d(e)}・${nd-1}泊${nd}日`:`${d(s)}・日帰り`):'')
+row('目的',WZM.slice(0,nd).map((b,i)=>b?(nd>1?`${i+1}日目 ${b}`:b):'').filter(Boolean).join('、'))+row('行き',mvText(go))+(nd>1?row('泊まるところ',ht?ht+(ci?` ${hh(ci)}チェックイン`:''):''):'')+row('帰り',mvText(ret))}
function wzShow(){const L=wzList();if(!L.includes(WZS))WZS=4;const i=L.indexOf(WZS),q=L.length-1,last=WZS===5;
document.querySelectorAll('#wzf section').forEach(s=>{s.hidden=+s.dataset.step!==(WZS>=60?6:WZS)});
if(WZS>=60){const k=WZS-60,nd=wzDays(),t=new Date($('wzS').value+'T12:00:00+09:00');t.setDate(t.getDate()+k);
$('wzMT').textContent=nd>1?`${k+1}日目（${t.getMonth()+1}/${t.getDate()}）は何をする？`:'いちばんの目的は？';$('wzMain').value=WZM[k]||'';$('wzSame').hidden=!(k>0&&WZM[k-1]);if(k>0&&WZM[k-1])$('wzSame').textContent=`前の日と同じ（${WZM[k-1]}）`}
$('wzn').textContent=last?'さいごに確認':`${i+1} / ${q}`;$('wzbar').style.width=(last?100:i/q*100)+'%';
$('wzBack').textContent=i===0?'やめる':'戻る';$('wzSkip').hidden=last||WZS===1;$('wzNext').textContent=last?'この内容で作る':'次へ';$('wzErr').textContent='';
if(WZS===1)wzLen();if(last)wzSum();
setTimeout(()=>{const f=document.querySelector(`#wzf section[data-step="${WZS}"] input`);if(f&&!matchMedia('(pointer:coarse)').matches)f.focus({preventScroll:true})},60)}
function wzCheck(){if(WZS===1){const s=$('wzS').value,e=$('wzE').value;if(!s)return '出発の日を選んでください';if(e&&e<s)return '帰る日が出発の日より前です'}
for(const id of (WZF[WZS]||[]))if(/F$|T$/.test(id)&&nT($(id).value)===null)return '時刻は「7:30」や「730」のように入れてください';
if(WZS===2||WZS===4){const m=wzMv(WZS===2?'go':'ret');if(m.f&&m.to&&m.to<m.f)return '着く時刻が出る時刻より前です（夜中をまたぐときは「25:10」のように）'}
return ''}
function wzReset(){for(const k in WZF)WZF[k].forEach(id=>{$(id).value=''});document.querySelectorAll('.wzchips [data-tag]').forEach(b=>{b.setAttribute('aria-pressed','false');b.removeAttribute('data-ord')});$('wzIn').hidden=true;
WZX.go=WZX.ret=null;document.querySelectorAll('#wiz [data-rt]').forEach(b=>{b.open=false;b.querySelector('[data-rtmsg]').textContent='';b.querySelector('[data-rttx]').value=''});WZM=[];$('wzS').value=todayJ();$('wzE').value=todayJ();delete $('wzE').dataset.set;const a=allTrips().sort((p,q)=>q.date.localeCompare(p.date));
$('wzCopy').innerHTML='<option value="">持ち物をコピーしない</option>'+a.map((x,i)=>`<option value="${esc(x.tid)}"${i===0?' selected':''}>「${esc(x.name)}」からコピー（${(x.items||[]).length}個）</option>`).join('');WZS=0}
$('tlNew').onclick=()=>{wzReset();openSheet($('wiz'),null);wzShow()};
$('wzS').addEventListener('change',()=>{if(!$('wzE').dataset.set||!$('wzE').value||$('wzE').value<$('wzS').value)$('wzE').value=$('wzS').value;wzLen()});
$('wzE').addEventListener('change',()=>{$('wzE').dataset.set='1';wzLen()});
$('wiz').addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet($('wiz'))});
$('wzSame').onclick=()=>{const k=WZS-60;if(k>0&&WZM[k-1]){$('wzMain').value=WZM[k-1];$('wzNext').click()}};
$('wzBack').onclick=()=>{wzSaveM();const L=wzList(),i=L.indexOf(WZS);if(i<=0){closeSheet($('wiz'));return}WZS=L[i-1];wzShow()};
$('wzSkip').onclick=()=>{if(WZS>=60){$('wzMain').value='';WZM[WZS-60]=''}(WZF[WZS]||[]).forEach(id=>{if(id!=='wzName')$(id).value=''});if(WZS===3){document.querySelectorAll('[data-chips=in] [data-tag]').forEach(b=>b.setAttribute('aria-pressed','false'));$('wzIn').hidden=true}if(WZS===2||WZS===4)WZX[WZS===2?'go':'ret']=null;if(WZS===2||WZS===4)document.querySelectorAll(`[data-chips="${WZS===2?'go':'ret'}"] [data-tag]`).forEach(b=>b.setAttribute('aria-pressed','false'));
const L=wzList();WZS=L[L.indexOf(WZS)+1];wzShow()};
$('wzf').addEventListener('submit',e=>{e.preventDefault();const err=wzCheck();if(err){$('wzErr').textContent=err;return}
wzSaveM();if(WZS!==5){const L=wzList();WZS=L[L.indexOf(WZS)+1];wzShow();return}
const name=$('wzName').value.trim()||'旅行',who=$('wzWho').value.trim(),s=$('wzS').value||todayJ();let en=$('wzE').value;if(!en||en<s)en=s;
const nd=dayDiff(en,s)+1,L=nd-1,chs=[{n:'行き',ph:'go',d:0}];
if(nd===1)chs.push({n:'現地',ph:'here',d:0});else for(let i=0;i<nd;i++){chs.push({n:`${i+1}日目`,ph:'here',d:i});if(i===0)chs.push({n:'ホテル',ph:'here',d:0})}
chs.push({n:'帰り',ph:'home',d:L});
let c=0;const id=()=>'w'+Date.now().toString(36)+(c++),plan=[];
const mvs=(ch,m,dest,x)=>{const T=m.tags||[];if(T.length<2)return [mv(ch,m,dest,x)];const ni=m.n?Math.max(0,T.indexOf(guessTag(m.n))):-1;return T.map((t,i)=>mv(ch,{tag:t,n:i===ni?m.n:'',f:i===0?m.f:'',to:i===T.length-1?m.to:''},i===T.length-1?dest:'',i===0?x:null))};
const mv=(ch,m,dest,x)=>Object.assign({k:'mv',id:id(),ch,tag:m.tag&&m.tag!=='その他'?m.tag:guessTag(m.n||''),n:m.n||(m.tag&&m.tag!=='その他'?m.tag:'移動'),f:m.f,to:m.to,dest},x&&x.pl?{pl:x.pl}:{},x&&x.from?{from:x.from}:{},x&&x.apl?{apl:x.apl}:{},x&&x.seat?{seat:x.seat}:{},x&&x.p?{p:x.p}:{},x&&x.stops&&x.stops.length?{stops:x.stops}:{});
const go=wzMv('go'),ret=wzMv('ret'),ht=$('wzHotel').value.trim();
const legsOf=(k,P)=>WZX[k]&&WZX[k].legs.length>1&&WZX[k].sig===[$(P+'F').value,$(P+'T').value].join('|')?WZX[k].legs:null;
const addLegs=(ch,ls)=>ls.forEach(l=>plan.push(Object.assign({k:'mv',id:id(),ch},l,l.stops&&l.stops.length?{}:{stops:undefined})));
{const ls=legsOf('go','wzGo');if(ls)addLegs('行き',ls);else if(wzHas(go))plan.push(...mvs('行き',go,go.dest||name,WZX.go&&WZX.go.legs[0]))}
if(nd>1&&ht){const ci=wzCheckin(),arr=plan.filter(r=>r.ch==='行き').map(r=>r.to||r.f).filter(Boolean).sort().pop()||'';plan.push({k:'st',id:id(),ch:'ホテル',t:ci&&arr&&arr>ci?arr:ci,b:ht,p:ci?`チェックイン（${hh(ci)}から）`:'チェックイン'})}
{const ls=legsOf('ret','wzRet');if(ls)addLegs('帰り',ls);else if(wzHas(ret))plan.push(...mvs('帰り',ret,ret.dest,WZX.ret&&WZX.ret.legs[0]))}
// いちばんの目的は、現地の真ん中に「本命」として入れる。泊まりで行きの到着が夕方以降なら、次の日に置く
// 日ごとのページで書いた目的を、その日の真ん中に本命として入れる
{const put=[];for(let i=0;i<nd;i++)if(WZM[i])put.push([nd===1?'現地':`${i+1}日目`,WZM[i]]);if(put.length){const at=plan.findIndex(r=>r.ch==='帰り');plan.splice(at<0?plan.length:at,0,...put.map(([ch,b])=>({k:'ev',id:id(),ch,b})))}}
const src=$('wzCopy').value?readTrip($('wzCopy').value):null;
// 持ち物の「どの場面で使うか」は前の旅の予定を指しているので外す
const items=src?(src.items||[]).map((i,k)=>({id:'c'+k+'_'+Date.now().toString(36),name:i.name,cat:i.cat,must:!!i.must})):[];
flush();const tid=newTid(),v={tid,name,place:'',date:s,end:en,who,chs,plan,items,money:[],budget:null,ts:Date.now()};
try{localStorage.setItem(TK+tid,JSON.stringify(v))}catch(err){$('wzErr').textContent='保存できませんでした';return}
if(MDB)MDB.doc('trips/'+tid).set(v).catch(()=>{});closeSheet($('wiz'));switchTrip(tid,0);toast(`「${name}」を作りました`)});

$('tdel').onclick=async()=>{const ms=MEM.slice();
if(!await confirmModal(`「${S.name}」を削除しますか？`,`予定・持ち物・お金${ms.length?`と、この旅の写真・動画（${ms.length}件）`:''}がすべて消えます。元に戻せません。\nスマホに入っている元の写真は消えません。`,'旅を削除'))return;
const tid=S.tid;if(PEND&&PEND.tid===tid){clearTimeout(saveTm);PEND=null}
try{localStorage.removeItem(TK+tid)}catch(e){}
try{if(MDB){{const v=readTrip(tid);if(v&&v.cover&&ASSETS&&!ALLMEM.some(m=>m.asset===v.cover&&(m.trip||LEG)!==tid))await ASSETS.delete(v.cover).catch(()=>{})}await MDB.doc('trips/'+tid).delete();for(const m of ms){await MDB.doc('memories/'+m.id).delete();if(ASSETS)await ASSETS.delete(m.asset)}}}catch(e){}
closeSheet($('tsheet'));const rest=allTrips();
if(rest.length){const t=todayJ(),nx=rest.filter(x=>x.date>=t).sort((p,q)=>p.date.localeCompare(q.date))[0]||rest.sort((p,q)=>q.date.localeCompare(p.date))[0];applyTrip(nx);try{localStorage.setItem('tabibi-cur',nx.tid)}catch(e){}MEM=ALLMEM.filter(mine);all();drawMem();openList()}
else{NOTRIP=true;try{localStorage.setItem('tabibi-cur','')}catch(e){}openList(true)}
toast('旅を削除しました')};

{const TL=$('tlist'),RMQ=matchMedia('(prefers-reduced-motion:reduce)');let sw=null;
const busy=()=>!!document.querySelector('.sheet:not([hidden]),.modal:not([hidden])');
const setX=x=>{TL.style.transform=x==null?'':`translateX(${x}px)`};
const settle=(open,done)=>{const w=innerWidth;if(RMQ.matches){setX(null);done();return}TL.classList.remove('drag');TL.classList.add('anim');setX(open?0:-w);
setTimeout(()=>{TL.classList.remove('anim');setX(null);done()},250)};
addEventListener('touchstart',e=>{if(e.touches.length!==1||busy())return;const t=e.touches[0];
if(TL.hidden&&!NOTRIP&&t.clientX<22)sw={mode:'open',x:t.clientX,y:t.clientY,dx:0,on:false};
else if(!TL.hidden&&!$('tlBack').hidden)sw={mode:'close',x:t.clientX,y:t.clientY,dx:0,on:false};else sw=null},{passive:true});
addEventListener('touchmove',e=>{if(!sw)return;const t=e.touches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y;
if(!sw.on){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;if(Math.abs(dy)>Math.abs(dx)||(sw.mode==='open'?dx<0:dx>0)){sw=null;return}
sw.on=true;if(sw.mode==='open'){drawList();TL.hidden=false;TB.hidden=true}TL.classList.add('drag')}
e.preventDefault();sw.dx=dx;const w=innerWidth;setX(sw.mode==='open'?Math.min(0,dx-w):Math.min(0,dx))},{passive:false});
const end=()=>{if(!sw||!sw.on){sw=null;return}const {mode,dx}=sw,w=innerWidth;sw=null;
if(mode==='open'){const go=dx>w*0.28;settle(go,()=>{if(go){flush();openList()}else{TL.hidden=true;tbUpd()}})}
else{const go=-dx>w*0.28;settle(!go,()=>{if(go)closeList()})}};
addEventListener('touchend',end);addEventListener('touchcancel',end)}

// ===== 友達に見せるリンク =====
// 予定の中身を圧縮してリンクの「#」より後ろに入れる。#より後ろはサーバーに送られないので、どこにも保存されない
const b64u=buf=>{let s='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
async function packTrip(){if(!S.sid){S.sid=newTid();save()}
const d={a:'tabibi',v:1,sid:S.sid,name:S.name,place:S.place||'',date:S.date,end:S.end||S.date,who:S.who||'',chs:S.chs,plan:S.plan,
items:S.items.filter(i=>!i.mine).map(i=>({id:i.id,name:i.name,cat:i.cat,must:!!i.must,at:i.at})),ts:Date.now()};
const z=new Blob([new TextEncoder().encode(JSON.stringify(d))]).stream().pipeThrough(new CompressionStream('deflate-raw'));
return b64u(await new Response(z).arrayBuffer())}
async function unpackTrip(code){const z=new Blob([unb64u(code)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
return JSON.parse(new TextDecoder().decode(await new Response(z).arrayBuffer()))}
// 届いた中身はそのまま信じず、決まった項目だけを取り出す
function cleanShared(d){if(!d||d.a!=='tabibi'||!Array.isArray(d.plan)||typeof d.sid!=='string'||!/^[a-z0-9]{4,40}$/.test(d.sid))return null;
const plan=cleanArr(d.plan,['k','id','ch','t','u','b','p','ph','tag','f','to','n','from','dest','pl','apl','seat','stops','who','addr','link']),chs=cleanArr(d.chs,['n','ph','d']),items=cleanArr(d.items,['id','name','cat','must','at']);
if(!plan||plan.some(r=>!['st','mv','ev'].includes(r.k)||!strOK(r.t)||!strOK(r.f)||!strOK(r.to)))return null;
plan.forEach(r=>{if(r.link&&!/^https:\/\//.test(String(r.link)))delete r.link;if(r.stops&&!Array.isArray(r.stops))delete r.stops});
const ok=x=>/^\d{4}-\d{2}-\d{2}$/.test(x||''),date=ok(d.date)?d.date:todayJ();
return {sid:d.sid,name:String(d.name||'旅行').slice(0,60),place:String(d.place||'').slice(0,60),date,end:ok(d.end)&&d.end>=date?d.end:date,who:String(d.who||'').slice(0,40),chs:chs&&chs.length?chs:CHS_DEF.map(c=>Object.assign({},c)),plan,items:items||[],ts:+d.ts||0}}
// iPhoneのSafariは「押した直後」でないと共有・コピーをさせないので、シートを開いたときに先にリンクを作っておく
let LINK='';
$('shareTop').onclick=async()=>{LINK='';$('shareBtn').disabled=$('copyBtn').disabled=true;openSheet($('ssheet'),null);
try{LINK=location.origin+location.pathname+'#t='+(await packTrip())}catch(e){toast('リンクを作れませんでした');return}$('shareBtn').disabled=$('copyBtn').disabled=false;$('shareBtn').focus()};
$('scancel').onclick=()=>closeSheet($('ssheet'));
$('ssheet').addEventListener('click',e=>{if(e.target===$('ssheet'))closeSheet($('ssheet'))});$('ssheet').addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet($('ssheet'))});
$('copyBtn').onclick=()=>{if(!LINK)return;navigator.clipboard.writeText(LINK).then(()=>toast('リンクをコピーしました。LINEなどに貼って送ってください'),()=>toast('コピーできませんでした'))};
$('shareBtn').onclick=()=>{if(!LINK)return;if(!navigator.share){$('copyBtn').click();return}
navigator.share({title:`${S.name}の予定`,text:`Tabibiで「${S.name}」の予定を見られます（見る専用）`,url:LINK}).catch(e=>{if(!e||e.name!=='AbortError')$('copyBtn').click()})};
async function openShared(){const code=location.hash.slice(3);history.replaceState(null,'',location.pathname+location.search);
let v=null;try{v=cleanShared(await unpackTrip(code))}catch(e){}
if(!v){toast('リンクを読み込めませんでした');if(NOTRIP)openList(true);else pickStart();return}
const tid='s-'+v.sid,old=readTrip(tid);
if(old){// もう保存してある旅：予定だけ新しくして、自分のチェック・自分で足した持ち物・お金・写真は残す
if((old.ts0||0)>v.ts){switchTrip(tid,0);toast('保存してある予定のほうが新しいので、そのままにしました');return}
const done=new Set((old.items||[]).filter(i=>i.done).map(i=>i.name));
const items=v.items.map(i=>Object.assign(i,done.has(i.name)?{done:true}:{})).concat((old.items||[]).filter(i=>i.mine));
localStorage.setItem(TK+tid,JSON.stringify(Object.assign({},old,v,{tid,ro:true,items,money:old.money||[],budget:old.budget??null,ts0:v.ts,ts:Date.now()})));
switchTrip(tid,0);toast('最新の予定に更新しました');return}
// はじめて開いたリンク：まずは保存せずに見る
flush();NOTRIP=false;applyTrip(Object.assign({},v,{tid:'view-'+v.sid,money:[],budget:null}));S.ro=true;S.tmp=true;S.view=v;
MEM=[];WXD=null;all();drawMem();drawWx('');loadWx();closeList()}
$('roSave').onclick=()=>{const v=S.view;if(!v)return;const tid='s-'+v.sid;
const t=Object.assign({},v,{tid,ro:true,items:S.items,money:[],budget:null,ts0:v.ts,ts:Date.now()});
try{localStorage.setItem(TK+tid,JSON.stringify(t))}catch(e){toast('保存できませんでした');return}
if(MDB)MDB.doc('trips/'+tid).set(t).catch(()=>{});S.tmp=false;S.view=null;switchTrip(tid,0);toast('一覧に保存しました')};

addEventListener('hashchange',()=>{if(/^#t=/.test(location.hash))openShared();else if(/^#i=/.test(location.hash))openImport()});
// 再読み込みしても、さっきまで見ていたページと位置に戻る
const posSave=()=>{try{const pg=PG.querySelectorAll('.pg')[pgIdx()];sessionStorage.setItem('tabibi-pos',JSON.stringify({tid:S.tid,list:!$('tlist').hidden,page:pgIdx(),y:pg?pg.scrollTop:0,ly:$('tlist').scrollTop,t:Date.now()}))}catch(e){}};
addEventListener('pagehide',posSave);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')posSave()});
function posRestore(){let p=null;try{p=JSON.parse(sessionStorage.getItem('tabibi-pos')||'null');sessionStorage.removeItem('tabibi-pos')}catch(e){}
if(!p||Date.now()-p.t>30*60*1000)return false;if(p.list){openList();requestAnimationFrame(()=>{$('tlist').scrollTop=p.ly||0});return true}
if(!p.tid||!readTrip(p.tid))return false;if(p.tid!==S.tid)switchTrip(p.tid,p.page||0);
const go=()=>{PG.scrollTo({left:(p.page||0)*PG.clientWidth,behavior:'instant'});const pg=PG.querySelectorAll('.pg')[p.page||0];if(pg)pg.scrollTop=p.y||0};
requestAnimationFrame(()=>{go();setTimeout(go,120)});return true}
start({});if(/^#i=/.test(location.hash)){if(NOTRIP)openList(true);openImport()}else if(/^#t=/.test(location.hash))openShared();else if(NOTRIP)openList(true);else{drawWx('');loadWx();if(!posRestore())pickStart()}
}
