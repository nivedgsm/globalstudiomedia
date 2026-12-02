import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "./components/SiteNav";
import styles from "./[section]/page.module.css";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page could not be found. Return to the Global Studio Media homepage.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <header className={styles.header}><SiteNav current="" /></header>
        <main className={styles.banner}>
          <div className={styles.inner}>
            <p className={styles.eyebrow}>404</p>
            <h1>Page <span>Not Found</span></h1>
            <p className={styles.description}>This page may have moved or the address may be incorrect.</p>
            <Link href="/" className={styles.link}>Back to Home</Link>
          </div>
        </main>
      </div>
    </div>
  );
}
