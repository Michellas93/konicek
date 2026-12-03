# Koníček 🐴

Tinder pro koně. Uživatelka swipuje koně doleva (ne) a doprava (ano). Když dá ♥ koni s `likesYou: true`, je to shoda.
Zadání: `podklady/brief.md`, skica obrazovek: `podklady/skica.png`. Jen frontend, žádný backend ani přihlašování.

## Příkazy

- `npm run dev`: vývojový server (Vite)
- `npm run build`: typová kontrola + produkční build
- `npm test`: testy logiky (Vitest), `npm run test:watch` v režimu sledování
- `npm run lint`: oxlint
- `npm run format`: Prettier na celý projekt (běží i automaticky přes hook po každé úpravě souboru)

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4 (přes `@tailwindcss/vite`, bez `tailwind.config`), `motion` na animace a tahání karet, Vitest.
**Žádné další knihovny bez domluvy** s uživatelkou. Balíčky jen přes npm.

## Data

- `podklady/kone.json`: seznam koní (`id`, `name`, `age`, `breed`, `distanceKm`, `likesYou`, `bio`, `interests`, `photo`).
- `podklady/kone/*.svg`: obrázky; `photo` je cesta relativní k `podklady/`.
- Obsah `podklady/` needitovat ručně a neformátovat (je v `.prettierignore`). Nové koně přidávat do JSONu i se SVG.

## Pravidla

- Veškeré texty v UI česky, hravě, klidně s koňskými slovními hříčkami. Kód (názvy proměnných, komponent) anglicky.
- Vzhled: sytě a hravě, výrazná oranžová, červená a žlutá, výrazný font. **Žádný fialový gradient, žádný „AI vzhled“.**
- Mobile first, na mobilu přes celou šířku, na počítači musí taky vypadat dobře.
- Přístupnost: vše ovladatelné klávesnicí (šipky ←/→ pro rozhodnutí), popisky pro čtečky, respektovat `prefers-reduced-motion`.
- Logiku (swipování, shody, ukládání do `localStorage`) držet v čistých funkcích mimo komponenty a pokrýt testy.
- Tlačítko „Napsat zprávu“ v okně shody otevírá falešný chat: kůň odpovídá náhodnými „Íhaha!“ hláškami.

## Postup práce

- Stavíme krok po kroku podle workshopu (větve `krok-1` až `krok-6` v README). Po každém kroku zastavit a ukázat výsledek.
- Po každém hotovém kroku malý commit s českým popisem.
- Než prohlásíš krok za hotový: `npm run build`, `npm test` a `npm run lint` musí projít.
