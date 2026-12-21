// Varco: Rome ZTL checker. Plain script, no build step.
// Files: geo.js (map shapes), i18n.js (texts), app.js (rules + interface).
(function () {
"use strict";

// ---------- extra texts: banner, road alerts, parking ----------
var EXTRA = {
  en: { offered: "Courtesy of", youHere: "You are here", locate: "Show where I am", freeHere: "Nothing restricted here for your vehicle.", outside: "Outside the city zones.", night: "night", bounds: "Zone borders and camera gates: official open data of Roma Servizi per la Mobilità (CC BY).", subA: "Fine: from 83 €", subB: "Alerts: 2 € a month", soon: "Coming soon", subShow: "Preview the subscription banner",
    drive: "Alerts on the road", demo: "Test drive", coffeeQ: "Free and ad-free. Like it?", coffee: "Buy me a coffee", gpsNo: "Location is off. Allow location for this site in your browser settings, or try the test drive.",
    alarmNo: "{z} ahead in {d} m. Closed for you: do not enter.", alarmOk: "{z} ahead in {d} m. Open for you now.", alarmPermit: "{z} ahead in {d} m. Open with your permit.", alarmIn: "You are inside {z}. It is closed for you.",
    parkT: "Park outside the zone", parkLine: "Nearest edge of {z}: {d} m, about {m} min on foot.", parkHint: "Leave the car just outside and walk in. Check the parking signs." },
  it: { offered: "Offerto da", youHere: "Sei qui", locate: "Mostra dove sono", freeHere: "Qui nessun divieto per il tuo veicolo.", outside: "Fuori dalle zone della città.", night: "notte", bounds: "Confini delle zone e varchi: open data ufficiali di Roma Servizi per la Mobilità (CC BY).", subA: "Multa: da 83 €", subB: "Avvisi: 2 € al mese", soon: "In arrivo", subShow: "Anteprima del banner abbonamento",
    drive: "Avvisi in viaggio", demo: "Giro di prova", coffeeQ: "Gratis e senza pubblicità. Ti piace?", coffee: "Offrimi un caffè", gpsNo: "La posizione è disattivata. Consenti la posizione a questo sito nelle impostazioni del browser, oppure prova il giro di prova.",
    alarmNo: "{z} tra {d} m. Chiusa per te: non entrare.", alarmOk: "{z} tra {d} m. Ora è aperta per te.", alarmPermit: "{z} tra {d} m. Aperta con il tuo permesso.", alarmIn: "Sei dentro {z}. Per te è chiusa.",
    parkT: "Parcheggia fuori", parkLine: "Il confine più vicino di {z}: {d} m, circa {m} min a piedi.", parkHint: "Lascia l'auto appena fuori e prosegui a piedi. Controlla i cartelli di sosta." },
  ru: { offered: "Предоставлено", youHere: "Ты здесь", locate: "Показать, где я", freeHere: "Здесь для твоей машины ограничений нет.", outside: "Вне городских зон.", night: "ночь", bounds: "Границы зон и камеры: официальные открытые данные Roma Servizi per la Mobilità (CC BY).", subA: "Штраф: от 83 €", subB: "Предупреждения: 2 € в месяц", soon: "Скоро", subShow: "Показать баннер подписки",
    drive: "Предупреждать в пути", demo: "Пробная поездка", coffeeQ: "Бесплатно и без рекламы. Нравится?", coffee: "Угости кофе", gpsNo: "Геолокация выключена. Разреши доступ к местоположению для этого сайта в настройках браузера или попробуй тестовую поездку.",
    alarmNo: "Впереди {z}, {d} м. Тебе закрыто: не въезжай.", alarmOk: "Впереди {z}, {d} м. Сейчас тебе открыто.", alarmPermit: "Впереди {z}, {d} м. Открыто по твоему пропуску.", alarmIn: "Ты внутри зоны {z}. Она для тебя закрыта.",
    parkT: "Оставь машину снаружи", parkLine: "Ближайшая граница зоны {z}: {d} м, примерно {m} мин пешком.", parkHint: "Встань сразу за границей и дойди пешком. Смотри на знаки парковки." },
  uk: { offered: "Надано", youHere: "Ти тут", locate: "Показати, де я", freeHere: "Тут для твого авто обмежень немає.", outside: "Поза міськими зонами.", night: "ніч", bounds: "Межі зон і камери: офіційні відкриті дані Roma Servizi per la Mobilità (CC BY).", subA: "Штраф: від 83 €", subB: "Попередження: 2 € на місяць", soon: "Незабаром", subShow: "Показати банер підписки",
    drive: "Попереджати в дорозі", demo: "Пробна поїздка", coffeeQ: "Безкоштовно і без реклами. Подобається?", coffee: "Пригости кавою", gpsNo: "Геолокацію вимкнено. Дозволь доступ до місцезнаходження для цього сайту в налаштуваннях браузера або спробуй тестову поїздку.",
    alarmNo: "Попереду {z}, {d} м. Тобі закрито: не в'їжджай.", alarmOk: "Попереду {z}, {d} м. Зараз тобі відкрито.", alarmPermit: "Попереду {z}, {d} м. Відкрито за твоєю перепусткою.", alarmIn: "Ти всередині зони {z}. Вона для тебе закрита.",
    parkT: "Залиш машину зовні", parkLine: "Найближча межа зони {z}: {d} м, приблизно {m} хв пішки.", parkHint: "Стань одразу за межею і дійди пішки. Дивись на знаки паркування." },
  es: { offered: "Cortesía de", youHere: "Estás aquí", locate: "Mostrar dónde estoy", freeHere: "Aquí no hay restricciones para tu vehículo.", outside: "Fuera de las zonas de la ciudad.", night: "noche", bounds: "Límites de las zonas y cámaras: datos abiertos oficiales de Roma Servizi per la Mobilità (CC BY).", subA: "Multa: desde 83 €", subB: "Avisos: 2 € al mes", soon: "Próximamente", subShow: "Ver el banner de suscripción",
    drive: "Avisos en ruta", demo: "Viaje de prueba", coffeeQ: "Gratis y sin anuncios. ¿Te gusta?", coffee: "Invítame a un café", gpsNo: "La ubicación está desactivada. Permite la ubicación para este sitio en los ajustes del navegador o prueba el recorrido de prueba.",
    alarmNo: "{z} a {d} m. Cerrada para ti: no entres.", alarmOk: "{z} a {d} m. Ahora está abierta para ti.", alarmPermit: "{z} a {d} m. Abierta con tu permiso.", alarmIn: "Estás dentro de {z}. Está cerrada para ti.",
    parkT: "Aparca fuera", parkLine: "Borde más cercano de {z}: {d} m, unos {m} min a pie.", parkHint: "Deja el coche justo fuera y entra a pie. Mira las señales de aparcamiento." },
  fr: { offered: "Offert par", youHere: "Vous êtes ici", locate: "Afficher ma position", freeHere: "Aucune restriction ici pour votre véhicule.", outside: "Hors des zones de la ville.", night: "nuit", bounds: "Limites des zones et caméras : données ouvertes officielles de Roma Servizi per la Mobilità (CC BY).", subA: "Amende : dès 83 €", subB: "Alertes : 2 € par mois", soon: "Bientôt", subShow: "Aperçu de la bannière d'abonnement",
    drive: "Alertes en route", demo: "Trajet d'essai", coffeeQ: "Gratuit et sans pub. Ça vous plaît ?", coffee: "Offrez-moi un café", gpsNo: "La localisation est désactivée. Autorisez-la pour ce site dans les réglages du navigateur, ou essayez le trajet d’essai.",
    alarmNo: "{z} dans {d} m. Fermée pour vous : n'entrez pas.", alarmOk: "{z} dans {d} m. Ouverte pour vous maintenant.", alarmPermit: "{z} dans {d} m. Ouverte avec votre permis.", alarmIn: "Vous êtes dans {z}. Elle est fermée pour vous.",
    parkT: "Garez-vous à l'extérieur", parkLine: "Limite la plus proche de {z} : {d} m, environ {m} min à pied.", parkHint: "Laissez la voiture juste à l'extérieur et continuez à pied. Vérifiez les panneaux de stationnement." },
  de: { offered: "Bereitgestellt von", youHere: "Sie sind hier", locate: "Meinen Standort zeigen", freeHere: "Hier keine Einschränkung für Ihr Fahrzeug.", outside: "Außerhalb der Stadtzonen.", night: "Nacht", bounds: "Zonengrenzen und Kameras: offizielle Open Data von Roma Servizi per la Mobilità (CC BY).", subA: "Bußgeld: ab 83 €", subB: "Warnungen: 2 € im Monat", soon: "Demnächst", subShow: "Abo-Banner anzeigen",
    drive: "Warnungen unterwegs", demo: "Testfahrt", coffeeQ: "Kostenlos und werbefrei. Gefällt es Ihnen?", coffee: "Spendieren Sie mir einen Kaffee", gpsNo: "Standort ist aus. Erlauben Sie den Standort für diese Seite in den Browser-Einstellungen oder testen Sie die Probefahrt.",
    alarmNo: "{z} in {d} m. Für Sie gesperrt: nicht einfahren.", alarmOk: "{z} in {d} m. Jetzt für Sie offen.", alarmPermit: "{z} in {d} m. Offen mit Ihrer Genehmigung.", alarmIn: "Sie sind in {z}. Die Zone ist für Sie gesperrt.",
    parkT: "Draußen parken", parkLine: "Nächster Rand von {z}: {d} m, etwa {m} Min. zu Fuß.", parkHint: "Parken Sie knapp außerhalb und gehen Sie zu Fuß weiter. Achten Sie auf die Parkschilder." },
  zh: { offered: "由此提供：", youHere: "你在这里", locate: "显示我的位置", freeHere: "此处对你的车辆没有限制。", outside: "不在城市限行区内。", night: "夜间", bounds: "区域边界和摄像头：罗马交通服务公司（Roma Servizi per la Mobilità）官方开放数据（CC BY）。", subA: "罚款：83 欧元起", subB: "提醒：每月 2 欧元", soon: "即将推出", subShow: "预览订阅横幅",
    drive: "行驶中提醒", demo: "模拟行驶", coffeeQ: "免费且无广告。喜欢吗？", coffee: "请我喝杯咖啡", gpsNo: "定位已关闭。请在浏览器设置中允许本网站使用位置，或试试模拟驾驶。",
    alarmNo: "前方 {d} 米是 {z}。对你关闭：不要进入。", alarmOk: "前方 {d} 米是 {z}。现在对你开放。", alarmPermit: "前方 {d} 米是 {z}。凭你的通行证可进入。", alarmIn: "你在 {z} 内。该区域对你关闭。",
    parkT: "停在区外", parkLine: "{z} 最近的边界：{d} 米，步行约 {m} 分钟。", parkHint: "把车停在边界外，步行进入。请注意停车标志。" }
};
var CITYQ = { en: "City", it: "Città", ru: "Город", uk: "Місто", es: "Ciudad", fr: "Ville", de: "Stadt", zh: "城市" };
Object.keys(EXTRA).forEach(function (k) { Object.assign(I18N[k], EXTRA[k]); I18N[k].cityQ = CITYQ[k]; });
// Rome works now; the other cities are shown as coming soon.
var CITIES = [["roma", "Roma", true], ["milano", "Milano"], ["firenze", "Firenze"], ["bologna", "Bologna"], ["napoli", "Napoli"], ["torino", "Torino"]];

// ---------- state ----------
var KEY = "varco.v1"; // kept so saved settings survive the rename
var state = {
  lang: null, look: "a", onboarded: false,
  car: { type: "car", fuel: "petrol", euro: 6, permit: false },
  when: null,            // null = now, else [y, m, d, h, min] in Rome time
  sel: null,             // null | {zone: id} | {lat, lng, name}
  ob: null,              // onboarding step while the wizard is open
  city: "roma"
};
function load() {
  try {
    var s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s) ["lang", "look", "onboarded", "car", "partner"].forEach(function (k) { if (s[k] != null) state[k] = s[k]; });
  } catch (e) {}
  if (!state.lang) {
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    state.lang = I18N[n] ? n : "en";
  }
}
// QR links for rentals: ?car=diesel-6 (or moto) &ref=<partner id>
var PARTNERS = { demo: "Roma Rent (demo)" };
function fromLink() {
  try {
    var q = new URLSearchParams(location.search), car = q.get("car"), ref = (q.get("ref") || "").toLowerCase();
    if (car) {
      var m = /^(petrol|diesel|lpg|hybrid|electric)-?([0-6])?$/.exec(car);
      if (car === "moto") state.car = { type: "moto", fuel: "petrol", euro: 6, permit: false };
      else if (m) state.car = { type: "car", fuel: m[1], euro: m[2] != null ? +m[2] : 6, permit: false };
      if (car === "moto" || m) state.onboarded = true;
    }
    if (PARTNERS[ref]) state.partner = ref;
    save();
  } catch (e) {}
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ lang: state.lang, look: state.look, onboarded: state.onboarded, car: state.car, partner: state.partner })); } catch (e) {}
}
function T(k, v) {
  var s = (I18N[state.lang] || I18N.en)[k] || I18N.en[k] || k;
  if (v) Object.keys(v).forEach(function (x) { s = s.replace("{" + x + "}", v[x]); });
  return s;
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function loc() { return state.lang === "zh" ? "zh-CN" : state.lang; }

// ---------- time: everything is Rome wall-clock time, stored in a UTC Date ----------
function W(y, m, d, h, mi) { return new Date(Date.UTC(y, m - 1, d, h || 0, mi || 0)); }
function romeNow() {
  var p = {};
  new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hour12: false })
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
  return W(p.year, p.month, p.day, p.hour % 24, p.minute);
}
function current() { return state.when ? W.apply(null, state.when) : romeNow(); }
function addMin(t, n) { return new Date(t.getTime() + n * 60000); }
function dayOf(t) { return W(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); }
function easter(y) {
  var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return W(y, mo, da);
}
// Italian public holidays plus Rome's patron day (29 June).
var FIXED = ["1-1", "1-6", "4-25", "5-1", "6-2", "6-29", "8-15", "10-4", "11-1", "12-8", "12-25", "12-26"];
function holiday(t) {
  var k = (t.getUTCMonth() + 1) + "-" + t.getUTCDate();
  if (FIXED.indexOf(k) >= 0) return true;
  var e = easter(t.getUTCFullYear()).getTime(), d = dayOf(t).getTime();
  return d === e || d === e + 86400000;
}

// ---------- rules (source: Roma Mobilita, pages updated 2 Dec 2026) ----------
var WD = [1, 2, 3, 4, 5], MAYOCT = [5, 6, 7, 8, 9, 10];
var ZONES = [
  { id: "centro", name: "Centro Storico", motoFree: true, xmas: true, win: [
    { d: WD, a: 390, b: 1080, hol: false }, { d: [6], a: 840, b: 1080, hol: false }] },
  { id: "centronotte", base: "Centro Storico", night: true, motoFree: true, win: [
    { d: [5, 6], a: 1380, b: 1620, hol: false, noAug: true }] },
  { id: "tridente", name: "Tridente (A1)", motoFree: false, xmas: true, win: [
    { d: WD, a: 390, b: 1140, hol: false }, { d: [6], a: 600, b: 1140, hol: false }] },
  { id: "trastevere", name: "Trastevere", motoFree: true, win: [
    { d: [1, 2, 3, 4, 5, 6], a: 390, b: 600, hol: false }] },
  { id: "trasteverenotte", base: "Trastevere", night: true, motoFree: true, win: [
    { d: [5, 6], a: 1290, b: 1620, hol: true, noAug: true },
    { d: [3, 4], a: 1290, b: 1620, hol: true, noAug: true, months: MAYOCT }] },
  { id: "sanlorenzo", name: "San Lorenzo", motoFree: true, win: [
    { d: [5, 6], a: 1290, b: 1620, hol: true, noAug: true },
    { d: [3, 4], a: 1290, b: 1620, hol: true, noAug: true, months: MAYOCT }] },
  { id: "testaccio", name: "Testaccio", motoFree: true, win: [
    { d: [5, 6], a: 1380, b: 1620, hol: false, noAug: true }] },
  { id: "fv", name: "Fascia Verde", env: true }
];
function nameZones() { ZONES.forEach(function (z) { if (z.night) z.name = z.base + " · " + T("night"); }); }
var ZBY = {}; ZONES.forEach(function (z) { ZBY[z.id] = z; });
// Ecological Sundays still to come this season (hours set by ordinance).
var ECO = ["2027-1-24", "2027-2-21", "2027-3-21"];
function inXmas(day) { return day.getUTCFullYear() === 2026 && day.getUTCMonth() === 11 && day.getUTCDate() >= 7 && day.getUTCDate() <= 26; }

function windowsOn(z, day) {
  var dow = day.getUTCDay(), mon = day.getUTCMonth() + 1, hol = holiday(day), xm = z.xmas && inXmas(day), out = [];
  z.win.forEach(function (w) {
    if (xm && w.b <= 1440) return;                       // replaced by Christmas hours
    if (w.d.indexOf(dow) < 0) return;
    if (!w.hol && hol) return;
    if (w.noAug && mon === 8) return;
    if (w.months && w.months.indexOf(mon) < 0) return;
    out.push(w);
  });
  if (xm && day.getUTCDate() !== 25) out.push({ a: 390, b: 1200 });
  return out;
}
function active(z, t) {
  var min = t.getUTCHours() * 60 + t.getUTCMinutes();
  for (var off = 0; off < 2; off++) {
    var ws = windowsOn(z, dayOf(addMin(t, -1440 * off))), m = min + 1440 * off;
    for (var i = 0; i < ws.length; i++) if (m >= ws[i].a && m < ws[i].b) return true;
  }
  return false;
}
function banned(car) {            // Fascia Verde permanent ban
  if (car.fuel === "electric") return false;
  if (car.type === "moto") return car.euro <= 1;
  return car.fuel === "diesel" ? car.euro <= 3 : car.euro <= 2;
}
function verdict(z, t) {
  var car = state.car;
  if (z.env) {
    var dow = t.getUTCDay();
    if (banned(car) && dow >= 1 && dow <= 6 && !holiday(t)) return "closed";
    if (car.fuel !== "electric" && ECO.indexOf(t.getUTCFullYear() + "-" + (t.getUTCMonth() + 1) + "-" + t.getUTCDate()) >= 0) return "warn";
    return "open";
  }
  if (!active(z, t)) return "open";
  if (car.type === "moto" && z.motoFree) return "open";
  return car.permit ? "permit" : "closed";
}
// First moment after t when test(verdict) becomes true. All rules change on :00 or :30.
function nextWhen(z, t, test) {
  var s = addMin(t, 30 - (t.getUTCMinutes() % 30));
  for (var i = 0; i < 14 * 48; i++, s = addMin(s, 30)) if (test(verdict(z, s))) return s;
  return null;
}
function fmtT(x, ref) {
  var hm = x.getUTCHours() + ":" + ("0" + x.getUTCMinutes()).slice(-2);
  if (dayOf(x).getTime() === dayOf(ref).getTime()) return hm;
  return new Intl.DateTimeFormat(loc(), { weekday: "short", timeZone: "UTC" }).format(x) + " " + hm;
}
function statusLine(z, t) {
  var v = verdict(z, t), n;
  if (v === "closed") { n = nextWhen(z, t, function (x) { return x !== "closed"; }); return n ? T("opensAt", { t: fmtT(n, t) }) : T("noChange"); }
  if (v === "permit" || v === "warn") { n = nextWhen(z, t, function (x) { return x !== v; }); return n ? T("untilT", { t: fmtT(n, t) }) : ""; }
  n = nextWhen(z, t, function (x) { return x === "closed"; });
  return n ? T("closesAt", { t: fmtT(n, t) }) : "";
}
var RANK = { closed: 3, warn: 2, permit: 1, open: 0 };

// ---------- geometry ----------
function inRing(r, lat, lng) {
  var c = false;
  for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
    if ((r[i][1] > lng) !== (r[j][1] > lng) && lat < (r[j][0] - r[i][0]) * (lng - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
  }
  return c;
}
function zonesAt(lat, lng) {
  return ZONES.filter(function (z) {
    return GEO[z.id].some(function (poly) { return inRing(poly[0], lat, lng) && !poly.slice(1).some(function (h) { return inRing(h, lat, lng); }); });
  });
}

// nearest point on a zone's edge, in metres (flat projection is fine at city scale)
function nearestEdge(id, lat, lng) {
  var kx = Math.cos(lat * Math.PI / 180) * 111320, ky = 110540, best = null;
  GEO[id].forEach(function (poly) { poly.forEach(function (r) {
    for (var i = 0; i < r.length; i++) {
      var a = r[i], b = r[(i + 1) % r.length];
      var ax = (a[1] - lng) * kx, ay = (a[0] - lat) * ky, bx = (b[1] - lng) * kx, by = (b[0] - lat) * ky;
      var dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L2)) : 0;
      var qx = ax + t * dx, qy = ay + t * dy, d = Math.sqrt(qx * qx + qy * qy);
      if (!best || d < best.d) best = { d: d, qx: qx, qy: qy };
    }
  }); });
  var u = best.d || 1;
  function at(m) { return [lat + (best.qy + best.qy / u * m) / ky, lng + (best.qx + best.qx / u * m) / kx]; }
  return { d: best.d, at: at };
}
// Where to leave the car: just outside the nearest edge of a zone closed to you.
function parkSpot(lat, lng, t) {
  var closed = zonesAt(lat, lng).filter(function (z) { return !z.env && verdict(z, t) === "closed"; }), best = null;
  [35, 120, 260].forEach(function (off) {
    if (best) return;
    closed.forEach(function (z) {
      var e = nearestEdge(z.id, lat, lng), p = e.at(off);
      var stillIn = zonesAt(p[0], p[1]).some(function (y) { return !y.env && verdict(y, t) === "closed"; });
      if (!stillIn && (!best || e.d < best.d - off)) best = { d: e.d + off, lat: p[0], lng: p[1], z: z };
    });
  });
  return best;
}

// ---------- icons ----------
function svg(d, extra) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + d + "</svg>"; }
var IC = {
  open: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  closed: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  permit: svg('<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>'),
  warn: svg('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>'),
  car: svg('<path d="M4 16l1.6-5.2A2 2 0 0 1 7.5 9.4h9a2 2 0 0 1 1.9 1.4L20 16v3H4z"/><circle cx="8" cy="16" r="1.2"/><circle cx="16" cy="16" r="1.2"/>'),
  moto: svg('<circle cx="6" cy="16" r="3"/><circle cx="18" cy="16" r="3"/><path d="M6 16l4-6h4l4 6M13 10l-1-3h-2"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  expand: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  shrink: svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
  target: svg('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  gear: svg('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>'),
  x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  cam: svg('<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  nav: svg('<path d="M12 3l7 18-7-4-7 4z"/>'),
  play: svg('<path d="M8 5l11 7-11 7z"/>'),
  park: svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/>')
};
var BOT = '<svg class="mascot" viewBox="0 0 64 56" width="52" height="46" aria-hidden="true">' +
  '<ellipse cx="32" cy="53" rx="22" ry="2.5" fill="#000" opacity=".12"/>' +
  '<rect x="10" y="40" width="9" height="13" rx="3" fill="#2B2A3A"/><rect x="45" y="40" width="9" height="13" rx="3" fill="#2B2A3A"/>' +
  '<path d="M15 26Q17 9 32 9Q47 9 49 26Z" fill="#E2483D"/><path d="M19.5 25Q21.5 13.5 32 13.5Q42.5 13.5 44.5 25Z" fill="#CDE9F8"/>' +
  '<path d="M23 21Q25 16 30 15.5" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>' +
  '<path d="M7 41Q7 26 18 25H46Q57 26 57 41V43Q57 47 53 47H11Q7 47 7 43Z" fill="#E2483D"/>' +
  '<circle cx="32" cy="28" r="1.7" fill="#F6D36B"/>' +
  '<g class="eyes"><circle cx="19" cy="35" r="6.5" fill="#FFF8E6" stroke="#B9302A" stroke-width="1.5"/><circle cx="45" cy="35" r="6.5" fill="#FFF8E6" stroke="#B9302A" stroke-width="1.5"/>' +
  '<circle cx="20" cy="35.5" r="2.8" fill="#2B2A3A"/><circle cx="46" cy="35.5" r="2.8" fill="#2B2A3A"/><circle cx="21" cy="34" r=".9" fill="#fff"/><circle cx="47" cy="34" r=".9" fill="#fff"/></g>' +
  '<path d="M27 39.5Q32 43.5 37 39.5" stroke="#7A1E19" stroke-width="2" fill="none" stroke-linecap="round"/>' +
  '<circle cx="12" cy="41" r="1.8" fill="#FF9C8A" opacity=".85"/><circle cx="52" cy="41" r="1.8" fill="#FF9C8A" opacity=".85"/>' +
  '<rect x="5" y="45" width="54" height="5" rx="2.5" fill="#D8DAE3"/></svg>';

// ---------- map ----------
var map, layers = {}, spot, labelPane, parkLayer, parkPt = null, meMk = null;
function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
function initMap() {
  map = L.map("map", { minZoom: 10, maxZoom: 18, zoomSnap: 0.5, maxBounds: [[41.70, 12.22], [42.08, 12.78]], maxBoundsViscosity: 0.8 });
  map.attributionControl.setPrefix("").addAttribution('ZTL: <a href="https://data-rsm.opendata.arcgis.com/" target="_blank" rel="noopener">Roma Servizi per la Mobilità</a> (CC BY)');
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, className: "tiles",
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
  map.createPane("river").style.zIndex = 350;
  map.createPane("names").style.zIndex = 620;
  map.getPane("names").style.pointerEvents = "none";
  layers.fv = L.polygon(GEO.fv, { weight: 2, dashArray: "6 6" }).addTo(map);
  ["centronotte", "trasteverenotte"].forEach(function (id) {
    layers[id] = L.polygon(GEO[id], { weight: 2, dashArray: "2 6" }).addTo(map);
  });
  ["centro", "tridente", "trastevere", "sanlorenzo", "testaccio"].forEach(function (id) {
    layers[id] = L.polygon(GEO[id], { weight: 2.5 }).addTo(map);
  });
  layers.gates = L.layerGroup();
  GEO.gates.forEach(function (g) {
    L.marker([g[1], g[2]], { keyboard: false, title: g[0],
      icon: L.divIcon({ className: "gate", html: IC.cam, iconSize: [22, 22] }) }).bindTooltip(g[0], { direction: "top", offset: [0, -10] }).addTo(layers.gates);
  });
  function gatesShow() { if (map.getZoom() >= 14) layers.gates.addTo(map); else layers.gates.remove(); }
  map.on("zoomend", gatesShow);
  ZONES.forEach(function (z) {
    layers[z.id].on("click", function (e) {
      L.DomEvent.stopPropagation(e);
      pick(e.latlng.lat, e.latlng.lng);
    });
  });
  // street and district names now come from the map tiles
  [["centro", 41.8985, 12.4795], ["tridente", 41.9072, 12.4797], ["trastevere", 41.8888, 12.4703], ["sanlorenzo", 41.8972, 12.5163], ["testaccio", 41.8797, 12.4756]].forEach(function (p) {
    L.marker([p[1], p[2]], { pane: "names", interactive: false, keyboard: false,
      icon: L.divIcon({ className: "nm nm-zone", html: "<span>" + esc(ZBY[p[0]].name) + "</span>", iconSize: [140, 20] }) }).addTo(map);
  });
  map.on("click", function (e) { pick(e.latlng.lat, e.latlng.lng); });
  var FullCtl = L.Control.extend({ options: { position: "topright" }, onAdd: function () {
    var b = L.DomUtil.create("button", "fullbtn"); b.type = "button"; b.setAttribute("data-act", "mapfull"); b.innerHTML = IC.expand;
    L.DomEvent.disableClickPropagation(b); return b; } });
  map.addControl(new FullCtl());
  var LocCtl = L.Control.extend({ options: { position: "topright" }, onAdd: function () {
    var b = L.DomUtil.create("button", "fullbtn locbtn"); b.type = "button"; b.setAttribute("data-act", "locate"); b.innerHTML = IC.target;
    L.DomEvent.disableClickPropagation(b); return b; } });
  map.addControl(new LocCtl());
  var BotCtl = L.Control.extend({ options: { position: "bottomright" }, onAdd: function () {
    var b = document.getElementById("bot"); L.DomEvent.disableClickPropagation(b); return b; } });
  map.addControl(new BotCtl());
  map.fitBounds([[41.868, 12.44], [41.925, 12.53]]);
  gatesShow();
}
// one tap on the map: a small card right at the point with what applies there
var tapPop = null;
function showPop(lat, lng, title) {
  var t = current(), zs = zonesAt(lat, lng), rows = zs.map(function (z) {
    var v = verdict(z, t), line = statusLine(z, t);
    return '<p class="pp-r">' + badge(v) + "<span><b>" + esc(z.name) + "</b><small>" + esc(stWord(v)) + (line ? " · " + esc(line) : "") + "</small></span></p>";
  }).join("");
  var anyClosed = zs.some(function (z) { return verdict(z, t) === "closed"; });
  var html = '<div class="pp"><p class="pp-t">' + esc(title || T("spot")) + "</p>" + (rows || '<p class="pp-n">' + esc(T("outside")) + "</p>") +
    (!anyClosed && zs.length ? '<p class="pp-n ok">' + esc(T("freeHere")) + "</p>" : "") +
    (anyClosed && parkPt ? '<p class="pp-n">' + IC.park + " " + esc(T("parkLine", { z: parkPt.z.name, d: Math.round(parkPt.d / 10) * 10, m: Math.max(1, Math.round(parkPt.d / 80)) })) + "</p>" : "") + "</div>";
  if (tapPop) map.closePopup(tapPop);
  tapPop = L.popup({ closeButton: true, autoPanPadding: [16, 16], maxWidth: 270, className: "ztlpop" }).setLatLng([lat, lng]).setContent(html).openOn(map);
}
var meDot = null;
function locateMe() {
  if (!navigator.geolocation) { gpsMsg = true; render(); return; }
  var b = document.querySelector(".locbtn"); if (b) b.classList.add("busy");
  navigator.geolocation.getCurrentPosition(function (p) {
    if (b) b.classList.remove("busy");
    var ll = [p.coords.latitude, p.coords.longitude];
    if (!meDot) meDot = L.marker(ll, { interactive: false, keyboard: false, zIndexOffset: 900, icon: L.divIcon({ className: "medot", html: "<i></i>", iconSize: [22, 22] }) }).addTo(map);
    else meDot.setLatLng(ll);
    map.setView(ll, Math.max(map.getZoom(), 15));
    pick(ll[0], ll[1], T("youHere"));
  }, function () { if (b) b.classList.remove("busy"); gpsMsg = true; render(); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 });
}
function toggleFull() {
  var on = document.body.classList.toggle("mapfull");
  var b = document.querySelector(".fullbtn"); if (b) { b.innerHTML = on ? IC.shrink : IC.expand; b.setAttribute("aria-label", on ? T("close") : "Map"); }
  setTimeout(function () { map.invalidateSize(); }, 60);
}
function pick(lat, lng, name) {
  state.sel = { lat: lat, lng: lng, name: name || null };
  render();
  showPop(lat, lng, name);
}
function paintMap(t) {
  var col = { open: css("--ok"), closed: css("--no"), permit: css("--permit"), warn: css("--warn") };
  var V = {}; ZONES.forEach(function (z) { V[z.id] = verdict(z, t); });
  var nightOf = { centro: "centronotte", trastevere: "trasteverenotte" };
  ZONES.forEach(function (z) {
    var v = V[z.id], on = state.sel && state.sel.zone === z.id, st;
    if (z.env) st = { color: col[v], fillColor: col[v], fillOpacity: v === "open" ? 0.06 : 0.14, opacity: 0.8 };
    else if (z.night) st = v === "open" ? { color: col.open, fillOpacity: 0, opacity: 0.55, weight: on ? 4 : 2 }
      : { color: col[v], fillColor: col[v], fillOpacity: 0.4, opacity: 1, weight: on ? 4 : 2.5 };
    else {
      var nv = nightOf[z.id] && V[nightOf[z.id]];
      st = { color: col[v], fillColor: col[v], fillOpacity: v === "open" ? (nv && nv !== "open" ? 0 : 0.2) : 0.42, weight: on ? 4 : 2.5 };
    }
    layers[z.id].setStyle(st);
  });
  if (spot) { map.removeLayer(spot); spot = null; }
  if (parkLayer) { map.removeLayer(parkLayer); parkLayer = null; }
  if (parkPt && state.sel && state.sel.lat != null) {
    parkLayer = L.layerGroup([
      L.polyline([[state.sel.lat, state.sel.lng], [parkPt.lat, parkPt.lng]], { color: css("--accent"), weight: 3, dashArray: "2 8", lineCap: "round", interactive: false }),
      L.marker([parkPt.lat, parkPt.lng], { interactive: false, keyboard: false, icon: L.divIcon({ className: "pmk", html: "P", iconSize: [28, 28] }) })
    ]).addTo(map);
  }
  if (state.sel && state.sel.lat != null) {
    spot = L.circleMarker([state.sel.lat, state.sel.lng], { radius: 9, color: css("--card"), weight: 3, fillColor: css("--accent"), fillOpacity: 1, interactive: false }).addTo(map);
  }
}

// ---------- pieces of interface ----------
function carLabel() {
  var c = state.car, s = T(c.fuel);
  if (c.fuel !== "electric") s += " · Euro " + c.euro;
  return s + " · " + T(c.permit ? "withPermit" : "noPermit");
}
function badge(v) { return '<span class="bd bd-' + v + '">' + IC[v] + "</span>"; }
function stWord(v) { return T(v === "open" ? "open" : v === "closed" ? "closed" : v === "permit" ? "permitOk" : "check"); }
function dayNames(d) {
  var f = new Intl.DateTimeFormat(loc(), { weekday: "short", timeZone: "UTC" });
  function n(i) { return f.format(W(2026, 11, 1 + i)); }      // 1 Nov 2026 is a Sunday
  var cons = d.every(function (x, i) { return i === 0 || x === d[i - 1] + 1; });
  return d.length > 2 && cons ? n(d[0]) + " – " + n(d[d.length - 1]) : d.map(n).join(", ");
}
function hm(m) { m = m % 1440; return Math.floor(m / 60) + ":" + ("0" + (m % 60)).slice(-2); }
function scheduleHtml(z) {
  if (z.env) return '<li><b>' + dayNames([1, 2, 3, 4, 5, 6]) + "</b><span>" + T("allDay") + " · " + T("exHol") + "</span></li>";
  return z.win.map(function (w) {
    var notes = [T(w.hol ? "incHol" : "exHol")];
    if (w.months) notes.unshift(T("mayOct"));
    if (w.noAug) notes.push(T("noAug"));
    return "<li><b>" + dayNames(w.d) + " " + hm(w.a) + " – " + hm(w.b) + "</b><span>" + notes.join(" · ") + "</span></li>";
  }).join("");
}
function notesFor(z, t) {
  var c = state.car, n = [];
  if (z.env) {
    n.push(T(banned(c) ? "fvBanned" : "fvOk"));
    if (verdict(z, t) === "warn") n.push(T("eco"));
    if (c.fuel === "lpg" && banned(c)) n.push(T("lpgNote"));
  } else {
    if (c.type === "moto" && z.motoFree) n.push(T("motoFree"));
    if (c.fuel === "electric" && c.type === "car") n.push(T("elNote"));
    if (z.xmas && inXmas(dayOf(t))) n.push(T("xmas"));
    if (c.permit) n.push(T("permitNote"));
  }
  if (z.approx) n.push(T("approx"));
  return n;
}
function detailHtml(t) {
  var s = state.sel; if (!s) return "";
  var zs = s.zone ? [ZBY[s.zone]] : zonesAt(s.lat, s.lng);
  var worst = "open"; zs.forEach(function (z) { var v = verdict(z, t); if (RANK[v] > RANK[worst]) worst = v; });
  var word = T(worst === "open" ? "enter" : worst === "closed" ? "dontEnter" : worst === "permit" ? "enterPermit" : "checkFirst");
  var title = s.zone ? ZBY[s.zone].name : (s.name || T("spot"));
  var h = '<section class="det det-' + worst + '" aria-live="polite"><button class="ib det-x" data-act="unsel" aria-label="' + esc(T("close")) + '">' + IC.x + "</button>" +
    '<p class="eyebrow">' + esc(title) + '</p><p class="big">' + badge(worst) + "<span>" + esc(word) + "</span></p>";
  if (!zs.length) h += "<p>" + esc(T("outside")) + "</p>";
  zs.forEach(function (z) {
    var v = verdict(z, t), line = statusLine(z, t);
    h += '<div class="dz"><p class="dzh">' + badge(v) + "<b>" + esc(z.name) + "</b><span>" + esc(stWord(v)) + (line ? " · " + esc(line) : "") + "</span></p>" +
      notesFor(z, t).map(function (x) { return '<p class="note">' + esc(x) + "</p>"; }).join("") +
      "<details><summary>" + esc(T("schedule")) + '</summary><ul class="sch">' + scheduleHtml(z) + "</ul></details></div>";
  });
  if (worst === "closed") h += '<p class="note fine">' + esc(T("fine")) + "</p>";
  if (parkPt) {
    h += '<div class="park"><span class="bd bd-permit">' + IC.park + '</span><div><b>' + esc(T("parkT")) + '</b><p class="note">' +
      esc(T("parkLine", { z: parkPt.z.name, d: Math.round(parkPt.d / 10) * 10, m: Math.max(1, Math.round(parkPt.d / 80)) })) + '</p><p class="note">' + esc(T("parkHint")) + "</p></div></div>";
  }
  return h + "</section>";
}
function pad(n) { return ("0" + n).slice(-2); }
function render() {
  document.documentElement.lang = loc();
  nameZones();
  document.documentElement.dataset.look = state.look;
  var t = current(), c = state.car;
  parkPt = state.sel && state.sel.lat != null ? parkSpot(state.sel.lat, state.sel.lng, t) : null;
  var rows = ZONES.map(function (z) { return { z: z, v: verdict(z, t), line: statusLine(z, t) }; })
    .sort(function (a, b) { return RANK[b.v] - RANK[a.v]; });
  var nClosed = rows.filter(function (r) { return r.v === "closed"; }).length;
  var h = '<header class="top"><span class="logo">ZTL Check</span>' +
    '<div class="tb"><button class="citybtn" data-act="citysheet" aria-label="' + esc(T("cityQ")) + ': Roma">' + IC.pin + "Roma</button>" +
    '<button class="ib" data-act="looktoggle" aria-label="' + esc(T("lookQ")) + ': ' + esc(state.look === "a" ? T("lookB") : T("lookA")) + '">' + (state.look === "a" ? IC.moon : IC.sun) + "</button>" +
    '<button class="ib" data-act="settings" aria-label="' + esc(T("settings")) + '">' + IC.gear + '</button></div><span class="tagl">' + esc(T("tag")) + "</span></header>" +
    '<button class="carchip" data-act="car"><span class="cic">' + IC[c.type] + "</span><span><b>" + esc(T("myCar")) + "</b><small>" + esc(carLabel()) + '</small></span><em>' + esc(T("change")) + "</em></button>" +
    (state.partner && PARTNERS[state.partner] ? '<p class="partner">' + esc(T("offered")) + " <b>" + esc(PARTNERS[state.partner]) + "</b></p>" : "") +
    '<div class="chips"><button class="chip' + (state.gps ? " on" : "") + '" data-act="gps" aria-pressed="' + !!state.gps + '">' + IC.nav + esc(T("drive")) + '</button>' +
    '<button class="chip" data-act="demo">' + IC.play + esc(T("demo")) + "</button></div>" +
    (gpsMsg ? '<p class="hint">' + esc(T("gpsNo")) + "</p>" : "") +
    '<div class="when" role="group" aria-label="' + esc(T("when")) + '"><div class="chips">' +
    [["now", "now"], ["tonight", "tonight"], ["tomorrow", "tomorrow"], ["sat", "satNight"]].map(function (p) {
      return '<button class="chip' + ((p[0] === "now" && !state.when) || state.preset === p[0] ? " on" : "") + '" data-act="preset" data-v="' + p[0] + '">' + (p[0] === "now" ? IC.clock : "") + esc(T(p[1])) + "</button>";
    }).join("") + "</div>" +
    '<div class="dt"><label>' + esc(T("date")) + '<input id="f-date" type="date" value="' + t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate()) + '"></label>' +
    "<label>" + esc(T("time")) + '<input id="f-time" type="time" step="900" value="' + pad(t.getUTCHours()) + ":" + pad(t.getUTCMinutes()) + '"></label></div></div>' +
    '<p class="head head-' + (nClosed ? "no" : "ok") + '">' + esc(nClosed ? T("nClosed", { n: nClosed }) : T("allFree")) + "</p>" +
    detailHtml(t) +
    '<h2 class="h2">' + esc(T("zones")) + '</h2><ul class="zl">' + rows.map(function (r) {
      return '<li><button data-act="zone" data-v="' + r.z.id + '"' + (state.sel && state.sel.zone === r.z.id ? ' class="on"' : "") + ">" + badge(r.v) +
        "<span><b>" + esc(r.z.name) + "</b><small class=\"s-" + r.v + '">' + esc(stWord(r.v)) + (r.line ? " · " + esc(r.line) : "") + "</small></span></button></li>";
    }).join("") + "</ul>" +
    '<h2 class="h2">' + esc(T("places")) + '</h2><p class="hint">' + esc(T("tapHint")) + '</p><div class="chips wrap">' +
    GEO.places.map(function (p, i) { return '<button class="chip" data-act="place" data-v="' + i + '">' + esc(p[0]) + "</button>"; }).join("") + "</div>" +
    '<p class="legend"><i class="lg lg-no"></i>' + esc(T("legendNo")) + '<i class="lg lg-ok"></i>' + esc(T("legendOk")) + '<i class="lg lg-fv"></i>' + esc(T("legendFv")) + "</p>" +
    '<footer class="foot"><p>' + esc(T("source")) + '</p><a href="https://romamobilita.it/muoversi-a-roma/ztl-in-centro/" target="_blank" rel="noopener">' + esc(T("official")) + ' · romamobilita.it</a><p>' + esc(T("bounds")) + '</p><p class="cq">' + esc(T("coffeeQ")) + '</p><a class="coffee" href="https://ko-fi.com/facilait" target="_blank" rel="noopener">\u2615 ' + esc(T("coffee")) + "</a></footer>";
  var panel = document.getElementById("panel"), sc = panel.scrollTop;
  panel.innerHTML = h; panel.scrollTop = sc;
  document.getElementById("bot").setAttribute("aria-label", T("helper"));
  paintMap(t);
  renderBanner();
  if (meMk && alarm) { var ll = meMk.getLatLng(); onPos(ll.lat, ll.lng); }
}

// ---------- sheets: settings, helper, onboarding ----------
var sheet = null;
function openSheet(kind) { sheet = kind; drawSheet(); }
function closeSheet() { sheet = null; state.ob = null; document.getElementById("sheet").hidden = true; }
function seg(act, opts, cur) {
  return '<div class="seg">' + opts.map(function (o) {
    return '<button data-act="' + act + '" data-v="' + o[0] + '"' + (String(o[0]) === String(cur) ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + esc(o[1]) + "</button>";
  }).join("") + "</div>";
}
function langGrid() {
  return '<div class="lgs">' + LANGS.map(function (l) { return '<button data-act="lang" data-v="' + l[0] + '"' + (l[0] === state.lang ? ' class="on"' : "") + ' lang="' + l[0] + '">' + l[1] + "</button>"; }).join("") + "</div>";
}
function cityGrid() {
  return '<div class="lgs">' + CITIES.map(function (c) {
    return c[2] ? '<button data-act="city" data-v="' + c[0] + '"' + (state.city === c[0] ? ' class="on" aria-pressed="true"' : "") + ">" + c[1] + "</button>"
      : '<button disabled aria-disabled="true">' + c[1] + ' <small>' + esc(T("soon")) + "</small></button>";
  }).join("") + "</div>";
}
function carForm(step) {
  var c = state.car, h = "";
  if (step === 1 || step === "all") {
    h += '<p class="q">' + esc(T("vQ")) + "</p>" + seg("ctype", [["car", T("car")], ["moto", T("moto")]], c.type) +
      '<p class="q">' + esc(T("fuelQ")) + "</p>" + seg("fuel", (c.type === "moto" ? ["petrol", "diesel", "electric"] : ["petrol", "diesel", "lpg", "hybrid", "electric"]).map(function (f) { return [f, T(f)]; }), c.fuel);
  }
  if ((step === 2 || step === "all") && c.fuel !== "electric") {
    h += '<p class="q">' + esc(T("euroQ")) + "</p>" + seg("euro", [0, 1, 2, 3, 4, 5, 6].map(function (e) { return [e, String(e)]; }), c.euro) + '<p class="hint">' + esc(T("euroHint")) + "</p>";
  }
  if (step === 3 || step === "all") {
    h += '<p class="q">' + esc(T("permitQ")) + "</p>" + seg("permit", [["0", T("no")], ["1", T("yes")]], c.permit ? "1" : "0") + '<p class="hint">' + esc(T("permitHint")) + "</p>";
  }
  return h;
}
var chat = [];
function drawSheet() {
  var el = document.getElementById("sheet"), h = "", x = '<button class="ib sh-x" data-act="close" aria-label="' + esc(T("close")) + '">' + IC.x + "</button>";
  if (sheet === "ob") {
    var s = state.ob, last = 3;
    h = '<div class="card ob"><div class="dots">' + [0, 1, 2, 3].map(function (i) { return "<i" + (i === s ? ' class="on"' : "") + "></i>"; }).join("") + "</div>";
    if (s === 0) h += '<div class="hero">' + BOT + '</div><h1 class="obt">' + esc(T("wTitle")) + "</h1><p>" + esc(T("wText")) + '</p><p class="q">' + esc(T("chooseLang")) + "</p>" + langGrid() + '<p class="q">' + esc(T("cityQ")) + "</p>" + cityGrid();
    else h += '<h1 class="obt sm">' + esc(T("myCar")) + "</h1>" + carForm(s) + (s === last ? '<p class="q">' + esc(T("lookQ")) + "</p>" + seg("look", [["a", T("lookA")], ["b", T("lookB")]], state.look) : "");
    h += '<div class="nav">' + (s > 0 ? '<button class="btn ghost" data-act="obback">' + esc(T("back")) + "</button>" : '<button class="btn ghost" data-act="obskip">' + esc(T("skip")) + "</button>") +
      '<button class="btn" data-act="obnext">' + esc(T(s === last ? "done" : "next")) + "</button></div></div>";
  } else if (sheet === "car") {
    h = '<div class="card">' + x + '<h1 class="obt sm">' + esc(T("myCar")) + "</h1>" + carForm("all") + '<div class="nav"><button class="btn" data-act="close">' + esc(T("done")) + "</button></div></div>";
  } else if (sheet === "city") {
    h = '<div class="card">' + x + '<h1 class="obt sm">' + esc(T("cityQ")) + "</h1>" + cityGrid() + "</div>";
  } else if (sheet === "settings") {
    h = '<div class="card">' + x + '<h1 class="obt sm">' + esc(T("settings")) + '</h1><p class="q">' + esc(T("chooseLang")) + "</p>" + langGrid() +
      '<p class="q">' + esc(T("lookQ")) + "</p>" + seg("look", [["a", T("lookA")], ["b", T("lookB")]], state.look) +
      '<p class="q"></p><button class="btn ghost wide" data-act="subshow">' + esc(T("subShow")) + '</button><p class="hint">' + esc(T("source")) + "</p></div>";
  } else if (sheet === "bot") {
    h = '<div class="card chatc">' + x + '<div class="chat" id="chat"><div class="msg bot"><span class="av">' + BOT + "</span><p>" + esc(T("hi")) + "</p></div>" +
      chat.map(function (i) {
        var act = i === 5 ? '<button class="btn sm" data-act="car">' + esc(T("actCar")) + "</button>" : i === 7 ? '<button class="btn sm" data-act="showfv">' + esc(T("actFv")) + "</button>" : "";
        return '<div class="msg me"><p>' + esc(T("q" + i)) + '</p></div><div class="msg bot"><span class="av">' + BOT + "</span><p>" + esc(T("a" + i)) + act + "</p></div>";
      }).join("") + '</div><div class="qs">' + [1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<button class="chip" data-act="ask" data-v="' + i + '">' + esc(T("q" + i)) + "</button>"; }).join("") + "</div></div>";
  }
  el.innerHTML = h; el.hidden = false;
  var c = document.getElementById("chat"); if (c) c.scrollTop = c.scrollHeight;
}

// ---------- subscription banner (shown after 2 minutes on the page) ----------
var bannerOn = false, bannerDone = false, seen = 0;
function renderBanner() {
  var b = document.getElementById("banner");
  b.hidden = !bannerOn;
  if (bannerOn) b.innerHTML = '<div class="cmp"><p class="ln-no">' + esc(T("subA")) + '</p><p class="ln-ok">' + esc(T("subB")) + '</p></div><span class="soon">' + esc(T("soon")) +
    '</span><button class="ib" data-act="subhide" aria-label="' + esc(T("close")) + '">' + IC.x + "</button>";
}
setInterval(function () {
  if (document.hidden || bannerDone || sheet) return;
  if (++seen >= 120) { bannerOn = true; bannerDone = true; renderBanner(); }
}, 1000);

// ---------- alerts on the road ----------
var gpsMsg = false, watchId = null, alarm = null, demoTimer = null;
var RANGE = 300;   // metres before a zone edge
var DEMO = [[41.9012, 12.5016], [41.9022, 12.4990], [41.9029, 12.4964], [41.9021, 12.4946], [41.9012, 12.4929], [41.9003, 12.4912],
  [41.8994, 12.4897], [41.8985, 12.4882], [41.8977, 12.4867], [41.8968, 12.4852], [41.8960, 12.4838]];
function onPos(lat, lng) {
  var t = current(), here = zonesAt(lat, lng), a = null;
  var inClosed = here.filter(function (z) { return !z.env && verdict(z, t) === "closed"; })[0];
  if (inClosed) a = { k: "in", text: T("alarmIn", { z: inClosed.name }) };
  else {
    var near = null;
    ZONES.forEach(function (z) {
      if (here.indexOf(z) >= 0) return;
      var v = verdict(z, t); if (z.env && v !== "closed") return;
      var e = nearestEdge(z.id, lat, lng);
      if (e.d <= RANGE && (!near || RANK[v] > RANK[near.v] || (RANK[v] === RANK[near.v] && e.d < near.d))) near = { z: z, v: v, d: e.d };
    });
    if (near) {
      var key = near.v === "closed" ? "alarmNo" : near.v === "permit" ? "alarmPermit" : "alarmOk";
      a = { k: near.v === "closed" ? "no" : near.v === "permit" ? "permit" : "ok", text: T(key, { z: near.z.name, d: Math.max(10, Math.round(near.d / 10) * 10) }) };
    }
  }
  if (a && (a.k === "no" || a.k === "in") && (!alarm || alarm.k !== a.k)) { try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} }
  alarm = a; renderAlarm();
  var icon = L.divIcon({ className: "me", html: BOT, iconSize: [44, 38] });
  if (!meMk) meMk = L.marker([lat, lng], { icon: icon, interactive: false, keyboard: false, zIndexOffset: 1000 }).addTo(map);
  else meMk.setLatLng([lat, lng]);
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  map.panTo([lat, lng], { animate: !still });
}
function renderAlarm() {
  var el = document.getElementById("alarm");
  el.hidden = !alarm;
  if (!alarm) return;
  var v = alarm.k === "in" || alarm.k === "no" ? "closed" : alarm.k === "permit" ? "permit" : "open";
  el.className = "k-" + alarm.k;
  el.innerHTML = badge(v) + "<p>" + esc(alarm.text) + '</p><button class="ib" data-act="alarmx" aria-label="' + esc(T("close")) + '">' + IC.x + "</button>";
}
function stopDemo() { if (demoTimer) { clearInterval(demoTimer); demoTimer = null; } }
function startDemo() {
  stopDemo(); state.sel = null; render();
  if (map.getZoom() < 14.5) map.setZoom(14.5, { animate: false });
  var i = 0; onPos(DEMO[0][0], DEMO[0][1]);
  demoTimer = setInterval(function () { i++; if (i >= DEMO.length) { stopDemo(); return; } onPos(DEMO[i][0], DEMO[i][1]); }, 900);
}
function toggleGps() {
  if (state.gps) {
    state.gps = false; if (watchId != null) { try { navigator.geolocation.clearWatch(watchId); } catch (e) {} watchId = null; }
    alarm = null; renderAlarm(); return;
  }
  gpsMsg = false;
  try {
    if (!navigator.geolocation) throw new Error("none");
    state.gps = true;
    watchId = navigator.geolocation.watchPosition(function (p) { stopDemo(); onPos(p.coords.latitude, p.coords.longitude); },
      function () { state.gps = false; gpsMsg = true; watchId = null; render(); }, { enableHighAccuracy: true, maximumAge: 5000 });
  } catch (e) { state.gps = false; gpsMsg = true; }
}

// ---------- actions ----------
function setPreset(v) {
  var n = romeNow(), d;
  state.preset = v;
  if (v === "now") { state.when = null; state.preset = null; return; }
  if (v === "tonight") d = W(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), 22, 0);
  if (v === "tomorrow") d = W(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate() + 1, 9, 0);
  if (v === "sat") d = W(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate() + ((6 - n.getUTCDay() + 7) % 7), 23, 30);
  state.when = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes()];
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-act]"); if (!b) { if (e.target.id === "sheet" && sheet !== "ob") closeSheet(); return; }
  var a = b.dataset.act, v = b.dataset.v, c = state.car;
  if (a === "settings" || a === "car") openSheet(a);
  else if (a === "bot") openSheet("bot");
  else if (a === "close") closeSheet();
  else if (a === "unsel") state.sel = null;
  else if (a === "zone") { state.sel = { zone: v }; map.fitBounds(layers[v].getBounds().pad(v === "fv" ? 0.02 : 0.6)); }
  else if (a === "place") { var p = GEO.places[+v]; map.setView([p[1], p[2]], 14.5); pick(p[1], p[2], p[0]); return; }
  else if (a === "preset") setPreset(v);
  else if (a === "lang") state.lang = v;
  else if (a === "look") state.look = v;
  else if (a === "looktoggle") state.look = state.look === "a" ? "b" : "a";
  else if (a === "mapfull") { toggleFull(); return; }
  else if (a === "locate") { locateMe(); return; }
  else if (a === "ctype") { c.type = v; if (v === "moto" && (c.fuel === "lpg" || c.fuel === "hybrid")) c.fuel = "petrol"; }
  else if (a === "fuel") c.fuel = v;
  else if (a === "euro") c.euro = +v;
  else if (a === "permit") c.permit = v === "1";
  else if (a === "obnext") { if (state.ob === 1 && c.fuel === "electric") state.ob = 3; else state.ob++; if (state.ob > 3) { state.onboarded = true; closeSheet(); } }
  else if (a === "obback") { state.ob = state.ob === 3 && c.fuel === "electric" ? 1 : state.ob - 1; }
  else if (a === "obskip") { state.onboarded = true; closeSheet(); }
  else if (a === "ask") chat.push(+v);
  else if (a === "showfv") { closeSheet(); state.sel = { zone: "fv" }; map.fitBounds(layers.fv.getBounds().pad(0.02)); }
  else if (a === "subshow") { closeSheet(); bannerOn = true; }
  else if (a === "subhide") bannerOn = false;
  else if (a === "gps") toggleGps();
  else if (a === "citysheet") openSheet("city");
  else if (a === "city") { state.city = v; if (sheet === "city") { closeSheet(); } }
  else if (a === "demo") { startDemo(); return; }
  else if (a === "alarmx") { alarm = null; stopDemo(); renderAlarm(); return; }
  save(); render(); if (sheet) drawSheet();
});
document.addEventListener("change", function (e) {
  if (e.target.id !== "f-date" && e.target.id !== "f-time") return;
  var d = document.getElementById("f-date").value.split("-"), tm = document.getElementById("f-time").value.split(":");
  if (d.length < 3 || tm.length < 2) return;
  state.when = [+d[0], +d[1], +d[2], +tm[0], +tm[1]]; state.preset = null; render();
});
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheet && sheet !== "ob") closeSheet(); });
setInterval(function () { if (!state.when && !sheet) render(); }, 60000);   // keep "now" fresh

// ---------- start ----------
function start(saved) {
  load(); fromLink();
  if (saved && saved.car) ["lang", "look", "onboarded", "car", "when", "sel"].forEach(function (k) { if (saved[k] !== undefined) state[k] = saved[k]; });
  document.getElementById("bot").innerHTML = BOT;
  initMap(); render();
  if (!state.onboarded) { state.ob = 0; openSheet("ob"); }
}
var hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(function () { return { lang: state.lang, look: state.look, onboarded: state.onboarded, car: state.car, when: state.when, sel: state.sel }; });
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});

// test hook for a one-off logic check
window.__varco = { nearestEdge: nearestEdge, parkSpot: parkSpot, DEMO: DEMO, W: W, verdict: verdict, ZBY: ZBY, state: state, statusLine: statusLine, holiday: holiday, zonesAt: zonesAt };
})();
