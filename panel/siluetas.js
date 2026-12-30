/* Siluetas de auto, copiadas de assets/app.js del sitio de E-Cars */
(function(){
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
})();
