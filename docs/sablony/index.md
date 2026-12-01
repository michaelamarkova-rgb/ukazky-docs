---
title: Šablony
description: Šablony stránek podle toho, co čtenář potřebuje
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [sablony]
---

# Šablony

Novou stránku nezačínejte od prázdného souboru.
Zkopírujte šablonu, přejmenujte ji podle [pravidel](../prispivani.md#názvy-souborů) a vyplňte.
Instrukce jsou v komentářích `<!-- … -->` – v náhledu nejsou vidět, po vyplnění je smažte.

## Jakou šablonu vybrat

Typy dokumentů vycházejí z rámce [Diátaxis](https://diataxis.fr):
každý čtenář přichází s jinou otázkou, a proto typy v jedné stránce nemíchejte.

| Čtenář si říká | Typ | Šablona |
| --- | --- | --- |
| „Chci se to naučit.“ | Návod (tutorial) | [navod.md](navod.md) |
| „Potřebuju něco udělat.“ | Postup (how-to) | [postup.md](postup.md) |
| „Potřebuju přesný fakt.“ | Reference | [reference.md](reference.md) |
| „Chci pochopit proč.“ | Vysvětlení | [vysvetleni.md](vysvetleni.md) |

Další šablony:

| Účel | Šablona |
| --- | --- |
| Popis funkce aplikace (business dokumentace) | [funkce.md](funkce.md) |
| Provozní postup pro incidenty a nasazení | [runbook.md](runbook.md) |
| Architektonické rozhodnutí | [adr.md](adr.md) |

```mermaid
flowchart TD
    A{Co čtenář potřebuje?} -->|Naučit se| B[Návod]
    A -->|Udělat úkol| C[Postup]
    A -->|Najít fakt| D[Reference]
    A -->|Pochopit| E[Vysvětlení]
    C -.->|Provoz, incident| F[Runbook]
    D -.->|Funkce aplikace| G[Funkce]
    E -.->|Rozhodnutí| H[ADR]
```
