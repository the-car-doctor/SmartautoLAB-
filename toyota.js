window.SAL_DATA = window.SAL_DATA || {};

window.SAL_DATA.TOYOTA_MODELS = [
  {
    id: "corolla_80_97",
    name: ["Corolla (E70 / E80 / E90 / E100)", "كورولا (E70 / E80 / E90 / E100)"],
    shape: "sedan",
    from: 1980, to: 1997,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Toyota_Corolla_AE86_Trueno_GT-Apex_001.jpg/640px-Toyota_Corolla_AE86_Trueno_GT-Apex_001.jpg",
    engines: [
      { code: "4A-FE / 7A-FE", disp: "1.6L – 1.8L Petrol", fuel: "gas", oilGrade: "5W-30 / 10W-30", oilCap: "3.2 – 3.7 L", oilInt: [5000, 5000], mtSpec: "75W-90 GL-4 (~2.5–2.7 L)", atSpec: "ATF Dexron III / Type T-IV (verify dipstick/manual)", brakeSpec: "DOT 3 / DOT 4 (~0.5–0.8 L)", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (pink) / Long Life (red)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 45Ah–60Ah (~240–330 CCA)", batteryFilter: null, timing: "Timing Belt / Chain by generation" }
    ]
  },
  {
    id: "corolla_00_07",
    name: ["Corolla (E120 / E130)", "كورولا (E120 / E130)"],
    shape: "sedan",
    from: 2000, to: 2007,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Toyota_Corolla_Altis_ZZE122.jpg/640px-Toyota_Corolla_Altis_ZZE122.jpg",
    engines: [
      { code: "1ZZ-FE", disp: "1.8L VVT-i Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~1.9 L)", atSpec: "ATF Type T-IV / WS (~3.0–3.5 L drain & fill; ~6.9–7.8 L total)", brakeSpec: "DOT 3 / DOT 4 (~0.6–0.8 L)", psSpec: "ATF Dexron II / III (or EPS on later trims)", coolant: "Toyota Super Long Life Coolant (~5.5–6.0 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 45Ah–60Ah (~240–330 CCA)", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "corolla_08_19",
    name: ["Corolla (E150 / E170 / E180)", "كورولا (E150 / E170 / E180)"],
    shape: "sedan",
    from: 2008, to: 2019,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/2014_Toyota_Corolla_LE_front_3.12.18.jpg/640px-2014_Toyota_Corolla_LE_front_3.12.18.jpg",
    engines: [
      { code: "1ZR-FE / 2ZR-FE", disp: "1.6L – 1.8L Dual VVT-i", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~1.9–2.1 L)", atSpec: "Toyota ATF WS / CVT Fluid FE (~2.6–3.4 L service fill; ~6.5–8.0 L total)", brakeSpec: "DOT 3 / DOT 4 (~0.6–0.8 L)", psSpec: "Electric Power Steering (EPS) — No PS fluid", coolant: "Toyota Super Long Life Coolant (~5.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 45Ah–60Ah (~240–330 CCA)", batteryFilter: null, timing: "Timing Chain" },
      { code: "2ZR-FXE Hybrid", disp: "1.8L Hybrid e-CVT", fuel: "hyb", oilGrade: "0W-20 / 0W-16", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS ~3.4 L)", atSpec: "Toyota e-CVT Fluid WS (~3.4 L service; ~4.1 L full)", brakeSpec: "DOT 3 / DOT 4 (ECB)", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~5.5–6.0 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.8–2.1 L)", hvBattery: "NiMH / Li-ion HV Pack (201.6V class)", v12Battery: "12V Auxiliary Battery (trunk/rear)", batteryFilter: "Hybrid battery cooling intake filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "corolla_20_26",
    name: ["Corolla (E210)", "كورولا (E210)"],
    shape: "sedan",
    from: 2020, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2020_Toyota_Corolla_XLE_in_Blueprint%2C_front_right.jpg/640px-2020_Toyota_Corolla_XLE_in_Blueprint%2C_front_right.jpg",
    engines: [
      { code: "M20A-FKS", disp: "2.0L Dynamic Force", fuel: "gas", oilGrade: "0W-16 / 0W-8 (by year)", oilCap: "4.2 – 4.6 L", oilInt: [10000, 5000], mtSpec: "Toyota LV 75W (~1.5–1.8 L)", atSpec: "Toyota CVT Fluid FE (~3.2–3.8 L service; ~8.0+ L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~6.0–6.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 45Ah–60Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "2ZR-FXE / 2ZR-FXEH", disp: "1.8L Hybrid", fuel: "hyb", oilGrade: "0W-16 / 0W-20", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota e-CVT Fluid WS (~3.4 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~5.8 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.9 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "prius_97_09",
    name: ["Prius (XW10 / XW20)", "بريوس (XW10 / XW20)"],
    shape: "hybrid",
    from: 1997, to: 2009,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/2004-2009_Toyota_Prius_--_03-16-2011.jpg/640px-2004-2009_Toyota_Prius_--_03-16-2011.jpg",
    engines: [
      { code: "1NZ-FXE", disp: "1.5L Hybrid Synergy Drive", fuel: "hyb", oilGrade: "0W-20 / 5W-30", oilCap: "3.7 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.4–3.8 L)", brakeSpec: "DOT 3 / DOT 4 (ECB)", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~6.5–7.0 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.7–2.0 L)", hvBattery: "NiMH HV Pack (201.6V)", v12Battery: "12V Auxiliary Battery (~28–45Ah)", batteryFilter: "HV battery cooling duct/filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "prius_10_15",
    name: ["Prius (XW30)", "بريوس (XW30)"],
    shape: "hybrid",
    from: 2010, to: 2015,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/2010_Toyota_Prius_--_02-10-2011.jpg/640px-2010_Toyota_Prius_--_02-10-2011.jpg",
    engines: [
      { code: "2ZR-FXE", disp: "1.8L Hybrid", fuel: "hyb", oilGrade: "0W-20", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS ~3.4 L)", atSpec: "Toyota ATF WS (~3.4 L service; ~4.1 L full)", brakeSpec: "DOT 3 / DOT 4 (ECB)", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~6.5–7.2 L)", inverterCoolant: "Power control / inverter: Toyota SLLC (~2.1 L)", hvBattery: "NiMH HV Pack (201.6V)", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "prius_16_26",
    name: ["Prius (XW50 / XW60)", "بريوس (XW50 / XW60)"],
    shape: "hybrid",
    from: 2016, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/2016_Toyota_Prius_front_right.jpg/640px-2016_Toyota_Prius_front_right.jpg",
    engines: [
      { code: "2ZR-FXE / M20A-FXS", disp: "1.8L – 2.0L Hybrid", fuel: "hyb", oilGrade: "0W-16 / 0W-20", oilCap: "4.2 – 4.3 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.4–3.9 L)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~5.9–6.5 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.8–2.1 L)", hvBattery: "Li-ion / NiMH HV Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "bz4x_22_26",
    name: ["bZ4X (Electric)", "بي زد 4 إكس (كهربائية)"],
    shape: "suv",
    from: 2022, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Toyota_bZ4X_01.jpg/640px-Toyota_bZ4X_01.jpg",
    engines: [
      { code: "1XM / 2XM EV", disp: "Electric Motor (FWD / AWD)", fuel: "ev", oilGrade: "No Engine Oil (EV)", oilCap: null, oilInt: [60000, 40000], mtSpec: "No manual gearbox", atSpec: "e-Transaxle Fluid TE (~3.0 L front; ~3.0 L rear on AWD)", brakeSpec: "Toyota Brake Fluid DOT 3 / 2500H-A", psSpec: "Electric Power Steering (EPS)", coolant: "Cabin Heater Coolant: Toyota SLLC (~4.1 L)", inverterCoolant: "Traction Battery Coolant (~6.8 L FWD / ~8.3 L AWD)", hvBattery: "High-Voltage Lithium-Ion Battery (~71.4 kWh class)", v12Battery: "12V Auxiliary Battery", batteryFilter: "Battery thermal & cabin filters", timing: "Electric Drive (No timing belt/chain)" }
    ]
  },
  {
    id: "camry_02_11",
    name: ["Camry (XV30 / XV40)", "كامري (XV30 / XV40)"],
    shape: "sedan",
    from: 2002, to: 2011,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/2007_Toyota_Camry_LE.jpg/640px-2007_Toyota_Camry_LE.jpg",
    engines: [
      { code: "2AZ-FE", disp: "2.4L VVT-i Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "4.3 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.0–2.4 L)", atSpec: "ATF Type T-IV / WS (~3.2–3.8 L drain & fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III (or EPS on later trims)", coolant: "Toyota Super Long Life Coolant (~6.4–7.0 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 55Ah–65Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "camry_12_26",
    name: ["Camry (XV50 / XV70 / XV80)", "كامري (XV50 / XV70 / XV80)"],
    shape: "sedan",
    from: 2012, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2018_Toyota_Camry_XSE_front_3.9.18.jpg/640px-2018_Toyota_Camry_XSE_front_3.9.18.jpg",
    engines: [
      { code: "2AR-FE / A25A-FKS", disp: "2.5L Petrol", fuel: "gas", oilGrade: "0W-20 / 0W-16", oilCap: "4.4 – 4.5 L", oilInt: [10000, 5000], mtSpec: "— (Automatic / Direct Shift)", atSpec: "Toyota ATF WS (~3.0–3.5 L drain & fill; ~6.5–7.4 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~6.8–7.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 55Ah–65Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "2AR-FXE / A25A-FXS Hybrid", disp: "2.5L Hybrid", fuel: "hyb", oilGrade: "0W-20 / 0W-16", oilCap: "4.4 – 4.5 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.7–3.9 L)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~6.1–6.7 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.8–2.1 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "yaris_05_26",
    name: ["Yaris (XP90 / XP130 / XP210)", "يارس (XP90 / XP130 / XP210)"],
    shape: "sedan",
    from: 2005, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Toyota_Yaris_XP90_front_20071204.jpg/640px-2007_Toyota_Yaris_XP90_front_20071204.jpg",
    engines: [
      { code: "1NZ-FE / 2NZ-FE", disp: "1.3L – 1.5L VVT-i", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "3.7 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~1.9 L)", atSpec: "ATF WS (1NZ: ~2.5 L fill / ~6.4 L full) or Type T-IV", brakeSpec: "SAE J1703 / DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~4.6–4.8 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 35Ah–45Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "avalon_05_22",
    name: ["Avalon (XX30 / XX40 / XX50)", "أفالون (XX30 / XX40 / XX50)"],
    shape: "sedan",
    from: 2005, to: 2022,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/2013_Toyota_Avalon_Limited_--_04-12-2013.jpg/640px-2013_Toyota_Avalon_Limited_--_04-12-2013.jpg",
    engines: [
      { code: "2GR-FE", disp: "3.5L V6 Dual VVT-i", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "5.8 – 6.1 L", oilInt: [10000, 5000], mtSpec: "— (Automatic)", atSpec: "Toyota ATF WS (~2.8–3.2 L drain & fill; ~6.5–7.2 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric / Hydraulic (verify trim)", coolant: "Toyota Super Long Life Coolant (~8.8–9.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 60Ah–70Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "rav4_06_26",
    name: ["RAV4 (XA30 / XA40 / XA50)", "راف 4 (XA30 / XA40 / XA50)"],
    shape: "suv",
    from: 2006, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/2019_Toyota_RAV4_XLE_AWD_front_3.15.19.jpg/640px-2019_Toyota_RAV4_XLE_AWD_front_3.15.19.jpg",
    engines: [
      { code: "2AR-FE / M20A-FKS", disp: "2.0L – 2.5L Petrol", fuel: "gas", oilGrade: "0W-20 / 0W-16", oilCap: "4.3 – 4.5 L", oilInt: [10000, 5000], mtSpec: "Toyota LV 75W (~1.5 L) / 75W-90", atSpec: "Toyota ATF WS / CVT Fluid FE (~3.0–3.5 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~6.4–7.2 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 55Ah–65Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "A25A-FXS Hybrid", disp: "2.5L Hybrid (AWD-i)", fuel: "hyb", oilGrade: "0W-20 / 0W-16", oilCap: "4.3 – 4.5 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.9 L); Rear motor oil (~1.7 L)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~6.1–6.7 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.6–2.0 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "fortuner_05_26",
    name: ["Fortuner (AN50 / AN60 / AN150 / AN160)", "فورتشنر (AN50 / AN60 / AN150 / AN160)"],
    shape: "suv",
    from: 2005, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Toyota_Fortuner_2.8_VRZ_4x4_%282021%29%2C_West_Jakarta.jpg/640px-2021_Toyota_Fortuner_2.8_VRZ_4x4_%282021%29%2C_West_Jakarta.jpg",
    engines: [
      { code: "2TR-FE", disp: "2.7L 4-Cyl Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.6 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.6 L)", atSpec: "ATF Type T-IV / WS (~2.0–3.2 L service fill; ~8.5–10.1 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~7.3–8.1 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1GR-FE", disp: "4.0L V6 Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.5 – 6.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4", atSpec: "Toyota ATF WS (~2.5–3.5 L service fill; ~9.5–10.7 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~9.8 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1KD-FTV / 1GD-FTV", disp: "3.0L / 2.8L D-4D Diesel", fuel: "dsl", oilGrade: "5W-30 (ACEA C2 / JASO DL-1)", oilCap: "6.9 – 7.5 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.7 L)", atSpec: "Toyota ATF WS (~2.5–3.5 L service fill; ~9.5–10.6 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~8.0–11.1 L by heater/spec)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 80Ah–95Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "prado_90_26",
    name: ["Land Cruiser Prado (J90 / J120 / J150 / J250)", "لاند كروزر برادو (J90 / J120 / J150 / J250)"],
    shape: "suv",
    from: 1990, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Toyota_Land_Cruiser_Prado_150_facelift_front.jpg/640px-2015_Toyota_Land_Cruiser_Prado_150_facelift_front.jpg",
    engines: [
      { code: "2TR-FE", disp: "2.7L Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.6 – 5.8 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~1.8–2.2 L)", atSpec: "ATF Type T-IV / WS (~2.0–3.2 L service fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~8.3 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1GR-FE", disp: "4.0L V6 Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.2 – 6.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4", atSpec: "Toyota ATF WS (~2.5–3.5 L service fill; ~10.1–11.0 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~9.4–9.8 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1KD-FTV", disp: "3.0L D-4D Diesel", fuel: "dsl", oilGrade: "5W-30 (ACEA C2 / CF-4)", oilCap: "6.9 – 7.4 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~1.8–2.2 L)", atSpec: "Toyota ATF WS (~2.5–3.5 L service fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~11.3–11.6 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 80Ah–95Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "landcruiser_80_26",
    name: ["Land Cruiser (J70 / J80 / J100 / J200 / J300)", "لاند كروزر (J70 / J80 / J100 / J200 / J300)"],
    shape: "suv",
    from: 1980, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Toyota_Land_Cruiser_200_VX_2016.jpg/640px-2016_Toyota_Land_Cruiser_200_VX_2016.jpg",
    engines: [
      { code: "1GR-FE", disp: "4.0L V6 Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.5 – 6.1 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~3.0 L)", atSpec: "Toyota ATF WS (~3.0–4.0 L service fill; ~11.5 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~11.7–14.6 L by rear heater)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 80Ah–95Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1UR-FE / 3UR-FE", disp: "4.6L / 5.7L V8 Petrol", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "7.5 – 8.0 L", oilInt: [10000, 5000], mtSpec: "— (Automatic)", atSpec: "Toyota ATF WS (~3.0–4.2 L service fill; ~11.5–11.8 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~13.4–17.0 L by rear heater)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 80Ah–95Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "hilux_80_26",
    name: ["Hilux (N50/N60/N70/N80/N120)", "هايلكس (1980–2026)"],
    shape: "pickup",
    from: 1980, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/2016_Toyota_Hilux_SR5_double_cab_%282016-06-03%29_01.jpg/640px-2016_Toyota_Hilux_SR5_double_cab_%282016-06-03%29_01.jpg",
    engines: [
      { code: "2TR-FE", disp: "2.7L Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.6 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.7 L)", atSpec: "ATF Type T-IV / WS (~2.0–3.2 L service fill; ~8.5–10.1 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~7.0–8.1 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1GR-FE", disp: "4.0L V6 Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.5 – 6.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.5–2.7 L)", atSpec: "Toyota ATF WS (~2.5–3.5 L service fill; ~9.5 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~7.7–9.8 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "1KD-FTV / 1GD-FTV / 2GD-FTV", disp: "3.0L / 2.8L / 2.4L D-4D Diesel", fuel: "dsl", oilGrade: "5W-30 (ACEA C2 / JASO DL-1)", oilCap: "6.9 – 7.5 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.7 L)", atSpec: "Toyota ATF WS (~2.5–3.5 L service fill; ~9.5–10.6 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~8.0–11.1 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 80Ah–95Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "cressida_crown_80_05",
    name: ["Cressida / Mark II / Crown", "كريسيدا / مارك 2 / كراون"],
    shape: "sedan",
    from: 1980, to: 2005,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/1989_Toyota_Cressida_GLX.jpg/640px-1989_Toyota_Cressida_GLX.jpg",
    engines: [
      { code: "5M-GE / 1G-FE / 2JZ-GE", disp: "2.0L – 3.0L Petrol", fuel: "gas", oilGrade: "10W-30 / 5W-30", oilCap: "4.5 – 5.2 L", oilInt: [5000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.8 L)", atSpec: "ATF Dexron II / III / Type T-IV (verify dipstick)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Coolant (~7.5–9.0 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 60Ah–75Ah", batteryFilter: null, timing: "Timing Belt / Chain by engine" }
    ]
  },
  {
    id: "auris_matrix_06_18",
    name: ["Auris / Matrix", "أوريس / ماتريكس"],
    shape: "sedan",
    from: 2006, to: 2018,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Toyota_Auris_Hybrid_2013.jpg/640px-2013_Toyota_Auris_Hybrid_2013.jpg",
    engines: [
      { code: "1ZR-FE / 2ZR-FE", disp: "1.6L – 1.8L Petrol", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~1.9–2.1 L)", atSpec: "Toyota ATF WS / CVT Fluid FE (~3.0–3.5 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~5.5–6.0 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 45Ah–60Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "2ZR-FXE Hybrid", disp: "1.8L Hybrid e-CVT", fuel: "hyb", oilGrade: "0W-20 / 0W-16", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota e-CVT Fluid WS (~3.4 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~5.8 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.9 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "prius_c_aqua_11_26",
    name: ["Prius c / Aqua", "بريوس سي / أكوا"],
    shape: "hybrid",
    from: 2011, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/2012_Toyota_Prius_c_--_03-16-2012.jpg/640px-2012_Toyota_Prius_c_--_03-16-2012.jpg",
    engines: [
      { code: "1NZ-FXE / M15A-FXE", disp: "1.5L Hybrid e-CVT", fuel: "hyb", oilGrade: "0W-20 / 0W-16", oilCap: "3.7 – 4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.2–3.5 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~5.0–5.6 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.4–1.8 L)", hvBattery: "NiMH / Bipolar NiMH HV Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "prius_v_plus_11_21",
    name: ["Prius v / Prius+", "بريوس في / بلس"],
    shape: "hybrid",
    from: 2011, to: 2021,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/2012_Toyota_Prius_v_--_03-16-2012.jpg/640px-2012_Toyota_Prius_v_--_03-16-2012.jpg",
    engines: [
      { code: "2ZR-FXE", disp: "1.8L Hybrid Wagon/MPV", fuel: "hyb", oilGrade: "0W-20", oilCap: "4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.4–3.6 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~6.5 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~2.0 L)", hvBattery: "Li-ion / NiMH HV Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "highlander_kluger_01_26",
    name: ["Highlander / Kluger", "هايلاندر / كلوغر"],
    shape: "suv",
    from: 2001, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/2020_Toyota_Highlander_XLE_front_3.12.20.jpg/640px-2020_Toyota_Highlander_XLE_front_3.12.20.jpg",
    engines: [
      { code: "2GR-FE / T24A-FTS", disp: "2.4L Turbo / 3.5L V6 Petrol", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "5.2 – 6.1 L", oilInt: [10000, 5000], mtSpec: "— (Automatic)", atSpec: "Toyota ATF WS (~3.0–3.8 L service fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~8.8–10.2 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 60Ah–75Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "2GR-FXE / T24A-FXS Hybrid", disp: "2.4L – 3.5L Hybrid", fuel: "hyb", oilGrade: "0W-20 / 0W-16", oilCap: "5.2 – 6.1 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.9 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~8.5–9.5 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.9–2.2 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "fourrunner_84_26",
    name: ["4Runner", "فور رانر"],
    shape: "suv",
    from: 1984, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/2020_Toyota_4Runner_Limited_front_3.12.20.jpg/640px-2020_Toyota_4Runner_Limited_front_3.12.20.jpg",
    engines: [
      { code: "1GR-FE / 2TR-FE", disp: "2.7L – 4.0L V6 Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.2 – 6.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.7 L)", atSpec: "Toyota ATF WS (~2.5–3.5 L service; ~10.4 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~9.5–10.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "fjcruiser_06_22",
    name: ["FJ Cruiser", "إف جي كروزر"],
    shape: "suv",
    from: 2006, to: 2022,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2010_Toyota_FJ_Cruiser_--_07-14-2010.jpg/640px-2010_Toyota_FJ_Cruiser_--_07-14-2010.jpg",
    engines: [
      { code: "1GR-FE", disp: "4.0L V6 Petrol", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.2 – 6.2 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2 L)", atSpec: "Toyota ATF WS (~2.5–3.5 L service; ~10.4 L total)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~9.5–10.2 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–80Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "chr_corollacross_yariscross_16_26",
    name: ["C-HR / Corolla Cross / Yaris Cross", "سي إتش آر / كورولا كروس / يارس كروس"],
    shape: "suv",
    from: 2016, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/2022_Toyota_Corolla_Cross_Hybrid_XLE_front_3.15.22.jpg/640px-2022_Toyota_Corolla_Cross_Hybrid_XLE_front_3.15.22.jpg",
    engines: [
      { code: "M20A-FKS / M15A-FKS", disp: "1.5L – 2.0L Petrol", fuel: "gas", oilGrade: "0W-16 / 0W-20", oilCap: "3.8 – 4.5 L", oilInt: [10000, 5000], mtSpec: "Toyota LV 75W (~1.5–1.8 L)", atSpec: "Toyota CVT Fluid FE (~3.2–3.6 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Toyota Super Long Life Coolant (~5.5–6.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 45Ah–60Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "2ZR-FXE / M15A-FXE Hybrid", disp: "1.5L – 1.8L Hybrid", fuel: "hyb", oilGrade: "0W-16 / 0W-20", oilCap: "3.8 – 4.2 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.4 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~5.6 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.8 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  },
  {
    id: "tacoma_tundra_95_26",
    name: ["Tacoma / Tundra", "تاكوما / تندرا"],
    shape: "pickup",
    from: 1995, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/2022_Toyota_Tundra_SR5_CrewMax_front_3.12.22.jpg/640px-2022_Toyota_Tundra_SR5_CrewMax_front_3.12.22.jpg",
    engines: [
      { code: "2GR-FKS / 3UR-FE / V35A-FTS", disp: "3.5L V6 / 5.7L V8 / 3.4L Twin-Turbo", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "5.7 – 8.0 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.5 L)", atSpec: "Toyota ATF WS (~3.0–4.2 L service fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III or EPS (by generation)", coolant: "Toyota Super Long Life Coolant (~9.5–16.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 70Ah–95Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "hiace_80_26",
    name: ["HiAce", "هايس"],
    shape: "pickup",
    from: 1980, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Toyota_HiAce_H200_van.jpg/640px-2020_Toyota_HiAce_H200_van.jpg",
    engines: [
      { code: "2TR-FE / 1KD-FTV / 1GD-FTV", disp: "2.7L Petrol / 2.8L–3.0L Diesel", fuel: "gas", oilGrade: "5W-30 / 0W-20", oilCap: "5.6 – 7.4 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.2–2.7 L)", atSpec: "ATF Type T-IV / WS (~2.5–3.5 L service fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III", coolant: "Toyota Super Long Life Coolant (~7.5–10.5 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 75Ah–95Ah", batteryFilter: null, timing: "Timing Chain" }
    ]
  },
  {
    id: "previa_estima_sienna_innova_90_26",
    name: ["Previa / Estima / Sienna / Innova", "بريفيا / إستيما / سيينا / إنوفا"],
    shape: "suv",
    from: 1990, to: 2026,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/2021_Toyota_Sienna_XLE_front_3.15.21.jpg/640px-2021_Toyota_Sienna_XLE_front_3.15.21.jpg",
    engines: [
      { code: "2AZ-FE / 2GR-FE / 2TR-FE", disp: "2.4L / 2.7L / 3.5L Petrol", fuel: "gas", oilGrade: "0W-20 / 5W-30", oilCap: "4.3 – 6.1 L", oilInt: [10000, 5000], mtSpec: "75W-90 GL-4 (~2.0–2.5 L)", atSpec: "Toyota ATF WS / Type T-IV (~2.8–3.8 L service fill)", brakeSpec: "DOT 3 / DOT 4", psSpec: "ATF Dexron II / III or EPS", coolant: "Toyota Super Long Life Coolant (~6.8–10.2 L)", inverterCoolant: null, hvBattery: null, v12Battery: "12V 60Ah–80Ah", batteryFilter: null, timing: "Timing Chain" },
      { code: "A25A-FXS Hybrid", disp: "2.5L Hybrid (Sienna / Innova)", fuel: "hyb", oilGrade: "0W-16 / 0W-20", oilCap: "4.5 L", oilInt: [10000, 5000], mtSpec: "e-CVT (Toyota ATF WS)", atSpec: "Toyota ATF WS (~3.8 L service)", brakeSpec: "DOT 3 / DOT 4", psSpec: "Electric Power Steering (EPS)", coolant: "Engine: Toyota SLLC (~6.5 L)", inverterCoolant: "Inverter circuit: Toyota SLLC (~1.9 L)", hvBattery: "Hybrid HV Battery Pack", v12Battery: "12V Auxiliary Battery", batteryFilter: "Hybrid battery cooling filter", timing: "Timing Chain" }
    ]
  }
];