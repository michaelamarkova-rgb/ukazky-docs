---
title: Diagramy a matematika
description: Diagramy jako text v Mermaidu, vzorce v LaTeXu a editovatelné obrázky
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [ukazky, diagramy, mermaid]
created: "2026-12-01"
updated: "2026-12-03"
---

# Diagramy a matematika

Diagramy píšeme jako text v [Mermaidu](https://mermaid.js.org).
Verzují se a diffují stejně jako kód – žádné screenshoty ani soubory `.vsdx`.

> [!TIP]
> Diagram si nejdřív naklikejte a vyzkoušejte na [mermaid.live](https://mermaid.live), pak ho vložte sem.

> [!NOTE]
> Bitbucket diagramy nevykreslí a zobrazí jejich zdroj.
> Ten je ale čitelný i jako text.
> Ve VS Code je vykreslí rozšíření *Markdown Preview Mermaid Support*, na webu dokumentace se vykreslí samy.

> [!TIP]
> Na webu jde každý diagram (i obrázek) zvětšit: klikněte na něj (nebo na **⛶ Zvětšit**),
> kolečkem myši přibližujte, tažením posouvejte, <kbd>Esc</kbd> okno zavře.
> Diagram s mnoha prvky v řadě je přesto čitelnější, když ho otočíte shora dolů (`flowchart TD`)
> nebo rozdělíte na dva menší.

## Obsah

- [Vývojový diagram](#vývojový-diagram)
- [Sekvenční diagram](#sekvenční-diagram)
- [Datový model](#datový-model)
- [Stavový diagram](#stavový-diagram)
- [Časový plán](#časový-plán)
- [Matematika](#matematika)
- [Obrázky, které jdou upravovat](#obrázky-které-jdou-upravovat)

## Vývojový diagram

Procesy a rozhodování.
`LR` znamená zleva doprava, `TD` shora dolů.

````markdown
```mermaid
flowchart LR
    A[Změna v kódu] --> B{Mění chování?}
    B -- Ano --> C[Upravit dokumentaci]
    B -- Ne --> D[Hotovo]
    C --> D
```
````

```mermaid
flowchart LR
    A[Změna v kódu] --> B{Mění chování?}
    B -- Ano --> C[Upravit dokumentaci]
    B -- Ne --> D[Hotovo]
    C --> D
```

## Sekvenční diagram

Komunikace mezi uživatelem a systémy v čase.

```mermaid
sequenceDiagram
    actor U as Uživatel
    participant W as Web
    participant A as API
    participant F as Fronta úloh
    U->>W: Klikne na Export
    W->>A: POST /export
    A->>F: Zařadí export
    A-->>W: 202 Accepted
    W-->>U: Export se připravuje…
    F-->>U: E-mail s odkazem ke stažení
```

## Datový model

Entity a vztahy mezi nimi.
`||--o{` čtěte jako „jeden k žádnému nebo více“.

```mermaid
erDiagram
    direction LR
    PROJEKT ||--o{ TEST : obsahuje
    TEST ||--|{ VARIANTA : má
    VARIANTA }o--o{ ULOHA : používá
    ULOHA ||--o{ DISTRAKTOR : má
```

## Stavový diagram

Životní cyklus záznamu – například workflow úlohy.

```mermaid
stateDiagram-v2
    state "Rozpracovaná" as Rozpracovana
    state "Ke schválení" as KeSchvaleni
    state "Schválená" as Schvalena
    state "Archivovaná" as Archivovana

    [*] --> Rozpracovana
    Rozpracovana --> KeSchvaleni: Odeslat ke schválení
    KeSchvaleni --> Rozpracovana: Vrátit k úpravám
    KeSchvaleni --> Schvalena: Schválit
    Schvalena --> Archivovana: Archivovat
    Archivovana --> [*]
```

> [!TIP]
> U názvů stavů s diakritikou použijte `state "Název" as IdBezDiakritiky`.

## Časový plán

```mermaid
gantt
    title Migrace dokumentace (ukázka)
    dateFormat YYYY-MM-DD
    axisFormat %d. %m.
    section Pilot
        Převod tří stránek     :done,   p1, 2026-01-05, 3d
        Triáž nálezů           :done,   p2, after p1, 21d
    section Plný běh
        První oblast           :active, b1, 2026-02-02, 14d
        Druhá oblast           :        b2, after b1, 10d
        Úklid a archivace      :        b3, after b2, 5d
```

Další typy: `classDiagram`, `timeline`, `mindmap`, `gitGraph`, `journey`, `pie`.
Přehled je v [dokumentaci Mermaidu](https://mermaid.js.org/intro/).

## Matematika

Vzorce se píšou v syntaxi LaTeXu.
Vykreslí je VS Code, GitHub, GitLab i web dokumentace (KaTeX).

```markdown
Průměrné skóre $\bar{x}$ spočítáme jako:

$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

Percentil: $P = \frac{k}{N} \cdot 100$, kde $k$ je počet horších výsledků.
```

Průměrné skóre $\bar{x}$ spočítáme jako:

$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

Percentil: $P = \frac{k}{N} \cdot 100$, kde $k$ je počet horších výsledků.

## Obrázky, které jdou upravovat

Když diagram v Mermaidu nestačí, použijte formát, který je **zároveň obrázek i zdroj**:

| Přípona | Upravíte ve VS Code rozšířením | Zobrazí se jako |
| --- | --- | --- |
| `schema.drawio.svg` | *Draw.io Integration* | Běžný obrázek SVG |
| `schema.excalidraw.svg` | *Excalidraw* | Běžný obrázek SVG |

```markdown
![Architektura exportu](media/architektura-exportu.drawio.svg)
```

Soubor se v dokumentu zobrazí jako obyčejný obrázek a po otevření ve VS Code se dá dál kreslit.
Nejsou potřeba žádné exporty ani zdrojové soubory bokem.
