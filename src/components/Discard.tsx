import styles from "../styles/Deck.module.css"
import CardView, { type Card } from "./Card"

type DiscardProps = {
  destRef: React.RefObject<HTMLDivElement | null>
  cardBefore: Card | undefined
}

export default function Discard({ destRef, cardBefore }: DiscardProps) {
  return (
    <div ref={destRef}>
      {cardBefore ? (
        <CardView card={cardBefore} isHidden={false} />
      ) : (
        <div className={styles.discard}>
          <div className={styles.emptyPlaceholder} aria-hidden="true" />
        </div>
      )}
    </div>
  )
}
