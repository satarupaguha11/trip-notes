(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var list = document.querySelector('[data-packing]');
  if (!list) return;
  var KEY = 'florida-trip-packing-v1';
  var boxes = list.querySelectorAll('input[type=checkbox]');
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  var count = document.getElementById('pack-count');
  function update() {
    var n = 0;
    boxes.forEach(function (b) { if (b.checked) n++; });
    if (count) count.textContent = n + ' of ' + boxes.length + ' packed';
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  boxes.forEach(function (b) {
    b.checked = !!state[b.id];
    b.addEventListener('change', function () {
      if (b.checked) state[b.id] = true; else delete state[b.id];
      save(); update();
    });
  });
  var reset = document.getElementById('pack-reset');
  if (reset) reset.addEventListener('click', function () {
    state = {};
    boxes.forEach(function (b) { b.checked = false; });
    try { localStorage.removeItem(KEY); } catch (e) {}
    update();
  });
  update();
})();
