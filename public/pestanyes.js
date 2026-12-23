// Selector Soci / No soci de les tarifes de l'Escola. Sense JavaScript es veuen totes les tarifes.
(function () {
  document.querySelectorAll('[data-tarifes]').forEach(function (arrel) {
    var selector = arrel.querySelector('[data-selector]');
    if (!selector) return;
    var botons = selector.querySelectorAll('[data-tria]');
    function mostra(k) {
      arrel.querySelectorAll('[data-tarifa]').forEach(function (p) { p.hidden = p.dataset.tarifa !== k; });
      botons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tria === k ? 'true' : 'false'); });
    }
    botons.forEach(function (b) { b.addEventListener('click', function () { mostra(b.dataset.tria); }); });
    selector.hidden = false;
    arrel.classList.add('btt-amb-selector');
    mostra('no');
  });
})();
