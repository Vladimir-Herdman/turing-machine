import styles from './TuringInfo.module.css'


export default function TuringInfo() {
  return (
    <div className={styles.overall}>
      <div className={styles.headshot}>
        <h2>Alan Mathison Turing</h2>
        <img src="src/assets/Alan-Turing-Headshot.webp" alt="A headshot of Alan Turing" />
      </div>
    </div>
  );
}
