---
title: Pokročilé funkce Markdownu
description: Seznamy úkolů, poznámky pod čarou, rozbalovací sekce, upozornění, kotvy a HTML
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [ukazky, syntaxe]
created: "2026-12-01"
updated: "2026-12-03"
---

# Pokročilé funkce Markdownu

Funkce, které znáte z Confluence a v Markdownu je možná nečekáte.
Většina pochází z GitHub Flavored Markdown (GFM) a podporuje je web dokumentace.

## Co vykreslí VS Code

Vestavěný náhled ve VS Code umí jen část funkcí.
Zbytek doplní rozšíření – VS Code je nabídne sám, protože jsou v `.vscode/extensions.json`
(nebo je najdete v panelu Extensions filtrem `@recommended`).

| Funkce | Vestavěný náhled | Rozšíření |
| --- | :---: | --- |
| Upozornění `> [!NOTE]` | ❌ – jen citace | *Markdown Preview for GitHub Alerts* |
| Poznámky pod čarou | ❌ | *Markdown Footnotes* |
| Seznamy úkolů | ❌ | *Markdown Checkboxes* |
| Diagramy Mermaid | ❌ | *Markdown Preview Mermaid Support* |
| Matematika | ✅ | – |
| `<details>`, `<kbd>`, tabulky | ✅ | – |

## Obsah

- [Pokročilé funkce Markdownu](#pokročilé-funkce-markdownu)
    - [Co vykreslí VS Code](#co-vykreslí-vs-code)
    - [Obsah](#obsah)
    - [Seznamy úkolů](#seznamy-úkolů)
    - [Poznámky pod čarou](#poznámky-pod-čarou)
    - [Rozbalovací sekce](#rozbalovací-sekce)
    - [Upozornění](#upozornění)
    - [Kotvy a obsah stránky](#kotvy-a-obsah-stránky)
    - [HTML s mírou](#html-s-mírou)
    - [Emoji](#emoji)
    - [Komentáře, které se nezobrazí](#komentáře-které-se-nezobrazí)

## Seznamy úkolů

```markdown
- [x] Migrace databáze
- [x] Aktualizovat konfiguraci
- [ ] Ověřit na stagingu
- [ ] Oznámit uživatelům
```

- [x] Migrace databáze
- [x] Aktualizovat konfiguraci
- [ ] Ověřit na stagingu
- [ ] Oznámit uživatelům

Hodí se do checklistů v runboocích a do popisu pull requestu.

## Poznámky pod čarouu

```markdown
Export běží asynchronně[^fronta] a výsledek přijde e-mailem[^email].

[^fronta]: Zpracovává ho fronta úloh na pozadí.
[^email]: Jen pokud má uživatel vyplněný e-mail v profilu.
```

Export běží asynchronně[^fronta] a výsledek přijde e-mailem[^email].

[^fronta]: Zpracovává ho fronta úloh na pozadí.
[^email]: Jen pokud má uživatel vyplněný e-mail v profilu.

Poznámky se vždy vykreslí na konci stránky, ať je v souboru napíšete kamkoli.

## Rozbalovací sekce

Náhrada makra **Expand** z Confluence.

````markdown
<details markdown="1">
<summary>Ukázka celé odpovědi API</summary>

```json
{
  "id": 42,
  "stav": "Schváleno",
  "varianty": [1, 2, 3]
}
```

</details>
````

<details markdown="1">
<summary>Ukázka celé odpovědi API</summary>

```json
{
  "id": 42,
  "stav": "Schváleno",
  "varianty": [1, 2, 3]
}
```

</details>

> [!IMPORTANT]
> Za řádkem `<summary>` musí být **prázdný řádek**, jinak se obsah nevykreslí jako Markdown.
> Atribut `markdown="1"` potřebuje Python-Markdown (web dokumentace) – bez něj by obsah nechal jako syrový text.
> Ostatní nástroje ho ignorují, takže nevadí.

## Upozornění

Náhrada panelů Info, Note a Warning z Confluence.
Pět typů, každý má svůj význam:

```markdown
> [!NOTE]
> Užitečná informace, kterou by čtenář měl znát, i když text jen přelétne.

> [!TIP]
> Rada, jak něco udělat lépe nebo snadněji.

> [!IMPORTANT]
> Klíčová informace, bez které čtenář cíle nedosáhne.

> [!WARNING]
> Vyžaduje okamžitou pozornost, aby nevznikl problém.

> [!CAUTION]
> Varování před riziky nebo nevratnými důsledky akce.
```

> [!NOTE]
> Užitečná informace, kterou by čtenář měl znát, i když text jen přelétne.

> [!TIP]
> Rada, jak něco udělat lépe nebo snadněji.

> [!IMPORTANT]
> Klíčová informace, bez které čtenář cíle nedosáhne.

> [!WARNING]
> Vyžaduje okamžitou pozornost, aby nevznikl problém.

> [!CAUTION]
> Varování před riziky nebo nevratnými důsledky akce.

Kde se upozornění nevykreslí (např. Bitbucket), zobrazí se jako obyčejná citace s textem `[!NOTE]` – pořád čitelné.
Na webu dokumentace je zapíná rozšíření `pymdownx.quotes` (volba `callouts`) v `zensical.toml`.
Zensical sám nastyluje jen NOTE, TIP a WARNING – české nadpisy a vzhled pro IMPORTANT (fialový) a CAUTION (červený) doplňuje skript `docs/javascripts/upozorneni.js`.

## Kotvy a obsah stránky

Každý nadpis dostane kotvu, na kterou jde odkázat.
Obsah na začátku téhle stránky je obyčejný seznam odkazů na kotvy:

```markdown
- [Seznamy úkolů](#seznamy-úkolů)
- [HTML s mírou](#html-s-mírou)
```

Jak kotva vznikne:

| Nadpis | Kotva |
| --- | --- |
| `## Seznamy úkolů` | `#seznamy-úkolů` |
| `## HTML s mírou` | `#html-s-mírou` |
| `## Komentáře, které se nezobrazí` | `#komentáře-které-se-nezobrazí` |

> [!WARNING]
> S diakritikou v kotvách zachází každý nástroj trochu jinak.
> Web dokumentace je v `zensical.toml` nastavený tak, aby diakritiku zachoval stejně jako GitHub a VS Code.
> Odkazy na kotvy přesto ověřte ve výsledném webu.

Obsah stránky nemusíte psát ručně:
web dokumentace ho zobrazí v postranním panelu a ve VS Code ho vloží rozšíření *Markdown All in One* (příkaz *Create Table of Contents*).

## HTML s mírou

Pár HTML značek Markdown rozumně doplní:

```markdown
Zkopírujte <kbd>Ctrl</kbd>+<kbd>C</kbd>, vložte <kbd>Ctrl</kbd>+<kbd>V</kbd>.

Vzorec vody je H<sub>2</sub>O, kilo je 10<sup>3</sup>.

<img src="media/docs-as-code.svg" alt="Schéma procesu docs-as-code" width="400">

První řádek<br>druhý řádek v buňce tabulky
```

Zkopírujte <kbd>Ctrl</kbd>+<kbd>C</kbd>, vložte <kbd>Ctrl</kbd>+<kbd>V</kbd>.

Vzorec vody je H<sub>2</sub>O, kilo je 10<sup>3</sup>.

<img src="media/docs-as-code.svg" alt="Schéma procesu docs-as-code" width="400">

| ✅ V pořádku | ❌ Raději ne |
| --- | --- |
| `<kbd>`, `<sub>`, `<sup>` | Barvy, písma, vlastní CSS |
| `<br>` v buňce tabulky | Rozvržení stránky pomocí `<div>` |
| `<details>`, `<summary>` | `<script>` – většina platforem ho odstraní |
| `<img width="…">` pro velikost obrázku | `<table>` místo tabulky v Markdownu |

Povolené značky jsou vyjmenované v `.markdownlint.jsonc` – ostatní linter nahlásí.

## Emoji

Emoji vložte přímo jako znak (✅ ❌ ⚠️ 💡) – zobrazí se všude.
Zkratky typu `:rocket:` fungují jen na některých platformách.

Hodí se do tabulek jako rychlý vizuální stav, v textu s nimi šetřete.

## Komentáře, které se nezobrazí

```markdown
<!-- TODO: doplnit příklad konfigurace -->
```

<!-- TODO: doplnit příklad konfigurace -->

Komentář je vidět jen ve zdroji.
Šablony v této dokumentaci ho používají pro instrukce, které se po vyplnění smažou.
