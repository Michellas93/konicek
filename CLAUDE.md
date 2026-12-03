# Koníček 🐴

Tinder pro koně: ← ne, → ano, ♥ koni s `likesYou: true` je shoda. Jen frontend, bez backendu.
Zadání `podklady/brief.md`, skica `podklady/skica.png`, data `podklady/kone.json` + obrázky `podklady/kone/*.svg`.

## Příkazy

- `npm run dev` · `npm run build` · `npm test` · `npm run lint`
- Prettier se spouští sám hookem po každé úpravě souboru (`npm run format` pro celý projekt).

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4, `motion` (animace, tahání karet), Vitest. Balíčky přes npm.

## Pravidla

- **Žádné nové závislosti bez zeptání.**
- Funkční komponenty s pojmenovaným exportem (`export function HorseCard`), jedna komponenta na soubor v `src/components/`.
- Logika bez Reactu do `src/lib/`, k ní test vedle (`*.test.ts`).
- Texty v UI česky a s humorem (koňské hříčky vítány), kód anglicky.
- Barvy, fonty a zaoblení jen z design tokenů v `src/index.css` (`@theme`). Výchozí paleta Tailwindu je vypnutá; nový odstín = nový token.
- Vzhled sytě a hravě (oranžová, červená, žlutá, silné obrysy, tvrdé stíny). Žádný fialový gradient.
- Mobile first; karta se musí vejít i na 320×568 (varianta `short:` pro nízké obrazovky). Ve širokém nízkém okně (`wide:`) je karta na šířku, ať je kůň celý a na výšku.
- Přístupnost: ovládání klávesnicí, popisky pro čtečky, respektovat `prefers-reduced-motion`.
- Nové koně přidávej skillem `novy-kun`; obsah `podklady/` neformátuj.
- „Napsat zprávu“ v okně shody otevírá falešný chat (kůň odpovídá „Íhaha!“ hláškami).

## Postup

- Stavíme krok po kroku podle workshopu (`krok-1` až `krok-6`, viz README); po každém kroku zastav a ukaž výsledek.
- Než řekneš „hotovo“, musí projít `npm run build` a `npm test`.
- Commity malé, zprávy česky v rozkazovacím způsobu („Přidej kartu koně“).

## Nasazení

- Push do `main` na remote `github` (`Michellas93/konicek`) spustí `.github/workflows/deploy.yml`: lint, testy, build a GitHub Pages → https://michellas93.github.io/konicek/. Do `origin` (repo workshopu) nepushuj.
- `base: './'` ve `vite.config.ts` drží cesty relativní; soubory importuj přes Vite (jako obrázky v `src/data/horses.ts`), ne absolutní cestou `/…`.
- Ověření v běžící appce popisuje skill `verify` (`.claude/launch.json`: `konicek` = dev, `konicek-prod` = build).
