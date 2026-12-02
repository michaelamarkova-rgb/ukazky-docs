---
title: Jak přispívat do dokumentace
description: Pravidla pro strukturu, názvy, psaní, odkazy, obrázky a review dokumentace
owner: tym-dokumentace
last_reviewed: 2026-11-25
tags: [pravidla]
created: "2026-12-01"
updated: "2026-12-03"
---

# Jak přispívat do dokumentace

Dokumentace se mění **ve stejném pull requestu jako kód**, který popisuje.
Tahle stránka shrnuje pravidla, aby se v ní dalo dobře hledat a dlouho vydržela aktuální.

## Obsah

- [Kam co patří](#kam-co-patří)
- [Názvy souborů](#názvy-souborů)
- [Metadata (front matter)](#metadata-front-matter)
- [Jak psát](#jak-psát)
- [Odkazy](#odkazy)
- [Obrázky](#obrázky)
- [Kontrola kvality](#kontrola-kvality)
- [Checklist pro pull request](#checklist-pro-pull-request)
- [Náhled jako web](#náhled-jako-web)

## Kam co patří

- Složky jsou **podle oblasti aplikace** (úlohy, testy, práva…), ne podle typu dokumentu.
- Každá složka má úvodní stránku `index.md` jako rozcestník.
  Web z ní udělá úvodní stránku sekce. (V repozitáři bez webu je praktičtější `README.md` – Bitbucket i GitHub ho zobrazí při otevření složky.)
- Nová stránka začíná ze [šablony](sablony/index.md) podle toho, co čtenář potřebuje.
- Architektonická rozhodnutí patří do [ADR](adr/index.md).
- Méně úrovní je lépe – ideálně nejvýš tři.

## Názvy souborů

| ✅ Ano | ❌ Ne |
| --- | --- |
| `nastaveni-prav.md` | `Nastavení práv.md` |
| `typy-uloh.md` | `TypyUloh.MD` |
| `0002-volba-hostingu.md` | `rozhodnuti_final_v2.md` |

- **kebab-case**, malá písmena, bez diakritiky a mezer.
- Název souboru je budoucí adresa stránky na webu – **neměňte ho bez důvodu**.
  Když ho změníte, VS Code opraví odkazy, které na něj vedou.

## Metadata (front matter)

Každá stránka začíná blokem YAML:

```yaml
---
title: Nastavení práv uživatele
description: Kdo smí co dělat v projektu
owner: tym-xyz
last_reviewed: 2026-11-25
tags: [prava, role]
---
```

| Pole | Význam |
| --- | --- |
| `title` | Název stránky v navigaci a ve výsledcích hledání |
| `description` | Jedna věta o obsahu – zobrazí se ve výsledcích hledání |
| `owner` | Kdo stránku hlídá a koho přizvat do review |
| `last_reviewed` | Kdy byl obsah naposledy ověřen proti aplikaci |
| `tags` | Štítky pro hledání a filtrování |
| `created` | Datum vytvoření stránky – **doplní se automaticky** při prvním commitu |
| `updated` | Datum poslední úpravy – **přepíše se automaticky** při každém commitu |

`created` a `updated` ručně nepište: doplňuje je git hook `.githooks/pre-commit`
a web je zobrazí pod obsahem každé stránky.
Hook se v naklonovaném repozitáři zapíná jednou příkazem `git config core.hooksPath .githooks`.
Úpravy přes webový editor GitHubu (tlačítko „Upravit“) hook nespustí – data se doplní při příští úpravě v repozitáři.

`updated` říká, kdy se soubor naposledy změnil, `last_reviewed` kdy někdo ověřil, že obsah odpovídá aplikaci.

## Jak psát

- **Nejdůležitější informace první**, podrobnosti potom.
- **Popisné nadpisy** – čtenář podle nich skenuje stránku.
- **Krátké odstavce**, seznamy a tabulky místo dlouhých bloků textu.
- **Jedno pravidlo = jedna odrážka**, aby šlo ověřit a odkázat.
- **Odkazujte, nekopírujte.**
  Zkopírovaný text se dřív nebo později rozejde s originálem.
- **Popište proč**, ne každý řádek kódu – co dělá kód, je vidět v kódu.
- Názvy z aplikace pište **přesně jako v UI** a pojmy podle [slovníku](slovnik.md).

### Jedna věta na řádek

Každou větu pište na nový řádek.
Ve výsledku se nic nezmění – řádky jednoho odstavce se spojí.
V pull requestu je ale hned vidět, která věta se změnila:

```diff
  Export se spouští z menu Akce.
  Musí ho spustit uživatel s rolí Exportér
- a projekt musí být ve stavu Schváleno.
+ a projekt musí být ve stavu Hotovo.
```

### Zastaralá dokumentace

- Při každé změně obsahu aktualizujte `last_reviewed`.
- Co už neplatí, **smažte** – Git si historii pamatuje.

> [!CAUTION]
> Dokumentace, která lže, je horší než žádná.

## Odkazy

```markdown
Podrobnosti viz [Práva](../prava-a-kategorie/prava.md#výjimky-admina).
```

- Vždy **relativní cesta k souboru `.md`**, nikdy adresa webu dokumentace.
- VS Code hlásí rozbité odkazy a kotvy (`markdown.validate.enabled` v `.vscode/settings.json`).
- Odkazy na Jiru pište celým klíčem: `PROJ-1234`.

## Obrázky

- Ukládejte je do složky `media/` vedle dokumentu.
- Vždy vyplňte **alternativní text**.
- Screenshoty ořízněte na podstatnou část a zmenšete.
- Diagramy pište v Mermaidu, složitější kreslete jako `.drawio.svg` – viz [Diagramy](ukazky/diagramy-a-matematika.md).

> [!TIP]
> Obrázek ze schránky vložíte do dokumentu ve VS Code přes <kbd>Ctrl</kbd>+<kbd>V</kbd>.
> VS Code soubor uloží do složky `media/` vedle dokumentu a vloží na něj odkaz
> (nastavení `markdown.copyFiles.destination` v `.vscode/settings.json`).
> Obrázek pak přejmenujte na něco popisného a doplňte alternativní text.

## Kontrola kvality

| Kontrola | Nástroj | Konfigurace |
| --- | --- | --- |
| Styl Markdownu | markdownlint | `.markdownlint.jsonc` |
| Pravopis | cspell + český slovník | `cspell.json` |
| Formát tabulek | Markdown All in One / Prettier | – |
| Rozbité odkazy | VS Code, lychee | `.vscode/settings.json` |

Ve VS Code se chyby zobrazují rovnou při psaní.
Ze stejných pravidel vychází kontrola v CI – tady v GitHub Actions (`.github/workflows/docs.yml`), pro Bitbucket je ukázka v `bitbucket-pipelines.yml`.

Lokálně spustíte kontrolu takhle:

```bash
npx markdownlint-cli2 "docs/**/*.md"
npx cspell --no-progress "docs/**/*.md"
```

## Checklist pro pull request

Zkopírujte do popisu pull requestu:

```markdown
## Dokumentace

- [ ] Dokumentace v `docs/` odpovídá změně (nebo změna dokumentaci nepotřebuje)
- [ ] Aktualizováno `last_reviewed` u změněných stránek
- [ ] Nové pojmy doplněné ve slovníku
- [ ] Odkazy a obrázky fungují v náhledu
```

## Náhled jako web

Web dokumentace staví [Zensical](https://zensical.org) podle `zensical.toml` (o úroveň výš než `docs/`).
Proč právě Zensical a jaké jsou alternativy, vysvětluje prezentace z workshopu (kapitola 9).

```bash
pip install -r requirements-docs.txt
zensical serve      # náhled na http://localhost:8000, při každé změně se obnoví
zensical build      # statický web do složky site/
```

Po každém pushi do větve `main` web postaví a na GitHub Pages zveřejní workflow `.github/workflows/docs.yml`.
