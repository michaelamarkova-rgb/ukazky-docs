---
title: "0001: Dokumentace v Markdownu v repozitáři"
description: Dokumentaci přesouváme z Confluence do Markdownu vedle kódu
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [adr]
created: "2026-12-01"
updated: "2026-12-03"
---

# 0001: Dokumentace v Markdownu v repozitáři

| | |
| --- | --- |
| **Stav** | Navrženo |
| **Datum** | 2026-11-25 |
| **Rozhodli** | … |
| **Jira** | … |

> [!NOTE]
> Ukázkový ADR vyplněný podle [šablony](../sablony/adr.md).
> Před použitím doplňte, kdo rozhodl, a upravte závěr podle skutečného rozhodnutí.

## Kontext

- Business a technická dokumentace je v Confluence, odděleně od kódu.
- Dokumentace zastarává: kontrola několika stránek proti kódu ukázala, že část tvrzení už neplatí.
- Změny dokumentace neprochází review a nejsou svázané se změnami v kódu.
- AI asistenti, kteří s kódem pracují, dokumentaci v Confluence nevidí.
- Kód je v Bitbucketu, který vykreslí jen základní Markdown.

## Zvažované možnosti

1. **Zůstat v Confluence** – žádná změna procesu, ale problémy výše trvají.
1. **Markdown v repozitáři + generátor webu (MkDocs / Zensical)** – jednoduchá konfigurace, dobré hledání.
1. **Markdown v repozitáři + Docusaurus** – silný pro produktovou dokumentaci s verzemi, víc konfigurace.
1. **Sphinx + MyST** – silný pro rozsáhlé příručky a Python API, pro .NET a JS projekty zbytečně složitý.
1. **DocFX** – vhodný pro referenci .NET API z XML komentářů, ne pro business dokumentaci.

## Rozhodnutí

Navrhujeme **možnost 2**:
dokumentace v Markdownu ve složce `docs/` vedle kódu, publikovaná jako web za firemním přihlášením.

```mermaid
flowchart LR
    A[Změna kódu + docs] --> B[Pull request]
    B --> C[Review]
    C --> D[Merge]
    D --> E[Bitbucket Pipelines]
    E --> F[Web dokumentace]
```

## Důsledky

### Pozitivní

- Dokumentace se mění ve stejném pull requestu jako kód a prochází review.
- Historie změn v Gitu, dokumentace má stejné verze jako aplikace.
- Kontrola stylu, odkazů a pravopisu automaticky v CI.
- AI asistenti čtou dokumentaci přímo z repozitáře.

### Negativní

- Vyšší vstupní bariéra pro lidi mimo vývoj (Git, Markdown).
- Bitbucket nevykreslí diagramy ani upozornění – plné zobrazení jen ve VS Code a na webu.
- Web dokumentace je potřeba hostovat a zabezpečit.

### Co je potřeba udělat

- [ ] Vybrat hosting webu s firemním přihlášením
- [ ] Nastavit build a kontroly v Bitbucket Pipelines
- [ ] Dokončit migraci stránek z Confluence a staré stránky zamknout
- [ ] Workshop pro tým o psaní v Markdownu
