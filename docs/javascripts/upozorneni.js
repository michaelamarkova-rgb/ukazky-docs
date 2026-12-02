// Upozornění ve stylu GitHubu (> [!NOTE], > [!TIP], > [!IMPORTANT], > [!WARNING], > [!CAUTION]).
//
// – Výchozí anglické nadpisy („Note“, „Important“…) nahradí českými. Vlastní nadpisy nechá být.
// – IMPORTANT a CAUTION nemají v Zensicalu vlastní vzhled (vypadaly by jako NOTE).
//   Dostanou proto vzhled vestavěných typů: IMPORTANT fialový (example), CAUTION červený (danger).
//   Ikony všech typů se nastavují v zensical.toml v sekci [project.theme.icon.admonition].

(function () {
  const TYPY = {
    note: { nadpis: "Poznámka" },
    tip: { nadpis: "Tip" },
    important: { nadpis: "Důležité", vzhled: "example" },
    warning: { nadpis: "Varování" },
    caution: { nadpis: "Pozor", vzhled: "danger" },
  };

  function upravUpozorneni() {
    for (const [typ, nastaveni] of Object.entries(TYPY)) {
      for (const blok of document.querySelectorAll(".admonition." + typ + ", details." + typ)) {
        if (blok.dataset.upozorneni) continue;   // už upravené
        blok.dataset.upozorneni = "1";

        if (nastaveni.vzhled) blok.classList.add(nastaveni.vzhled);

        const nadpis = blok.querySelector(":scope > .admonition-title, :scope > summary");
        if (nadpis && nadpis.textContent.trim().toLowerCase() === typ) {
          nadpis.textContent = nastaveni.nadpis;
        }
      }
    }
  }

  // Zensical ohlašuje každou načtenou stránku přes document$
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(upravUpozorneni);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", upravUpozorneni);
  } else {
    upravUpozorneni();
  }
})();
