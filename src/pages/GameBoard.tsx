import { useEffect, useState, useRef } from "react"
import type { Card } from "../components/Card"
import Hand from "../components/Hand"
import useDeck from "../hooks/useDeck"
import useScore from "../hooks/useScore"
import type { Score } from "../components/ScoreBoard"
import ScoreBoard from "../components/ScoreBoard"
import audioManager, {
  initBackgroundMusic,
  toggleBackgroundMusic,
} from "../utills/audioManager"
import HandList from "../components/HandList"
import HandRules from "../components/HandRules"
import MuteButton from "../components/MuteButton"
import Deck from "../components/Deck"
import Discard from "../components/Discard"
import deckStyles from "../styles/Deck.module.css"
import audioStyles from "../styles/Audio.module.css"
import Balatro from "../components/Balatro"
import styles from "../styles/GameBoard.module.css"
import backGroundMusic from "../assets/music/background.mp3"
import PlayButton from "../components/PlayButton"

export function GameBoard() {
  const { drawCards, addCardsToBottom } = useDeck(true)
  const [hand, setHand] = useState<Card[]>([])
  const [scores, setScores] = useState<Score[]>([])
  const { evaluateHands } = useScore()
  const [cardBefore, setCardBefore] = useState<Card>()
  const destRef = useRef<HTMLDivElement | null>(null)
  const startRef = useRef<HTMLDivElement | null>(null)
  const didDrawRef = useRef(false)
  const bgAudioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (didDrawRef.current) return
    didDrawRef.current = true
    setHand(drawCards(5))
  }, [drawCards])

  useEffect(() => {
    const cleanup = initBackgroundMusic(backGroundMusic, bgAudioRef)
    return cleanup
  }, [])

  const toggleMute = () => {
    const newMuted = !audioManager.getMuted()
    audioManager.setMuted(newMuted)
    if (bgAudioRef.current) bgAudioRef.current.muted = newMuted
  }
  return (
    <>
      <div>
        <Balatro isRotate={false} mouseInteraction={false} pixelFilter={2000} />
        <div className={audioStyles.container}>
          <div className={audioStyles.controlsRow}>
            <span className={audioStyles.text}>Volume</span>
            <input
              className={audioStyles.range}
              id="volumeInput"
              aria-label="volume"
              type="range"
              min={0}
              max={1}
              step={0.01}
              onChange={(e) => {
                const v = Number(e.target.value)
                audioManager.setVolume(v)
                if (bgAudioRef.current) bgAudioRef.current.volume = v
              }}
            />
            <MuteButton toggleMute={toggleMute} />
            <PlayButton togglePlay={() => toggleBackgroundMusic(bgAudioRef)} />
          </div>
        </div>
        <div className={styles.gameBoard}>
          <ScoreBoard scores={scores} />
          <Hand
            hand={hand}
            changeHand={setHand}
            handleEvaluate={() => {
              setScores((prev) => [...prev, evaluateHands(hand).score])
            }}
            setCardBefore={setCardBefore}
            startRef={startRef}
            destRef={destRef}
            drawCards={drawCards}
            addCardsToBottom={addCardsToBottom}
          />
          <div className={deckStyles.deck}>
            <Deck startRef={startRef} />
            <Discard destRef={destRef} cardBefore={cardBefore} />
          </div>
        </div>
        <HandRules />
        <HandList scores={scores} />
      </div>
    </>
  )
}
