/* =========================================================
   Figura de previsão de receita (canvas, sem bibliotecas).
   Dados: PORTFOLIO.forecastDemo em data/content.js.
   Modelo ilustrativo: tendência linear + sazonalidade dos resíduos,
   com intervalo de 80% que se alarga com o horizonte.
   ========================================================= */
(function () {
  'use strict';

  var cfg = null;

  function synthetic() {
    var actual = [];
    for (var i = 0; i < 18; i++) actual.push(Math.round(100 + i * 2.4 + Math.sin((i / 12) * Math.PI * 2) * 8));
    return { actual: actual, horizon: 6 };
  }

  function forecast(actual, h) {
    var n = actual.length, sx = 0, sy = 0, sxy = 0, sxx = 0;
    for (var i = 0; i < n; i++) { sx += i; sy += actual[i]; sxy += i * actual[i]; sxx += i * i; }
    var b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
    var resid = actual.map(function (y, i) { return y - (a + b * i); });
    var sd = Math.sqrt(resid.reduce(function (s, r) { return s + r * r; }, 0) / Math.max(1, n - 2));
    var out = [];
    for (var k = 1; k <= h; k++) {
      var t = n - 1 + k;
      var seas = n >= 12 ? (resid[t - 12] || 0) : 0;
      var yhat = a + b * t + seas * 0.8;
      var w = 1.28 * sd * Math.sqrt(1 + k / n) * (1 + k * 0.08);
      out.push({ y: yhat, lo: yhat - w, hi: yhat + w });
    }
    return out;
  }

  function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

  function draw(data) {
    if (data) cfg = data;
    if (!cfg) cfg = synthetic();
    var canvas = document.getElementById('forecast-chart');
    if (!canvas) return;

    var actual = cfg.actual && cfg.actual.length > 3 ? cfg.actual : synthetic().actual;
    var h = cfg.horizon || 6;
    var fc = forecast(actual, h);

    var dpr = window.devicePixelRatio || 1;
    var cssW = canvas.clientWidth || 520, cssH = Math.round(cssW * 0.58);
    // A altura em CSS segue a proporção dos atributos (height: auto), então o desenho nunca fica distorcido
    canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    var cA = cssVar('--chart-actual'), cF = cssVar('--chart-forecast'), cRule = cssVar('--rule'), cTxt = cssVar('--muted');
    var font = cssVar('--sans') || 'sans-serif';
    var pad = { l: 36, r: 8, t: 22, b: 24 };
    var W = cssW - pad.l - pad.r, H = cssH - pad.t - pad.b;
    var total = actual.length + h;

    var all = actual.concat(fc.map(function (f) { return f.hi; }), fc.map(function (f) { return f.lo; }));
    var min = Math.min.apply(null, all), max = Math.max.apply(null, all);
    var span = max - min || 1; min -= span * 0.08; max += span * 0.08;

    function X(i) { return pad.l + (i / (total - 1)) * W; }
    function Y(v) { return pad.t + (1 - (v - min) / (max - min)) * H; }

    // Unidade
    ctx.font = '11px ' + font; ctx.fillStyle = cTxt; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    if (cfg.unit) ctx.fillText(cfg.unit, 0, 0);

    // Grade horizontal discreta
    ctx.strokeStyle = cRule; ctx.lineWidth = 1;
    for (var g = 0; g <= 3; g++) {
      var v = min + (g / 3) * (max - min), yy = Math.round(Y(v)) + 0.5;
      ctx.beginPath(); ctx.moveTo(pad.l, yy); ctx.lineTo(pad.l + W, yy); ctx.stroke();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(Math.round(v), pad.l - 8, yy);
    }

    // Eixo X
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    var labels = cfg.labels, step = Math.ceil(total / 6);
    for (var i = 0; i < total; i += step) {
      ctx.fillText(labels && labels[i] ? labels[i] : String(i + 1), X(i), pad.t + H + 8);
    }

    // Divisor realizado | projeção
    var nowI = actual.length - 1, xNow = Math.round(X(nowI)) + 0.5;
    ctx.strokeStyle = cTxt; ctx.setLineDash([2, 3]);
    ctx.beginPath(); ctx.moveTo(xNow, pad.t - 10); ctx.lineTo(xNow, pad.t + H); ctx.stroke(); ctx.setLineDash([]);
    ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('projeção →', xNow + 6, pad.t - 4);

    // Intervalo de confiança
    ctx.beginPath();
    ctx.moveTo(X(nowI), Y(actual[nowI]));
    fc.forEach(function (f, k) { ctx.lineTo(X(nowI + 1 + k), Y(f.hi)); });
    for (var k = fc.length - 1; k >= 0; k--) ctx.lineTo(X(nowI + 1 + k), Y(fc[k].lo));
    ctx.closePath();
    ctx.globalAlpha = 0.14; ctx.fillStyle = cF; ctx.fill(); ctx.globalAlpha = 1;

    // Realizado
    ctx.lineWidth = 1.75; ctx.lineJoin = 'round'; ctx.strokeStyle = cA;
    ctx.beginPath(); ctx.moveTo(X(0), Y(actual[0]));
    for (var j = 1; j < actual.length; j++) ctx.lineTo(X(j), Y(actual[j]));
    ctx.stroke();

    // Projeção
    ctx.strokeStyle = cF; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(X(nowI), Y(actual[nowI]));
    fc.forEach(function (f, k) { ctx.lineTo(X(nowI + 1 + k), Y(f.y)); });
    ctx.stroke(); ctx.setLineDash([]);

    // Rótulo do último ponto projetado
    var last = fc[fc.length - 1];
    ctx.fillStyle = cF; ctx.beginPath(); ctx.arc(X(total - 1), Y(last.y), 3, 0, Math.PI * 2); ctx.fill();
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillStyle = cF;
    ctx.fillText(String(Math.round(last.y)), X(total - 1) - 6, Y(last.y) - 4);
  }

  window.drawForecast = draw;
  // Redesenha quando a LARGURA do gráfico muda — inclusive quando as fontes da web
  // terminam de carregar e o layout se reacomoda, não só quando a janela é redimensionada.
  var t, lastW = 0;
  function schedule() { clearTimeout(t); t = setTimeout(function () { draw(); }, 100); }
  var cv = document.getElementById('forecast-chart');
  if (cv && 'ResizeObserver' in window) {
    new ResizeObserver(function (entries) {
      var w = Math.round(entries[0].contentRect.width);
      if (w && w !== lastW) { lastW = w; schedule(); }
    }).observe(cv);
  } else {
    window.addEventListener('resize', schedule);
  }
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { draw(); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { draw(); });
})();
