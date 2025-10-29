import type { Card } from "../components/Card"

export type useHandParams = {
  drawCards: (count: number) => Card[]
  addCardsToBottom: (cards: Card[]) => void
}

type useHandReturn = {
  exchangeCard: (card: Card, hand: Card[]) => Card[]
}

export default function useHand({ drawCards, addCardsToBottom }: useHandParams): useHandReturn {

  const exchangeCard = (card: Card, hand: Card[]): Card[] => {
    const index = hand.findIndex(
      (c) => c.rank === card.rank && c.suit === card.suit
    )
    if (index === -1) return hand

    const newHand = [...hand]
    newHand[index] = drawCards(1)[0]

    addCardsToBottom([card])

    return newHand
  }
  return { exchangeCard }
}
