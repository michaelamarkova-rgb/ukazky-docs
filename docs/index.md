---
title: Ukázková dokumentace
description: Rozcestník ukázek a šablon k workshopu o Markdownu
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [rozcestnik]
created: "2026-12-01"
updated: "2026-12-03"
---

# Ukázková dokumentace

Tahle složka je vzor, jak může vypadat dokumentace v repozitáři.
Obsahuje ukázky všeho, o čem mluví prezentace z workshopu, a šablony, ze kterých můžete rovnou vycházet.

> [!TIP]
> Otevřete libovolný soubor ve VS Code a zapněte náhled vedle textu: <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>V</kbd>.

## Kde co najdete

| Složka / soubor | Co obsahuje |
| --- | --- |
| [Ukázky syntaxe](ukazky/index.md) | Základy, pokročilé funkce, diagramy a matematika |
| [Šablony](sablony/index.md) | Šablony stránek podle typu dokumentu |
| [Rozhodnutí (ADR)](adr/index.md) | Záznamy architektonických rozhodnutí |
| [Jak přispívat](prispivani.md) | Pravidla pro psaní a review dokumentace |
| [Slovník pojmů](slovnik.md) | Jednotné názvosloví |

## Struktura složky

```text
docs/
├── index.md               ← jste tady
├── prispivani.md          ← pravidla psaní
├── slovnik.md             ← pojmy
├── ukazky/                ← ukázky syntaxe
│   └── media/
├── sablony/               ← šablony stránek
├── adr/                   ← rozhodnutí
└── javascripts/           ← skripty pro web dokumentace (matematika)
```

## Jak dokumentaci zobrazit

- **V editoru:** náhled Markdownu ve VS Code.
  Vestavěný náhled umí jen základ – upozornění, diagramy, poznámky pod čarou a seznamy úkolů
  doplní doporučená rozšíření (viz [tabulka v Pokročilých funkcích](ukazky/pokrocile.md#co-vykreslí-vs-code)).
- **Jako web:** stránky staví [Zensical](https://zensical.org) podle `zensical.toml` o úroveň výš a GitHub Actions je po každé změně zveřejní na GitHub Pages.
  Postup najdete v [Jak přispívat](prispivani.md#náhled-jako-web).
- **V Bitbucketu:** uvidíte základní formátování.
  Diagramy a upozornění se zobrazí jako text, ale zůstanou čitelné.
