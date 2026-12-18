/* fun.js – Tin học Vui: cây của Tít, tủ đồ, combo, sự thật thú vị.
   Module độc lập: không đụng Firebase, điểm thật hay bảng xếp hạng.
   Lựa chọn của học sinh được lưu trong localStorage theo uid. */

const K = "tvfun_";
const lg = (k, u) => { try { return localStorage.getItem(K + k + "_" + (u || "guest")); } catch (e) { return null; } };
const ls = (k, u, v) => { try { localStorage.setItem(K + k + "_" + (u || "guest"), v); } catch (e) {} };
const r1 = n => +n.toFixed(1);

/* ================= 1) CÂY CỦA TÍT ================= */
export const plantStage = (p, st) => {
  const a = p >= 100 ? 4 : p >= 70 ? 3 : p >= 40 ? 2 : p >= 20 ? 1 : 0;
  const b = st >= 40 ? 4 : st >= 25 ? 3 : st >= 12 ? 2 : st >= 4 ? 1 : 0;
  return Math.max(a, b);
};

const lf = (x, y, r, c = "#65a30d") => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.6" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
const fl = (x, y, c = "#fde047", s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${r1(Math.cos(a * Math.PI / 180) * 4.6)}" cy="${r1(Math.sin(a * Math.PI / 180) * 4.6)}" r="3.6" fill="${c}" stroke="#f59e0b" stroke-width=".6"/>`).join("")}<circle r="2" fill="#b45309"/></g>`;
const bud = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#fbbf24"/><path d="M${x - 2} ${y + 2}h4" stroke="#b45309" stroke-width="1.6"/>`;
const sp = (x, y, d) => `<path class="twk2" style="animation-delay:${d}s;transform-box:fill-box;transform-origin:center" d="M${x} ${y - 5}l1.6 3.4 3.4 1.6-3.4 1.6L${x} ${y + 5}l-1.6-3.4-3.4-1.6 3.4-1.6z" fill="#fff7ae"/>`;
const seed = c => `<ellipse cx="50" cy="101" rx="5" ry="3" fill="#a16207"/><path d="M44 97q-2-4 2-6M56 96q3-3 0-7" stroke="${c}" stroke-width="1.6" fill="none" stroke-linecap="round"/>${sp(66, 90, 0)}${sp(34, 88, .6)}`;

const potT = `<path d="M24 108h52l-6 34H30z" fill="#dc2626"/><rect x="20" y="100" width="60" height="12" rx="5" fill="#b91c1c"/><path d="M27 124h46" stroke="#fbbf24" stroke-width="3"/><circle cx="50" cy="133" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/><rect x="48.2" y="131.2" width="3.6" height="3.6" fill="#b45309"/><ellipse cx="50" cy="102" rx="26" ry="5" fill="#78350f"/>`;
const potX = `<path d="M24 108h52l-6 34H30z" fill="#b91c1c"/><rect x="20" y="100" width="60" height="12" rx="5" fill="#fff"/><path d="M30 126l6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6" stroke="#fff" fill="none" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="50" cy="102" rx="26" ry="5" fill="#cbd5e1"/><ellipse cx="50" cy="101" rx="22" ry="3.5" fill="#fff"/>`;

/* Cây Mai (ban ngày – Tết) */
const TRUNK = `<path d="M50 102C48 86 54 74 50 60C47 50 52 42 50 34" stroke="#7c2d12" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M51 82C62 76 70 70 74 58M49 72C40 66 32 60 28 48M50 56C56 50 60 46 62 40" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const LEAVES = [[74, 56, -40], [70, 62, 20], [28, 46, 40], [32, 52, -20], [50, 32, -70], [56, 36, 20], [44, 38, -30], [62, 40, -20], [60, 72, 10], [38, 64, -10]].map(([x, y, r]) => lf(x, y, r)).join("");
const hangLixi = (x, y) => `<path d="M${x} ${y}v8" stroke="#fbbf24" stroke-width="1"/><rect x="${x - 4}" y="${y + 8}" width="8" height="12" rx="1.5" fill="#dc2626" stroke="#fbbf24" stroke-width="1"/><circle cx="${x}" cy="${y + 14}" r="2" fill="#fbbf24"/>`;
const hangCoin = (x, y) => `<path d="M${x} ${y}v6" stroke="#fbbf24" stroke-width="1"/><circle cx="${x}" cy="${y + 9}" r="3.6" fill="#fbbf24" stroke="#b45309" stroke-width="1"/><rect x="${x - 1.2}" y="${y + 7.8}" width="2.4" height="2.4" fill="#b45309"/>`;
const mai = s => {
  let t;
  if (s == 0) t = seed("#fde047");
  else if (s == 1) t = `<path d="M50 101V84" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round"/><path d="M50 87C38 87 32 77 34 70C44 70 50 76 50 87Z" fill="#84cc16"/><path d="M50 87C62 87 68 77 66 70C56 70 50 76 50 87Z" fill="#a3e635"/>`;
  else if (s == 2) t = `<g class="plant-sway">${TRUNK}${LEAVES}</g>`;
  else if (s == 3) t = `<g class="plant-sway">${TRUNK}${LEAVES}${bud(80, 50)}${bud(24, 40)}${bud(66, 64)}${bud(34, 58)}${fl(72, 50)}${fl(30, 44)}${fl(52, 28)}</g>`;
  else t = `<g class="plant-sway">${TRUNK}${[[28, 46, 40], [50, 32, -70], [62, 40, -20], [60, 72, 10]].map(([x, y, r]) => lf(x, y, r)).join("")}${[[72, 50], [30, 44], [52, 28], [64, 62], [36, 58], [80, 40], [22, 56], [60, 46]].map(([x, y], i) => fl(x, y, "#fde047", 1 + (i % 2) * .15)).join("")}${hangLixi(28, 60)}${hangLixi(76, 64)}${hangCoin(56, 70)}${hangCoin(42, 74)}${sp(84, 30, 0)}${sp(18, 36, .5)}${sp(52, 18, 1)}${sp(70, 84, 1.4)}</g>`;
  return `<svg viewBox="0 0 100 150" class="w-full">${t}${potT}</svg>`;
};

/* Cây thông Noel trong chậu (ban đêm – Giáng Sinh) */
const tier = (cy, w, h, c) => {
  const a = 50, t = cy - h;
  return `<path d="M50 ${t}C${r1(a + w * .35)} ${r1(t + h * .4)} ${r1(a + w * .45)} ${r1(t + h * .8)} ${a + w} ${cy}Q${r1(a + w * .7)} ${cy + 7} ${r1(a + w * .5)} ${cy + 3}Q${r1(a + w * .25)} ${cy + 9} 50 ${cy + 4}Q${r1(a - w * .25)} ${cy + 9} ${r1(a - w * .5)} ${cy + 3}Q${r1(a - w * .7)} ${cy + 7} ${a - w} ${cy}C${r1(a - w * .45)} ${r1(t + h * .8)} ${r1(a - w * .35)} ${r1(t + h * .4)} 50 ${t}Z" fill="${c}"/><path d="M50 ${t}C${r1(a - w * .35)} ${r1(t + h * .4)} ${r1(a - w * .45)} ${r1(t + h * .8)} ${a - w} ${cy}L50 ${cy + 3}Z" fill="#4ade80" opacity=".4"/><path d="M${r1(a - w * .5)} ${r1(t + h * .55)}Q50 ${r1(t + h * .8)} ${r1(a + w * .5)} ${r1(t + h * .55)}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/>`;
};
const star = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" fill="#fde047" opacity=".3" class="twk2"/><path d="M0 -9l2.7 5.6 6.1.9-4.4 4.3 1 6.1L0 4.9l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="#fde047" stroke="#f59e0b" stroke-width="1" stroke-linejoin="round"/></g>`;
const bauble = (x, y, c) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c}"/><circle cx="${x - 1}" cy="${y - 1.2}" r="1" fill="#fff" opacity=".8"/>`;
const light = (x, y, c, d) => `<circle class="twk2" style="animation-delay:${d}s;transform-box:fill-box;transform-origin:center" cx="${x}" cy="${y}" r="2.2" fill="${c}"/>`;
const pine = s => {
  const TR = `<rect x="46" y="90" width="8" height="14" rx="2" fill="#7c2d12"/>`;
  let t;
  if (s == 0) t = seed("#bae6fd");
  else if (s == 1) t = `<path d="M50 101V86" stroke="#0d9488" stroke-width="3.5" stroke-linecap="round"/><path d="M50 90C40 90 34 82 35 74C45 75 50 80 50 90Z" fill="#34d399"/><path d="M50 90C60 90 66 82 65 74C55 75 50 80 50 90Z" fill="#6ee7b7"/>`;
  else if (s == 2) t = `<g class="plant-sway">${TR}${tier(94, 24, 26, "#166534")}${tier(74, 17, 22, "#15803d")}</g>`;
  else if (s == 3) t = `<g class="plant-sway">${TR}${tier(96, 30, 28, "#166534")}${tier(74, 23, 26, "#15803d")}${tier(54, 16, 22, "#166534")}${star(50, 28, .8)}${bauble(36, 90, "#ef4444")}${bauble(62, 86, "#38bdf8")}${bauble(44, 68, "#fde047")}${bauble(58, 62, "#ef4444")}</g>`;
  else t = `<g class="plant-sway">${TR}${tier(98, 35, 30, "#166534")}${tier(76, 29, 28, "#15803d")}${tier(56, 22, 26, "#166534")}${tier(38, 15, 22, "#15803d")}<path d="M26 86Q50 98 74 84M32 66Q50 76 68 64M38 48Q50 56 62 46" stroke="#fde047" stroke-width="2" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/>${bauble(32, 92, "#ef4444")}${bauble(50, 94, "#fde047")}${bauble(68, 90, "#38bdf8")}${bauble(40, 72, "#38bdf8")}${bauble(60, 70, "#ef4444")}${bauble(46, 52, "#fde047")}${bauble(56, 44, "#ef4444")}${light(30, 80, "#fde047", 0)}${light(70, 78, "#ef4444", .5)}${light(36, 60, "#4ade80", 1)}${light(64, 58, "#fde047", 1.5)}${light(44, 40, "#38bdf8", .8)}${star(50, 14, 1)}</g>`;
  return `<svg viewBox="0 0 100 150" class="w-full">${t}${potX}</svg>`;
};

const MSG = [
  ["Mình là hạt mầm bé xíu. Làm 1 nhiệm vụ để tưới nước cho mình nhé! 💧", "Zzz… hạt mầm đang chờ bạn tưới nước đó!"],
  ["Mầm đã nảy 2 lá non rồi! Học thêm 1 nhiệm vụ để tưới nước cho cây lớn nhé!", "Cảm ơn bạn đã tưới nước! Mình vươn thêm một chút nha 🌱"],
  ["Cây cao lên, nhiều lá xanh rồi nè! Cố lên, sắp ra nụ rồi!", "Mình thích nắng và những nhiệm vụ bạn vừa làm lắm!"],
  ["Cây ra nụ và hoa rồi, đẹp quá! Còn một chút nữa là sai trĩu quả!", "Bạn học chăm quá, cây ra nhiều nụ lắm luôn!"],
  ["Cây sai trĩu quả lấp lánh rồi! Nhờ bạn học giỏi đó! 🌟", "Hoan hô! Cây của Tít đẹp nhất vườn nhờ có bạn!"]
];
let mi = 0;
export const plantMsg = (p, st) => { const s = plantStage(p, st); mi++; return MSG[s][mi % 2]; };
export const plantHtml = (p, st) => {
  const s = plantStage(p, st);
  return `<div class="relative shrink-0 w-20 md:w-24 xl:w-28"><span id="plantTip" class="ptip" role="status"></span><button class="plantbtn w-full" onclick="funWater()" aria-label="Cây của Tít – bấm để nghe lời nhắn"><div class="tet">${mai(s)}</div><div class="xm">${pine(s)}</div></button></div>`;
};

/* ================= 2) TỦ ĐỒ CỦA TÍT (mở bằng MỐC sao, không trừ điểm) ================= */
const HATS = {
  none: "",
  non: `<path d="M100 8L10 56Q100 74 190 56Z" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><path d="M100 8L58 65M100 8V70M100 8L142 65M100 8L30 61M100 8L170 61" stroke="#d97706" stroke-width="1.5" opacity=".6"/><path d="M34 62Q22 104 44 132M166 62Q178 104 156 132" stroke="#dc2626" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="10" r="4.5" fill="#dc2626"/>`,
  noel: `<path d="M30 52Q34 8 98 6Q150 8 170 52Z" fill="#dc2626" stroke="#991b1b" stroke-width="3"/><rect x="22" y="42" width="156" height="20" rx="10" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><circle cx="164" cy="10" r="11" fill="#fff" stroke="#e2e8f0" stroke-width="2"/>`,
  kinh: `<rect x="50" y="84" width="46" height="34" rx="13" fill="#020617" fill-opacity=".9" stroke="#38bdf8" stroke-width="3"/><rect x="104" y="84" width="46" height="34" rx="13" fill="#020617" fill-opacity=".9" stroke="#38bdf8" stroke-width="3"/><path d="M96 98h8" stroke="#38bdf8" stroke-width="3"/><path d="M58 93l12-2M112 93l12-2" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
  tho: `<g transform="rotate(-10 66 40)"><ellipse cx="66" cy="20" rx="13" ry="32" fill="#fff" stroke="#94a3b8" stroke-width="3"/><ellipse cx="66" cy="22" rx="6" ry="22" fill="#f9a8d4"/></g><g transform="rotate(10 134 40)"><ellipse cx="134" cy="20" rx="13" ry="32" fill="#fff" stroke="#94a3b8" stroke-width="3"/><ellipse cx="134" cy="22" rx="6" ry="22" fill="#f9a8d4"/></g>`,
  mien: `<path d="M48 44L54 10L78 30L100 4L122 30L146 10L152 44Z" fill="#fbbf24" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><rect x="48" y="38" width="104" height="10" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2"/><circle cx="54" cy="10" r="4.5" fill="#ef4444"/><circle cx="100" cy="4" r="4.5" fill="#38bdf8"/><circle cx="146" cy="10" r="4.5" fill="#ef4444"/><circle cx="100" cy="43" r="4" fill="#ef4444"/>`
};
export const ACC = [
  { id: "none", n: "Không đeo gì", need: 0 }, { id: "non", n: "Nón lá Tết", need: 2 }, { id: "noel", n: "Mũ Noel", need: 4 },
  { id: "kinh", n: "Kính râm ngầu", need: 8 }, { id: "tho", n: "Tai thỏ", need: 12 }, { id: "mien", n: "Vương miện vàng", need: 18 }
];
export const hatSvg = id => HATS[id] || "";
export const getHat = (u, st) => { const a = ACC.find(x => x.id == lg("hat", u)); return a && st >= a.need ? a.id : "none"; };
export const setHat = (u, id, st) => { const a = ACC.find(x => x.id == id); if (!a || st < a.need) return false; ls("hat", u, id); return true; };
export const closetList = (u, st) => {
  const cur = getHat(u, st);
  return ACC.map(a => {
    const ok = st >= a.need, sel = a.id == cur;
    const pv = `<svg viewBox="10 -6 180 130" class="w-16 h-12 mx-auto"><rect x="26" y="36" width="148" height="134" rx="44" fill="#e2e8f0"/><rect x="44" y="62" width="112" height="84" rx="30" fill="#0f172a"/>${HATS[a.id]}</svg>`;
    return `<button class="cl rounded-2xl p-2 text-center font-bold ${sel ? "sel" : ""} ${ok ? "" : "opacity-60"}" ${ok ? `onclick="funPick('${a.id}')"` : "disabled"}>${ok ? pv : `<div class="h-12 flex items-center justify-center text-3xl">🔒</div>`}<div class="text-sm mt-1">${a.n}</div><div class="text-xs opacity-80">${ok ? (sel ? "✔ Đang đeo" : "Bấm để đeo") : "Cần " + a.need + " ⭐"}</div></button>`;
  }).join("");
};
export const closetBox = (u, st) => `<div id="closet" class="hidden noprint fixed inset-0 z-[60] items-center justify-center p-4 bg-black/55" onclick="funOpen(false)"><div class="card max-w-md w-full relative" onclick="event.stopPropagation()"><button class="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-100 text-slate-800 font-extrabold" onclick="funOpen(false)" aria-label="Đóng">✕</button><h2 class="text-2xl font-extrabold mb-1">👕 Tủ đồ của Tít</h2><p class="text-sm font-bold opacity-80 mb-3">Đủ mốc sao là mở khóa, không bị trừ sao nhé!</p><div id="closetList" class="grid grid-cols-2 sm:grid-cols-3 gap-3">${closetList(u, st)}</div></div></div>`;

/* ================= 3) COMBO TRẢ LỜI ĐÚNG LIÊN TIẾP ================= */
export const combo = (n, ok, prev) => {
  if (ok && n >= 2) {
    const T = n >= 5 ? "Bất khả chiến bại!" : ["Giỏi quá!", "Siêu trí tuệ!", "Thiên tài nhí!"][n - 2];
    return `<div id="combo" class="combo c${Math.min(n, 4)}">🔥 Combo x${n} – ${T}</div>`;
  }
  if (!ok && prev >= 2) return `<div id="combo" class="combo soft">🌱 Không sao, mình bắt đầu combo mới nhé!</div>`;
  return "";
};

/* ================= 4) CÓ THỂ EM CHƯA BIẾT? ================= */
export const FACTS = [
  "Con chuột máy tính đầu tiên được làm bằng gỗ! Ông Douglas Engelbart phát minh ra nó vào những năm 1960.",
  "Từ “bug” (con bọ) dùng để gọi lỗi chương trình. Năm 1947, các kỹ sư thật sự tìm thấy một con bướm đêm kẹt trong máy tính Harvard Mark II!",
  "Các chữ trên bàn phím QWERTY được xếp từ thời máy đánh chữ cách đây hơn 100 năm, không phải theo thứ tự A, B, C.",
  "Chiếc máy tính điện tử ENIAC nặng khoảng 27 tấn và to bằng cả một căn phòng!",
  "Scratch do các nhà khoa học ở MIT tạo ra để trẻ em có thể lập trình bằng cách ghép các khối lệnh.",
  "Ada Lovelace được xem là người viết chương trình máy tính đầu tiên trên thế giới, từ hơn 170 năm trước!",
  "Máy tính chỉ hiểu hai con số 0 và 1. Mọi hình ảnh, âm thanh em thấy đều được tạo từ các số 0 và 1!",
  "Con chip trong máy tính được làm chủ yếu từ silicon, nguyên liệu có trong cát!",
  "“Hello, World!” là câu đầu tiên mà người mới học lập trình thường cho máy tính nói.",
  "Chiếc webcam đầu tiên trên thế giới dùng để xem bình cà phê ở Đại học Cambridge còn đầy hay không!"
];
export const factCard = i => `<div class="fact mt-8 rounded-3xl p-5"><h3 class="text-xl font-extrabold mb-2">💡 Có thể em chưa biết?</h3><p id="funFactTxt" class="font-bold text-lg leading-snug">${FACTS[i % FACTS.length]}</p><button class="btn !py-2 !text-base mt-3" onclick="funFact()">Xem câu khác 🔄</button></div>`;
