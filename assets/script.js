/* ============================================================
   EINSTELLUNGEN – hier die E-Mail-Adresse eintragen,
   an die das Kontaktformular gesendet wird.
   ============================================================ */
var KONTAKT_EMAIL = "kontakt@mf-atlasglobal.com";

/* Zähler-Animation der Kennzahlen (z. B. "+120 verschiffte Container") */
(function () {
  var els = document.querySelectorAll(".count");
  els.forEach(function (el) { el.textContent = el.dataset.prefix + "0" + el.dataset.suffix; });
  var start = performance.now() + 1500, dur = 2800;
  function tick(now) {
    var k = Math.max(0, Math.min(1, (now - start) / dur));
    var e = 1 - Math.pow(1 - k, 3);
    els.forEach(function (el) {
      el.textContent = el.dataset.prefix + Math.round(el.dataset.target * e) + el.dataset.suffix;
    });
    if (k < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* Kontaktformular: öffnet das E-Mail-Programm des Besuchers mit der fertigen Nachricht */
(function () {
  var form = document.getElementById("kontaktformular");
  if (!form) return;
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = form.elements;
    var betreff = "Anfrage über die Website: " + f.anliegen.value;
    var text = "Name: " + f.name.value + "\nE-Mail: " + f.email.value +
      "\nAnliegen: " + f.anliegen.value + "\nZielland: " + f.zielland.value +
      "\n\nNachricht:\n" + f.nachricht.value;
    window.location.href = "mailto:" + KONTAKT_EMAIL + "?subject=" +
      encodeURIComponent(betreff) + "&body=" + encodeURIComponent(text);
  });
})();
