---
title: "Reference: Název"
description: Úplný a přesný přehled …
owner: tym-xyz
last_reviewed: RRRR-MM-DD
tags: [reference]
---

<!--
REFERENCE – přesný, úplný a strohý popis. Čtenář hledá konkrétní fakt.
Strukturu volte podle struktury popisované věci (API, konfigurace, role…).
Žádné návody ani vysvětlování – jen fakta, tabulky a příklady.
-->

# Reference: Název

Přehled … .
Zdroj pravdy je v kódu: `Cesta/K/Souboru.cs`.

## Přehled

| Položka | Typ | Povinné | Výchozí hodnota | Popis |
| --- | --- | :---: | --- | --- |
| `nazev` | `string` | ✅ | – | … |
| `timeout` | `int` | ❌ | `30` | Časový limit v sekundách |
| `rezim` | `enum` | ❌ | `Standard` | Viz [Režimy](#režimy) |

## Režimy

| Hodnota | Význam |
| --- | --- |
| `Standard` | … |
| `Rychly` | … |

## Chybové kódy

| Kód | Význam | Co dělat |
| --- | --- | --- |
| `400` | Neplatný vstup | Zkontrolovat povinná pole |
| `403` | Chybí oprávnění | Viz [Práva](#práva) |
| `409` | Konflikt stavu | Záznam mezitím upravil někdo jiný |

## Práva

| Role \ Stav | Rozpracovaná | Ke schválení | Schválená |
| --- | :---: | :---: | :---: |
| Autor | ✅ | ❌ | ❌ |
| Garant | ✅ | ✅ | ❌ |
| Administrátor | ✅ | ✅ | ✅ |

## Příklad

```json
{
  "nazev": "Ukázka",
  "timeout": 120,
  "rezim": "Standard"
}
```
