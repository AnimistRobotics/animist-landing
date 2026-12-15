// Light and dark. The page follows the visitor's system setting, including macOS switching at sunset.
// The button overrides it, and that choice is remembered until the system next changes.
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
      if (sameAsSystem) localStorage.removeItem('theme-choice');
      else localStorage.setItem('theme-choice', next);
    } catch (e) {}
    show();
  });
  if (system.addEventListener) system.addEventListener('change', function () {
    root.removeAttribute('data-theme');
    try { localStorage.removeItem('theme-choice'); } catch (e) {}
    show();
  });

  button.hidden = false;
  show();
})();
