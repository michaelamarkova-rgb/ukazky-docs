---
title: Slovník pojmů
description: Jednotné názvosloví dokumentace – jeden pojem, jedno slovo
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [slovnik]
---

# Slovník pojmů

Jeden pojem = jedno slovo.
Když pojem v dokumentaci použijete poprvé, odkažte sem: `[varianta](../slovnik.md#varianta)`.

> [!TIP]
> Každý pojem má vlastní nadpis, takže na něj jde odkázat přímo.
> Pojmy řaďte abecedně.

## ADR

*Architecture Decision Record* – krátký záznam jednoho architektonického rozhodnutí: kontext, rozhodnutí a důsledky.
Viz [rozhodnutí](adr/index.md).

## CommonMark

Přesná specifikace základní syntaxe Markdownu z roku 2014.
Staví na ní většina dnešních nástrojů.

## Docs-as-code

Přístup, kdy se dokumentace píše, verzuje, reviewuje a publikuje stejně jako kód.

## Front matter

Blok YAML na začátku souboru s metadaty stránky (`title`, `owner`, `last_reviewed`…).
Viz [Jak přispívat](prispivani.md#metadata-front-matter).

## GFM

*GitHub Flavored Markdown* – rozšíření CommonMarku o tabulky, seznamy úkolů, přeškrtnutí a automatické odkazy.

## Kotva

Adresa konkrétního nadpisu ve stránce, např. `#kotva`.
Vznikne automaticky z textu nadpisu.

## Mermaid

Jazyk pro zápis diagramů textem.
Viz [Diagramy a matematika](ukazky/diagramy-a-matematika.md).

## Statický generátor

Nástroj, který z Markdownu vyrobí web z obyčejných souborů HTML (MkDocs, Zensical, Docusaurus…).

## Upozornění

Zvýrazněný blok typu `> [!NOTE]` nebo `> [!WARNING]`.
Anglicky *alert* nebo *callout*, v Confluence *panel*.

## Varianta

Ukázkový doménový pojem: konkrétní podoba testu, která se skládá z úloh.
Doménové pojmy patří do slovníku stejně jako technické.
