// Light and dark. The page follows the visitor's system until they press the button.
// Their choice is remembered, unless it matches the system; then the page follows the system again.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme');
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var bar = document.querySelector('meta[name="theme-color"]');

  function isDark() {
    var chosen = root.getAttribute('data-theme');
    return chosen ? chosen === 'dark' : system.matches;
  }
  function show() {
    button.textContent = isDark() ? 'Light mode' : 'Dark mode';
    bar.content = getComputedStyle(root).getPropertyValue('--fog').trim();
  }

  button.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    var sameAsSystem = (next === 'dark') === system.matches;
    if (sameAsSystem) root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', next);
    try {
      if (sameAsSystem) localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch (e) {}
    show();
  });
  if (system.addEventListener) system.addEventListener('change', show);

  button.hidden = false;
  show();
})();
