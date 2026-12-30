/* Погода — vanilla JS, API Open-Meteo (без ключей). Дизайн: iOS-минимализм */
"use strict";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const AQI_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

const $ = (id) => document.getElementById(id);
const els = {
  input: $("city-input"),
  suggestions: $("suggestions"),
  geoBtn: $("geo-btn"),
  loader: $("loader"),
  error: $("error"),
  errorText: $("error-text"),
  retryBtn: $("retry-btn"),
  weather: $("weather"),
  placeName: $("place-name"),
  currentDesc: $("current-desc"),
  updated: $("updated"),
  currentTemp: $("current-temp"),
  hlMax: $("hl-max"),
  hlMin: $("hl-min"),
  hourly: $("hourly"),
  daily: $("daily"),
  tiles: $("tiles"),
  cardHourly: $("card-hourly"),
  cardDaily: $("card-daily"),
  cardSun: $("card-sun"),
  cardNowcast: $("card-nowcast"),
  nowcastSummary: $("nowcast-summary"),
  nowcastChart: $("nowcast-chart"),
  sunArc: $("sun-arc"),
  sunRise: $("sun-rise"),
  sunSet: $("sun-set"),
  sunNote: $("sun-note"),
  heroIcon: $("hero-icon"),
  heroIconInner: $("hero-icon-inner"),
  scene: $("hero-scene"),
  scroll: $("scroll"),
  footer: $("footer"),
  heroCmp: $("hero-cmp"),
  cardAqi: $("card-aqi"),
  aqiValue: $("aqi-value"),
  aqiLabel: $("aqi-label"),
  aqiSub: $("aqi-sub"),
  aqiMarker: $("aqi-marker"),
  hourSeg: $("hour-seg"),
  hourDetail: $("hour-detail"),
  ptr: $("ptr"),
  rainbow: $("rainbow"),
  favBtn: $("fav-btn"),
  unitsBtn: $("units-btn"),
  unitsOverlay: $("units-overlay"),
  unitsClose: $("units-close"),
  segTemp: $("seg-temp"),
  segWind: $("seg-wind"),
  segPress: $("seg-press"),
  cardRadar: $("card-radar"),
  radarTime: $("radar-time"),
  radarPlay: $("radar-play"),
  cardTips: $("card-tips"),
  tips: $("tips"),
  cardYear: $("card-year"),
  yearRow: $("year-row"),
  cardCompare: $("card-compare"),
  cmpInput: $("cmp-input"),
  cmpList: $("cmp-list"),
  cmpRes: $("cmp-res"),
  shareBtn: $("share-btn"),
  shareOverlay: $("share-overlay"),
  shareImg: $("share-img"),
  shareDl: $("share-dl"),
  shareClose: $("share-close"),
  daySeg: $("day-seg"),
  sunGolden: $("sun-golden"),
  sunSunshine: $("sun-sunshine"),
  cardWalk: $("card-walk"),
  walkRes: $("walk-res"),
  cardRain7: $("card-rain7"),
  rain7Total: $("rain7-total"),
  rain7Bars: $("rain7-bars"),
  rain7Labels: $("rain7-labels"),
  sunQuality: $("sun-quality"),
  cardPollen: $("card-pollen"),
  pollenGrid: $("pollen-grid"),
  cardWindrose: $("card-windrose"),
  windrose: $("windrose"),
  windroseNote: $("windrose-note"),
  sunExtra: $("sun-extra"),
  climateRow: $("climate-row"),
  rain7Records: $("rain7-records"),
  cardFavs: $("card-favs"),
  favsList: $("favs-list"),
  cardHealth: $("card-health"),
  healthRes: $("health-res"),
  copyBtn: $("copy-btn"),
  cardWeekTrend: $("card-weektrend"),
  weekTrend: $("week-trend"),
  cardWeekend: $("card-weekend"),
  weekendRes: $("weekend-res"),
  accuracyRow: $("accuracy-row"),
  cardMonth30: $("card-month30"),
  cardSnow30: $("card-snow30"), snow30Total: $("snow30-total"), snow30Bars: $("snow30-bars"),
  snow30Labels: $("snow30-labels"), snow30Note: $("snow30-note"),
  cardStars: $("card-stars"), starsNote: $("stars-note"),
  tileFire: $("tile-fire"), tFire: $("t-fire"), tFireSub: $("t-fire-sub"),
  hmodeBtn: $("hmode-btn"),
  cardDayparts: $("card-dayparts"), dayparts: $("dayparts"),
  cardFish: $("card-fish"), fishNote: $("fish-note"),
  cardEvents: $("card-events"), eventsNote: $("events-note"),
  cardYearCurve: $("card-yearcurve"), yearCurve: $("yearcurve"), yearCurveNote: $("yearcurve-note"),
  cardVent: $("card-vent"), ventNote: $("vent-note"),
  heatNote: $("heat-note"), extremesNote: $("extremes-note"),
  weekendFavs: $("weekend-favs"), diaryCsv: $("diary-csv"),
  radarSat: $("radar-sat"), radarZi: $("radar-zi"), radarZd: $("radar-zd"),
  cardWinter: $("card-winter"), winterNote: $("winter-note"),
  csvWeekBtn: $("csv-week-btn"), segComfort: $("seg-comfort"),
  weekNorm: $("week-norm"),
  cardIcicle: $("card-icicle"), icicleNote: $("icicle-note"),
  cardDog: $("card-dog"), dogNote: $("dog-note"),
  cardFavWeek: $("card-favweek"), favWeekGrid: $("favweek-grid"),
  tileRad: $("tile-rad"), tRad: $("t-rad"), tRadSub: $("t-rad-sub"),
  nowBtn: $("now-btn"), icsBtn: $("ics-btn"),
  shareSend: $("share-send"), briefing: $("briefing"),
  tileAir: $("tile-air"), tAir: $("t-air"), tAirSub: $("t-air-sub"),
  cardIce: $("card-ice"), iceNote: $("ice-note"),
  cardMushroom: $("card-mushroom"), mushroomNote: $("mushroom-note"),
  cardWardrobe: $("card-wardrobe"), wardrobeGrid: $("wardrobe-grid"),
  cardDacha: $("card-dacha"), dachaNote: $("dacha-note"), dachaSpark: $("dacha-spark"), accNote: $("acc-note"),
  trendExtra: $("trend-extra"), shareLink: $("share-link"),
  weekVs: $("week-vs"),
  a11yBtn: $("a11y-btn"), a11yOverlay: $("a11y-overlay"), a11yClose: $("a11y-close"),
  segBigtext: $("seg-bigtext"), segContrast: $("seg-contrast"), segAnim: $("seg-anim"),
  hideCardsBox: $("hide-cards"), expBtn: $("exp-btn"), impBtn: $("imp-btn"), impFile: $("imp-file"),
  warmNote: $("warm-note"),
  month30: $("month30"),
  month30Note: $("month30-note"),
  speakBtn: $("speak-btn"),
  soundBtn: $("sound-btn"),
  notifyBtn: $("notify-btn"),
  csvBtn: $("csv-btn"),
  micBtn: $("mic-btn"),
  umbrellaVerdict: $("umbrella-verdict"),
  cardNearby: $("card-nearby"),
  nearbyList: $("nearby-list"),
  cardDiary: $("card-diary"),
  diaryChart: $("diary-chart"),
  diaryNote: $("diary-note"),
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// анимации выключены и при системной настройке, и когда пользователь выбрал «Меньше анимаций»
const animOff = () => REDUCED_MOTION || document.documentElement.classList.contains("no-anim");

/* состояние сессии */
const state = {
  hourCount: 24,   // окно почасового графика
  dayCount: 7,     // окно дневного прогноза
  lastData: null,  // последний ответ forecast
  lastPlace: null, // последний город (для автообновления)
  hourMeta: [],    // данные часа для тапа по кривой
  units: loadUnits(), // единицы измерения
  hmode: localStorage.getItem("weather.hmode") === "feels" ? "feels" : "t", // кривая почасового
  comfort: ["cold", "hot"].includes(localStorage.getItem("weather.comfort")) // калибровка «что надеть»
    ? localStorage.getItem("weather.comfort") : "norm",
};

/* ---------- единицы измерения ---------- */
function loadUnits() {
  try { return Object.assign({ t: "c", w: "kmh", p: "mmhg" }, JSON.parse(localStorage.getItem("weather.units")) || {}); }
  catch { return { t: "c", w: "kmh", p: "mmhg" }; }
}
const uT = (c) => (state.units.t === "f" ? (c * 9) / 5 + 32 : c);   // °C -> выбранная шкала

/* favicon и заголовок вкладки с текущей температурой */
function updateTabMeta(data) {
  try {
    const cur = data && data.current;
    if (!cur || cur.temperature_2m == null) return;
    const t = Math.round(uT(cur.temperature_2m));
    const txt = (t > 0 ? "+" : "") + t + "°";
    document.title = txt + " Погода · " + (state.lastPlace ? state.lastPlace.name : "");
    const c = document.createElement("canvas");
    c.width = 64; c.height = 64;
    const x = c.getContext("2d");
    x.fillStyle = "#1d2b3f";
    x.fillRect(0, 0, 64, 64);
    x.fillStyle = "#ffd166";
    x.font = "bold 28px system-ui, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(txt, 32, 34);
    let link = document.querySelector("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = c.toDataURL("image/png");
  } catch { /* вкладка — не критично */ }
}

/* ---------- пульс суток: теплокарта 24 ч (температура + осадки) ---------- */
function renderDayPulse(data) {
  const cv = $("day-pulse");
  const note = $("pulse-note");
  if (!cv) return;
  const hs = data.hourly, cur = data.current;
  if (!hs || !hs.time || !cur) { cv.hidden = true; if (note) note.hidden = true; return; }
  const cs = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  const n = Math.min(24, hs.time.length - cs);
  if (n < 6) { cv.hidden = true; if (note) note.hidden = true; return; }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = cv.clientWidth || 320, h = 18;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  const x = cv.getContext("2d");
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  x.clearRect(0, 0, w, h);
  const bw = w / n;
  for (let i = 0; i < n; i++) {
    const t = hs.temperature_2m[cs + i];
    if (t == null) continue;
    // цвет: −20° синий → 0° зелёный → +15° жёлтый → +30° красный
    const k = Math.max(0, Math.min(1, (t + 20) / 50));
    x.fillStyle = "hsl(" + Math.round(225 - k * 225) + ", 62%, 46%)";
    x.fillRect(i * bw, 0, bw - 1, h);
    const pr = hs.precipitation[cs + i] || 0;
    if (pr > 0.05) {
      const dh = Math.min(h, 3 + pr * 5);
      x.fillStyle = "rgba(140, 200, 255, 0.95)";
      x.fillRect(i * bw, h - dh, bw - 1, dh);
    }
  }
  // полюс холода и тепло дня: самое холодное и самое тёплое время ближайших суток
  if (note) {
    let iMin = -1, iMax = -1, vMin = Infinity, vMax = -Infinity;
    for (let i = 0; i < n; i++) {
      const t = hs.temperature_2m[cs + i];
      if (t == null) continue;
      if (t < vMin) { vMin = t; iMin = i; }
      if (t > vMax) { vMax = t; iMax = i; }
    }
    if (iMin >= 0 && iMax >= 0) {
      note.textContent = "Холоднее всего около " + hs.time[cs + iMin].slice(11, 16) + " (" + round(uT(vMin)) + "°) · " +
        "теплее всего около " + hs.time[cs + iMax].slice(11, 16) + " (" + round(uT(vMax)) + "°)";
      note.hidden = false;
    } else {
      note.hidden = true;
    }
  }
}
const uW = (kmh) => (state.units.w === "ms" ? kmh / 3.6 : kmh);      // км/ч -> выбранная
const uP = (hpa) => (state.units.p === "mmhg" ? hpa * 0.750062 : hpa);
const W_UNIT = () => (state.units.w === "ms" ? " м/с" : " км/ч");
const P_UNIT = () => (state.units.p === "mmhg" ? " мм" : " гПа");

let suggestTimer = null;
let suggestItems = [];
let suggestIndex = -1;
let lastQuery = null;

/* ---------- SVG-иконки (тонкие линии, stroke = currentColor) ---------- */
const S = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
const svg = (inner, cls) =>
  '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" ' + S + ">" + inner + "</svg>";

const CLOUD = '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>';

const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M19.2 4.8l-1.4 1.4M6.2 17.8l-1.4 1.4"/>',
  moon: '<path d="M20.4 14.2A8.3 8.3 0 0 1 9.8 3.6a8.3 8.3 0 1 0 10.6 10.6z"/>',
  cloudSun:
    '<path d="M12 2v2M4.9 4.9l1.4 1.4M20 12h2M19.1 4.9l-1.4 1.4M15.9 12.6a4 4 0 0 0-5.9-4.1"/>' +
    '<path d="M16 22a4 4 0 0 0 0-8"/><path d="M8 22a4 4 0 0 1-4-4c0-2.2 1.8-4 4-4a5 5 0 0 1 4.5 2.8"/>',
  cloudMoon:
    '<path d="M16.8 10.9a3.8 3.8 0 1 1-4.7-4.7 3 3 0 0 0 4.7 4.7z"/>' +
    '<path d="M15 22a4 4 0 0 0 .6-7.96A5.5 5.5 0 0 0 5 12.6 3.6 3.6 0 0 0 6 19.9"/>',
  cloud: CLOUD,
  fog: CLOUD + '<path d="M16 21.5H7M17 17.5H9"/>',
  drizzle: CLOUD + '<path d="M8 20.5v.5M12 20.5v.5M16 20.5v.5M8 17.5v.5M12 17.5v.5M16 17.5v.5"/>',
  rain: CLOUD + '<path d="M8 20v-3M12 21v-3M16 20v-3"/>',
  sleet: CLOUD + '<path d="M8 20v-2M12 21v-2M16 20v-2M8.5 16.5h.01M15.5 16.5h.01"/>',
  snow: CLOUD + '<path d="M8 20h.01M12 21h.01M16 20h.01M8 16.5h.01M16 16.5h.01M12 17.5h.01"/>',
  showers: CLOUD + '<path d="M8.5 20l1-3M12.5 21l1-3M16.5 20l1-3"/>',
  thunder: CLOUD + '<path d="m13 14-2.5 4h3.5L11.5 22"/>',
  /* мелкие служебные */
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 1.8"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M16 3v4M8 3v4M3.5 10.5h17"/>',
  thermometer: '<path d="M14 4.5a2 2 0 0 0-4 0v9.6a4.2 4.2 0 1 0 4 0z"/><path d="M12 9v7"/>',
  wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H3"/><path d="M9.6 4.6A2 2 0 1 1 11 8H3"/><path d="M12.6 19.4A2 2 0 1 0 14 16H3"/>',
  droplet: '<path d="M12 21.5a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5s-3 3.5-3 5.5a7 7 0 0 0 7 7z"/>',
  gauge: '<path d="m12 14 3.5-3.5"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  "sun-small": '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1 1M17.4 17.4l1 1M18.4 5.6l-1 1M6.6 17.4l-1 1"/>',
  sunrise: '<path d="M12 3v6M8 6l4-3 4 3"/><path d="M17.7 12.3a8 8 0 0 0-11.4 0"/><path d="M2.5 17.5h19M6 21h12"/>',
  umbrella: '<path d="M21.5 13a9.5 9.5 0 0 0-19 0z"/><path d="M12 13v7a2 2 0 0 0 4 0"/><path d="M12 3.5V2"/>',
  road: '<path d="M4 21 9 3h6l5 18"/><path d="M12 6v3M12 12v3M12 18v2"/>',
  dropTiny: '<path d="M12 20a5.5 5.5 0 0 0 5.5-5.5c0-1.6-.8-3.1-2.4-4.4S12.4 7.4 12 5c-.4 2.4-1.5 4.7-3.1 6.1S6.5 12.9 6.5 14.5A5.5 5.5 0 0 0 12 20z"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  star: '<path d="m12 3.2 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.8l-5.3 2.9 1.1-6L3.4 9.5l6-.8z"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.6.5-1 1.2-1.1 2l-.1.7h-4.8l-.1-.7c-.1-.8-.5-1.5-1.1-2A6 6 0 0 1 12 3z"/>',
  radar: '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62a10 10 0 1 0 19.02-1.27"/><path d="M16.24 7.76a6 6 0 1 0-8.01 8.91"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  compare: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  play: '<path d="m7 4.5 11 7.5-11 7.5z"/>',
  pause: '<path d="M8.5 5v14M15.5 5v14"/>',
  walk: '<circle cx="13" cy="4.5" r="2"/><path d="M10.5 21l1.5-5.5L9.5 13l1-5 3 1.5 2.5 3M11.5 8 9 9.5l-.5 3M12 15.5l3 2 .5 3.5M13 12.5l2 1h3"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  "snow-line": '<path d="M3 18h18"/><path d="M5 18V8a3 3 0 0 1 6 0v10"/><path d="M13 18V8a3 3 0 0 1 6 0v10"/><path d="M12 3.5 13 2M12 3.5 11 2"/>',
  navigation: '<path d="m3 11 19-9-9 19-2-8-8-2z"/>',
  waves: '<path d="M2 8c2 0 2.5-1.5 5-1.5S9.5 8 12 8s2.5-1.5 5-1.5S19.5 8 22 8"/><path d="M2 13c2 0 2.5-1.5 5-1.5s2.5 1.5 5 1.5 2.5-1.5 5-1.5 2.5 1.5 5 1.5"/><path d="M2 18c2 0 2.5-1.5 5-1.5s2.5 1.5 5 1.5 2.5-1.5 5-1.5 2.5 1.5 5 1.5"/>',
  flower: '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C12 6 10 4.5 12 2.5c2 2 0 3.5 0 7.3zM14.2 12c3.8 0 5.3-2 7.3 0-2 2-3.5 0-7.3 0zM12 14.2c0 3.8 2 5.3 0 7.3-2-2 0-3.5 0-7.3zM9.8 12c-3.8 0-5.3 2-7.3 0 2-2 3.5 0 7.3 0z"/>',
  heart: '<path d="M19.5 12.6 12 20l-7.5-7.4a5 5 0 1 1 7.5-6.6 5 5 0 1 1 7.5 6.6z"/>',
  sprout: '<path d="M12 21.5v-8"/><path d="M12 13.5C12 10 9.6 7.5 5.5 7.5c0 4 2.4 6 6.5 6z"/><path d="M12 10.5c0-3.3 2.4-5.5 6-5.5 0 3.6-2.4 5.5-6 5.5z"/>',
  mic: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M8.5 21h7"/>',
  car: '<path d="M4 16.5 5.5 11a2 2 0 0 1 1.9-1.5h9.2a2 2 0 0 1 1.9 1.5L20 16.5"/><rect x="3" y="16.5" width="18" height="3.5" rx="1"/><path d="M6.5 20v1.5M17.5 20v1.5"/><path d="M6 18.2h.01M18 18.2h.01"/>',
  bug: '<path d="M12 6.5a3.5 3.5 0 0 1 3.5 3.5v4a3.5 3.5 0 0 1-7 0v-4A3.5 3.5 0 0 1 12 6.5z"/><path d="M12 6.5V3.5M9 7.5 6.5 5.5M15 7.5 17.5 5.5M5.5 11.5H3M21 11.5h-2.5M8.5 15.5 6 18M15.5 15.5 18 18"/>',
  flame: '<path d="M12 21.5c3.9 0 6.5-2.5 6.5-6 0-2.5-1.3-4.6-2.6-6.3-.4 1-1 1.8-1.9 2.3.2-2.5-.9-5.4-3.2-7-.3 2.3-1.2 3.6-2.3 4.9-1 1.2-1.9 2.5-2.2 4.3-.6-1-1-2-1.1-3.1-1 1.5-1.7 3.3-1.7 4.9 0 3.5 2.6 6 6.5 6z"/>',
  icicle: '<path d="M3 6h18"/><path d="m5 6 2 9 2-9"/><path d="m11 6 1.5 12L14 6"/><path d="m17 6 1 6 1-6"/>',
  dog: '<path d="M7 4 5 7l2 2v3a5 5 0 0 0 10 0V9l2-2-2-3-2 2H9L7 4z"/><path d="M9.5 10h.01M14.5 10h.01"/><path d="M12 15v1.5"/>',
  bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 9 9h5.5M12 17.5h6.5L15 9"/><path d="M9 9 8 7H6"/>',
  air: '<path d="M4 8h9a2.5 2.5 0 1 0-2.4-3.2"/><path d="M3 12h14a2.5 2.5 0 1 1-2.4 3.2"/><path d="M5 16h6a2 2 0 1 1-1.9 2.6"/>',
  ice: '<path d="M12 3v18"/><path d="M12 7l4 2.5M12 7 8 9.5"/><path d="M12 13l4 2.5M12 13l-4 2.5"/><path d="M3.5 12h17"/>',
  mushroom: '<path d="M4 12a8 8 0 0 1 16 0z"/><path d="M9.5 12 9 18a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2l-.5-6"/><path d="M8.5 8h.01M14 7h.01"/>',
  sprout: '<path d="M12 21v-8"/><path d="M12 13c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6z"/><path d="M12 11c0-3 2-5 5.5-5 0 3-2 5-5.5 5"/><path d="M7 21h10"/>',
  boot: '<path d="M7 3v9l-3 5v3h13a3 3 0 0 0-3-4l-3-3V3z"/><path d="M7 8h4"/>',
  baby: '<circle cx="7.5" cy="19" r="2"/><circle cx="16.5" cy="19" r="2"/><path d="M4.5 12H15a4.5 4.5 0 0 0-9-1.5H4.5z"/><path d="M15 12v3.5"/><path d="M15 15.5H9.5a2 2 0 0 0-2 1.8"/>',
};

function ico(name, cls) { return svg(ICONS[name] || ICONS.cloud, cls); }

/* проставить статические иконки в шапках карточек и плитках */
document.querySelectorAll("[data-ico]").forEach((el) => {
  el.innerHTML = svg(ICONS[el.dataset.ico] || "");
});

/* ---------- WMO-коды: описание + иконка день/ночь ---------- */
const WMO = {
  0:  ["Ясно", "sun", "moon"],
  1:  ["Преимущественно ясно", "sun", "moon"],
  2:  ["Переменная облачность", "cloudSun", "cloudMoon"],
  3:  ["Пасмурно", "cloud", "cloud"],
  45: ["Туман", "fog", "fog"],
  48: ["Изморозь", "fog", "fog"],
  51: ["Слабая морось", "drizzle", "drizzle"],
  53: ["Морось", "drizzle", "drizzle"],
  55: ["Сильная морось", "drizzle", "drizzle"],
  56: ["Ледяная морось", "sleet", "sleet"],
  57: ["Ледяная морось", "sleet", "sleet"],
  61: ["Небольшой дождь", "rain", "rain"],
  63: ["Дождь", "rain", "rain"],
  65: ["Сильный дождь", "rain", "rain"],
  66: ["Ледяной дождь", "sleet", "sleet"],
  67: ["Ледяной дождь", "sleet", "sleet"],
  71: ["Небольшой снег", "snow", "snow"],
  73: ["Снег", "snow", "snow"],
  75: ["Сильный снег", "snow", "snow"],
  77: ["Снежные зёрна", "snow", "snow"],
  80: ["Небольшой ливень", "showers", "showers"],
  81: ["Ливень", "showers", "showers"],
  82: ["Сильный ливень", "showers", "showers"],
  85: ["Снегопад", "snow", "snow"],
  86: ["Сильный снегопад", "snow", "snow"],
  95: ["Гроза", "thunder", "thunder"],
  96: ["Гроза с градом", "thunder", "thunder"],
  99: ["Сильная гроза с градом", "thunder", "thunder"],
};

function wmoInfo(code, isDay = true) {
  const e = WMO[code] || ["Неизвестно", "cloud", "cloud"];
  return { desc: e[0], icon: isDay ? e[1] : e[2] };
}

const WIND_DIR = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];
const UV_LEVELS = ["Низкий", "Низкий", "Умеренный", "Умеренный", "Умеренный", "Высокий", "Высокий", "Очень высокий", "Очень высокий", "Очень высокий", "Экстремальный"];

/* ---------- утилиты ---------- */
const round = Math.round;

function fmtTime(iso) { return iso.slice(11, 16); }

// русское множественное число: plural(3, "ночь", "ночи", "ночей")
function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

const DAYS = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const MONTHS = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

function dayLabel(dateStr) {
  const d = new Date(dateStr + "T12:00:00");
  const isToday = d.toDateString() === new Date().toDateString();
  return { name: isToday ? "Сегодня" : DAYS[d.getDay()], date: d.getDate() + " " + MONTHS[d.getMonth()] };
}

/* фон под погоду */
const THEMES = {
  clearDay:    { bg: "linear-gradient(180deg,#1a5fa8 0%,#2f86c9 55%,#69b3dd 100%)", b1: "#3d7fd0", b2: "#7fc3e8", b3: "#ffd166" },
  clearNight:  { bg: "linear-gradient(180deg,#080d22 0%,#111b3a 55%,#1c2a52 100%)", b1: "#2b3f8c", b2: "#4a5fc0", b3: "#8a7bd8" },
  cloudy:      { bg: "linear-gradient(180deg,#2a3a4d 0%,#41566c 55%,#5d7488 100%)", b1: "#54708c", b2: "#7d93a8", b3: "#4a6a85" },
  rain:        { bg: "linear-gradient(180deg,#1c2836 0%,#2e4256 55%,#41586e 100%)", b1: "#3a5a78", b2: "#2d5f8a", b3: "#3f7ba6" },
  snow:        { bg: "linear-gradient(180deg,#3a4d63 0%,#587289 55%,#7d97ac 100%)", b1: "#6e8aa3", b2: "#9db4c7", b3: "#c3d6e4" },
  thunder:     { bg: "linear-gradient(180deg,#141326 0%,#262345 55%,#3a3560 100%)", b1: "#3d3670", b2: "#574b96", b3: "#8a7bd8" },
};

function themeFor(code, isDay) {
  if (!isDay) return THEMES.clearNight;
  if ([0, 1].includes(code)) return THEMES.clearDay;
  if ([2, 3, 45, 48].includes(code)) return THEMES.cloudy;
  if ([71, 73, 75, 77, 85, 86].includes(code)) return THEMES.snow;
  if ([95, 96, 99].includes(code)) return THEMES.thunder;
  return THEMES.rain;
}

function setTheme(code, isDay) {
  const t = themeFor(code, isDay);
  document.querySelector(".bg").style.background = t.bg;
  const rs = document.documentElement.style;
  rs.setProperty("--blob1", t.b1);
  rs.setProperty("--blob2", t.b2);
  rs.setProperty("--blob3", t.b3);
}

/* ---------- API ---------- */
async function fetchJson(url, timeout = 12000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function geocode(name) {
  const url = GEO_URL + "?name=" + encodeURIComponent(name) + "&count=6&language=ru&format=json";
  const data = await fetchJson(url);
  return data.results || [];
}

async function loadWeather(place, retried = false) {
  showLoader();
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,relative_humidity_2m,dew_point_2m,surface_pressure,uv_index,cloud_cover,precipitation",
    minutely_15: "precipitation",
    past_minutely_15: "4",
    hourly: "temperature_2m,apparent_temperature,weather_code,precipitation_probability,precipitation,relative_humidity_2m,wind_speed_10m,wind_direction_10m,visibility,is_day,uv_index,uv_index_clear_sky,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,snow_height,snowfall,surface_pressure,cape,freezing_level_height,soil_temperature_0_to_7cm,soil_moisture_0_to_7cm,wind_speed_80m,dew_point_2m,shortwave_radiation,direct_radiation,diffuse_radiation",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,sunshine_duration,daylight_duration,wind_speed_10m_max,wind_gusts_10m_max,precipitation_sum,precipitation_probability_max,uv_index_max,et0_fao_evapotranspiration,snowfall_sum",
    timezone: "auto",
    past_days: "1",
    forecast_days: "16",
  });
  try {
    const data = await fetchJson(FORECAST_URL + "?" + params);
    lastQuery = place;
    state.lastPlace = place;
    localStorage.setItem("weather.place", JSON.stringify(place));
    render(data, place);
    // кэш для офлайн-режима: показываем последнюю погоду, если сеть пропала
    try { localStorage.setItem("weather.cache", JSON.stringify({ place, at: Date.now(), data })); } catch { /* ignore */ }
    // качество воздуха, архив, неделя осадков, пыльца, вода и радар — вторым эшелоном
    loadAqi(place);
    loadYear(place);
    loadClimate(place);
    loadAccuracy(place);
    loadRain7(place);
    loadPollen(place);
    loadMarine(place);
    loadFavs();
    loadFavWeek();
    loadWeekNorm(place);
    loadMonth30(place);
    loadSnow30(place);
    loadFireIndex(place);
    loadIce(place);
    loadWeekVsLast(place);
    loadGdd(place);
    loadAccuracyWeek(place);
    loadSeasonal(place);
    loadCityTwin(place, data.current && data.current.temperature_2m);
    loadDryStreak(place);
    loadLightning(place);
    Radar.load(place, data.utc_offset_seconds || 0);
  } catch (e) {
    console.error(e);
    if (!retried) {
      // один автоповтор при сбое сети
      await new Promise((r) => setTimeout(r, 1200));
      return loadWeather(place, true);
    }
    // офлайн: показываем последний удачный ответ для этого же города
    try {
      const c = JSON.parse(localStorage.getItem("weather.cache"));
      if (c && c.data && c.place && c.place.name === place.name &&
          Math.abs(c.place.latitude - place.latitude) < 0.05) {
        render(c.data, place);
        els.updated.textContent = "офлайн · данные от " +
          new Date(c.at).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
        return;
      }
    } catch { /* ignore */ }
    showError("Не удалось загрузить погоду. Проверьте соединение.");
  }
}

/* ---------- состояния ---------- */
function showLoader() {
  els.loader.hidden = false;
  els.error.hidden = true;
}

function showError(text) {
  els.loader.hidden = true;
  els.error.hidden = false;
  els.errorText.textContent = text;
}

/* ---------- рендер ---------- */
function render(data, place) {
  const cur = data.current;
  const isDay = cur.is_day === 1;
  const info = wmoInfo(cur.weather_code, isDay);
  const daily = data.daily;
  const T = 1; // индекс «сегодня»: past_days=1 → [0] — вчера

  els.placeName.textContent = place.name;
  els.currentDesc.textContent = info.desc;
  els.hlMax.textContent = "Макс " + round(uT(daily.temperature_2m_max[T])) + "°";
  els.hlMin.textContent = "Мин " + round(uT(daily.temperature_2m_min[T])) + "°";

  // сравнение со вчера
  const diff = round(uT(daily.temperature_2m_max[T]) - uT(daily.temperature_2m_max[0]));
  let cmpHtml = diff === 0 ? "Как вчера"
    : "На <b class=\"" + (diff > 0 ? "warm" : "cold") + "\">" + (diff > 0 ? "+" : "−") + Math.abs(diff) + "°</b> " +
      (diff > 0 ? "теплее" : "холоднее") + ", чем вчера";
  const visIdx0 = Math.max(data.hourly.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  // тренд на ближайшие 3 часа
  if (data.hourly.temperature_2m[visIdx0 + 3] != null) {
    const dt3 = round(uT(data.hourly.temperature_2m[visIdx0 + 3]) - uT(cur.temperature_2m));
    if (dt3 !== 0) cmpHtml += '<div>' + (dt3 > 0 ? "Потеплеет" : "Похолодает") +
      " на <b class=\"" + (dt3 > 0 ? "warm" : "cold") + "\">" + Math.abs(dt3) + "°</b> за 3 часа</div>";
  }
  // вчера в это же время
  if (visIdx0 >= 24 && data.hourly.temperature_2m[visIdx0 - 24] != null) {
    const dy = round(uT(data.hourly.temperature_2m[visIdx0 - 24]) - uT(cur.temperature_2m));
    if (dy !== 0) cmpHtml += '<div>Вчера в это время было на <b class="' + (dy > 0 ? "warm" : "cold") + '">' +
      Math.abs(dy) + "°</b> " + (dy > 0 ? "теплее" : "холоднее") + "</div>";
  }
  // сколько будет к 18:00 — частый вопрос про дорогу домой
  if (new Date(cur.time).getHours() < 17) {
    const eIdx = data.hourly.time.findIndex((t) => t.slice(0, 13) === daily.time[1] + "T18");
    if (eIdx > 0 && data.hourly.temperature_2m[eIdx] != null) {
      cmpHtml += "<div>К 18:00 ожидается <b>" + round(uT(data.hourly.temperature_2m[eIdx])) + "°</b></div>";
    }
  }
  // завтра: день ±N° к сегодня
  if (daily.temperature_2m_max[2] != null && daily.temperature_2m_max[1] != null) {
    const dTom = round(uT(daily.temperature_2m_max[2]) - uT(daily.temperature_2m_max[1]));
    if (Math.abs(dTom) >= 2) {
      cmpHtml += "<div>Завтра на <b>" + (dTom > 0 ? "+" : "−") + Math.abs(dTom) + "°</b> " +
        (dTom > 0 ? "теплее" : "холоднее") + " — до " + round(uT(daily.temperature_2m_max[2])) + "°</div>";
    }
  }
  els.heroCmp.innerHTML = cmpHtml;

  // hero-иконка-сцена: объёмная (слои с глубиной), солнце медленно вращает лучи
  els.heroIconInner.className = "hi " + (info.icon === "sun" ? "spin" : "float");
  els.heroIconInner.innerHTML = icon3d(info.icon);

  // кинетический счётчик температуры
  animateTemp(els.currentTemp, round(uT(cur.temperature_2m)));

  // перезапуск каскадного появления hero
  if (!animOff()) {
    [...els.scene.children].forEach((c) => (c.style.animation = "none"));
    void els.scene.offsetWidth;
    [...els.scene.children].forEach((c) => (c.style.animation = ""));
  }

  // плитки
  const visIdx = Math.max(data.hourly.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  $("t-feels").textContent = round(uT(cur.apparent_temperature)) + "°";
  const wb = wetBulb(cur.temperature_2m, cur.relative_humidity_2m);
  $("t-feels-sub").textContent = wb != null
    ? "Мокрая температура " + round(uT(wb)) + "°"
    : "С учётом ветра и влажности";
  // на солнце теплее: солнечный нагрев при ясном небе (грубо 2–6° по УФ)
  if (isDay && cur.cloud_cover < 30 && cur.uv_index >= 1) {
    const gain = Math.min(6, Math.round(2 + cur.uv_index * 0.8));
    $("t-feels-sub").textContent += " · на солнце ~" + round(uT(cur.apparent_temperature) + gain * (state.units.t === "f" ? 1.8 : 1)) + "°";
  }
  $("t-wind").textContent = round(uW(cur.wind_speed_10m)) + W_UNIT();
  let windSub = WIND_DIR[Math.round(cur.wind_direction_10m / 45) % 8] +
    ", порывы до " + round(uW(cur.wind_gusts_10m)) + W_UNIT();
  // ветер на высоте 80 м — для велосипедистов и дронов
  const w80 = data.hourly.wind_speed_80m && data.hourly.wind_speed_80m[visIdx];
  if (w80 != null && Math.abs(w80 - cur.wind_speed_10m) > 2) {
    windSub += " · на 80 м " + round(uW(w80)) + W_UNIT();
  }
  $("t-wind-sub").textContent = windSub;
  renderWindArrow(cur.wind_direction_10m);
  // жёсткость погоды (ветро-холодовой индекс): t° + 2·v(м/с), meaningful при холоде
  if (cur.temperature_2m <= 8) {
    const harsh = Math.round(Math.abs(cur.temperature_2m) + 2 * cur.wind_speed_10m);
    const hardWord = harsh < 10 ? "мягко" : harsh < 20 ? "прохладно" : harsh < 30 ? "жёстко" : "очень жёстко";
    windSub += " · жёсткость " + harsh + " б. (" + hardWord + ")";
    $("t-wind-sub").textContent = windSub;
  }
  $("t-humidity").textContent = cur.relative_humidity_2m + "%";
  $("t-humidity-sub").textContent = "Точка росы " + round(uT(cur.dew_point_2m)) + "° · " + dewComfort(cur.dew_point_2m);
  // плотность воздуха: ρ = (pd/(Rd·T) + pv/(Rv·T)), Rd=287.05, Rv=461.5
  if (cur.surface_pressure != null && cur.temperature_2m != null) {
    const tk = cur.temperature_2m + 273.15;
    const pv = (cur.relative_humidity_2m / 100) * 611.2 * Math.exp(17.62 * cur.temperature_2m / (243.12 + cur.temperature_2m));
    const rho = (cur.surface_pressure * 100 - pv) / (287.05 * tk) + pv / (461.5 * tk);
    const pct = Math.round((rho / 1.225) * 100);
    els.tAir.textContent = rho.toFixed(2);
    els.tAirSub.textContent = pct < 108 ? "кг/м³ · " + pct + "% нормы" +
      (rho < 1.15 ? " · кислорода меньше, жарко или высоко" : rho > 1.27 ? " · воздух плотный, бодрит" : "") :
      "кг/м³";
    els.tileAir.hidden = false;
  } else {
    els.tileAir.hidden = true;
  }
  $("t-pressure").textContent = round(uP(cur.surface_pressure)) + P_UNIT();
  renderPressureTrend(data, visIdx);
  const uv = cur.uv_index;
  $("t-uv").textContent = uv == null ? "—" : round(uv);
  // пик УФ сегодня
  let uvPeak = "";
  if (data.hourly.uv_index) {
    const todayKey = cur.time.slice(0, 10);
    let bestUv = -1, bestI = -1;
    for (let i = visIdx; i < data.hourly.time.length && data.hourly.time[i].slice(0, 10) === todayKey; i++) {
      const v = data.hourly.uv_index[i];
      if (v != null && v > bestUv) { bestUv = v; bestI = i; }
    }
    if (bestI >= 0 && bestUv >= 3) uvPeak = " · пик " + fmtTime(data.hourly.time[bestI]);
  }
  $("t-uv-sub").textContent = UV_LEVELS[Math.min(round(uv || 0), 10)] + " — " +
    (uv < 3 ? "защита не нужна" : uv < 6 ? "нужна защита" : "избегайте солнца") +
    (uv >= 3 ? " · ожог ~" + burnMinutes(uv) + " мин" : "") + uvPeak;
  // УФ при чистом небе — если облака режут индекс заметно
  const uvClear = data.hourly.uv_index_clear_sky && data.hourly.uv_index_clear_sky[visIdx];
  if (uvClear != null && uvClear - (uv || 0) >= 0.5) {
    $("t-uv-sub").textContent += " · при чистом небе " + round(uvClear);
  }
  // плитка «Солнце · панели»: коротковолновая радиация сейчас + энергия за день
  const radNow = data.hourly.shortwave_radiation ? data.hourly.shortwave_radiation[visIdx] : null;
  if (radNow != null && radNow > 10) {
    const todayKey = cur.time.slice(0, 10);
    let kwh = 0;
    for (let i = 0; i < data.hourly.time.length; i++) {
      if (data.hourly.time[i].slice(0, 10) === todayKey && data.hourly.shortwave_radiation[i] != null) {
        kwh += data.hourly.shortwave_radiation[i];
      }
    }
    kwh = Math.round(kwh / 100) / 10; // Вт/м²·ч → кВт·ч/м²
    els.tRad.textContent = round(radNow) + " Вт/м²";
    els.tRadSub.textContent = "за день ≈ " + kwh + " кВт·ч/м²" +
      (kwh >= 3 ? " · с панели 1 м² ≈ " + Math.round(kwh * 0.2 * 1000) + " Вт·ч" : "");
    els.tileRad.hidden = false;
  } else {
    els.tileRad.hidden = true;
  }
  const vis = data.hourly.visibility[visIdx];
  $("t-vis").textContent = vis == null ? "—" : vis >= 1000 ? round(vis / 1000) + " км" : round(vis) + " м";
  let visSub = vis == null ? "" :
    vis >= 10000 ? "Отличная" : vis >= 4000 ? "Хорошая" : vis >= 1000 ? "Средняя" : "Ограниченная";
  // нижняя кромка облаков: LCL ≈ 125 × (T − точка росы)
  if (cur.temperature_2m != null && cur.dew_point_2m != null) {
    const lcl = Math.max(0, Math.round(125 * (cur.temperature_2m - cur.dew_point_2m) / 10) * 10);
    visSub += (visSub ? " · " : "") + "облака от " + lcl + " м";
  }
  $("t-vis-sub").textContent = visSub;
  $("t-cloud").textContent = cur.cloud_cover + "%";
  let cloudSub = cur.cloud_cover < 25 ? "Ясно" :
    cur.cloud_cover < 60 ? "Переменная" : cur.cloud_cover < 90 ? "Облачно" : "Пасмурно";
  // ярусы облачности: низкая / средняя / высокая
  const hsC = data.hourly;
  if (hsC.cloud_cover_low && hsC.cloud_cover_low[visIdx] != null) {
    cloudSub += " · Н " + round(hsC.cloud_cover_low[visIdx]) + " / С " + round(hsC.cloud_cover_mid[visIdx]) +
      " / В " + round(hsC.cloud_cover_high[visIdx]);
  }
  $("t-cloud-sub").textContent = cloudSub;
  const frz = data.hourly.freezing_level_height && data.hourly.freezing_level_height[visIdx];
  if (frz == null) { $("t-frz").textContent = "—"; $("t-frz-sub").textContent = ""; }
  else if (frz <= 0) { $("t-frz").textContent = "0 м"; $("t-frz-sub").textContent = "Мороз до земли — снег"; }
  else {
    $("t-frz").textContent = round(frz / 10) * 10 + " м";
    $("t-frz-sub").textContent = frz < 300 ? "Нулевая изотерма у земли" : "Выше — снег, ниже — дождь";
  }
  const capes = data.hourly.cape ? data.hourly.cape.slice(visIdx, visIdx + 12).filter((v) => v != null) : [];
  const capeMax = capes.length ? Math.max(...capes) : null;
  $("t-cape").textContent = capeMax == null ? "—" : round(capeMax);
  let capeSub = capeMax == null ? "" :
    capeMax < 300 ? "Грозовой потенциал отсутствует" :
    capeMax < 1000 ? "Слабая конвекция" :
    capeMax < 2500 ? "Возможны грозовые ячейки" : "Высокий риск гроз";
  // конвекция нарастает: CAPE уже заметен и давление падает
  if (capeMax >= 300 && hsC.surface_pressure && hsC.surface_pressure[visIdx + 6] != null &&
      hsC.surface_pressure[visIdx + 6] - hsC.surface_pressure[visIdx] <= -1.5) {
    capeSub += " · конвекция нарастает к вечеру";
  }
  // потенциал молний (DWD ICON, lightning_potential, загружается отдельно)
  if (state.lightningMax != null && capeMax != null) {
    capeSub += state.lightningMax >= 50 ? " · молнии частыми" :
      state.lightningMax >= 10 ? " · молнии вероятны" :
      state.lightningMax > 0 ? " · единичные молнии возможны" : "";
  }
  $("t-cape-sub").textContent = capeSub;
  // плитка «Снег»: высота покрова (API отдаёт метры → см) + свежий снег за сутки (см)
  const snowCm = data.hourly.snow_height && data.hourly.snow_height[visIdx] != null
    ? data.hourly.snow_height[visIdx] * 100 : null;
  const fresh = data.hourly.snowfall ? data.hourly.snowfall.slice(visIdx, visIdx + 24).filter((v) => v != null) : [];
  const freshSum = fresh.length ? fresh.reduce((a, v) => a + v, 0) : 0;
  const tileSnow = $("tile-snow");
  if (snowCm != null && (snowCm >= 0.5 || freshSum > 0.1)) {
    $("t-snow").textContent = snowCm >= 0.5 ? (round(snowCm * 10) / 10) + " см" : "следы";
    $("t-snow-sub").textContent = freshSum > 0.1 ? "выпало " + (round(freshSum * 10) / 10) + " см за сутки" : "высота покрова";
    // сколько воды в свежем снеге: свежий снег ~10:1, 1 см ≈ 1 мм (л/м²) осадков
    if (freshSum > 0.5) {
      $("t-snow-sub").textContent += " · это ~" + Math.round(freshSum / 10 * 10) / 10 + " л/м² воды";
    }
    // липкий снег: около нуля и идёт — лепится, налипает на провода и лопаты
    if (freshSum > 0.1 && cur.temperature_2m >= -2 && cur.temperature_2m <= 2) {
      $("t-snow-sub").textContent += " · снег липкий — налипает на всё";
    }
    tileSnow.hidden = false;
  } else {
    tileSnow.hidden = true;
  }
  // плитка «Грунт»: температура почвы на глубине 7 см + влажность (для дачников)
  const soilT = data.hourly.soil_temperature_0_to_7cm ? data.hourly.soil_temperature_0_to_7cm[visIdx] : null;
  const soilM = data.hourly.soil_moisture_0_to_7cm ? data.hourly.soil_moisture_0_to_7cm[visIdx] : null;
  if (soilT != null) {
    $("t-soil").textContent = round(uT(soilT)) + "°";
    let soilSub = soilT <= 5 ? "биологический покой — рост остановлен"
      : soilT <= 10 ? "холодно для большинства культур"
      : soilT >= 25 ? "тепло — активно поливать" : "комфортно для корней";
    if (soilM != null) {
      soilSub += " · влажность " + Math.round(soilM * 100) + "% (" +
        (soilM < 0.2 ? "сухо, полить" : soilM < 0.45 ? "норма" : "сыро") + ")";
    }
    $("t-soil-sub").textContent = soilSub;
    $("tile-soil").hidden = false;
  } else {
    $("tile-soil").hidden = true;
  }
  RainNotify.check(data);
  renderDrying(data, visIdx);
  renderWindrose(data, visIdx);

  setTheme(cur.weather_code, isDay);
  state.lastData = data;
  renderHourly(data.hourly, cur.time.slice(0, 13), state.hourCount);
  renderDaily(daily, T, state.dayCount);
  renderSun(daily, cur.time, T);
  renderSunQuality(data, T, visIdx);
  renderSunExtra(data, T);
  renderMoon();
  renderNowcast(data.minutely_15, cur.time);
  renderRainbow(data.minutely_15, isDay);
  renderTips(data);
  renderWalk(data);
  renderHealth(data);
  renderRecords(data);
  renderWeekTrend(data);
  renderWeekend(data);
  renderUmbrellaVerdict(data);
  Diary.record(data);
  renderDiary();
  renderStars(data, T);
  renderDayparts(data);
  renderVent(data);
  renderWinter(data);
  renderIcicle(data);
  renderDog(data);
  renderWardrobe(data);
  renderMushroom(data);
  renderDacha(data);
  renderTrendExtras(data);
  renderDayPulse(data);
  updateTabMeta(data);
  // автараскрытие радара при осадках — один раз за загрузку страницы
  if (!state.radarAutoOpened && els.cardRadar && data.current &&
      (data.current.precipitation || 0) > 0.05) {
    state.radarAutoOpened = true;
    els.cardRadar.classList.remove("collapsed");
    els.cardRadar.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  renderWarmCountdown(data);
  renderFish(data);
  renderEvents(data);
  loadYearCurve(place);
  loadNearby(place);
  renderSpark($("spark-hum"), data.hourly.relative_humidity_2m.slice(visIdx, visIdx + 48));
  renderSpark($("spark-press"), data.hourly.surface_pressure.slice(visIdx, visIdx + 48));
    FX.start(weatherFxKind(cur.weather_code, isDay));
  // частицы ветра на радаре — по текущему ветру
  if (Radar.windStart && data.current && !els.cardRadar.hidden &&
      !els.cardRadar.classList.contains("collapsed")) {
    Radar.windStart(data.current.wind_direction_10m || 0, data.current.wind_speed_10m || 0);
  } else if (Radar.windStop) {
    Radar.windStop();
  }
  Lightning.set([95, 96, 99].includes(cur.weather_code));

  els.updated.textContent = fmtTime(cur.time);
  maybeBriefing();
  updateFavBtn();
  els.loader.hidden = true;
  els.error.hidden = true;
  // карточки со своей логикой скрытия (снег-30, звёзды, dayparts, клёв, события,
  // год температур, проветривание, зима, сосульки, собака) не трогаем — они ставят hidden сами
  [els.weather, els.cardHourly, els.tiles, els.cardRadar, els.cardAqi, els.cardSun, els.cardTips,
   els.cardWalk, els.cardYear, els.cardRain7, els.cardNowcast, els.cardDaily, els.cardCompare,
   els.cardWindrose, els.cardHealth, els.cardWeekTrend, els.cardWeekend, els.cardMonth30,
   els.footer]
    .forEach((el) => (el.hidden = false));
  // карточка прогулки показывается, только если нашлось окно
  els.cardWalk.hidden = !els.walkRes.dataset.ok;
  // применить пользовательское скрытие карточек (поверх unhide)
  applyHideCards();
}

function renderHourly(hourly, curHourLocal, count = 24) {
  let start = hourly.time.findIndex((t) => t.slice(0, 13) >= curHourLocal);
  if (start < 0) start = 0;
  const n = Math.min(count, hourly.time.length - start);
  if (n < 2) return;
  // кнопка «Сейчас» видна, пока график смещён тапом по часу
  if (els.nowBtn) els.nowBtn.hidden = state.hourStart == null;

  const STEP = 44, H = 150;
  const W = n * STEP;

  const temps = [], pops = [];
  const tSrc = state.hmode === "feels" ? hourly.apparent_temperature : hourly.temperature_2m;
  for (let i = 0; i < n; i++) {
    temps.push(tSrc[start + i]);
    pops.push(hourly.precipitation_probability[start + i] || 0);
  }
  const mn = Math.min(...temps), mx = Math.max(...temps);
  const span = Math.max(mx - mn, 1);
  // текстовое описание графика для скринридеров
  const hourBox = document.getElementById("hourly");
  if (hourBox) {
    hourBox.setAttribute("role", "img");
    hourBox.setAttribute("aria-label", "Почасовой прогноз: от " + round(uT(mn)) + " до " + round(uT(mx)) + " градусов за " + n + " часов");
  }

  const pts = temps.map((t, i) => ({
    x: i * STEP + STEP / 2,
    y: 96 - ((t - mn) / span) * 32, // кривая в полосе 64..96
    t: t,
  }));

  // сглаживание Catmull-Rom -> Безье
  let d = "M " + pts[0].x + " " + pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    d += " C " + (p1.x + (p2.x - p0.x) / 6) + " " + (p1.y + (p2.y - p0.y) / 6) +
         ", " + (p2.x - (p3.x - p1.x) / 6) + " " + (p2.y - (p3.y - p1.y) / 6) +
         ", " + p2.x + " " + p2.y;
  }
  const area = d + " L " + pts[pts.length - 1].x + " 118 L " + pts[0].x + " 118 Z";

  let svgStr =
    '<svg class="curve" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">' +
    "<defs>" +
    '<linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="rgba(255,255,255,0.28)"/>' +
    '<stop offset="1" stop-color="rgba(255,255,255,0)"/>' +
    "</linearGradient>" +
    "</defs>" +
    '<path d="' + area + '" fill="url(#areaGrad)"/>' +
    '<path d="' + d + '" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="2" stroke-linecap="round"/>';

  for (let i = 0; i < n; i++) {
    const x = pts[i].x;
    // столбик вероятности осадков
    if (pops[i] > 20) {
      const bh = (pops[i] / 100) * 16;
      svgStr += '<rect x="' + (x - 3) + '" y="' + (118 - bh) + '" width="6" height="' + bh + '" rx="2.5" fill="#6fc3ff" opacity="0.85"/>';
    }
    // температура — через час
    if (i % 2 === 0) {
      svgStr += '<text x="' + x + '" y="' + (pts[i].y - 9) + '" text-anchor="middle" font-size="12" font-weight="600" fill="rgba(255,255,255,0.92)">' + round(uT(pts[i].t)) + "°</text>";
    }
    // иконка и время — каждые 3 часа
    if (i % 3 === 0) {
      const hIco = wmoInfo(hourly.weather_code[start + i], hourly.is_day[start + i] === 1);
      svgStr += '<svg x="' + (x - 9) + '" y="10" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + ICONS[hIco.icon] + "</svg>";
      svgStr += '<text x="' + x + '" y="141" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,0.55)">' +
        (i === 0 ? "сейчас" : fmtTime(hourly.time[start + i])) + "</text>";
    }
  }

  // пульсирующий маркер текущего часа
  svgStr +=
    '<circle class="pulse-ring" cx="' + pts[0].x + '" cy="' + pts[0].y + '" r="7" fill="none" stroke="#ffd166" stroke-width="1.5"/>' +
    '<circle cx="' + pts[0].x + '" cy="' + pts[0].y + '" r="3.5" fill="#ffd166"/>';

  els.hourly.innerHTML = svgStr + "</svg>";

  // метаданные часа для тапа по кривой
  state.hourMeta = [];
  for (let i = 0; i < n; i++) {
    state.hourMeta.push({
      time: hourly.time[start + i],
      code: hourly.weather_code[start + i],
      isDay: hourly.is_day[start + i] === 1,
      t: hourly.temperature_2m[start + i],
      feels: hourly.apparent_temperature[start + i],
      hum: hourly.relative_humidity_2m[start + i],
      wind: hourly.wind_speed_10m[start + i],
      pop: pops[i],
      pr: hourly.precipitation[start + i],
    });
  }
  state.hourStart = start;
}

/* детали часа по тапу на кривую */
els.hourly.addEventListener("click", (e) => {
  const curve = els.hourly.querySelector("svg.curve");
  if (!curve || !state.hourMeta.length) return;
  const rect = curve.getBoundingClientRect();
  const idx = Math.round((e.clientX - rect.left - 22) / 44);
  if (idx < 0 || idx >= state.hourMeta.length) return;
  if (String(idx) === els.hourDetail.dataset.idx) { els.hourDetail.hidden = true; delete els.hourDetail.dataset.idx; return; }
  const m = state.hourMeta[idx];
  const inf = wmoInfo(m.code, m.isDay);
  els.hourDetail.dataset.idx = idx;
  els.hourDetail.innerHTML =
    '<span class="hd-time">' + (idx === 0 ? "Сейчас" : fmtTime(m.time)) + "</span>" +
    '<span class="hd-desc">' + inf.desc + "</span>" +
    '<span class="hd-item"><b>' + round(uT(m.t)) + "°</b></span>" +
    '<span class="hd-item">Ощущается <b>' + round(uT(m.feels)) + "°</b></span>" +
    '<span class="hd-item">Ветер <b>' + round(uW(m.wind)) + W_UNIT() + "</b></span>" +
    '<span class="hd-item">Влажность <b>' + m.hum + "%</b></span>" +
    '<span class="hd-item">Осадки <b>' + m.pop + "%" + (m.pr > 0 ? " · " + m.pr + " мм" : "") + "</b></span>";
  els.hourDetail.hidden = false;
});

/* переключатель 24/48 ч */
els.hourSeg.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const h = Number(btn.dataset.h);
  if (h === state.hourCount) return;
  state.hourCount = h;
  [...els.hourSeg.children].forEach((b) => b.classList.toggle("on", b === btn));
  try { localStorage.setItem("weather.view", JSON.stringify({ h: state.hourCount, d: state.dayCount })); } catch { /* ignore */ }
  els.hourDetail.hidden = true;
  delete els.hourDetail.dataset.idx;
  if (state.lastData) {
    renderHourly(state.lastData.hourly, state.lastData.current.time.slice(0, 13), state.hourCount);
  }
});

/* переключатель кривой почасового: температура ↔ ощущается */
function applyHmode() {
  els.hmodeBtn.textContent = state.hmode === "feels" ? "Ощущ." : "Т°";
  els.hmodeBtn.classList.toggle("on", state.hmode === "feels");
}
els.hmodeBtn.addEventListener("click", () => {
  state.hmode = state.hmode === "feels" ? "t" : "feels";
  localStorage.setItem("weather.hmode", state.hmode);
  applyHmode();
  buzz();
  els.hourDetail.hidden = true;
  delete els.hourDetail.dataset.idx;
  if (state.lastData) {
    renderHourly(state.lastData.hourly, state.lastData.current.time.slice(0, 13), state.hourCount);
  }
});
applyHmode();

/* переключатель 7/16 дней */
els.daySeg.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const d = Number(btn.dataset.d);
  if (d === state.dayCount) return;
  state.dayCount = d;
  [...els.daySeg.children].forEach((b) => b.classList.toggle("on", b === btn));
  try { localStorage.setItem("weather.view", JSON.stringify({ h: state.hourCount, d: state.dayCount })); } catch { /* ignore */ }
  if (state.lastData) {
    renderDaily(state.lastData.daily, 1, state.dayCount);
    renderWeekTrend(state.lastData); // тренд недели следует за 7/16
  }
});

/* объёмная иконка: стопка слоёв SVG на разной глубине translateZ */
function icon3d(name) {
  const path = ICONS[name] || ICONS.cloud;
  const N = 5;
  let s = '<div class="hi-glow"></div>';
  for (let k = N; k >= 1; k--) {
    s += '<div class="hi-layer" style="transform:translateZ(' + (-k * 4) + 'px)">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="rgba(150,175,225,' + (0.34 - k * 0.05).toFixed(2) + ')" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg></div>";
  }
  s += '<div class="hi-layer" style="transform:translateZ(1px)">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="#f5f7fa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 6px 14px rgba(0,0,0,0.35))">' + path + "</svg></div>";
  return s;
}

/* кинетический одометр: цифры прокручиваются колонками */
function animateTemp(el, target) {
  if (animOff()) { el.textContent = target; return; }
  const str = String(target);
  el.innerHTML = "";
  [...str].forEach((ch, i) => {
    if (ch === "-") {
      const st = document.createElement("span");
      st.className = "od-static";
      st.textContent = "−";
      el.appendChild(st);
      return;
    }
    const col = document.createElement("span");
    col.className = "od";
    const roll = document.createElement("span");
    roll.className = "od-roll";
    for (let d = 0; d <= 9; d++) {
      const digit = document.createElement("span");
      digit.className = "od-d";
      digit.textContent = d;
      roll.appendChild(digit);
    }
    col.appendChild(roll);
    el.appendChild(col);
    roll.style.transitionDelay = (i * 0.07) + "s";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      // шаг = высота цифры 1.05em (см. .od-d), иначе окно съезжает на полцифры
      roll.style.transform = "translateY(-" + (Number(ch) * 1.05).toFixed(2) + "em)";
    }));
  });
}

/* вспышки молний при грозе */
const Lightning = (() => {
  let timer = null;
  function flash() {
    const f = $("flash");
    f.classList.remove("boom");
    void f.offsetWidth;
    f.classList.add("boom");
  }
  return {
    set(on) {
      if (on && !timer) {
        (function loop() { flash(); timer = setTimeout(loop, 3500 + Math.random() * 6000); })();
      } else if (!on && timer) {
        clearTimeout(timer);
        timer = null;
        $("flash").classList.remove("boom");
      }
    },
  };
})();

/* параллакс: hero уезжает и тает при скролле */
(function parallax() {
  if (animOff()) return;
  let pend = false;
  els.scroll.addEventListener("scroll", () => {
    if (pend) return;
    pend = true;
    requestAnimationFrame(() => {
      pend = false;
      const y = els.scroll.scrollTop;
      const k = Math.min(y / 420, 1);
      els.weather.style.transform = "translateY(" + y * 0.35 + "px) scale(" + (1 - k * 0.12) + ")";
      els.weather.style.opacity = String(1 - k * 0.75);
    });
  }, { passive: true });
})();

/* топбар: при скролле появляется плотная подложка, иначе контент просвечивает */
(function topbarSolid() {
  const tb = document.querySelector(".topbar");
  if (!tb) return;
  let pend = false;
  els.scroll.addEventListener("scroll", () => {
    if (pend) return;
    pend = true;
    requestAnimationFrame(() => {
      pend = false;
      tb.classList.toggle("solid", els.scroll.scrollTop > 24);
    });
  }, { passive: true });
})();

/* ---------- 3D-сцена: hero наклоняется за курсором или гироскопом ---------- */
(function tilt3d() {
  if (animOff()) return;
  const MAXX = 7, MAXY = 9;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

  function loop() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    els.scene.style.transform = "rotateX(" + cx.toFixed(2) + "deg) rotateY(" + cy.toFixed(2) + "deg)";
    if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) raf = requestAnimationFrame(loop);
    else raf = null;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }

  // мышь на десктопе
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      tx = -(e.clientY / window.innerHeight - 0.5) * MAXX * 2;
      ty = (e.clientX / window.innerWidth - 0.5) * MAXY * 2;
      kick();
    });
  }

  // гироскоп на телефоне (iOS 13+ требует разрешение по тапу)
  function onOrient(e) {
    if (e.gamma == null || e.beta == null) return;
    tx = Math.max(-1, Math.min(1, (e.beta - 45) / 40)) * MAXX;
    ty = Math.max(-1, Math.min(1, e.gamma / 30)) * MAXY;
    kick();
  }
  function enableGyro() { window.addEventListener("deviceorientation", onOrient); }
  if (typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function") {
    document.addEventListener("touchend", function ask() {
      document.removeEventListener("touchend", ask);
      DeviceOrientationEvent.requestPermission()
        .then((r) => { if (r === "granted") enableGyro(); })
        .catch(() => {});
    });
  } else if ("DeviceOrientationEvent" in window) {
    enableGyro();
  }
})();

/* ---------- 3D-наклон плиток с бегающим бликом (десктоп) ---------- */
(function tileTilt() {
  if (animOff() || !window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("pointerenter", () => { tile.style.animation = "none"; });
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tile.style.transform = "rotateX(" + (-ny * 8).toFixed(2) + "deg) rotateY(" + (nx * 8).toFixed(2) + "deg)";
      tile.style.setProperty("--mx", ((nx + 0.5) * 100).toFixed(1) + "%");
      tile.style.setProperty("--my", ((ny + 0.5) * 100).toFixed(1) + "%");
      tile.classList.add("hl");
    });
    tile.addEventListener("pointerleave", () => {
      tile.style.transform = "";
      tile.classList.remove("hl");
    });
  });
})();

function renderDaily(daily, startIdx = 0, count = 7) {
  const idxs = [];
  for (let i = startIdx; i < Math.min(daily.time.length, startIdx + count); i++) idxs.push(i);
  const min = Math.min(...idxs.map((i) => daily.temperature_2m_min[i]));
  const max = Math.max(...idxs.map((i) => daily.temperature_2m_max[i]));
  const span = Math.max(max - min, 1);
  // вчера — для призрачной вилки на «Сегодня»
  const yLo = startIdx > 0 ? daily.temperature_2m_min[startIdx - 1] : null;
  const yHi = startIdx > 0 ? daily.temperature_2m_max[startIdx - 1] : null;

  const frag = document.createDocumentFragment();
  for (const i of idxs) {
    const info = wmoInfo(daily.weather_code[i], true);
    const label = dayLabel(daily.time[i]);
    const lo = daily.temperature_2m_min[i];
    const hi = daily.temperature_2m_max[i];
    const left = ((lo - min) / span) * 100;
    const width = Math.max(((hi - lo) / span) * 100, 4);

    let ghost = "";
    if (i === startIdx && yLo != null) {
      const gL = ((yLo - min) / span) * 100;
      const gW = Math.max(((yHi - yLo) / span) * 100, 2);
      ghost = '<i class="ghost" style="left:' + gL + "%;width:" + gW + '%"></i>';
    }
    // точка «сейчас» на сегодняшней шкале
    let nowDot = "";
    if (i === 1 && state.lastData && state.lastData.current &&
        state.lastData.current.temperature_2m != null) {
      const ct = state.lastData.current.temperature_2m;
      if (ct >= lo && ct <= hi) {
        nowDot = '<i class="day-now" style="left:' + (((ct - min) / span) * 100).toFixed(1) + '%"></i>';
      }
    }
    // «хороший день» — сухо по прогнозу
    const popMax = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : null;
    const good = i > 0 && popMax != null && popMax <= 30 &&
      (!daily.precipitation_sum || !(daily.precipitation_sum[i] > 0.5));

    const div = document.createElement("div");
    div.className = "day" + (good ? " day-good" : "");
    div.dataset.i = i;
    div.innerHTML =
      '<span class="day-name">' + label.name + "</span>" +
      '<span class="day-ico" title="' + info.desc + '">' + ico(info.icon) + "</span>" +
      '<span class="day-min">' + round(uT(lo)) + "°</span>" +
      '<span class="day-bar">' + ghost + '<span style="left:' + left + "%;width:" + width + '%"></span>' + nowDot + "</span>" +
      '<span class="day-max">' + round(uT(hi)) + "°</span>";
    frag.appendChild(div);
  }
  els.daily.replaceChildren(frag);
}

/* ---------- canvas-эффекты погоды (снег / дождь / звёзды) ---------- */
const FX = (() => {
  const REDUCED = REDUCED_MOTION;
  const canvas = $("fx");
  const ctx = canvas.getContext("2d");
  let parts = [];
  let kind = null;
  let raf = null;
  let meteor = null; // падающая звезда на ясном небе
  let W = 0, H = 0, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(kind) {
    parts = [];
    if (kind === "snow") {
      const n = 90;
      for (let i = 0; i < n; i++) parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 0.8 + Math.random() * 2.4,
        vy: 0.4 + Math.random() * 0.9,
        sway: Math.random() * 2 * Math.PI,
        vs: 0.004 + Math.random() * 0.008,
        a: 0.35 + Math.random() * 0.55,
      });
    } else if (kind === "rain") {
      const n = 110;
      for (let i = 0; i < n; i++) parts.push({
        x: Math.random() * W, y: Math.random() * H,
        len: 9 + Math.random() * 12,
        vy: 8 + Math.random() * 6,
        vx: 0.8 + Math.random() * 0.6,
        a: 0.12 + Math.random() * 0.22,
      });
    } else if (kind === "stars") {
      const n = 90;
      for (let i = 0; i < n; i++) parts.push({
        x: Math.random() * W, y: Math.random() * H * 0.75,
        r: 0.4 + Math.random() * 1.1,
        tw: Math.random() * 2 * Math.PI,
        vtw: 0.008 + Math.random() * 0.02,
        a: 0.3 + Math.random() * 0.6,
      });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    if (kind === "snow") {
      ctx.fillStyle = "#fff";
      for (const p of parts) {
        p.y += p.vy;
        p.sway += p.vs * 16;
        p.x += Math.sin(p.sway) * 0.35;
        if (p.y > H + 4) { p.y = -4; p.x = Math.random() * W; }
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fill();
      }
    } else if (kind === "rain") {
      ctx.strokeStyle = "#bfe0ff";
      ctx.lineWidth = 1;
      for (const p of parts) {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 2, p.y - p.len);
        ctx.stroke();
      }
    } else if (kind === "stars") {
      ctx.fillStyle = "#fff";
      for (const p of parts) {
        p.tw += p.vtw;
        ctx.globalAlpha = p.a * (0.55 + 0.45 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fill();
      }
      // редкий метеор с тающим градиентным хвостом
      if (!meteor && Math.random() < 0.004) {
        meteor = {
          x: W * (0.15 + Math.random() * 0.6), y: H * (0.04 + Math.random() * 0.22),
          vx: 6 + Math.random() * 4, vy: 2.4 + Math.random() * 1.8, life: 1,
        };
      }
      if (meteor) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life -= 0.014;
        const t = Math.max(meteor.life, 0);
        const grad = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 15, meteor.y - meteor.vy * 15);
        grad.addColorStop(0, "rgba(255,255,255," + (0.9 * t).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * 15, meteor.y - meteor.vy * 15);
        ctx.stroke();
        if (meteor.life <= 0 || meteor.x > W + 80) meteor = null;
      }
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }

  function start(newKind) {
    if (REDUCED || document.documentElement.classList.contains("no-anim")) { stop(); return; }
    if (newKind === kind) return;
    stop();
    kind = newKind;
    if (!kind) return;
    resize();
    spawn(kind);
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    kind = null;
    parts = [];
    meteor = null;
    ctx.clearRect(0, 0, W, H);
  }

  // пауза, когда вкладка не видна — экономим батарею
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = null; }
    else if (kind && !raf) raf = requestAnimationFrame(frame);
  });

  return { start, stop };
})();

const SNOW_CODES = [71, 73, 75, 77, 85, 86];
const RAIN_CODES = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];

function weatherFxKind(code, isDay) {
  if (SNOW_CODES.includes(code)) return "snow";
  if (RAIN_CODES.includes(code)) return "rain";
  if (!isDay && [0, 1].includes(code)) return "stars";
  return null;
}

/* ---------- nowcast: осадки по 15 минут на 2 часа ---------- */
function renderNowcast(minutely, curTime) {
  if (!minutely || !minutely.time) {
    els.cardNowcast.hidden = true;
    return;
  }
  const curKey = curTime.slice(0, 16);
  let start = minutely.time.findIndex((t) => t >= curKey);
  if (start < 0) start = 0;
  const idxs = [];
  for (let i = start; i < Math.min(start + 8, minutely.time.length); i++) idxs.push(i);
  const vals = idxs.map((i) => minutely.precipitation[i] || 0);

  // текстовый вывод
  const now = vals[0] > 0;
  let summary;
  if (vals.every((v) => v === 0)) {
    summary = "☀️ Осадков не ожидается в ближайшие 2 часа";
  } else if (now) {
    const stopIdx = vals.findIndex((v) => v === 0);
    summary = stopIdx < 0
      ? "🌧️ Осадки продолжатся всё ближайшие 2 часа"
      : "🌧️ Осадки прекратятся примерно через " + (stopIdx * 15) + " мин";
  } else {
    const startIdx = vals.findIndex((v) => v > 0);
    summary = "🌧️ Осадки начнутся примерно через " + (startIdx * 15) + " мин";
  }
  // без эмодзи — тонкая типографика важнее
  summary = summary.replace(/[☀️🌧️]+/g, "").trim();
  els.nowcastSummary.textContent = summary;

  // мини-график: 8 столбиков по 15 минут
  const frag = document.createDocumentFragment();
  idxs.forEach((i, k) => {
    const v = vals[k];
    const col = document.createElement("div");
    col.className = "nc-col";
    const bar = document.createElement("div");
    bar.className = "nc-bar" + (v === 0 ? " zero" : "");
    if (v > 0) bar.style.height = Math.max(Math.min(v / 1.2, 1), 0.12) * 100 + "%";
    const label = document.createElement("span");
    label.className = "nc-label";
    label.textContent = (k % 2 === 0) ? fmtTime(minutely.time[i]) : "";
    col.appendChild(bar);
    col.appendChild(label);
    frag.appendChild(col);
  });
  els.nowcastChart.replaceChildren(frag);
}

/* ---------- солнце: дуга дня ---------- */
function minutesOf(iso) {
  return Number(iso.slice(11, 13)) * 60 + Number(iso.slice(14, 16));
}

function renderSun(daily, curTime, dayIdx = 0) {
  const rise = minutesOf(daily.sunrise[dayIdx]);
  const set = minutesOf(daily.sunset[dayIdx]);
  const nowMin = minutesOf(curTime);
  const p = (nowMin - rise) / Math.max(set - rise, 1); // 0..1 днём

  els.sunRise.textContent = fmtTime(daily.sunrise[dayIdx]);
  els.sunSet.textContent = fmtTime(daily.sunset[dayIdx]);

  const CX = 160, CY = 120, R = 100;
  const angle = Math.PI * (1 - Math.min(Math.max(p, 0), 1));
  const sx = CX + R * Math.cos(angle);
  const sy = CY - R * Math.sin(angle);
  const night = p < 0 || p > 1;
  const dotY = night ? CY + 6 : sy;

  els.sunArc.innerHTML =
    // дуга пути солнца
    '<path d="M' + (CX - R) + " " + CY + " A" + R + " " + R + " 0 0 1 " + (CX + R) + " " + CY + '"' +
    ' fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/>' +
    // линия горизонта
    '<line x1="24" y1="' + CY + '" x2="296" y2="' + CY + '" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>' +
    // свечение и солнце
    '<circle cx="' + sx + '" cy="' + dotY + '" r="13" fill="rgba(255,209,102,0.25)"/>' +
    '<circle cx="' + sx + '" cy="' + dotY + '" r="6.5" fill="#ffd166" opacity="' + (night ? 0.45 : 1) + '"/>';

  const left = night
    ? (p < 0 ? Math.round(rise - nowMin) + " мин до восхода" : "Солнце село " + Math.round(nowMin - set) + " мин назад")
    : "До заката " + Math.round(set - nowMin) + " мин";
  els.sunNote.textContent = left;

  // золотой час (солнце ~0…6°) и синий час (~−6…0°): приближение длительностью от дня
  const lat = Math.abs((state.lastPlace && state.lastPlace.latitude) || 55.7);
  const dayLen = set - rise;
  const golden = Math.max(18, Math.min(75, dayLen * 0.055 + lat * 0.2));
  const blue = golden * 0.75;
  els.sunGolden.innerHTML =
    "<span>Золотой час: <b>" + fmtMin(rise - 20) + "–" + fmtMin(rise + golden) + "</b> и <b>" +
      fmtMin(set - golden) + "–" + fmtMin(set + 20) + "</b></span>" +
    "<span>Синий час: <b>" + fmtMin(rise - 20 - blue) + "–" + fmtMin(rise - 20) + "</b> и <b>" +
      fmtMin(set + 20) + "–" + fmtMin(set + 20 + blue) + "</b></span>";

  // солнечные часы: сколько солнце реально светило/будет светить из светового дня
  if (daily.sunshine_duration && daily.daylight_duration && daily.sunshine_duration[dayIdx] != null) {
    const sh = daily.sunshine_duration[dayIdx] / 3600;
    const dh = daily.daylight_duration[dayIdx] / 3600;
    els.sunSunshine.innerHTML = "<span>Солнечные часы: <b>~" + (round(sh * 10) / 10) + " ч</b> из " +
      (round(dh * 10) / 10) + " ч светового дня</span>";
  }
}

function fmtMin(m) {
  m = ((m % 1440) + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(Math.round(m % 60)).padStart(2, "0");
}

/* ---------- фаза луны ---------- */
function renderMoon() {
  // синодический месяц от новолуния 2000-01-06 18:14 UTC
  const SYNODIC = 29.53058867;
  const ref = Date.UTC(2000, 0, 6, 18, 14);
  const phase = (((Date.now() - ref) / 86400000) % SYNODIC + SYNODIC) % SYNODIC / SYNODIC; // 0..1
  const illum = (1 - Math.cos(2 * Math.PI * phase)) / 2; // доля освещённой поверхности

  let name;
  if (phase < 0.03 || phase > 0.97) name = "Новолуние";
  else if (Math.abs(phase - 0.25) < 0.03) name = "Первая четверть";
  else if (Math.abs(phase - 0.5) < 0.03) name = "Полнолуние";
  else if (Math.abs(phase - 0.75) < 0.03) name = "Последняя четверть";
  else if (phase < 0.5) name = "Растущая Луна";
  else name = "Убывающая Луна";

  $("t-moon").textContent = Math.round(illum * 100) + "%";
  $("t-moon-sub").textContent = name;

  // миниатюра луны в плитке
  const tile = $("t-moon").closest(".tile");
  const head = tile.querySelector(".tile-ico");
  head.innerHTML = moonSvg(phase);
}

function moonSvg(phase) {
  const k = Math.cos(2 * Math.PI * phase); // 1 новолуние … -1 полнолуние
  const rx = Math.max(Math.abs(k) * 8.4, 0.15).toFixed(2);
  const waxing = phase < 0.5;
  // терминатор: эллипс; для серпа выгнут в сторону освещённого края, для горба — в обратную
  const litPath =
    "M12 3.6 A8.4 8.4 0 0 " + (waxing ? 1 : 0) + " 12 20.4" +
    " A" + rx + " 8.4 0 0 " + (k > 0 ? (waxing ? 1 : 0) : (waxing ? 0 : 1)) + " 12 3.6 Z";
  const flip = waxing ? "" : ' transform="translate(24,0) scale(-1 1)"';
  return '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">' +
    '<g' + flip + '>' +
    '<circle cx="12" cy="12" r="8.4" fill="rgba(255,255,255,0.14)"/>' +
    '<path d="' + litPath + '" fill="#e8ecf4"/>' +
    "</g></svg>";
}

/* ---------- качество воздуха (европейский индекс) ---------- */
const AQI_LEVELS = [
  [20,  "Отлично",       "#2ec27e"],
  [40,  "Хорошо",        "#7fc383"],
  [60,  "Умеренно",      "#ffd166"],
  [80,  "Плохо",         "#ff9d6f"],
  [100, "Очень плохо",   "#ff6b6b"],
  [Infinity, "Крайне плохо", "#c86bd8"],
];

async function loadAqi(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "european_aqi,pm2_5,pm10",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(AQI_URL + "?" + params);
    const aqi = d.current && d.current.european_aqi;
    if (aqi == null) { els.cardAqi.hidden = true; return; }
    const lvl = AQI_LEVELS.find((l) => aqi < l[0]) || AQI_LEVELS[AQI_LEVELS.length - 1];
    els.aqiValue.textContent = round(aqi);
    els.aqiValue.style.color = lvl[1];
    els.aqiLabel.textContent = lvl[1];
    els.aqiSub.textContent = "PM2.5: " + d.current.pm2_5 + " мкг/м³ · PM10: " + d.current.pm10 + " мкг/м³";
    els.aqiMarker.style.left = Math.min(aqi, 100) + "%";
    els.aqiMarker.style.borderColor = lvl[1];
    els.cardAqi.hidden = false;
  } catch {
    els.cardAqi.hidden = true; // тихо: карточка необязательна
  }
}

/* ---------- потенциал молний (DWD ICON, lightning_potential) ---------- */
async function loadLightning(place) {
  state.lightningMax = null;
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    hourly: "lightning_potential",
    forecast_days: "2",
    timezone: "auto",
  });
  try {
    const d = await fetchJson("https://api.open-meteo.com/v1/dwd-icon?" + params);
    if (!d.hourly || !d.hourly.lightning_potential) return;
    const key = state.lastData.current.time.slice(0, 13);
    const i0 = Math.max(d.hourly.time.findIndex((t) => t.slice(0, 13) >= key), 0);
    const vals = d.hourly.lightning_potential.slice(i0, i0 + 12).filter((v) => v != null);
    if (!vals.length) return;
    state.lightningMax = Math.max(...vals);
    // плитка уже отрисована — дописываем вердикт молний
    const sub = $("t-cape-sub");
    if (sub && sub.textContent && !sub.textContent.includes("молни")) {
      sub.textContent += state.lightningMax >= 50 ? " · молнии частыми" :
        state.lightningMax >= 10 ? " · молнии вероятны" :
        state.lightningMax > 0 ? " · единичные молнии возможны" : "";
    }
  } catch { /* ICON недоступен — плитка остаётся без молний */ }
}

/* ---------- радуга: дождь был, прекратился, день ---------- */
function renderRainbow(minutely, isDay) {
  let show = false;
  if (isDay && minutely && minutely.time) {
    const curKey = state.lastData.current.time.slice(0, 16);
    const start = Math.max(minutely.time.findIndex((t) => t >= curKey), 1);
    const past = minutely.precipitation.slice(Math.max(start - 4, 0), start);
    const future = minutely.precipitation.slice(start, start + 8);
    // в последний час дождь был, в ближайшие 2 часа — нет
    show = future.length >= 4 && future.every((v) => !v) && past.some((v) => v > 0);
  }
  els.rainbow.classList.toggle("show", show);
}

/* ---------- лёгкая вибрация при смене города ---------- */
function buzz() {
  if (navigator.vibrate) { try { navigator.vibrate(10); } catch { /* ignore */ } }
}

/* ---------- спарклайны в плитках (48 ч) ---------- */
function renderSpark(el, vals) {
  if (!el || !vals || vals.length < 2 || vals.some((v) => v == null)) { if (el) el.style.display = "none"; return; }
  el.style.display = "block";
  const mn = Math.min(...vals), mx = Math.max(...vals), span = Math.max(mx - mn, 0.0001);
  const y = (v) => (24 - ((v - mn) / span) * 20 - 2).toFixed(1);
  const pts = vals.map((v, i) => ((i / (vals.length - 1)) * 100).toFixed(1) + "," + y(v));
  el.innerHTML =
    '<path d="M ' + pts.join(" L ") + '" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="100" cy="' + y(vals[vals.length - 1]) + '" r="2.4" fill="#ffd166"/>';
}

/* ---------- стрелка направления ветра (компас) ---------- */
function renderWindArrow(dirDeg) {
  const el = $("wind-arrow");
  if (dirDeg == null) { el.innerHTML = ""; return; }
  // метеонаправление = откуда дует; стрелка показывает куда, север сверху
  const to = (dirDeg + 180) % 360;
  el.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(' + round(to) + 'deg)">' + ICONS.navigation + "</svg>";
}

/* ---------- комфорт по точке росы ---------- */
function dewComfort(d) {
  if (d == null) return "";
  if (d < 10) return "Сухо";
  if (d < 13) return "Комфортно";
  if (d < 16) return "Немного влажно";
  if (d < 18) return "Душно";
  if (d < 21) return "Влажно";
  if (d < 24) return "Тяжело";
  return "Опасно для здоровья";
}

/* ---------- время до ожога (MED ~250 Дж/м² для светлой кожи) ---------- */
function burnMinutes(uv) {
  if (!uv || uv < 1) return 0;
  return Math.max(Math.round(167 / uv), 5);
}

/* ---------- мокрая температура по Сталлу (2011) из t° и влажности ---------- */
function wetBulb(t, rh) {
  if (t == null || rh == null) return null;
  return t * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) +
    Math.atan(t + rh) - Math.atan(rh - 1.676331) +
    0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) - 4.686035;
}

/* ---------- метеочувствительность: тренд давления за 3 часа ---------- */
function renderPressureTrend(data, visIdx) {
  const hs = data.hourly.surface_pressure;
  if (!hs || visIdx < 3 || hs[visIdx] == null || hs[visIdx - 3] == null) {
    $("t-pressure-sub").textContent = state.units.p === "mmhg"
      ? round(data.current.surface_pressure) + " гПа"
      : round(data.current.surface_pressure * 0.750062) + " мм рт. ст.";
    return;
  }
  const d = hs[visIdx] - hs[visIdx - 3];
  const dv = round(Math.abs(uP(Math.abs(d))) * 10) / 10;
  let label;
  if (Math.abs(d) < 1) label = "Стабильно";
  else if (Math.abs(d) < 3) label = (d > 0 ? "Растёт" : "Падает") + " — слабые колебания";
  else if (Math.abs(d) < 6) label = (d > 0 ? "Растёт" : "Падает") + " — заметный скачок";
  else label = (d > 0 ? "Резкий рост" : "Резкое падение") + " — метеочувствительным быть начеку";
  $("t-pressure-sub").textContent =
    (Math.abs(d) < 1 ? "" : (d > 0 ? "↑ " : "↓ ") + dv + P_UNIT() + " за 3 ч · ") + label;
}

/* ---------- лучшее время для прогулки ---------- */
function renderWalk(data) {
  const hs = data.hourly;
  const start = state.hourStart != null
    ? state.hourStart
    : Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= data.current.time.slice(0, 13)), 0);
  const setMin = minutesOf(data.daily.sunset[1]);

  const scan = (from, to) => {
    let best = null;
    for (let i = from; i < Math.min(to, hs.time.length - 1); i++) {
      if (hs.is_day && hs.is_day[i] !== 1) continue; // гуляем днём
      const pop = hs.precipitation_probability[i] || 0;
      const pr = hs.precipitation[i] || 0;
      const wind = hs.wind_speed_10m[i] || 0;
      const score = pop * 1.5 + pr * 40 +
        Math.abs(hs.apparent_temperature[i] - 22) * 2.5 + Math.max(wind - 18, 0) * 2;
      if (!best || score < best.score) best = { i, score, pop, pr, wind, t: hs.temperature_2m[i] };
    }
    return best;
  };

  let best = scan(start, start + 12) || scan(start, start + 36);
  if (!best) { delete els.walkRes.dataset.ok; els.cardWalk.hidden = true; return; }
  // слот мог уйти на завтра (вечером/ночью) — помечаем честно
  const isTomorrow = hs.time[best.i].slice(0, 10) !== data.current.time.slice(0, 10);
  let lead = isTomorrow ? "Лучшее окно завтра —" : "Лучшее окно —";
  if (!isTomorrow && minutesOf(hs.time[best.i]) > setMin) {
    // за закатом сегодня не гуляем — ищем завтра
    best = scan(start, start + 36);
    if (!best) { delete els.walkRes.dataset.ok; els.cardWalk.hidden = true; return; }
    lead = "Лучшее окно завтра —";
  }
  const t0 = fmtTime(hs.time[best.i]);
  const t1 = fmtTime(hs.time[Math.min(best.i + 2, hs.time.length - 1)]);
  let note = "около <b>" + round(uT(best.t)) + "°</b>, ";
  if (best.pr > 0.2) note += "возможны осадки (" + best.pop + "%)";
  else if (best.pop > 30) note += "вероятность осадков " + best.pop + "%";
  else note += "без осадков";
  if (best.wind > 25) note += ", ветрено (" + round(uW(best.wind)) + W_UNIT() + ")";
  note += ".";
  if (best.score > 90 && !isTomorrow) lead = "Идеального окна не видно, но лучше всего —";
  els.walkRes.dataset.ok = "1";
  els.walkRes.innerHTML = "<b>" + t0 + "–" + t1 + "</b> · " + lead + " " + note;
  // лучший день недели целиком — по той же логике (осадки, ветер, комфорт)
  const dd = data.daily;
  if (dd.time && dd.time.length > 2) {
    let bd = null;
    for (let i = 1; i < Math.min(8, dd.time.length); i++) {
      const pop = dd.precipitation_probability_max ? dd.precipitation_probability_max[i] || 0 : 0;
      const wnd = dd.wind_speed_10m_max ? dd.wind_speed_10m_max[i] || 0 : 0;
      const tmax = dd.temperature_2m_max[i];
      if (tmax == null) continue;
      const score = pop * 1.5 + Math.max(wnd - 18, 0) * 2 + Math.abs(tmax - 22) * 1.2;
      if (!bd || score < bd.score) bd = { i, score, pop };
    }
    if (bd) {
      const bdt = new Date(dd.time[bd.i] + "T12:00:00");
      els.walkRes.innerHTML += '<span class="walk-best">Лучший день недели — <b>' + DAYS[bdt.getDay()] + ", " +
        bdt.getDate() + " " + MONTHS_GEN[bdt.getMonth()] + "</b>" +
        (bd.pop <= 20 ? ", почти без осадков" : ", осадки " + bd.pop + "%") + "</span>";
    }
  }
  // окна для воздушного змея и дрона (дневные часы, без осадков)
  let kite = null, drone = null;
  for (let i = start; i < Math.min(start + 36, hs.time.length); i++) {
    if (hs.is_day && hs.is_day[i] !== 1) continue;
    if ((hs.precipitation[i] || 0) > 0.1 || (hs.precipitation_probability[i] || 0) > 40) continue;
    const wnd = hs.wind_speed_10m[i] || 0;
    if (!kite && wnd >= 15 && wnd <= 40) kite = { i, wnd };
    if (!drone && wnd <= 12) drone = { i, wnd };
  }
  const winTxt = (o) => fmtTime(hs.time[o.i]) + "–" + fmtTime(hs.time[Math.min(o.i + 2, hs.time.length - 1)]) +
    ", ветер " + round(uW(o.wnd)) + W_UNIT();
  if (kite || drone) {
    const bits = [];
    if (kite) bits.push("для змея <b>" + winTxt(kite) + "</b>");
    if (drone) bits.push("для дрона <b>" + winTxt(drone) + "</b>");
    els.walkRes.innerHTML += '<span class="walk-best">Окно ' + bits.join(" · ") + "</span>";
  }
  // окно для бега: прохладно и сухо идеально, жара/мороз/влажно — штрафы
  let run = null;
  for (let i = start; i < Math.min(start + 24, hs.time.length); i++) {
    if (hs.is_day && hs.is_day[i] !== 1) continue;
    const f = hs.apparent_temperature[i];
    if (f == null) continue;
    let sc = (f >= 3 && f <= 15) ? 0 : Math.min(Math.abs(f - 9) * 2, 40);
    sc += (hs.precipitation[i] || 0) * 30 + Math.max((hs.precipitation_probability[i] || 0) - 20, 0) * 0.8;
    sc += Math.max((hs.wind_speed_10m[i] || 0) - 20, 0) * 1.5;
    sc += Math.max((hs.relative_humidity_2m[i] || 50) - 80, 0) * 1.2;
    if (!run || sc < run.sc) run = { i, sc, f };
  }
  if (run && run.sc < 60) {
    els.walkRes.innerHTML += '<span class="walk-best">Для бега — <b>' + fmtTime(hs.time[run.i]) + "–" +
      fmtTime(hs.time[Math.min(run.i + 1, hs.time.length - 1)]) + "</b>, около " + round(uT(run.f)) + "°</span>";
  }
}

/* ---------- осадки за 7 дней (past_days=7) ---------- */
async function loadRain7(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "precipitation_sum",
    past_days: "7",
    forecast_days: "1",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const dd = d.daily;
    if (!dd || !dd.time || dd.time.length < 2) throw new Error("нет данных");
    const vals = dd.precipitation_sum.map((v) => v || 0);
    const n = vals.length;
    const total = vals.reduce((a, b) => a + b, 0);
    const mx = Math.max(...vals, 1);
    els.rain7Total.innerHTML = "<b>" + (round(total * 10) / 10) + " мм</b> за последние 7 дней";
    const bw = 100 / n;
    let bars = "";
    vals.forEach((v, i) => {
      const h = Math.max((v / mx) * 26, v > 0 ? 1.2 : 0.5);
      bars += '<rect x="' + (i * bw + bw * 0.18).toFixed(2) + '" y="' + (30 - h).toFixed(2) +
        '" width="' + (bw * 0.64).toFixed(2) + '" height="' + h.toFixed(2) +
        '" rx="1" fill="' + (i === n - 1 ? "#6fc3ff" : "rgba(255,255,255,0.45)") + '"/>';
    });
    els.rain7Bars.innerHTML = bars;
    els.rain7Labels.innerHTML = dd.time.map((t, i) => {
      const dt = new Date(t + "T12:00:00");
      return "<span>" + (i === n - 1 ? "Сег" : DAYS[dt.getDay()]) + "</span>";
    }).join("");
    state.rain7Total = total;
    if (state.lastData) renderMushroom(state.lastData); // грибы ждали итог по осадкам
    els.cardRain7.hidden = false;
  } catch {
    state.rain7Total = 0;
    els.cardRain7.hidden = true; // тихо: карточка необязательна
  }
}

/* ---------- индекс сушки белья ---------- */
function renderDrying(data, visIdx) {
  const hs = data.hourly;
  const rh = hs.relative_humidity_2m[visIdx];
  const t = hs.temperature_2m[visIdx];
  const wind = hs.wind_speed_10m[visIdx];
  const wetSoon = hs.precipitation.slice(visIdx, visIdx + 6).some((v) => v > 0.1);
  let score = 0, why = [];
  if (t != null && t >= 18) score += 2; else if (t != null && t >= 8) score += 1; else why.push("холодно");
  if (rh != null) {
    if (rh <= 55) score += 2; else if (rh <= 75) score += 1; else why.push("сыро");
  }
  if (wind >= 8 && wind <= 30) score += 1;
  if (wetSoon) { score = Math.max(score - 2, 0); why.push("возможны осадки"); }
  $("t-dry").textContent = score >= 4 ? "Отлично" : score >= 2 ? "Нормально" : "Плохо";
  $("t-dry-sub").textContent = why.length ? "Не в пользу: " + why.join(", ") : "Тепло, сухо, ветрено — высохнет быстро";
}

/* ---------- роза ветров за 24 часа ---------- */
function renderWindrose(data, visIdx) {
  const dirs = data.hourly.wind_direction_10m.slice(visIdx, visIdx + 24).filter((d) => d != null);
  if (!dirs.length) { els.cardWindrose.hidden = true; return; }
  const bins = new Array(8).fill(0);
  dirs.forEach((d) => bins[Math.round(d / 45) % 8]++);
  const maxBin = Math.max(...bins, 1);
  const R = 42, CX = 50, CY = 50;
  let s = "";
  // концентрические круги
  for (const r of [R, R * 0.66, R * 0.33]) {
    s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + r.toFixed(1) + '" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="0.6"/>';
  }
  // сектора: длина пропорциональна числу часов с этим румбом
  bins.forEach((n, k) => {
    if (!n) return;
    const len = 6 + (n / maxBin) * (R - 8);
    const a = ((k * 45 - 90) * Math.PI) / 180; // 0 = север, вверх
    const spread = (13 * Math.PI) / 180;
    const x1 = CX + Math.cos(a - spread) * len, y1 = CY + Math.sin(a - spread) * len;
    const x2 = CX + Math.cos(a + spread) * len, y2 = CY + Math.sin(a + spread) * len;
    s += '<path d="M' + CX + " " + CY + " L" + x1.toFixed(1) + " " + y1.toFixed(1) +
      " A" + len.toFixed(1) + " " + len.toFixed(1) + " 0 0 1 " + x2.toFixed(1) + " " + y2.toFixed(1) +
      ' Z" fill="rgba(111,195,255,0.5)" stroke="rgba(111,195,255,0.85)" stroke-width="0.7"/>';
  });
  // подписи румбов
  const RL = 48.5;
  ["С", "В", "Ю", "З"].forEach((lbl, k) => {
    const a = ((k * 90 - 90) * Math.PI) / 180;
    s += '<text x="' + (CX + Math.cos(a) * RL).toFixed(1) + '" y="' + (CY + Math.sin(a) * RL + 2.6).toFixed(1) +
      '" text-anchor="middle" font-size="7" fill="rgba(255,255,255,0.55)">' + lbl + "</text>";
  });
  els.windrose.innerHTML = s;
  const dom = bins.indexOf(maxBin);
  els.windroseNote.textContent =
    "Преобладает " + WIND_DIR[dom] + " — " + maxBin + " " +
    (maxBin % 10 === 1 && maxBin !== 11 ? "час" : maxBin % 10 >= 2 && maxBin % 10 <= 4 && (maxBin < 12 || maxBin > 14) ? "часа" : "часов") +
    " из " + dirs.length;
  els.cardWindrose.hidden = false;
}

/* ---------- качество заката и восхода (облачность в час события) ---------- */
function renderSunQuality(data, dayIdx, visIdx) {
  const hs = data.hourly;
  if (!hs.cloud_cover) { els.sunQuality.innerHTML = ""; return; }
  const cloudAt = (iso) => {
    const key = iso.slice(0, 13);
    const i = hs.time.findIndex((t) => t.slice(0, 13) === key);
    return i >= 0 ? hs.cloud_cover[i] : null;
  };
  const verdict = (c, what) => {
    if (c == null) return "";
    let txt;
    if (c >= 25 && c <= 70) txt = "будет красивым — облака подсветятся";
    else if (c < 25) txt = "чистый, но без красок";
    else if (c <= 90) txt = "возможны разрывы в облаках";
    else txt = "за облаками";
    return "<span>" + what + ": <b>" + round(c) + "%</b> облачности — " + txt + "</span>";
  };
  const sunriseC = cloudAt(data.daily.sunrise[dayIdx]);
  const sunsetC = cloudAt(data.daily.sunset[dayIdx]);
  let html = "";
  if (sunriseC != null) html += verdict(sunriseC, "Восход");
  if (sunsetC != null) html += verdict(sunsetC, "Закат");
  els.sunQuality.innerHTML = html;
}

/* ---------- пыльца (CAMS, Европа) ---------- */
const POLLEN_TYPES = [
  ["alder_pollen", "Ольха"],
  ["birch_pollen", "Берёза"],
  ["grass_pollen", "Злаки"],
  ["mugwort_pollen", "Полынь"],
  ["olive_pollen", "Олива"],
  ["ragweed_pollen", "Амброзия"],
];

function pollenLevel(v) {
  if (v == null) return "";
  if (v < 10) return "низкая";
  if (v < 30) return "умеренная";
  if (v < 100) return "высокая";
  return "очень высокая";
}

async function loadPollen(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    hourly: POLLEN_TYPES.map((p) => p[0]).join(","),
    forecast_days: "1",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(AQI_URL + "?" + params);
    const hh = d.hourly;
    if (!hh || !hh.time) throw new Error("нет данных");
    const nowKey = new Date().toISOString().slice(0, 13); // UTC-ключ часа; точность до часа достаточна
    let i = hh.time.findIndex((t) => t.slice(0, 13) >= nowKey);
    if (i < 0) i = 0;
    const items = POLLEN_TYPES
      .map(([key, name]) => ({ name, v: hh[key] ? hh[key][i] : null }))
      .filter((x) => x.v != null);
    const any = items.some((x) => x.v > 0);
    if (!items.length || !any) { els.cardPollen.hidden = true; return; } // сезон закрыт
    els.pollenGrid.innerHTML = items.map((x) =>
      '<div class="pollen-chip"><span class="pollen-name">' + x.name + "</span>" +
      '<span class="pollen-val">' + (x.v < 1 ? "нет" : round(x.v * 10) / 10) + "</span>" +
      '<span class="pollen-lvl">' + (x.v < 1 ? "нет" : pollenLevel(x.v)) + "</span></div>"
    ).join("");
    els.cardPollen.hidden = false;
  } catch {
    els.cardPollen.hidden = true; // тихо: карточка необязательна
  }
}

/* ---------- температура воды (marine API, прибрежные города) ---------- */
const MARINE_URL = "https://marine-api.open-meteo.com/v1/marine";

async function loadMarine(place) {
  const tile = $("tile-water");
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    hourly: "sea_surface_temperature,wave_height,wave_period",
    forecast_days: "1",
  });
  try {
    const d = await fetchJson(MARINE_URL + "?" + params);
    const v = d.hourly && d.hourly.sea_surface_temperature ? d.hourly.sea_surface_temperature[0] : null;
    if (v == null) throw new Error("нет данных");
    $("t-water").textContent = round(uT(v)) + "°";
    // волны: высота и период в той же плитке
    const wh = d.hourly && d.hourly.wave_height ? d.hourly.wave_height[0] : null;
    const wp = d.hourly && d.hourly.wave_period ? d.hourly.wave_period[0] : null;
    $("t-water-sub").textContent = wh != null
      ? "волны " + round(wh) + " м" + (wp != null ? ", период " + round(wp) + " с" : "") +
        (wh >= 2 ? " — купаться рискованно" : wh >= 0.8 ? " — зыбь заметная" : " — вода спокойная")
      : "Температура у берега";
    tile.hidden = false;
  } catch {
    tile.hidden = true; // не прибрежный город — плитка не нужна
  }
}

/* ---------- детали дня по тапу в прогнозе ---------- */
els.daily.addEventListener("click", (e) => {
  const row = e.target.closest(".day");
  if (!row || !state.lastData) return;
  const old = els.daily.querySelector(".day-detail");
  if (old) old.remove();
  if (old && old.dataset.idx === row.dataset.i) return; // повторный тап — свернуть
  const i = Number(row.dataset.i);
  const d = state.lastData.daily;
  const info = wmoInfo(d.weather_code[i], true);
  const parts = [];
  parts.push("<b>" + info.desc + "</b>");
  if (d.precipitation_sum && d.precipitation_sum[i] != null) {
    parts.push("Осадки " + (round(d.precipitation_sum[i] * 10) / 10) + " мм" +
      (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
        ? " (" + d.precipitation_probability_max[i] + "%)" : ""));
  }
  if (d.wind_speed_10m_max && d.wind_speed_10m_max[i] != null) {
    parts.push("Ветер до " + round(uW(d.wind_speed_10m_max[i])) + W_UNIT());
  }
  if (d.uv_index_max && d.uv_index_max[i] != null) {
    parts.push("УФ до " + round(d.uv_index_max[i]));
  }
  parts.push("Солнце " + fmtTime(d.sunrise[i]) + "–" + fmtTime(d.sunset[i]));
  const div = document.createElement("div");
  div.className = "day-detail";
  div.dataset.idx = row.dataset.i;
  div.textContent = parts.join(" · ");
  row.after(div);
});

/* ---------- положение солнца и луны (локальный расчёт) ---------- */
const RAD = Math.PI / 180;

// высота солнца над горизонтом (градусы) — упрощённые формулы NOAA/SunCalc
function solarElev(lat, lon, date) {
  const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
  const M = (357.5291 + 0.98560028 * d) * RAD;
  const C = (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) * RAD;
  const L = M + C + 102.9372 * RAD + Math.PI;
  const ecl = 23.4397 * RAD;
  const decl = Math.asin(Math.sin(L) * Math.sin(ecl));
  const ra = Math.atan2(Math.sin(L) * Math.cos(ecl), Math.cos(L));
  const st = (280.16 + 360.9856235 * d) * RAD + lon * RAD;
  const H = st - ra;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(decl) + Math.cos(lat * RAD) * Math.cos(decl) * Math.cos(H)) / RAD;
}

// положение луны (прямое восхождение и склонение, алгоритм П. Шлитера)
function moonRaDec(date) {
  const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451543.5;
  const N = (125.1228 - 0.0529538083 * d) * RAD;
  const i = 5.1454 * RAD;
  const w = (318.0634 + 0.1643573223 * d) * RAD;
  const M = (115.3654 + 13.0649929509 * d) * RAD;
  let E = M + 0.0549 * Math.sin(M) * (1 + 0.0549 * Math.cos(M));
  for (let k = 0; k < 3; k++) E = E - (E - 0.0549 * Math.sin(E) - M) / (1 - 0.0549 * Math.cos(E));
  const xv = 60.2666 * (Math.cos(E) - 0.0549);
  const yv = 60.2666 * Math.sqrt(1 - 0.0549 * 0.0549) * Math.sin(E);
  const v = Math.atan2(yv, xv);
  const r = Math.sqrt(xv * xv + yv * yv);
  const xh = r * (Math.cos(N) * Math.cos(v + w) - Math.sin(N) * Math.sin(v + w) * Math.cos(i));
  const yh = r * (Math.sin(N) * Math.cos(v + w) + Math.cos(N) * Math.sin(v + w) * Math.cos(i));
  const zh = r * Math.sin(v + w) * Math.sin(i);
  const lon = Math.atan2(yh, xh);
  const lat = Math.atan2(zh, Math.sqrt(xh * xh + yh * yh));
  const ecl = 23.4397 * RAD;
  const xe = Math.cos(lon) * Math.cos(lat);
  const ye = Math.sin(lon) * Math.cos(lat) * Math.cos(ecl) - Math.sin(lat) * Math.sin(ecl);
  const ze = Math.sin(lon) * Math.cos(lat) * Math.sin(ecl) + Math.sin(lat) * Math.cos(ecl);
  return { ra: Math.atan2(ye, xe), dec: Math.asin(ze), r };
}

function moonAlt(lat, lon, date) {
  const mp = moonRaDec(date);
  const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
  const st = (280.16 + 360.9856235 * d) * RAD + lon * RAD;
  const H = st - mp.ra;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(mp.dec) + Math.cos(lat * RAD) * Math.cos(mp.dec) * Math.cos(H)) / RAD;
}

// восход/заход луны: скан высоты с шагом 10 минут (точность ±10 мин достаточна)
function moonRiseSet(lat, lon, dayISO) {
  const base = new Date(dayISO + "T00:00:00");
  let rise = null, set = null;
  let prev = moonAlt(lat, lon, base);
  for (let m = 10; m <= 25 * 60 && !(rise != null && set != null); m += 10) {
    const alt = moonAlt(lat, lon, new Date(base.valueOf() + m * 60000));
    if (prev < 0 && alt >= 0 && rise == null) rise = m;
    if (prev >= 0 && alt < 0 && set == null) set = m;
    prev = alt;
  }
  const fmt = (mins) => {
    if (mins == null) return "—";
    return String(Math.floor(mins / 60) % 24).padStart(2, "0") + ":" + String(Math.round(mins % 60)).padStart(2, "0");
  };
  return { rise: fmt(rise), set: fmt(set), rmin: rise };
}

/* ---------- доп. строки в карточке «Солнце»: высота, луна, длина дня ---------- */
function renderSunExtra(data, T) {
  const p = state.lastPlace;
  if (!p) return;
  const parts = [];
  const elev = solarElev(p.latitude, p.longitude, new Date());
  if (elev > 0) {
    const shadow = Math.round(170 / Math.tan(elev * RAD));
    parts.push("<span>Солнце на <b>" + Math.round(elev) + "°</b> над горизонтом · тень от человека ≈ <b>" +
      (shadow > 99 ? ">99" : shadow) + " м</b></span>");
  } else {
    parts.push("<span>Солнце под горизонтом (<b>" + Math.round(-elev) + "°</b>)</span>");
  }
  // свет для фотографа: доля рассеянной радиации — мягкие тени или жёсткий контраст
  const hsRad = data.hourly;
  const rIdx = Math.max(hsRad.time.findIndex((t) => t.slice(0, 13) >= data.current.time.slice(0, 13)), 0);
  const dir = hsRad.direct_radiation && hsRad.direct_radiation[rIdx];
  const dif = hsRad.diffuse_radiation && hsRad.diffuse_radiation[rIdx];
  if (dir != null && dif != null && dir + dif > 30) {
    const ratio = dif / (dir + dif);
    parts.push("<span>Свет: <b>" +
      (ratio >= 0.6 ? "мягкий, рассеянный — идеально для портретов" :
        ratio >= 0.35 ? "смешанный — тени читаются мягко" :
        "жёсткий, направленный — контрастные тени, сцена драматичнее") + "</b> (рассеяно " +
      Math.round(ratio * 100) + "%)</span>");
  }
  // ясное окно и солнце в окнах: скан дневной облачности на сегодня
  if (hsRad.is_day && hsRad.cloud_cover) {
    const isDayH = (i) => hsRad.is_day[i] === 1;
    const fmtH = (i) => hsRad.time[i].slice(11, 16);
    // багровый закат (примета): высокие облака + падение давления — к ветру и осадкам завтра
    const hCloud = hsRad.cloud_cover_high && hsRad.cloud_cover_high[rIdx];
    const pNow = hsRad.surface_pressure && hsRad.surface_pressure[rIdx];
    const pPrev = rIdx >= 12 ? hsRad.surface_pressure && hsRad.surface_pressure[rIdx - 12] : null;
    const hourNow = new Date(data.current.time).getHours();
    if (hCloud != null && hCloud >= 55 && pNow != null && pPrev != null && pNow - pPrev < -1.5 && hourNow >= 15) {
      parts.push("<span>Закат сегодня багровый — по примете <b>к ветру и дождю</b>: высокие облака уже пришли, " +
        "давление за 12 ч упало на " + Math.round(Math.abs(pNow - pPrev) * 10) / 10 + " гПа</span>");
    }
    // зелёный луч: чистый горизонт (нет низких/средних облаков), прозрачный воздух, штиль
    const ssKey = data.daily.sunset ? data.daily.sunset[T].slice(0, 13) : null;
    const ssIdx = ssKey ? hsRad.time.findIndex((t) => t.slice(0, 13) >= ssKey) : -1;
    if (ssIdx > 0 && new Date().getHours() <= new Date(data.daily.sunset[T]).getHours() + 1) {
      const low = hsRad.cloud_cover_low && hsRad.cloud_cover_low[ssIdx];
      const mid = hsRad.cloud_cover_mid && hsRad.cloud_cover_mid[ssIdx];
      const vis = hsRad.visibility && hsRad.visibility[ssIdx];
      const wnd = hsRad.wind_speed_10m && hsRad.wind_speed_10m[ssIdx];
      if (low != null && low <= 15 && mid != null && mid <= 25 && vis != null && vis >= 15000 &&
          wnd != null && wnd < 6) {
        parts.push("<span>Горизонт на закате чистый — <b>возможен зелёный луч</b>: следите за последней " +
          "точкой солнца (" + data.daily.sunset[T].slice(11, 16) + "), вспышка зелёного — на секунду</span>");
      }
    }
    // первый интервал ≥ 2 ч с облачностью ≤ 20% днём
    for (let i = rIdx; i < Math.min(hsRad.time.length - 2, rIdx + 24); i++) {
      if (isDayH(i) && isDayH(i + 1) && hsRad.cloud_cover[i] <= 20 && hsRad.cloud_cover[i + 1] <= 20) {
        let j = i + 1;
        while (j < Math.min(hsRad.time.length, i + 6) && isDayH(j) && hsRad.cloud_cover[j] <= 25) j++;
        parts.push("<span>Ясное окно: <b>" + fmtH(i) + "–" + fmtH(j) + "</b> — лучшее время выйти (облачность ≤ 20%)</span>");
        break;
      }
    }
    // солнце в окна: первый интервал днём с облачностью ≤ 50%
    for (let i = rIdx; i < Math.min(hsRad.time.length - 1, rIdx + 24); i++) {
      if (isDayH(i) && isDayH(i + 1) && hsRad.cloud_cover[i] <= 50 && hsRad.cloud_cover[i + 1] <= 50) {
        let j = i + 1;
        while (j < Math.min(hsRad.time.length, i + 6) && isDayH(j) && hsRad.cloud_cover[j] <= 55) j++;
        parts.push("<span>Солнце в окна: <b>" + fmtH(i) + "–" + fmtH(j) + "</b> (облачность ≤ 50%)</span>");
        break;
      }
    }
    // гало: перистые облака (высокий ярус) на ясном небе
    if (hsRad.cloud_cover_high && hsRad.is_day[rIdx] === 1 &&
        hsRad.cloud_cover_high[rIdx] >= 70 && (hsRad.cloud_cover_low ? hsRad.cloud_cover_low[rIdx] < 30 : true)) {
      parts.push("<span>Возможно <b>гало</b> вокруг солнца — ледяные кристаллы в перистых облаках, посмотрите вверх</span>");
    }
  }
  const mr = moonRiseSet(p.latitude, p.longitude, data.daily.time[T]);
  // расстояние до луны (r из алгоритма Шлитера — в радиусах Земли)
  const mDist = Math.round(moonRaDec(new Date(data.current.time)).r * 6371 / 100) * 100;
  const distTxt = mDist < 365000 ? " · близко к перигею" : mDist > 400000 ? " · близко к апогею" : "";
  parts.push("<span>Луна: восход <b>" + mr.rise + "</b> · заход <b>" + mr.set + "</b> · до неё <b>" +
    mDist.toLocaleString("ru-RU") + " км</b>" + distTxt + "</span>");
  // азимуты восхода/заката солнца — куда встать фотографу
  const srAz = data.daily.sunrise[T], ssAz = data.daily.sunset[T];
  if (srAz && ssAz) {
    const aR = Math.round(solarAz(p.latitude, p.longitude, new Date(srAz)));
    const aS = Math.round(solarAz(p.latitude, p.longitude, new Date(ssAz)));
    parts.push("<span>Азимут восхода <b>" + aR + "° " + rumbOf(aR) + "</b> · заката <b>" + aS + "° " + rumbOf(aS) + "</b></span>");
  }
  // азимут луны на восходе/заходе
  const mAzBase = new Date(data.daily.time[T] + "T00:00:00");
  if (mr.rmin != null) {
    const aM = Math.round(moonAz(p.latitude, p.longitude, new Date(mAzBase.valueOf() + mr.rmin * 60000)));
    parts.push("<span>Луна взошла на азимуте <b>" + aM + "° " + rumbOf(aM) + "</b></span>");
  }
  // солнечный полдень: середина между восходом и закатом + высота в зените
  const sr = data.daily.sunrise[T], ss = data.daily.sunset[T];
  if (sr && ss) {
    const toMin = (iso) => Number(iso.slice(11, 13)) * 60 + Number(iso.slice(14, 16));
    const noonMin = Math.round((toMin(sr) + toMin(ss)) / 2);
    const noonIso = data.daily.time[T] + "T" + String(Math.floor(noonMin / 60)).padStart(2, "0") +
      ":" + String(noonMin % 60).padStart(2, "0") + ":00";
    const noonElev = Math.round(solarElev(p.latitude, p.longitude, new Date(noonIso)));
    parts.push("<span>Солнечный полдень в <b>" + String(Math.floor(noonMin / 60)).padStart(2, "0") + ":" +
      String(noonMin % 60).padStart(2, "0") + "</b> · солнце в зените <b>" + noonElev + "°</b></span>");
  }
  const dl = data.daily.daylight_duration;
  if (dl && dl[T] != null && dl[0] != null) {
    const tot = Math.round(dl[T] / 60);
    const dy = Math.round((dl[T] - dl[0]) / 60);
    parts.push("<span>День <b>" + Math.floor(tot / 60) + " ч " + (tot % 60) + " мин</b> — " +
      (dy === 0 ? "как вчера" : (dy > 0 ? "длиннее" : "короче") + " вчерашнего на <b>" + Math.abs(dy) + " мин</b>") + "</span>");
  }
  // путь к солнцестоянию: сколько дней и сколько света ещё (уходит) впереди
  const now = new Date(data.current.time);
  const year = now.getFullYear();
  const doy = (dt) => Math.floor((dt - new Date(year, 0, 0)) / 86400000);
  const declOf = (dt) => 23.44 * Math.sin((2 * Math.PI / 365) * (doy(dt) + 284)) * RAD;
  const lenAt = (dt) => {
    const c = -Math.tan(p.latitude * RAD) * Math.tan(declOf(dt));
    return c <= -1 ? 24 : c >= 1 ? 0 : (2 / 15) * Math.acos(c) / RAD; // часы
  };
  const today = new Date(data.daily.time[T] + "T12:00:00");
  const jun21 = new Date(year, 5, 21), dec21 = new Date(year, 11, 21);
  if (doy(today) < doy(jun21)) {
    const days = Math.round((jun21 - today) / 86400000);
    const gain = Math.round((lenAt(jun21) - lenAt(today)) * 60);
    parts.push("<span>До самого длинного дня <b>" + days + " " + plural(days, "день", "дня", "дней") +
      "</b> — световой прибавит ещё <b>" + Math.floor(gain / 60) + " ч " + (gain % 60) + " мин</b></span>");
  } else {
    const nextJun = new Date(year + 1, 5, 21);
    const days = Math.round((dec21 - today) / 86400000);
    if (days >= 0) {
      const loss = Math.round((lenAt(today) - lenAt(dec21)) * 60);
      parts.push("<span>До самого короткого дня <b>" + days + " " + plural(days, "день", "дня", "дней") +
        "</b> — световой убавится на <b>" + Math.floor(loss / 60) + " ч " + (loss % 60) + " мин</b></span>");
    } else {
      const daysToSummer = Math.round((nextJun - today) / 86400000);
      parts.push("<span>До самого длинного дня <b>" + daysToSummer + " " + plural(daysToSummer, "день", "дня", "дней") + "</b></span>");
    }
  }
  // гражданские сумерки: солнце выше −6° — локальный скан высоты с шагом 5 мин
  const dayStart = new Date(data.daily.time[T] + "T00:00:00");
  let dawn = null, dusk = null, above = 0;
  let prevAbove = solarElev(p.latitude, p.longitude, dayStart) > -6;
  if (prevAbove) above++;
  for (let m = 5; m <= 1440; m += 5) {
    const isAbove = solarElev(p.latitude, p.longitude, new Date(dayStart.valueOf() + m * 60000)) > -6;
    if (isAbove) above++;
    if (isAbove && !prevAbove && dawn == null) dawn = m;
    if (!isAbove && prevAbove) dusk = m;
    prevAbove = isAbove;
  }
  if (above >= 288) parts.push("<span>Сумерки не наступают — полярный день</span>");
  else if (above === 0) parts.push("<span>Солнце не поднимается выше −6° — полярная ночь</span>");
  else parts.push("<span>Светло (солнце выше −6°): с <b>" + fmtMin(dawn || 0) + "</b> до <b>" +
    fmtMin(dusk || 0) + "</b></span>");
  els.sunExtra.innerHTML = parts.join("");
}

/* ---------- индекс самочувствия (метеолабильность) ---------- */
function renderHealth(data) {
  const hs = data.hourly;
  const cs = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= data.current.time.slice(0, 13)), 0);
  let score = 0;
  const why = [];
  const pNow = hs.surface_pressure[cs];
  const p3 = hs.surface_pressure[Math.max(cs - 3, 0)];
  if (pNow != null && p3 != null) {
    const dp = Math.abs(pNow - p3);
    if (dp >= 4) { score += 2; why.push("резкий скачок давления"); }
    else if (dp >= 2) { score += 1; why.push("заметный ход давления"); }
  }
  const rh = data.current.relative_humidity_2m;
  if (rh != null && (rh >= 85 || rh <= 30)) { score += 1; why.push(rh >= 85 ? "очень высокая влажность" : "сухой воздух"); }
  if (data.daily.temperature_2m_max[1] - data.daily.temperature_2m_min[1] >= 12) { score += 1; why.push("большой перепад температур"); }
  if (data.current.wind_gusts_10m != null && data.current.wind_gusts_10m >= 40) { score += 1; why.push("сильные порывы ветра"); }
  // мигренный риск: ход давления за 12 часов (главный триггер) + ветер
  let migraine = "";
  const p12 = hs.surface_pressure[Math.max(cs - 12, 0)];
  if (pNow != null && p12 != null) {
    const dP12 = Math.abs(pNow - p12) * 0.750062; // мм рт. ст.
    if (dP12 >= 4) {
      migraine = ' · <span class="mig">Мигрень-триггер: давление ' + (pNow > p12 ? "выросло" : "упало") +
        " на " + round(dP12) + " мм за 12 ч</span>";
    }
  }
  const verdict = score <= 1 ? "<b>Низкий риск</b> — самочувствию ничего не мешает"
    : score === 2 ? "<b>Умеренный риск</b> — возможна лёгкая метеолабильность"
    : "<b>Повышенный риск</b> — погода давит, поберегите себя";
  els.healthRes.innerHTML = verdict + (why.length ? " · " + why.join(", ") : "") + migraine;
}

/* ---------- рекорды недели (в карточке осадков) ---------- */
function renderRecords(data) {
  const d = data.daily;
  const n = Math.min(7, d.time.length - 1);
  if (n < 2 || !d.wind_gusts_10m_max) { els.rain7Records.hidden = true; return; }
  let iG = 1, iW = 1, iC = 1;
  for (let i = 1; i <= n; i++) {
    if (d.wind_gusts_10m_max[i] != null && d.wind_gusts_10m_max[i] > d.wind_gusts_10m_max[iG]) iG = i;
    if (d.temperature_2m_max[i] > d.temperature_2m_max[iW]) iW = i;
    if (d.temperature_2m_min[i] < d.temperature_2m_min[iC]) iC = i;
  }
  els.rain7Records.innerHTML = "Рекорды недели: порывы до <b>" + round(uW(d.wind_gusts_10m_max[iG])) + W_UNIT() +
    "</b> · теплее всего " + dayLabel(d.time[iW]).name.toLowerCase() + " (<b>" + round(uT(d.temperature_2m_max[iW])) + "°</b>)" +
    " · холоднее " + dayLabel(d.time[iC]).name.toLowerCase() + " (<b>" + round(uT(d.temperature_2m_min[iC])) + "°</b>)";
  els.rain7Records.hidden = false;
}

/* ---------- климат-норма дня за 10 лет (archive API) ---------- */
async function loadClimate(place) {
  els.climateRow.hidden = true;
  const data = state.lastData;
  if (!data || !data.daily || !data.daily.time[1]) return;
  const md = data.daily.time[1].slice(5); // «12-29»
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    start_date: "2016-01-01",
    end_date: "2025-12-31",
    daily: "temperature_2m_max,temperature_2m_min",
    timezone: "auto",
  });
  try {
    const d = await fetchJson("https://archive-api.open-meteo.com/v1/archive?" + params);
    const t = d.daily.time;
    let sMax = 0, sMin = 0, n = 0;
    for (let i = 0; i < t.length; i++) {
      if (t[i].slice(5) !== md) continue;
      if (d.daily.temperature_2m_max[i] == null || d.daily.temperature_2m_min[i] == null) continue;
      sMax += d.daily.temperature_2m_max[i];
      sMin += d.daily.temperature_2m_min[i];
      n++;
    }
    if (!n) return;
    const normLo = round(sMin / n), normHi = round(sMax / n);
    const todayMean = (data.daily.temperature_2m_max[1] + data.daily.temperature_2m_min[1]) / 2;
    const diff = round(todayMean - (sMax + sMin) / (2 * n));
    els.climateRow.innerHTML = "Норма за 10 лет (" + n + " лет): <b>" + normLo + "…+" + normHi + "°</b> · сегодня " +
      (diff === 0 ? "в пределах нормы" : "на <b>" + Math.abs(diff) + "°</b> " + (diff > 0 ? "теплее" : "холоднее") + " нормы");
    els.climateRow.hidden = false;
    // заметное отклонение от нормы — короткой строкой в hero
    if (Math.abs(diff) >= 3) {
      const line = document.createElement("div");
      line.innerHTML = 'К норме — <b class="' + (diff > 0 ? "warm" : "cold") + '">' +
        (diff > 0 ? "+" : "−") + Math.abs(diff) + "°</b>";
      els.heroCmp.appendChild(line);
    }
  } catch { /* тихо: карточка необязательна */ }
}

/* ---------- сводка избранных городов (батч-запрос) ---------- */
async function loadFavs() {
  const favs = getFavs().slice(0, 8);
  if (!favs.length) { els.cardFavs.hidden = true; return; }
  const params = new URLSearchParams({
    latitude: favs.map((p) => p.latitude).join(","),
    longitude: favs.map((p) => p.longitude).join(","),
    current: "temperature_2m,weather_code",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const arr = Array.isArray(d) ? d : [d];
    els.favsList.innerHTML = favs.map((p, i) => {
      const c = arr[i] && arr[i].current;
      if (!c) return "";
      const info = wmoInfo(c.weather_code);
      let delta = "";
      if (state.lastData && state.lastData.current.temperature_2m != null && c.temperature_2m != null) {
        const df = round(uT(c.temperature_2m) - uT(state.lastData.current.temperature_2m));
        if (df !== 0) delta = ' <span class="' + (df > 0 ? "warm" : "cold") + '">' +
          (df > 0 ? "+" : "−") + Math.abs(df) + "°</span>";
      }
      return '<button type="button" class="fav-row" data-i="' + i + '">' + ico(info.icon) +
        '<span class="fav-name">' + p.name + "</span><b>" + round(uT(c.temperature_2m)) + "°</b>" + delta + "</button>";
    }).join("");
    els.cardFavs.hidden = !els.favsList.children.length;
  } catch { /* тихо */ }
}

els.favsList.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-row");
  if (!btn) return;
  const p = getFavs().slice(0, 8)[Number(btn.dataset.i)];
  if (!p) return;
  buzz();
  window.scrollTo({ top: 0, behavior: "smooth" });
  loadWeather(p);
});

/* ---------- лёд на водоёме: морозо-дни → оценка толщины льда ---------- */
async function loadIce(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "temperature_2m_max,temperature_2m_min",
    past_days: "7",
    forecast_days: "8",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const dd = d.daily;
    if (!dd || !dd.time || dd.time.length < 14) throw new Error("нет данных");
    const avg = (i) => (dd.temperature_2m_max[i] + dd.temperature_2m_min[i]) / 2;
    // накопленный мороз (FDD) за прошлую неделю и прогнозную
    let fddPast = 0, fddFuture = 0;
    for (let i = 0; i < 7; i++) fddPast += Math.max(0, -avg(i));
    for (let i = 7; i < 14; i++) fddFuture += Math.max(0, -avg(i));
    if (fddPast < 8) { els.cardIce.hidden = true; return; } // льда по сути нет
    // формула Стефана (грубая): h ≈ 1.3·√FDD, см — без снега; со снегом тоньше
    const snowPenalty = state.snow30Total >= 5 ? 0.85 : 1;
    const h = Math.round(1.3 * Math.sqrt(fddPast) * snowPenalty);
    const verdict = h < 7 ? '<span class="uv-no">Лёд ненадёжный — на водоём нельзя</span>'
      : h < 12 ? '<span class="mig">Лёд ~' + h + " см — можно только у берега и с проверкой пешнёй</span>"
      : '<span class="uv-yes">Лёд ~' + h + " см — пешие прогулки допустимы, но осторожно</span>";
    const trend = fddFuture > fddPast * 0.6 ? "лёд продолжает крепнуть"
      : fddFuture > 0 ? "крепление замедлилось" : "начнёт таять";
    els.iceNote.innerHTML = "<b>Морозо-дни за неделю: " + Math.round(fddPast) + "</b><br>" +
      verdict + "<br>Прогноз: " + trend +
      (state.snow30Total >= 5 ? " · снег на льду замедляет нарастание" : "");
    els.cardIce.hidden = false;
  } catch {
    els.cardIce.hidden = true;
  }
}

/* ---------- эта неделя против прошлой (daily past_days=7) ---------- */
async function loadWeekVsLast(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "temperature_2m_max,temperature_2m_min",
    past_days: "7",
    forecast_days: "8",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const dd = d.daily;
    if (!dd || !dd.time || dd.time.length < 14) throw new Error("нет данных");
    const mean = (from, to) => {
      let s = 0, n = 0;
      for (let i = from; i < to; i++) {
        if (dd.temperature_2m_max[i] != null) s += (dd.temperature_2m_max[i] + dd.temperature_2m_min[i]) / 2, n++;
      }
      return n ? s / n : null;
    };
    const prev = mean(0, 7), now = mean(7, 14);
    if (prev == null || now == null) throw new Error("нет данных");
    const diff = round(uT(now) - uT(prev));
    if (Math.abs(diff) < 1) { els.weekVs.hidden = true; return; }
    els.weekVs.innerHTML = "К прошлой неделе: <b class=\"" + (diff > 0 ? "warm" : "cold") + "\">" +
      (diff > 0 ? "+" : "−") + Math.abs(diff) + "°</b> к средней температуре";
    els.weekVs.hidden = false;
  } catch {
    els.weekVs.hidden = true;
  }
}

/* ---------- гардероб на неделю: что носить в каждый день ---------- */
function renderWardrobe(data) {
  const daily = data.daily;
  if (!daily || !daily.time || daily.time.length < 3) { els.cardWardrobe.hidden = true; return; }
  const rows = [];
  for (let i = 1; i <= Math.min(7, daily.time.length - 1); i++) {
    const tmax = daily.temperature_2m_max[i], tmin = daily.temperature_2m_min[i];
    if (tmax == null) continue;
    const f = (tmax + tmin) / 2;
    let cloth = f <= -15 ? "пуховик и перчатки"
      : f <= -5 ? "зимняя куртка"
      : f <= 2 ? "тёплая куртка"
      : f <= 10 ? "демисезонное"
      : f <= 17 ? "свитер"
      : f <= 25 ? "лёгкое" : "летнее";
    const icons = [f <= 2 ? "snow" : f <= 17 ? "cloud" : "sun-small"];
    const pop = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] || 0 : 0;
    if (pop >= 50) { cloth += ", зонт"; icons.push("umbrella"); }
    const dt = new Date(daily.time[i] + "T12:00:00");
    rows.push('<div class="wr-row">' +
      '<span class="wr-day">' + (i === 1 ? "Сегодня" : DAYS[dt.getDay()].toLowerCase()) + " " + dt.getDate() + "</span>" +
      '<span class="wr-icons">' + icons.map((n) => ico(n, "wr-ico")).join("") + "</span>" +
      "<span>" + round(uT(tmin)) + "…" + round(uT(tmax)) + "° · " + cloth + "</span></div>");
  }
  if (rows.length < 3) { els.cardWardrobe.hidden = true; return; }
  els.wardrobeGrid.innerHTML = rows.join("");
  els.cardWardrobe.hidden = false;
}

/* ---------- грибы: тёпло + дожди за неделю ---------- */
function renderMushroom(data) {
  const mon = new Date(data.current.time).getMonth(); // 0 = январь
  const daily = data.daily;
  const tmax = daily ? daily.temperature_2m_max[1] : null;
  const total = state.rain7Total || 0;
  if (total < 12 || mon < 3 || mon > 9 || tmax == null || tmax < 8 || tmax > 30) {
    els.cardMushroom.hidden = true;
    return;
  }
  const dry = [];
  if (daily && daily.precipitation_sum) {
    for (let i = 1; i <= Math.min(5, daily.time.length - 1); i++) {
      if ((daily.precipitation_sum[i] || 0) < 0.5 &&
          (!daily.precipitation_probability_max || (daily.precipitation_probability_max[i] || 0) < 40)) {
        dry.push(i);
      }
    }
  }
  let when = "сухой день — ходить за грибами";
  if (dry.length) {
    const i = dry[0];
    const dt = new Date(daily.time[i] + "T12:00:00");
    when = DAYS[dt.getDay()].toLowerCase() + " (" + dt.getDate() + " " + MONTHS_GEN[dt.getMonth()] + ") — сухо, самое время";
  }
  els.mushroomNote.innerHTML = "<b>Грибной сезон открыт:</b> за неделю выпало " +
    (round(total * 10) / 10) + " мм, тепло — лисички и опята подтянулись.<br>" + when + ".";
  els.cardMushroom.hidden = false;
}

/* ---------- дачник: полив по ET0, грунт, GDD, фитофтора ---------- */
function renderDacha(data) {
  const daily = data.daily;
  const hourly = data.hourly;
  if (!daily || !daily.time || daily.time.length < 3) { els.cardDacha.hidden = true; return; }
  const parts = [];

  // 1) полив: суммарный ET0 недели против осадков той же недели
  if (daily.et0_fao_evapotranspiration && daily.precipitation_sum) {
    let et0 = 0, rain = 0;
    for (let i = 1; i <= Math.min(7, daily.time.length - 1); i++) {
      et0 += daily.et0_fao_evapotranspiration[i] || 0;
      rain += daily.precipitation_sum[i] || 0;
    }
    const deficit = et0 - rain;
    if (deficit > 3) {
      parts.push("<b>Полив:</b> за неделю растениям нужно ~" + round(et0) +
        " мм воды, осадков выпадет " + round(rain) + " мм — добор <b>" + round(deficit) +
        " л/м²</b> (лейка 10 л на м²).");
    } else {
      parts.push("<b>Полив:</b> осадков хватает — за неделю " + round(rain) +
        " мм против расхода ~" + round(et0) + " мм.");
    }
  }

  // 2) грунт: температура и влага верхних 7 см сейчас
  const cur = data.current;
  const cIdx = Math.max(hourly.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  const soilT = hourly.soil_temperature_0_to_7cm ? hourly.soil_temperature_0_to_7cm[cIdx] : null;
  const soilM = hourly.soil_moisture_0_to_7cm ? hourly.soil_moisture_0_to_7cm[cIdx] : null;
  if (soilT != null) {
    const sow = soilT >= 8 ? " — можно сеять холодостойкое" : " — рано сеять, холодно всходам";
    parts.push("<b>Грунт (7 см):</b> " + round(soilT) + "°" + sow +
      (soilM != null ? ", влага " + round(soilM * 100) + "%" : "") + ".");
  }

  // 3) риск грибковых болезней: тёплые влажные часы за 48 ч
  if (hourly.relative_humidity_2m && hourly.temperature_2m) {
    let wet = 0;
    for (let i = cIdx; i < Math.min(cIdx + 48, hourly.time.length); i++) {
      const t = hourly.temperature_2m[i], rh = hourly.relative_humidity_2m[i];
      if (t != null && rh != null && rh >= 80 && t >= 15 && t <= 28) wet++;
    }
    if (wet >= 10) {
      parts.push("<b>Фитофтора/мучнистая роса:</b> " + wet +
        " ч тёплой сырости за 2 дня — профилактика (проветривание, бордоская жидкость) уместна.");
    }
  }

  // 3½) теплица/парник: на солнце внутри на 10–15° теплее воздуха
  const dTmax = daily.temperature_2m_max ? daily.temperature_2m_max[1] : null;
  const dTmin = daily.temperature_2m_min ? daily.temperature_2m_min[1] : null;
  if (dTmax != null && dTmax >= 18 && (daily.precipitation_sum ? daily.precipitation_sum[1] || 0 : 0) < 2) {
    parts.push("<b>Теплица днём:</b> внутри нагреется до ~" + round(uT(dTmax + 12)) +
      "° — приоткройте форточки, иначе сварите рассаду.");
  }
  if (dTmin != null && dTmin <= 2 && dTmin > -10) {
    parts.push("<b>Парник ночью:</b> около " + round(uT(dTmin)) + "° — риск заморозка, " +
      (dTmin <= 0 ? "занесите спанбонд и бочки с водой (вода отдаёт тепло)." : "держите укрывной материал наготове."));
  }

  // 4) GDD base 10: от 1 апреля (archive) + прогноз — стадия сезона
  if (state.gddPast != null && state.gddForecast != null) {
    const gdd = state.gddPast + state.gddForecast;
    let stage;
    if (gdd < 100) stage = "ранняя весна — рассада под лампой";
    else if (gdd < 250) stage = "сев холодостойких: редис, горох, зелень";
    else if (gdd < 400) stage = "картофель и лук в срок";
    else if (gdd < 700) stage = "бутонизация и первые всходы теплолюбивых";
    else if (gdd < 1000) stage = "цветение и первый урожай";
    else stage = "разгар сезона — сбор и заготовки";
    parts.push("<b>Тепло сезона (GDD+10):</b> " + round(gdd) + " °С-дней — " + stage + ".");
  }

  if (parts.length < 2) { els.cardDacha.hidden = true; return; }
  els.dachaNote.innerHTML = parts.join("<br>");
  drawDachaSpark(data, cIdx);
  els.cardDacha.hidden = false;
}

// спарклайн: температура почвы (линия) и её влага (столбики) на 7 дней
function drawDachaSpark(data, cIdx) {
  const cv = els.dachaSpark;
  if (!cv || !data.hourly.soil_temperature_0_to_7cm) return;
  const W = cv.clientWidth || 300, H = 90;
  cv.width = W * 2; cv.height = H * 2;
  const ctx = cv.getContext("2d");
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const hs = data.hourly.soil_temperature_0_to_7cm, ms = data.hourly.soil_moisture_0_to_7cm;
  const n = Math.min(7 * 24, hs.length - cIdx);
  if (n < 12) return;
  const temps = [], moist = [];
  for (let i = 0; i < n; i++) {
    temps.push(hs[cIdx + i]);
    if (ms) moist.push(ms[cIdx + i]);
  }
  let tMin = Math.min.apply(null, temps), tMax = Math.max.apply(null, temps);
  if (tMax - tMin < 2) { tMax += 1; tMin -= 1; }
  const pad = 14;
  const X = (i) => (i / (n - 1)) * (W - pad * 2) + pad;
  const Y = (t) => H - pad - ((t - tMin) / (tMax - tMin)) * (H - pad * 2);
  // столбики влаги
  if (moist.length) {
    let mMax = Math.max.apply(null, moist) || 1;
    ctx.fillStyle = "rgba(110,190,255,0.35)";
    for (let i = 0; i < n; i += 3) {
      const h = (moist[i] / mMax) * (H - pad * 2) * 0.5;
      ctx.fillRect(X(i) - 2, H - pad - h, 4, h);
    }
  }
  // линия температуры почвы
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2; ctx.beginPath();
  temps.forEach((t, i) => (i ? ctx.lineTo(X(i), Y(t)) : ctx.moveTo(X(i), Y(t))));
  ctx.stroke();
  // подписи
  ctx.fillStyle = "rgba(245,247,250,0.75)"; ctx.font = "10px system-ui";
  ctx.fillText(round(tMax) + "°", pad, pad - 2);
  ctx.fillText("грунт " + round(tMin) + "…" + round(tMax) + "° / влага", pad + 30, H - 3);
}

// GDD: тепло от 1 апреля (archive до вчера) + сегодня/прогноз (forecast); вызывается фоном
async function loadGdd(place) {
  const now = new Date();
  const y = now.getFullYear();
  const start = y + "-04-01";
  const todayIso = now.toISOString().slice(0, 10);
  const end = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
  const base = { latitude: place.latitude, longitude: place.longitude, daily: "temperature_2m_max,temperature_2m_min", timezone: "auto" };
  const qs = (o) => { const p = new URLSearchParams(); Object.keys(o).forEach((k) => p.set(k, o[k])); return p; };
  try {
    const [past, fut] = await Promise.all([
      fetchJson("https://archive-api.open-meteo.com/v1/archive?" + qs(Object.assign({}, base, { start_date: start, end_date: end }))),
      fetchJson(FORECAST_URL + "?" + qs(Object.assign({}, base, { past_days: 6, forecast_days: 7 }))),
    ]);
    const acc = (d, minDate) => {
      if (!d || !d.daily || !d.daily.time) return null;
      let s = 0, any = false;
      d.daily.time.forEach((t, i) => {
        if (t < start) return; // до начала сезона
        if (minDate && t < minDate) return; // хвост сезона покрывает прогноз
        const mx = d.daily.temperature_2m_max[i], mn = d.daily.temperature_2m_min[i];
        if (mx == null || mn == null) return;
        s += Math.max(0, (mx + mn) / 2 - 10); any = true;
      });
      return any ? s : null;
    };
    state.gddPast = acc(past, null);
    state.gddForecast = acc(fut, todayIso);
    if (state.lastData) renderDacha(state.lastData);
  } catch {
    state.gddPast = null; state.gddForecast = null;  }
}

// недельная точность модели: MAE дневных максимумов, прогноз (historical-forecast) против факта (archive)
async function loadAccuracyWeek(place) {
  const now = new Date();
  const fmt = (d) => d.toISOString().slice(0, 10);
  const start = fmt(new Date(now.getTime() - 14 * 86400000));
  const end = fmt(new Date(now.getTime() - 8 * 86400000));
  const q = { latitude: place.latitude, longitude: place.longitude, daily: "temperature_2m_max", timezone: "auto", start_date: start, end_date: end };
  try {
    const p = new URLSearchParams(); Object.keys(q).forEach((k) => p.set(k, q[k]));
    const [fc, act] = await Promise.all([
      fetchJson("https://historical-forecast-api.open-meteo.com/v1/forecast?" + p),
      fetchJson("https://archive-api.open-meteo.com/v1/archive?" + p),
    ]);
    if (!fc.daily || !act.daily || !fc.daily.time || !act.daily.time) throw new Error("нет данных");
    let sum = 0, n = 0;
    fc.daily.time.forEach((t, i) => {
      const j = act.daily.time.indexOf(t);
      if (j < 0) return;
      const a = fc.daily.temperature_2m_max[i], b = act.daily.temperature_2m_max[j];
      if (a == null || b == null) return;
      sum += Math.abs(a - b); n++;
    });
    if (n < 4 || sum / n > 15) { els.accNote.hidden = true; return; }
    const mae = Math.round((sum / n) * 10) / 10;
    els.accNote.innerHTML = "Точность модели на прошлой неделе: <b>±" + mae.toFixed(1) + "°</b> по дневным максимумам";
    els.accNote.hidden = false;
  } catch {
    els.accNote.hidden = true;
  }
}

function renderTrendExtras(data) {
  if (!els.trendExtra) return;
  const d = data && data.daily;
  if (!d || !d.time) { els.trendExtra.hidden = true; return; }
  const parts = [];
  // погода как в городе-двойнике (по текущей температуре)
  if (state.cityTwin) {
    const tw = state.cityTwin;
    parts.push("Погода как в <b>" + tw.name + "</b> (там " + (tw.temp >= 0 ? "+" : "") + round(uT(tw.temp)) + "°)");
  }
  // сезонная аномалия (Seasonal API, среднее за 4 недели)
  if (state.seasonAnomaly != null) {
    const a = state.seasonAnomaly;
    parts.push("Месяц вперёд: " + (a >= 0 ? "теплее" : "холоднее") + " нормы на <b>" + Math.abs(Math.round(a * 10) / 10) + "°</b>");
  }
  // дни без дождя подряд (архив)
  if (state.dryStreak != null && state.dryStreak >= 2) {
    parts.push("Сухо уже <b>" + state.dryStreak + "</b> " +
      plural(state.dryStreak, "день", "дня", "дней") + " подряд" +
      (state.dryBest > state.dryStreak ? " · рекорд " + state.dryBest + " за 2 мес" : ""));
  }
  // рекорды 16 дней
  const n = Math.min(d.time.length, 16);
  if (n >= 5 && d.temperature_2m_max && d.temperature_2m_min && d.wind_speed_10m_max && d.precipitation_sum) {
    let iW = -1, iC = -1, iWi = -1, iR = -1;
    for (let i = 1; i < n; i++) {
      if (d.temperature_2m_max[i] != null && (iW < 0 || d.temperature_2m_max[i] > d.temperature_2m_max[iW])) iW = i;
      if (d.temperature_2m_min[i] != null && (iC < 0 || d.temperature_2m_min[i] < d.temperature_2m_min[iC])) iC = i;
      if (d.wind_speed_10m_max[i] != null && (iWi < 0 || d.wind_speed_10m_max[i] > d.wind_speed_10m_max[iWi])) iWi = i;
      if (d.precipitation_sum[i] != null && (iR < 0 || d.precipitation_sum[i] > d.precipitation_sum[iR])) iR = i;
    }
    if (iW > 0 || iC > 0) {
      const nm = (i) => i === 1 ? "сегодня" : new Date(d.time[i]).getDate() + " " + MONTHS[new Date(d.time[i]).getMonth()];
      const rec = [];
      if (iW > 0 && iW !== iC) rec.push("теплее всего " + nm(iW) + " (+" + round(d.temperature_2m_max[iW]) + "°)");
      if (iC > 0 && iC !== iW) rec.push("холоднее всего " + nm(iC) + " (" + round(d.temperature_2m_min[iC]) + "°)");
      if (iR > 0 && d.precipitation_sum[iR] >= 3) rec.push("самый дождливый — " + nm(iR) + " (" + round(d.precipitation_sum[iR]) + " мм)");
      if (iWi > 0 && d.wind_speed_10m_max[iWi] >= 40) rec.push("самый ветреный — " + nm(iWi) + " (" + round(d.wind_speed_10m_max[iWi]) + " км/ч)");
      if (rec.length) parts.push("Рекорды 16 дней: " + rec.join(", "));
    }
  }
  // топ-3 дня для улицы
  if (d.temperature_2m_max && d.temperature_2m_min && d.precipitation_sum && d.wind_speed_10m_max && n >= 5) {
    const scored = [];
    for (let i = 1; i < Math.min(n, 8); i++) {
      const mx = d.temperature_2m_max[i], mn = d.temperature_2m_min[i];
      const pr = d.precipitation_sum[i] || 0, wnd = d.wind_speed_10m_max[i] || 0;
      if (mx == null || mn == null) continue;
      let s = 10 - Math.abs((mx + mn) / 2 - 19);
      if (mx > 28 || mn < -5) s -= 4;
      s -= Math.min(pr * 2, 6);
      s -= Math.min(Math.max(wnd - 20, 0) / 10, 3);
      scored.push({ i, s, mx, pr });
    }
    scored.sort((a, b) => b.s - a.s);
    const top = scored.slice(0, 3).filter((x) => x.pr < 2).map((x) => {
      const dt = new Date(d.time[x.i]);
      return (x.i === 1 ? "сегодня" : DAYS[dt.getDay()].toLowerCase() + " " + dt.getDate());
    });
    if (top.length >= 2) parts.push("Лучшие дни для улицы: <b>" + top.join(", ") + "</b>");
  }
  // отопление можно выключить: 3 дня подряд средняя >= +10
  if (d.temperature_2m_max && d.temperature_2m_min && n >= 5) {
    let run = 0, first = -1;
    for (let i = 1; i < n; i++) {
      const mx = d.temperature_2m_max[i], mn = d.temperature_2m_min[i];
      if (mx != null && mn != null && (mx + mn) / 2 >= 10) { if (!run) first = i; run++; if (run >= 3) break; }
      else run = 0;
    }
    if (run >= 3 && first >= 0) {
      const dt = new Date(d.time[first]);
      parts.push("С " + dt.getDate() + " " + MONTHS[dt.getMonth()] + " средняя держится выше +10° три дня подряд — отопление можно выключить");
    }
  }
  if (!parts.length) { els.trendExtra.hidden = true; return; }
  els.trendExtra.innerHTML = parts.join(" · ");
  els.trendExtra.hidden = false;
}

async function loadSeasonal(place) {
  state.seasonAnomaly = null;
  try {
    const q = { latitude: place.latitude, longitude: place.longitude, weekly: "temperature_2m_anomaly" };
    const p = new URLSearchParams(); Object.keys(q).forEach((k) => p.set(k, q[k]));
    const j = await fetchJson("https://seasonal-api.open-meteo.com/v1/seasonal?" + p);
    const arr = j && j.weekly && j.weekly.temperature_2m_anomaly;
    if (!Array.isArray(arr) || arr.length < 4) return;
    const vals = arr.slice(0, 4).filter((v) => v != null);
    if (!vals.length) return;
    state.seasonAnomaly = vals.reduce((s, v) => s + v, 0) / vals.length;
    if (state.lastData) renderTrendExtras(state.lastData);
  } catch { /* сезонная модель недоступна */ }
}

/* ---------- сколько дней подряд без дождя (архив, осадки < 1 мм) ---------- */
async function loadDryStreak(place) {
  state.dryStreak = null;
  state.dryBest = null;
  const now = new Date();
  const fmt = (d) => d.toISOString().slice(0, 10);
  const start = fmt(new Date(now.getTime() - 60 * 86400000));
  const end = fmt(new Date(now.getTime() - 86400000));   // архив доступен до вчера
  try {
    const q = {
      latitude: place.latitude, longitude: place.longitude,
      daily: "precipitation_sum", timezone: "auto", start_date: start, end_date: end,
    };
    const p = new URLSearchParams();
    Object.keys(q).forEach((k) => p.set(k, q[k]));
    const j = await fetchJson("https://archive-api.open-meteo.com/v1/archive?" + p);
    const tm = j.daily && j.daily.time, pr = j.daily && j.daily.precipitation_sum;
    if (!tm || !pr || !tm.length) return;
    const dry = (i) => pr[i] != null && pr[i] < 1;
    let streak = 0;
    for (let i = tm.length - 1; i >= 0 && dry(i); i--) streak++;
    let best = 0, run = 0;
    for (let i = 0; i < tm.length; i++) {
      if (dry(i)) { run++; if (run > best) best = run; } else run = 0;
    }
    state.dryStreak = streak;
    state.dryBest = best;
    if (state.lastData) renderTrendExtras(state.lastData);
  } catch { /* архив недоступен */ }
}

/* ---------- погода как в городе-двойнике (эталонные города одним запросом) ---------- */
const CITY_TWINS = [
  { name: "Сочи", lat: 43.6, lon: 39.73 }, { name: "Ялте", lat: 44.5, lon: 34.17 },
  { name: "Краснодаре", lat: 45.04, lon: 38.98 }, { name: "Ростове", lat: 47.23, lon: 39.72 },
  { name: "Калининграде", lat: 54.71, lon: 20.51 }, { name: "Москве", lat: 55.75, lon: 37.62 },
  { name: "Казани", lat: 55.79, lon: 49.11 }, { name: "Петербурге", lat: 59.94, lon: 30.31 },
  { name: "Екатеринбурге", lat: 56.84, lon: 60.61 }, { name: "Сургуте", lat: 61.25, lon: 73.42 },
  { name: "Новосибирске", lat: 55.03, lon: 82.92 }, { name: "Мурманске", lat: 68.97, lon: 33.08 },
];
async function loadCityTwin(place, curTemp) {
  state.cityTwin = null;
  if (curTemp == null) return;
  try {
    const lats = CITY_TWINS.map((c) => c.lat).join(",");
    const lons = CITY_TWINS.map((c) => c.lon).join(",");
    const j = await fetchJson(FORECAST_URL + "?latitude=" + lats + "&longitude=" + lons + "&current=temperature_2m");
    const list = Array.isArray(j) ? j : [j];
    // не сравнивать город с самим собой (близкие координаты)
    const isSelf = (i) => Math.abs(CITY_TWINS[i].lat - place.latitude) < 0.6 &&
      Math.abs(CITY_TWINS[i].lon - place.longitude) < 0.8;
    let best = null;
    list.forEach((item, i) => {
      if (isSelf(i)) return;
      if (!item.current || item.current.temperature_2m == null) return;
      const dt = Math.abs(item.current.temperature_2m - curTemp);
      if (!best || dt < best.dt) best = { dt, name: CITY_TWINS[i].name, temp: item.current.temperature_2m };
    });
    if (!best) return;
    state.cityTwin = best;
    if (state.lastData) renderTrendExtras(state.lastData);
  } catch { /* двойник недоступен */ }
}

/* ---------- неделя против климатической нормы (archive API) ---------- */
async function loadWeekNorm(place) {
  els.weekNorm.hidden = true;
  els.weekNorm.innerHTML = "";
  const data = state.lastData;
  if (!data || !data.daily || !data.daily.time[1]) return;
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "temperature_2m_max",
    start_date: "2016-01-01",
    end_date: "2025-12-31",
    timezone: "auto",
  });
  try {
    const d = await fetchJson("https://archive-api.open-meteo.com/v1/archive?" + params);
    const t = d.daily.time, tmax = d.daily.temperature_2m_max;
    // норма Tmax для каждой из 7 дат: среднее по годам того же числа месяца
    const cells = [];
    for (let i = 1; i <= Math.min(7, data.daily.time.length - 1); i++) {
      const md = data.daily.time[i].slice(5), real = data.daily.temperature_2m_max[i];
      if (real == null) continue;
      const vals = [];
      for (let k = 0; k < t.length; k++) {
        if (t[k].slice(5) === md && tmax[k] != null) vals.push(tmax[k]);
      }
      if (!vals.length) continue;
      const norm = vals.reduce((a, b) => a + b, 0) / vals.length;
      const diff = Math.round(uT(real) - uT(norm));
      const dt = new Date(data.daily.time[i] + "T12:00:00");
      cells.push('<span>' + DAYS[dt.getDay()] + ' <b class="' +
        (diff > 0 ? "warm" : diff < 0 ? "cold" : "") + '">' +
        (diff > 0 ? "+" : diff < 0 ? "−" : "±") + Math.abs(diff) + "°</b></span>");
    }
    if (cells.length < 4) return;
    // климат-декада: средняя Tmax этой даты в 2016–2020 против 2021–2025
    let sOld = 0, nOld = 0, sNew = 0, nNew = 0;
    for (let i = 1; i <= Math.min(7, data.daily.time.length - 1); i++) {
      const md = data.daily.time[i].slice(5);
      for (let k = 0; k < t.length; k++) {
        if (t[k].slice(5) !== md || tmax[k] == null) continue;
        if (Number(t[k].slice(0, 4)) <= 2020) { sOld += tmax[k]; nOld++; }
        else { sNew += tmax[k]; nNew++; }
      }
    }
    if (nOld && nNew) {
      const dec = round(uT(sNew / nNew) - uT(sOld / nOld));
      if (Math.abs(dec) >= 0.5) {
        cells.push('<span class="wn-head">Климат: 2021–25 vs 2016–20 <b class="' +
          (dec > 0 ? "warm" : "cold") + '">' + (dec > 0 ? "+" : "−") + Math.abs(dec) + "°</b></span>");
      }
    }
    els.weekNorm.innerHTML = "<span class='wn-head'>Против нормы:</span>" + cells.join("");
    els.weekNorm.hidden = false;
  } catch { /* тихо: карточка необязательна */ }
}

/* ---------- неделя в избранных городах (батч-запрос, сетка) ---------- */
async function loadFavWeek() {
  els.cardFavWeek.hidden = true;
  const favs = getFavs().slice(0, 6);
  if (!favs.length) return;
  const params = new URLSearchParams({
    latitude: favs.map((p) => p.latitude).join(","),
    longitude: favs.map((p) => p.longitude).join(","),
    daily: "weather_code,temperature_2m_max,precipitation_probability_max",
    forecast_days: "8",
    timezone: "auto",
  });
  try {
    const res = await fetchJson(FORECAST_URL + "?" + params);
    const arr = Array.isArray(res) ? res : [res];
    if (!arr[0] || !arr[0].daily) return;
    const dd = arr[0].daily, nd = Math.min(7, dd.time.length - 1);
    if (nd < 3) return;
    let html = '<span class="fw-head"></span>';
    for (let j = 1; j <= nd; j++) {
      const dt = new Date(dd.time[j] + "T12:00:00");
      html += '<span class="fw-head">' + DAYS[dt.getDay()] + " " + dt.getDate() + "</span>";
    }
    html = favs.map((p, i) => {
      const w = arr[i] && arr[i].daily;
      if (!w) return "";
      let row = '<span class="fw-city">' + p.name + "</span>";
      for (let j = 1; j <= nd; j++) {
        if (w.temperature_2m_max[j] == null) { row += '<span class="fw-cell">—</span>'; continue; }
        const info = wmoInfo(w.weather_code[j], true);
        const pop = w.precipitation_probability_max ? w.precipitation_probability_max[j] || 0 : 0;
        row += '<span class="fw-cell">' + (pop >= 40 ? ico(info.icon) + "<br>" : "") +
          "<b>" + round(uT(w.temperature_2m_max[j])) + "°</b></span>";
      }
      return row;
    }).join("");
    els.favWeekGrid.style.gridTemplateColumns = "minmax(64px, auto) repeat(" + nd + ", 1fr)";
    els.favWeekGrid.innerHTML = html;
    els.cardFavWeek.hidden = false;
  } catch { /* тихо: карточка необязательна */ }
}

/* ---------- тренд температуры на неделю (SVG-диапазоны) ---------- */
function renderWeekTrend(data) {
  const d = data.daily;
  // следует за переключателем 7/16 дней в карточке прогноза
  const n = Math.min(state.dayCount, d.time.length - 1);
  if (n < 3) { els.cardWeekTrend.hidden = true; return; }
  const W = 320, H = 150, padX = 26, top = 28, bot = 112;
  const lows = d.temperature_2m_min.slice(1, 1 + n), highs = d.temperature_2m_max.slice(1, 1 + n);
  const mn = Math.min(...lows), mx = Math.max(...highs);
  const span = Math.max(uT(mx) - uT(mn), 1);
  // текстовое описание графика для скринридеров
  els.weekTrend.removeAttribute("aria-hidden");
  els.weekTrend.setAttribute("role", "img");
  els.weekTrend.setAttribute("aria-label", "Тренд на " + n + " дней: от " + round(uT(mn)) + " до " + round(uT(mx)) + " градусов");
  const X = (i) => padX + (i / (n - 1)) * (W - padX * 2);
  const Y = (t) => bot - ((uT(t) - uT(mn)) / span) * (bot - top);
  let hi = "", lo = "";
  for (let i = 0; i < n; i++) {
    hi += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(highs[i]).toFixed(1);
    lo += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(lows[i]).toFixed(1);
  }
  const area = hi + " L " + [...Array(n).keys()].reverse()
    .map((i) => X(i).toFixed(1) + " " + Y(lows[i]).toFixed(1)).join(" L ") + " Z";
  let svg = '<defs><linearGradient id="wtGrad" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="rgba(255,255,255,0.22)"/><stop offset="1" stop-color="rgba(255,255,255,0.03)"/>' +
    "</linearGradient></defs>" +
    '<path d="' + area + '" fill="url(#wtGrad)"/>' +
    '<path d="' + hi + '" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="' + lo + '" fill="none" stroke="rgba(160,200,255,0.85)" stroke-width="2" stroke-linejoin="round"/>';
  for (let i = 0; i < n; i++) {
    const x = X(i).toFixed(1);
    svg += '<text x="' + x + '" y="' + (Y(highs[i]) - 8).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="600" fill="rgba(255,255,255,0.92)">' + round(uT(highs[i])) + "°</text>" +
      '<text x="' + x + '" y="' + (Y(lows[i]) + 17).toFixed(1) + '" text-anchor="middle" font-size="11.5" fill="rgba(190,215,245,0.9)">' + round(uT(lows[i])) + "°</text>" +
      '<text x="' + x + '" y="144" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,0.55)">' + dayLabel(d.time[1 + i]).name + "</text>";
  }
  els.weekTrend.innerHTML = svg;
  // нагрузка на отопление: сумма градусо-дней (порог 18°) за ближайшую неделю
  let gdd = 0;
  for (let i = 1; i <= Math.min(7, d.time.length - 1); i++) {
    const avg = (d.temperature_2m_max[i] + d.temperature_2m_min[i]) / 2;
    if (avg != null && isFinite(avg)) gdd += Math.max(18 - avg, 0);
  }
  els.heatNote.innerHTML = gdd > 0
    ? "Отопление: <b>" + Math.round(gdd) + " градусо-дней</b> за неделю (порог 18°)" +
      (gdd > 60 ? " — печки работают на полную." : gdd > 25 ? " — умеренная нагрузка." : " — почти летний режим.")
    : "";
  els.cardWeekTrend.hidden = false;
}

/* ---------- ближайшие выходные ---------- */
function renderWeekend(data) {
  const d = data.daily;
  const satIdx = d.time.findIndex((t, i) => i >= 1 && new Date(t + "T12:00:00").getDay() === 6);
  if (satIdx < 0 || satIdx + 1 >= d.time.length) { els.cardWeekend.hidden = true; return; }
  const rows = [];
  for (const i of [satIdx, satIdx + 1]) {
    const info = wmoInfo(d.weather_code[i], true);
    const pop = d.precipitation_probability_max && d.precipitation_probability_max[i] != null
      ? '<span class="we-pop">осадки ' + d.precipitation_probability_max[i] + "%</span>" : "";
    rows.push('<div class="we-row">' + ico(info.icon) +
      '<span class="we-day">' + dayLabel(d.time[i]).name + ", " + d.time[i].slice(8, 10) + "." + d.time[i].slice(5, 7) + "</span>" +
      pop + "<b>" + round(uT(d.temperature_2m_min[i])) + "°…" + round(uT(d.temperature_2m_max[i])) + "°</b></div>");
  }
  const daysTo = Math.round((new Date(d.time[satIdx] + "T00:00:00") - new Date(d.time[1] + "T00:00:00")) / 86400000);
  const lead = daysTo === 0 ? "Выходные уже здесь" : daysTo === 1 ? "Завтра выходные!" :
    "До выходных " + daysTo + " " + (daysTo % 10 === 1 && daysTo % 100 !== 11 ? "день" :
      (daysTo % 10 >= 2 && daysTo % 10 <= 4 && (daysTo % 100 < 10 || daysTo % 100 >= 20)) ? "дня" : "дней");
  els.weekendRes.innerHTML = "<div>" + lead + "</div>" + rows.join("");
  els.cardWeekend.hidden = false;
  loadWeekendFavs(data, satIdx);
}

// выходные в избранных городах: теплее ли уехать?
async function loadWeekendFavs(data, satIdx) {
  els.weekendFavs.hidden = true;
  els.weekendFavs.innerHTML = "";
  const favs = getFavs().slice(0, 6);
  if (!favs.length) return;
  const d = data.daily, dayA = d.time[satIdx], dayB = d.time[satIdx + 1];
  const localAvg = ((d.temperature_2m_max[satIdx] + d.temperature_2m_min[satIdx]) / 2 +
    (d.temperature_2m_max[satIdx + 1] + d.temperature_2m_min[satIdx + 1]) / 2) / 2;
  const params = new URLSearchParams({
    latitude: favs.map((p) => p.latitude).join(","),
    longitude: favs.map((p) => p.longitude).join(","),
    daily: "temperature_2m_max,temperature_2m_min",
    start_date: dayA, end_date: dayB, timezone: "auto",
  });
  try {
    const res = await fetchJson(FORECAST_URL + "?" + params);
    const arr = Array.isArray(res) ? res : [res];
    const lines = favs.map((p, i) => {
      const dd = arr[i] && arr[i].daily;
      if (!dd || dd.temperature_2m_max[0] == null) return "";
      const fAvg = ((dd.temperature_2m_max[0] + dd.temperature_2m_min[0]) / 2 +
        (dd.temperature_2m_max[1] + dd.temperature_2m_min[1]) / 2) / 2;
      const df = Math.round(uT(fAvg) - uT(localAvg));
      if (!df) return "";
      return '<div class="we-fav">' + p.name + ": <b>" + round(uT(fAvg)) + "°</b>" +
        ' <span class="' + (df > 0 ? "warm" : "cold") + '">' + (df > 0 ? "теплее на " : "холоднее на ") +
        Math.abs(df) + "°</span></div>";
    }).filter(Boolean);
    if (!lines.length) return;
    els.weekendFavs.innerHTML = "<b>Сравнить выходные:</b>" + lines.join("");
    els.weekendFavs.hidden = false;
  } catch { /* тихо */ }
}

/* ---------- «прогноз сбывается?»: вчерашний прогноз против факта ---------- */
async function loadAccuracy(place) {
  els.accuracyRow.hidden = true;
  const data = state.lastData;
  if (!data || !data.hourly) return;
  const cs = data.hourly.time.findIndex((t) => t.slice(0, 13) >= data.current.time.slice(0, 13));
  const factIdx = cs - 24; // вчера в это же время (past_days=1)
  if (factIdx < 0 || data.hourly.temperature_2m[factIdx] == null) return;
  const yIso = data.daily.time[0];
  const hh = data.current.time.slice(11, 13);
  try {
    const d = await fetchJson("https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=" +
      place.latitude + "&longitude=" + place.longitude + "&start_date=" + yIso + "&end_date=" + yIso +
      "&hourly=temperature_2m,precipitation&timezone=auto");
    const i = d.hourly.time.findIndex((t) => t.slice(11, 13) === hh);
    if (i < 0 || d.hourly.temperature_2m[i] == null) return;
    const promised = d.hourly.temperature_2m[i];
    const fact = data.hourly.temperature_2m[factIdx];
    const err = round(Math.abs(promised - fact));
    let html = "Вчерашний прогноз обещал <b>" + round(uT(promised)) + "°</b>, факт — <b>" +
      round(uT(fact)) + "°</b> (" + (err <= 1 ? "попал точно" : "ошибка " + err + "°") + ")";
    // и осадки: обещанные мм против фактических
    const pProm = d.hourly.precipitation && d.hourly.precipitation[i];
    const pFact = data.hourly.precipitation[factIdx];
    if (pProm != null && pFact != null && (pProm > 0.05 || pFact > 0.05)) {
      html += " · Осадки: обещал <b>" + (round(pProm * 10) / 10) + " мм</b>, факт — <b>" +
        (round(pFact * 10) / 10) + " мм</b>";
    }
    els.accuracyRow.innerHTML = html;
    els.accuracyRow.hidden = false;
  } catch { /* тихо */ }
}

/* ---------- последние 30 дней (archive API) ---------- */
async function loadMonth30(place) {
  els.month30.innerHTML = "";
  els.month30Note.textContent = "";
  els.cardMonth30.hidden = true;
  const end = new Date();
  end.setDate(end.getDate() - 6); // архив ERA5 запаздывает на несколько дней
  const start = new Date(end);
  start.setDate(start.getDate() - 30);
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    start_date: start.toISOString().slice(0, 10),
    end_date: end.toISOString().slice(0, 10),
    daily: "temperature_2m_max,temperature_2m_min",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(ARCHIVE_URL + "?" + params);
    const dd = d.daily;
    const n = dd && dd.time ? dd.time.length : 0;
    if (n < 10) return;
    const W = 320, H = 130, padX = 22, top = 26, bot = 104;
    const lows = dd.temperature_2m_min, highs = dd.temperature_2m_max;
    const mn = Math.min(...lows), mx = Math.max(...highs);
    const span = Math.max(uT(mx) - uT(mn), 1);
    const X = (i) => padX + (i / (n - 1)) * (W - padX * 2);
    const Y = (t) => bot - ((uT(t) - uT(mn)) / span) * (bot - top);
    let hi = "", lo = "";
    for (let i = 0; i < n; i++) {
      hi += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(highs[i]).toFixed(1);
      lo += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(lows[i]).toFixed(1);
    }
    const area = hi + " L " + [...Array(n).keys()].reverse()
      .map((i) => X(i).toFixed(1) + " " + Y(lows[i]).toFixed(1)).join(" L ") + " Z";
    let svg = '<defs><linearGradient id="m30Grad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="rgba(255,255,255,0.2)"/><stop offset="1" stop-color="rgba(255,255,255,0.03)"/>' +
      "</linearGradient></defs>" +
      '<path d="' + area + '" fill="url(#m30Grad)"/>' +
      '<path d="' + hi + '" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="' + lo + '" fill="none" stroke="rgba(160,200,255,0.8)" stroke-width="1.6" stroke-linejoin="round"/>';
    // средние значения min и max как подписи
    const avgHi = round(highs.reduce((a, v) => a + v, 0) / n);
    const avgLo = round(lows.reduce((a, v) => a + v, 0) / n);
    svg += '<text x="' + (W - padX) + '" y="' + (Y(mx) - 4).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="rgba(255,255,255,0.65)">' + round(uT(mx)) + "°</text>" +
      '<text x="' + (W - padX) + '" y="' + (Y(mn) + 13).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="rgba(190,215,245,0.7)">' + round(uT(mn)) + "°</text>";
    els.month30.innerHTML = svg;
    const iW = highs.indexOf(Math.max(...highs)), iC = lows.indexOf(Math.min(...lows));
    els.month30Note.innerHTML = "Средняя за месяц: ночь <b>" + round(uT(avgLo)) + "°</b>, день <b>" + round(uT(avgHi)) +
      "°</b> · самый тёплый — <b>" + dd.time[iW].slice(8, 10) + "." + dd.time[iW].slice(5, 7) + "</b>, самый холодный — <b>" +
      dd.time[iC].slice(8, 10) + "." + dd.time[iC].slice(5, 7) + "</b>";
    els.cardMonth30.hidden = false;
    // тот же месяц год назад: средняя температура того же окна −365 дней
    try {
      const ly = new URLSearchParams({
        latitude: place.latitude,
        longitude: place.longitude,
        start_date: new Date(start.valueOf() - 365 * 86400000).toISOString().slice(0, 10),
        end_date: new Date(end.valueOf() - 365 * 86400000).toISOString().slice(0, 10),
        daily: "temperature_2m_mean",
        timezone: "auto",
      });
      const dy = await fetchJson(ARCHIVE_URL + "?" + ly);
      const means = dy.daily && dy.daily.temperature_2m_mean ? dy.daily.temperature_2m_mean.filter((v) => v != null) : [];
      if (means.length > 10) {
        const avgLy = means.reduce((a, v) => a + v, 0) / means.length;
        const curAvg = (avgLo + avgHi) / 2;
        const diff = Math.round((curAvg - avgLy) * 10) / 10;
        els.month30Note.innerHTML += "<br>Год назад в те же дни было " +
          (diff >= 0 ? "холоднее на <b>" + round(diff) + "°</b>" : "теплее на <b>" + round(-diff) + "°</b>") +
          " (средняя " + round(uT(avgLy)) + "°)";
      }
    } catch { /* сравнение необязательно */ }
  } catch { /* тихо: карточка необязательна */ }
}

/* ---------- озвучка прогноза (SpeechSynthesis, локально) ---------- */
els.speakBtn.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    els.speakBtn.textContent = "Недоступно";
    setTimeout(() => (els.speakBtn.textContent = "Слушать"), 1800);
    return;
  }
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    els.speakBtn.textContent = "Слушать";
    return;
  }
  const data = state.lastData;
  if (!data || !state.lastPlace) return;
  const cur = data.current;
  const info = wmoInfo(cur.weather_code);
  const txt = "Погода в " + state.lastPlace.name + ". " + info.desc + ", " +
    Math.round(uT(cur.temperature_2m)) + " градусов, ощущается как " + Math.round(uT(cur.apparent_temperature)) +
    ". Ветер " + Math.round(uW(cur.wind_speed_10m)) + " километров в час" +
    ". Сегодня от " + Math.round(uT(data.daily.temperature_2m_min[1])) + " до " +
    Math.round(uT(data.daily.temperature_2m_max[1])) + " градусов.";
  const u = new SpeechSynthesisUtterance(txt);
  u.lang = "ru-RU";
  u.rate = 1;
  u.onend = () => { els.speakBtn.textContent = "Слушать"; };
  u.onerror = () => { els.speakBtn.textContent = "Слушать"; };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  els.speakBtn.textContent = "Стоп";
});

/* ---------- шум дождя (WebAudio-синтез, без файлов) ---------- */
const RainSound = (() => {
  let ctx = null, gain = null, src = null, mode = 0; // 0 — тишина, 1 — дождь, 2 — ветер

  function build(intensity, kind) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    if (kind === "wind") {
      // розовый шум (фильтр Пола Келлетта) — мягкий «вьюжный» тон
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099;
        b1 = 0.963 * b1 + white * 0.2965;
        b2 = 0.57 * b2 + white * 1.0526;
        ch[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
      }
    } else {
      // коричневый шум: интегрируем белый — глухой «шум воды»
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        ch[i] = last * 3.2;
      }
    }
    src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = kind === "wind" ? 420 : 700 + Math.min(intensity, 2) * 300;
    gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(lp).connect(gain).connect(ctx.destination);
    src.start();
    const vol = kind === "wind" ? 0.1 : 0.06 + Math.min(intensity, 2) * 0.07;
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 1.2);
  }

  function stop() {
    try {
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
      setTimeout(() => { if (src) { try { src.stop(); } catch { /* ignore */ } src = null; } }, 500);
    } catch { /* ignore */ }
  }

  return {
    // цикл: тишина → дождь → ветер → тишина; возвращает текущий режим
    cycle() {
      if (mode === 1 || mode === 2) stop();
      mode = (mode + 1) % 3;
      if (mode === 0) return 0;
      // пересоздаём источник при каждом включении (после стопа он мёртв)
      if (!ctx || ctx.state === "closed") {
        try { if (ctx) ctx.close(); } catch { /* ignore */ }
        ctx = null;
      }
      const pr = state.lastData ? state.lastData.current.precipitation || 0 : 0.4;
      build(Math.max(pr, 0.4), mode === 1 ? "rain" : "wind");
      return mode;
    },
  };
})();
els.soundBtn.addEventListener("click", () => {
  const mode = RainSound.cycle();
  els.soundBtn.textContent = mode === 1 ? "Тишина" : mode === 2 ? "Тишина" : "Шум дождя";
  els.soundBtn.title = mode === 0 ? "Включить шум дождя" : mode === 1 ? "Переключить на шум ветра" : "Выключить";
});

/* ---------- уведомление «Скоро дождь» (локальный Notification API) ---------- */
const RainNotify = {
  init() {
    if (!("Notification" in window)) return;
    const enabled = localStorage.getItem("weather.notify") === "1" &&
      Notification.permission === "granted";
    els.notifyBtn.hidden = false;
    if (enabled) els.notifyBtn.textContent = "Уведомления ✓";
  },
  async onBtn() {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") {
      const r = await Notification.requestPermission();
      if (r !== "granted") {
        els.notifyBtn.textContent = "Отклонено";
        setTimeout(() => (els.notifyBtn.textContent = "Уведомления"), 2000);
        return;
      }
      localStorage.setItem("weather.notify", "1");
      els.notifyBtn.textContent = "Уведомления ✓";
    } else {
      const off = localStorage.getItem("weather.notify") === "1";
      localStorage.setItem("weather.notify", off ? "0" : "1");
      els.notifyBtn.textContent = off ? "Уведомления" : "Уведомления ✓";
    }
  },
  check(data) {
    if (localStorage.getItem("weather.notify") !== "1" ||
        !("Notification" in window) || Notification.permission !== "granted") return;
    const min = data.minutely_15;
    if (!min || !min.time || !state.lastPlace) return;
    const curKey = data.current.time.slice(0, 16);
    const s = Math.max(min.time.findIndex((t) => t >= curKey), 0);
    const nowWet = (min.precipitation[s] || 0) > 0;
    if (nowWet) return;
    const st = min.precipitation.slice(s, s + 4).findIndex((v) => v > 0);
    if (st < 0) return; // дождя в ближайший час нет
    // не спамим: не чаще раза в час
    const key = curKey.slice(0, 13);
    if (localStorage.getItem("weather.rainnote") === key) return;
    localStorage.setItem("weather.rainnote", key);
    try {
      new Notification("Погода · " + state.lastPlace.name, {
        body: "Осадки примерно через " + (st * 15) + " мин — зонт под рукой",
        silent: true,
      });
    } catch { /* ignore */ }
    // ночные заморозки: послезавтра Tmin ≤ 0, а сегодня днём заметно теплее (раз в сутки)
    const d = data.daily;
    if (d && d.time && d.time.length >= 3 &&
        localStorage.getItem("weather.frostnote") !== d.time[2] &&
        (d.temperature_2m_min[2] || 99) <= 0 && (d.temperature_2m_max[1] || -99) > 2) {
      localStorage.setItem("weather.frostnote", d.time[2]);
      try {
        new Notification("Погода · " + state.lastPlace.name, {
          body: "Ночью заморозки до " + round(uT(d.temperature_2m_min[2])) + "° — берегите растения и трубы",
          silent: true,
        });
      } catch { /* ignore */ }
    }
  },
};
els.notifyBtn.addEventListener("click", () => RainNotify.onBtn());
RainNotify.init();

/* ---------- плашка «Взять зонт?» в hero ---------- */
function renderUmbrellaVerdict(data) {
  const cur = data.current;
  const min = data.minutely_15;
  let take = cur.precipitation > 0;
  if (!take && min && min.time) {
    const curKey = cur.time.slice(0, 16);
    const s = Math.max(min.time.findIndex((t) => t >= curKey), 0);
    take = min.precipitation.slice(s, s + 8).some((v) => v > 0);
  }
  if (!take) {
    // смотрим вероятность на ближайшие 6 часов
    const cs = Math.max(data.hourly.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
    const pops = data.hourly.precipitation_probability.slice(cs, cs + 6).filter((v) => v != null);
    if (pops.length && Math.max(...pops) >= 60) take = true;
  }
  let html;
  if (take) {
    // текст вердикта — единый span.uv-txt: в inline-flex анонимные узлы и <b>
    // становятся отдельными flex-item'ами и разъезжаются по капсуле
    html = '<span class="uv-yes">Зонт взять</span><span class="uv-txt">— осадки в ближайшие 2 часа';
    // если дождь идёт прямо сейчас — ищем конец по 15-минуткам
    if (cur.precipitation > 0 && min && min.time) {
      const curKey = cur.time.slice(0, 16);
      const s = Math.max(min.time.findIndex((t) => t >= curKey), 0);
      let endIdx = -1;
      for (let i = s; i < Math.min(s + 32, min.time.length); i++) {
        if (!(min.precipitation[i] > 0)) { endIdx = i; break; }
      }
      if (endIdx > s) {
        const endT = new Date(min.time[endIdx]);
        html += " · закончится около <b>" + endT.getHours().toString().padStart(2, "0") + ":" +
          endT.getMinutes().toString().padStart(2, "0") + "</b>";
      } else {
        html += " · дождь затянется дольше 8 часов";
      }
    }
    html += "</span>";
  } else {
    html = '<span class="uv-no">Зонт не нужен</span><span class="uv-txt">— осадков не ожидается';
    // когда всё-таки начнётся: первый час с осадками в ближайшие 12 ч
    const cs2 = Math.max(data.hourly.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
    for (let i = cs2; i < Math.min(cs2 + 12, data.hourly.time.length); i++) {
      const pp = data.hourly.precipitation_probability ? data.hourly.precipitation_probability[i] : null;
      if ((data.hourly.precipitation[i] || 0) > 0.1 || (pp || 0) >= 70) {
        html += " · в следующий раз около <b>" + data.hourly.time[i].slice(11, 16) + "</b>";
        if (pp != null && pp >= 30) html += " (" + Math.round(pp) + "%)";
        break;
      }
    }
    html += "</span>";
  }
  els.umbrellaVerdict.innerHTML = html;
  els.umbrellaVerdict.hidden = false;
}

/* ---------- дневник погоды: свои наблюдения в localStorage ---------- */
const Diary = {
  KEY: "weather.diary",
  record(data) {
    try {
      const today = data.daily.time[1];
      let list = JSON.parse(localStorage.getItem(this.KEY)) || [];
      const snapshot = {
        d: today,
        hi: data.daily.temperature_2m_max[1],
        lo: data.daily.temperature_2m_min[1],
      };
      const i = list.findIndex((x) => x.d === today);
      if (i >= 0) list[i] = snapshot; else list.push(snapshot);
      if (list.length > 366) list = list.slice(-366);
      localStorage.setItem(this.KEY, JSON.stringify(list));
    } catch { /* ignore */ }
  },
};

function renderDiary() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("weather.diary")) || []; } catch { /* ignore */ }
  if (list.length < 3) { els.cardDiary.hidden = true; return; }
  const W = 320, H = 130, padX = 22, top = 26, bot = 104;
  const his = list.map((x) => x.hi), los = list.map((x) => x.lo);
  const mn = Math.min(...los), mx = Math.max(...his);
  const span = Math.max(uT(mx) - uT(mn), 1);
  const X = (i) => padX + (i / (list.length - 1)) * (W - padX * 2);
  const Y = (t) => bot - ((uT(t) - uT(mn)) / span) * (bot - top);
  let hi = "", lo = "";
  for (let i = 0; i < list.length; i++) {
    hi += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(his[i]).toFixed(1);
    lo += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(los[i]).toFixed(1);
  }
  els.diaryChart.innerHTML =
    '<path d="' + hi + '" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="' + lo + '" fill="none" stroke="rgba(160,200,255,0.8)" stroke-width="1.8" stroke-linejoin="round"/>';
  const first = new Date(list[0].d + "T12:00:00");
  const days = list.length;
  els.diaryNote.innerHTML = "Наблюдения с <b>" + first.getDate() + " " + MONTHS_GEN[first.getMonth()] + " " + first.getFullYear() +
    "</b> (" + days + " " + (days % 10 === 1 && days !== 11 ? "день" : (days % 10 >= 2 && days % 10 <= 4 && (days < 12 || days > 14)) ? "дня" : "дней") +
    "): от <b>" + round(uT(Math.min(...los))) + "°</b> до <b>" + round(uT(Math.max(...his))) + "°</b>";
  els.diaryCsv.hidden = false;
  els.cardDiary.hidden = false;
}

// экспорт дневника в CSV (BOM + «;» для русской локали Excel)
els.diaryCsv.addEventListener("click", () => {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("weather.diary")) || []; } catch { /* ignore */ }
  if (!list.length) return;
  const rows = [["Дата", "Макс °C", "Мин °C"]].concat(
    list.map((x) => [x.d, x.hi, x.lo]));
  const csv = "\uFEFF" + rows.map((r) => r.join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "weather-diary.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
});

/* ---------- погода вокруг: ближайшие города одним батч-запросом ---------- */
const NEARBY_CITIES = [
  ["Москва", 55.75, 37.62], ["Санкт-Петербург", 59.94, 30.31], ["Новосибирск", 55.03, 82.92],
  ["Екатеринбург", 56.84, 60.61], ["Казань", 55.79, 49.11], ["Нижний Новгород", 56.33, 44.0],
  ["Челябинск", 55.16, 61.4], ["Самара", 53.2, 50.15], ["Омск", 54.99, 73.37],
  ["Ростов-на-Дону", 47.23, 39.72], ["Уфа", 54.74, 55.97], ["Красноярск", 56.01, 92.87],
  ["Воронеж", 51.67, 39.21], ["Пермь", 58.01, 56.24], ["Волгоград", 48.71, 44.51],
  ["Краснодар", 45.03, 38.98], ["Саратов", 51.53, 46.03], ["Тюмень", 57.15, 65.53],
  ["Тольятти", 53.51, 49.42], ["Ижевск", 56.85, 53.2], ["Барнаул", 53.35, 83.78],
  ["Ульяновск", 54.32, 48.4], ["Иркутск", 52.29, 104.28], ["Хабаровск", 48.48, 135.08],
  ["Ярославль", 57.63, 39.87], ["Владивосток", 43.12, 131.89], ["Махачкала", 42.98, 47.5],
  ["Томск", 56.49, 84.95], ["Оренбург", 51.77, 55.1], ["Кемерово", 55.35, 86.09],
  ["Новокузнецк", 53.76, 87.11], ["Рязань", 54.63, 39.74], ["Астрахань", 46.35, 48.04],
  ["Набережные Челны", 55.74, 52.4], ["Пенза", 53.2, 45.0], ["Липецк", 52.61, 39.6],
  ["Киров", 58.6, 49.66], ["Чебоксары", 56.14, 47.25], ["Тула", 54.19, 37.62],
  ["Калининград", 54.71, 20.51], ["Курск", 51.74, 36.19], ["Ставрополь", 45.04, 41.97],
  ["Улан-Удэ", 51.83, 107.58], ["Сочи", 43.6, 39.73], ["Тверь", 56.86, 35.91],
  ["Магнитогорск", 53.41, 58.98], ["Иваново", 57.0, 40.97], ["Брянск", 53.24, 34.36],
  ["Симферополь", 44.95, 34.1], ["Белгород", 50.6, 36.59], ["Сургут", 61.25, 73.42],
  ["Владимир", 56.13, 40.4], ["Архангельск", 64.54, 40.54], ["Калуга", 54.51, 36.26],
  ["Смоленск", 54.78, 32.05], ["Мурманск", 68.97, 33.08], ["Якутск", 62.03, 129.68],
  ["Чита", 52.03, 113.5], ["Таганрог", 47.21, 38.93], ["Новороссийск", 44.72, 37.77],
  ["Анапа", 44.89, 37.32], ["Геленджик", 44.56, 38.08], ["Ейск", 46.71, 38.27],
  ["Ст. в Апшеронске", 44.47, 39.73], ["Майкоп", 44.61, 40.1], ["Ессентуки", 44.05, 42.86],
];

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2 - lat1) * RAD, dLon = (lon2 - lon1) * RAD;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

async function loadNearby(place) {
  els.nearbyList.innerHTML = "";
  els.cardNearby.hidden = true;
  // ближайшие города в радиусе 250 км, кроме текущего
  const near = NEARBY_CITIES
    .map(([name, lat, lon]) => ({ name, lat, lon, dist: haversine(place.latitude, place.longitude, lat, lon) }))
    .filter((c) => c.dist > 5 && c.dist <= 250)
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 6);
  if (!near.length) return;
  const params = new URLSearchParams({
    latitude: near.map((c) => c.lat).join(","),
    longitude: near.map((c) => c.lon).join(","),
    current: "temperature_2m,weather_code",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const arr = Array.isArray(d) ? d : [d];
    const mine = state.lastData ? state.lastData.current.temperature_2m : null;
    els.nearbyList.innerHTML = near.map((c, i) => {
      const cur = arr[i] && arr[i].current;
      if (!cur || cur.temperature_2m == null) return "";
      const info = wmoInfo(cur.weather_code);
      let delta = "";
      if (mine != null) {
        const df = round(uT(cur.temperature_2m) - uT(mine));
        if (df !== 0) delta = ' <span class="' + (df > 0 ? "warm" : "cold") + '">(' + (df > 0 ? "+" : "−") + Math.abs(df) + "°)</span>";
      }
      return '<button type="button" class="fav-row" data-lat="' + c.lat + '" data-lon="' + c.lon + '" data-name="' + c.name + '">' +
        ico(info.icon) + '<span class="fav-name">' + c.name + '</span>' +
        '<span class="nearby-dist">' + Math.round(c.dist / 10) * 10 + ' км</span><b>' + round(uT(cur.temperature_2m)) + "°</b>" + delta + "</button>";
    }).join("");
    els.cardNearby.hidden = !els.nearbyList.children.length;
  } catch { /* тихо */ }
}

els.nearbyList.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-row");
  if (!btn) return;
  buzz();
  window.scrollTo({ top: 0, behavior: "smooth" });
  loadWeather({ name: btn.dataset.name, country: "Россия", latitude: Number(btn.dataset.lat), longitude: Number(btn.dataset.lon) });
});

/* ---------- голосовой поиск города (Web Speech API) ---------- */
(function voiceSearch() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return; // кнопка остаётся скрытой
  els.micBtn.hidden = false;
  els.micBtn.innerHTML = svg(ICONS.mic);
  let rec = null, listening = false;
  els.micBtn.addEventListener("click", () => {
    if (listening) { rec.stop(); return; }
    rec = new SR();
    rec.lang = "ru-RU";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => { listening = true; els.micBtn.classList.add("on"); };
    rec.onend = () => { listening = false; els.micBtn.classList.remove("on"); };
    rec.onerror = () => { listening = false; els.micBtn.classList.remove("on"); };
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript.trim();
      els.input.value = text;
      geocode(text).then((list) => {
        if (!list.length) { showError("Город «" + text + "» не найден"); return; }
        const p = list[0];
        els.input.blur();
        buzz();
        loadWeather({ name: p.name, country: p.country, latitude: p.latitude, longitude: p.longitude });
      }).catch(() => showError("Ошибка поиска города"));
    };
    rec.start();
  });
})();

/* ---------- экспорт почасового прогноза в CSV ---------- */
els.csvBtn.addEventListener("click", () => {
  const data = state.lastData;
  if (!data || !state.lastPlace) return;
  const h = data.hourly;
  const cs = Math.max(h.time.findIndex((t) => t.slice(0, 13) >= data.current.time.slice(0, 13)), 0);
  const rows = [["Время", "Температура", "Ощущается", "Осадки %", "Осадки мм", "Ветер км/ч"]];
  for (let i = cs; i < Math.min(cs + 48, h.time.length); i++) {
    rows.push([h.time[i], h.temperature_2m[i], h.apparent_temperature[i],
      h.precipitation_probability[i], h.precipitation[i], h.wind_speed_10m[i]]);
  }
  // BOM для Excel, разделитель «;» — русская локаль
  const csv = "\uFEFF" + rows.map((r) => r.join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "weather-" + state.lastPlace.name + "-" + data.current.time.slice(0, 10) + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
});

// CSV на неделю: дата, погода, мин/макс, осадки, ветер, снег, УФ
els.csvWeekBtn.addEventListener("click", () => {
  const data = state.lastData;
  if (!data || !state.lastPlace) return;
  const d = data.daily;
  const rows = [["Дата", "День недели", "Мин °C", "Макс °C", "Осадки мм", "Осадки %", "Ветер км/ч", "Порывы км/ч", "Снег см", "УФ макс"]];
  for (let i = 1; i < d.time.length; i++) {
    const dt = new Date(d.time[i] + "T12:00:00");
    rows.push([d.time[i], DAYS[dt.getDay()],
      d.temperature_2m_min[i], d.temperature_2m_max[i],
      d.precipitation_sum ? d.precipitation_sum[i] : "",
      d.precipitation_probability_max ? d.precipitation_probability_max[i] : "",
      d.wind_speed_10m_max ? d.wind_speed_10m_max[i] : "",
      d.wind_gusts_10m_max ? d.wind_gusts_10m_max[i] : "",
      d.snowfall_sum ? d.snowfall_sum[i] : "",
      d.uv_index_max ? d.uv_index_max[i] : ""]);
  }
  const csv = "\uFEFF" + rows.map((r) => r.join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "weather-week-" + state.lastPlace.name + "-" + d.time[1] + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
});

// экспорт недели в календарь (.ics, all-day события с погодой и рассветом)
els.icsBtn.addEventListener("click", () => {
  const data = state.lastData;
  if (!data || !state.lastPlace) return;
  const d = data.daily;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const fold = (s) => s.replace(/,/g, "\\,");
  let ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//WeatherApp//RU\r\nCALSCALE:GREGORIAN\r\n";
  for (let i = 1; i <= Math.min(7, d.time.length - 1); i++) {
    if (d.temperature_2m_max[i] == null) continue;
    const info = wmoInfo(d.weather_code[i], true);
    const pop = d.precipitation_probability_max ? d.precipitation_probability_max[i] : 0;
    const rise = d.sunrise && d.sunrise[i] ? d.sunrise[i].slice(11, 16) : "";
    ics += "BEGIN:VEVENT\r\nUID:weather-" + d.time[i] + "-" + i + "@local\r\n" +
      "DTSTAMP:" + stamp + "\r\n" +
      "DTSTART;VALUE=DATE:" + d.time[i].replace(/-/g, "") + "\r\n" +
      "DURATION:P1D\r\n" +
      "SUMMARY:" + fold(round(uT(d.temperature_2m_max[i])) + "°/" + round(uT(d.temperature_2m_min[i])) + "° " + info.desc) + "\r\n" +
      "DESCRIPTION:" + fold("Осадки " + (round((d.precipitation_sum ? d.precipitation_sum[i] : 0) * 10) / 10) +
        " мм (" + (pop || 0) + "%), ветер до " + round(uW(d.wind_speed_10m_max ? d.wind_speed_10m_max[i] : 0)) +
        " км/ч, рассвет " + rise) + "\r\n" +
      "END:VEVENT\r\n";
  }
  ics += "END:VCALENDAR\r\n";
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "weather-week-" + state.lastPlace.name + "-" + d.time[1] + ".ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
});

/* ---------- кнопка «Сейчас» в почасовом (после тапа по часу/прокрутки) ---------- */
els.nowBtn.addEventListener("click", () => {
  state.hourStart = null;
  buzz();
  els.hourDetail.hidden = true;
  delete els.hourDetail.dataset.idx;
  if (state.lastData) {
    renderHourly(state.lastData.hourly, state.lastData.current.time.slice(0, 13), state.hourCount);
  }
});

/* ---------- Web Share для карточки-поделиться ---------- */
if (navigator.share && navigator.canShare) {
  els.shareSend.hidden = false;
  els.shareSend.addEventListener("click", async () => {
    try {
      const src = els.shareImg.src;
      const blob = await (await fetch(src)).blob();
      const file = new File([blob], "weather.png", { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Погода", text: state.lastPlace.name });
      } else {
        await navigator.share({ title: "Погода", text: state.lastPlace.name });
      }
    } catch { /* пользователь отменил */ }
  });
}

/* ---------- утренний брифинг: сводка при первом открытии дня (06–12 ч) ---------- */
function maybeBriefing() {
  const data = state.lastData;
  if (!data) return;
  const hour = new Date().getHours();
  const today = new Date().toISOString().slice(0, 10);
  let seen = null;
  try { seen = localStorage.getItem("weather.briefing"); } catch { /* ignore */ }
  if (hour < 6 || hour >= 12 || seen === today) return;
  try { localStorage.setItem("weather.briefing", today); } catch { /* ignore */ }
  const d = data.daily, T = 1;
  const info = wmoInfo(d.weather_code[T], true);
  const pop = d.precipitation_probability_max ? d.precipitation_probability_max[T] : 0;
  els.briefing.innerHTML = "<b>Доброе утро!</b> Сегодня " + info.desc.toLowerCase() +
    ", от " + round(uT(d.temperature_2m_min[T])) + "° до " + round(uT(d.temperature_2m_max[T])) + "°" +
    (pop >= 40 ? ", осадки " + pop + "% — " + (pop >= 60 ? "зонт обязателен" : "зонт не помешает") : ", без дождя") +
    (d.sunrise && d.sunrise[T] ? " · рассвет " + fmtTime(d.sunrise[T]) : "") +
    '<button type="button" class="briefing-x" title="Скрыть">×</button>';
  els.briefing.hidden = false;
  els.briefing.querySelector(".briefing-x").addEventListener("click", () => {
    els.briefing.hidden = true;
  });
}

// сворачивание карточек: тап по заголовку (кроме кнопок в нём)
document.querySelectorAll(".card").forEach((card) => {
  const head = card.querySelector(".card-head");
  if (!head) return;
  head.classList.add("collapsible");
  head.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input")) return;
    buzz();
    card.classList.toggle("collapsed");
  });
});

/* ---------- азимуты солнца и луны (от севера по часовой) ---------- */
function solarAz(lat, lon, date) {
  const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
  const M = (357.5291 + 0.98560028 * d) * RAD;
  const C = (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) * RAD;
  const L = M + C + 102.9372 * RAD + Math.PI;
  const ecl = 23.4397 * RAD;
  const decl = Math.asin(Math.sin(L) * Math.sin(ecl));
  const ra = Math.atan2(Math.sin(L) * Math.cos(ecl), Math.cos(L));
  const st = (280.16 + 360.9856235 * d) * RAD + lon * RAD;
  const H = st - ra;
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat * RAD) - Math.tan(decl) * Math.cos(lat * RAD));
  return ((az / RAD + 180) % 360 + 360) % 360;
}

function moonAz(lat, lon, date) {
  const mp = moonRaDec(date);
  const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
  const st = (280.16 + 360.9856235 * d) * RAD + lon * RAD;
  const H = st - mp.ra;
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat * RAD) - Math.tan(mp.dec) * Math.cos(lat * RAD));
  return ((az / RAD + 180) % 360 + 360) % 360;
}

function rumbOf(deg) {
  return ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"][Math.round(deg / 45) % 8];
}

/* ---------- карточка «Когда смотреть на звёзды» ---------- */
function renderStars(data, T) {
  const p = state.lastPlace;
  if (!p) { els.cardStars.hidden = true; return; }
  // скан астрономической ночи (солнце ниже −18°) с шагом 10 мин
  const dayStart = new Date(data.daily.time[T] + "T00:00:00");
  let aStart = null, aEnd = null;
  let prev = solarElev(p.latitude, p.longitude, dayStart) < -18;
  if (prev) aStart = 0;
  for (let m = 10; m <= 1440; m += 10) {
    const below = solarElev(p.latitude, p.longitude, new Date(dayStart.valueOf() + m * 60000)) < -18;
    if (below && !prev && aStart == null) aStart = m;
    if (!below && prev && aStart != null && aEnd == null) aEnd = m;
    prev = below;
  }
  const parts = [];
  const hs = data.hourly;
  // луна: высота и фаза сейчас (тот же отсчёт, что в плитке «Луна»)
  const mAlt = moonAlt(p.latitude, p.longitude, new Date(data.current.time));
  const SYNODIC = 29.53058867, moonRef = Date.UTC(2000, 0, 6, 18, 14);
  const phase = (((Date.now() - moonRef) / 86400000) % SYNODIC + SYNODIC) % SYNODIC / SYNODIC;
  const illum = Math.round((1 - Math.cos(2 * Math.PI * phase)) / 2 * 100);
  parts.push("Луна сейчас: <b>" + Math.round(illum) + "%</b> освещена" +
    (mAlt > 0 ? ", над горизонтом (" + Math.round(mAlt) + "°)" : ", под горизонтом — не мешает"));
  // «лунная ночь»: насколько ярким будет небо сегодня
  const mAltNight = moonAlt(p.latitude, p.longitude, new Date(dayStart.valueOf() + (aStart != null ? aStart : 1380) * 60000));
  if (illum >= 60 && mAltNight > 0) {
    parts.push("Лунная ночь: <b>яркая луна</b> осветит небо — видны яркие звёзды и тени от предметов, но Млечный Путь не разглядеть");
  } else if (illum <= 20 || mAltNight <= 0) {
    parts.push("Ночь будет <b>тёмной</b> — лучшие условия для слабых звёзд и Млечного Пути");
  }
  if (aStart != null) {
    parts.push("Астрономическая ночь (солнце ниже −18°): с <b>" + fmtMin(aStart) + "</b> до <b>" +
      (aEnd != null ? fmtMin(aEnd) : "утра") + "</b>");
  } else {
    parts.push("Полной астрономической ночи не будет — солнце не опускается ниже −18°");
  }
  // лучшее окно: 2 часа внутри ночи с минимальной облачностью и луной под горизонтом
  let best = null;
  for (let i = 0; i < hs.time.length - 2; i++) {
    const mins = Number(hs.time[i].slice(11, 13)) * 60 + Number(hs.time[i].slice(14, 16));
    const inNight = aStart != null && (aEnd != null ? mins >= aStart && mins + 120 <= aEnd
      : (mins >= aStart || mins + 120 <= 1440 && mins < 360));
    if (!inNight) continue;
    const cl = hs.cloud_cover[i], cl2 = hs.cloud_cover[i + 1];
    if (cl == null || cl2 == null || (cl + cl2) / 2 > 60) continue;
    const mNow = moonAlt(p.latitude, p.longitude, new Date(hs.time[i]));
    const score = (cl + cl2) / 2 + (mNow > 0 ? 50 : 0) + Math.max(mNow, 0);
    if (!best || score < best.score) best = { i, score, cl: Math.round((cl + cl2) / 2), moonUp: mNow > 0 };
  }
  if (best) {
    const t0 = fmtMin(Number(hs.time[best.i].slice(11, 13)) * 60 + Number(hs.time[best.i].slice(14, 16)));
    const t1 = fmtMin(Number(hs.time[best.i + 2].slice(11, 13)) * 60 + Number(hs.time[best.i + 2].slice(14, 16)));
    parts.push("Лучшее окно: <b>" + t0 + "–" + t1 + "</b> — облачность " + best.cl + "%" +
      (best.moonUp ? ", луна будет светить" : ", луна под горизонтом"));
  } else {
    parts.push("Ночью сильно облачно — звёзд не видно");
  }
  // ближайшие новолуние и полнолуние (фаза phase уже посчитана выше)
  const daysTo = (target) => Math.round(((target - phase + 1) % 1) * SYNODIC);
  const fmtMoonDate = (days) => {
    const dt = new Date(Date.now() + days * 86400000);
    return dt.getDate() + " " + MONTHS_GEN[dt.getMonth()];
  };
  parts.push("Новолуние — <b>" + fmtMoonDate(daysTo(0)) + "</b> · полнолуние — <b>" +
    fmtMoonDate(daysTo(0.5)) + "</b> (в новолуние звёзды ярче всего)");
  // ближайший метеорный поток: ZHR с поправками на высоту радианта, луну и облачность
  const SHOWERS = [
    { name: "Квадрантиды", m: 0, d: 4, zhr: 110, dec: 48 },
    { name: "Лириды", m: 3, d: 22, zhr: 18, dec: 34 },
    { name: "Эта-Аквариды", m: 4, d: 5, zhr: 50, dec: -2 },
    { name: "Дельта-Аквариды", m: 6, d: 29, zhr: 25, dec: -10 },
    { name: "Персеиды", m: 7, d: 12, zhr: 100, dec: 58 },
    { name: "Ориониды", m: 9, d: 21, zhr: 20, dec: 16 },
    { name: "Леониды", m: 10, d: 17, zhr: 15, dec: 22 },
    { name: "Геминиды", m: 11, d: 14, zhr: 150, dec: 32 },
    { name: "Урсиды", m: 11, d: 22, zhr: 10, dec: 74 },
  ];
  const nowMs = Date.now();
  let nextSh = null;
  for (const s of SHOWERS) {
    let peak = new Date(new Date().getFullYear(), s.m, s.d, 2, 0, 0); // ~02:00 местного — ночь пика
    if (peak.valueOf() < nowMs - 86400000) peak = new Date(peak.getFullYear() + 1, s.m, s.d, 2);
    if (!nextSh || peak < nextSh.peak) nextSh = { ...s, peak };
  }
  if (nextSh) {
    const daysAhead = Math.round((nextSh.peak - nowMs) / 86400000);
    const radMaxAlt = Math.max(0, 90 - Math.abs(p.latitude - nextSh.dec)); // высота радианта в кульминации
    // фаза луны на ночь пика (та же формула, что выше)
    const phPeak = (((nextSh.peak.valueOf() - moonRef) / 86400000) % SYNODIC + SYNODIC) % SYNODIC / SYNODIC;
    const illumPeak = (1 - Math.cos(2 * Math.PI * phPeak)) / 2;
    const moonF = illumPeak > 0.8 ? 0.4 : illumPeak > 0.5 ? 0.6 : illumPeak > 0.2 ? 0.85 : 1;
    const altF = Math.sin(Math.max(radMaxAlt, 0) * Math.PI / 180);
    let rate = nextSh.zhr * altF * moonF;
    // облачность в ночь пика — если она уже внутри прогноза (до 16 дней)
    let cloudNote = "";
    if (daysAhead <= 15 && hs.is_day && hs.cloud_cover) {
      const nts = hs.time.map((t, i) => ({ t, i })).filter((o) =>
        o.t.slice(0, 10) === nextSh.peak.getFullYear() + "-" + String(nextSh.m + 1).padStart(2, "0") + "-" +
        String(nextSh.d).padStart(2, "0") && hs.is_day[o.i] === 0);
      const cls = nts.map((o) => hs.cloud_cover[o.i]).filter((v) => v != null);
      if (cls.length) {
        const cl = cls.reduce((a, v) => a + v, 0) / cls.length;
        rate *= (1 - cl / 100);
        if (cl > 80) cloudNote = ", но небо будет затянуто";
        else if (cl > 40) cloudNote = ", облачность помешает";
      }
    }
    const peakStr = nextSh.peak.getDate() + " " + MONTHS_GEN[nextSh.peak.getMonth()];
    parts.push("Метеоры: <b>" + nextSh.name + "</b> — пик ночь на <b>" + peakStr + "</b>" +
      (daysAhead >= 0 ? " (через " + daysAhead + " дн.)" : "") +
      ", ZHR ~" + nextSh.zhr + "/ч — реально увидеть <b>~" + Math.max(1, Math.round(rate)) + " метеоров в час</b>" +
      (illumPeak > 0.5 ? ", луна будет мешать" : ", луна не помешает") + cloudNote);
  }
  els.starsNote.innerHTML = parts.join("<br>");
  els.cardStars.hidden = false;
}

/* ---------- свежий снег за 30 дней ---------- */
async function loadSnow30(place) {
  state.snow30Total = 0;
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "snowfall_sum",
    past_days: "30",
    forecast_days: "1",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const vals = d.daily.snowfall_sum.map((v) => v || 0);
    const total = vals.reduce((a, b) => a + b, 0);
    state.snow30Total = total;
    if (state.lastData) renderIcicle(state.lastData); // карточка сосулек ждала итог по снегу
    if (total < 0.5) { els.cardSnow30.hidden = true; return; } // летом не показываем
    const mx = Math.max(...vals, 0.5);
    const n = vals.length, bw = 100 / n;
    let bars = "";
    vals.forEach((v, i) => {
      const h = Math.max((v / mx) * 26, v > 0 ? 1.2 : 0.4);
      bars += '<rect x="' + (i * bw + bw * 0.18).toFixed(2) + '" y="' + (30 - h).toFixed(2) +
        '" width="' + (bw * 0.64).toFixed(2) + '" height="' + h.toFixed(2) +
        '" rx="0.8" fill="' + (i === n - 1 ? "#bfe3ff" : "rgba(255,255,255,0.45)") + '"/>';
    });
    els.snow30Bars.innerHTML = bars;
    els.snow30Total.innerHTML = "<b>" + Math.round(total) + " см</b> снега выпало за 30 дней";
    // подписи через каждые 7 дней + сегодня
    els.snow30Labels.innerHTML = d.daily.time.map((t, i) => {
      if (i === n - 1) return "<span>Сег</span>";
      if (i % 7 !== 0) return "<span></span>";
      return "<span>" + new Date(t + "T12:00:00").getDate() + "</span>";
    }).join("");
    let mxI = 0;
    vals.forEach((v, i) => { if (v > vals[mxI]) mxI = i; });
    const mxDate = new Date(d.daily.time[mxI] + "T12:00:00");
    let note = "Самый снежный день — <b>" + mxDate.getDate() + " " + MONTHS_GEN[mxDate.getMonth()] +
      "</b> (" + round(vals[mxI]) + " см)";
    // а что впереди: сколько снега обещана неделя (из основного прогноза)
    const ahead = state.lastData && state.lastData.daily.snowfall_sum
      ? (state.lastData.daily.snowfall_sum.slice(1, 8) || []).reduce((a, b) => a + (b || 0), 0) : 0;
    if (ahead >= 0.5) note += " · за неделю добавится ещё <b>" + Math.round(ahead) + " см</b>";
    els.snow30Note.innerHTML = note;
    els.cardSnow30.hidden = false;
  } catch {
    els.cardSnow30.hidden = true;
  }
}

/* ---------- пожароопасность: индекс Нестерова (локальный расчёт) ---------- */
async function loadFireIndex(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
    past_days: "12",
    forecast_days: "1",
    timezone: "auto",
  });
  try {
    const d = await fetchJson(FORECAST_URL + "?" + params);
    const tmax = d.daily.temperature_2m_max, tmin = d.daily.temperature_2m_min, pr = d.daily.precipitation_sum;
    let idx = 0, sinceRain = 99;
    for (let i = 0; i < tmax.length; i++) {
      if ((pr[i] || 0) >= 3) { idx = 0; sinceRain = 0; }
      else {
        idx += Math.max(tmax[i] - tmin[i], 0) * Math.max(tmax[i], 0);
        sinceRain++;
      }
    }
    let verdict, color;
    if (idx < 400) { verdict = "Низкая"; color = "var(--text)"; }
    else if (idx < 1000) { verdict = "Средняя"; color = "#ffd166"; }
    else if (idx < 4000) { verdict = "Высокая"; color = "#ffb35f"; }
    else { verdict = "Чрезвычайная"; color = "#ff8a80"; }
    els.tFire.textContent = verdict;
    els.tFire.style.color = color;
    const rainTxt = sinceRain === 0 ? "дождь сегодня" :
      sinceRain < 99 ? "осадков ≥3 мм не было " + sinceRain + " дн." : "давно не было дождей";
    els.tFireSub.textContent = "индекс " + Math.round(idx) + " · " + rainTxt;
    els.tileFire.hidden = false;
  } catch {
    els.tileFire.hidden = true;
  }
}

/* ---------- сводка по частям суток ---------- */
function renderDayparts(data) {
  const hs = data.hourly;
  const day = data.daily.time[1], next = data.daily.time[2];
  // части суток: утро/день/вечер сегодня + наступающая ночь (00–06 завтра)
  const parts = [
    ["Утро", day + "T06", day + "T12"],
    ["День", day + "T12", day + "T18"],
    ["Вечер", day + "T18", day + "T23:59"],
    ["Ночь", next + "T00", next + "T06"],
  ];
  const rows = parts.map(([name, from, to]) => {
    const idxs = [];
    for (let i = 0; i < hs.time.length; i++) {
      if (hs.time[i] >= from && hs.time[i] < to) idxs.push(i);
    }
    if (!idxs.length) return "";
    const temps = idxs.map((i) => hs.temperature_2m[i]).filter((v) => v != null);
    if (!temps.length) return "";
    const lo = Math.min(...temps), hi = Math.max(...temps);
    const pop = Math.max(...idxs.map((i) => hs.precipitation_probability[i] || 0));
    // преобладающий код погоды
    const cnt = {};
    idxs.forEach((i) => { cnt[hs.weather_code[i]] = (cnt[hs.weather_code[i]] || 0) + 1; });
    const domCode = Number(Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]);
    const isDayPart = name !== "Ночь" && name !== "Вечер";
    const info = wmoInfo(domCode, isDayPart ? 1 : 0);
    return '<div class="dp-row">' + ico(info.icon) +
      '<span class="dp-name">' + name + "</span>" +
      '<span class="dp-desc">' + info.desc + "</span>" +
      (pop > 20 ? '<span class="dp-pop">' + pop + "%</span>" : '<span class="dp-pop"></span>') +
      "<b>" + round(uT(lo)) + "…" + round(uT(hi)) + "°</b></div>";
  }).join("");
  // самый тёплый/холодный оставшийся час сегодня + ночи недели
  const curKey = data.current.time.slice(0, 13);
  const todayIdxs = [];
  for (let i = 0; i < hs.time.length; i++) {
    if (hs.time[i] >= day + "T00" && hs.time[i] <= day + "T23:59" && hs.time[i].slice(0, 13) > curKey) todayIdxs.push(i);
  }
  const notes = [];
  if (todayIdxs.length >= 2) {
    const tArr = todayIdxs.map((i) => hs.temperature_2m[i]);
    const iW = todayIdxs[tArr.indexOf(Math.max(...tArr))];
    const iC = todayIdxs[tArr.indexOf(Math.min(...tArr))];
    notes.push("Теплее всего около <b>" + fmtTime(hs.time[iW]) + " (" + round(uT(hs.temperature_2m[iW])) +
      "°)</b> · холоднее всего к <b>" + fmtTime(hs.time[iC]) + " (" + round(uT(hs.temperature_2m[iC])) + "°)</b>");
  }
  const dl7 = data.daily.temperature_2m_min;
  const frost = dl7 ? dl7.slice(1, 8).filter((t) => t != null && t <= 0).length : 0;
  const trop = dl7 ? dl7.slice(1, 8).filter((t) => t != null && t >= 20).length : 0;
  if (frost) notes.push("На неделе <b>" + frost + " " + plural(frost, "морозная ночь", "морозные ночи", "морозных ночей") + "</b>");
  else if (trop) notes.push("На неделе <b>" + trop + " " + plural(trop, "тропическая ночь", "тропические ночи", "тропических ночей") + "</b> (≥20°)");
  els.extremesNote.innerHTML = notes.join("<br>");
  els.dayparts.innerHTML = rows;
  els.cardDayparts.hidden = !rows;
}

/* ---------- проветривание: окна и риск плесени (Stoßlüften) ---------- */
// абсолютная влажность, г/м³, из T (°C) и rh (%)
function absHumidity(t, rh) {
  const sv = 6.112 * Math.exp(17.62 * t / (243.12 + t)); // Па, насыщение
  return sv * (rh / 100) * 2.1674 / (273.15 + t);
}
function renderVent(data) {
  const hs = data.hourly, cur = data.current;
  // допущение о комнате: 21° и 45% — типичная отапливаемая квартира зимой
  const inAH = absHumidity(21, 45);
  const cs = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  const nowAH = cur.dew_point_2m != null
    ? absHumidity(cur.temperature_2m, cur.relative_humidity_2m) : null;
  if (nowAH == null) { els.cardVent.hidden = true; return; }
  // окна: снаружи заметно суше, не сильный мороз и без осадков
  let best = null;
  for (let i = cs; i < Math.min(cs + 24, hs.time.length); i++) {
    const t = hs.temperature_2m[i], rh = hs.relative_humidity_2m[i];
    if (t == null || rh == null) continue;
    const ah = absHumidity(t, rh);
    const ok = ah < inAH - 1 && t > -10 && (hs.precipitation[i] || 0) < 0.2;
    if (ok && (!best || ah < best.ah)) best = { i, ah, t };
  }
  let html;
  if (best) {
    const cold = best.t < -5 ? "по 5 минут, иначе выстудите комнату" : "10–15 минут сквозняком";
    html = "Ориентир комнаты — <b>" + inAH.toFixed(1) + " г/м³</b> (21° · 45%), на улице сейчас <b>" +
      nowAH.toFixed(1) + " г/м³</b>. Лучшее окно — <b>" + fmtTime(hs.time[best.i]) +
      "</b> (" + round(uT(best.t)) + "°): открыть " + cold + ".";
  } else if (nowAH >= inAH) {
    html = "На улице влажнее, чем в комнате (" + nowAH.toFixed(1) + " г/м³) — долгое проветривание " +
      "принесёт влагу и повысит риск конденсата и плесени на холодных стенах.";
  } else {
    html = "Разумных окон для проветривания в ближайшие сутки нет: снаружи слишком сыро или морозно. " +
      "Короткое проветривание — по необходимости.";
  }
  // морозный воздух почти не несёт влаги — после проветривания в комнате станет ещё суше
  if (cur.temperature_2m <= 0) {
    html += "<br>Морозный воздух после проветривания высушит комнату — увлажнитель или мокрое полотенце на батарее.";
  }
  // конденсат на окнах: точка росы комнаты (21°/45% ≈ 8.6°) выше температуры внутреннего стекла (≈ улица + 5°)
  if (cur.temperature_2m != null && cur.temperature_2m + 5 < 8.6) {
    html += "<br><b>Окна будут запотевать</b> — стекло остыло ниже точки росы комнаты. " +
      "Короткое частое проветривание и не задвигайте шторы вплотную к подоконнику.";
  }
  els.ventNote.innerHTML = html;
  els.cardVent.hidden = false;
}

/* ---------- зимние активности: лыжи, санки, каток ---------- */
function renderWinter(data) {
  const d = data.daily, hs = data.hourly, cur = data.current;
  const mon = new Date(cur.time).getMonth();
  const warmWeek = d.temperature_2m_max.slice(1, 8).every((t) => t == null || t > 5);
  if (!(mon >= 9 || mon <= 2) || warmWeek) { els.cardWinter.hidden = true; return; }
  const lines = [];
  // лучший день: свежий снег, минус не лютый, тихо
  let best = null;
  for (let i = 1; i <= Math.min(7, d.time.length - 1); i++) {
    const tmax = d.temperature_2m_max[i], tmin = d.temperature_2m_min[i];
    if (tmax == null || tmin == null) continue;
    let sc = 0;
    if (tmin <= 0 && tmax <= 2) sc += 2;                 // снег не тает
    if ((d.snowfall_sum ? d.snowfall_sum[i] || 0 : 0) >= 1) sc += 3; // свежий снег
    if (tmin >= -15) sc += 1;                            // не лютый мороз
    if ((d.wind_gusts_10m_max ? d.wind_gusts_10m_max[i] || 99 : 99) <= 40) sc += 1;
    if (sc >= 4 && (!best || sc > best.sc)) best = { i, sc };
  }
  if (best) {
    const dt = new Date(d.time[best.i] + "T12:00:00");
    lines.push("Лучший день — <b>" + DAYS[dt.getDay()].toLowerCase() + " (" + dt.getDate() + " " +
      MONTHS_GEN[dt.getMonth()] + ")</b>: " + round(uT(d.temperature_2m_min[best.i])) + "…" +
      round(uT(d.temperature_2m_max[best.i])) + "°" +
      ((d.snowfall_sum ? d.snowfall_sum[best.i] || 0 : 0) >= 1 ? ", свежий снег" : ", лыжня держится"));
  } else {
    lines.push("На этой неделе классического зимнего дня не предвидится — каток в зале надёжнее.");
  }
  // снеговая линия и температура на высотах (сухоадиабатический градиент ≈ 6.5°/км)
  const fl = hs.freezing_level_height || [];
  const cIdx = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  const flNext = fl.slice(cIdx, cIdx + 24).filter((v) => v != null);
  if (flNext.length) {
    const snowLine = Math.round(Math.min(...flNext) / 50) * 50;
    lines.push("Снеговая линия сейчас ~<b>" + snowLine.toLocaleString("ru-RU") + " м</b>" +
      (snowLine <= 600 ? " — минус уже у самой земли." : snowLine <= 1500 ? " — за снегом на холмы." : " — снег только в горах."));
    const t1000 = cur.temperature_2m - 6.5;
    lines.push("На высоте 1000 м около <b>" + round(uT(t1000)) + "°</b>, на 2000 м — <b>" +
      round(uT(cur.temperature_2m - 13)) + "°</b> (одевайтесь слоями).");
  }
  // мокрый снег по часам: осадки при T −2…+2 — «каша», налипает и скользко
  {
    const cIdxW = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
    const spans = [];
    for (let i = cIdxW; i < Math.min(cIdxW + 24, hs.time.length); i++) {
      const t = hs.temperature_2m[i], pr = hs.precipitation[i];
      if (t == null || !(pr > 0.1) || t < -2 || t > 2) continue;
      const last = spans[spans.length - 1];
      if (last && last.end === i - 1) last.end = i;
      else spans.push({ start: i, end: i });
    }
    if (spans.length) {
      lines.push("<b>Мокрый снег</b> (" +
        spans.map((s) => hs.time[s.start].slice(11, 16) + "–" + hs.time[s.end].slice(11, 16)).join(", ") +
        ") — снежная каша: непромокаемая обувь, лужи у бордюров к вечеру встанут льдом.");
    }
  }
  els.winterNote.innerHTML = lines.join("<br>");
  els.cardWinter.hidden = false;
}

/* ---------- таяние и сосульки: цикл замерзания + нагрузка на крышу ---------- */
function renderIcicle(data) {
  const d = data.daily, cur = data.current;
  const mon = new Date(cur.time).getMonth();
  const recentSnow = (d.snowfall_sum ? d.snowfall_sum.slice(0, 3).reduce((a, b) => a + (b || 0), 0) : 0);
  const snowy = recentSnow >= 0.5 || (state.snow30Total || 0) >= 1;
  if (!(mon >= 9 || mon <= 2) || !snowy) { els.cardIcicle.hidden = true; return; }
  const lines = [];
  // цикл «днём тает — ночью подмораживает» = фабрика сосулек
  let meltDays = 0, refreezeNights = 0;
  for (let i = 1; i <= Math.min(7, d.time.length - 1); i++) {
    if (d.temperature_2m_max[i] != null && d.temperature_2m_max[i] > 0) meltDays++;
    if (d.temperature_2m_min[i] != null && d.temperature_2m_min[i] < 0) refreezeNights++;
  }
  if (d.temperature_2m_max[1] > 0 && d.temperature_2m_min[2] != null && d.temperature_2m_min[2] < 0) {
    lines.push("Сегодня днём тает (до <b>" + round(uT(d.temperature_2m_max[1])) + "°</b>), ночью подморозит " +
      "(до <b>" + round(uT(d.temperature_2m_min[2])) + "°</b>) — к вечеру растут сосульки и наледь. " +
      "Под карнизами и козырьками не ходить.");
  } else if (meltDays >= 2 && refreezeNights >= 2) {
    lines.push("На неделе <b>" + meltDays + " " + plural(meltDays, "день оттепели", "дня оттепели", "дней оттепели") +
      "</b> и <b>" + refreezeNights + " " + plural(refreezeNights, "ночной заморозок", "ночных заморозка", "ночных заморозков") +
      "</b> — классический цикл таяния: сосульки будут расти каждый день.");
  } else if (d.temperature_2m_max[1] <= 0) {
    lines.push("Мороз держит снег на крышах — сосулек пока не ожидается.");
  } else {
    lines.push("Стабильный плюс без ночных заморозков — снег сходит постепенно, без ледяного нароста.");
  }
  // нагрузка на крышу: покров (snow_height, м → см) × плотность по температуре
  const hs = data.hourly;
  const cIdx = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  const sh = hs.snow_height && hs.snow_height[cIdx] != null ? hs.snow_height[cIdx] * 100 : null;
  if (sh != null && sh >= 5) {
    const dens = cur.temperature_2m < -8 ? 120 : cur.temperature_2m < 0 ? 200 : 300; // кг/м³: сухой / слежавшийся / мокрый
    const load = Math.round((sh / 100) * dens);
    lines.push("Покров ~<b>" + round(sh) + " см</b> — оценка нагрузки на кровлю <b>~" + load + " кг/м²</b>" +
      (load > 150 ? " (серьёзная — плоскую крышу стоит чистить)." :
       load > 60 ? " (заметная, следите за плоскими участками)." : " — приемлемая для исправной кровли."));
  }
  els.icicleNote.innerHTML = lines.join("<br>");
  els.cardIcicle.hidden = false;
}

/* ---------- прогулка с собакой ---------- */
function renderDog(data) {
  const hs = data.hourly, cur = data.current;
  const cs = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  // окно: собаке комфортно при ощущаемых −10…+20, хуже всего мороз <−15 и жара >25
  let best = null;
  for (let i = cs; i < Math.min(cs + 24, hs.time.length); i++) {
    const f = hs.apparent_temperature[i];
    if (f == null) continue;
    let sc = Math.abs(f - 15) * 2.5;
    if (f > 25) sc += (f - 25) * 6;
    if (f < -15) sc += (f + 15) * -6;
    sc += (hs.precipitation[i] || 0) * 40 + Math.max((hs.wind_speed_10m[i] || 0) - 30, 0) * 2;
    if (!best || sc < best.sc) best = { i, sc, f };
  }
  if (!best) { els.cardDog.hidden = true; return; }
  const isTomorrow = hs.time[best.i].slice(0, 10) !== cur.time.slice(0, 10);
  const winTxt = "<b>" + fmtTime(hs.time[best.i]) + "–" + fmtTime(hs.time[Math.min(best.i + 2, hs.time.length - 1)]) + "</b>" +
    (isTomorrow ? " (завтра)" : "") + ", около " + round(uT(best.f)) + "°";
  // лапы: реагенты зимой, горячий асфальт летом
  let paws = "";
  if (cur.temperature_2m <= 1 && (cur.precipitation > 0 || SNOW_CODES.includes(cur.weather_code))) {
    paws = " На дорогах реагенты — после прогулки помыть лапы.";
  } else if (cur.temperature_2m >= 28) {
    paws = " Асфальт раскалён — выгул только ранним утром и по траве.";
  }
  const fNow = cur.apparent_temperature;
  const mood = fNow >= 25 ? "Жарковато: короткий выгул и вода с собой" :
    fNow >= 8 ? "Погоде хвост — гулять можно подольше" :
    fNow >= -10 ? "Комфортно, но следите за лапами" :
    fNow >= -18 ? "Холодно: активный выгул покороче" : "Лютый мороз — только по нужде, в пару минут";
  els.dogNote.innerHTML = mood + ". Лучшее окно — " + winTxt + "." + paws;
  els.cardDog.hidden = false;
}

/* ---------- до первых +15° ---------- */
function renderWarmCountdown(data) {
  const d = data.daily;
  const idx = d.temperature_2m_max.findIndex((t, i) => i >= 1 && t != null && t >= 15);
  if (idx < 0) { els.warmNote.hidden = true; els.warmNote.innerHTML = ""; return; }
  const days = idx - 1;
  const dt = new Date(d.time[idx] + "T12:00:00");
  els.warmNote.innerHTML = days === 0
    ? "Уже сегодня до <b>" + round(uT(d.temperature_2m_max[1])) + "°</b> — по-весеннему тепло."
    : "До первых +15° — <b>" + days + " " + plural(days, "день", "дня", "дней") + "</b> (" +
      DAYS[dt.getDay()].toLowerCase() + ", " + dt.getDate() + " " + MONTHS_GEN[dt.getMonth()] + ").";
  els.warmNote.hidden = false;
}

/* ---------- индекс клёва (рыбалка) ---------- */
function renderFish(data) {
  const hs = data.hourly;
  const cur = data.current;
  // стабильность давления за 12 часов
  const cs = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);
  const pNow = hs.surface_pressure[cs], p12 = hs.surface_pressure[Math.max(cs - 12, 0)];
  const dP = pNow != null && p12 != null ? pNow - p12 : 0;
  // средний ветер и порывы на ближайшие 12 часов
  const wnd = hs.wind_speed_10m.slice(cs, cs + 12).filter((v) => v != null);
  const gust = hs.wind_gusts_10m ? hs.wind_gusts_10m.slice(cs, cs + 12).filter((v) => v != null) : [];
  const avgW = wnd.length ? wnd.reduce((a, b) => a + b, 0) / wnd.length : 10;
  const maxG = gust.length ? Math.max(...gust) : 0;
  // фаза луны: новолуние/полнолуние — традиционно активнее клёв
  const SYNODIC = 29.53058867, moonRef = Date.UTC(2000, 0, 6, 18, 14);
  const phase = (((Date.now() - moonRef) / 86400000) % SYNODIC + SYNODIC) % SYNODIC / SYNODIC;
  const moonEdge = Math.min(phase, 1 - phase); // близость к новолунию/полнолунию
  let score = 62;
  score -= Math.abs(dP) * 4;              // скачок давления — главный враг клёва
  score -= Math.max(avgW - 5, 0) * 2.5;   // сильный ветер мешает
  score -= Math.max(maxG - 15, 0) * 1.2;
  if (moonEdge < 0.08) score += 12;       // новолуние/полнолуние ±сутки
  score = Math.max(5, Math.min(95, Math.round(score)));
  const verdict = score >= 70 ? "Хороший" : score >= 45 ? "Средний" : "Слабый";
  const why = [];
  if (Math.abs(dP) >= 3) why.push("давление " + (dP > 0 ? "растёт" : "падает") + " на " + round(Math.abs(dP) * 0.75) + " мм рт. ст. за 12 ч");
  else why.push("давление стабильное");
  if (avgW > 8) why.push("сильный ветер " + round(avgW) + " км/ч");
  else why.push("ветер " + round(avgW) + " км/ч");
  if (moonEdge < 0.08) why.push("близко " + (phase < 0.5 ? "новолуние" : "полнолуние"));
  // окно: 3 дневных часа с самым слабым ветром без осадков
  let best = null;
  for (let i = cs; i < Math.min(cs + 24, hs.time.length - 3); i++) {
    if (hs.is_day && hs.is_day[i] !== 1) continue;
    if ((hs.precipitation[i] || 0) > 0.1) continue;
    const w = hs.wind_speed_10m[i] || 99;
    if (!best || w < best.w) best = { i, w };
  }
  const winTxt = best ? " Лучшее окно: <b>" + fmtTime(hs.time[best.i]) + "–" +
    fmtTime(hs.time[best.i + 3]) + "</b>, ветер " + round(uW(best.w)) + W_UNIT() + "." : "";
  els.fishNote.innerHTML = "Клёв сегодня: <b>" + score + " из 100 — " + verdict + "</b> (" +
    why.join(", ") + ")." + winTxt;
  els.cardFish.hidden = false;
}

/* ---------- события недели: аномалии на 8 дней вперёд ---------- */
function renderEvents(data) {
  const d = data.daily;
  const ev = [];
  for (let i = 1; i < Math.min(9, d.time.length); i++) {
    const date = d.time[i].slice(8, 10) + "." + d.time[i].slice(5, 7);
    const g = d.wind_gusts_10m_max ? d.wind_gusts_10m_max[i] : null;
    if (g != null && g >= 60) ev.push("<b>" + date + "</b> — шквалы до " + round(uW(g)) + W_UNIT());
    const sn = d.snowfall_sum ? d.snowfall_sum[i] : null;
    if (sn != null && sn >= 5) ev.push("<b>" + date + "</b> — снегопад " + round(sn) + " см");
    const pr = d.precipitation_sum ? d.precipitation_sum[i] : null;
    if (pr != null && pr >= 15) ev.push("<b>" + date + "</b> — сильный дождь " + round(pr) + " мм");
    if (i > 1 && d.temperature_2m_max[i] != null && d.temperature_2m_max[i - 1] != null) {
      const jump = d.temperature_2m_max[i] - d.temperature_2m_max[i - 1];
      if (Math.abs(jump) >= 10) {
        ev.push("<b>" + date + "</b> — резкое " + (jump > 0 ? "потепление" : "похолодание") + " на " +
          round(Math.abs(jump) * (state.units.t === "f" ? 1.8 : 1)) + "° за сутки");
      }
    }
    const f = d.temperature_2m_min[i];
    if (f != null && f <= -15) ev.push("<b>" + date + "</b> — крепкий мороз до " + round(uT(f)) + "°");
  }
  if (!ev.length) {
    els.eventsNote.innerHTML = "Спокойная неделя: без шквалов, снегопадов и резких скачков температуры.";
  } else {
    els.eventsNote.innerHTML = ev.slice(0, 6).join("<br>");
  }
  els.cardEvents.hidden = false;
}

/* ---------- год температур: климат-норма 2016–2025 + сегодня ---------- */
async function loadYearCurve(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    daily: "temperature_2m_mean",
    start_date: "2016-01-01",
    end_date: "2025-12-31",
    timezone: "auto",
  });
  try {
    const d = await fetchJson("https://archive-api.open-meteo.com/v1/archive?" + params);
    const t = d.daily.temperature_2m_mean, dates = d.daily.time;
    // группируем по числу месяца (29 февраля пропускаем)
    const acc = {};
    for (let i = 0; i < t.length; i++) {
      if (t[i] == null || dates[i].slice(5) === "02-29") continue;
      const key = dates[i].slice(5);
      (acc[key] = acc[key] || []).push(t[i]);
    }
    const keys = Object.keys(acc).sort();
    const norm = keys.map((k) => acc[k].reduce((a, b) => a + b, 0) / acc[k].length);
    const W = 320, H = 130, padX = 14, top = 14, bot = 100;
    const mn = Math.min(...norm), mx = Math.max(...norm);
    const span = Math.max(mx - mn, 1);
    const X = (i) => padX + (i / (norm.length - 1)) * (W - padX * 2);
    const Y = (v) => bot - ((v - mn) / span) * (bot - top);
    let path = "";
    for (let i = 0; i < norm.length; i++) {
      path += (i ? " L " : "M ") + X(i).toFixed(1) + " " + Y(norm[i]).toFixed(1);
    }
    // точка «сегодня» на кривой нормы
    const todayKey = state.lastData.daily.time[1].slice(5);
    const tIdx = keys.indexOf(todayKey);
    let dot = "";
    if (tIdx >= 0) {
      dot = '<circle cx="' + X(tIdx).toFixed(1) + '" cy="' + Y(norm[tIdx]).toFixed(1) +
        '" r="3.5" fill="#ffd166"/>';
    }
    const curve = '<path d="' + path + '" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="1.8"/>' +
      '<line x1="' + padX + '" y1="' + Y(0) + '" x2="' + (W - padX) + '" y2="' + Y(0) +
      '" stroke="rgba(255,255,255,0.25)" stroke-dasharray="3 3"/>' + dot;
    els.yearCurve.innerHTML = curve;
    // когда «приходит весна»: норма впервые держится выше +8°
    let spring = null, peakI = 0, lowI = 0;
    for (let i = 0; i < norm.length; i++) {
      if (spring == null && norm[i] >= 8 && i + 4 < norm.length && norm.slice(i, i + 5).every((v) => v >= 8)) spring = i;
      if (norm[i] > norm[peakI]) peakI = i;
      if (norm[i] < norm[lowI]) lowI = i;
    }
    const fmtD = (i) => {
      const dd = new Date("2001-" + keys[i] + "T12:00:00");
      return dd.getDate() + " " + MONTHS_GEN[dd.getMonth()];
    };
    const curT = state.lastData.current.temperature_2m;
    els.yearCurveNote.innerHTML = "Норма сегодня: <b>" + round(uT(norm[tIdx])) + "°</b> (сейчас " +
      round(uT(curT)) + "°, " + (curT > norm[tIdx] ? "теплее" : "холоднее") + " нормы на " +
      round(Math.abs(uT(curT) - uT(norm[tIdx]))) + "°) · весна обычно с <b>" +
      fmtD(spring != null ? spring : 0) + "</b> · пик нормы <b>" + round(uT(mx)) + "°</b> (" +
      fmtD(peakI) + "), минимум <b>" + round(uT(mn)) + "°</b> (" + fmtD(lowI) + ")";
    els.cardYearCurve.hidden = false;
  } catch {
    els.cardYearCurve.hidden = true;
  }
}

/* ---------- копировать погоду текстом ---------- */
els.copyBtn.addEventListener("click", async () => {
  const data = state.lastData;
  if (!data || !state.lastPlace) return;
  const cur = data.current;
  const info = wmoInfo(cur.weather_code);
  const txt = state.lastPlace.name + ": " + round(uT(cur.temperature_2m)) + "°, " + info.desc.toLowerCase() +
    ", ощущается " + round(uT(cur.apparent_temperature)) + "°" +
    (cur.wind_speed_10m != null ? ", ветер " + round(uW(cur.wind_speed_10m)) + W_UNIT() : "") +
    ". Сегодня " + round(uT(data.daily.temperature_2m_min[1])) + "…" + round(uT(data.daily.temperature_2m_max[1])) + "°.";
  try {
    await navigator.clipboard.writeText(txt);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch { /* ignore */ }
    ta.remove();
  }
  els.copyBtn.textContent = "Скопировано ✓";
  setTimeout(() => { els.copyBtn.textContent = "Копировать"; }, 1800);
});

/* ---------- ссылка на выбранный город ---------- */
els.shareLink.addEventListener("click", async () => {
  const p = state.lastPlace;
  if (!p || p.latitude == null) return;
  const u = new URL(location.origin + location.pathname);
  u.searchParams.set("lat", p.latitude);
  u.searchParams.set("lon", p.longitude);
  if (p.name) u.searchParams.set("name", p.name);
  if (p.country) u.searchParams.set("country", p.country);
  try {
    await navigator.clipboard.writeText(u.href);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = u.href;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch { /* ignore */ }
    ta.remove();
  }
  els.shareLink.textContent = "Скопировано ✓";
  setTimeout(() => { els.shareLink.textContent = "Ссылка на город"; }, 1800);
});

/* ---------- советы на день (что надеть + предупреждения) ---------- */
function buildTips(data) {
  const cur = data.current, daily = data.daily, T = 1;
  const tips = [];
  const hs = data.hourly;
  const cs = Math.max(hs.time.findIndex((t) => t.slice(0, 13) >= cur.time.slice(0, 13)), 0);

  // что надеть — по ощущаемой температуре + личная калибровка (мерзляк −5°, закалённый +5°)
  const f = cur.apparent_temperature + (state.comfort === "cold" ? -5 : state.comfort === "hot" ? 5 : 0);
  let wear;
  if (f <= -15) wear = "пуховик, шапка и перчатки — серьёзный мороз";
  else if (f <= -5) wear = "зимняя куртка, шапка и тёплые перчатки";
  else if (f <= 2) wear = "тёплая куртка, шапка не помешает";
  else if (f <= 10) wear = "демисезонная куртка или свитер";
  else if (f <= 17) wear = "ветровка или лёгкий свитер";
  else if (f <= 25) wear = "футболка и лёгкая одежда";
  else wear = "максимум лёгкости: футболка и головной убор";
  if (RAIN_CODES.includes(cur.weather_code)) wear += ", возьмите зонт";
  tips.push({ ico: "shirt", html: "<b>Что надеть:</b> " + wear + "." });

  // пользовательские пороги: «оповещать, если…» (шторка «Доступность»)
  const al = state.alerts || {};
  if (al.wind != null && daily.wind_speed_10m_max && daily.wind_speed_10m_max[T] != null &&
      daily.wind_speed_10m_max[T] >= al.wind) {
    tips.push({ ico: "wind", html: "<b>⚠ Ваш порог ветра (≥ " + al.wind + " м/с):</b> сегодня порывы до " +
      round(uW(daily.wind_speed_10m_max[T])) + " м/с." });
  }
  if (al.tmin != null && daily.temperature_2m_min && daily.temperature_2m_min[T] != null &&
      daily.temperature_2m_min[T] <= al.tmin) {
    tips.push({ ico: "thermometer", html: "<b>⚠ Ваш порог холода (≤ " + al.tmin + "°):</b> ночью до " +
      round(uT(daily.temperature_2m_min[T])) + "°." });
  }
  if (al.precip != null && daily.precipitation_sum && daily.precipitation_sum[T] != null &&
      daily.precipitation_sum[T] >= al.precip) {
    tips.push({ ico: "umbrella", html: "<b>⚠ Ваш порог осадков (≥ " + al.precip + " мм):</b> сегодня " +
      round(daily.precipitation_sum[T]) + " мм." });
  }

  // возвратные заморозки: укрыть рассаду (весна/осень) — важный совет, сразу после «что надеть»
  const monFrost = new Date(cur.time).getMonth();
  if ([3, 4, 9, 10].includes(monFrost)) {
    for (let i = 1; i <= 3 && i < daily.temperature_2m_min.length; i++) {
      const tn = daily.temperature_2m_min[i];
      if (tn != null && tn <= 2) {
        const dt = new Date(daily.time[i] + "T12:00:00");
        const when = i === 1 ? "этой ночью" : "в ночь на " + DAYS[dt.getDay()].toLowerCase();
        tips.push({ ico: "sprout", html: "<b>Заморозки в саду:</b> " + when + " до " + round(uT(tn)) +
          "° — укройте рассаду и цветники, вечером пролейте грядки: влажная земля держит тепло." });
        break;
      }
    }
  }

  // ребёнку на прогулку: слои, чуть теплее взрослого (бегает, но не жалуется)
  const kidF = f - 2;
  let kid;
  if (kidF <= -15) kid = "термобельё, флис и зимний комбинезон, шерстяные носки, двойные варежки";
  else if (kidF <= -5) kid = "термобельё или флис + зимний комбинезон, шапка и варежки";
  else if (kidF <= 2) kid = "флис + демисезонный комбинезон, шапка";
  else if (kidF <= 10) kid = "свитер и куртка, шапка по ветру";
  else kid = "один-два слоя и запасная футболка в рюкзак — вспотеет";
  tips.push({ ico: "shirt", html: "<b>Ребёнку на прогулку:</b> " + kid + "." });

  // обувь на сегодня: снег/лужи/жара
  if (daily.precipitation_sum && daily.temperature_2m_min[1] != null) {
    const pr1 = daily.precipitation_sum[1] || 0, sn1 = daily.snowfall_sum ? (daily.snowfall_sum[1] || 0) : 0;
    const t1 = daily.temperature_2m_min[1];
    let shoe;
    if (sn1 > 0.3 || (t1 <= -5 && pr1 > 0.2)) shoe = "зимняя — снег и слякоть";
    else if (pr1 > 1) shoe = "непромокаемая — за день ожидается " + String(round(pr1 * 10) / 10).replace(".", ",") + " мм осадков";
    else if (t1 >= 22) shoe = "лёгкая и открытая — жарко";
    else if (t1 <= 0) shoe = "тёплая зимняя — подмораживает";
    if (shoe) tips.push({ ico: "boot", html: "<b>Обувь на сегодня:</b> " + shoe + "." });
  }

  // прогулка с коляской: самое длинное «мягкое» дневное окно (младенцу важны плавные условия)
  {
    let winS = -1, winE = -1, run = 0;
    for (let i = cs; i < Math.min(cs + 24, hs.time.length); i++) {
      const t = hs.temperature_2m[i], w = hs.wind_speed_10m[i], p = hs.precipitation[i] || 0;
      const ok = hs.is_day[i] === 1 && t != null && t >= -10 && t <= 15 && (w || 0) <= 20 && p < 0.2;
      if (ok) { run++; if (run > winE - winS + 1) { winS = i - run + 1; winE = i; } }
      else run = 0;
    }
    if (winS >= 0 && winE - winS + 1 >= 1) {
      const frm = hs.time[winS].slice(11, 16), to = hs.time[winE].slice(11, 16);
      tips.push({ ico: "baby", html: "<b>Коляска:</b> самое мягкое окно для прогулки — <b>" + frm + "–" + to +
        "</b> (без осадков, ветер до " + Math.round(hs.wind_speed_10m[winS]) + " км/ч, около " + round(uT(hs.temperature_2m[winS])) + "°)." });
    }
  }

  // зимние ощущения: скрип снега и пар изо рта (физика морозного воздуха)
  if (cur.temperature_2m <= -10) {
    tips.push({ ico: "snow", html: "<b>Снег скрипит под ногами</b> — ниже −10° ледяные кристаллы " +
      "ломаются с хрустом, а дыхание превращается в иней на воротнике. Мороз крепчает к утру." });
  } else if (cur.temperature_2m <= -5) {
    tips.push({ ico: "snow", html: "<b>Пар изо рта</b> — выдыхаемый воздух конденсируется на морозе. " +
      "Настоящий скрип снега появится в „всего лишь“ пять градусов холода." });
  }

  // сушка белья на улице: окно сухо + не сыро + ветер + день
  if (hs.relative_humidity_2m && hs.precipitation && hs.wind_speed_10m) {
    let win = null;
    for (let i = cs; i < Math.min(cs + 12, hs.time.length - 3); i++) {
      let ok = true;
      for (let j = i; j < i + 3; j++) {
        const rh = hs.relative_humidity_2m[j], pr = hs.precipitation[j],
              w = hs.wind_speed_10m[j], day = hs.is_day ? hs.is_day[j] : 1;
        if (rh == null || pr == null || w == null || rh > 75 || pr > 0.2 || w < 1 || !day) { ok = false; break; }
      }
      if (ok) { win = i; break; }
    }
    if (win != null) {
      tips.push({ ico: "shirt", html: "<b>Сушка белья:</b> с " + hs.time[win].slice(11, 16) + " до " +
        hs.time[Math.min(win + 3, hs.time.length - 1)].slice(11, 16) +
        " — сухо, влажность <75% и ветрено: высохнет быстро." });
    } else {
      tips.push({ ico: "shirt", html: "<b>Сушка белья:</b> в ближайшие 12 часов на улице не высохнет — оставьте дома." });
    }
  }

  // туман на дорогах: видимость ниже километра в ближайшие 12 часов
  if (hs.visibility) {
    let fogIdx = -1;
    for (let i = cs; i < Math.min(cs + 12, hs.time.length); i++) {
      if (hs.visibility[i] != null && hs.visibility[i] < 1000) { fogIdx = i; break; }
    }
    if (fogIdx >= 0) {
      const km = Math.max(round(hs.visibility[fogIdx] / 100) / 10, 0.1);
      tips.push({ ico: "fog", html: "<b>Туман на дорогах:</b> около " + hs.time[fogIdx].slice(11, 16) +
        " видимость всего " + km + " км — противотуманные фары, дистанция, без дальнего света." });
    }
  }

  // тепловой стресс: опасный мокрый термометр в жару
  const wbNow = wetBulb(cur.temperature_2m, cur.relative_humidity_2m);
  if (wbNow != null && wbNow >= 24) {
    tips.push({ ico: "thermometer", html: "<b>Тепловой стресс:</b> мокрый термометр " + round(wbNow) +
      "° — пот почти не испаряется. Тень, вода, минимум нагрузки в пик жары." });
  }

  // время до ожога по УФ (тип кожи I–II): эритема ≈ 200/(УФ·3) минут
  const dayNow = hs.is_day ? hs.is_day[cs] === 1 : true;
  if (cur.uv_index != null && cur.uv_index >= 3 && dayNow) {
    const burn = Math.max(10, Math.round(200 / (cur.uv_index * 3) / 5) * 5);
    // пик УФ сегодня: время максимального hourly-индекса в светлое время
    let uvPeak = "";
    if (hs.uv_index && hs.uv_index.length) {
      let pi = -1, pv = cur.uv_index;
      for (let i = cs; i < Math.min(cs + 18, hs.time.length); i++) {
        if (hs.is_day && hs.is_day[i] !== 1) continue;
        if (hs.uv_index[i] != null && hs.uv_index[i] > pv) { pv = hs.uv_index[i]; pi = i; }
      }
      if (pi >= 0) uvPeak = " Пик — около <b>" + hs.time[pi].slice(11, 16) + "</b> (УФ " + round(pv) + ").";
    }
    tips.push({ ico: "sun", html: "<b>Солнце активно (УФ " + round(cur.uv_index) + "):</b> без защиты кожа обгорает за ~" +
      burn + " мин. Крем SPF30+, головной убор, тень в полдень." + uvPeak });
  }
  // обморожение открытой кожи по ощущаемой температуре
  const feels = cur.apparent_temperature;
  if (feels != null && feels <= -25) {
    const frost = feels <= -35
      ? "за <b>~10 мин</b> — замотайте лицо: шарф, перчатки, ничего открытого"
      : "за <b>~30 мин</b> — перчатки и шарф обязательны, греть уши/щёки рукой";
    tips.push({ ico: "thermometer", html: "<b>Риск обморожения:</b> по ощущениям " + round(uT(feels)) + "° — открытая кожа пострадает " + frost + "." });
  }
  // снегоуборка: свежего снега много — беречь сердце
  const snowFall = daily.snowfall_sum ? daily.snowfall_sum[T] : null;
  if (snowFall != null && snowFall >= 5) {
    tips.push({ ico: "snow", html: "<b>Снегопад " + round(snowFall) + " см</b> — чистите в 2–3 захода с паузами: " +
      "рывок со снегопадом держит сердце в пике. Толкайте снег, а не поднимайте." });
  }
  // статическое электричество: сухой воздух в мороз
  if (cur.relative_humidity_2m != null && cur.relative_humidity_2m < 30 && cur.temperature_2m < 10) {
    tips.push({ ico: "droplet", html: "<b>Сухой воздух (" + round(cur.relative_humidity_2m) + "%)</b> — искрит и сушит кожу: " +
      "увлажнитель или мокрое полотенце, коснитесь ключом ручки, прежде чем браться рукой." });
  }
  // вода в неотапливаемом замёрзнет (дача, гараж, балкон)
  const tMinNow = daily.temperature_2m_min ? daily.temperature_2m_min[T] : null;
  if (tMinNow != null && tMinNow <= -2) {
    tips.push({ ico: "ice", html: "<b>Вода замёрзнет к утру (" + round(uT(tMinNow)) + "°)</b> — " +
      "уберите канистры и бочки из гаража/с сарая, бутылки с балкона, оставьте запас в термосе." });
  }
  // одеяло на ночь: совет по минимальной температуре
  if (tMinNow != null && tMinNow <= 5) {
    tips.push({ ico: "moon", html: "<b>Ночью " + round(uT(tMinNow)) + "°</b> — спальню лучше проветрить до сна, " +
      "но одеяло возьмите тёплое: открытое окно + мороз быстро остудят комнату." });
  }

  // причёска: высокая влажность и/или осадки — укладка держится плохо
  if (cur.relative_humidity_2m != null && (cur.relative_humidity_2m >= 70 || cur.precipitation > 0)) {
    tips.push({ ico: "droplet", html: "<b>Причёска сегодня — не главное:</b> влажность " + Math.round(cur.relative_humidity_2m) + "%" +
      (cur.wind_speed_10m > 20 ? " плюс ветер " + round(uW(cur.wind_speed_10m)) + W_UNIT() : "") +
      " — пушится всё, что не зафиксировано." });
  }

  // велопрогулка: день с 10–28°, ночами не холоднее +3, без дождя и не ветрено
  if (daily.temperature_2m_max && daily.precipitation_sum) {
    for (let i = 1; i <= Math.min(7, daily.time.length - 1); i++) {
      const tmax = daily.temperature_2m_max[i], tmin = daily.temperature_2m_min[i];
      if (tmax == null || tmax < 10 || tmax > 28 || (tmin != null && tmin < 3)) continue;
      if ((daily.precipitation_sum[i] || 0) >= 1) continue;
      if ((daily.wind_speed_10m_max ? daily.wind_speed_10m_max[i] || 99 : 99) > 25) continue;
      const dt = new Date(daily.time[i] + "T12:00:00");
      tips.push({ ico: "bike", html: "<b>День для велика</b> — " + DAYS[dt.getDay()].toLowerCase() + " (" +
        dt.getDate() + " " + MONTHS_GEN[dt.getMonth()] + "): до " + round(uT(tmax)) + "°, сухо и тихо." });
      break;
    }
  }

  // комфорт сна: минимум температуры на ближайшую ночь (до 9 утра)
  const nightSpan = hs.temperature_2m.slice(cs, cs + (24 - new Date(cur.time).getHours()) + 9);
  const nightMin = Math.min(...nightSpan.filter((v) => v != null));
  if (isFinite(nightMin)) {
    const blanket = nightMin >= 20 ? "достаточно простыни"
      : nightMin >= 14 ? "лёгкое одеяло"
      : nightMin >= 7 ? "тёплое одеяло"
      : nightMin >= 0 ? "тёплое одеяло, проветрите заранее"
      : "самая тёплая постель — ночь морозная";
    tips.push({ ico: "moon", html: "<b>Комфорт сна:</b> ночью около " + round(uT(nightMin)) + "° — " + blanket + "." });
    // лобовое стекло: морозная влажная ночь — утром лёд
    const nightLen = (24 - new Date(cur.time).getHours()) + 9;
    const nightRh = hs.relative_humidity_2m ? hs.relative_humidity_2m.slice(cs, cs + nightLen).filter((v) => v != null) : [];
    const nightSnow = hs.weather_code.slice(cs, cs + nightLen).some((c) => SNOW_CODES.includes(c));
    if (nightMin <= -1 && (nightRh.length && Math.max(...nightRh) >= 80 || nightSnow)) {
      tips.push({ ico: "car", html: "<b>Лёд на лобовом</b> — ночью " + round(uT(nightMin)) + "° и влажно: " +
        "утром скребок и запас 10 минут. Горячей водой не лить — треснет." });
    }
  }

  // ледяной дождь (56/57/66/67) в ближайшие 12 часов — гололёд крепче обычного
  if (hs.weather_code.slice(cs, cs + 12).some((c) => [56, 57, 66, 67].includes(c))) {
    tips.push({ ico: "sleet", html: "<b>Ледяной дождь в ближайшие часы</b> — гололёд крепче обычного: " +
      "ледяная корка на дорогах и проводах, без нужды не выезжайте." });
  }
  // иней на траве: холодная тихая сухая ночь без осадков (межсезонье)
  const tmin2 = daily.temperature_2m_min[2];
  if (tmin2 != null && tmin2 >= -6 && tmin2 <= 3 &&
      (daily.precipitation_sum[2] || 0) < 0.5 && cur.wind_speed_10m < 15) {
    const dt2 = new Date(daily.time[2] + "T12:00:00");
    tips.push({ ico: "snow", html: "<b>Утром " + DAYS[dt2.getDay()].toLowerCase() + " — иней:</b> " +
      "тёплая машина останется чистой, а вот клумбы и лобовое трогать не надо — само сойдёт к полудню." });
  }
  // дизель на морозе: солярка парафинится
  if (tmin2 != null && tmin2 <= -20) {
    tips.push({ ico: "car", html: "<b>Мороз " + round(uT(tmin2)) + "° ночью:</b> дизель может не завестись — " +
      "солярка парафинится. Ставьте авто в тепло или запасайтесь антигелем." });
  }
  // электротранспорт: батарея на морозе теряет ёмкость
  if (tmin2 != null && tmin2 <= -5) {
    const loss = tmin2 <= -15 ? "30–40" : tmin2 <= -10 ? "25–35" : "20–30";
    tips.push({ ico: "car", html: "<b>Электротранспорт:</b> на морозе до " + round(uT(tmin2)) +
      "° батарея теряет " + loss + "% запаса хода — планируйте зарядку раньше обычного." });
  }

  // дождь скоро (по 15-минуткам)
  const min = data.minutely_15;
  if (min && min.time) {
    const key = cur.time.slice(0, 16);
    const s = Math.max(min.time.findIndex((t) => t >= key), 0);
    const fut = min.precipitation.slice(s, s + 8);
    const st = fut.findIndex((v) => v > 0);
    if (st > 0 && st <= 4) {
      tips.push({ ico: "umbrella", html: "<b>Скоро осадки</b> — примерно через " + (st * 15) + " мин, зонт под рукой." });
    }
  }
  // УФ и витамин D перенесены в хвост функции — там же, где хозяйственные советы:
  // иначе они теряются при slice(0, 9), когда одновременно срабатывает много подсказок
  // душно: humidex при жаре
  if (cur.temperature_2m >= 24 && cur.relative_humidity_2m != null) {
    const e = (cur.relative_humidity_2m / 100) * 6.105 * Math.exp(17.27 * cur.temperature_2m / (237.7 + cur.temperature_2m));
    const hx = cur.temperature_2m + 0.5555 * (e - 10);
    if (hx >= 30) {
      tips.push({ ico: "droplet", html: "<b>Душно (humidex " + round(hx) + "°)</b> — влага мешает потеть, " +
        "нагрузка на сердце: тень, вода, поменьше движения." });
    }
  }
  // окно для покраски: сухо, 10–25°, тихо
  if (daily.temperature_2m_max && daily.wind_speed_10m_max) {
    for (let i = 1; i <= Math.min(7, daily.time.length - 1); i++) {
      const tmax = daily.temperature_2m_max[i];
      const pop = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] || 0 : 0;
      const pr = daily.precipitation_sum ? daily.precipitation_sum[i] || 0 : 0;
      if (tmax >= 10 && tmax <= 25 && pop < 40 && pr < 0.5 && (daily.wind_speed_10m_max[i] || 99) <= 20) {
        const dt = new Date(daily.time[i] + "T12:00:00");
        tips.push({ ico: "sprout", html: "<b>Окно для покраски</b> — " + DAYS[dt.getDay()].toLowerCase() + " (" +
          dt.getDate() + " " + MONTHS_GEN[dt.getMonth()] + "): " + round(uT(daily.temperature_2m_min[i])) + "…" +
          round(uT(tmax)) + "°, сухо и тихо — краска ляжет ровно." });
        break;
      }
    }
  }
  // ветер
  if (cur.wind_gusts_10m >= 45) {
    tips.push({ ico: "wind", html: "<b>Сильный ветер:</b> порывы до " + round(uW(cur.wind_gusts_10m)) + W_UNIT() + "." });
  }
  // ночные заморозки
  if (daily.temperature_2m_min[T] <= 0 && cur.temperature_2m > 4) {
    tips.push({ ico: "thermometer", html: "<b>Ночные заморозки:</b> к утру около " + round(uT(daily.temperature_2m_min[T])) + "° — возможно, гололёд." });
  }
  // жара
  if (daily.temperature_2m_max[T] >= 30) {
    tips.push({ ico: "droplet", html: "<b>Жара:</b> больше воды и тень в пик " + round(uT(daily.temperature_2m_max[T])) + "°." });
  }
  // гроза в ближайшие часы
  if (hs.weather_code.slice(cs, cs + 6).some((c) => [95, 96, 99].includes(c))) {
    tips.push({ ico: "thunder", html: "<b>Гроза в ближайшие часы</b> — не лучший день для прогулок под открытым небом." });
  }
  // туман / плохая видимость
  if (hs.visibility && hs.visibility[cs] != null && hs.visibility[cs] < 1000) {
    tips.push({ ico: "fog", html: "<b>Плохая видимость</b> — закладывайте больше времени на дорогу." });
  }
  // гололёд по часам: −3…+1° + осадки или влажность ≥85% — назвать рискованное окно
  let iceAt = null;
  for (let i = cs; i < Math.min(cs + 18, hs.time.length); i++) {
    const t = hs.temperature_2m[i];
    if (t != null && t >= -3 && t <= 1 &&
        ((hs.precipitation[i] || 0) > 0.1 || (hs.relative_humidity_2m[i] || 0) >= 85)) { iceAt = i; break; }
  }
  if (iceAt != null) {
    tips.push({ ico: "droplet", html: "<b>Скользко около " + fmtTime(hs.time[iceAt]) + " (" +
      round(uT(hs.temperature_2m[iceAt])) + "°)</b> — влажно и около нуля: протекторы, поменьше плитки." });
  }
  // большой перепад за день
  const amp = daily.temperature_2m_max[T] - daily.temperature_2m_min[T];
  if (amp >= 12) {
    const ampU = round(amp * (state.units.t === "f" ? 1.8 : 1));
    tips.push({ ico: "thermometer", html: "<b>Перепад за день ≈" + ampU + "°</b> — одевайтесь слоями." });
  }
  // полив: испарение ET0 минус осадки
  const et0 = daily.et0_fao_evapotranspiration ? daily.et0_fao_evapotranspiration[T] : null;
  if (et0 != null && et0 - (daily.precipitation_sum[T] || 0) >= 2) {
    const need = Math.round(et0 - (daily.precipitation_sum[T] || 0));
    tips.push({ ico: "sprout", html: "<b>Полив:</b> растения испарили ≈" + round(et0) + " мм, дождь не восполнит — полейте " +
      need * 10 + " л на м² грядок." });
  }
  // туман ночью/утром: воздух почти насыщен и тихо
  let fogAt = null;
  for (let i = cs; i < Math.min(cs + 24, hs.time.length); i++) {
    const td = hs.dew_point_2m[i], tf = hs.temperature_2m[i];
    if (td != null && tf != null && tf - td < 1.5 && (hs.wind_speed_10m[i] || 0) < 12 &&
        hs.is_day && hs.is_day[i] === 0) { fogAt = i; break; }
  }
  if (fogAt != null) {
    tips.push({ ico: "fog", html: "<b>Возможен туман</b> около " + fmtTime(hs.time[fogAt]) + " — воздух почти насыщен, ветра нет." });
  }
  // метель: свежий снег при сильном ветре
  if (daily.snowfall_sum && daily.wind_gusts_10m_max) {
    for (let i = 1; i < Math.min(8, daily.time.length); i++) {
      if ((daily.snowfall_sum[i] || 0) >= 1 && (daily.wind_gusts_10m_max[i] || 0) >= 40) {
        const dt = new Date(daily.time[i] + "T12:00:00");
        tips.push({ ico: "snow", html: "<b>Возможна метель " + DAYS[dt.getDay()].toLowerCase() + "</b> — снег при порывах до " +
          round(uW(daily.wind_gusts_10m_max[i])) + W_UNIT() + ", видимость упадёт." });
        break;
      }
    }
  }
  // питьевой режим
  const rhNow = cur.relative_humidity_2m;
  if (daily.temperature_2m_max[T] >= 25) {
    tips.push({ ico: "droplet", html: "<b>Пейте больше воды:</b> до " + round(uT(daily.temperature_2m_max[T])) +
      "° — организм теряет много влаги." });
  } else if (rhNow != null && rhNow < 30) {
    tips.push({ ico: "droplet", html: "<b>Сухой воздух (" + Math.round(rhNow) + "%)</b> — пейте воду и увлажняйте помещение." });
  }
  // сезон клещей
  const mon = new Date(cur.time).getMonth();
  if (mon >= 3 && mon <= 8 && daily.temperature_2m_max[T] >= 10 &&
      rhNow != null && rhNow >= 40 && rhNow <= 85) {
    tips.push({ ico: "bug", html: "<b>Активность клещей высокая</b> — в парке и лесу закрытая одежда, осмотр после прогулки." });
  }
  // уют-индекс: сыро/морозно и вечер — самое время для чая и пледа
  const hr = new Date(cur.time).getHours();
  if ((hr >= 18 || hr < 6) && (cur.precipitation > 0 || RAIN_CODES.includes(cur.weather_code) || cur.temperature_2m <= -5)) {
    tips.push({ ico: "bulb", html: cur.temperature_2m <= -5
      ? "<b>Морозный вечер</b> — идеален для горячего чая и тёплого пледа у окна."
      : "<b>Уютный вечер:</b> за окном осадки — плед, чай и любимый фильм." });
  }
  // первый снег сезона (сезон начинается 1 октября)
  if (SNOW_CODES.includes(cur.weather_code) || hs.weather_code.slice(cs, cs + 12).some((c) => SNOW_CODES.includes(c))) {
    const now = new Date(cur.time);
    const season = (now.getMonth() >= 9 ? now.getFullYear() : now.getFullYear() - 1) + "-" + (now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear());
    const key = "weather.firstsnow";
    if (localStorage.getItem(key) !== season) {
      localStorage.setItem(key, season);
      tips.unshift({ ico: "snow", html: "<b>Первый снег этого сезона!</b> Проверьте, где ваши варежки." });
    }
  }
  // смена шин: вся неделя холоднее +7° (зимой → зимние, весной → летние)
  const m = new Date(cur.time).getMonth(); // 0 = январь
  const coldWeek = daily.temperature_2m_max.slice(1, 8).every((t) => t != null && t <= 7);
  const warmWeek = daily.temperature_2m_max.slice(1, 8).every((t) => t != null && t >= 7);
  if ((m >= 8 || m <= 2) && coldWeek) {
    const y = new Date(cur.time).getFullYear();
    const season = "w" + (m >= 8 ? y : y - 1); // один ключ на весь холодный сезон
    if (localStorage.getItem("weather.tires") !== season) {
      localStorage.setItem("weather.tires", season);
      tips.push({ ico: "car", html: "<b>Пора на зимние шины</b> — вся неделя не выше +7°." });
    }
  } else if ((m >= 3 && m <= 4) && warmWeek) {
    const season = new Date(cur.time).getFullYear() + "-s";
    if (localStorage.getItem("weather.tires") !== season) {
      localStorage.setItem("weather.tires", season);
      tips.push({ ico: "car", html: "<b>Можно переобуться в летние шины</b> — вся неделя уже выше +7°." });
    }
  }
  // телефон на морозе: батарея разряжается в разы быстрее
  if (cur.temperature_2m <= -10) {
    tips.push({ ico: "thermometer", html: "<b>Мороз " + round(uT(cur.temperature_2m)) + "°:</b> телефон теряет заряд " +
      "в несколько раз быстрее — внутренний карман и пауэрбанк с собой." });
  }
  // мангальный день: ближайшие выходные без дождя, тихо и тепло
  if (daily.temperature_2m_max && daily.precipitation_sum) {
    for (let i = 1; i <= Math.min(7, daily.time.length - 1); i++) {
      const dt = new Date(daily.time[i] + "T12:00:00");
      if (dt.getDay() !== 0 && dt.getDay() !== 6) continue;
      const pop = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] || 0 : 0;
      if (daily.temperature_2m_max[i] >= 8 && pop < 40 && (daily.precipitation_sum[i] || 0) < 1 &&
          (daily.wind_gusts_10m_max ? daily.wind_gusts_10m_max[i] || 99 : 99) <= 30) {
        tips.push({ ico: "flame", html: "<b>Мангальный день</b> — " + DAYS[dt.getDay()].toLowerCase() + " (" +
          dt.getDate() + " " + MONTHS_GEN[dt.getMonth()] + "): до " + round(uT(daily.temperature_2m_max[i])) +
          "°, сухо и не ветрено. Уголь — с собой." });
        break;
      }
    }
  }
  // когда помыть машину: первый день недели без осадков
  const dryDay = daily.time.findIndex((t, i) =>
    i >= 1 && i <= 7 &&
    (daily.precipitation_probability_max ? daily.precipitation_probability_max[i] || 100 : 100) < 30 &&
    (daily.precipitation_sum ? daily.precipitation_sum[i] || 1 : 1) < 1);
  if (dryDay > 0) {
    const dt = new Date(daily.time[dryDay] + "T12:00:00");
    tips.push({ ico: "car", html: "<b>Мыть машину лучше " + DAYS[dt.getDay()].toLowerCase() + " (" +
      dt.getDate() + " " + MONTHS_GEN[dt.getMonth()] + ")</b> — дождя не обещают." });
  }
  // липкий снег: около нуля и идёт — налипает на ветки, провода, дворники
  const snIdx = hs.snowfall ? hs.snowfall.findIndex((v, i) =>
    i >= cs && i <= cs + 8 && v > 0.15 && hs.temperature_2m[i] > -1 && hs.temperature_2m[i] < 3) : -1;
  if (snIdx > 0) {
    tips.push({ ico: "snow", html: "<b>Липкий снег</b> около " + hs.time[snIdx].slice(11, 16) +
      " — налипает на ветки, провода и дворники; стряхивайте с молодых деревьев, иначе сломает." });
  }
  // пикник: ближайшее окно на 5 дней (тёпло, сухо, тихо)
  for (let i = T; i < Math.min(T + 5, daily.time.length); i++) {
    const tx = daily.temperature_2m_max[i], pr = daily.precipitation_sum[i], wMax = daily.wind_speed_10m_max[i];
    if (tx != null && tx >= 15 && tx <= 27 && (pr || 0) < 1 && (wMax || 0) < 30) {
      const dt = new Date(daily.time[i] + "T12:00:00");
      tips.push({ ico: "sun-small", html: "<b>Пикник-погода:</b> " + (i === T ? "сегодня" : DAYS[dt.getDay()].toLowerCase()) +
        " — до " + round(uT(tx)) + "°" + ((pr || 0) < 0.3 ? ", сухо" : ", дождя почти нет") + "." });
      break;
    }
  }
  // когда просохнут дороги: последний осадок + ~2–3 ч солнца и ветра
  {
    let lastWet = -1;
    for (let i = cs; i < Math.min(cs + 24, hs.time.length); i++) {
      if ((hs.precipitation[i] || 0) > 0.1) lastWet = i;
    }
    if (lastWet >= 0) {
      let dry = -1;
      for (let i = lastWet + 1; i < Math.min(lastWet + 7, hs.time.length); i++) {
        const rad = hs.direct_radiation ? hs.direct_radiation[i] : 0;
        if ((hs.precipitation[i] || 0) < 0.05 && (rad || 0) > 150) { dry = i; break; }
      }
      if (dry > 0) {
        tips.push({ ico: "road", html: "<b>Дороги просохнут</b> около " + hs.time[dry].slice(11, 16) +
          " — после " + hs.time[lastWet].slice(11, 16) + " осадков хватит ~" + (dry - lastWet) + " ч солнца и ветра." });
      }
    }
  }
  // УФ (снежный покров отражает до 80% УФ — эритема наступает заметно раньше)
  const snowCover = hs.snow_height ? (hs.snow_height[cs] || 0) * 100 : 0;   // см
  const albedoF = snowCover >= 2 ? 0.7 : 1;
  if (cur.uv_index >= 6) {
    const burn = Math.round(167 / cur.uv_index * albedoF); // минуты до эритемы кожи I типа
    tips.push({ ico: "sun-small", html: "<b>Высокий УФ (" + round(cur.uv_index) + ")</b> — крем и очки: без защиты " +
      "покраснение через ~" + burn + " мин" + (albedoF < 1 ? " — снег отражает УФ, сгорите быстрее" : "") +
      ", с SPF 30 запас на ~" + Math.round(burn * 30 / 60) + " ч." });
  } else if (cur.uv_index >= 3 && albedoF < 1) {
    tips.push({ ico: "sun-small", html: "<b>Снежное солнце:</b> покров отражает до 80% УФ — на лыжне " +
      "загорите и обгорите быстрее, чем кажется. Крем на лицо и уши." });
  }
  // витамин D: сколько минут на полуденном солнце достаточно
  const uvMax = daily.uv_index_max ? daily.uv_index_max[T] : null;
  if (uvMax != null && uvMax >= 3) {
    const mins = Math.round(90 / (uvMax + 2.5));
    tips.push({ ico: "sun-small", html: "<b>Витамин D:</b> около <b>" + mins + " мин</b> на полуденном солнце " +
      "с открытыми руками и лицом закрывают дневную норму (УФ " + round(uvMax) + ")." });
  } else if (uvMax != null) {
    tips.push({ ico: "sun-small", html: "<b>Витамин D:</b> солнце слишком низко (УФ < 3) — на морозе он почти " +
      "не синтезируется, поддержка жирной рыбой и добавками." });
  }
  // правило 30-30: оценка расстояния до молнии (CAPE или код грозы за 12 ч) — в хвосте, чтобы не резалось
  const cape12 = hs.cape ? hs.cape.slice(cs, cs + 12).filter((v) => v != null) : [];
  if (cape12.some((v) => v >= 300) || hs.weather_code.slice(cs, cs + 12).some((c) => [95, 96, 99].includes(c))) {
    tips.push({ ico: "thunder", html: "<b>Правило 30-30:</b> считайте секунды от вспышки до грома и делите на 3 — " +
      "это километры до молнии. Меньше 30 секунд (10 км) — в помещение: следующая вспышка может ударить рядом." });
  }
  // хозяйственно-сезонные и УФ-советы — в середину списка, чтобы не терялись в хвосте
  const prio = tips.splice(tips.length - 3, 3);
  tips.splice(Math.min(4, tips.length), 0, ...prio);
  return tips.slice(0, 9);
}

function renderTips(data) {
  els.tips.replaceChildren(...buildTips(data).map((t) => {
    const li = document.createElement("li");
    const s = document.createElement("span");
    s.className = "tip-ico";
    s.innerHTML = svg(ICONS[t.ico] || "");
    li.appendChild(s);
    const sp = document.createElement("span");
    sp.innerHTML = t.html;
    li.appendChild(sp);
    return li;
  }));
}

/* ---------- погода год назад (архив Open-Meteo) ---------- */
const ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive";
const MONTHS_GEN = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

async function loadYear(place) {
  const y = new Date();
  y.setFullYear(y.getFullYear() - 1); // 29 февраля -> 1 марта, приемлемо
  const ds = y.toISOString().slice(0, 10);
  try {
    const params = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      start_date: ds,
      end_date: ds,
      daily: "temperature_2m_max,temperature_2m_min,weather_code",
    });
    const r = await fetchJson(ARCHIVE_URL + "?" + params);
    const dd = r.daily;
    if (!dd || !dd.time || !dd.time.length) throw new Error("нет данных");
    const info = wmoInfo(dd.weather_code[0], true);
    const label = y.getDate() + " " + MONTHS_GEN[y.getMonth()] + " " + y.getFullYear();
    let diffTxt = "";
    if (state.lastData) {
      const df = round(uT(state.lastData.daily.temperature_2m_max[1]) - uT(dd.temperature_2m_max[0]));
      diffTxt = df === 0 ? " — как сегодня" :
        ' <span class="' + (df > 0 ? "warm" : "cold") + '">(' + (df > 0 ? "+" : "−") + Math.abs(df) + "° к сегодня)</span>";
    }
    els.yearRow.innerHTML = "<b>" + label + "</b> · " + info.desc.toLowerCase() +
      ", от " + round(uT(dd.temperature_2m_min[0])) + "° до " + round(uT(dd.temperature_2m_max[0])) + "°" + diffTxt;
  } catch {
    els.cardYear.hidden = true; // тихо: карточка необязательна
  }
}

/* ---------- радар осадков (RainViewer, без ключа, тайлы на canvas) ---------- */
const Radar = (() => {
  const canvas = $("radar-canvas");
  const ctx = canvas.getContext("2d");
  const TILE = 256;
  const cache = new Map(); // url -> Image
  let frames = [], idx = 0, playing = true, timer = null, meta = null, rafPend = false;
  let satMode = false, satFrames = null;

  const lon2x = (lon, z) => ((lon + 180) / 360) * Math.pow(2, z);
  const lat2y = (lat, z) => {
    const r = (Math.max(Math.min(lat, 85), -85) * Math.PI) / 180;
    return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * Math.pow(2, z);
  };
  // тёмная подложка: OSM без ключа, приглушаем фильтром (если фильтры не поддержаны — прозрачностью)
  ctx.filter = "brightness(0.45)";
  const DARK_OK = ctx.filter !== "none";
  ctx.filter = "none";

  function schedule() {
    if (rafPend) return;
    rafPend = true;
    requestAnimationFrame(() => { rafPend = false; draw(); });
  }

  function tile(url, dx, dy) {
    let img = cache.get(url);
    if (img === undefined) {
      img = new Image();
      img.onload = schedule;
      img.src = url;
      cache.set(url, img);
    }
    if (img.complete && img.naturalWidth) ctx.drawImage(img, dx, dy, TILE, TILE);
  }

  function draw() {
    if (!meta || !frames.length) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const z = meta.z, scale = Math.pow(2, z);
    const cx = lon2x(meta.lon, z), cy = lat2y(meta.lat, z);
    const ox = cx - w / 2 / TILE, oy = cy - h / 2 / TILE;
    const f = frames[idx];
    for (let ty = Math.floor(oy); ty <= Math.floor(oy + h / TILE); ty++) {
      if (ty < 0 || ty >= scale) continue;
      for (let tx = Math.floor(ox); tx <= Math.floor(ox + w / TILE); tx++) {
        const px = (tx - ox) * TILE, py = (ty - oy) * TILE;
        const bx = ((tx % scale) + scale) % scale;
        if (DARK_OK) ctx.filter = "brightness(0.45) saturate(0.7)";
        else ctx.globalAlpha = 0.35;
        tile("https://tile.openstreetmap.org/" + z + "/" + bx + "/" + ty + ".png", px, py);
        ctx.filter = "none";
        ctx.globalAlpha = 1;
        // радар — цветовая схема 2, спутник (ИК) — схема 0
        tile(meta.host + f.path + "/" + TILE + "/" + z + "/" + bx + "/" + ty + "/" +
          (satMode ? "0/0_0.png" : "2/1_1.png"), px, py);
      }
    }
    // метка города
    const mx = (cx - ox) * TILE, my = (cy - oy) * TILE;
    ctx.fillStyle = "#ffd166";
    ctx.beginPath();
    ctx.arc(mx, my, 4, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.55)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function setTime() {
    if (!frames.length || !meta) return;
    const t = new Date((frames[idx].time + meta.off) * 1000);
    els.radarTime.textContent =
      String(t.getUTCHours()).padStart(2, "0") + ":" + String(t.getUTCMinutes()).padStart(2, "0") +
      (idx >= meta.nowFrom ? " · прогноз" : "");
  }

  function play(on) {
    playing = on;
    clearInterval(timer);
    timer = null;
    if (on && frames.length > 1) {
      timer = setInterval(() => { idx = (idx + 1) % frames.length; setTime(); draw(); }, 700);
    }
    els.radarPlay.innerHTML = svg(on ? ICONS.pause : ICONS.play);
  }

  async function load(place, off) {
    try {
      const d = await fetchJson("https://api.rainviewer.com/public/weather-maps.json");
      if (!d.radar || !d.host) throw new Error("нет радара");
      frames = d.radar.past.concat(d.radar.nowcast || []);
      // спутниковые ИК-кадры (если RainViewer их отдаёт — кнопка появляется)
      satFrames = d.satellite && d.satellite.infrared && d.satellite.infrared.length
        ? d.satellite.infrared : null;
      els.radarSat.hidden = !satFrames;
      meta = { host: d.host, lat: place.latitude, lon: place.longitude, z: 6, off, nowFrom: d.radar.past.length };
      setMode(false);
      canvas.style.display = "";
      setTime();
      draw();
      play(true);
    } catch {
      frames = [];
      meta = null;
      canvas.style.display = "none";
      els.radarTime.textContent = "нет данных";
      play(false);
    }
  }

  // переключение радар/спутник и зум
  function setMode(sat) {
    satMode = sat && !!satFrames;
    if (satMode) { frames = satFrames; idx = frames.length - 1; }
    els.radarSat.textContent = satMode ? "Радар" : "Спутник";
    els.radarSat.classList.toggle("on", satMode);
  }
  function zoom(dir) {
    if (!meta) return;
    const z = Math.min(8, Math.max(5, meta.z + dir));
    if (z !== meta.z) { meta.z = z; draw(); }
  }

  els.radarPlay.addEventListener("click", () => play(!playing));
  els.radarSat.addEventListener("click", () => { setMode(!satMode); setTime(); draw(); buzz(); });
  els.radarZi.addEventListener("click", () => zoom(1));
  els.radarZd.addEventListener("click", () => zoom(-1));

  /* ---------- слой частиц ветра (в стиле Windy.js) ---------- */
  // отдельный canvas поверх тайлов: трейлы через полупрозрачное затирание,
  // скорость частиц пропорциональна скорости ветра, поле — текущий ветер + лёгкий шум
  const windCv = $("radar-wind");
  const wctx = windCv ? windCv.getContext("2d") : null;
  let windParts = [], windRaf = null, windDirDeg = 0, windSpeed = 0;

  function windResize() {
    if (!wctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    windCv.width = Math.round(canvas.clientWidth * dpr);
    windCv.height = Math.round(canvas.clientHeight * dpr);
    wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!windParts.length) {
      for (let i = 0; i < 90; i++) {
        windParts.push({ x: Math.random() * canvas.clientWidth, y: Math.random() * canvas.clientHeight, a: Math.random() * 6.283, life: Math.random() });
      }
    }
  }

  function windStep() {
    if (!wctx || !meta) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (windCv.width !== Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2))) windResize();
    // затирание полупрозрачным прямоугольником → трейлы
    wctx.fillStyle = "rgba(10, 15, 25, 0.08)";
    wctx.fillRect(0, 0, w, h);
    const rad = windDirDeg * Math.PI / 180; // метео: откуда дует → движение куда
    const vx = -Math.sin(rad), vy = -Math.cos(rad); // движение «куда дует»
    const sp = 0.2 + Math.min(windSpeed / 60, 1) * 2.4; // скорость частиц, px/кадр
    wctx.lineWidth = 1.2;
    for (let i = 0; i < windParts.length; i++) {
      const p = windParts[i];
      // лёгкая турбулентность вокруг основного вектора
      const wob = Math.sin(p.a + p.life * 6.283) * 0.5;
      const ang = rad + wob * 0.6;
      const nx = p.x + Math.sin(ang + Math.PI) * sp;
      const ny = p.y + Math.cos(ang + Math.PI) * sp;
      wctx.strokeStyle = "rgba(190, 215, 240, " + (0.25 + Math.min(windSpeed / 100, 0.45)) + ")";
      wctx.beginPath();
      wctx.moveTo(p.x, p.y);
      wctx.lineTo(nx, ny);
      wctx.stroke();
      p.x = nx; p.y = ny;
      p.life += 0.02;
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h || p.life > 1.5) {
        p.x = Math.random() * w; p.y = Math.random() * h; p.life = 0;
        p.a = Math.random() * 6.283;
      }
    }
    windRaf = requestAnimationFrame(windStep);
  }

  function windStart(dirDeg, speed) {
    if (!wctx) return;
    windDirDeg = dirDeg; windSpeed = speed;
    if (!windParts.length) windResize();
    if (windRaf == null) windRaf = requestAnimationFrame(windStep);
  }
  function windStop() {
    if (windRaf != null) { cancelAnimationFrame(windRaf); windRaf = null; }
    if (wctx) wctx.clearRect(0, 0, windCv.width, windCv.height);
  }

  return { load, windStart, windStop };
})();

/* ---------- единицы измерения: нижние шторки ---------- */
els.unitsBtn.addEventListener("click", () => { els.unitsOverlay.hidden = false; });
els.unitsClose.addEventListener("click", () => { els.unitsOverlay.hidden = true; });
[els.unitsOverlay, els.shareOverlay].forEach((ov) =>
  ov.addEventListener("click", (e) => { if (e.target === ov) ov.hidden = true; })
);

function bindSeg(seg, key) {
  seg.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || state.units[key] === b.dataset.v) return;
    state.units[key] = b.dataset.v;
    localStorage.setItem("weather.units", JSON.stringify(state.units));
    [...seg.children].forEach((x) => x.classList.toggle("on", x === b));
    // перерисовать всё с новыми единицами (без нового запроса)
    if (state.lastData && state.lastPlace) render(state.lastData, state.lastPlace);
  });
}
bindSeg(els.segTemp, "t");
bindSeg(els.segWind, "w");
bindSeg(els.segPress, "p");
[["segTemp", "t"], ["segWind", "w"], ["segPress", "p"]].forEach(([id, k]) =>
  [...els[id].children].forEach((b) => b.classList.toggle("on", b.dataset.v === state.units[k]))
);

/* ---------- доступность и данные: крупный текст, контраст, анимации, скрытие карточек, экспорт/импорт ---------- */
const A11Y_KEY = "weather.a11y";
let a11y = { bigtext: "off", contrast: "off", anim: "on", hide: [] };
try { a11y = Object.assign(a11y, JSON.parse(localStorage.getItem(A11Y_KEY) || "{}")); } catch (e) {}
function saveA11y() { localStorage.setItem(A11Y_KEY, JSON.stringify(a11y)); }

// карточки, которые нельзя скрыть (основной интерфейс)
const HIDE_EXCLUDE = new Set(["card-hourly", "card-daily", "card-tips"]);
let hideMap = []; // [{ id, input }]

function buildHideCards() {
  if (!els.hideCardsBox || els.hideCardsBox.dataset.built) return;
  els.hideCardsBox.dataset.built = "1";
  const makeRow = (id, label) => {
    const row = document.createElement("label");
    row.className = "hide-row";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = a11y.hide.includes(id);
    input.addEventListener("change", () => {
      a11y.hide = [...document.querySelectorAll("#hide-cards input:checked")]
        .map((x) => x.closest(".hide-row").dataset.id);
      saveA11y();
      // ререндер, чтобы карточка и скрывалась, и возвращалась сразу
      if (state.lastData && state.lastPlace) render(state.lastData, state.lastPlace);
      else applyHideCards();
    });
    const span = document.createElement("span");
    span.textContent = label;
    row.dataset.id = id;
    row.append(input, span);
    els.hideCardsBox.append(row);
    hideMap.push({ id, input });
  };
  document.querySelectorAll("section.card[id]").forEach((card) => {
    const id = card.id;
    if (HIDE_EXCLUDE.has(id)) return;
    const head = card.querySelector(".card-head span:not([data-ico])");
    const label = head ? head.textContent.trim() : id;
    makeRow(id, label);
  });
  // плитки: скрытие по заголовку (id = "tile:<название>")
  document.querySelectorAll(".tile").forEach((tile) => {
    const head = tile.querySelector(".tile-head");
    if (!head) return;
    const label = head.childNodes[head.childNodes.length - 1].textContent.trim() || head.textContent.trim();
    const id = "tile:" + label;
    makeRow(id, label);
  });
}

function applyHideCards() {
  buildHideCards();
  hideMap.forEach(({ id, input }) => {
    if (!input.checked) return;
    if (id.startsWith("tile:")) {
      const label = id.slice(5);
      document.querySelectorAll(".tile").forEach((tile) => {
        const head = tile.querySelector(".tile-head");
        if (head && head.textContent.indexOf(label) >= 0) tile.hidden = true;
      });
      return;
    }
    const card = document.getElementById(id);
    if (card) card.hidden = true;
  });
}

function applyA11y() {
  const h = document.documentElement;
  h.classList.toggle("big-text", a11y.bigtext === "on");
  h.classList.toggle("hi-contrast", a11y.contrast === "on");
  h.classList.toggle("no-anim", a11y.anim === "off");
  if (a11y.anim === "off") FX.stop();
  applyHideCards();
}

function bindA11ySeg(seg, key) {
  seg.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || a11y[key] === b.dataset.v) return;
    a11y[key] = b.dataset.v;
    saveA11y();
    [...seg.children].forEach((x) => x.classList.toggle("on", x === b));
    applyA11y();
  });
  [...seg.children].forEach((b) => b.classList.toggle("on", b.dataset.v === a11y[key]));
}
bindA11ySeg(els.segBigtext, "bigtext");
bindA11ySeg(els.segContrast, "contrast");
bindA11ySeg(els.segAnim, "anim");
applyA11y();

els.a11yBtn.addEventListener("click", () => { els.a11yOverlay.hidden = false; });
els.a11yClose.addEventListener("click", () => { els.a11yOverlay.hidden = true; });
els.a11yOverlay.addEventListener("click", (e) => { if (e.target === els.a11yOverlay) els.a11yOverlay.hidden = true; });

/* ---------- пороги оповещений: «оповещать, если сегодня…» ---------- */
try { state.alerts = JSON.parse(localStorage.getItem("weather.alerts") || "{}") || {}; } catch { state.alerts = {}; }
(function bindAlerts() {
  const map = [["al-wind", "wind"], ["al-tmin", "tmin"], ["al-pr", "precip"]];
  map.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = state.alerts[key] != null ? state.alerts[key] : "";
    el.addEventListener("input", () => {
      const v = parseFloat(el.value);
      state.alerts[key] = isNaN(v) ? null : v;
      try { localStorage.setItem("weather.alerts", JSON.stringify(state.alerts)); } catch { /* ignore */ }
      if (state.lastData) renderTips(state.lastData);
    });
  });
})();

// экспорт настроек и пользовательских данных в JSON
els.expBtn.addEventListener("click", () => {
  const data = {};
  ["weather.place", "weather.favs", "weather.units", "weather.view", "weather.hmode",
   "weather.diary", "weather.comfort", "weather.recent", "weather.firstsnow", A11Y_KEY]
    .forEach((k) => { const v = localStorage.getItem(k); if (v != null) data[k] = v; });
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "weather-settings.json";
  a.click();
  URL.revokeObjectURL(a.href);
});
els.impBtn.addEventListener("click", () => { els.impFile.value = ""; els.impFile.click(); });
els.impFile.addEventListener("change", () => {
  const f = els.impFile.files && els.impFile.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      Object.keys(data).forEach((k) => { if (k.indexOf("weather.") === 0) localStorage.setItem(k, String(data[k])); });
      // применить единицы
      try { state.units = Object.assign(state.units, JSON.parse(localStorage.getItem("weather.units") || "{}")); } catch (e) {}
      [["segTemp", "t"], ["segWind", "w"], ["segPress", "p"]].forEach(([id, k]) =>
        [...els[id].children].forEach((b) => b.classList.toggle("on", b.dataset.v === state.units[k])));
      // применить настройки доступности
      try { a11y = Object.assign(a11y, JSON.parse(localStorage.getItem(A11Y_KEY) || "{}")); } catch (e) {}
      [["segBigtext", "bigtext"], ["segContrast", "contrast"], ["segAnim", "anim"]].forEach(([id, k]) =>
        [...els[id].children].forEach((b) => b.classList.toggle("on", b.dataset.v === a11y[k])));
      applyA11y();
      if (state.lastData && state.lastPlace) render(state.lastData, state.lastPlace);
    } catch (e) { alert("Не удалось импортировать файл"); }
  };
  r.readAsText(f);
});

// калибровка теплоощущения: мерзлякам советы «что надеть» теплее, закалённым — легче
els.segComfort.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || state.comfort === b.dataset.v) return;
  state.comfort = b.dataset.v;
  localStorage.setItem("weather.comfort", state.comfort);
  [...els.segComfort.children].forEach((x) => x.classList.toggle("on", x === b));
  buzz();
  if (state.lastData) renderTips(state.lastData);
});
[...els.segComfort.children].forEach((b) => b.classList.toggle("on", b.dataset.v === state.comfort));

/* ---------- сравнение городов ---------- */
let cmpTimer = null;
let cmpItems = [];

els.cmpInput.addEventListener("input", () => {
  clearTimeout(cmpTimer);
  const q = els.cmpInput.value.trim();
  if (q.length < 2) { els.cmpList.hidden = true; return; }
  cmpTimer = setTimeout(async () => {
    try {
      cmpItems = await geocode(q);
      if (!cmpItems.length) { els.cmpList.hidden = true; return; }
      els.cmpList.replaceChildren(...cmpItems.map((p, i) => {
        const li = document.createElement("li");
        li.textContent = p.name;
        const sub = document.createElement("span");
        sub.className = "sub";
        sub.textContent = [p.admin1, p.country].filter(Boolean).join(", ");
        li.appendChild(sub);
        li.addEventListener("mousedown", (e) => { e.preventDefault(); pickCompare(i); });
        return li;
      }));
      els.cmpList.hidden = false;
    } catch { els.cmpList.hidden = true; }
  }, 350);
});
els.cmpInput.addEventListener("blur", () => setTimeout(() => (els.cmpList.hidden = true), 150));

async function pickCompare(i) {
  const p = cmpItems[i];
  if (!p || !state.lastData) return;
  els.cmpInput.value = p.name;
  els.cmpList.hidden = true;
  els.cmpInput.blur();
  buzz();
  els.cmpRes.hidden = false;
  els.cmpRes.innerHTML = '<div class="cmp-delta">Загружаем…</div>';
  try {
    const params = new URLSearchParams({
      latitude: p.latitude,
      longitude: p.longitude,
      current: "temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m",
      timezone: "auto",
    });
    const d = await fetchJson(FORECAST_URL + "?" + params);
    renderCompare(p.name, d.current);
  } catch {
    els.cmpRes.innerHTML = '<div class="cmp-delta">Не удалось загрузить город</div>';
  }
}

function renderCompare(name, cur) {
  const mine = state.lastData.current;
  const a = wmoInfo(mine.weather_code, mine.is_day === 1);
  const b = wmoInfo(cur.weather_code, cur.is_day === 1);
  const df = round(uT(cur.temperature_2m) - uT(mine.temperature_2m));
  const delta = df === 0 ? "Температура — как у вас"
    : "Там на " + Math.abs(df) + "° " + (df > 0 ? "теплее" : "холоднее");
  const col = (city, info, c) =>
    '<div class="cmp-col">' +
      '<div class="cmp-city">' + city + "</div>" +
      '<div class="cmp-temp">' + round(uT(c.temperature_2m)) + "°</div>" +
      '<div class="cmp-desc">' + info.desc + "</div>" +
      '<div class="cmp-meta">Ощущается ' + round(uT(c.apparent_temperature)) + "°<br>Ветер " +
        round(uW(c.wind_speed_10m)) + W_UNIT() + "</div>" +
    "</div>";
  els.cmpRes.innerHTML = col(state.lastPlace.name, a, mine) + col(name, b, cur) +
    '<div class="cmp-delta">' + delta + "</div>";
}

/* ---------- карточка-поделиться (canvas -> PNG) ---------- */
els.shareBtn.addEventListener("click", () => {
  if (!state.lastData) return;
  const url = shareCard();
  els.shareImg.src = url;
  els.shareDl.href = url;
  els.shareOverlay.hidden = false;
});
els.shareClose.addEventListener("click", () => { els.shareOverlay.hidden = true; });

function shareCard() {
  const cur = state.lastData.current;
  const info = wmoInfo(cur.weather_code, cur.is_day === 1);
  const t = state.lastPlace.name;
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 675;
  const x = c.getContext("2d");

  // фон: базовый + два мягких «блоба» из текущей темы
  const th = themeFor(cur.weather_code, cur.is_day === 1);
  x.fillStyle = "#0b1026";
  x.fillRect(0, 0, 1200, 675);
  const blob = (hex, cx, cy, r, a) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, hexA(hex, a));
    g.addColorStop(1, hexA(hex, 0));
    x.fillStyle = g;
    x.fillRect(cx - r, cy - r, r * 2, r * 2);
  };
  blob(th.b1, 200, 150, 700, 0.55);
  blob(th.b2, 1050, 600, 650, 0.4);
  blob(th.b3, 800, 100, 400, 0.25);

  // иконка погоды тем же контуром, что в приложении
  // (Path2D принимает только чистые path-данные — собираем их из SVG-строк, круги -> дуги)
  const p = new Path2D(svgToPath(ICONS[info.icon] || ICONS.cloud));
  x.save();
  x.translate(600 - 110, 60);
  x.scale(9.2, 9.2);
  x.strokeStyle = "#f5f7fa";
  x.lineWidth = 1.4;
  x.lineCap = "round";
  x.lineJoin = "round";
  x.shadowColor = "rgba(255,255,255,0.35)";
  x.shadowBlur = 26 / 9.2;
  x.stroke(p);
  x.restore();

  x.textAlign = "center";
  x.fillStyle = "#f5f7fa";
  x.font = '600 52px -apple-system, "Segoe UI", system-ui, sans-serif';
  x.fillText(t, 600, 350);
  x.font = '200 200px -apple-system, "Segoe UI", system-ui, sans-serif';
  x.fillText(round(uT(cur.temperature_2m)) + "°", 600, 540);
  x.font = '400 38px -apple-system, "Segoe UI", system-ui, sans-serif';
  x.fillStyle = "rgba(245,247,250,0.75)";
  x.fillText(info.desc, 600, 600);
  x.font = '500 28px -apple-system, "Segoe UI", system-ui, sans-serif';
  x.fillStyle = "rgba(245,247,250,0.55)";
  x.fillText("Макс " + round(uT(state.lastData.daily.temperature_2m_max[1])) + "° · Мин " +
    round(uT(state.lastData.daily.temperature_2m_min[1])) + "°", 600, 648);
  return c.toDataURL("image/png");
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
}

/* SVG-строка иконки -> единые path-данные для Path2D */
function svgToPath(svgStr) {
  let d = "";
  const reP = /<path d="([^"]+)"\s*\/>/g;
  let m;
  while ((m = reP.exec(svgStr))) d += m[1] + " ";
  const reC = /<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.-]+)"\s*\/>/g;
  while ((m = reC.exec(svgStr))) {
    const cx = +m[1], cy = +m[2], r = +m[3];
    d += "M " + (cx + r) + " " + cy +
      " A " + r + " " + r + " 0 1 0 " + (cx - r) + " " + cy +
      " A " + r + " " + r + " 0 1 0 " + (cx + r) + " " + cy + " ";
  }
  return d.trim();
}

/* ---------- автообновление раз в 15 минут ---------- */
setInterval(() => {
  if (state.lastPlace && !document.hidden) loadWeather(state.lastPlace);
}, 15 * 60 * 1000);

/* ---------- pull-to-refresh ---------- */
(function pullToRefresh() {
  let startY = 0, pulling = false;
  const THRESHOLD = 70;

  els.scroll.addEventListener("touchstart", (e) => {
    if (els.scroll.scrollTop > 0) { pulling = false; return; }
    startY = e.touches[0].clientY;
    pulling = true;
  }, { passive: true });

  els.scroll.addEventListener("touchmove", (e) => {
    if (!pulling) return;
    const dy = e.touches[0].clientY - startY;
    if (dy <= 0) { els.ptr.classList.remove("pulling"); els.ptr.style.setProperty("--pull", "-48px"); return; }
    els.ptr.classList.add("pulling");
    // сопротивление: чем дальше тянем, тем тяжелее
    const eased = Math.min(dy * 0.45, 90);
    els.ptr.style.setProperty("--pull", (eased - 48) + "px");
  }, { passive: true });

  els.scroll.addEventListener("touchend", () => {
    if (!pulling) return;
    pulling = false;
    const cur = els.ptr.style.getPropertyValue("--pull");
    const pulled = parseFloat(cur) + 48;
    els.ptr.classList.remove("pulling");
    els.ptr.style.setProperty("--pull", "-48px");
    if (pulled > THRESHOLD && state.lastPlace) {
      els.ptr.classList.add("active");
      setTimeout(() => els.ptr.classList.remove("active"), 1600);
      buzz();
      loadWeather(state.lastPlace);
    }
  });
})();

/* ---------- избранное: города ---------- */
function getFavs() {
  try { return JSON.parse(localStorage.getItem("weather.favs")) || []; } catch { return []; }
}
function setFavs(list) { localStorage.setItem("weather.favs", JSON.stringify(list)); }

// история поиска: последние 6 городов (localStorage weather.recent)
function getRecent() {
  try { return JSON.parse(localStorage.getItem("weather.recent")) || []; } catch { return []; }
}
function recordRecent(place) {
  if (!place || !place.name || place.latitude == null) return;
  let list = getRecent().filter((p) =>
    !(p.name === place.name && Math.abs(p.latitude - place.latitude) < 0.01));
  list.unshift({ name: place.name, country: place.country || "", latitude: place.latitude, longitude: place.longitude });
  localStorage.setItem("weather.recent", JSON.stringify(list.slice(0, 6)));
}
function isFav(place) {
  return getFavs().some((f) => f.name === place.name && Math.abs(f.latitude - place.latitude) < 0.01);
}

function updateFavBtn() {
  const on = !!state.lastPlace && isFav(state.lastPlace);
  els.favBtn.hidden = !state.lastPlace;
  els.favBtn.classList.toggle("on", on);
  els.favBtn.title = on ? "Убрать из избранного" : "В избранное";
}

els.favBtn.addEventListener("click", () => {
  const p = state.lastPlace;
  if (!p) return;
  buzz();
  if (isFav(p)) setFavs(getFavs().filter((f) => !(f.name === p.name && Math.abs(f.latitude - p.latitude) < 0.01)));
  else setFavs([...getFavs(), { name: p.name, country: p.country || "", latitude: p.latitude, longitude: p.longitude }]);
  updateFavBtn();
});

function renderFavorites() {
  const favs = getFavs();
  if (!favs.length) { hideSuggestions(); return; }
  const frag = document.createDocumentFragment();
  const head = document.createElement("li");
  head.className = "fav-head";
  head.textContent = "Избранные";
  frag.appendChild(head);
  favs.forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = p.name;
    const sub = document.createElement("span");
    sub.className = "sub";
    sub.textContent = p.country || "";
    li.appendChild(sub);
    const del = document.createElement("span");
    del.className = "del";
    del.title = "Удалить";
    del.textContent = "×";
    li.appendChild(del);
    li.addEventListener("mousedown", (e) => {
      e.preventDefault();
      if (e.target === del) {
        buzz();
        setFavs(getFavs().filter((_, k) => k !== i));
        updateFavBtn();
        renderFavorites();
        return;
      }
      els.input.value = p.name;
      hideSuggestions();
      els.input.blur();
      buzz();
      loadWeather(p);
    });
    frag.appendChild(li);
  });
  // недавние города — ниже избранных, без крестиков
  const favKeys = favs.map((f) => f.name + "|" + f.latitude.toFixed(2));
  const recents = getRecent().filter((p) => !favKeys.includes(p.name + "|" + p.latitude.toFixed(2)));
  if (recents.length) {
    const head = document.createElement("li");
    head.className = "fav-head";
    head.textContent = "Недавние";
    frag.appendChild(head);
    recents.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = p.name;
      const sub = document.createElement("span");
      sub.className = "sub";
      sub.textContent = p.country || "";
      li.appendChild(sub);
      li.addEventListener("mousedown", (e) => {
        e.preventDefault();
        els.input.value = p.name;
        hideSuggestions();
        els.input.blur();
        buzz();
        loadWeather(p);
      });
      frag.appendChild(li);
    });
  }
  els.suggestions.replaceChildren(frag);
  els.suggestions.hidden = false;
}

/* ---------- поиск города ---------- */
function hideSuggestions() {
  els.suggestions.hidden = true;
  suggestItems = [];
  suggestIndex = -1;
}

function renderSuggestions(list) {
  suggestItems = list;
  if (!list.length) { hideSuggestions(); return; }
  const frag = document.createDocumentFragment();
  list.forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = p.name;
    const sub = document.createElement("span");
    sub.className = "sub";
    sub.textContent = [p.admin1, p.country].filter(Boolean).join(", ");
    li.appendChild(sub);
    li.addEventListener("mousedown", (e) => {
      e.preventDefault();
      pickSuggestion(i);
    });
    frag.appendChild(li);
  });
  els.suggestions.replaceChildren(frag);
  els.suggestions.hidden = false;
}

function pickSuggestion(i) {
  const p = suggestItems[i];
  if (!p) return;
  els.input.value = p.name;
  hideSuggestions();
  els.input.blur();
  buzz();
  loadWeather({ name: p.name, country: p.country, latitude: p.latitude, longitude: p.longitude });
  recordRecent({ name: p.name, country: p.country, latitude: p.latitude, longitude: p.longitude });
}

els.input.addEventListener("input", () => {
  clearTimeout(suggestTimer);
  const q = els.input.value.trim();
  if (q.length < 2) { renderFavorites(); return; }
  suggestTimer = setTimeout(async () => {
    try { renderSuggestions(await geocode(q)); } catch { hideSuggestions(); }
  }, 350);
});

els.input.addEventListener("focus", renderFavorites);

els.input.addEventListener("keydown", (e) => {
  if (els.suggestions.hidden) return;
  const items = els.suggestions.children;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    suggestIndex = (suggestIndex + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    [...items].forEach((li, i) => li.classList.toggle("active", i === suggestIndex));
  } else if (e.key === "Enter") {
    if (suggestIndex >= 0) pickSuggestion(suggestIndex);
  } else if (e.key === "Escape") {
    hideSuggestions();
  }
});

els.input.addEventListener("blur", () => setTimeout(hideSuggestions, 150));

els.input.addEventListener("search", () => {
  const q = els.input.value.trim();
  if (!q) return;
  geocode(q).then((list) => {
    if (list.length) pickSuggestion(0);
    else showError("Город «" + q + "» не найден");
  }).catch(() => showError("Ошибка поиска города"));
});

/* ---------- геолокация ---------- */
function reverseName(lat, lon) {
  const url = "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat + "&longitude=" + lon + "&localityLanguage=ru";
  return fetchJson(url)
    .then((d) => d.city || d.locality || d.principalSubdivision || "Моё местоположение")
    .catch(() => "Моё местоположение");
}

els.geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) { showError("Геолокация не поддерживается браузером"); return; }
  showLoader();
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      buzz();
      reverseName(latitude, longitude).then((name) =>
        loadWeather({ name, latitude, longitude })
      );
    },
    (err) => {
      showError(err.code === 1
        ? "Доступ к геолокации запрещён. Разрешите его в настройках."
        : "Не удалось определить местоположение");
    },
    { timeout: 10000 }
  );
});

els.retryBtn.addEventListener("click", () => {
  if (lastQuery) loadWeather(lastQuery);
  else init();
});

/* ---------- клавиатурные шорткаты (десктоп) ---------- */
document.addEventListener("keydown", (e) => {
  const tag = e.target && e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if (e.key === "/") { e.preventDefault(); els.input.focus(); }
  else if (e.key.toLowerCase() === "r" || e.key === "к") {
    if (state.lastPlace) loadWeather(state.lastPlace);
  } else if (e.key.toLowerCase() === "u" || e.key === "г") {
    els.unitsOverlay.hidden = false;
  } else if (e.key === "Escape") {
    els.unitsOverlay.hidden = true;
    els.shareOverlay.hidden = true;
    els.a11yOverlay.hidden = true;
  }
});

/* ---------- старт ---------- */
function init() {
  // восстановить выбор сегментов 24/48 ч и 7/16 дней
  try {
    const v = JSON.parse(localStorage.getItem("weather.view")) || {};
    if (v.h) {
      state.hourCount = v.h;
      [...els.hourSeg.children].forEach((b) => b.classList.toggle("on", Number(b.dataset.h) === v.h));
    }
    if (v.d) {
      state.dayCount = v.d;
      [...els.daySeg.children].forEach((b) => b.classList.toggle("on", Number(b.dataset.d) === v.d));
    }
  } catch { /* ignore */ }
  // город из ссылки ?lat=…&lon=…&name=…
  const qp = new URLSearchParams(location.search);
  if (qp.get("lat") && qp.get("lon")) {
    const p = {
      latitude: Number(qp.get("lat")),
      longitude: Number(qp.get("lon")),
      name: qp.get("name") || (Number(qp.get("lat")).toFixed(2) + "°, " + Number(qp.get("lon")).toFixed(2) + "°"),
      country: qp.get("country") || "",
    };
    loadWeather(p);
    return;
  }
  const saved = localStorage.getItem("weather.place");
  if (saved) {
    try { loadWeather(JSON.parse(saved)); return; } catch { /* ignore */ }
  }
  loadWeather({ name: "Москва", country: "Россия", latitude: 55.7522, longitude: 37.6156 });
}

init();

/* ---------- офлайн-режим: service worker + баннер ---------- */
if ("serviceWorker" in navigator && location.protocol === "http:") {
  navigator.serviceWorker.register("/sw.js").catch(() => { /* офлайн-режим недоступен */ });
}
(function offlineBanner() {
  const upd = (msg, sticky) => {
    const el = document.getElementById("offline-note");
    if (!el) return;
    el.textContent = msg;
    el.hidden = !msg;
    if (msg && !sticky) setTimeout(() => { el.hidden = true; }, 6000);
  };
  const fmt = (ts) => {
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  };
  const check = () => {
    if (navigator.onLine) return;
    let at = null;
    try { at = (JSON.parse(localStorage.getItem("weather.cache")) || {}).at; } catch { /* ignore */ }
    upd("Офлайн — показан прогноз" + (at ? " от " + fmt(at) : " из кэша"), true);
  };
  window.addEventListener("offline", check);
  window.addEventListener("online", () => {
    upd("Сеть вернулась — обновляю…", false);
    if (state.lastPlace) loadWeather(state.lastPlace);
  });
  check();
})();

/* ---------- кнопка «Наверх» ---------- */
(function toTop() {
  const btn = document.createElement("button");
  btn.id = "to-top";
  btn.type = "button";
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Наверх");
  btn.textContent = "↑";
  document.body.appendChild(btn);
  btn.addEventListener("click", () => {
    buzz();
    els.scroll.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.scroll.addEventListener("scroll", () => {
    btn.classList.toggle("show", els.scroll.scrollTop > window.innerHeight * 1.5);
  }, { passive: true });
})();

/* ---------- свайп влево/вправо между избранными городами ---------- */
(function swipeFavs() {
  let sx = 0, sy = 0, ok = false;
  els.scroll.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { ok = false; return; }
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    ok = true;
  }, { passive: true });
  els.scroll.addEventListener("touchend", (e) => {
    if (!ok) return;
    ok = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 80 || Math.abs(dy) > 40 || !state.lastPlace) return;
    const list = getFavs().slice();
    let idx = list.findIndex((p) => p.name === state.lastPlace.name &&
      Math.abs(p.latitude - state.lastPlace.latitude) < 0.05);
    if (!list.length) return;
    if (idx < 0) { list.unshift(state.lastPlace); idx = 0; }
    const next = (idx + (dx < 0 ? 1 : -1) + list.length) % list.length;
    buzz();
    loadWeather(list[next]);
  }, { passive: true });
})();

/* ---------- печать отчёта ---------- */
(function printReport() {
  const btn = document.getElementById("print-btn");
  if (btn) btn.addEventListener("click", () => window.print());
})();

/* ---------- горячие клавиши 1/2/W/P ---------- */
document.addEventListener("keydown", (e) => {
  const tag = e.target && e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  const k = e.key.toLowerCase();
  if (e.key === "1" || e.key === "2") {
    const b = els.hourSeg.querySelector('button[data-h="' + (e.key === "1" ? 24 : 48) + '"]');
    if (b) b.click();
  } else if (k === "w" || e.key === "ц") {
    const b = [...els.daySeg.children].find((x) => !x.classList.contains("on"));
    if (b) b.click();
  } else if (k === "p" || e.key === "з") {
    window.print();
  }
});

/* ---------- wake lock: экран не гаснет при открытом радаре ---------- */
(function wakeOnRadar() {
  const card = document.getElementById("card-radar");
  if (!card || !("wakeLock" in navigator)) return;
  let lock = null;
  const sync = () => {
    const need = !card.hidden && !card.classList.contains("collapsed") &&
      document.visibilityState === "visible";
    if (need && !lock) {
      navigator.wakeLock.request("screen").then((l) => {
        lock = l;
        l.addEventListener("release", () => { lock = null; });
      }).catch(() => { /* wake lock недоступен */ });
    } else if (!need && lock) {
      lock.release().catch(() => { });
      lock = null;
    }
    if (!need && Radar.windStop) Radar.windStop();
  };
  document.addEventListener("visibilitychange", sync);
  new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ["class", "hidden"] });
})();
