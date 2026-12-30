/* E-Cars Bolivia · funciones compartidas */
(function () {
  "use strict";

  /* ---------- Datos de la empresa (edita aquí) ---------- */
  var EMPRESA = {
    whatsapp: "59169255602",            // número que recibe las cotizaciones (con 591)
    telefonos: ["69255602", "76950360"],
    ciudades: [
      { nombre: "La Paz", lat: -16.495295, lng: -68.148148, lugar: "Galería Urkupiña", piso: "SILDEC S.R.L.", dir: "Calle Uyustus, zona Challampaya", maps: "https://maps.google.com/?q=-16.495295,-68.148148" },
      { nombre: "Cochabamba", lat: -17.4045551, lng: -66.1568477, lugar: "Edificio Gold Center", piso: "5to piso, SILDEC S.R.L.", dir: "Av. Ayacucho, zona San Antonio", maps: "https://maps.app.goo.gl/onFSYJFmGRefiSiE6" },
      { nombre: "Santa Cruz", lat: -17.7912429, lng: -63.2050242, lugar: "Shopping Neval", piso: "2do piso, SILDEC S.R.L.", dir: "Av. Roque Aguilera y 3er Anillo Interno", maps: "https://maps.app.goo.gl/W6CZXD2muc5jYrCC8" }
    ],
    redes: {
      facebook: "https://www.facebook.com/profile.php?id=61595433750746",
      instagram: "https://www.instagram.com/ecars.bo",
      tiktok: "https://www.tiktok.com/@ecars.bo"
    }
  };
  window.EMPRESA = EMPRESA;

  var AUTOS = window.AUTOS || [];
  var TIPOS = window.TIPOS || {};

  /* ---------- Iconos ---------- */
  var I = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    battery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.5 18a9 9 0 1 1 17 0"/></svg>',
    road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21 8 3M20 21 16 3M12 5v2M12 11v2M12 17v2"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M3 17v-4l2-5h14l2 5v4"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18L12 4 3 10zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.6c0-.9.2-1.4 1.6-1.4H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1v2.4H8v3.3h2.6V22H14V11.8h2.8l.4-3.3H14z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>'
  };
  window.ICON = I;

  /* ---------- Silueta de auto en SVG ---------- */
  var SHAPES = {
    suv: { body: "M20,146 L22,110 Q24,94 40,88 L72,64 Q82,56 98,55 L296,50 Q318,50 332,58 L386,92 L438,102 Q458,108 460,124 L460,146 Q460,156 452,156 L402,156 A42,42 0 0 0 318,156 L166,156 A42,42 0 0 0 82,156 L30,156 Q20,156 20,146 Z",
      glass: "M100,64 L292,59 Q306,59 316,67 L356,95 L60,97 L84,73 Q90,65 100,64 Z", pillar: 206, w: [124, 360], r: 33, light: [446, 116] },
    hatchback: { body: "M30,148 L30,112 Q30,98 44,92 L90,62 Q100,56 114,56 L290,56 Q306,56 318,66 L370,100 L428,108 Q448,112 450,128 L450,148 Q450,156 442,156 L396,156 A40,40 0 0 0 316,156 L164,156 A40,40 0 0 0 84,156 L38,156 Q30,156 30,148 Z",
      glass: "M104,66 L292,66 Q302,66 310,74 L346,100 L66,100 Z", pillar: 200, w: [124, 356], r: 31, light: [436, 120] },
    mini: { body: "M80,148 L80,94 Q80,62 112,58 L300,56 Q318,56 328,70 L360,106 L384,112 Q398,116 398,130 L398,148 Q398,156 390,156 L364,156 A36,36 0 0 0 292,156 L190,156 A36,36 0 0 0 118,156 L88,156 Q80,156 80,148 Z",
      glass: "M100,66 L296,66 Q308,66 316,76 L342,106 L96,106 Q92,106 92,100 L92,76 Q94,66 100,66 Z", pillar: 210, w: [154, 328], r: 29, light: [388, 124] },
    coupe: { body: "M22,148 L22,120 Q22,108 36,104 L92,96 L150,64 Q164,56 182,56 L300,58 Q318,58 332,68 L384,100 L440,108 Q458,112 460,128 L460,148 Q460,156 452,156 L402,156 A42,42 0 0 0 318,156 L166,156 A42,42 0 0 0 82,156 L30,156 Q22,156 22,148 Z",
      glass: "M104,96 L156,68 Q166,64 180,64 L298,66 Q312,66 322,74 L358,98 Z", pillar: 236, w: [124, 360], r: 33, light: [446, 120] },
    mpv: { body: "M22,148 L22,78 Q22,56 42,54 L330,50 Q350,50 362,62 L404,100 L444,106 Q460,110 462,126 L462,148 Q462,156 454,156 L404,156 A40,40 0 0 0 324,156 L164,156 A40,40 0 0 0 84,156 L30,156 Q22,156 22,148 Z",
      glass: "M40,62 L326,60 Q340,60 350,70 L382,100 L40,100 Z", pillar: 150, pillar2: 262, w: [124, 364], r: 31, light: [448, 120] },
    camioneta: { body: "M18,146 L18,98 L196,98 L200,62 Q202,52 214,52 L320,52 Q336,52 346,62 L384,98 L440,104 Q460,108 462,126 L462,146 Q462,156 452,156 L404,156 A42,42 0 0 0 320,156 L164,156 A42,42 0 0 0 80,156 L28,156 Q18,156 18,146 Z",
      glass: "M212,60 L318,60 Q330,60 338,68 L366,96 L208,96 Z", pillar: 272, w: [122, 362], r: 34, light: [448, 116], bed: true },
    minibus: { body: "M20,148 L20,64 Q20,46 38,46 L368,46 Q388,46 398,62 L428,104 Q460,110 462,128 L462,148 Q462,156 452,156 L410,156 A40,40 0 0 0 330,156 L150,156 A40,40 0 0 0 70,156 L28,156 Q20,156 20,148 Z",
      glass: "M40,58 L370,58 Q384,58 392,70 L414,102 L40,102 Z", pillar: 140, pillar2: 250, w: [110, 370], r: 31, light: [452, 120] },
    camion: { body: "M330,146 L330,62 Q330,48 346,48 L404,48 Q424,48 432,66 L452,108 Q464,112 464,126 L464,146 Q464,156 454,156 L442,156 A40,40 0 0 0 362,156 L338,156 Q330,156 330,146 Z M14,30 L322,30 L322,140 L14,140 Z M14,140 L330,140 L330,156 L140,156 A40,40 0 0 0 60,156 L14,156 Z",
      glass: "M346,58 L402,58 Q414,58 420,70 L438,104 L346,104 Z", w: [100, 402], r: 31, light: [454, 122] }
  };
  var svgN = 0;
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function c(v) { return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }
    return "#" + ((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1);
  }
  function carSVG(tipo, color, extra) {
    var s = SHAPES[tipo] || SHAPES.suv, id = "g" + (++svgN), col = color || "#c9cfd3";
    var wheels = s.w.map(function (x) {
      return '<g><circle cx="' + x + '" cy="156" r="' + s.r + '" fill="#0a0e0d"/>' +
        '<circle cx="' + x + '" cy="156" r="' + (s.r - 9) + '" fill="url(#' + id + 'r)"/>' +
        '<circle cx="' + x + '" cy="156" r="' + (s.r - 21) + '" fill="#101514"/></g>';
    }).join("");
    var pillars = (s.pillar ? '<rect x="' + (s.pillar - 4) + '" y="56" width="8" height="48" fill="' + shade(col, -0.25) + '"/>' : "") +
      (s.pillar2 ? '<rect x="' + (s.pillar2 - 4) + '" y="56" width="8" height="48" fill="' + shade(col, -0.25) + '"/>' : "");
    var bed = s.bed ? '<path d="M18,98 L196,98" stroke="' + shade(col, -0.4) + '" stroke-width="3"/>' : "";
    return '<svg class="car ' + (extra || "") + '" viewBox="0 0 480 200" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(col, 0.28) + '"/><stop offset=".45" stop-color="' + col + '"/><stop offset="1" stop-color="' + shade(col, -0.55) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3a3f"/><stop offset=".55" stop-color="#0d1416"/><stop offset="1" stop-color="#1a2629"/></linearGradient>' +
      '<radialGradient id="' + id + 'r"><stop offset="0" stop-color="#3b4648"/><stop offset=".8" stop-color="#7b878a"/><stop offset="1" stop-color="#2a3335"/></radialGradient></defs>' +
      '<ellipse class="car-shadow" cx="240" cy="190" rx="215" ry="9" fill="#000" opacity=".3"/>' +
      '<path d="' + s.body + '" fill="url(#' + id + 'b)"/>' + bed +
      '<path d="' + s.glass + '" fill="url(#' + id + 'g)"/>' + pillars +
      '<path d="M40,118 L440,118" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>' +
      '<rect x="' + (s.w[0] + s.r + 12) + '" y="141" width="' + (s.w[1] - s.w[0] - 2 * s.r - 24) + '" height="13" rx="4" fill="#0a0e0d" opacity=".45"/>' +
      '<rect x="' + (s.light[0] - 12) + '" y="' + s.light[1] + '" width="16" height="5" rx="2.5" fill="#7ed321"/>' +
      wheels + "</svg>";
  }
  window.carSVG = carSVG;

  /* ---------- Utilidades ---------- */
  function money(n) { return "$us " + n.toLocaleString("es-BO").replace(/,/g, "."); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byId(id) { for (var i = 0; i < AUTOS.length; i++) if (AUTOS[i].id === id) return AUTOS[i]; return null; }
  function fullName(a) { return a.marca === "Changan" && a.submarca ? a.modelo : a.modelo; }
  function brandLabel(a) { return a.submarca ? a.marca + " · " + a.submarca : a.marca; }
  function autonomiaTxt(a) { return a.autonomia ? a.autonomia + " km" + (a.motor === "hibrido" ? " eléctrica" : "") : (a.autonomiaNota || "Consultar"); }
  function waLink(text) { return "https://wa.me/" + EMPRESA.whatsapp + "?text=" + encodeURIComponent(text); }
  function visual(a, cls) {
    return a.foto ? '<img class="photo" src="' + esc(a.foto) + '" alt="' + esc(a.marca + " " + a.modelo) + '" loading="lazy">' : carSVG(a.tipo, a.color, cls);
  }
  window.ECU = { money: money, esc: esc, byId: byId, brandLabel: brandLabel, autonomiaTxt: autonomiaTxt, waLink: waLink, visual: visual, fullName: fullName };

  /* ---------- Tarjeta ---------- */
  function card(a) {
    var hib = a.motor === "hibrido";
    return '<article class="card">' +
      '<a class="card__vis" href="modelo.html?id=' + a.id + '" aria-label="Ver detalles de ' + esc(a.marca + " " + a.modelo + " " + a.version) + '">' +
      '<span class="tag' + (hib ? " hib" : "") + '"><i></i>' + (hib ? "Híbrido" : "Eléctrico") + "</span>" +
      (a.etiqueta ? '<span class="tag tag--hot">' + esc(a.etiqueta) + "</span>" : "") + visual(a) + "</a>" +
      '<div class="card__body"><div class="card__brand">' + esc(brandLabel(a)) + "</div>" +
      '<h3 class="card__name">' + esc(a.modelo) + "</h3>" +
      '<div class="card__ver">' + esc(a.version) + " · " + esc(a.carroceria) + "</div>" +
      '<ul class="card__specs"><li><span>Autonomía</span><b>' + esc(autonomiaTxt(a)) + "</b></li>" +
      "<li><span>Batería</span><b>" + esc(a.bateria) + "</b></li>" +
      "<li><span>Potencia</span><b>" + a.potencia + " CV</b></li></ul>" +
      '<div class="card__price"><small>Precio<br>referencial</small><b>' + money(a.precio) + "</b></div>" +
      '<div class="card__actions"><a class="btn btn--dark btn--sm" href="modelo.html?id=' + a.id + '">Ver detalles</a>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-quote="' + a.id + '">Cotizar</button></div>' +
      "</div></article>";
  }
  window.carCard = card;

  /* ---------- Conteos ---------- */
  function countBy(key) {
    var m = {};
    AUTOS.forEach(function (a) { var k = a[key]; m[k] = m[k] || { n: 0, min: Infinity }; m[k].n++; m[k].min = Math.min(m[k].min, a.precio); });
    return m;
  }
  var BRANDS = countBy("marca"), TYPES = countBy("tipo");
  var BRAND_ORDER = Object.keys(BRANDS).sort(function (a, b) { return BRANDS[b].n - BRANDS[a].n || a.localeCompare(b); });
  window.ECDATA = { BRANDS: BRANDS, TYPES: TYPES, BRAND_ORDER: BRAND_ORDER };

  function brandTiles() {
    return BRAND_ORDER.map(function (b) {
      return '<a class="brand-tile" href="catalogo.html?marca=' + encodeURIComponent(b) + '"><span class="from">desde ' + money(BRANDS[b].min) + '</span><span><b>' + esc(b) + "</b><br><small>" + BRANDS[b].n + (BRANDS[b].n === 1 ? " modelo" : " modelos") + "</small></span></a>";
    }).join("");
  }
  function typeTiles() {
    return Object.keys(TIPOS).filter(function (t) { return TYPES[t]; }).map(function (t) {
      return '<a class="type-tile" href="catalogo.html?tipo=' + t + '">' + carSVG(t, "#9aa7a3") + '<span class="row"><b>' + esc(TIPOS[t].nombre) + '</b><span class="n">' + TYPES[t].n + '</span></span><small>' + esc(TIPOS[t].desc) + "</small></a>";
    }).join("");
  }
  window.ECTILES = { brandTiles: brandTiles, typeTiles: typeTiles };

  var FAQS = [
    ["¿Por qué el precio dice \"referencial\"?", "<p>Porque el flete marítimo, el transporte hasta Bolivia y el pago de nacionalización cambian casi cada semana. El precio del catálogo es una guía real del mercado. Cuando nos pides tu modelo, te enviamos una cotización y una proforma con el precio final de ese momento, antes de que firmes nada.</p>"],
    ["¿Cómo sé que mi dinero está seguro?", "<p>Todo se firma en un contrato notariado entre E-Cars y tú: el modelo, el precio, los plazos y las condiciones quedan por escrito y con valor legal.</p><p>Además tenemos oficinas físicas en La Paz, Cochabamba y Santa Cruz, y más de 15 años importando. Puedes visitarnos y conversar en persona antes de decidir.</p>"],
    ["¿Qué es la tasa de giro bancario y por qué me conviene?", "<p>Para comprar tu auto en China hay que enviar el pago al exterior. El banco cobra una tasa por ese envío, y esa tasa sube o baja el costo final de tu vehículo. Trabajamos con las mejores tasas de giro del mercado, así que pagas menos por el mismo auto.</p>"],
    ["¿Cuánto tarda en llegar mi auto?", "<p>Depende del modelo y de la fecha de embarque. En tu proforma te damos el plazo estimado y te avisamos en cada etapa: compra en China, embarque, llegada a puerto, ingreso a Bolivia y entrega.</p>"],
    ["¿El auto llega completo?", "<p>Sí. Entregamos cada vehículo con sus accesorios completos y revisado antes de la entrega, para que lo recibas listo y sin sorpresas.</p>"],
    ["¿Puedo pedir un modelo que no está en el catálogo?", "<p>Sí. Cotizamos a pedido: dinos la marca, el modelo y la versión que buscas, y te preparamos la cotización personalizada.</p>"],
    ["¿La autonomía del catálogo es la que voy a tener?", "<p>La mayoría de las cifras usan la norma china CLTC, que mide en condiciones ideales. En uso real, sobre todo en carretera, con frío o en altura, la autonomía suele ser menor. Te ayudamos a elegir una batería que cubra tu recorrido con margen.</p>"],
    ["¿Dónde cargo mi auto eléctrico?", "<p>La mayoría de los modelos se cargan en casa con un enchufe adecuado, durante la noche. Varios aceptan además carga rápida. En la ficha de cada modelo verás sus tiempos de carga.</p>"]
  ];
  window.FAQS = FAQS;

  /* ---------- Header, menús, footer y modal ---------- */
  function header() {
    var faqItems = FAQS.slice(0, 6).map(function (f, i) { return '<li><a href="index.html#faq-' + i + '">' + esc(f[0]) + I.arrow + "</a></li>"; }).join("");
    var typeLinks = Object.keys(TIPOS).filter(function (t) { return TYPES[t]; }).map(function (t) { return '<a href="catalogo.html?tipo=' + t + '">' + esc(TIPOS[t].nombre) + "</a>"; }).join("");
    var brandLinks = BRAND_ORDER.map(function (b) { return '<a href="catalogo.html?marca=' + encodeURIComponent(b) + '">' + esc(b) + "</a>"; }).join("");
    return '<a class="skip" href="#main">Saltar al contenido</a>' +
      '<header class="hdr" id="hdr"><div class="hdr__in">' +
      '<a class="brand" href="index.html" aria-label="E-Cars Bolivia, inicio"><img class="logo-on-dark" src="assets/logo.png" alt="" width="640" height="273"><img class="logo-on-light" src="assets/logo-oscuro.png" alt="E-Cars Bolivia" width="640" height="273"></a>' +
      '<nav class="nav" aria-label="Principal">' +
      '<div class="nav__item"><a class="nav__link" href="catalogo.html">Todos los modelos</a></div>' +
      '<div class="nav__item"><button class="nav__link" aria-expanded="false" aria-controls="m-marcas" data-mega="m-marcas">Marcas ' + I.chev + "</button></div>" +
      '<div class="nav__item"><button class="nav__link" aria-expanded="false" aria-controls="m-tipos" data-mega="m-tipos">Tipos ' + I.chev + "</button></div>" +
      '<div class="nav__item"><a class="nav__link" href="index.html#proceso">Cómo importamos</a></div>' +
      '<div class="nav__item"><a class="nav__link" href="index.html#oficinas">Oficinas</a></div>' +
      '<div class="nav__item"><button class="nav__link" aria-expanded="false" aria-controls="m-faq" data-mega="m-faq">Preguntas ' + I.chev + "</button></div>" +
      "</nav>" +
      '<div class="hdr__cta"><a class="btn btn--ghost btn--sm" href="' + waLink("Hola E-Cars, quiero información sobre sus autos eléctricos.") + '" target="_blank" rel="noopener">' + I.wa + "WhatsApp</a>" +
      '<button class="btn btn--sm" type="button" data-quote="">Cotizar mi auto</button>' +
      '<button class="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="drawer"><span></span><span></span></button></div>' +
      "</div></header>" +
      '<div class="mega" id="m-marcas" role="region" aria-label="Marcas"><div class="mega__head"><span class="mono">Marcas que importamos</span></div><div class="brand-grid">' + brandTiles() + '</div><div class="mega__foot"><a class="link-arrow" href="catalogo.html">Ver todos los modelos <span class="ic">' + I.arrow + "</span></a></div></div>" +
      '<div class="mega" id="m-tipos" role="region" aria-label="Tipos de vehículo"><div class="mega__head"><span class="mono">Tipos de vehículo</span></div><div class="type-grid">' + typeTiles() + '</div><div class="mega__foot"><a class="link-arrow" href="catalogo.html">Ver todo <span class="ic">' + I.arrow + "</span></a></div></div>" +
      '<div class="mega" id="m-faq" role="region" aria-label="Preguntas frecuentes"><div class="mega__head"><span class="mono">Preguntas frecuentes</span></div><div class="faq-mega"><ul>' + faqItems + '</ul><div class="faq-card"><h4>¿Tienes otra duda sobre la importación?</h4><p>Escríbenos y un asesor te responde con datos reales: precio del momento, plazos y documentos.</p><a class="btn btn--sm" href="' + waLink("Hola E-Cars, tengo una consulta sobre la importación.") + '" target="_blank" rel="noopener">' + I.wa + "Preguntar por WhatsApp</a></div></div></div>" +
      '<div class="drawer" id="drawer" aria-label="Menú">' +
      '<a class="d-link" href="catalogo.html">Todos los modelos ' + I.arrow + "</a>" +
      '<a class="d-link" href="index.html#marcas">Marcas ' + I.arrow + '</a><div class="d-sub">' + brandLinks + "</div>" +
      '<a class="d-link" href="index.html#tipos">Tipos ' + I.arrow + '</a><div class="d-sub">' + typeLinks + "</div>" +
      '<a class="d-link" href="index.html#proceso">Cómo importamos ' + I.arrow + "</a>" +
      '<a class="d-link" href="index.html#oficinas">Oficinas ' + I.arrow + "</a>" +
      '<a class="d-link" href="index.html#preguntas">Preguntas frecuentes ' + I.arrow + "</a>" +
      '<div class="d-cta"><button class="btn" type="button" data-quote="">Cotizar mi auto</button><a class="btn btn--ghost" href="' + waLink("Hola E-Cars, quiero información sobre sus autos eléctricos.") + '" target="_blank" rel="noopener">' + I.wa + "WhatsApp</a></div></div>";
  }

  function footer() {
    return '<footer class="ftr"><div class="wrap"><div class="ftr__top">' +
      '<div class="ftr__brand"><img src="assets/logo-oscuro.png" alt="E-Cars Bolivia" width="640" height="273" loading="lazy"><p>Importamos autos eléctricos e híbridos desde China a Bolivia hace más de 15 años. Cotización personalizada y contrato notariado.</p>' +
      '<div class="phones"><a href="tel:+591' + EMPRESA.telefonos[0] + '">' + EMPRESA.telefonos[0] + '</a><a href="tel:+591' + EMPRESA.telefonos[1] + '">' + EMPRESA.telefonos[1] + "</a></div>" +
      '<div class="socials"><a href="' + EMPRESA.redes.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a><a href="' + EMPRESA.redes.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + I.ig + '</a><a href="' + EMPRESA.redes.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok">' + I.tt + "</a></div></div>" +
      "<div><h4>Modelos</h4><ul>" + Object.keys(TIPOS).filter(function (t) { return TYPES[t]; }).map(function (t) { return '<li><a href="catalogo.html?tipo=' + t + '">' + esc(TIPOS[t].nombre) + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>Marcas</h4><ul>" + BRAND_ORDER.slice(0, 8).map(function (b) { return '<li><a href="catalogo.html?marca=' + encodeURIComponent(b) + '">' + esc(b) + "</a></li>"; }).join("") + "</ul></div>" +
      '<div><h4>E-Cars</h4><ul><li><a href="index.html#proceso">Cómo importamos</a></li><li><a href="index.html#por-que">Por qué E-Cars</a></li><li><a href="index.html#oficinas">Oficinas</a></li><li><a href="index.html#preguntas">Preguntas frecuentes</a></li><li><a href="index.html#cotizar">Cotizar mi auto</a></li></ul>' +
      '<h4 style="margin-top:26px">Oficinas</h4><ul>' + EMPRESA.ciudades.map(function (c) { return '<li><a href="' + c.maps + '" target="_blank" rel="noopener"><b>' + c.nombre + "</b><br><small>" + esc(c.lugar + ", " + c.dir) + "</small></a></li>"; }).join("") + "</ul></div>" +
      '</div><div class="ftr__bot"><p>Precios referenciales en dólares americanos, sujetos a flete, nacionalización y tipo de cambio del momento. El precio final se confirma en tu proforma. Las marcas y modelos mencionados pertenecen a sus fabricantes; E-Cars Bolivia es importador independiente.</p><p>© ' + new Date().getFullYear() + " E-Cars Bolivia · <a href=\"/panel/\" rel=\"nofollow\">Administrar</a></p></div></div></footer>" +
      '<a class="wa-float" href="' + waLink("Hola E-Cars, quiero información sobre sus autos eléctricos.") + '" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">' + I.wa + "</a>";
  }

  function modelOptions(sel) {
    var groups = {};
    AUTOS.forEach(function (a) { (groups[a.marca] = groups[a.marca] || []).push(a); });
    return '<option value="">Todavía no sé, quiero asesoría</option>' + BRAND_ORDER.map(function (b) {
      return '<optgroup label="' + esc(b) + '">' + groups[b].map(function (a) { return '<option value="' + a.id + '"' + (a.id === sel ? " selected" : "") + ">" + esc(a.modelo + " " + a.version) + "</option>"; }).join("") + "</optgroup>";
    }).join("") + '<option value="otro">Otro modelo (no está en el catálogo)</option>';
  }
  window.modelOptions = modelOptions;

  function formHTML(prefix) {
    return '<form class="form" novalidate data-wa-form>' +
      '<div><label class="lbl" for="' + prefix + 'n">Nombre</label><input class="inp" id="' + prefix + 'n" name="nombre" autocomplete="name" placeholder="Tu nombre" required></div>' +
      '<div><label class="lbl" for="' + prefix + 'c">Ciudad</label><select class="select" id="' + prefix + 'c" name="ciudad">' + EMPRESA.ciudades.map(function (c) { return "<option>" + c.nombre + "</option>"; }).join("") + "<option>Otra ciudad</option></select></div>" +
      '<div class="full"><label class="lbl" for="' + prefix + 'm">Modelo que te interesa</label><select class="select" id="' + prefix + 'm" name="modelo">' + modelOptions("") + "</select></div>" +
      '<div class="full"><label class="lbl" for="' + prefix + 'x">Tu consulta (opcional)</label><textarea class="inp" id="' + prefix + 'x" name="mensaje" placeholder="Ej.: color que prefieres, si necesitas financiamiento, para cuándo lo quieres"></textarea></div>' +
      '<div class="full"><small class="note">Al tocar el botón se abre WhatsApp con tu mensaje listo. Lo envías tú, y un asesor te responde con tu cotización personalizada.</small></div>' +
      '<button class="btn" type="submit">' + I.wa + "Pedir mi cotización</button>" +
      '<div class="form__ok" role="status" aria-live="polite"></div></form>';
  }
  window.formHTML = formHTML;

  function modal() {
    return '<div class="modal" id="quote" role="dialog" aria-modal="true" aria-labelledby="q-title" hidden><div class="modal__bg" data-close></div><div class="modal__box">' +
      '<button class="modal__x" type="button" aria-label="Cerrar" data-close>' + I.x + "</button>" +
      '<div class="modal__form"><h2 id="q-title">Cotiza tu auto</h2><p class="sub" id="q-sub">Te enviamos una cotización y proforma con el precio real del momento.</p>' + formHTML("q") + "</div>" +
      '<div class="modal__vis" id="q-vis"></div></div></div>';
  }

  /* ---------- Comportamiento ---------- */
  function mount() {
    var top = document.getElementById("site-top"), bot = document.getElementById("site-bottom");
    if (top) top.outerHTML = header();
    if (bot) bot.outerHTML = footer() + modal();

    var hdr = document.getElementById("hdr");
    var solid = document.body.hasAttribute("data-solid");
    var lastSolid = null;
    var clearEl = document.querySelector("[data-hdr-clear]");
    function onScroll() {
      var limit = clearEl ? clearEl.offsetTop + clearEl.offsetHeight - 90 : 30;
      var s = solid || window.scrollY > limit;
      if (s !== lastSolid) { hdr.classList.toggle("solid", s); lastSolid = s; }
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    /* mega menús */
    var openId = null, closeT = null;
    function setMega(id) {
      document.querySelectorAll("[data-mega]").forEach(function (b) { b.setAttribute("aria-expanded", b.getAttribute("data-mega") === id ? "true" : "false"); });
      document.querySelectorAll(".mega").forEach(function (m) { m.classList.toggle("open", m.id === id); });
      openId = id;
      if (id) { hdr.classList.add("solid"); lastSolid = true; } else { lastSolid = null; onScroll(); }
    }
    document.querySelectorAll("[data-mega]").forEach(function (b) {
      var id = b.getAttribute("data-mega");
      b.addEventListener("click", function () { setMega(openId === id ? null : id); });
      b.addEventListener("mouseenter", function () { if (matchMedia("(hover:hover)").matches) { clearTimeout(closeT); setMega(id); } });
      b.addEventListener("mouseleave", function () { closeT = setTimeout(function () { setMega(null); }, 220); });
    });
    document.querySelectorAll(".mega").forEach(function (m) {
      m.addEventListener("mouseenter", function () { clearTimeout(closeT); });
      m.addEventListener("mouseleave", function () { closeT = setTimeout(function () { setMega(null); }, 220); });
      m.addEventListener("click", function (e) { if (e.target.closest("a")) setMega(null); });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setMega(null); closeDrawer(); closeModal(); } });
    document.addEventListener("click", function (e) { if (openId && !e.target.closest(".mega,[data-mega]")) setMega(null); });

    /* menú móvil */
    var burger = document.querySelector(".burger"), drawer = document.getElementById("drawer");
    function closeDrawer() { if (!drawer) return; drawer.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); lastSolid = null; onScroll(); }
    burger.addEventListener("click", function () {
      var o = !drawer.classList.contains("open");
      drawer.classList.toggle("open", o); burger.setAttribute("aria-expanded", o ? "true" : "false"); document.body.classList.toggle("menu-open", o);
      if (o) hdr.classList.add("solid");
    });
    drawer.addEventListener("click", function (e) { if (e.target.closest("a")) closeDrawer(); });

    /* modal de cotización */
    var mdl = document.getElementById("quote"), lastFocus = null;
    function openModal(id) {
      var a = id ? byId(id) : null;
      var sel = mdl.querySelector("select[name=modelo]");
      sel.value = a ? a.id : "";
      document.getElementById("q-sub").innerHTML = a ? "Quiero cotizar el <b>" + esc(a.marca + " " + a.modelo + " " + a.version) + "</b>. Te enviamos la proforma con el precio real del momento." : "Te enviamos una cotización y proforma con el precio real del momento.";
      document.getElementById("q-vis").innerHTML = a ? carSVG(a.tipo, a.color) + '<div class="mv-name">' + esc(a.marca + " " + a.modelo) + '</div><div class="mv-price">' + esc(a.version) + " · referencial " + money(a.precio) + "</div>" : carSVG("suv", "#c9cfd3") + '<div class="mv-name">' + AUTOS.length + ' modelos eléctricos e híbridos</div><div class="mv-price">Comprados en origen, entregados en Bolivia</div>';
      mdl.querySelector(".form").classList.remove("sent");
      mdl.hidden = false; lastFocus = document.activeElement;
      requestAnimationFrame(function () { mdl.classList.add("open"); });
      document.body.classList.add("menu-open");
      setTimeout(function () { var f = mdl.querySelector("input[name=nombre]"); if (f) f.focus(); }, 60);
    }
    function closeModal() {
      if (!mdl || mdl.hidden) return;
      mdl.classList.remove("open"); document.body.classList.remove("menu-open");
      setTimeout(function () { mdl.hidden = true; }, 300);
      if (lastFocus) lastFocus.focus();
    }
    window.openQuote = openModal;
    document.addEventListener("click", function (e) {
      var q = e.target.closest("[data-quote]");
      if (q) { e.preventDefault(); closeDrawer(); openModal(q.getAttribute("data-quote")); return; }
      if (e.target.closest("[data-close]")) closeModal();
    });
    mdl.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = mdl.querySelectorAll("button,input,select,textarea,a[href]"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    /* formularios a WhatsApp */
    document.addEventListener("submit", function (e) {
      var f = e.target.closest("[data-wa-form]"); if (!f) return;
      e.preventDefault();
      var nombre = f.nombre.value.trim();
      if (!nombre) { f.nombre.classList.add("err"); f.nombre.focus(); return; }
      f.nombre.classList.remove("err");
      var a = byId(f.modelo.value);
      var modelo = a ? a.marca + " " + a.modelo + " " + a.version + " (referencial " + money(a.precio) + ")" : (f.modelo.value === "otro" ? "Otro modelo, que no está en el catálogo" : "Todavía no sé, quiero asesoría");
      var txt = "Hola E-Cars, soy " + nombre + " de " + f.ciudad.value + ".\nQuiero una cotización para: " + modelo + "." + (f.mensaje.value.trim() ? "\n" + f.mensaje.value.trim() : "");
      var url = waLink(txt);
      window.open(url, "_blank", "noopener");
      var ok = f.querySelector(".form__ok");
      ok.innerHTML = "Listo, " + esc(nombre) + ". Abrimos WhatsApp con tu mensaje: solo toca enviar. Si no se abrió, <a href=\"" + url + "\" target=\"_blank\" rel=\"noopener\">toca aquí</a>.";
      f.classList.add("sent");
    });

    /* entradas */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; el.classList.add("in"); io.unobserve(el);
        if (el.classList.contains("stagger")) setTimeout(function () { el.classList.add("done"); }, 1500);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    window.observeReveal = function (root) { (root || document).querySelectorAll(".reveal:not(.in),.stagger:not(.in)").forEach(function (el) { io.observe(el); }); };
    window.observeReveal();

    /* carruseles */
    document.querySelectorAll("[data-rail]").forEach(function (nav) {
      var rail = document.getElementById(nav.getAttribute("data-rail"));
      nav.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () { rail.scrollBy({ left: (b.hasAttribute("data-prev") ? -1 : 1) * rail.clientWidth * 0.9, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
      });
    });

    /* pausa en pestaña oculta */
    document.addEventListener("visibilitychange", function () { document.body.classList.toggle("paused", document.hidden); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
