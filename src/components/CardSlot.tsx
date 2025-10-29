import type { Card } from "./Card"
import CardView from "./Card"
import styles from "../styles/CardSlot.module.css"
import { useRef, useState } from "react"
import { motion } from "motion/react"
import { createPortal } from "react-dom"

type AnimationState = "discard" | "take" | "idle"

type CardSlotProps = {
  card: Card
  electric?: boolean
  exchangeCard: () => void
  setCardBefore: (card: Card) => void
  startRef: React.RefObject<HTMLDivElement | null>
  destRef: React.RefObject<HTMLDivElement | null>
  requestAnimationStart: () => boolean
  endAnimation: () => void
}

export default function CardSlot({
  card,
  electric,
  exchangeCard,
  setCardBefore,
  startRef,
  destRef,
  requestAnimationStart,
  endAnimation,
}: CardSlotProps) {
  const duration = 0.5
  const ref = useRef<HTMLDivElement | null>(null)
  const [animationData, setAnimationData] = useState<{
    startPos: { x: number; y: number }
    endPos: { x: number; y: number }
  } | null>(null)
  const [animationState, setAnimationState] = useState<AnimationState>("idle")
  const [isFlipped, setIsFlipped] = useState(false)
  const [isEmpty, setIsEmpty] = useState(false)

  const handleClick = () => {
    console.log("CardSlot clicked")

    // Request global animation lock from parent. If denied, ignore the click.
    if (!requestAnimationStart()) {
      console.log("Animation locked - ignoring click")
      return
    }

    // Récupérer les positions AVANT de set l'état
    const refRect = ref.current?.getBoundingClientRect()
    const startRect = startRef.current?.getBoundingClientRect()
    const destRect = destRef.current?.getBoundingClientRect()

    if (!startRect || !refRect || !destRect) {
      console.error("Impossible de récupérer les positions")
      // release lock if we couldn't continue
      endAnimation()
      return
    }

    const startPosition = {
      x: startRect.left,
      y: startRect.top,
    }

    const destPosition = {
      x: destRect.left,
      y: destRect.top,
    }

    const refPosition = {
      x: refRect.left,
      y: refRect.top,
    }

    // Animation de la carte depuis la main vers la défausse

    setAnimationData({
      startPos: refPosition,
      endPos: destPosition,
    })

    setAnimationState("discard")
    setIsEmpty(true)

    setTimeout(() => {
      setCardBefore(card)
      setAnimationData(null) // Nettoyer l'animation
      exchangeCard()

      // Animation de la carte depuis la deck vers la main

      setAnimationState("take")
      setAnimationData({
        startPos: startPosition,
        endPos: refPosition,
      })

      setIsFlipped(true)

      // À mi-parcours (90deg), basculer isHidden
      setTimeout(() => {
        setIsFlipped(false)
      }, (duration * 1000) / 2)

      // Attendre la fin de l'animation avant d'échanger la carte
      setTimeout(() => {
        setAnimationData(null) // Nettoyer l'animation
        setIsFlipped(false)
        exchangeCard()
        setIsEmpty(false)
        setAnimationState("idle")
        // release global animation lock
        endAnimation()
      }, duration * 1000)
    }, duration * 1000)
  }

  return (
    <>
      <div className={styles.slot} onClick={handleClick} ref={ref}>
        <div className={styles.slotInner}>
          {!isEmpty ? (
            <CardView card={card} electric={electric} isHidden={false} />
          ) : (
            <div className={styles.emptyPlaceholder} aria-hidden="true" />
          )}
        </div>
      </div>

      {/* discard a card */}
      {animationData &&
        animationState === "discard" &&
        createPortal(
          <motion.div
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              pointerEvents: "none",
              zIndex: 9999,
            }}
            initial={{
              x: animationData.startPos.x,
              y: animationData.startPos.y,
            }}
            animate={{
              x: animationData.endPos.x,
              y: animationData.endPos.y,
            }}
            transition={{
              duration: duration,
              ease: "easeInOut",
            }}
          >
            <CardView card={card} electric={electric} isHidden={isFlipped} />
          </motion.div>,
          document.body
        )}

      {/* take a card */}
      {animationData &&
        animationState === "take" &&
        createPortal(
          <motion.div
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              pointerEvents: "none",
              zIndex: 9999,
            }}
            initial={{
              x: animationData.startPos.x,
              y: animationData.startPos.y,
            }}
            animate={{
              x: animationData.endPos.x,
              y: animationData.endPos.y,
            }}
            transition={{
              duration: duration,
              ease: "easeInOut",
            }}
          >
            {/* Conteneur interne pour la rotation (ne pas affecter x/y) */}
            <motion.div
              style={{
                transformStyle: "preserve-3d",
              }}
              initial={{
                transform: "rotate3d(1, 0, 0, 180deg)",
              }}
              animate={{
                transform: "rotate3d(1, 0, 0, 0deg)",
              }}
              transition={{
                duration: duration,
                ease: "easeInOut",
              }}
            >
              <CardView card={card} electric={electric} isHidden={isFlipped} />
            </motion.div>
          </motion.div>,
          document.body
        )}
    </>
  )
}
