import type { Card } from "../components/Card"
import type { Score } from "../components/ScoreBoard"
import { evaluateHand } from "../utills/pokerRules"

type useScoreReturn = {
  evaluateHands: (hand: Card[]) => { cards: Card[]; score: Score }
}

export default function useScore(): useScoreReturn {
  const evaluateHands = (hand: Card[]): { cards: Card[]; score: Score } => {
    return evaluateHand(hand)
  }

  return { evaluateHands }
}
