import {initializeApp,getApps,getApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc,updateDoc,deleteDoc,addDoc,onSnapshot,collection,writeBatch} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const cfg={apiKey:"AIzaSyBX8fB7JbNJyA11G0YsQdIoUw75MfQ2G6I",authDomain:"doanmonhoc-67edc.firebaseapp.com",projectId:"doanmonhoc-67edc",storageBucket:"doanmonhoc-67edc.firebasestorage.app",messagingSenderId:"426208496006",appId:"1:426208496006:web:c9702fc2c845773fab4407"};
const app=getApps().length?getApp():initializeApp(cfg),auth=getAuth(app),db=getFirestore(app);
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

const ADMIN="huynhgiakhanh493@gmail.com",DEMO_T="giaovien.demo@tinhoc.vn";
/* ================= BỘ CHƠI DÙNG CHUNG (admin + index.html) ================= */
const DR=[-1,0,1,0],DC=[0,1,0,-1],AR=["⬆️","➡️","⬇️","⬅️"],CMD=["⬆️ Đi thẳng","↰ Rẽ trái","↱ Rẽ phải"];
const mv=(g,r,c,d,k)=>{if(k==1)return[r,c,(d+3)%4];if(k==2)return[r,c,(d+1)%4];const R=r+DR[d],C=c+DC[d];return R<0||R>4||C<0||C>4||g[R][C]=="#"?null:[R,C,d]};
/* BFS: tìm dãy lệnh (≤20) đưa robot từ s=[hàng,cột,hướng] tới ô * */
export function bfs(g,s){const key=t=>t[0]*20+t[1]*4+t[2],seen=new Set([key(s)]);let q=[[...s,[]]];
 while(q.length){const n=[];for(const [r,c,d,p] of q){if(g[r][c]=="*"&&p.length)return p;if(p.length>=20)continue;
  for(const k of[0,1,2]){const t=mv(g,r,c,d,k);if(t&&!seen.has(key(t))){seen.add(key(t));n.push([...t,[...p,k]])}}}q=n}return null}
export const mazeOK=g=>Array.isArray(g)&&g.length==5&&g.every(r=>typeof r=="string"&&/^[.#*]{5}$/.test(r))&&g.join("").split("*").length==2&&g[4][0]=="."&&!!bfs(g,[4,0,0]);
export function genMaze(){for(let t=0;t<800;t++){const g=Array.from({length:5},()=>[..."....."]);let w=3+(Math.random()*5|0);
 while(w--){const r=Math.random()*5|0,c=Math.random()*5|0;if(!(r==4&&c==0))g[r][c]="#"}
 const r=Math.random()*4|0,c=1+(Math.random()*4|0);if(g[r][c]=="#")continue;g[r][c]="*";const rows=g.map(x=>x.join(""));
 const p=bfs(rows,[4,0,0]);if(p&&p.length>=4)return rows}return[".....",".#...","..*..",".#...","....."]}

export function playQuiz(el,items){let i=0,c=0,sel=null;
 const d=()=>{if(i>=items.length){el.innerHTML=`<div class="text-center"><div class="text-6xl">🏁</div><p class="text-xl font-extrabold my-2">Đúng ${c}/${items.length} câu</p><button class="btn bg-sky-500" data-r="1">Làm lại</button></div>`;return}
  const q=items[i],ok=sel!=null;
  el.innerHTML=`<p class="text-sm font-bold opacity-70">${esc(q.h||"")} · Câu ${i+1}/${items.length}</p><h3 class="text-xl font-extrabold my-3">${esc(q.q)}</h3><div class="grid gap-2">${q.o.map((o,k)=>`<button data-a="${k}" ${ok?"disabled":""} class="opt ${ok?(k==q.a?"border-emerald-500 !bg-emerald-100 !text-emerald-900":k==sel?"border-red-500 !bg-red-100 !text-red-900":"opacity-50 border-transparent"):"border-sky-200 dark:border-slate-600"}">${esc(o)}</button>`).join("")}</div>${ok?`<p class="mt-3 rounded-2xl bg-amber-100 text-amber-900 p-3 font-bold">${sel==q.a?"🎉 Chính xác! ":"😅 Chưa đúng. "}${esc(q.e||"")}</p><button class="btn bg-emerald-500 w-full mt-3" data-n="1">Tiếp ▶</button>`:""}`};
 el.onclick=e=>{const b=e.target.closest("button");if(!b)return;const D=b.dataset;
  if(D.a!=null&&sel==null){sel=+D.a;if(sel==items[i].a)c++}else if(D.n){i++;sel=null}else if(D.r){i=0;c=0;sel=null}else return;d()};d()}

function gPairs(el,g){const P=g.pairs;let L=shuf(P.map((_,i)=>i)),R=shuf(P.map((_,i)=>i)),sel=null,ok=[],miss=0,msg="Chọn một khái niệm, rồi chọn biểu tượng phù hợp.";
 const b=(s,i)=>`<button data-s="${s}" data-i="${i}" ${ok.includes(i)?"disabled":""} class="rounded-2xl border-2 min-h-[60px] font-extrabold px-2 ${s=="R"?"text-3xl":""} ${ok.includes(i)?"bg-emerald-100 border-emerald-500 text-emerald-900 opacity-70":sel==i&&s=="L"?"bg-amber-200 border-amber-500 text-slate-900":"bg-white dark:bg-slate-700 border-sky-200 dark:border-slate-600"}">${esc(s=="L"?P[i].a:P[i].b)}</button>`;
 const d=()=>{el.innerHTML=`<p class="rounded-2xl bg-sky-100 dark:bg-slate-700 p-3 font-bold mb-3">${msg}</p><div class="grid grid-cols-2 gap-4"><div class="grid gap-2">${L.map(i=>b("L",i)).join("")}</div><div class="grid gap-2">${R.map(i=>b("R",i)).join("")}</div></div>`};
 el.onclick=e=>{const t=e.target.closest("[data-s]");if(!t||t.disabled)return;const i=+t.dataset.i;
  if(t.dataset.s=="L"){sel=i;msg="Giờ chọn biểu tượng nhé!"}else if(sel==null)msg="Hãy chọn khái niệm trước nhé.";else if(sel==i){ok.push(i);sel=null;msg="🎉 Ghép đúng rồi!"}else{miss++;sel=null;msg="😅 Chưa khớp, thử lại nhé!"}
  if(ok.length==P.length)msg=`🏅 Hoàn thành! Số lần ghép sai: ${miss}`;d()};d()}

function gSteps(el,g){let lv=0,ord,pool,ok,msg;const st=()=>g.levels[lv].steps,init=()=>{pool=shuf(st().map((_,i)=>i));ord=[];ok=false;msg="Chạm các bước theo đúng thứ tự."};init();
 const d=()=>{const s=st();el.innerHTML=`<div class="flex justify-between font-extrabold"><h3>${esc(g.levels[lv].t||g.t)}</h3><span>Màn ${lv+1}/${g.levels.length}</span></div><p class="my-3 rounded-2xl bg-sky-100 dark:bg-slate-700 p-3 font-bold">${msg}</p><div class="grid gap-2 mb-3">${ord.map((i,k)=>`<button data-o="${i}" class="text-left rounded-2xl border-2 px-4 py-3 font-bold ${ok?"bg-emerald-100 border-emerald-500 text-emerald-900":"bg-amber-100 border-amber-400 text-slate-900"}">${k+1}. ${esc(s[i])}</button>`).join("")}</div><div class="grid gap-2">${pool.map(i=>`<button data-p="${i}" class="text-left rounded-2xl border-2 border-sky-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-4 py-3 font-bold">${esc(s[i])}</button>`).join("")}</div>${ok?`<button class="btn bg-emerald-500 w-full mt-3" data-n="1">${lv>=g.levels.length-1?"Chơi lại 🔁":"Màn tiếp ▶"}</button>`:!pool.length?`<button class="btn bg-cyan-500 w-full mt-3" data-c="1">Kiểm tra ✔</button>`:""}`};
 el.onclick=e=>{const b=e.target.closest("button");if(!b)return;const D=b.dataset;if(ok&&!D.n)return;
  if(D.p!=null){const v=+D.p;ord.push(v);pool=pool.filter(x=>x!=v)}
  else if(D.o!=null){const v=+D.o;ord=ord.filter(x=>x!=v);pool.push(v)}
  else if(D.c){if(ord.every((v,k)=>v==k)){ok=true;msg="🎉 Đúng rồi!"}else{msg="😅 Có bước chưa đúng chỗ, thử lại nhé!";init()}}
  else if(D.n){lv=lv>=g.levels.length-1?0:lv+1;init()}
  d()};d()}

function gMaze(el,g){let lv=0,cm,r,c,d,run,win,msg,stp;const L=()=>g.levels[lv],reset=()=>{[r,c,d]=L().s;win=false;stp=-1};
 const init=()=>{cm=[];run=false;msg="Xếp lệnh rồi bấm Chạy nhé!";reset()};init();
 const dr=()=>{el.innerHTML=`<div class="flex gap-2 mb-3">${g.levels.map((x,i)=>`<button data-l="${i}" class="flex-1 rounded-2xl py-2 font-extrabold ${lv==i?"bg-emerald-500 text-white":"bg-slate-100 dark:bg-slate-700"}">${esc(x.n||"Màn "+(i+1))}</button>`).join("")}</div><div class="grid grid-cols-5 gap-1.5 max-w-xs mx-auto">${L().g.map((row,i)=>[...row].map((ch,j)=>`<div class="aspect-square rounded-xl flex items-center justify-center text-3xl relative ${ch=="#"?"bg-slate-400 dark:bg-slate-600":(i+j)%2?"bg-sky-100 dark:bg-slate-700":"bg-sky-50 dark:bg-slate-600"}">${ch=="#"?"🧱":ch=="*"&&!(r==i&&c==j)?"⭐":""}${r==i&&c==j?`🤖<span class="absolute -top-1 -right-1 text-sm">${AR[d]}</span>`:""}</div>`).join("")).join("")}</div><p class="my-3 rounded-2xl bg-sky-100 dark:bg-slate-700 p-3 font-bold text-center">${msg}</p><div class="flex flex-wrap gap-2 min-h-[44px] mb-3">${cm.map((k,i)=>`<span class="px-3 py-2 rounded-xl font-bold text-slate-900 ${stp==i?"bg-emerald-300":"bg-amber-100"}">${i+1}. ${CMD[k]}</span>`).join("")||`<span class="opacity-60 font-bold">Chưa có lệnh</span>`}</div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${CMD.map((x,k)=>`<button class="btn !px-2 !text-base bg-sky-500" data-k="${k}">${x}</button>`).join("")}<button class="btn !px-2 !text-base bg-slate-500" data-x="1">🗑️ Xóa</button></div><button class="btn bg-emerald-500 w-full mt-3" data-g="1" ${run?"disabled":""}>▶ Chạy</button>`};
 el.onclick=e=>{const b=e.target.closest("button");if(!b||run)return;const D=b.dataset;
  if(D.l!=null){lv=+D.l;init()}else if(D.k!=null){if(cm.length<20){reset();cm.push(+D.k)}}else if(D.x){reset();cm.pop()}
  else if(D.g&&cm.length){reset();run=true;let i=0;clearInterval(el._t);
   el._t=setInterval(()=>{
    if(i>=cm.length){clearInterval(el._t);run=false;stp=-1;win=L().g[r][c]=="*";msg=win?"🎉 Robot đã tới ngôi sao!":"😅 Chưa tới sao. Xóa lệnh thử lại nhé!";return dr()}
    stp=i;const t=mv(L().g,r,c,d,cm[i]);i++;
    if(!t){clearInterval(el._t);run=false;stp=-1;msg="💥 Robot va vào vật cản!";return dr()}
    r=t[0];c=t[1];d=t[2];msg=`Bước ${i}/${cm.length}`;dr()},500)}
  dr()};dr()}

/* Trò chơi do AI thiết kế (HTML+CSS+JS): chạy trong iframe sandbox, chặn mạng bằng CSP */
const CSP=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; media-src data: blob:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">`;
function gHtml(el,g){let h=String(g.html||"");
 h=/<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,m=>m+CSP):`<!DOCTYPE html><html><head>${CSP}<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${h}</body></html>`;
 const f=document.createElement("iframe");f.setAttribute("sandbox","allow-scripts");f.className="w-full h-[520px] rounded-2xl border-0 bg-white";f.title=g.t||"Trò chơi";f.srcdoc=h;el.replaceChildren(f)}

/* Dùng thử / chơi: KHÔNG ghi điểm. el = phần tử HTML, g = {type:"pairs"|"steps"|"maze", ...} */
export function playGame(el,g){if(!el)return;clearInterval(el._t);el.onclick=null;
 if(!g){el.textContent="Không tìm thấy trò chơi.";return}
 if(g.type=="html"){gHtml(el,g);return}
 const f={pairs:gPairs,steps:gSteps,maze:gMaze}[g.type];f?f(el,g):el.textContent="Loại trò chơi chưa được hỗ trợ."}

/* ================= TRANG QUẢN TRỊ ================= */
function boot(){
try{if(localStorage.getItem("dark")=="1")document.documentElement.classList.add("dark")}catch(e){}
document.documentElement.dataset.theme=document.documentElement.classList.contains("dark")?"xmas":"tet";

const S={u:null,admin:false,ro:false,ulk:null,tab:"cls",users:[],classes:[],ann:[],lessons:[],exams:[],games:[],f:"all",ec:null,tg:"all",ed:null,msg:"",pv:false,ai:{kind:"lesson",d:null,ref:null,col:null,busy:false,msg:""}};
const TABS=[["cls","🏫 Lớp học"],["ann","📢 Thông báo"],["ct","📚 Nội dung"],["ai","🤖 AI Studio"]];
const KEY={lessons:"lessons",exams:"exams",custom_games:"games"};
const GR=["from-sky-400 to-blue-500","from-amber-400 to-orange-500","from-violet-400 to-purple-500","from-pink-400 to-rose-500","from-emerald-400 to-teal-500","from-indigo-400 to-blue-600"];
const v=id=>($("#"+id)?.value||"").trim();
const nd=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D");
const yt=s=>{s=String(s||"").trim();const m=s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:/^[\w-]{11}$/.test(s)?s:""};
const bar=p=>`<div class="bar"><div class="fill" style="width:${p}%"></div></div>`;
const stars=n=>n?"⭐".repeat(n):"–";
const stu=()=>S.users.filter(u=>u.role=="student");
const npend=()=>S.users.filter(u=>u.role=="pending_teacher").length;
const tabs=()=>S.admin?[...TABS,["apv","🛡️ Duyệt giáo viên"+(npend()?" ("+npend()+")":"")]]:TABS;
const cn=id=>S.classes.find(c=>c.did==id)?.name||"";
const cls=u=>S.classes.some(c=>c.did==u.classId)?u.classId:null;
const fil=()=>stu().filter(u=>S.f=="all"||(S.f=="none"?!cls(u):u.classId==S.f));
const get=(c,id)=>S[KEY[c]].find(x=>x.did==id);
const nextId=()=>Math.max(6,...S.lessons.map(l=>l.id||0))+1;
const say=(m,k=true)=>{S.msg=m;render(k);clearTimeout(S.mt);S.mt=setTimeout(()=>{S.msg="";if(!S.pv)render()},6000)};
const rb='class="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-600 font-bold text-sm shadow"';

/* ---- Chuẩn hoá & kiểm tra dữ liệu ---- */
const okQ=q=>q&&typeof q.q=="string"&&Array.isArray(q.o)&&q.o.length>=2&&Number.isInteger(q.a)&&q.a>=0&&q.a<q.o.length;
const cq=q=>({q:String(q.q),o:q.o.map(String),a:q.a,e:String(q.e||"")});
function fix(k,d){const T=String(d.t||"Bản nháp mới");
 if(k=="lesson"){const tasks=(d.tasks||[]).map(t=>({n:String(t.n||"Nhiệm vụ"),qs:(t.qs||[]).filter(okQ).map(cq)})).filter(t=>t.qs.length);
  if(tasks.length!=3)throw Error("Bài học cần đúng 3 nhiệm vụ, mỗi nhiệm vụ ≥1 câu hợp lệ (a = số thứ tự đáp án đúng, bắt đầu từ 0).");
  return{t:T,ic:d.ic||"📘",s:String(d.s||""),v:yt(d.v),tasks}}
 if(k=="exam"){const qs=(d.qs||[]).filter(okQ).map(cq);if(qs.length<5)throw Error("Đề cần ít nhất 5 câu hợp lệ.");return{t:T,ic:d.ic||"📝",qs}}
 if(k=="pairs"){const pairs=(d.pairs||[]).filter(p=>p&&p.a&&p.b).map(p=>({a:String(p.a),b:String(p.b)})).slice(0,8);if(pairs.length<4)throw Error("Cần ít nhất 4 cặp.");return{type:k,t:T,ic:d.ic||"🧩",pairs}}
 if(k=="steps"){const levels=(d.levels||[]).map(l=>({t:String(l.t||"Màn chơi"),steps:(l.steps||[]).map(String).slice(0,6)})).filter(l=>l.steps.length>=3);if(!levels.length)throw Error("Cần ≥1 màn có từ 3 bước (liệt kê đúng thứ tự).");return{type:k,t:T,ic:d.ic||"🌉",levels}}
 if(k=="maze"){const L=(d.levels||[]).slice(0,3).map(l=>l&&l.g),N=["Dễ","Trung bình","Khó"];while(L.length<3)L.push(null);
  return{type:k,t:T,ic:d.ic||"🤖",levels:L.map((g,i)=>{if(!mazeOK(g)){fix.n=(fix.n||0)+1;g=genMaze()}return{n:N[i],g,s:[4,0,0]}})}}
 if(k=="game"||k=="html"){const h=String(d.html||"").trim();if(h.length<60||!/<\w/.test(h))throw Error("Trò chơi cần có mã HTML đầy đủ (trường html).");if(h.length>120000)throw Error("Mã trò chơi quá dài (tối đa 120.000 ký tự).");return{type:"html",t:T,ic:d.ic||"🎮",html:h}}
 throw Error("Loại không hợp lệ")}

/* ---- Dữ liệu gốc: đọc trực tiếp từ index.html ---- */
async function seedData(){const t=await (await fetch("index.html",{cache:"no-store"})).text();
 const cut=(a,b)=>{const i=t.indexOf(a),j=t.indexOf(b,i);if(i<0||j<0)throw Error("Không đọc được dữ liệu gốc từ index.html (cần chạy qua http/https).");return t.slice(i,j)};
 return new Function(cut("const TF=","const TASKS=")+cut("const PAIRS=","/* ===== TRẠNG THÁI")+cut("const MAZE=","const CMD=")+"return{LS,PAIRS,LV,MAZE}")()}
const seedDocs=D=>{const o=D.LS.map(l=>["lessons","l"+l.id,{id:l.id,order:l.id,t:l.t,ic:l.ic,c:l.c,v:l.v,s:l.s,tasks:l.tasks}]);
 o.push(["custom_games","g1",{key:"g1",type:"pairs",t:"Kho Báu Biểu Tượng",ic:"🧩",pairs:D.PAIRS.map(([a,b])=>({a,b}))}],
  ["custom_games","g2",{key:"g2",type:"steps",t:"Xếp Đúng Các Bước",ic:"🌉",levels:D.LV.map(([t,steps])=>({t,steps}))}],
  ["custom_games","g3",{key:"g3",type:"maze",t:"Robot Vượt Mê Cung",ic:"🤖",levels:D.MAZE}]);
 return o.map(([c,i,d])=>[c,i,{...d,builtin:true,hidden:false,status:"published"}])};

/* ---- Giao diện ---- */
const shell=h=>`<header class="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow"><div class="max-w-6xl mx-auto h-16 px-4 flex items-center gap-2"><b class="logo text-xl font-extrabold text-sky-600 dark:text-sky-300 flex-1 truncate">⚙️ Quản trị · Tin học Vui</b><a href="index.html" class="btn !py-2 !px-4 !text-base bg-orange-500">🏠<span class="hidden sm:inline"> Về trang học tập (index.html)</span></a><button onclick="A.theme()" class="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-700 text-xl" aria-label="Đổi giao diện">🌓</button></div><nav class="max-w-6xl mx-auto px-4 pb-2 flex gap-2 overflow-x-auto">${tabs().map(([k,t])=>`<button onclick="A.tab('${k}')" class="shrink-0 px-4 py-2 rounded-2xl font-extrabold ${S.tab==k?"bg-sky-500 text-white shadow":"bg-slate-100 dark:bg-slate-800"}">${t}</button>`).join("")}</nav></header><main id="main" class="max-w-6xl mx-auto p-4 pb-16">${S.ro?`<div class="mb-4 rounded-2xl bg-sky-100 text-sky-900 px-4 py-3 font-bold">👀 Tài khoản Demo chỉ dùng để xem, không thể chỉnh sửa dữ liệu.</div>`:""}${S.msg?`<div class="mb-4 rounded-2xl bg-amber-100 text-amber-900 px-4 py-3 font-bold">${esc(S.msg)}</div>`:""}${h}</main>`;
const gate=(i,t,m)=>`<div class="min-h-screen flex items-center justify-center p-4"><div class="card max-w-md text-center"><div class="text-7xl">${i}</div><h1 class="text-2xl font-extrabold my-2">${t}</h1><p class="font-bold mb-4">${m}</p><a href="index.html" class="btn bg-sky-500">🏠 Quay về trang học tập (index.html)</a></div></div>`;

function tCls(){const st=stu(),F=fil(),un=st.filter(u=>!cls(u)).length,e=S.classes.find(c=>c.did==S.ec)||{};
 const chip=(k,t)=>`<button onclick="A.f('${k}')" class="shrink-0 px-4 py-2 rounded-2xl font-extrabold ${S.f==k?"bg-sky-500 text-white":"bg-white dark:bg-slate-800"}">${t}</button>`;
 const opt=id=>`<option value="">— Chưa phân lớp —</option>`+S.classes.map(c=>`<option value="${c.did}" ${c.did==id?"selected":""}>${esc(c.name)}</option>`).join("");
 const avg=F.length?Math.round(F.reduce((a,s)=>a+(s.pct||0),0)/F.length):0;
 return `<div class="grid lg:grid-cols-3 gap-5"><div class="card content-start"><h2 class="text-xl font-extrabold mb-3">${S.ec?"✏️ Sửa lớp":"➕ Tạo lớp mới"}</h2><div class="grid gap-3"><input id="cn" class="inp" placeholder="Tên lớp (VD: Lớp 3A)" value="${esc(e.name||"")}"><input id="cc" class="inp uppercase" placeholder="Mã lớp (để trống = tự sinh, VD: TIN3A)" value="${esc(e.code||"")}"><button class="btn bg-emerald-500" onclick="A.saveC()">${S.ec?"Lưu lớp":"Tạo lớp"}</button>${S.ec?`<button class="btn bg-slate-500" onclick="A.ec(null)">Hủy</button>`:""}</div>
 <div class="mt-4 grid gap-2">${S.classes.map(c=>`<div class="flex items-center gap-2 rounded-2xl bg-sky-50 dark:bg-slate-700 p-3"><div class="flex-1"><b>${esc(c.name)}</b><br><span class="text-sm font-bold opacity-70">Mã: ${esc(c.code)} · ${st.filter(u=>u.classId==c.did).length} HS</span></div><button ${rb} onclick="A.ec('${c.did}')">✏️</button><button ${rb} onclick="A.delC('${c.did}')">🗑️</button></div>`).join("")||`<p class="font-bold opacity-70">Chưa có lớp nào.</p>`}</div></div>
 <div class="lg:col-span-2 min-w-0"><div class="flex gap-2 overflow-x-auto pb-3">${chip("all","Tất cả ("+st.length+")")}${chip("none","⚠️ Chưa phân lớp ("+un+")")}${S.classes.map(c=>chip(c.did,esc(c.name))).join("")}</div>
 <div class="grid grid-cols-3 gap-3 mb-4"><div class="card text-center !p-3"><p class="text-3xl font-extrabold">${F.length}</p><p class="font-bold text-sm">Học sinh</p></div><div class="card text-center !p-3"><p class="text-3xl font-extrabold">${avg}%</p><p class="font-bold text-sm">Tiến độ TB</p></div><div class="card text-center !p-3"><p class="text-3xl font-extrabold">${F.reduce((a,s)=>a+(s.score||0),0)}</p><p class="font-bold text-sm">Tổng sao</p></div></div>
 <div class="flex justify-end mb-3"><button class="btn !py-2 !text-base bg-emerald-500" onclick="A.csv()">⬇️ Xuất bảng điểm (.csv)</button></div>
 <div class="card overflow-x-auto"><table class="w-full min-w-[680px] text-left"><thead><tr class="border-b-2 font-extrabold"><th class="p-2">Học sinh</th><th class="p-2">Lớp</th><th class="p-2 w-1/5">Tiến độ</th><th class="p-2">Sao</th><th class="p-2">Game (1/2/3/4)</th><th class="p-2">Thi thử</th></tr></thead><tbody>
 ${F.map(s=>`<tr class="border-b dark:border-slate-700"><td class="p-2 font-bold">${esc(s.name)}<br><span class="text-xs opacity-60">${esc(s.email)}</span></td><td class="p-2">${cls(s)?`<select class="inp !py-1" onchange="A.setC('${s.did}',this.value)">${opt(s.classId)}</select>`:`<span class="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-700 border border-orange-400 font-extrabold text-sm">⚠️ Chưa xếp lớp</span>${S.classes.length?`<select class="inp !py-1 mt-1" onchange="A.setC('${s.did}',this.value)"><option value="">-- Chọn lớp --</option>${S.classes.map(c=>`<option value="${c.did}">${esc(c.name)}</option>`).join("")}</select>`:`<i class="block text-sm">Hãy tạo lớp trước</i>`}`}</td><td class="p-2">${bar(s.pct||0)}<span class="text-sm font-bold">${s.pct||0}%</span></td><td class="p-2 font-extrabold">⭐ ${s.score||0}</td><td class="p-2 text-sm font-bold">${["g1","g2","g3","g4"].map(k=>s.games?.[k]||0).join(" / ")}</td><td class="p-2 font-bold">${s.exam?.best??"–"}/10</td></tr>`).join("")||`<tr><td colspan="6" class="p-6 text-center font-bold opacity-70">Không có học sinh nào ở mục này.</td></tr>`}</tbody></table></div></div></div>`}

function tAnn(){const T={all:"🌐 Toàn hệ thống",class:"🏫 Một lớp",user:"👤 Một học sinh"};
 return `<div class="grid lg:grid-cols-5 gap-5"><div class="card lg:col-span-2 grid gap-3 content-start"><h2 class="text-xl font-extrabold">📢 Soạn thông báo</h2><input id="at" class="inp" placeholder="Tiêu đề"><textarea id="ab" rows="4" class="inp" placeholder="Nội dung"></textarea>
 <select id="ag" class="inp" onchange="A.tg(this.value)">${Object.entries(T).map(([k,t])=>`<option value="${k}" ${S.tg==k?"selected":""}>${t}</option>`).join("")}</select>
 ${S.tg=="class"?`<select id="ac" class="inp"><option value="">— Chọn lớp —</option>${S.classes.map(c=>`<option value="${c.did}">${esc(c.name)}</option>`).join("")}</select>`:""}${S.tg=="user"?`<select id="au" class="inp"><option value="">— Chọn học sinh —</option>${stu().map(u=>`<option value="${u.did}">${esc(u.name)} (${esc(u.email)})</option>`).join("")}</select>`:""}
 <button class="btn bg-sky-500" onclick="A.send()">📨 Gửi thông báo</button></div>
 <div class="card lg:col-span-3"><h2 class="text-xl font-extrabold mb-3">🕘 Lịch sử đã gửi (${S.ann.length})</h2><div class="grid gap-2">${[...S.ann].sort((a,b)=>b.createdAt-a.createdAt).map(a=>`<div class="rounded-2xl bg-sky-50 dark:bg-slate-700 p-3"><div class="flex gap-2 items-start"><b class="flex-1">${esc(a.title)}</b><button ${rb} onclick="A.delA('${a.did}')">🗑️ Xóa</button></div><p class="text-sm">${esc(a.body)}</p><p class="text-xs font-bold opacity-60 mt-1">${T[a.target]||""}${a.toName?": "+esc(a.toName):""} · ${new Date(a.createdAt).toLocaleString("vi-VN")}</p></div>`).join("")||`<p class="font-bold opacity-70">Chưa có thông báo nào.</p>`}</div></div></div>`}

const ulkBox=()=>{const u=S.ulk;if(!u)return"";return `<div class="card mb-5 ring-4 ring-emerald-300 grid gap-2"><b>🔓 Đã mở khóa bài: ${esc(u.t)}</b><div class="flex flex-wrap gap-2 items-center"><button class="btn !py-2 !text-sm bg-sky-500" onclick="A.annLesson('all')">📢 Thông báo bài này cho toàn trường</button><select id="ulc" class="inp !w-auto"><option value="">— Chọn lớp —</option>${S.classes.map(c=>`<option value="${c.did}">${esc(c.name)}</option>`).join("")}</select><button class="btn !py-2 !text-sm bg-emerald-500" onclick="A.annLesson('class')">📢 Thông báo cho lớp</button><button ${rb} onclick="A.ulk(null)">Bỏ qua</button></div></div>`};
const row=(col,x)=>{const b=x.builtin;return `<div class="flex flex-wrap items-center gap-2 rounded-2xl bg-sky-50 dark:bg-slate-700 p-3"><span class="text-2xl">${esc(x.ic||"📝")}</span><b class="flex-1 min-w-[8rem]">${esc(x.t||"(không tên)")}</b>${b?`<span class="tag bg-slate-200 text-slate-800">Gốc</span>`:""}${x.status=="draft"?`<span class="tag bg-amber-200 text-amber-900">Nháp</span>`:""}${x.hidden?`<span class="tag bg-red-200 text-red-900">Đang ẩn</span>`:""}${col=="lessons"&&x.locked?`<span class="tag bg-orange-200 text-orange-900">🔒 Đang khóa</span>`:""}${col=="lessons"?`<button ${rb} onclick="A.lock('${x.did}')">${x.locked?"🔓 Mở khóa":"🔒 Khóa"}</button>`:""}${!b&&x.status!="draft"?`<button ${rb} onclick="A.edit('${col}','${x.did}')">✏️ Sửa</button>`:""}${x.status=="draft"?`<button ${rb} onclick="A.openAI('${col}','${x.did}')">🤖 Mở ở AI Studio</button>`:`<button ${rb} onclick="A.hide('${col}','${x.did}')">${x.hidden?"👁️ Hiện":"🙈 Ẩn"}</button>`}${!b?`<button ${rb} onclick="A.del('${col}','${x.did}')">🗑️ Xóa</button>`:""}</div>`};
function edForm(){const {col,did,o}=S.ed,L=col=="lessons",body=L?o.tasks:col=="exams"?o.qs:o.type=="pairs"?o.pairs:o.type=="html"?o.html:o.levels;
 return `<div class="card mb-5 ring-4 ring-sky-300"><h3 class="font-extrabold text-xl mb-3">${did?"✏️ Sửa":"➕ Thêm mới"}${o.type?" · "+o.type:""}</h3><div class="grid gap-3"><div class="grid grid-cols-[5rem_1fr] gap-3"><input id="ei" class="inp text-center" value="${esc(o.ic||"")}" placeholder="🙂"><input id="et" class="inp" value="${esc(o.t||"")}" placeholder="Tiêu đề"></div>${L?`<input id="ev" class="inp" placeholder="ID hoặc link YouTube (tuỳ chọn)" value="${esc(o.v||"")}"><input id="es" class="inp" placeholder="Giới thiệu ngắn" value="${esc(o.s||"")}">`:""}${col=="lessons"||col=="exams"?`<label class="grid gap-1 font-bold text-sm">📎 Tải file câu hỏi/đáp án (.txt, .csv, .json, .docx)<input type="file" accept=".txt,.csv,.json,.docx" class="inp !p-2" onchange="A.fileEd(this)"></label>`:""}<textarea id="ej" rows="12" class="inp font-mono text-sm">${esc(o.type=="html"?o.html:JSON.stringify(body,null,1))}</textarea><p class="text-xs font-bold opacity-70">${L?"Đúng 3 nhiệm vụ.":""} Câu hỏi: {q, o:[đáp án…], a: số thứ tự đáp án đúng (từ 0), e: giải thích}. Mê cung: lưới 5x5 với . # * (tự kiểm tra BFS khi lưu).</p><div class="flex gap-2"><button class="btn bg-emerald-500" onclick="A.saveEd()">Lưu</button><button class="btn bg-slate-500" onclick="A.closeEd()">Hủy</button></div></div></div>`}
function tCt(){const sec=(h,col,list,add)=>`<div class="card mb-5"><div class="flex flex-wrap items-center gap-2 mb-3"><h2 class="text-xl font-extrabold flex-1">${h} (${list.length})</h2>${add}</div><div class="grid gap-2">${list.map(x=>row(col,x)).join("")||`<p class="font-bold opacity-70">Trống.</p>`}</div></div>`;
 const ab=(c,t,y)=>`<button class="btn !py-2 !text-sm bg-sky-500" onclick="A.add('${c}','${y||""}')">${t}</button>`;
 return `${ulkBox()}<div class="card mb-5 flex flex-wrap gap-2 items-center"><b class="flex-1 min-w-[12rem]">🛟 Dữ liệu gốc (6 bài học & 3 trò chơi)</b><button class="btn !py-2 !text-sm bg-emerald-500" onclick="A.sync()">⬆️ Đồng bộ lên Firestore (1 lần đầu)</button><button class="btn !py-2 !text-sm bg-red-500" onclick="A.restore()">♻️ Khôi phục mặc định</button></div>${S.ed?edForm():""}`
 +sec("📚 Bài học & Nhiệm vụ","lessons",[...S.lessons].sort((a,b)=>(a.order||0)-(b.order||0)),ab("lessons","➕ Thêm"))
 +sec("📝 Đề kiểm tra","exams",S.exams,ab("exams","➕ Thêm"))
 +sec("🎮 Trò chơi","custom_games",S.games,ab("custom_games","🧩 Ghép cặp","pairs")+ab("custom_games","🌉 Xếp bước","steps")+ab("custom_games","🤖 Mê cung","maze")+ab("custom_games","🎮 Trò chơi (HTML)","html"))}

function tApv(){const P=S.users.filter(u=>u.role=="pending_teacher");
 return `<div class="card"><h2 class="text-xl font-extrabold mb-1">🛡️ Duyệt tài khoản Giáo viên</h2><p class="text-sm font-bold opacity-70 mb-3">Chỉ Admin tối cao (${esc(ADMIN)}) thấy mục này.</p><div class="grid gap-2">${P.map(u=>`<div class="flex flex-wrap items-center gap-2 rounded-2xl bg-sky-50 dark:bg-slate-700 p-3"><div class="flex-1 min-w-[12rem]"><b>${esc(u.name)}</b><br><span class="text-sm opacity-70">${esc(u.email)}</span></div><button class="btn !py-2 !text-sm bg-emerald-500" onclick="A.approve('${u.did}')">✅ Duyệt</button><button class="btn !py-2 !text-sm bg-red-500" onclick="A.reject('${u.did}')">❌ Từ chối</button></div>`).join("")||`<p class="font-bold opacity-70">Không có tài khoản nào đang chờ duyệt.</p>`}</div></div>`}

/* ---- AI Studio ---- */
const LB={lesson:"một Bài học gồm 3 nhiệm vụ (mỗi nhiệm vụ có câu hỏi trắc nghiệm kèm giải thích)",exam:"một Đề kiểm tra 10-15 câu trắc nghiệm",pairs:"trò chơi Ghép cặp khái niệm - biểu tượng",steps:"trò chơi Xếp 5 bước đúng thứ tự",maze:"trò chơi Mê cung 5x5 cho robot",game:"một trò chơi tương tác nhỏ (HTML + CSS + JavaScript) do bạn tự thiết kế hoàn toàn mới theo mô tả của giáo viên"};
const SCH={lesson:`{"t":"Tên bài","ic":"emoji","s":"1-2 câu mở đầu vui","tasks":[{"n":"Tên nhiệm vụ","qs":[{"q":"Câu hỏi","o":["A","B","C","D"],"a":0,"e":"Giải thích ngắn"}]}]} — ĐÚNG 3 nhiệm vụ, mỗi nhiệm vụ 2-3 câu, "a" là chỉ số (từ 0) của đáp án đúng.`,
exam:`{"t":"Tên đề","qs":[{"q":"","o":["","","",""],"a":0,"e":""}]} — 10-15 câu, 4 đáp án (hoặc Đúng/Sai với 2 đáp án), "a" bắt đầu từ 0.`,
pairs:`{"t":"","ic":"emoji","pairs":[{"a":"khái niệm","b":"đúng 1 emoji"}]} — đúng 8 cặp.`,
steps:`{"t":"","ic":"emoji","levels":[{"t":"Tên màn","steps":["bước 1","bước 2","bước 3","bước 4","bước 5"]}]} — 3 màn, mỗi màn đúng 5 bước, liệt kê THEO ĐÚNG THỨ TỰ.`,
maze:`{"t":"","ic":"🤖","levels":[{"n":"Dễ","g":[".....",".....",".....",".....","....."]}]} — 3 màn Dễ/Trung bình/Khó; lưới 5x5, "." đường đi, "#" tường, "*" đích (đúng 1). Robot xuất phát ở g[4][0] hướng lên.`,
game:`{"t":"Tên trò chơi","ic":"emoji","html":"<!DOCTYPE html>..."} — trường "html" là MỘT chuỗi chứa trọn vẹn tài liệu HTML (có <head> với <meta name=viewport>, <style>, <body> và <script>) tự chạy độc lập: KHÔNG dùng thư viện/CDN/ảnh/font ngoài, KHÔNG fetch, KHÔNG localStorage, KHÔNG alert/prompt; dùng pointer events/click để chạy mượt cả cảm ứng điện thoại lẫn chuột PC; bố cục co giãn theo chiều rộng, tối đa cao 520px, nút bấm to (≥44px), chữ lớn, giao diện tiếng Việt vui nhộn cho học sinh tiểu học; có nút "Chơi lại" và hiện thông báo thắng/thua ngay trong trò chơi. Mã gọn nhẹ (dưới 9000 ký tự). Escape đúng dấu " và xuống dòng (\\n) trong chuỗi JSON.`};
async function ask(parts){const key=localStorage.getItem("gem_key");if(!key)throw Error("Hãy nhập Gemini API Key trước.");const m=localStorage.getItem("gem_model")||"gemini-2.5-flash";
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(key)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts}],generationConfig:{responseMimeType:"application/json",temperature:.7}})});
 const j=await r.json();if(!r.ok)throw Error(j.error?.message||"Lỗi Gemini "+r.status);
 return JSON.parse((j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("").replace(/```json|```/g,"").trim())}
async function saveDraft(k,d){const a=S.ai,col=k=="lesson"?"lessons":k=="exam"?"exams":"custom_games";
 if(a.ref&&a.col==col)return updateDoc(doc(db,col,a.ref),{...d,status:"draft"});
 let ref;const o={...d,status:"draft",hidden:false,builtin:false,createdAt:Date.now()};
 if(col=="lessons"){const n=nextId();Object.assign(o,{id:n,order:n,c:GR[n%6]});ref="l"+n}else ref=doc(collection(db,col)).id;
 await setDoc(doc(db,col,ref),o);a.ref=ref;a.col=col}
function tAi(){const a=S.ai,K=[["lesson","📚 Bài học (3 nhiệm vụ)"],["exam","📝 Đề kiểm tra"],["game","🎮 Trò chơi"]];if(["pairs","steps","maze"].includes(a.kind))K.push([a.kind,"✏️ Bản nháp trò chơi cũ ("+a.kind+")"]);
 const d=a.d;
 return `<div class="grid lg:grid-cols-2 gap-5"><div class="card grid gap-3 content-start"><h2 class="text-xl font-extrabold">🤖 AI Studio</h2>
 <input id="gk" type="password" class="inp" placeholder="Gemini API Key (chỉ lưu trong trình duyệt này)" value="${esc(localStorage.getItem("gem_key")||"")}" oninput="A.key()">
 <input id="gm" class="inp" placeholder="Model" value="${esc(localStorage.getItem("gem_model")||"gemini-2.5-flash")}" oninput="A.key()">
 <select id="ak" class="inp">${K.map(([k,t])=>`<option value="${k}" ${a.kind==k?"selected":""}>${t}</option>`).join("")}</select>
 <textarea id="ap" rows="3" class="inp" placeholder="Yêu cầu (VD: Bài về mật khẩu an toàn cho lớp 3)"></textarea>
 <input id="al" class="inp" placeholder="Link YouTube hoặc link web bài học (tuỳ chọn)">
 <textarea id="ax" rows="4" class="inp" placeholder="Nội dung nguồn: dán câu hỏi/đáp án, văn bản bài học… (hoặc tải file bên dưới; cũng dùng làm văn bản dự phòng nếu không đọc được link web)">${esc(a.src||"")}</textarea>
 <label class="grid gap-1 font-bold text-sm">📎 Tải file câu hỏi/đáp án (.txt, .csv, .json, .docx)<input type="file" accept=".txt,.csv,.json,.docx" class="inp !p-2" onchange="A.file(this)"></label>
 <button class="btn bg-violet-500" onclick="A.gen()" ${a.busy?"disabled":""}>${a.busy?"⏳ Đang tạo…":"✨ Tạo bằng AI"}</button>${a.msg?`<p class="font-bold">${esc(a.msg)}</p>`:""}</div>
 <div class="card">${d?`<h3 class="text-xl font-extrabold">${esc(d.ic||"")} ${esc(d.t)} <span class="tag bg-amber-200 text-amber-900">Nháp</span></h3><details class="my-2"><summary class="font-bold cursor-pointer">Xem nội dung (JSON)</summary><pre class="text-xs whitespace-pre-wrap max-h-64 overflow-auto">${esc(JSON.stringify(d,null,1))}</pre></details>
 <div class="flex flex-wrap gap-2 my-3"><button class="btn !py-2 !text-base bg-sky-500" onclick="A.pv()">${S.pv?"✖ Đóng dùng thử":"🎮 Dùng thử ngay"}</button><button class="btn !py-2 !text-base bg-emerald-500" onclick="A.pub()">✅ Duyệt & Đăng công khai</button></div>
 ${S.pv?`<div class="rounded-2xl border-2 border-dashed border-sky-300 p-4 mb-3"><p class="text-xs font-bold opacity-70 mb-2">Chế độ dùng thử – KHÔNG ghi điểm vào tài khoản thật</p><div id="pv"></div></div>`:""}
 <textarea id="ar" rows="2" class="inp" placeholder="Yêu cầu chỉnh sửa tiếp…"></textarea><button class="btn !py-2 !text-base bg-violet-500 mt-2" onclick="A.gen(1)" ${a.busy?"disabled":""}>🔁 Nhờ AI chỉnh sửa tiếp</button>`:`<p class="font-bold opacity-70">Bản nháp sẽ hiện ở đây (lưu với status: "draft", học sinh chưa thấy).</p>`}</div></div>`}
function mountPv(){const a=S.ai,d=a.d,el=$("#pv"),k=a.kind;if(!el||!d)return;
 if(k=="lesson")playQuiz(el,d.tasks.flatMap(t=>t.qs.map(q=>({...q,h:t.n}))));else if(k=="exam")playQuiz(el,d.qs.map(q=>({...q,h:d.t})));else playGame(el,{...d,type:d.type||k})}

/* ---- Vẽ giao diện ---- */
function render(keep=true){const root=$("#adminRoot");if(!S.u)return;
 const vals={},fid=document.activeElement?.id;
 if(keep)document.querySelectorAll("#main [id]").forEach(e=>{if("value" in e)vals[e.id]=e.value});
 root.innerHTML=shell({cls:tCls,ann:tAnn,ct:tCt,ai:tAi,apv:S.admin?tApv:tCls}[S.tab]());
 for(const k in vals){const e=document.getElementById(k);if(e&&"value" in e)e.value=vals[k]}
 if(fid){const e=document.getElementById(fid);e&&e.focus&&e.focus()}
 lockRO();if(S.tab=="ai"&&S.pv&&S.ai.d)mountPv()}

/* ---- Hành động ---- */
const QS=()=>({q:"Câu hỏi?",o:["A","B","C","D"],a:0,e:"Giải thích"});
async function readFile(f){const n=f.name.toLowerCase();let t;
 if(n.endsWith(".docx")){if(!window.mammoth)throw Error("Chưa tải được thư viện đọc Word (mammoth). Hãy kiểm tra mạng.");t=(await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()})).value}
 else t=await f.text();return t.replace(/^\uFEFF/,"").trim().slice(0,60000)}
const kindOf=j=>{if(Array.isArray(j))return j.length&&j.every(okQ)?"exam":null;if(!j||typeof j!="object")return null;if(j.html)return"game";if(j.tasks)return"lesson";if(j.qs)return"exam";if(j.pairs)return"pairs";if(j.levels)return j.levels[0]?.g?"maze":"steps";return null};
function lockRO(){if(!S.ro)return;
 document.querySelectorAll("#main button[onclick],#main select[onchange],#main input[type=file]").forEach(e=>{const t=e.getAttribute("onclick")||e.getAttribute("onchange")||"";
  if(e.type=="file"||/A\.(saveC|ec|delC|setC|send|delA|sync|restore|add|edit|saveEd|hide|del|openAI|gen|pub|lock|annLesson|approve|reject)\(/.test(t)){e.disabled=true;e.title="Tài khoản Demo chỉ dùng để xem";e.classList.add("opacity-40","cursor-not-allowed")}})}
const A0={
 theme(){const d=document.documentElement.classList.toggle("dark");document.documentElement.dataset.theme=d?"xmas":"tet";try{localStorage.setItem("dark",d?1:0)}catch(e){}},
 async lock(id){const x=get("lessons",id),nl=!x.locked;await updateDoc(doc(db,"lessons",id),{locked:nl});S.ulk=nl?null:{did:id,t:x.t};say(nl?"🔒 Đã khóa bài. Học sinh chưa mở được bài này.":"🔓 Đã mở khóa bài. Bạn có thể thông báo ngay cho lớp/toàn trường.",false)},
 ulk(x){S.ulk=x;render(false)},
 async annLesson(g){const u=S.ulk;if(!u)return;const o={title:"🔓 Bài học mới đã mở: "+u.t,body:"Giáo viên vừa mở khóa bài \""+u.t+"\". Các em vào Kho bài học để học nhé!",target:g,createdAt:Date.now(),by:S.u.uid};
  if(g=="class"){o.classId=v("ulc");if(!o.classId)return say("Hãy chọn lớp nhận thông báo.");o.toName=cn(o.classId)}
  await addDoc(collection(db,"announcements"),o);S.ulk=null;S.tab="ann";say("✅ Đã gửi thông báo bài học – xem trong danh sách Thông báo đã gửi.",false)},
 async approve(id){if(!S.admin)return say("Chỉ Admin tối cao mới được duyệt.");await updateDoc(doc(db,"users",id),{role:"teacher",approvedAt:Date.now(),approvedBy:S.u.email});say("✅ Đã duyệt tài khoản giáo viên.",false)},
 async reject(id){if(!S.admin)return say("Chỉ Admin tối cao mới được từ chối.");if(!confirm("Từ chối yêu cầu này? Tài khoản sẽ trở về vai trò Học sinh."))return;await updateDoc(doc(db,"users",id),{role:"student",teacherRequest:"rejected"});say("Đã từ chối. Tài khoản trở về vai trò Học sinh.",false)},
 async file(inp){const f=inp.files[0];if(!f)return;const a=S.ai;let t;try{t=await readFile(f)}catch(e){inp.value="";return say("⚠️ "+e.message)}inp.value="";
  let j=null;try{j=JSON.parse(t)}catch(e){}const k=j&&kindOf(j);
  if(k){fix.n=0;let d;try{d=fix(k,Array.isArray(j)?{t:f.name.replace(/\.[^.]+$/,""),qs:j}:j)}catch(e){return say("⚠️ File JSON chưa đúng chuẩn: "+e.message)}
   a.kind=k;a.d=d;a.ref=null;a.col=null;await saveDraft(k,d);a.msg="✅ Đã đọc thẳng file JSON và lưu bản nháp (draft). Bấm Dùng thử hoặc Duyệt & Đăng công khai.";return render(false)}
  a.src=t;const x=$("#ax");if(x)x.value=t;a.msg="📎 Đã nạp "+t.length+" ký tự từ "+f.name+" vào ô nội dung. Chọn loại (Bài học / Đề kiểm tra / Trò chơi) rồi bấm ✨ Tạo bằng AI.";render()},
 async fileEd(inp){const f=inp.files[0];if(!f||!S.ed)return;let t;try{t=await readFile(f)}catch(e){inp.value="";return say("⚠️ "+e.message)}inp.value="";
  const col=S.ed.col;let j=null;try{j=JSON.parse(t)}catch(e){}
  if(j){const body=col=="exams"?(Array.isArray(j)?j:j.qs):(Array.isArray(j)?j:j.tasks);
   if(body){$("#ej").value=JSON.stringify(body,null,1);if(!Array.isArray(j)&&j.t&&!v("et"))$("#et").value=j.t;return say("✅ Đã đọc thẳng file JSON vào khung dữ liệu. Kiểm tra rồi bấm Lưu.")}}
  Object.assign(S.ai,{kind:col=="lessons"?"lesson":"exam",src:t,d:null,ref:null,col:null,msg:"📎 Đã nạp "+t.length+" ký tự từ "+f.name+". Bấm ✨ Tạo bằng AI để chuyển thành "+(col=="lessons"?"Bài học":"Đề kiểm tra")+"."});
  S.ed=null;S.tab="ai";S.pv=false;render(false);scrollTo(0,0)},
 tab(k){S.tab=k;S.ed=null;S.msg="";render(false);scrollTo(0,0)},
 f(k){S.f=k;render()},
 ec(id){S.ec=id;render(false)},
 async saveC(){const n=v("cn");let c=v("cc").toUpperCase().replace(/[^A-Z0-9_-]/g,"");if(!n)return say("Hãy nhập tên lớp.");
  if(!c){const base=nd(n).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5)||"LOP";do c=base+(10+Math.random()*90|0);while(S.classes.some(x=>x.code==c))}
  if(S.classes.some(x=>x.code==c&&x.did!=S.ec))return say("Mã lớp đã tồn tại, hãy chọn mã khác.");
  if(S.ec){const id=S.ec,b=writeBatch(db);b.update(doc(db,"classes",id),{name:n,code:c});stu().filter(u=>u.classId==id).forEach(u=>b.update(doc(db,"users",u.did),{className:n}));await b.commit()}
  else await addDoc(collection(db,"classes"),{name:n,code:c,createdAt:Date.now()});
  S.ec=null;say("✅ Đã lưu lớp (mã: "+c+").",false)},
 async delC(id){if(!confirm("Xóa lớp này? Học sinh trong lớp sẽ trở về mục 'Chưa phân lớp'."))return;const b=writeBatch(db);
  stu().filter(u=>u.classId==id).forEach(u=>b.update(doc(db,"users",u.did),{classId:null,className:""}));b.delete(doc(db,"classes",id));await b.commit();if(S.f==id)S.f="all";say("Đã xóa lớp.")},
 async setC(uid,cid){await setDoc(doc(db,"users",uid),{classId:cid||null,className:cn(cid)},{merge:true})},
 csv(){const H=["Họ tên","Email","Lớp","Tiến độ (%)","Nhiệm vụ xong","Tổng sao","Ghép cặp","Xếp bước","Mê cung","Gõ phím","Thi thử (/10)"],q=x=>'"'+String(x??"").replace(/"/g,'""')+'"';
  const R=fil().map(s=>[s.name,s.email,cn(s.classId),s.pct||0,Object.keys(s.prog||{}).length,s.score||0,s.games?.g1||0,s.games?.g2||0,s.games?.g3||0,s.games?.g4||0,s.exam?.best??""]);
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\uFEFF"+[H,...R].map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));a.download="bang-diem.csv";a.click()},
 tg(x){S.tg=x;render()},
 async send(){const t=v("at"),b=v("ab"),g=S.tg;if(!t||!b)return say("Hãy nhập tiêu đề và nội dung.");
  const o={title:t,body:b,target:g,createdAt:Date.now(),by:S.u.uid};
  if(g=="class"){o.classId=v("ac");if(!o.classId)return say("Hãy chọn lớp nhận.");o.toName=cn(o.classId)}
  if(g=="user"){o.uid=v("au");if(!o.uid)return say("Hãy chọn học sinh nhận.");o.toName=S.users.find(u=>u.did==o.uid)?.name||""}
  await addDoc(collection(db,"announcements"),o);say("✅ Đã gửi thông báo.",false)},
 async delA(id){if(confirm("Xóa thông báo này?")){await deleteDoc(doc(db,"announcements",id));say("Đã xóa thông báo.")}},
 async sync(){const D=seedDocs(await seedData());let n=0;
  for(const [c,i,d] of D)if(!(await getDoc(doc(db,c,i))).exists()){await setDoc(doc(db,c,i),d);n++}
  say(n?`✅ Đã đồng bộ ${n} mục gốc lên Firestore.`:"ℹ️ Dữ liệu gốc đã có sẵn – không ghi đè (tiến độ và cờ ẩn được giữ nguyên).",false)},
 async restore(){if(!confirm("Ghi đè 6 bài học & 3 trò chơi gốc về mặc định (bỏ trạng thái ẩn)? Nội dung tự tạo không bị ảnh hưởng."))return;
  const b=writeBatch(db);seedDocs(await seedData()).forEach(([c,i,d])=>b.set(doc(db,c,i),d));await b.commit();say("♻️ Đã khôi phục dữ liệu mặc định.",false)},
 add(c,t){S.ed={col:c,did:null,o:{lessons:{t:"",ic:"📘",v:"",s:"",tasks:Array.from({length:3},(_,i)=>({n:"Nhiệm vụ "+(i+1),qs:[QS()]}))},exams:{t:"",ic:"📝",qs:Array.from({length:5},QS)},
   custom_games:{pairs:{type:"pairs",t:"",ic:"🧩",pairs:[1,2,3,4].map(i=>({a:"Khái niệm "+i,b:"😀"}))},steps:{type:"steps",t:"",ic:"🌉",levels:[{t:"Màn 1",steps:["Bước 1","Bước 2","Bước 3","Bước 4","Bước 5"]}]},maze:{type:"maze",t:"",ic:"🤖",levels:[{n:"Dễ",g:genMaze(),s:[4,0,0]}]},html:{type:"html",t:"",ic:"🎮",html:"<!DOCTYPE html>\n<html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><style>body{font-family:sans-serif;text-align:center;padding:16px}button{font-size:20px;padding:12px 20px;border-radius:12px}</style></head><body><h2>Trò chơi mới</h2><button onclick=\"this.textContent='Bạn vừa bấm!'\">Bấm vào đây</button></body></html>"}}[t]}[c]};render(false);scrollTo(0,0)},
 edit(c,id){S.ed={col:c,did:id,o:get(c,id)};render(false);scrollTo(0,0)},
 closeEd(){S.ed=null;render(false)},
 async saveEd(){const {col,did,o}=S.ed;let j,d;try{j=o.type=="html"?$("#ej").value:JSON.parse(v("ej"))}catch(e){return say("JSON chưa hợp lệ: "+e.message)}
  const b={t:v("et")||"(không tên)",ic:v("ei")||o.ic||"📝"};fix.n=0;
  try{d=col=="lessons"?fix("lesson",{...b,v:v("ev"),s:v("es"),tasks:j}):col=="exams"?fix("exam",{...b,qs:j}):o.type=="html"?fix("html",{...b,html:j}):fix(o.type,{...b,[o.type=="pairs"?"pairs":"levels"]:j})}catch(e){return say("⚠️ "+e.message)}
  if(did)await updateDoc(doc(db,col,did),d);
  else{const m={...d,status:"published",hidden:false,builtin:false,createdAt:Date.now()};
   if(col=="lessons"){const n=nextId();await setDoc(doc(db,col,"l"+n),{...m,id:n,order:n,c:GR[n%6]})}else await addDoc(collection(db,col),m)}
  S.ed=null;say("✅ Đã lưu."+(fix.n?` Đã thay ${fix.n} màn mê cung không hợp lệ/không giải được bằng màn tự sinh (BFS).`:""),false)},
 async hide(c,id){const x=get(c,id);await updateDoc(doc(db,c,id),{hidden:!x.hidden})},
 async del(c,id){const x=get(c,id);if(x.builtin)return say("Bài gốc không được xóa – hãy dùng nút Ẩn để giữ nguyên điểm cũ.");if(confirm("Xóa vĩnh viễn \""+x.t+"\"?")){await deleteDoc(doc(db,c,id));say("Đã xóa.")}},
 openAI(c,id){const x=get(c,id),{did,id:_i,order,c:_c,status,hidden,builtin,createdAt,key,...rest}=x;
  Object.assign(S.ai,{kind:c=="lessons"?"lesson":c=="exams"?"exam":x.type=="html"?"game":x.type,d:rest,ref:id,col:c,msg:"Đã mở bản nháp để chỉnh sửa."});S.pv=false;S.tab="ai";render(false);scrollTo(0,0)},
 key(){try{localStorage.setItem("gem_key",$("#gk").value.trim());localStorage.setItem("gem_model",$("#gm").value.trim()||"gemini-2.5-flash")}catch(e){}},
 async gen(rf){const a=S.ai;if(a.busy)return;const req=v(rf?"ar":"ap"),link=v("al");
  if(rf&&!req)return say("Hãy nhập yêu cầu chỉnh sửa.");if(!rf&&!req&&!link&&!v("ax"))return say("Hãy nhập yêu cầu hoặc dán link.");
  if(!rf){a.kind=v("ak");a.ref=null;a.col=null}
  const k=a.kind,yid=yt(link);let ctx=v("ax").slice(0,30000);a.busy=true;a.msg="";S.pv=false;render();
  try{
   if(link&&!yid&&!ctx){try{ctx=(await (await fetch("https://r.jina.ai/"+link)).text()).slice(0,12000)}catch(e){throw Error("Không đọc được link web. Hãy dán văn bản vào ô dự phòng.")}}
   const txt="Bạn là giáo viên Tin học tiểu học Việt Nam, giọng vui nhộn, dễ hiểu. "+(rf?`Bản nháp hiện tại:\n${JSON.stringify(a.d)}\nHãy chỉnh sửa theo yêu cầu: ${req}\n`:`Hãy tạo ${LB[k]} bằng tiếng Việt. Yêu cầu: ${req||"bám theo nội dung nguồn"}\n${ctx?"Nội dung nguồn:\n"+ctx+"\n":""}`)+`Chỉ trả về MỘT đối tượng JSON hợp lệ, không markdown, theo mẫu: ${SCH[k]}`;
   const yf=yid&&!rf?{fileData:{fileUri:"https://www.youtube.com/watch?v="+yid}}:null;let d;
   try{d=await ask(yf?[yf,{text:txt}]:[{text:txt}])}catch(e){if(!yf)throw e;d=await ask([{text:txt+"\n(Không xem được video, hãy dựa vào yêu cầu.)"}])}
   fix.n=0;d=fix(k,d);if(k=="lesson"&&yid&&!d.v)d.v=yid;a.d=d;await saveDraft(k,d);
   a.msg="✅ AI đã tạo bản nháp và lưu (status: draft)."+(fix.n?` Đã thay ${fix.n} màn mê cung không hợp lệ/không giải được bằng màn tự sinh (BFS).`:"")
  }catch(e){a.msg="⚠️ "+e.message}
  a.busy=false;render(false)},
 pv(){S.pv=!S.pv;render()},
 async pub(){const a=S.ai;if(!a.ref)return;await updateDoc(doc(db,a.col,a.ref),{status:"published",hidden:false,publishedAt:Date.now()});
  Object.assign(a,{d:null,ref:null,col:null,msg:"✅ Đã đăng công khai! Học sinh sẽ thấy khi tải lại trang."});S.pv=false;render(false)}
};
const WR=new Set(["saveC","ec","delC","setC","send","delA","sync","restore","add","edit","saveEd","hide","del","openAI","gen","pub","lock","annLesson","approve","reject","file","fileEd"]);
window.A={};for(const k in A0)window.A[k]=async(...x)=>{try{if(S.ro&&WR.has(k))return say("🔒 Tài khoản Demo chỉ dùng để xem, không thể chỉnh sửa dữ liệu.");await A0[k](...x)}catch(e){say("⚠️ "+(e.code||e.message))}};

/* ---- Khởi động & kiểm tra quyền ---- */
const root=$("#adminRoot");
onAuthStateChanged(auth,async u=>{
 if(!u){root.innerHTML=gate("🔒","Bạn chưa đăng nhập","Hãy đăng nhập bằng tài khoản Giáo viên ở trang học tập, rồi mở lại trang Quản trị.");return}
 try{const d=await getDoc(doc(db,"users",u.uid)),x=d.exists()?d.data():{};
  const em=(u.email||"").toLowerCase();S.admin=em===ADMIN;S.ro=em===DEMO_T;
  if(x.role=="pending_teacher"&&!S.admin){root.innerHTML=gate("⏳","Đang chờ Admin duyệt","Tài khoản giáo viên của bạn đang chờ Admin duyệt. Vui lòng quay lại sau khi được duyệt.");return}
  if(x.role!=="teacher"&&!S.admin){root.innerHTML=gate("⛔","Chỉ dành cho Giáo viên","Tài khoản "+esc(u.email)+" không có quyền truy cập trang Quản trị.");return}
  S.u=u;
  [["users","users",["cls","ann","apv"]],["classes","classes",["cls","ann"]],["announcements","ann",["ann"]],["lessons","lessons",["ct"]],["exams","exams",["ct"]],["custom_games","games",["ct"]]]
   .forEach(([c,k,tabs])=>onSnapshot(collection(db,c),s=>{S[k]=s.docs.map(x=>({...x.data(),did:x.id}));if(tabs.includes(S.tab)&&!S.pv&&!(S.tab=="ct"&&S.ed))render()},e=>say("Không đọc được "+c+": "+e.code+" – hãy kiểm tra Firestore Rules.")));
  render(false)
 }catch(e){root.innerHTML=gate("⚠️","Không kiểm tra được quyền",esc(e.code||e.message))}});
}
if(document.getElementById("adminRoot"))boot();
           
