// Diagramy Mermaid, které jdou zvětšit.
//
// Bloky ```mermaid se v zensical.toml převádějí na <pre class="mermaid-zoom">.
// Tento skript je vykreslí knihovnou Mermaid a ke každému přidá tlačítko „Zvětšit“:
// diagram se otevře přes celou obrazovku, kolečkem myši se přibližuje, tažením posouvá.
// Potřebuje knihovny mermaid a svg-pan-zoom (načítají se v zensical.toml před tímto souborem).

(function () {
  let poradi = 0;

  function motiv() {
    const schema = document.body && document.body.getAttribute("data-md-color-scheme");
    return schema === "slate" ? "dark" : "default";
  }

  async function vykresli() {
    const bloky = document.querySelectorAll("pre.mermaid-zoom");
    if (!bloky.length || !window.mermaid) return;

    mermaid.initialize({ startOnLoad: false, theme: motiv(), securityLevel: "strict" });

    for (const pre of bloky) {
      const zdroj = pre.textContent;
      const obal = document.createElement("figure");
      obal.className = "diagram";
      try {
        const { svg } = await mermaid.render("diagram-" + ++poradi, zdroj);
        obal.innerHTML = '<div class="diagram__obsah" title="Kliknutím zvětšíte">' + svg + "</div>";
      } catch (chyba) {
        // Chybný diagram: necháme zdrojový text, ať je vidět, co je špatně
        console.error("Mermaid:", chyba);
        continue;
      }
      const tlacitko = document.createElement("button");
      tlacitko.type = "button";
      tlacitko.className = "diagram__zvetsit";
      tlacitko.textContent = "⛶ Zvětšit";
      obal.appendChild(tlacitko);

      const otevri = () => otevriNaCelouObrazovku(obal.querySelector("svg"));
      tlacitko.addEventListener("click", otevri);
      obal.querySelector(".diagram__obsah").addEventListener("click", otevri);

      pre.replaceWith(obal);
    }
  }

  function otevriNaCelouObrazovku(svg) {
    const dialog = document.createElement("dialog");
    dialog.className = "diagram-dialog";
    dialog.innerHTML =
      '<div class="diagram-dialog__lista">' +
      "<span>Kolečko myši: přiblížit · tažení: posun · Esc: zavřít</span>" +
      '<button type="button" data-akce="puvodni">Původní velikost</button>' +
      '<button type="button" data-akce="zavrit" aria-label="Zavřít">✕</button>' +
      "</div>" +
      '<div class="diagram-dialog__plocha"></div>';

    const kopie = svg.cloneNode(true);
    kopie.removeAttribute("style");
    kopie.setAttribute("width", "100%");
    kopie.setAttribute("height", "100%");
    dialog.querySelector(".diagram-dialog__plocha").appendChild(kopie);
    document.body.appendChild(dialog);
    dialog.showModal();

    const zoom = window.svgPanZoom
      ? svgPanZoom(kopie, { zoomScaleSensitivity: 0.3, minZoom: 0.5, maxZoom: 20, fit: true, center: true })
      : null;

    dialog.querySelector('[data-akce="zavrit"]').addEventListener("click", () => dialog.close());
    dialog.querySelector('[data-akce="puvodni"]').addEventListener("click", () => {
      if (zoom) { zoom.resetZoom(); zoom.fit(); zoom.center(); }
    });
    // Klik mimo okno (na ztmavené pozadí) ho zavře
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { if (zoom) zoom.destroy(); dialog.remove(); });
  }

  // Zensical (stejně jako Material for MkDocs) ohlašuje každou načtenou stránku přes document$
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(vykresli);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", vykresli);
  } else {
    vykresli();
  }
})();
