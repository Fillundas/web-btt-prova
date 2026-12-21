// Compara les dates amb el dia d'avui: els torneigs passats surten del calendari i
// apareixen a l'històric, i les inscripcions es tanquen soles, sense tornar a publicar la web.
(function () {
  var avui = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }).format(new Date());
  function tots(sel, arrel) { return Array.prototype.slice.call((arrel || document).querySelectorAll(sel)); }
  tots('[data-llista]').forEach(function (llista) {
    var maxim = Number(llista.dataset.maxim || Infinity), n = 0;
    tots('[data-fins]', llista).forEach(function (el) {
      var futur = !el.dataset.fins || el.dataset.fins >= avui;
      el.hidden = !(futur && n < maxim);
      if (futur) n++;
    });
    tots('[data-buit]', llista).forEach(function (el) { el.hidden = n > 0; });
  });
  tots('[data-passats]').forEach(function (bloc) {
    var n = 0;
    tots('[data-despres]', bloc).forEach(function (el) {
      el.hidden = el.dataset.despres >= avui;
      if (!el.hidden) n++;
    });
    bloc.hidden = n === 0;
  });
  tots('[data-obert-fins]').forEach(function (el) { el.hidden = el.dataset.obertFins < avui; });
  tots('[data-tancat-des]').forEach(function (el) { el.hidden = el.dataset.tancatDes >= avui; });
})();
