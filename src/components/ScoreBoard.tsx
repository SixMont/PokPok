import { useEffect } from "react";
import styles from "../styles/ScoreBoard.module.css"

export type Score = {
  type: string;
  score: number;
};

export default function ScoreBoard({ scores }: { scores: Score[] }) {

  const scoreTotal = (scores || []).reduce((total, score) => total + score.score, 0);

  useEffect(() => {
    document.title = `PokPok - Score: ${scoreTotal} pts`;
  }, [scoreTotal]);

  return (
    <div className={styles.score}>
      <div className={styles.scoreBox}>Score total = {scoreTotal} pts</div>
    </div>
  )
}