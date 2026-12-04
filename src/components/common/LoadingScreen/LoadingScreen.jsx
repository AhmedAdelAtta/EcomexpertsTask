import styles from "./LoadingScreen.module.css";

export default function LoadingScreen() {
  return (
    <main
      className={styles.container}
      aria-busy="true"
      aria-label="Loading security system builder"
    >
      <div className={styles.layout} aria-hidden="true">
        <div className={styles.builder}>
          <div className={styles.heading} />

          <div className={styles.cards}>
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className={styles.card} />
            ))}
          </div>
        </div>

        <div className={styles.review}>
          <div className={styles.heading} />

          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className={styles.row} />
          ))}
        </div>
      </div>

      <p className={styles.message} role="status">
        Preparing your security system...
      </p>
    </main>
  );
}
