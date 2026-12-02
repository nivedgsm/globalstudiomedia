import { ArrowDown, ArrowRight } from "lucide-react";
import SiteNav from "./SiteNav";
import styles from "./Hero2.module.css";

export default function GSMHeroCinematic() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <SiteNav current="/" />

      <div className={styles.content}>
        <p className={styles.eyebrow}>Media · Marketing · Production</p>
        <h1 id="hero-title">Strategic Media for<br />Brands that <span>Lead.</span></h1>
        <p className={styles.description}>
          We help brands build visibility, connect with audiences and grow through strategy, content and integrated communication.
        </p>
        <div className={styles.actions}>
          <a href="/services" className={styles.primary}>
            Explore Our Services <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="/our-work/" className={styles.showreel}>View Our Work <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>

      <a href="#about" className={styles.scroll} aria-label="Scroll to About">
        <ArrowDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
