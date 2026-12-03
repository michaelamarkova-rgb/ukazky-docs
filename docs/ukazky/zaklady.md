---
title: Základy Markdownu
description: Nadpisy, zvýraznění, seznamy, odkazy, obrázky, kód, tabulky a citace
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [ukazky, syntaxe]
created: "2026-12-01"
updated: "2026-12-03"
---

# Základy Markdownu

Tahle stránka pokrývá zhruba 90 % toho, co při psaní dokumentace použijete.
U každé ukázky je nejdřív zdroj a pod ním výsledek.

## Obsah

- [Základy Markdownu](#základy-markdownu)
    - [Obsah](#obsah)
    - [Nadpisyyyyy](#nadpisyyyyy)
    - [Zvýraznění textu](#zvýraznění-textu)
    - [Odstavce a zalomení řádků](#odstavce-a-zalomení-řádků)
    - [Seznamy](#seznamy)
        - [Odrážky a vnořování](#odrážky-a-vnořování)
        - [Číslované seznamy](#číslované-seznamy)
        - [Více odstavců nebo kód v položce](#více-odstavců-nebo-kód-v-položce)
    - [Odkazy](#odkazy)
    - [Obrázky](#obrázky)
    - [Kód](#kód)
        - [Kód v řádku](#kód-v-řádku)
        - [Blok kódu](#blok-kódu)
        - [Změny v kódu (diff)](#změny-v-kódu-diff)
    - [Tabulky](#tabulky)
    - [Citace a oddělovač](#citace-a-oddělovač)
    - [Escapování](#escapování)

## Nadpisyyyyy

```markdown
# Nadpis 1. úrovně – jen jeden na soubor, název dokumentu
## Nadpis 2. úrovně – hlavní sekce
### Nadpis 3. úrovně – podsekce
```

- Úrovně **nepřeskakujte** (z `##` rovnou na `####`).
- Nadpis má být **popisný**: „Kdo smí exportovat“, ne „Poznámky“.
- Z nadpisu vznikne kotva, na kterou jde odkázat – viz [Odkazy](#odkazy).

## Zvýraznění textu

```markdown
**Tučně**, *kurzívou*, ***obojí***, ~~přeškrtnuté~~ a `kód v řádku`.
```

**Tučně**, *kurzívou*, ***obojí***, ~~přeškrtnuté~~ a `kód v řádku`.

> [!TIP]
> Tučné používejte jen pro klíčová slova.
> Když je tučné všechno, není tučné nic.

## Odstavce a zalomení řádků

Odstavce oddělte **prázdným řádkem**.
Řádky jdoucí po sobě se spojí do jednoho odstavce.

```markdown
První věta odstavce.
Druhá věta se připojí ke stejnému odstavci.

Tohle je nový odstavec.

Vynucené zalomení řádku\
pomocí zpětného lomítka na konci.
```

První věta odstavce.
Druhá věta se připojí ke stejnému odstavci.

Tohle je nový odstavec.

Vynucené zalomení řádku\
pomocí zpětného lomítka na konci.

> [!WARNING]
> Zalomení lze udělat i **dvěma mezerami na konci řádku**, ale ty nejsou vidět a editory je rády mažou.
> Používejte zpětné lomítko.
> Pozor, není to všude samozřejmost: Python-Markdown (Zensical, MkDocs) ho sám nezná,
> na tomto webu ho zapíná rozšíření `pymdownx.escapeall` (volba `hardbreak`) v `zensical.toml`.

## Seznamy

### Odrážky a vnořování

```markdown
- Úlohy
    - Typy úloh
    - Distraktory
- Testy
```

- Úlohy
    - Typy úloh
    - Distraktory
- Testy

Vnořené položky a bloky uvnitř položky odsazujte **4 mezerami**.
CommonMarku by stačilo méně, ale Python-Markdown (MkDocs, Zensical) potřebuje právě 4 – a ty fungují všude.

### Číslované seznamy

```markdown
1. Otevřete detail úlohy.
1. Klikněte na **Klonovat**.
1. Potvrďte dialog.
```

1. Otevřete detail úlohy.
1. Klikněte na **Klonovat**.
1. Potvrďte dialog.

Když všude napíšete `1.`, čísla se doplní sama a po vložení kroku nemusíte přečíslovat.

### Více odstavců nebo kód v položce

````markdown
1. Spusťte testy:

    ```bash
    dotnet test
    ```

1. Zkontrolujte výsledek.
````

1. Spusťte testy:

    ```bash
    dotnet test
    ```

1. Zkontrolujte výsledek.

## Odkazy

```markdown
[Specifikace CommonMark](https://spec.commonmark.org)
[Jiný dokument v repozitáři](pokrocile.md)
[Konkrétní sekce jiného dokumentu](pokrocile.md#upozornění)
[Sekce v tomto dokumentu](#tabulky)
<https://www.markdownguide.org>

Text s [referenčním odkazem][commonmark] – adresa je na konci odstavce.

[commonmark]: https://commonmark.org
```

[Specifikace CommonMark](https://spec.commonmark.org)\
[Jiný dokument v repozitáři](pokrocile.md)\
[Konkrétní sekce jiného dokumentu](pokrocile.md#upozornění)\
[Sekce v tomto dokumentu](#tabulky)\
<https://www.markdownguide.org>

Text s [referenčním odkazem][commonmark] – adresa je na konci odstavce.

[commonmark]: https://commonmark.org

- Odkazy na jiné dokumenty pište **relativně** a **na soubor `.md`**.
  Fungují v editoru, v Bitbucketu i na webu.
- Kotva vznikne z nadpisu: malá písmena, mezery na pomlčky, bez interpunkce.

## Obrázky

```markdown
![Schéma: změna kódu jde přes pull request a review až na web dokumentace](media/docs-as-code.svg)
```

![Schéma: změna kódu jde přes pull request a review až na web dokumentace](media/docs-as-code.svg)

- Obrázky ukládejte do složky `media/` vedle dokumentu.
- Text v hranatých závorkách je **alternativní text** – popište, co obrázek sděluje.
- Velikost obrázku Markdown neumí, viz [HTML s mírou](pokrocile.md#html-s-mírou).
- Na webu jde každý obrázek zvětšit kliknutím – přes celou obrazovku, s přibližováním kolečkem myši.
  Obrázek, který zvětšovat nechcete (např. logo), označte atributem `data-bez-zvetseni` v HTML značce `<img>`.

## Kód

### Kód v řádku

```markdown
Spusťte `npm run build` a výsledek najdete ve složce `dist/`.
```

Spusťte `npm run build` a výsledek najdete ve složce `dist/`.

### Blok kódu

Vždy uveďte jazyk – zapne se zvýraznění syntaxe.

````markdown
```csharp
public bool SmiUpravit(Uzivatel uzivatel) =>
    uzivatel.Role.Contains(Role.Editor) && uzivatel.JeAktivni;
```
````

```csharp
public bool SmiUpravit(Uzivatel uzivatel) =>
    uzivatel.Role.Contains(Role.Editor) && uzivatel.JeAktivni;
```

Časté jazyky: `csharp`, `typescript`, `json`, `yaml`, `sql`, `bash`, `powershell`, `xml`, `text`.

### Změny v kódu (diff)

```diff
  "Export": {
-   "Timeout": 30
+   "Timeout": 120
  }
```

## Tabulky

```markdown
| Role    | Číst | Upravit | Poznámka           |
| :------ | :--: | :-----: | -----------------: |
| Autor   | ✅   | ✅      | jen vlastní úlohy  |
| Garant  | ✅   | ✅      |                    |
| Čtenář  | ✅   | ❌      |                    |
```

| Role    | Číst | Upravit | Poznámka           |
| :------ | :--: | :-----: | -----------------: |
| Autor   | ✅   | ✅      | jen vlastní úlohy  |
| Garant  | ✅   | ✅      |                    |
| Čtenář  | ✅   | ❌      |                    |

- Dvojtečka v oddělovacím řádku určuje zarovnání: `:---` vlevo, `:---:` na střed, `---:` vpravo.
- Svislé čáry nemusí být zarovnané – srovná je formátovač (Markdown All in One, Prettier).
- Sloučené buňky Markdown neumí.
  Tabulku zjednodušte nebo rozdělte na víc tabulek.

## Citace a oddělovač

```markdown
> Dokumentace, která lže, je horší než žádná.

---
```

> Dokumentace, která lže, je horší než žádná.

---

## Escapování

Znak, který má v Markdownu význam, zobrazíte zpětným lomítkem před ním.

```markdown
\*Tohle není kurzíva\* a \# tohle není nadpis.
```

\*Tohle není kurzíva\* a \# tohle není nadpis.

Escapovat jde: `\` `` ` `` `*` `_` `{}` `[]` `()` `#` `+` `-` `.` `!` `|`
