// Zvětšování diagramů Mermaid a obrázků na webu dokumentace.
//
// – Bloky ```mermaid se v zensical.toml převádějí na <pre class="mermaid-zoom">.
//   Skript je vykreslí knihovnou Mermaid a přidá k nim tlačítko „Zvětšit“.
// – Obrázky v obsahu stránky jdou zvětšit kliknutím.
// Zvětšený diagram nebo obrázek se otevře přes celou obrazovku:
// kolečkem myši se přibližuje, tažením posouvá, Esc okno zavře.
// Potřebuje knihovny mermaid a svg-pan-zoom (načítají se v zensical.toml před tímto souborem).

(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";
  let poradi = 0;

  // ---------- Diagramy Mermaid ----------

  // Světlý / tmavý režim webu (atribut data-md-color-scheme: "default" nebo "slate")
  function motiv() {
    const prvek = document.querySelector("[data-md-color-scheme]");
    const schema = prvek && prvek.getAttribute("data-md-color-scheme");
    return schema === "slate" ? "dark" : "default";
  }

  // prekreslit = true: znovu vykreslí i hotové diagramy (po přepnutí světlý ↔ tmavý režim)
  async function vykresliDiagramy(prekreslit) {
    const bloky = [...document.querySelectorAll("pre.mermaid-zoom")];
    if (prekreslit) bloky.push(...document.querySelectorAll("figure.diagram"));
    if (!bloky.length || !window.mermaid) return;

    mermaid.initialize({ startOnLoad: false, theme: motiv(), securityLevel: "strict" });

    for (const blok of bloky) {
      // Zdroj diagramu: text v <pre>, u hotového diagramu uložený v data-zdroj
      const zdroj = blok.matches("pre") ? blok.textContent : blok.dataset.zdroj;
      const obal = document.createElement("figure");
      obal.className = "diagram";
      obal.dataset.zdroj = zdroj;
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

      const otevri = () => {
        const kopie = obal.querySelector("svg").cloneNode(true);
        kopie.removeAttribute("style");
        otevriNaCelouObrazovku(kopie, { puvodniVelikost: false });
      };
      tlacitko.addEventListener("click", otevri);
      obal.querySelector(".diagram__obsah").addEventListener("click", otevri);

      blok.replaceWith(obal);
    }
  }

  // Po přepnutí světlého / tmavého režimu diagramy překreslit v barvách nového režimu
  let posledniMotiv = null;
  function sledujPrepinaniRezimu() {
    if (posledniMotiv !== null) return;   // sledujeme jen jednou
    posledniMotiv = motiv();
    const sledovani = new MutationObserver(() => {
      const novy = motiv();
      if (novy !== posledniMotiv) {
        posledniMotiv = novy;
        vykresliDiagramy(true);
      }
    });
    for (const prvek of [document.documentElement, document.body]) {
      if (prvek) sledovani.observe(prvek, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
    }
  }

  // ---------- Obrázky ----------

  function pripravObrazky() {
    const obrazky = document.querySelectorAll(".md-content img, article img");
    for (const img of obrazky) {
      if (img.dataset.zvetsovani) continue;            // už připravený
      if (img.closest("a, .diagram")) continue;        // obrázek v odkazu nebo diagram
      if (img.matches(".twemoji, .emojione, [data-bez-zvetseni]")) continue;
      img.dataset.zvetsovani = "1";
      img.classList.add("zvetsitelny");
      img.title = img.title || "Kliknutím zvětšíte";
      img.addEventListener("click", () => {
        // Malé ikony (na stránce pod 48 × 48 px) nezvětšujeme
        if (img.clientWidth < 48 && img.clientHeight < 48) return;
        // SVG je vektor: zvětšení ho nerozmaže a jeho „přirozená“ velikost bývá nespolehlivá,
        // proto použijeme poměr stran ze stránky. Rastrový obrázek (PNG, JPG…) má skutečnou velikost.
        const vektor = /\.svg([?#]|$)/i.test(img.currentSrc || img.src);
        const sirka = vektor ? img.clientWidth : img.naturalWidth || img.clientWidth;
        const vyska = vektor ? img.clientHeight : img.naturalHeight || img.clientHeight;
        otevriNaCelouObrazovku(obrazekJakoSvg(img, sirka, vyska), { puvodniVelikost: !vektor });
      });
    }
  }

  // svg-pan-zoom umí jen SVG – obrázek proto vložíme do SVG jako <image>
  function obrazekJakoSvg(img, sirka, vyska) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + sirka + " " + vyska);
    const obraz = document.createElementNS(SVG_NS, "image");
    obraz.setAttribute("href", img.currentSrc || img.src);
    obraz.setAttribute("width", sirka);
    obraz.setAttribute("height", vyska);
    svg.appendChild(obraz);
    if (img.alt) {
      const popis = document.createElementNS(SVG_NS, "title");
      popis.textContent = img.alt;
      svg.prepend(popis);
    }
    return svg;
  }

  // ---------- Okno přes celou obrazovku ----------

  // puvodniVelikost: malý obrázek nezvětšovat nad skutečnou velikost (byl by rozmazaný)
  function otevriNaCelouObrazovku(svg, { puvodniVelikost }) {
    const dialog = document.createElement("dialog");
    dialog.className = "diagram-dialog";
    dialog.innerHTML =
      '<div class="diagram-dialog__lista">' +
      "<span>Kolečko myši: přiblížit · tažení: posun · Esc: zavřít</span>" +
      '<button type="button" data-akce="puvodni">Původní velikost</button>' +
      '<button type="button" data-akce="zavrit" aria-label="Zavřít">✕</button>' +
      "</div>" +
      '<div class="diagram-dialog__plocha"></div>';

    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    dialog.querySelector(".diagram-dialog__plocha").appendChild(svg);
    document.body.appendChild(dialog);
    dialog.showModal();

    let zoom = null;
    const vychoziPohled = () => {
      if (!zoom) return;
      zoom.resetZoom();
      zoom.fit();
      zoom.center();
      if (puvodniVelikost) {
        const skutecny = zoom.getSizes().realZoom;
        if (skutecny > 1) zoom.zoom(zoom.getZoom() / skutecny);
        zoom.center();
      }
    };
    if (window.svgPanZoom) {
      zoom = svgPanZoom(svg, { zoomScaleSensitivity: 0.3, minZoom: 0.1, maxZoom: 20, fit: true, center: true });
      vychoziPohled();
    }

    dialog.querySelector('[data-akce="zavrit"]').addEventListener("click", () => dialog.close());
    dialog.querySelector('[data-akce="puvodni"]').addEventListener("click", vychoziPohled);
    // Klik mimo okno (na ztmavené pozadí) ho zavře
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { if (zoom) zoom.destroy(); dialog.remove(); });
  }

  // ---------- Spuštění ----------

  function priprav() {
    vykresliDiagramy(false);
    pripravObrazky();
    sledujPrepinaniRezimu();
  }

  // Zensical (stejně jako Material for MkDocs) ohlašuje každou načtenou stránku přes document$
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(priprav);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", priprav);
  } else {
    priprav();
  }
})();
