import type { Card } from "../components/Card"
import type { Score } from "../components/ScoreBoard"

export const scores: Score[] = [
  { type: "Carte haute", score: 10 },
  { type: "Paire", score: 20 },
  { type: "Double paire", score: 30 },
  { type: "Brelan", score: 40 },
  { type: "Quinte", score: 50 },
  { type: "Couleur", score: 60 },
  { type: "Full", score: 70 },
  { type: "Carré", score: 80 },
  { type: "Quinte flush", score: 90 },
  { type: "Quinte flush royale", score: 100 },
]

export function evaluateHand(hand: Card[]): { score: Score; cards: Card[] } {
  // mapper les valeurs des figures en nombres
  const rankMap: Record<string, number> = { A: 14, K: 13, Q: 12, J: 11 }

  const getRankNum = (c: Card) => rankMap[c.rank] ?? Number(c.rank)

  // Conserver le mapping carte -> rang numérique pour préserver les objets Card originaux
  const cardInfos = hand.map((c) => ({ card: c, rank: getRankNum(c) }))

  // aide : grouper les cartes par rang
  const rankToCards: Record<number, Card[]> = {}
  for (const info of cardInfos) {
    rankToCards[info.rank] = rankToCards[info.rank] || []
    rankToCards[info.rank].push(info.card)
  }

  const suits = hand.map((c) => c.suit)
  const isFlush = suits.every((s) => s === suits[0])

  // aide pour détecter une quinte parmi un sous-ensemble de cardInfos et retourner les 5 cartes si trouvées
  function findStraightCards(
    infos: { card: Card; rank: number }[]
  ): Card[] | null {
    const uniq = Array.from(new Set(infos.map((i) => i.rank))).sort(
      (a, b) => a - b
    )
    if (uniq.length < 5) return null

    // Ne considérer que des fenêtres de longueur 5 au cas où il y aurait >5 rangs uniques (peu probable pour une main de 5 cartes)
    const trySequence = (sequence: number[]) => {
      const picked: Card[] = []
      const usedIndexes = new Set<number>()
      for (const needed of sequence) {
        // trouver une carte correspondant à needed ; permettre needed===1 pour matcher l'As (rang 14) comme As bas
        const idx = infos.findIndex((inf, i) => {
          if (usedIndexes.has(i)) return false
          if (needed === 1) return inf.rank === 1 || inf.rank === 14
          return inf.rank === needed
        })
        if (idx === -1) return null
        usedIndexes.add(idx)
        picked.push(infos[idx].card)
      }
      return picked
    }

    // Construire les séquences possibles à partir des rangs uniques (normal)
    // Comme l'entrée est typiquement 5 cartes, on peut vérifier la quinte normale ou la 'wheel'
    // Quinte normale
    const low = uniq[0]
    const normalSeq = Array.from({ length: 5 }, (_, i) => low + i)
    let result = trySequence(normalSeq)
    if (result) return result

    // Wheel : si contient As (14), mapper As à 1 et essayer
    if (uniq.includes(14)) {
      const wheel = uniq.map((r) => (r === 14 ? 1 : r)).sort((a, b) => a - b)
      const wl = wheel[0]
      const wheelSeq = Array.from({ length: 5 }, (_, i) => wl + i)
      result = trySequence(wheelSeq)
      if (result) return result
    }

    return null
  }

  // Détection quinte flush / quinte flush royale : utiliser les cartes de la même couleur
  if (isFlush) {
    const flushInfos = cardInfos.filter((ci) => ci.card.suit === suits[0])
    const straightFlushCards = findStraightCards(flushInfos)
    if (straightFlushCards) {
      const minRank = Math.min(...straightFlushCards.map((c) => getRankNum(c)))
      if (minRank === 10)
        return {
          score: scores.find((s) => s.type === "Quinte flush royale")!,
          cards: straightFlushCards,
        }
      return {
        score: scores.find((s) => s.type === "Quinte flush")!,
        cards: straightFlushCards,
      }
    }
  }

  // Carré
  const fourRank = Object.keys(rankToCards).find(
    (k) => rankToCards[Number(k)].length === 4
  )
  if (fourRank)
    return {
      score: scores.find((s) => s.type === "Carré")!,
      cards: rankToCards[Number(fourRank)],
    }

  // Full (3 + 2)
  const threeRank = Object.keys(rankToCards).find(
    (k) => rankToCards[Number(k)].length === 3
  )
  const pairRank = Object.keys(rankToCards).find(
    (k) => rankToCards[Number(k)].length === 2
  )
  if (threeRank && pairRank) {
    return {
      score: scores.find((s) => s.type === "Full")!,
      cards: [
        ...rankToCards[Number(threeRank)],
        ...rankToCards[Number(pairRank)],
      ],
    }
  }

  // Couleur (hors quinte flush)
  if (isFlush)
    return {
      score: scores.find((s) => s.type === "Couleur")!,
      cards: hand.filter((c) => c.suit === suits[0]),
    }

  // Quinte (toutes couleurs)
  const straightCards = findStraightCards(cardInfos)
  if (straightCards)
    return {
      score: scores.find((s) => s.type === "Quinte")!,
      cards: straightCards,
    }

  // Brelan
  if (threeRank)
    return {
      score: scores.find((s) => s.type === "Brelan")!,
      cards: rankToCards[Number(threeRank)],
    }

  // Double paire
  const pairRanks = Object.keys(rankToCards).filter(
    (k) => rankToCards[Number(k)].length === 2
  )
  if (pairRanks.length === 2) {
    const cards = [
      ...rankToCards[Number(pairRanks[0])],
      ...rankToCards[Number(pairRanks[1])],
    ]
    return { score: scores.find((s) => s.type === "Double paire")!, cards }
  }

  // Paire
  if (pairRanks.length === 1)
    return {
      score: scores.find((s) => s.type === "Paire")!,
      cards: rankToCards[Number(pairRanks[0])],
    }

  // Carte haute : renvoyer la carte la plus haute
  const highest = [...hand].sort((a, b) => getRankNum(b) - getRankNum(a))[0]
  return {
    score: scores.find((s) => s.type === "Carte haute")!,
    cards: [highest],
  }
}
