import type { Score } from "./ScoreBoard"
import styles from "../styles/HandList.module.css"
import drawerStyles from "../styles/Drawers.module.css"
import { useState } from "react"
import DrawerButton from "./DrawerButton"

export default function HandList({ scores }: { scores: Score[] }) {
  const [rightOpen, setRightOpen] = useState(false)

  return (
    <div>
      <div
        className={`${drawerStyles.drawer} ${drawerStyles.right} ${
          rightOpen ? drawerStyles.open : ""
        }`}
        aria-hidden={!rightOpen}
      >
        <div className={styles.handList}>
          <ul>
            {scores.length === 0 ? (
              <li className={styles.empty}>Pas de main encore jouée</li>
            ) : (
              scores.map((score, index) => (
                <li key={index}>
                  {score.type} = {score.score} pts
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
      <div className={`${drawerStyles.toggleBtn} ${drawerStyles.toggleRight}`}>
        <DrawerButton
          name="Hand List"
          onClick={() => setRightOpen((v) => !v)}
          side="right"
        />
      </div>
    </div>
  )
}
