import SiteNav from "./SiteNav";
import HeroVideoTitle from "./HeroVideoTitle";
import styles from "./Hero2.module.css";

export default function GSMHeroCinematic() {
  return (
    <div className={styles.heroStage}>
      <section id="home" className={styles.hero} aria-labelledby="hero-title">
        <SiteNav current="/" />

        <div className={styles.content}>
          <p className={styles.eyebrow}>Media / Marketing / Production</p>
          <HeroVideoTitle />
        </div>
      </section>
    </div>
  );
}
