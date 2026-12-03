export const HORSE_REPLIES = [
  'Íhaha! 🐴',
  'Íhahahá! Tohle je nejlepší zpráva dneška.',
  'Frrr… Promiň, mám zrovna pusu plnou sena.',
  'Íhaha! Ty taky miluješ mrkev? Ptám se kvůli kompatibilitě.',
  'Klap klap klap. To jsem já, jak k tobě běžím.',
  'Íha… íha… ÍHAHA! 💘',
  'Pšš, nikomu to neříkej, ale nejradši mám kostky cukru.',
  'Íhaha? Íhaha. Íhaha!',
  'Máma říkala, ať si nepíšu s cizími. Ale ty jsi shoda, tak dobrý.',
  'Promiň, kopytem se mi špatně píše na mobilu. Íhaha!',
]

export function pickReply(
  previous: string | undefined,
  random: () => number = Math.random,
): string {
  const options = HORSE_REPLIES.filter((reply) => reply !== previous)
  return options[Math.floor(random() * options.length)] ?? HORSE_REPLIES[0]
}
