import useHand, { type useHandParams } from "../hooks/useHand"
import { useRef } from "react"
import useScore from "../hooks/useScore"
import type { Card } from "./Card"
import CardSlot from "./CardSlot"
import styles from "../styles/Hand.module.css"

type HandProps = {
  hand: Card[]
  changeHand: (updater: (prev: Card[]) => Card[]) => void
  handleEvaluate: () => void
  setCardBefore: (card: Card) => void
  startRef: React.RefObject<HTMLDivElement | null>
  destRef: React.RefObject<HTMLDivElement | null>
} & useHandParams

export default function Hand({
  hand,
  changeHand,
  handleEvaluate,
  setCardBefore,
  startRef,
  destRef,
  drawCards,
  addCardsToBottom,
}: HandProps) {
  const { exchangeCard } = useHand({ drawCards, addCardsToBottom })
  const { evaluateHands } = useScore()
  const animatingRef = useRef(false)

  const requestAnimationStart = (): boolean => {
    if (animatingRef.current) return false
    animatingRef.current = true
    return true
  }

  const endAnimation = () => {
    animatingRef.current = false
  }

  return (
    <div className={styles.hand}>
      {hand.map((card, index) => (
        <div
          key={index}
          style={{
            display: "inline-block",
            position: "relative",
            zIndex: hand.length - index,
          }}
        >
          <CardSlot
            card={card}
            electric={evaluateHands(hand).cards.includes(card)}
            exchangeCard={() => {
              changeHand((prev) => exchangeCard(card, prev))
            }}
            setCardBefore={setCardBefore}
            startRef={startRef}
            destRef={destRef}
            requestAnimationStart={requestAnimationStart}
            endAnimation={endAnimation}
          />
        </div>
      ))}

      <button className={styles.evaluate} onClick={handleEvaluate}>
        Evaluate Hand
      </button>
    </div>
  )
}
