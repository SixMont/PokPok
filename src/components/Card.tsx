import styles from "../styles/Card.module.css"
import ElectricBorder from "./ElectricBorder"

export type Card = { rank: string; suit: string }

type Props = {
  card: Card
  className?: string
  electric?: boolean,
  isHidden?: boolean
}

export default function CardView({
  card,
  className = "",
  electric = false,
  isHidden = false,
}: Props) {
  const isRed = card.suit === "heart" || card.suit === "diamond"
  const rankRaw = String(card.rank).toUpperCase()
  const faceMap: Record<string, string> = { J: "V", Q: "Q", K: "K" }
  const isFace = Object.prototype.hasOwnProperty.call(faceMap, rankRaw)
  const rankNumber = rankRaw === "A" ? 1 : parseInt(rankRaw) || 0

  function getPipPositions(n: number) {
    // positions: tl, tr, ml, mr, bl, br, tc, bc, c, cl, cr, tcc, bcc, clc, crc
    const presets: Record<number, string[]> = {
      1: ["c"],
      2: ["tc", "bc"],
      3: ["tc", "c", "bc"],
      4: ["tl", "tr", "bl", "br"],
      5: ["tl", "tr", "c", "bl", "br"],
      6: ["tl", "ml", "bl", "tr", "mr", "br"],
      7: ["tl", "ml", "bl", "tr", "mr", "br", "tcc"],
      8: ["tl", "ml", "bl", "tr", "mr", "br", "tcc", "bcc"],
      9: ["tl", "bl", "tr", "br", "ccl", "ccr", "clc", "crc", "c"],
      10: ["tl", "bl", "tr", "br", "tcc", "bcc", "ccl", "ccr", "clc", "crc"],
    }
    return presets[n] || ["c"]
  }
  const pipPositions = isFace ? [] : getPipPositions(rankNumber || 1)
  const cardFace = (
    <div
      className={`${styles.card} ${className}`}
      aria-label={`${card.rank} of ${card.suit}`}
    >
      <div className={`${styles.corner} ${styles.topLeft}`}>
        <span className={isRed ? styles.red : styles.black}>{card.rank}</span>
        <span className={`${styles.suit} ${isRed ? styles.red : styles.black}`}>
          {suitSymbol(card.suit)}
        </span>
      </div>

      <div className={styles.center}>
        {isFace ? (
          <div
            className={`${styles.faceLetter} ${
              isRed ? styles.red : styles.black
            }`}
          >
            {faceMap[rankRaw]}
          </div>
        ) : (
          <div className={styles.pips}>
            {pipPositions.map((pos, i) => (
              <span
                key={`${pos}-${i}`}
                className={`${styles.pip} ${styles[pos]} ${
                  isRed ? styles.red : styles.black
                }`}
              >
                {suitSymbol(card.suit)}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className={`${styles.corner} ${styles.bottomRight}`}>
        <span className={isRed ? styles.red : styles.black}>{card.rank}</span>
        <span className={`${styles.suit} ${isRed ? styles.red : styles.black}`}>
          {suitSymbol(card.suit)}
        </span>
      </div>
    </div>
  )
  const cardBack = (
    <div
      className={`${styles.card} ${className}`}
    >
      <div className={styles.back}>
      </div>
    </div>
  )

  return (
    <div className={styles.wrap}>
      {electric ? (
        <ElectricBorder
          color="#7df9ff"
          speed={2}
          chaos={0.4}
          thickness={4}
          style={{ borderRadius: 8 }}
        >
          {isHidden ? cardBack : cardFace}
        </ElectricBorder>
      ) : (
        <>{isHidden ? cardBack : cardFace}</>
      )}
    </div>
  )
}

function suitSymbol(suit: string) {
  switch (suit) {
    case "heart":
      return "♥"
    case "diamond":
      return "♦"
    case "club":
      return "♣"
    case "spade":
      return "♠"
    default:
      return suit
  }
}
