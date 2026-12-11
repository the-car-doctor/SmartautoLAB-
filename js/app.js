"use strict";

const $ = id => document.getElementById(id);
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const memoryStore = {};
const ls = {
  get(k, d) {
    try { const v = window.localStorage.getItem(k); return v === null ? d : v; }
    catch (_) { return Object.prototype.hasOwnProperty.call(memoryStore, k) ? memoryStore[k] : d; }
  },
  set(k, v) {
    try { window.localStorage.setItem(k, String(v)); }
    catch (_) { memoryStore[k] = String(v); }
  }
};

let lang = ls.get("sal_lang", "ar");
const L = a => (Array.isArray(a) ? a[lang === "ar" ? 1 : 0] : (a || ""));

const TOYOTA_MODELS = (window.SAL_DATA && window.SAL_DATA.TOYOTA_MODELS) || [];
const HONDA_MODELS = (window.SAL_DATA && window.SAL_DATA.HONDA_MODELS) || [];
const LEXUS_MODELS = (window.SAL_DATA && window.SAL_DATA.LEXUS_MODELS) || [];
const MAZDA_MODELS = (window.SAL_DATA && window.SAL_DATA.MAZDA_MODELS) || [];
const MITSUBISHI_MODELS = (window.SAL_DATA && window.SAL_DATA.MITSUBISHI_MODELS) || [];
const NISSAN_MODELS = (window.SAL_DATA && window.SAL_DATA.NISSAN_MODELS) || [];
const DASH_LAMPS = (window.SAL_DATA && window.SAL_DATA.DASH_LAMPS) || [];
const INSPECTION_ITEMS = (window.SAL_DATA && window.SAL_DATA.INSPECTION_ITEMS) || [];

const PALETTES = [
  { id: "ocean", name: ["Ocean Blue", "أزرق محيطي"], swatch: "#0284c7", lightBg: "#f0f9ff", darkBg: "#081426", lightCard: "#ffffff", darkCard: "#0c192e", borderLight: "#bae6fd", borderDark: "#1e3a5f" },
  { id: "obsidian", name: ["Obsidian Black", "أسود داكن"], swatch: "#111827", lightBg: "#f4f4f5", darkBg: "#09090b", lightCard: "#ffffff", darkCard: "#18181b", borderLight: "#e4e4e7", borderDark: "#3f3f46" },
  { id: "ivory", name: ["Ivory White", "أبيض عاجي"], swatch: "#e2e8f0", lightBg: "#ffffff", darkBg: "#121316", lightCard: "#f8fafc", darkCard: "#1d1f24", borderLight: "#e2e8f0", borderDark: "#374151" },
  { id: "mocha", name: ["Warm Brown", "بني دافئ"], swatch: "#78350f", lightBg: "#fdf8f6", darkBg: "#170e0a", lightCard: "#fffbf9", darkCard: "#24160f", borderLight: "#f5d7c6", borderDark: "#573421" },
  { id: "emerald", name: ["Forest Green", "أخضر زمردي"], swatch: "#059669", lightBg: "#f0fdf4", darkBg: "#071812", lightCard: "#ffffff", darkCard: "#0c221a", borderLight: "#bbf7d0", borderDark: "#164e3a" },
  { id: "amber", name: ["Golden Amber", "أصفر كهرماني"], swatch: "#d97706", lightBg: "#fffbeb", darkBg: "#191306", lightCard: "#fffef7", darkCard: "#261d0a", borderLight: "#fde68a", borderDark: "#715111" }
];

let activePalette = ls.get("sal_palette", "ocean");

function applyPalette() {
  const isDark = document.documentElement.classList.contains("dark");
  const pal = PALETTES.find(p => p.id === activePalette) || PALETTES[0];
  const root = document.documentElement.style;
  root.setProperty("--sal-bg", isDark ? pal.darkBg : pal.lightBg);
  root.setProperty("--sal-card", isDark ? pal.darkCard : pal.lightCard);
  root.setProperty("--sal-border", isDark ? pal.borderDark : pal.borderLight);
  root.setProperty("--sal-text", isDark ? "#f8fafc" : "#0f172a");
  document.body.style.background = isDark ? pal.darkBg : pal.lightBg;
  document.body.style.color = isDark ? "#f8fafc" : "#0f172a";

  if ($("colorPalette")) {
    $("colorPalette").innerHTML = PALETTES.map(p => {
      const active = p.id === activePalette;
      return `<button type="button" data-pal="${p.id}" title="${esc(L(p.name))}" class="w-5 h-5 rounded-full transition ${active ? "ring-2 ring-sky-500" : "opacity-75"}" style="background:${p.swatch};border:1px solid rgba(15,23,42,0.25)"></button>`;
    }).join("");
  }
}

const I18N = {
  tag: ["Japanese Autodata & Technical Hub", "مرجع السيارات اليابانية الفني"],
  brands: ["Japanese Manufacturers", "الشركات اليابانية"],
  activeBadge: ["6 Brands Loaded", "6 شركات مفعّلة"],
  noResultsBrand: ["No models available for this brand.", "لا توجد موديلات متوفرة لهذه الشركة."],
  pickerTitle: ["Configure Your Vehicle", "تحديد مواصفات السيارة"],
  pickerSub: ["Filter smartly by year (1980–2026), choose model independently, then select engine displacement.", "فلترة ذكية حسب السنة (1980–2026)، اختيار الموديل بشكل مستقل، ثم اختيار سعة المحرك الخاصة به."],
  q: ["Quick search across models & engines", "بحث سريع في الموديلات والمحركات"],
  qPh: ["Type model name or engine code...", "اكتب اسم الموديل أو كود المحرك..."],
  yearL: ["Production Year (1980–2026)", "سنة الإنتاج (1980–2026)"],
  modelL: ["Vehicle Model", "موديل السيارة"],
  engL: ["Engine Displacement & Code", "سعة وكود المحرك"],
  usL: ["Driving Condition", "طبيعة الاستخدام"],
  kmL: ["Odometer", "عداد الكيلومترات"],
  normal: ["Normal Driving", "استعمال عادي"],
  severe: ["Severe (Heat / Traffic / Towing)", "استعمال شاق (حرارة / زحمة / تحميل)"],
  enterBtn: ["Open Vehicle Sections", "الدخول إلى صفحة السيارة والأقسام"],
  secParts: ["Spare Parts", "قسم الغيار"],
  secPartsDesc: ["Oils, fluids & batteries, filters, and wear parts", "الزيوت، السوائل والبطاريات، الفلاتر، والقطع الاستهلاكية"],
  secDiag: ["Diagrams & Symbols", "قسم المخطط & الرموز"],
  secDiagDesc: ["Full dashboard, hybrid & EV warning symbols", "جميع رموز ولمبات التابلوه والهايبرد والكهرباء"],
  secInsp: ["Pre-Purchase & Periodic Check", "الفحص ما قبل الشراء والفحص الدوري"],
  secInspDesc: ["Illustrated technical inspection checklist before buying or servicing", "دليل فحص مصوّر ومفصّل قبل الشراء أو في الصيانة الدورية"],
  secGarage: ["My Garage & Maintenance Tracker", "سيارتي وحاسبة الصيانة الذكية"],
  secGarageDesc: ["Save your car, calculate remaining KM for every fluid/filter, and log service history", "احفظ سيارتك، واحسب الكم المتبقي لكل زيت وفلتر، وسجل صياناتك السابقة"],
  secCom: ["Live Community (Firebase)", "قسم التعليقات (الحي)"],
  secComDesc: ["Real-time technician notes, replies & single-like protection", "تعليقات فورية مشتركة للجميع، ردود، ولايك واحد لكل تعليق"],
  subOils: ["Oils", "الزيوت"],
  subOilsDesc: ["Engine/e-Axle oil, manual & ATF (full vs. torque-converter top-up), brake & power steering", "زيت المحرك أو الجير الكهربائي، الجير العادي والأوتوماتيك (تعبئة كاملة وزيادة التوربين)، البريك والباور"],
  subFluids: ["Fluids & Batteries", "السوائل والبطاريات"],
  subFluidsDesc: ["Radiator coolant, inverter coolant, vehicle fluids, 12V & HV battery", "سائل تبريد الراديتر والإنفيرتر والسوائل الأخرى، وبطارية 12 فولت وبطارية الجهد العالي"],
  subFilters: ["Filters", "الفلاتر"],
  subFiltersDesc: ["Oil filter (OEM safety valve tip), air, cabin & hybrid/EV battery filter", "فلتر الزيت (تنبيه صمام الأمان للأصلي)، الهوا، المكيف، وفلتر البطارية"],
  subWear: ["Wear Parts", "القطع الاستهلاكية"],
  subWearDesc: ["Front suspension (axles, control arms, sway bar links), fuel filter, plugs, discs & brake pads", "الهيئة الأمامية والتعليق (أكسات، كفات، عمدان توازن)، فلتر البنزين، البواجي، الديسكات والبلاطات"],
  homeSelector: ["Vehicle Selector", "اختيار السيارة"],
  langBtn: ["English", "العربية"],
  themeBtn: ["Light / Dark", "ليلي / نهاري"],
  devBy: ["Developed by", "تطوير"],
  noRes: ["No matching vehicle found.", "لم يتم العثور على سيارة مطابقة."],
  nickL: ["Your Name / Nickname", "الاسم أو اللقب"],
  nickPh: ["e.g. Eng. Tariq", "مثال: فني طارق"],
  comPh: ["Share practical service notes or experience...", "شارك ملاحظة عملية أو تجربة فنية حول السيارة..."],
  publish: ["Publish Comment", "نشر التعليق"],
  comInfo: ["Live shared feed via Firebase. Each user can like each comment once.", "التعليقات حية للجميع عبر Firebase، ويُسمح بلايك واحد فقط لكل تعليق لكل مستخدم."],
  loadingCom: ["Loading live comments...", "جاري تحميل التعليقات الحية..."],
  errCom: ["Could not connect to live comments service.", "تعذر الاتصال بخدمة التعليقات الحية."],
  emptyCom: ["No comments yet. Start the discussion.", "لا توجد تعليقات بعد. ابدأ النقاش الآن."],
  copySummary: ["Copy Maintenance Summary", "نسخ ملخص الصيانة"],
  copiedSummary: ["Summary copied!", "تم نسخ الملخص!"]
};
const T = k => L(I18N[k]);

const BRANDS = [
  { id: "toyota", name: ["Toyota", "تويوتا"], active: true },
  { id: "lexus", name: ["Lexus", "لكزس"], active: true },
  { id: "mazda", name: ["Mazda", "مازدا"], active: true },
  { id: "honda", name: ["Honda", "هوندا"], active: true },
  { id: "mitsubishi", name: ["Mitsubishi", "ميتسوبيشي"], active: true },
  { id: "nissan", name: ["Nissan", "نيسان"], active: true }
];

const BRAND_MODEL_MAP = {
  toyota: TOYOTA_MODELS,
  lexus: LEXUS_MODELS,
  mazda: MAZDA_MODELS,
  honda: HONDA_MODELS,
  mitsubishi: MITSUBISHI_MODELS,
  nissan: NISSAN_MODELS
};

let activeBrand = "toyota";
let selectedYear = 2025;
let selectedModelId = "corolla_08_19";
let selectedEngineIdx = 0;

let navHistory = [{ step: "selector" }];
let navIndex = 0;

function currentRoute() { return navHistory[navIndex] || { step: "selector" }; }
function navigateTo(route) {
  const cur = currentRoute();
  if (JSON.stringify(cur) === JSON.stringify(route)) return;
  navHistory = navHistory.slice(0, navIndex + 1);
  navHistory.push(route);
  navIndex = navHistory.length - 1;
  syncNavButtons();
  renderRoute();
}
function goBack() { if (navIndex > 0) { navIndex--; syncNavButtons(); renderRoute(); } }
function goForward() { if (navIndex < navHistory.length - 1) { navIndex++; syncNavButtons(); renderRoute(); } }
function syncNavButtons() {
  if ($("btnBack")) $("btnBack").disabled = navIndex <= 0;
  if ($("btnForward")) $("btnForward").disabled = navIndex >= navHistory.length - 1;
}

function getBrandModels(brandId = activeBrand) {
  return BRAND_MODEL_MAP[brandId] || TOYOTA_MODELS;
}
function getBrandLabel(brandId = activeBrand) {
  const found = BRANDS.find(b => b.id === brandId);
  return found ? L(found.name) : "Toyota";
}
function getSelectedModel() {
  const list = getBrandModels();
  return list.find(m => m.id === selectedModelId) || list[0] || TOYOTA_MODELS[0] || null;
}
function getSelectedEngine() {
  const m = getSelectedModel();
  if (!m || !Array.isArray(m.engines) || !m.engines.length) return {};
  return m.engines[selectedEngineIdx] || m.engines[0];
}

function populateYears() {
  if (!$("selYear")) return;
  const years = [];
  for (let y = 2026; y >= 1980; y--) years.push(y);
  $("selYear").innerHTML = years.map(y => `<option value="${y}" ${y === selectedYear ? "selected" : ""}>${y}</option>`).join("");
  populateModelsForYear();
}
function populateModelsForYear() {
  if (!$("selYear") || !$("selModel")) return;
  selectedYear = +$("selYear").value || 2025;
  const list = getBrandModels();
  const available = list.filter(m => selectedYear >= m.from && selectedYear <= m.to);
  const pool = available.length ? available : list;
  if (!pool.some(m => m.id === selectedModelId)) {
    selectedModelId = pool[0] ? pool[0].id : "";
    selectedEngineIdx = 0;
  }
  $("selModel").innerHTML = pool.map(m => `<option value="${esc(m.id)}" ${m.id === selectedModelId ? "selected" : ""}>${esc(L(m.name))}</option>`).join("");
  populateEnginesForModel();
}
function populateEnginesForModel() {
  if (!$("selModel") || !$("selEng")) return;
  selectedModelId = $("selModel").value || selectedModelId;
  const m = getSelectedModel();
  const engines = (m && Array.isArray(m.engines)) ? m.engines : [];
  if (!engines[selectedEngineIdx]) selectedEngineIdx = 0;
  $("selEng").innerHTML = engines.map((e, idx) => `<option value="${idx}" ${idx === selectedEngineIdx ? "selected" : ""}>${esc(e.disp || "—")} · ${esc(e.code || "—")}</option>`).join("");
  renderSelectionPreview();
}
function renderSelectionPreview() {
  if (!$("selectedPreview")) return;
  const m = getSelectedModel();
  const e = getSelectedEngine();
  if (!m) {
    $("selectedPreview").textContent = T("noResultsBrand");
    return;
  }
  $("selectedPreview").innerHTML = `<i class="fa-solid fa-check-circle text-emerald-600"></i> ${esc(getBrandLabel())} — ${esc(L(m.name))} — <strong>${selectedYear}</strong> — <span>${esc(e.disp || "—")} (${esc(e.code || "—")})</span>`;
}

function renderStatic() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  if ($("tag")) $("tag").textContent = T("tag");
  if ($("lBrands")) $("lBrands").textContent = T("brands");
  if ($("lActiveBrandBadge")) $("lActiveBrandBadge").textContent = T("activeBadge");
  if ($("lPickerTitle")) $("lPickerTitle").textContent = T("pickerTitle");
  if ($("lPickerSub")) $("lPickerSub").textContent = T("pickerSub");
  if ($("lQ")) $("lQ").textContent = T("q");
  if ($("q")) $("q").placeholder = T("qPh");
  if ($("lYear")) $("lYear").textContent = T("yearL");
  if ($("lModel")) $("lModel").textContent = T("modelL");
  if ($("lEng")) $("lEng").textContent = T("engL");
  if ($("lUs")) $("lUs").textContent = T("usL");
  if ($("lKm")) $("lKm").textContent = T("kmL");
  if ($("us") && $("us").options[0]) $("us").options[0].text = T("normal");
  if ($("us") && $("us").options[1]) $("us").options[1].text = T("severe");
  if ($("lEnterBtn")) $("lEnterBtn").textContent = T("enterBtn");
  if ($("bLang") && $("bLang").querySelector("span")) $("bLang").querySelector("span").textContent = T("langBtn");
  if ($("bTheme") && $("bTheme").querySelector("span")) $("bTheme").querySelector("span").textContent = T("themeBtn");
  if ($("lDevBy")) $("lDevBy").textContent = T("devBy");

  if ($("brandCards")) {
    $("brandCards").innerHTML = BRANDS.map(b => {
      const isSel = activeBrand === b.id;
      const count = getBrandModels(b.id).length;
      return `
        <button type="button" data-brand="${b.id}" class="p-4 glass-surface flex flex-col items-center justify-center gap-2 ${isSel ? "ring-2 ring-sky-600" : "opacity-85"}">
          <span class="font-extrabold text-sm">${esc(L(b.name))}</span>
          <span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">${count} ${lang === "ar" ? "موديل" : "models"}</span>
        </button>
      `;
    }).join("");
  }

  applyPalette();
  renderSelectionPreview();
  if (currentRoute().step !== "selector") renderRoute();
}

function renderVehicleBanner() {
  const m = getSelectedModel();
  if (!m || !$("vehicleBanner")) return;
  const e = getSelectedEngine();
  const sev = $("us") && $("us").value === "1";
  const km = Math.max(0, +($("km") && $("km").value) || 0);
  const oilEvery = (Array.isArray(e.oilInt) && e.oilInt[sev ? 1 : 0]) || 10000;
  const fuelLabel = { gas: lang === "ar" ? "بنزين" : "Petrol", hyb: lang === "ar" ? "هايبرد" : "Hybrid", ev: lang === "ar" ? "كهربائي" : "Electric", dsl: lang === "ar" ? "ديزل" : "Diesel" }[e.fuel] || e.fuel || "";

  $("vehicleBanner").innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap items-center gap-4">
        <div class="w-28 h-20 rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center shrink-0">
          ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(L(m.name))}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i class="fa-solid fa-car text-2xl text-slate-400"></i>`}
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2 text-xs mb-1">
            <span class="px-2.5 py-0.5 rounded-full bg-sky-500/25 text-sky-200 font-bold">${esc(getBrandLabel())} · ${selectedYear}</span>
            ${fuelLabel ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 font-bold">${esc(fuelLabel)}</span>` : ""}
            <span class="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-mono">${km.toLocaleString()} KM</span>
          </div>
          <h2 class="text-2xl font-black m-0">${esc(L(m.name))}</h2>
          <p class="text-xs sm:text-sm text-slate-300 font-semibold mt-1 mb-0">${esc(e.disp || "—")} — <span class="font-mono text-sky-300">${esc(e.code || "—")}</span></p>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 text-xs">
        <div class="px-3.5 py-2 rounded-xl bg-white/10">
          <div class="opacity-70">${lang === "ar" ? "دورة التغيير" : "Service Cycle"}</div>
          <div class="font-extrabold text-sm text-emerald-300">${oilEvery.toLocaleString()} KM</div>
        </div>
        <div class="px-3.5 py-2 rounded-xl bg-white/10">
          <div class="opacity-70">${lang === "ar" ? "التايمنج" : "Timing"}</div>
          <div class="font-extrabold text-sm text-sky-300">${esc(e.timing || "—")}</div>
        </div>
      </div>
    </div>
  `;
}

function renderRoute() {
  const route = currentRoute();
  const isSelector = route.step === "selector";

  if ($("view-selector")) $("view-selector").classList.toggle("hidden", !isSelector);
  if ($("view-vehicle")) $("view-vehicle").classList.toggle("hidden", isSelector);
  if (isSelector) return;

  renderVehicleBanner();

  const m = getSelectedModel();
  const crumbs = [
    { label: T("homeSelector"), action: "home" },
    { label: `${getBrandLabel()} · ${m ? L(m.name) : ""} (${selectedYear})`, action: "hub" }
  ];
  if (route.step === "parts_hub") crumbs.push({ label: T("secParts"), action: "parts_hub" });
  if (route.step === "parts_sub") {
    crumbs.push({ label: T("secParts"), action: "parts_hub" });
    const subMap = { oils: T("subOils"), fluids: T("subFluids"), filters: T("subFilters"), wear: T("subWear") };
    crumbs.push({ label: subMap[route.sub] || "", action: "current" });
  }
  if (route.step === "diagram") crumbs.push({ label: T("secDiag"), action: "current" });
  if (route.step === "inspection") crumbs.push({ label: T("secInsp"), action: "current" });
  if (route.step === "garage") crumbs.push({ label: T("secGarage"), action: "current" });
  if (route.step === "comments") crumbs.push({ label: T("secCom"), action: "current" });

  if ($("breadcrumbBar")) {
    $("breadcrumbBar").innerHTML = crumbs.map((c, i) => `
      ${i > 0 ? '<i class="fa-solid fa-chevron-left opacity-40"></i>' : ''}
      <button type="button" data-crumb="${c.action}" class="px-3 py-1 rounded-lg glass-surface ${i === crumbs.length - 1 ? "ring-1 ring-sky-500 text-sky-600" : ""}">${esc(c.label)}</button>
    `).join("");
  }

  if ($("hub-main")) $("hub-main").classList.toggle("hidden", route.step !== "hub");
  if ($("hub-parts")) $("hub-parts").classList.toggle("hidden", route.step !== "parts_hub");
  if ($("detail-parts-sub")) $("detail-parts-sub").classList.toggle("hidden", route.step !== "parts_sub");
  if ($("detail-diagram")) $("detail-diagram").classList.toggle("hidden", route.step !== "diagram");
  if ($("detail-inspection")) $("detail-inspection").classList.toggle("hidden", route.step !== "inspection");
  if ($("detail-garage")) $("detail-garage").classList.toggle("hidden", route.step !== "garage");
  if ($("detail-comments")) $("detail-comments").classList.toggle("hidden", route.step !== "comments");

  if (route.step === "hub") renderMainHub();
  if (route.step === "parts_hub") renderPartsSubHub();
  if (route.step === "parts_sub") renderPartsSubDetail(route.sub);
  if (route.step === "diagram") renderDiagramSection();
  if (route.step === "inspection") renderInspectionSection();
  if (route.step === "garage") renderGarageSection();
  if (route.step === "comments") { renderNotes(); loadNotes(); }
}

function renderMainHub() {
  if (!$("hub-main")) return;
  const cards = [
    { key: "parts_hub", icon: "fa-gears", accent: "bg-sky-600", title: T("secParts"), desc: T("secPartsDesc") },
    { key: "garage", icon: "fa-warehouse", accent: "bg-amber-600", title: T("secGarage"), desc: T("secGarageDesc") },
    { key: "diagram", icon: "fa-diagram-project", accent: "bg-indigo-600", title: T("secDiag"), desc: T("secDiagDesc") },
    { key: "inspection", icon: "fa-clipboard-check", accent: "bg-emerald-600", title: T("secInsp"), desc: T("secInspDesc") },
    { key: "comments", icon: "fa-comments", accent: "bg-rose-600", title: T("secCom"), desc: T("secComDesc") }
  ];

  $("hub-main").innerHTML = cards.map(c => `
    <button type="button" data-open-step="${c.key}" class="glass-surface p-5 text-start flex flex-col justify-between gap-3">
      <div class="w-11 h-11 rounded-xl ${c.accent} text-white flex items-center justify-center text-lg">
        <i class="fa-solid ${c.icon}"></i>
      </div>
      <div>
        <h3 class="text-base font-extrabold m-0">${esc(c.title)}</h3>
        <p class="text-xs opacity-75 mt-1 mb-0">${esc(c.desc)}</p>
      </div>
      <div class="text-xs font-bold text-sky-600 flex items-center gap-1">
        <span>${lang === "ar" ? "فتح القسم" : "Open Section"}</span>
        <i class="fa-solid fa-arrow-left"></i>
      </div>
    </button>
  `).join("");
}

function renderPartsSubHub() {
  if ($("partsHubTitle")) $("partsHubTitle").innerHTML = `<i class="fa-solid fa-gears text-sky-600"></i> ${T("secParts")}`;
  if ($("partsHubSub")) $("partsHubSub").textContent = T("secPartsDesc");
  if (!$("partsSubCards")) return;

  const subs = [
    { id: "oils", icon: "fa-oil-can", color: "text-amber-600 bg-amber-500/15", title: T("subOils"), desc: T("subOilsDesc") },
    { id: "fluids", icon: "fa-car-battery", color: "text-cyan-600 bg-cyan-500/15", title: T("subFluids"), desc: T("subFluidsDesc") },
    { id: "filters", icon: "fa-filter", color: "text-emerald-600 bg-emerald-500/15", title: T("subFilters"), desc: T("subFiltersDesc") },
    { id: "wear", icon: "fa-compact-disc", color: "text-rose-600 bg-rose-500/15", title: T("subWear"), desc: T("subWearDesc") }
  ];

  $("partsSubCards").innerHTML = subs.map(s => `
    <button type="button" data-open-sub="${s.id}" class="glass-surface p-5 text-start flex flex-col justify-between gap-3">
      <div class="w-11 h-11 rounded-xl ${s.color} flex items-center justify-center text-lg">
        <i class="fa-solid ${s.icon}"></i>
      </div>
      <div>
        <h4 class="font-extrabold text-base m-0">${esc(s.title)}</h4>
        <p class="text-xs opacity-75 mt-1 mb-0">${esc(s.desc)}</p>
      </div>
    </button>
  `).join("");
}

function renderPartsSubDetail(sub) {
  const e = getSelectedEngine();
  const sev = $("us") && $("us").value === "1";
  const km = Math.max(0, +($("km") && $("km").value) || 0);
  const oilEvery = (Array.isArray(e.oilInt) && e.oilInt[sev ? 1 : 0]) || 10000;
  const box = $("detail-parts-sub");
  if (!box) return;

  if (sub === "oils") {
    const engineOilCard = e.fuel === "ev"
      ? `<div class="p-4 rounded-xl bg-sky-500/10 border border-sky-500/25">
          <div class="text-xs font-bold text-sky-600">${lang === "ar" ? "البديل الكهربائي (EV)" : "Electric Drive Replacement"}</div>
          <div class="text-base font-extrabold mt-1">${lang === "ar" ? "لا يوجد زيت محرك — يُعتمد زيت الجير الكهربائي (e-Axle / Transaxle)" : "No engine oil — uses Electric Drive / e-Axle fluid"}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${esc(e.atSpec || "—")}</p>
        </div>`
      : e.fuel === "hyb"
      ? `<div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
          <div class="text-xs font-bold text-emerald-600">${lang === "ar" ? "زيت المحرك + زيت الجير الكهربائي (Hybrid e-CVT)" : "Engine Oil + Hybrid e-CVT Fluid"}</div>
          <div class="text-base font-extrabold mt-1">${lang === "ar" ? "العيار" : "Grade"}: ${esc(e.oilGrade || "—")} · ${lang === "ar" ? "السعة مع الفلتر" : "With Filter"}: ${esc(e.oilCap || "—")}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${lang === "ar" ? "دورة التغيير" : "Interval"}: ${oilEvery.toLocaleString()} KM · ${lang === "ar" ? "زيت الجير الكهربائي" : "e-CVT Fluid"}: ${esc(e.atSpec || "—")}</p>
        </div>`
      : `<div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
          <div class="text-xs font-bold text-amber-700 dark:text-amber-300">${lang === "ar" ? "زيت المحرك (Engine Oil)" : "Engine Oil"}</div>
          <div class="text-base font-extrabold mt-1">${lang === "ar" ? "العيار" : "Grade"}: ${esc(e.oilGrade || "—")} · ${lang === "ar" ? "السعة مع الفلتر" : "With Filter"}: ${esc(e.oilCap || "—")}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${lang === "ar" ? "مواعيد التغيير والفحص" : "Change & Check Cycle"}: ${oilEvery.toLocaleString()} KM (${lang === "ar" ? "فحص المستوى كل 1,000–5,000 كم" : "Check level every 1,000–5,000 km"})</p>
        </div>`;

    box.innerHTML = `
      <h3 class="text-xl font-black flex items-center gap-2 m-0"><i class="fa-solid fa-oil-can text-amber-600"></i> ${T("subOils")}</h3>
      <div class="sal-grid-2">
        ${engineOilCard}
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold opacity-70">${lang === "ar" ? "زيت الجير العادي (Manual Gearbox)" : "Manual Transmission Oil"}</div>
          <div class="text-base font-extrabold mt-1">${esc(e.mtSpec || "—")}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "يُفحص ويُغيّر حسب جدول الصيانة أو عند وجود خشونة/نقص (كل ~40,000–60,000 كم)." : "Inspect and replace per service schedule (~40,000–60,000 km)."}</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold opacity-70">${lang === "ar" ? "زيت الجير الأوتوماتيك (ATF / CVT / e-CVT)" : "Automatic / CVT / e-CVT Fluid"}</div>
          <div class="text-sm font-extrabold mt-1">${esc(e.atSpec || "—")}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "ملاحظة التوربين: التغيير الجزئي/الدوري يختلف عن التعبئة الكاملة لبقاء جزء من الزيت داخل محول العزم/التوربين." : "Torque converter note: drain & fill differs from full dry capacity."}</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold opacity-70">${lang === "ar" ? "زيت البريك وزيت الباور (Brake & Power Steering)" : "Brake & Power Steering Fluid"}</div>
          <div class="text-sm font-extrabold mt-1">${lang === "ar" ? "البريك" : "Brake"}: ${esc(e.brakeSpec || "—")}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "الباور" : "Steering"}: ${esc(e.psSpec || "—")} · ${lang === "ar" ? "يُفحص دورياً ويُغيّر زيت البريك كل ~40,000 كم أو سنتين." : "Inspect regularly; replace brake fluid ~40,000 km / 2 yrs."}</p>
        </div>
      </div>
    `;
    return;
  }

  if (sub === "fluids") {
    box.innerHTML = `
      <h3 class="text-xl font-black flex items-center gap-2 m-0"><i class="fa-solid fa-car-battery text-cyan-600"></i> ${T("subFluids")}</h3>
      <div class="sal-grid-2">
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold text-cyan-600">${lang === "ar" ? "سائل تبريد الراديتر" : "Radiator Coolant"}</div>
          <div class="text-base font-extrabold mt-1">${esc(e.coolant || "—")}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "افحص المستوى في القربة والراديتر (وهو بارد) وتأكد من عدم وجود تسريب." : "Check coolant level cold and inspect hoses/radiator for leaks."}</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold text-indigo-600">${lang === "ar" ? "سائل تبريد الإنفيرتر / البطارية" : "Inverter / Battery Coolant"}</div>
          <div class="text-base font-extrabold mt-1">${esc(e.inverterCoolant || (lang === "ar" ? "غير موجود في هذه الفئة — خاص بالهايبرد والكهرباء" : "Not applicable on this non-hybrid/non-EV trim"))}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "يُفحص دورياً لضمان تبريد وحدة الإنفيرتر أو بطارية الجهد العالي." : "Inspect periodically for inverter/HV thermal stability."}</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold text-emerald-600">${lang === "ar" ? "بطارية 12 فولت" : "12V Auxiliary Battery"}</div>
          <div class="text-base font-extrabold mt-1">${esc(e.v12Battery || "—")}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "افحص الفولتية والحمل كل 6 أشهر؛ ضعفها يسبب أعطالاً كهربائية ورموز تحذير." : "Test voltage & load every 6 months; weak 12V causes electronic faults."}</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-xs font-bold text-rose-600">${lang === "ar" ? "بطارية الجهد العالي (الهايبرد والكهرباء)" : "High-Voltage Battery (Hybrid / EV)"}</div>
          <div class="text-base font-extrabold mt-1">${esc(e.hvBattery || (lang === "ar" ? "غير متوفرة — سيارة تقليدية" : "Standard ICE vehicle (no HV traction pack)"))}</div>
          <p class="text-xs opacity-75 mt-1 mb-0">${lang === "ar" ? "تُفحص بـ Scan Tool وبفني مختص؛ يُمنع لمس أجزاء الجهد العالي دون عزل ومعرفة." : "Diagnose with scan tool & trained HV technician only."}</p>
        </div>
      </div>
    `;
    return;
  }

  if (sub === "filters") {
    box.innerHTML = `
      <h3 class="text-xl font-black flex items-center gap-2 m-0"><i class="fa-solid fa-filter text-emerald-600"></i> ${T("subFilters")}</h3>
      <div class="p-4 rounded-xl bg-amber-500/15 border border-amber-500/30 text-xs sm:text-sm font-bold flex items-start gap-2.5">
        <i class="fa-solid fa-shield-halved text-amber-600 text-lg mt-0.5"></i>
        <div>
          ${lang === "ar"
            ? "تنبيه مهم لفلتر الزيت: احرص على استخدام الفلتر الأصلي أو المعتمد من الصانع لأنه مزوّد بصمام أمان (By-Pass Valve) يضمن استمرار وصول الزيت للمحرك في حال انسداد الفلتر، ويُفضّل اعتماد القطع الأصلية وDenso."
            : "Oil Filter Safety Note: Prefer genuine OEM or Denso filters equipped with a bypass safety valve to maintain oil flow if clogged."}
        </div>
      </div>
      <div class="sal-grid-2">
        <div class="p-4 glass-surface">
          <div class="text-sm font-extrabold">${lang === "ar" ? "فلتر الزيت (Oil Filter)" : "Engine Oil Filter"}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${lang === "ar" ? "يُغيّر مع كل تغيير زيت محرك" : "Replace at every oil change"} (${oilEvery.toLocaleString()} KM) · OEM / Denso.</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-sm font-extrabold">${lang === "ar" ? "فلتر الهواء (Air Filter)" : "Engine Air Filter"}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${lang === "ar" ? "يُفحص كل 10,000 كم ويُغيّر كل ~20,000 كم (أو أقل في الغبار)" : "Inspect every 10,000 km; replace ~20,000 km (sooner in dust)"} · OEM / Denso.</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-sm font-extrabold">${lang === "ar" ? "فلتر المكيف (Cabin Filter)" : "Cabin A/C Filter"}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${lang === "ar" ? "يُفحص ويُنظّف/يُغيّر كل ~15,000 كم أو سنوياً" : "Inspect/replace ~15,000 km or annually"} · OEM / Denso.</p>
        </div>
        <div class="p-4 glass-surface">
          <div class="text-sm font-extrabold">${lang === "ar" ? "فلتر البطارية (Battery Cooling Filter)" : "Battery Cooling Filter"}</div>
          <p class="text-xs opacity-80 mt-1 mb-0">${e.batteryFilter ? esc(e.batteryFilter) + (lang === "ar" ? " — يُنظّف/يُفحص كل ~10,000–20,000 كم." : " — clean/inspect ~10,000–20,000 km.") : (lang === "ar" ? "مخصص لسيارات الهايبرد والكهرباء (غير موجود في هذه الفئة)." : "For Hybrid/EV models; not fitted on this trim.")}</p>
        </div>
      </div>
    `;
    return;
  }

  const nextPlug = Math.max(40000, Math.ceil((km + 1) / 40000) * 40000);
  const nextFuel = Math.max(40000, Math.ceil((km + 1) / 40000) * 40000);
  box.innerHTML = `
    <h3 class="text-xl font-black flex items-center gap-2 m-0"><i class="fa-solid fa-compact-disc text-rose-600"></i> ${T("subWear")}</h3>
    <div class="sal-grid-2">
      <div class="p-4 glass-surface space-y-1">
        <div class="font-extrabold text-sm">${lang === "ar" ? "الهيئة الأمامية والتعليق (أكسات، كفات/مقصات، عمدان توازن)" : "Front Suspension (Axles, Control Arms, Sway Bar Links)"}</div>
        <p class="text-xs opacity-80 m-0">${lang === "ar" ? "فحص كل 10,000–20,000 كم. علامات التلف: طقطقة عند اللف أو المطبات، اهتزاز المقود، أو انحراف السيارة." : "Inspect every 10,000–20,000 km. Signs: clicking on turns, clunks over bumps, vibration or pull."}</p>
      </div>
      <div class="p-4 glass-surface space-y-1">
        <div class="font-extrabold text-sm">${lang === "ar" ? "البريكات، البلاطات والديسكات (Brakes, Pads & Discs)" : "Brakes, Pads & Rotors"}</div>
        <p class="text-xs opacity-80 m-0">${lang === "ar" ? "تُفحص مع كل غيار زيت. علامات التلف: صفير أو احتكاك معدني، رجّة في الستيرنج أو دعسة البريك عند الفرملة." : "Check at every oil change. Signs: squeal/grinding, steering or pedal shake when braking."}</p>
      </div>
      <div class="p-4 glass-surface space-y-1">
        <div class="font-extrabold text-sm">${lang === "ar" ? "البواجي (Spark Plugs)" : "Spark Plugs"}</div>
        <p class="text-xs opacity-80 m-0">${lang === "ar" ? "تُفحص وتُبدّل حسب النوع (إيريديوم/بلاتينيوم/عادي)؛ الاستحقاق المرجعي القادم" : "Inspect/replace per plug type; next reference milestone"}: <strong class="font-mono">${nextPlug.toLocaleString()} KM</strong>. ${lang === "ar" ? "علامات التلف: تقطيع، صعوبة تشغيل، أو زيادة استهلاك الوقود." : "Signs: misfire, hard start or higher fuel use."}</p>
      </div>
      <div class="p-4 glass-surface space-y-1">
        <div class="font-extrabold text-sm">${lang === "ar" ? "فلتر البنزين (Fuel Filter)" : "Fuel Filter"}</div>
        <p class="text-xs opacity-80 m-0">${lang === "ar" ? "يُفحص/يُغيّر دورياً؛ الاستحقاق المرجعي القادم" : "Inspect/replace periodically; next reference milestone"}: <strong class="font-mono">${nextFuel.toLocaleString()} KM</strong>. ${lang === "ar" ? "علامات التلف: ضعف عزم على السرعات أو التسارع، أو تقطيع تحت الحمل." : "Signs: hesitation under load or loss of power at speed."}</p>
      </div>
    </div>
  `;
}

function renderDiagramSection() {
  const box = $("detail-diagram");
  if (!box) return;
  const list = Array.isArray(DASH_LAMPS) ? DASH_LAMPS : [];
  if (!list.length) {
    box.innerHTML = `<p class="text-sm opacity-75 m-0">${lang === "ar" ? "لا توجد رموز تابلوه محمّلة حالياً." : "No dashboard warning symbols available."}</p>`;
    return;
  }
  box.innerHTML = `
    <h3 class="text-xl font-black m-0">${T("secDiag")}</h3>
    <div class="sal-grid-2">
      ${list.map(item => `
        <div class="p-4 glass-surface space-y-1">
          <div class="font-extrabold text-sm">${esc(L(item.title || item.name) || item.code || "Symbol")}</div>
          <p class="text-xs opacity-80 m-0">${esc(L(item.desc || item.meaning) || "")}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function renderInspectionSection() {
  const box = $("detail-inspection");
  if (!box) return;
  const list = Array.isArray(INSPECTION_ITEMS) ? INSPECTION_ITEMS : [];
  if (!list.length) {
    box.innerHTML = `<p class="text-sm opacity-75 m-0">${lang === "ar" ? "لا توجد بنود فحص محمّلة حالياً." : "No inspection checklist items available."}</p>`;
    return;
  }
  box.innerHTML = `
    <h3 class="text-xl font-black m-0">${T("secInsp")}</h3>
    <div class="sal-grid-2">
      ${list.map(item => `
        <div class="p-4 glass-surface space-y-1">
          <div class="font-extrabold text-sm">${esc(L(item.title || item.name) || "")}</div>
          <p class="text-xs opacity-80 m-0">${esc(L(item.desc || item.detail) || "")}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function renderGarageSection() {
  const box = $("detail-garage");
  if (!box) return;
  if (typeof window.SAL_RENDER_GARAGE === "function") {
    window.SAL_RENDER_GARAGE(box, {
      lang,
      T,
      esc,
      brandLabel: getBrandLabel(),
      year: selectedYear,
      model: getSelectedModel(),
      engine: getSelectedEngine(),
      km: Math.max(0, +($("km") && $("km").value) || 0),
      severe: $("us") && $("us").value === "1"
    });
    return;
  }
  const e = getSelectedEngine();
  const km = Math.max(0, +($("km") && $("km").value) || 0);
  const sev = $("us") && $("us").value === "1";
  const oilEvery = (Array.isArray(e.oilInt) && e.oilInt[sev ? 1 : 0]) || 10000;
  const nextOil = (Math.floor(km / oilEvery) + 1) * oilEvery;
  const remOil = Math.max(0, nextOil - km);

  box.innerHTML = `
    <h3 class="text-xl font-black m-0">${T("secGarage")}</h3>
    <div class="sal-grid-2">
      <div class="p-4 glass-surface">
        <div class="text-xs opacity-70">${lang === "ar" ? "العداد الحالي" : "Current Odometer"}</div>
        <div class="text-lg font-black mt-1">${km.toLocaleString()} KM</div>
      </div>
      <div class="p-4 glass-surface">
        <div class="text-xs opacity-70">${lang === "ar" ? "المتبقي على تغيير الزيت القادم" : "Remaining KM to Next Oil Change"}</div>
        <div class="text-lg font-black text-emerald-600 mt-1">${remOil.toLocaleString()} KM (${nextOil.toLocaleString()} KM)</div>
      </div>
    </div>
  `;
}

const LIKED_KEY = "sal_liked_comments_v1";
let commentsCache = [];
let commentsStatus = "idle";

function getLikedSet() {
  try {
    const arr = JSON.parse(ls.get(LIKED_KEY, "[]"));
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (_) {
    return new Set();
  }
}

function saveLikedSet(set) {
  ls.set(LIKED_KEY, JSON.stringify([...set]));
}

function renderNotes() {
  const box = $("detail-comments");
  if (!box) return;
  const liked = getLikedSet();

  const listHtml = commentsStatus === "loading"
    ? `<p class="text-xs opacity-75">${esc(T("loadingCom"))}</p>`
    : commentsStatus === "error"
    ? `<p class="text-xs text-rose-600 font-bold">${esc(T("errCom"))}</p>`
    : !commentsCache.length
    ? `<p class="text-xs opacity-75">${esc(T("emptyCom"))}</p>`
    : commentsCache.map(c => {
        const replies = Array.isArray(c.replies) ? c.replies : [];
        const isLiked = liked.has(c.id);
        return `
          <div class="p-4 glass-surface space-y-2.5" data-cid="${esc(c.id)}">
            <div class="flex items-center justify-between gap-2">
              <div class="font-extrabold text-sm">${esc(c.nick || (lang === "ar" ? "زائر" : "Guest"))}</div>
              <button type="button" data-like="${esc(c.id)}" class="px-2.5 py-1 rounded-lg text-xs font-bold ${isLiked ? "bg-rose-600 text-white" : "bg-slate-200/70 dark:bg-slate-800"}">
                <i class="fa-solid fa-heart"></i> <span>${Number(c.likes) || 0}</span>
              </button>
            </div>
            <p class="text-xs sm:text-sm m-0 whitespace-pre-line">${esc(c.txt)}</p>
            ${replies.length ? `
              <div class="ps-3 border-s-2 border-sky-500/40 space-y-1.5">
                ${replies.map(r => `
                  <div class="text-xs p-2 rounded-lg bg-slate-100/80 dark:bg-slate-800/70">
                    <span class="font-bold">${esc(r.nick || (lang === "ar" ? "رد" : "Reply"))}:</span>
                    <span>${esc(r.txt ?? r.text ?? "")}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}
            <form data-reply-form="${esc(c.id)}" class="flex gap-2 pt-1">
              <input type="text" maxlength="600" placeholder="${lang === "ar" ? "اكتب رداً..." : "Write a reply..."}" class="flex-1 text-xs px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" required />
              <button type="submit" class="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold">${lang === "ar" ? "رد" : "Reply"}</button>
            </form>
          </div>
        `;
      }).join("");

  box.innerHTML = `
    <div class="space-y-1">
      <h3 class="text-xl font-black m-0">${T("secCom")}</h3>
      <p class="text-xs opacity-75 m-0">${esc(T("comInfo"))}</p>
    </div>
    <form id="salCommentForm" class="space-y-3 p-4 glass-surface">
      <input id="salComNick" type="text" maxlength="40" placeholder="${esc(T("nickPh"))}" class="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent" />
      <textarea id="salComTxt" rows="3" maxlength="1000" placeholder="${esc(T("comPh"))}" required class="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"></textarea>
      <button type="submit" class="sal-btn-primary text-xs">${esc(T("publish"))}</button>
    </form>
    <div id="salCommentsList" class="space-y-3">${listHtml}</div>
  `;
}

async function loadNotes() {
  if (!window.__SAL_FB__ || !window.__SAL_FB__.enabled) {
    commentsStatus = "error";
    renderNotes();
    return;
  }
  commentsStatus = "loading";
  renderNotes();
  try {
    commentsCache = await window.__SAL_FB__.fetchComments();
    commentsStatus = "ready";
  } catch (_) {
    commentsStatus = "error";
  }
  renderNotes();
}

function bindEvents() {
  document.addEventListener("click", async e => {
    const brandBtn = e.target.closest("[data-brand]");
    if (brandBtn) {
      activeBrand = brandBtn.dataset.brand;
      selectedEngineIdx = 0;
      renderStatic();
      populateModelsForYear();
      return;
    }

    const palBtn = e.target.closest("[data-pal]");
    if (palBtn) {
      activePalette = palBtn.dataset.pal;
      ls.set("sal_palette", activePalette);
      applyPalette();
      return;
    }

    const stepBtn = e.target.closest("[data-open-step]");
    if (stepBtn) {
      const key = stepBtn.dataset.openStep;
      navigateTo({ step: key === "parts_hub" ? "parts_hub" : key });
      return;
    }

    const subBtn = e.target.closest("[data-open-sub]");
    if (subBtn) {
      navigateTo({ step: "parts_sub", sub: subBtn.dataset.openSub });
      return;
    }

    const crumbBtn = e.target.closest("[data-crumb]");
    if (crumbBtn) {
      const act = crumbBtn.dataset.crumb;
      if (act === "home") navigateTo({ step: "selector" });
      else if (act === "hub") navigateTo({ step: "hub" });
      else if (act === "parts_hub") navigateTo({ step: "parts_hub" });
      return;
    }

    const likeBtn = e.target.closest("[data-like]");
    if (likeBtn && window.__SAL_FB__ && window.__SAL_FB__.enabled) {
      const cid = likeBtn.dataset.like;
      const liked = getLikedSet();
      if (liked.has(cid)) return;
      liked.add(cid);
      saveLikedSet(liked);
      await window.__SAL_FB__.likeComment(cid, 1);
      await loadNotes();
    }
  });

  document.addEventListener("submit", async e => {
    if (e.target && e.target.id === "salCommentForm") {
      e.preventDefault();
      if (!window.__SAL_FB__ || !window.__SAL_FB__.enabled) return;
      const nick = ($("salComNick") && $("salComNick").value || "").trim().slice(0, 40);
      const txt = ($("salComTxt") && $("salComTxt").value || "").trim().slice(0, 1000);
      if (!txt) return;
      await window.__SAL_FB__.addComment({ nick, txt, ts: Date.now() });
      if ($("salComTxt")) $("salComTxt").value = "";
      await loadNotes();
      return;
    }

    const replyForm = e.target.closest("[data-reply-form]");
    if (replyForm && window.__SAL_FB__ && window.__SAL_FB__.enabled) {
      e.preventDefault();
      const cid = replyForm.dataset.replyForm;
      const inp = replyForm.querySelector("input");
      const txt = inp ? inp.value.trim().slice(0, 600) : "";
      if (!txt) return;
      const nick = ($("salComNick") && $("salComNick").value || "").trim().slice(0, 40);
      await window.__SAL_FB__.addReply(cid, { nick, txt, ts: Date.now() });
      if (inp) inp.value = "";
      await loadNotes();
    }
  });

  if ($("selYear")) $("selYear").addEventListener("change", populateModelsForYear);
  if ($("selModel")) $("selModel").addEventListener("change", () => { selectedEngineIdx = 0; populateEnginesForModel(); });
  if ($("selEng")) $("selEng").addEventListener("change", () => { selectedEngineIdx = +$("selEng").value || 0; renderSelectionPreview(); });
  if ($("us")) $("us").addEventListener("change", () => { if (currentRoute().step !== "selector") renderRoute(); });
  if ($("km")) $("km").addEventListener("input", () => { renderSelectionPreview(); if (currentRoute().step !== "selector") renderVehicleBanner(); });

  if ($("btnEnterVehicle")) {
    $("btnEnterVehicle").addEventListener("click", () => navigateTo({ step: "hub" }));
  }
  if ($("brandHomeBtn")) {
    $("brandHomeBtn").addEventListener("click", () => navigateTo({ step: "selector" }));
  }
  if ($("btnBack")) $("btnBack").addEventListener("click", goBack);
  if ($("btnForward")) $("btnForward").addEventListener("click", goForward);

  if ($("bLang")) {
    $("bLang").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      ls.set("sal_lang", lang);
      renderStatic();
    });
  }

  if ($("bTheme")) {
    $("bTheme").addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
      applyPalette();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderStatic();
  populateYears();
  bindEvents();
  syncNavButtons();
});