import { scores } from "../utills/pokerRules"
import styles from "../styles/HandRules.module.css"
import carteHaute from "../assets/image/carteHaute.png"
import paire from "../assets/image/paire.png"
import doublePaire from "../assets/image/doublePaire.png"
import brelan from "../assets/image/brelan.png"
import quinte from "../assets/image/quinte.png"
import couleur from "../assets/image/couleur.png"
import fullImg from "../assets/image/full.png"
import carre from "../assets/image/carré.png"
import quinteFlush from "../assets/image/quinteFlush.png"
import quinteFlushRoyale from "../assets/image/quinteFlushRoyale.png"
import drawerStyles from "../styles/Drawers.module.css"
import { useState } from "react"
import DrawerButton from "./DrawerButton"

const HandRulesImages: { [key: string]: string } = {
  "Carte haute": carteHaute,
  Paire: paire,
  "Double paire": doublePaire,
  Brelan: brelan,
  Quinte: quinte,
  Couleur: couleur,
  Full: fullImg,
  Carré: carre,
  "Quinte flush": quinteFlush,
  "Quinte flush royale": quinteFlushRoyale,
}

export default function HandRules() {
  const [leftOpen, setLeftOpen] = useState(false)

  return (
    <div>
      <div
        className={`${drawerStyles.drawer} ${drawerStyles.left} ${
          leftOpen ? drawerStyles.open : ""
        }`}
        aria-hidden={!leftOpen}
      >
        <div className={styles.handRules}>
          <ul>
            {scores.map((s, i) => (
              <li key={i}>
                <span>{s.type}</span>
                <a
                  href={HandRulesImages[s.type]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={HandRulesImages[s.type]}
                    alt={s.type}
                    className={styles.preview}
                  />
                </a>
                <span>{s.score} pts</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`${drawerStyles.toggleBtn} ${drawerStyles.toggleLeft}`}>
        <DrawerButton
          name="Hand Rules"
          onClick={() => setLeftOpen((v) => !v)}
          side="left"
        />
      </div>
    </div>
  )
}
