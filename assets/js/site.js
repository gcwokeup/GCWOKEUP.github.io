(function () {
  var root = document.documentElement;
  var dark = window.matchMedia('(prefers-color-scheme: dark)');

  document.getElementById('year').textContent = new Date().getFullYear();

  /* Light is awake, dark is asleep. The device's setting decides until the
     visitor presses the button. */
  var wake = document.querySelector('.wake');
  var scene = document.querySelector('.scene');
  var dancer = document.querySelector('.dancer');
  var caption = document.querySelector('.move');
  var moves = [['toprock', 'Toprock'], ['freeze', 'Freeze'], ['headspin', 'Headspin']];
  var current = 0;

  function asleep() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches;
  }

  function label() {
    var text = asleep() ? 'Switch to light mode' : 'Switch to dark mode';
    wake.setAttribute('aria-label', text);
    wake.title = text;
  }

  function draw() {
    var night = asleep();
    label();
    if (!scene) return;
    scene.setAttribute('data-move', night ? 'sleep' : moves[current][0]);
    caption.textContent = night ? 'Shh, sleeping' : moves[current][1];
    dancer.setAttribute('aria-label', night ? 'Wake up' : 'Show the next move');
  }

  function toggle() {
    root.dataset.theme = asleep() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    current = 0;
    draw();
  }

  wake.addEventListener('click', toggle);
  if (dancer) {
    dancer.addEventListener('click', function () {
      if (asleep()) { toggle(); return; }
      current = (current + 1) % moves.length;
      draw();
    });
  }
  if (dark.addEventListener) dark.addEventListener('change', draw);

  /* Start lying down, then get up. */
  if (scene) scene.setAttribute('data-move', 'sleep');
  setTimeout(draw, 500);
  label();
})();
