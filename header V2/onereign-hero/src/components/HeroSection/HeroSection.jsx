import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section id="hero" className={styles.hero} aria-label="OneReign hero">
      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
      <div className={styles.badge} aria-hidden="true">Est. 2024</div>
      <p className={styles.heroDescriptor}>
        Digital design studio
      </p>
    </section>
  );
}
