---
name: novy-kun
description: Přidá do Koníčka nového koně podle popisu uživatelky. Vymyslí profil (česky, vtipné bio do 90 znaků, 3 zájmy) do podklady/kone.json a nakreslí SVG portrét do podklady/kone/ ve stejném stylu jako ostatní. Použij, když uživatelka chce přidat, vymyslet nebo doplnit koně, poníka či jiného „koně“ do seznamky.
---

# Nový kůň do Koníčka

## 1. Vymysli profil podle popisu

Vyjdi z toho, co uživatelka o koni napsala (třeba „línej poník, co miluje Netflix“), a všechno ostatní domysli sám v duchu ostatních koní: česky, vtipně, s koňskými hříčkami. Na nic se neptej, když popis stačí.
Jen když popis chybí úplně, zeptej se, **nejvýš 5 otázek najednou** (jméno, typ koně, povaha, jestli tě má rád).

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
| `bio`        | vtipné, 1–2 krátké věty, **nejvýš 90 znaků** (hlídá to test)         |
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

1. `npm test`: datové testy hlídají unikátní `id`, vyplněné údaje, bio do 90 znaků, přesně 3 zájmy a existenci obrázku `kone/<id>.svg`.
2. `npm run build`.
3. V náhledu (`.claude/launch.json`, konfigurace `konicek`) proklikej kartu nového koně na mobilu (375×812), na malém telefonu (320×568) a na počítači (1280×650, karta na šířku). Bio a štítky se nesmí uříznout a celá hlava koně musí být vidět.
4. Commit s popisem typu `Přidej koně <Jméno>`.
