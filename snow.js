
/* Снегопад для komplektip.ru — лёгкий, без зависимостей.
   Подключение перед </body>:
   <script src="snow.js" defer></script> */
(function () {
  // уважаем настройку «уменьшить движение» и не мешаем на мобильных в горизонтальной прокрутке
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.createElement('canvas');
  canvas.id = 'snow-canvas';
  var s = canvas.style;
  s.position = 'fixed';
  s.inset = '0';
  s.width = '100%';
  s.height = '100%';
  s.pointerEvents = 'none';      // не мешает кликам и скроллу
  s.zIndex = '9999';             // поверх всего
  document.body.appendChild(canvas);

  var ctx = canvas.getContext('2d');
  var w, h, flakes = [], raf;

  // количество снежинок — от площади экрана, с потолком
  function count() {
    var n = Math.round(w * h / 14000);
    return Math.min(Math.max(n, 60), 180);
  }

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    flakes = [];
    for (var i = 0; i < count(); i++) {
      flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 2.4,          // радиус снежинки
        speed: 0.3 + Math.random() * 1.1,      // скорость падения
        sway: Math.random() * 2 * Math.PI,     // фаза покачивания
        swaySpeed: 0.002 + Math.random() * 0.006,
        amp: 10 + Math.random() * 30,          // амплитуда покачивания
        alpha: 0.25 + Math.random() * 0.6      // прозрачность
      });
    }
  }

  // лёгкий ветер, чуть меняется со временем
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    var wind = Math.sin(t * 0.0002) * 0.4;
    ctx.fillStyle = '#ffffff';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed;
      f.sway += f.swaySpeed * 16;
      f.x += Math.sin(f.sway) * 0.3 + wind;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      if (f.x > w + 5) f.x = -5;
      if (f.x < -5) f.x = w + 5;
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  }

  // останавливаем анимацию, когда вкладка неактивна — экономим батарею
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { cancelAnimationFrame(raf); }
    else { raf = requestAnimationFrame(draw); }
  });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(resize, 150);
  });

  resize();
  raf = requestAnimationFrame(draw);
})();
