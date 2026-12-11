window.SAL_GARAGE = {
  getGarageKey(modelId, year, engineIdx, sev) {
    return `sal_garage_v2_${modelId}_${year}_${engineIdx}_${sev ? "sev" : "norm"}`;
  },
  getLegacyGarageKey(modelId, year, engineIdx) {
    return `sal_garage_v1_${modelId}_${year}_${engineIdx}`;
  },
  getItems(e, sev, lang) {
    const oilInt = e.oilInt[sev ? 1 : 0];
    const items = [
      { id: "oil", icon: "fa-oil-can", name: e.fuel === "ev" ? (lang === "ar" ? "زيت الجير الكهربائي (e-Axle)" : "e-Axle / Drive Fluid") : (lang === "ar" ? "زيت المحرك + الفلتر" : "Engine Oil & Filter"), interval: oilInt, spec: e.fuel === "ev" ? e.atSpec : `${e.oilGrade} (${e.oilCap || "—"})` },
      { id: "trans", icon: "fa-gears", name: lang === "ar" ? "زيت الجير (ATF / CVT / e-CVT)" : "Transmission Fluid", interval: sev ? 40000 : 60000, spec: e.atSpec },
      { id: "air", icon: "fa-wind", name: lang === "ar" ? "فلتر الهواء والمكيف" : "Air & Cabin Filters", interval: sev ? 15000 : 20000, spec: "Toyota / Denso OEM" },
      { id: "brake", icon: "fa-circle-stop", name: lang === "ar" ? "زيت البريك وفحص البلاطات" : "Brake Fluid & Pad Check", interval: 40000, spec: e.brakeSpec },
      { id: "coolant", icon: "fa-temperature-half", name: lang === "ar" ? "سائل تبريد الراديتر / الإنفيرتر" : "Radiator / Inverter Coolant", interval: 80000, spec: e.coolant }
    ];
    if (e.fuel !== "ev" && e.fuel !== "dsl") {
      items.push({ id: "plugs", icon: "fa-bolt", name: lang === "ar" ? "البواجي وفلتر البنزين" : "Spark Plugs & Fuel Filter", interval: sev ? 40000 : 60000, spec: "Denso / NGK Iridium" });
    }
    return items;
  },
  loadState(ls, key, legacyKey, items, currentKm) {
    try {
      const raw = JSON.parse(ls.get(key, "null")) || JSON.parse(ls.get(legacyKey, "null"));
      if (raw && typeof raw === "object") {
        return { saved: Boolean(raw.saved), lastDone: raw.lastDone || {}, history: Array.isArray(raw.history) ? raw.history : [] };
      }
    } catch (_) {}
    const lastDone = {};
    items.forEach(it => { lastDone[it.id] = Math.max(0, currentKm - Math.floor(it.interval * 0.4)); });
    return { saved: false, lastDone, history: [] };
  },
  saveState(ls, key, state) {
    ls.set(key, JSON.stringify(state));
  }
};