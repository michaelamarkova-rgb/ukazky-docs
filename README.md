# Ukázková dokumentace

Ukázky Markdownu a šablony dokumentace k workshopu o přechodu dokumentace do repozitáře.
Web staví [Zensical](https://zensical.org) a po každé změně ho zveřejní na GitHub Pages:
**<https://michaelamarkova-rgb.github.io/ukazky-docs/>**

| Složka / soubor | Co obsahuje |
| --- | --- |
| [`docs/`](docs/index.md) | Obsah webu: ukázky syntaxe, šablony, ADR, pravidla psaní, slovník |
| `zensical.toml` | Konfigurace webu (téma, rozšíření Markdownu, tlačítko „Upravit“) |
| `requirements-docs.txt` | Python balíčky pro build webu |
| `.github/workflows/docs.yml` | Kontrola Markdownu, build a nasazení na GitHub Pages |
| `bitbucket-pipelines.yml` | Ukázka stejné kontroly a buildu pro repozitáře v Bitbucketu |
| `.markdownlint.jsonc`, `cspell.json`, `.editorconfig` | Pravidla stylu, pravopisu a odsazení |
| `.vscode/` | Nastavení editoru a doporučená rozšíření |

## Jak začít

1. Zapněte git hook, který do front matter doplňuje datum vytvoření a úpravy stránek (jednou po naklonování):

    ```bash
    git config core.hooksPath .githooks
    ```

1. Otevřete složku ve VS Code a nainstalujte doporučená rozšíření.
1. Projděte [ukázky syntaxe](docs/ukazky/index.md) s náhledem vedle textu (<kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>V</kbd>).
1. Novou stránku začněte ze [šablony](docs/sablony/index.md).

## Lokální náhled webu

```bash
pip install -r requirements-docs.txt
zensical serve      # náhled na http://localhost:8000
```

## Nasazení

Workflow `.github/workflows/docs.yml` při každém pushi do `main` zkontroluje Markdown, postaví web a nasadí ho.
Pull requesty se jen zkontrolují a postaví.

Jednorázové nastavení v repozitáři: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
