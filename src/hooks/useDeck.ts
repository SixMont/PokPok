import { useCallback, useState } from "react"
import type { Card } from "../components/Card"
import {
  getDeck,
  shuffleDeck,
  drawCard,
  addCardToBottom,
} from "../utills/cardUtils"

type UseDeckReturn = {
  deck: Card[]
  drawCards: (n?: number) => Card[]
  addCardsToBottom: (cards: Card[]) => void
  resetDeck: () => void
}

export default function useDeck(initialShuffle = true): UseDeckReturn {

  const createDeck = useCallback(() => {
    // callback sur initialShuffle et mélange le deck si initialShuffle = true
    const d = getDeck()
    return initialShuffle ? shuffleDeck(d) : d
  }, [initialShuffle])

  const [deck, setDeck] = useState<Card[]>(createDeck)

  const drawCards = useCallback(
    (n = 1) => {
      //retire 1 carte de base
      if (n <= 0 || deck.length === 0) return []

      const take = Math.min(n, deck.length)
      const { drawnCards, newDeck } = drawCard(take, deck) //drawCard fonction de utils
      setDeck(newDeck)
      return drawnCards
    },
    [deck]
  )

  const addCardsToBottom = useCallback((cards: Card[]) => {
    setDeck((prevDeck) => {
      if (!cards || cards.length === 0) return prevDeck
      let newDeck = prevDeck
      for (const c of cards) {
        newDeck = addCardToBottom(c, newDeck)
      }
      return newDeck
    })
  }, [])

  const resetDeck = useCallback(() => {
    setDeck(createDeck())
  }, [createDeck])

  return { deck, drawCards, addCardsToBottom, resetDeck }
}
