---
name: novy-kun
description: Přidá do Koníčka nového koně, tedy záznam v podklady/kone.json a SVG portrét v podklady/kone/ ve stejném stylu jako ostatní. Použij, když uživatelka chce přidat, vymyslet nebo doplnit koně, poníka či jiného „koně“ do seznamky.
---

# Nový kůň do Koníčka

## 1. Zjisti údaje

Co uživatelka nezadala, vymysli sám v duchu ostatních koní (vtipně, česky, koňské hříčky).
Když se potřebuješ zeptat, polož **nejvýš 5 otázek najednou**. Typicky stačí: jméno, plemeno nebo typ, povaha nebo vtip do bia, jestli má `likesYou` být `true`.

## 2. Přidej záznam do `podklady/kone.json`

Přidej objekt na konec pole, se stejným formátováním jako ostatní (2 mezery, každý zájem na vlastním řádku):

| pole         | pravidlo                                                             |
| ------------ | -------------------------------------------------------------------- |
| `id`         | malými písmeny, bez diakritiky a mezer (`Žofka` → `zofka`), unikátní |
| `name`       | jméno s diakritikou                                                  |
| `age`        | celé číslo > 0 (vtipné hodnoty jsou v pořádku, viz Trojan 3200)      |
| `breed`      | plemeno česky                                                        |
| `distanceKm` | číslo > 0, pod 1 se zobrazí v metrech                                |
| `likesYou`   | `true` = při ♥ vznikne shoda                                         |
| `bio`        | 1–2 krátké věty, max ~110 znaků, ať se karta vejde na malý telefon   |
| `interests`  | přesně 3 krátké štítky, malými písmeny                               |
| `photo`      | vždy `kone/<id>.svg`                                                 |

## 3. Nakresli portrét `podklady/kone/<id>.svg`

Vezmi jako šablonu existující SVG (např. `podklady/kone/pepik.svg`) a zachovej jeho kostru, ať všichni koně vypadají jako jedna sada:

- `viewBox="0 0 600 800"`, `width="600" height="800"`.
- Pozadí: svislý `linearGradient id="bg"` ze dvou pastelových odstínů jedné barvy (každý kůň jinou barvu, **ne fialovou**), velký průsvitný bílý kruh vpravo nahoře a pár malých bílých teček.
- Dvě vlnky trávy/kopců dole (`M0,640 …`, `M0,700 …`).
- Hříva za hlavou, krk (`M196,800 L216,600 …`), uši s růžovým vnitřkem.
- Hlava: přesně ta samá cesta jako `clipPath id="head"`; odznaky (lysina, hvězda) a čumák kresli uvnitř `<g clip-path="url(#head)">`.
- Nozdry, úsměv, růžové tvářičky, velké oči s odlesky, ofina.
- Nakonec jeden doplněk, který vystihuje bio (mašle, brýle, věneček, čepice…).

Jen čisté SVG: žádné obrázky, fonty, skripty ani externí odkazy.

## 4. Ověř

1. `npm test`: datové testy hlídají unikátní `id`, vyplněné údaje a existenci obrázku `kone/<id>.svg`.
2. `npm run build`.
3. V náhledu (`.claude/launch.json`, konfigurace `konicek`) proklikej kartu nového koně na mobilu (375×812) i na malém telefonu (320×568). Bio a štítky se nesmí uříznout a obrázek musí sedět.
4. Commit s popisem typu `Přidej koně <Jméno>`.
