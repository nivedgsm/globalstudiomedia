"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Fragment, useId, useRef, useState } from "react";
import styles from "./Hero2.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

const clientPortalUrl = "https://content-calendar-frontend-six.vercel.app/login";

export default function SiteNav({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const linksId = useId();
  const actionsId = useId();
  const closeMenu = () => setOpen(false);

  return (
    <nav className={styles.nav} aria-label="Main navigation" data-open={open} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        closeMenu();
        toggle.current?.focus();
      }
    }}>
      <Link href="/" className={`${styles.heroBrand} ${styles.mobileBrand}`} aria-label="Global Studio Media home" onClick={closeMenu}>GSM</Link>
      <button ref={toggle} type="button" className={styles.menuToggle} aria-expanded={open} aria-controls={`${linksId} ${actionsId}`} onClick={() => setOpen(!open)}>
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <ul className={styles.links} id={linksId}>
        {navigation.map(({ label, href }, index) => (
          <Fragment key={href}>
            {index === 3 && (
              <li className={styles.desktopBrand}>
                <Link href="/" className={styles.heroBrand} aria-label="Global Studio Media home" onClick={closeMenu}>GSM</Link>
              </li>
            )}
            <li><Link href={href} aria-current={current === href ? "page" : undefined} onClick={closeMenu}>{label}</Link></li>
          </Fragment>
        ))}
      </ul>
      <div className={styles.navActions} id={actionsId}>
        <a href={clientPortalUrl} className={styles.portal} onClick={closeMenu}>
          <span>Client Portal</span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
