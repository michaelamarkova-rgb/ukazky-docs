---
title: Název funkce
description: Jedna věta – co funkce dělá a pro koho
owner: tym-xyz
last_reviewed: RRRR-MM-DD
tags: [oblast-aplikace]
---

<!--
Šablona pro popis funkce aplikace (business dokumentace).
Vychází ze šablony, která se osvědčila při migraci dokumentace z Confluence.
Uložte do složky podle oblasti aplikace, např. docs/ulohy/klonovani.md.
-->

# Název funkce

> Zdroj: Jira PROJ-XXXX, PROJ-YYYY · Ověřeno proti kódu: RRRR-MM-DD

## Účel a proč

<!--
K čemu funkce slouží a proč je navržená právě takto.
Zachyťte rozhodnutí, která z kódu nevyčtete:
business důvod, kompromis, rozdíl oproti dřívějšímu chování.
-->

## Kde funkci najdu

<!-- Stránka, tlačítko nebo dialog, kde uživatel funkci spouští. -->

Na detailu úlohy v menu **Akce** → **Název akce**.

## Chování

<!--
Pravidla jako ověřitelná tvrzení – jedno pravidlo = jedna odrážka.
Složitější tok popište diagramem.
-->

- …
- …

```mermaid
flowchart LR
    A[Uživatel spustí akci] --> B{Má oprávnění?}
    B -- Ano --> C[Akce proběhne]
    B -- Ne --> D[Tlačítko je skryté]
```

## Práva

<!-- Kdo funkci vidí a kdo ji smí spustit (role, stav záznamu, kategorie). -->

| Role | Vidí | Smí spustit | Poznámka |
| --- | :---: | :---: | --- |
| Autor | ✅ | ✅ | jen ve stavu Rozpracovaná |
| Garant | ✅ | ✅ | |
| Čtenář | ✅ | ❌ | |

## Otevřené otázky

<!-- Nesrovnalosti se specifikací nebo kódem, které čekají na rozhodnutí. Po vyřešení smažte. -->

- [ ] …

## Známé chyby

<!-- Potvrzené odchylky aplikace od popsaného chování. Každá s Jira klíčem, po opravě smažte. -->

> [!WARNING]
> PROJ-XXXX – stručný popis chyby a jak se projevuje.
