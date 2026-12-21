// Menú de móvil: abre y cierra la lista de páginas con el botón de tres rayas
(function () {
  var capcalera = document.querySelector('.btt-capcalera');
  var boto = capcalera && capcalera.querySelector('.btt-boto-menu');
  if (!boto) return;
  function posa(obert) {
    capcalera.classList.toggle('btt-menu-obert', obert);
    boto.setAttribute('aria-expanded', obert ? 'true' : 'false');
  }
  boto.addEventListener('click', function () {
    posa(!capcalera.classList.contains('btt-menu-obert'));
  });
  // La tecla Esc cierra el menú y devuelve el foco al botón
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && capcalera.classList.contains('btt-menu-obert')) {
      posa(false);
      boto.focus();
    }
  });
})();
