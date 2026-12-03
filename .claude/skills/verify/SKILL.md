---
name: verify
description: Jak Koníčka spustit a proklikat ve vestavěném prohlížeči při ověřování změn (dev i produkční build, toky, které stojí za projetí, a záludnosti).
---

# Ověření Koníčka v běžící appce

## Spuštění (`.claude/launch.json`)

- `konicek`: dev server (`npm run dev`), rychlý, ale první načtení po nové závislosti může Vite přeoptimalizovat (jednorázové „Invalid hook call“, pomůže nové načtení).
- `konicek-prod`: nejdřív `npm run build`, pak `preview_start` s `konicek-prod` → http://localhost:4173. Ověřuj hlavně tady (obrázky jdou z `/assets/*-hash.svg`).

## Velikosti

375×812 (mobil), 320×568 (malý telefon, varianta `short:`), 1280×650 (karta na šířku, `wide:`). Na 1280×650 má karta 736×464 a fotka 330×458 (na výšku). Nakonec `resize_window` preset `desktop`.

## Toky, které stojí za projetí

1. Tah myší doprava na Báru (`likesYou: true`) → okno „Je to shoda!“, v hlavičce „Shody (1)“.
2. „Napsat zprávu“ → chat: prázdný Enter nic nepošle, šipky v poli nehýbou kartou, kůň odpoví po „píše kopytem…“.
3. Escape a hned ← → rozhodne se o další kartě (zavření dialogu má zpoždění ~180 ms, appka kontroluje `dialog[open]` v DOM).
4. Klávesy ←/→, Tab na tlačítka ✕/♥ a Enter.
5. Obnovení stránky → rozhodnutí a shody drží (`localStorage` klíč `konicek:v1`).
6. Rozbitý `konicek:v1` (ne-JSON nebo neznámá id) → čistý start bez chyby v konzoli.
7. Projít všechny koně → „Došli koně!“ → „Začít znovu“: koně zpět, shody zůstanou.

Stav se dá připravit přes `localStorage.setItem('konicek:v1', JSON.stringify({ decisions, matches }))` a načtení stránky.

## Záludnosti

- Syntetický tah (`left_click_drag`) je rychlý, takže se počítá jako švih i na krátkou vzdálenost.
- Klávesy posílej s pauzou ~0,6 s, ať doběhne animace odletu karty.
