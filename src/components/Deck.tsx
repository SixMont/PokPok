import CardView from "./Card"

type DeckProps = {
  startRef: React.RefObject<HTMLDivElement | null>
}

export default function Deck({ startRef }: DeckProps) {
  const cardBefore = { rank: "Q", suit: "heart" }
  return (
    <div ref={startRef}>
      <CardView card={cardBefore} isHidden={true} />
      {/* <div className={deckStyles.deckCount}>{deck.length}</div> */}
    </div>
  )
}
