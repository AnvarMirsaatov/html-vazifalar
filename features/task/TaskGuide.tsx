import type { Guide } from "@/vazifalar/model";
import styles from "./task.module.css";

export default function TaskGuide({ guide }: { guide: Guide }) {
  return (
    <details className={styles.guide}>
      <summary>
        <span className={styles.heading}>Namuna</span>
        <span className={styles.trigger}>
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14" />
          </svg>
          Qo‘llanma
          <svg
            className={styles.chevron}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="m3 6 5 5 5-5" />
          </svg>
        </span>
      </summary>
      <div className={styles.panel}>
        <div>
          <small>QIYIN QISM</small>
          <h2>{guide.topic}</h2>
          <p>{guide.explanation}</p>
        </div>
        <div className={styles.example}>
          <small>O‘XSHASH MISOL</small>
          <pre>
            <code>{guide.example}</code>
          </pre>
        </div>
        <p className={styles.check}>
          <b>Sinab ko‘ring</b> {guide.check}
        </p>
      </div>
    </details>
  );
}
