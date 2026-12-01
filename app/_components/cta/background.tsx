import styles from "./background.module.css";

export default function Background() {
  return (
    <div className={styles.animationWrapper}>
      <div className={styles.particle1}></div>
      <div className={styles.particle2}></div>
      <div className={styles.particle3}></div>
      <div className={styles.particle4}></div>
    </div>
  );
}
