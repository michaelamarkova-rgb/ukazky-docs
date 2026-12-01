---
title: "Runbook: Název situace"
description: Co dělat, když …
owner: tym-provoz
last_reviewed: RRRR-MM-DD
tags: [runbook, provoz]
---

<!--
RUNBOOK – postup pro provozní situaci (incident, nasazení, údržba).
Čte se pod tlakem: krátké věty, přesné příkazy, žádné odbočky.
Každý příkaz musí jít zkopírovat a spustit tak, jak je.
-->

# Runbook: Název situace

| | |
| --- | --- |
| **Kdy použít** | Alert …, uživatelé hlásí … |
| **Dopad** | … |
| **Odhad času** | 15 minut |
| **Eskalace** | Tým … (kanál …) |

> [!CAUTION]
> Kroky 3 a 4 jsou nevratné.
> Před nimi si udělejte zálohu podle kroku 2.

## Diagnostika

1. Zkontrolujte stav služby:

    ```powershell
    Get-Service -Name "NazevSluzby"
    ```

1. Podívejte se do logů za poslední hodinu: …

## Postup

- [ ] **1. Oznamte** začátek zásahu v kanálu …
- [ ] **2. Zálohujte** …

    ```bash
    prikaz-zalohy --cil zaloha-$(date +%F)
    ```

- [ ] **3. Opravte** …
- [ ] **4. Restartujte** …

## Ověření

- [ ] Služba běží
- [ ] Testovací požadavek vrací `200`
- [ ] Alert zmizel

## Návrat zpět

Pokud oprava nepomohla: …

## Po incidentu

- [ ] Založit úkol v Jiře s popisem příčiny
- [ ] Doplnit tento runbook o nové poznatky a aktualizovat `last_reviewed`
