// ============================================================
// BattMobility B2B — gedrag (bewust klein gehouden)
// Navigatie-toggle, jaartal, en het scan-formulier dat een
// vooringevulde mail opent (tot er een HubSpot-formulier is).
// ============================================================
(function () {
  "use strict";

  // Mobiel menu
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
    });
  }

  // Jaartal in de footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Car Policy Scan-formulier: opent een vooringevulde e-mail.
  // (Bewuste tussenoplossing: geen backend, geen cookies.
  //  Wordt vervangen door een HubSpot-formulier zodra de
  //  tracking-fundering uit het marketingplan staat.)
  var scanForm = document.querySelector("[data-scan-form]");
  if (scanForm) {
    scanForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = scanForm.elements;
      var lines = [
        "Beste BattMobility",
        "",
        "Graag een Car Policy Scan voor ons bedrijf.",
        "",
        "Naam: " + f.naam.value,
        "Bedrijf: " + f.bedrijf.value,
        "Functie: " + f.functie.value,
        "E-mail: " + f.email.value,
        "Telefoon: " + f.telefoon.value,
        "Aantal medewerkers: " + f.medewerkers.value,
        "Aantal wagens: " + f.wagens.value,
        "",
        "Situatie / vraag:",
        f.vraag.value,
      ];
      var mailto =
        "mailto:info@battmobility.be" +
        "?subject=" + encodeURIComponent("Aanvraag Car Policy Scan — " + f.bedrijf.value) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = mailto;
      var confirmation = scanForm.querySelector("[data-scan-confirm]");
      if (confirmation) confirmation.hidden = false;
    });
  }
})();
