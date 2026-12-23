// Converteix cada grup de taules en pestanyes. Sense JavaScript, les taules es veuen totes.
(function () {
  document.querySelectorAll('[data-pestanyes]').forEach(function (grup, g) {
    var panells = grup.querySelectorAll('[data-pestanya]');
    if (panells.length < 2) return;
    var botons = document.createElement('div');
    botons.className = 'btt-pestanyes-botons';
    botons.setAttribute('role', 'tablist');
    panells.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'pest-' + g + '-' + i;
      b.textContent = p.dataset.pestanya;
      b.setAttribute('role', 'tab');
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', b.id);
      b.addEventListener('click', function () { mostra(i); });
      botons.appendChild(b);
    });
    function mostra(n) {
      panells.forEach(function (p, i) { p.hidden = i !== n; });
      botons.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-selected', i === n ? 'true' : 'false'); });
    }
    grup.insertBefore(botons, grup.firstChild);
    grup.classList.add('btt-amb-botons');
    mostra(0);
  });
})();
