"use client";

import { ArrowLeft, ArrowRight, BriefcaseBusiness, GraduationCap, HeartPulse, Plane, School } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import styles from "./ClientWork.module.css";

const clients = [
  { name: "Nizamia Public School", industry: "Education", icon: School, image: "school.webp", logo: "nizamia.webp" },
  { name: "Inspirit Solutions", industry: "Education", icon: BriefcaseBusiness, image: "inspirit.webp", logo: null },
  { name: "Rewaq Hospital", industry: "Healthcare", icon: HeartPulse, image: "hospital.webp", logo: null },
  { name: "Godzone Foreign Studies", industry: "Education", icon: GraduationCap, image: null, logo: "godzone.webp" },
  { name: "Akhurath Aviation", industry: "Aviation", icon: Plane, image: null, logo: "akhurath (1).webp" },
];

export default function ClientWork() {
  const track = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = track.current;
    if (!list) return;

    const middle = list.children[clients.length];
    const first = list.children[0];
    const cycleWidth = () => middle.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const jumpTo = (left: number) => list.scrollTo({ left, behavior: "instant" });

    jumpTo(cycleWidth());

    function loopAtBoundary() {
      if (!list) return;
      const cycle = cycleWidth();
      if (!cycle) return;

      if (list.scrollLeft <= 1) jumpTo(list.scrollLeft + cycle);
      else if (list.scrollLeft >= cycle * 2 - 1) jumpTo(list.scrollLeft - cycle);
    }

    list.addEventListener("scrollend", loopAtBoundary);
    return () => list.removeEventListener("scrollend", loopAtBoundary);
  }, []);

  function scrollProjects(direction: number) {
    const list = track.current;
    if (!list) return;

    const [first, second] = Array.from(list.children);
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const cycle = step * clients.length;
    const current = list.scrollLeft;

    if (direction < 0 && current <= 1) list.scrollTo({ left: current + cycle, behavior: "instant" });
    if (direction > 0 && current >= cycle * 2 - 1) list.scrollTo({ left: current - cycle, behavior: "instant" });
    list.scrollBy({ left: direction * step });
  }

  return (
    <section id="our-work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.inner}>
        <div className={styles.work}>
          <div>
            <p className={styles.eyebrow}>Our Work</p>
            <h2 id="work-title">Ideas in <span>Action</span></h2>
            <p className={styles.intro}>Explore some of the brands and institutions we’ve worked with across education, healthcare and aviation.</p>
            <a className={styles.clientLink} href="#clients">View Our Clients <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className={styles.gallery}>
            <ul ref={track} className={styles.track} id="work-cards" aria-label="Featured clients" tabIndex={0}>
              {[...clients, ...clients, ...clients].map(({ name, industry, icon: Icon, image }, index) => (
                <li key={index} className={styles.card} aria-hidden={index < clients.length || index >= clients.length * 2 || undefined}>
                  {image ? (
                    // The client name below identifies the photo.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={styles.cardImage} src={`/images/clients/${image}`} alt="" loading="lazy" />
                  ) : (
                    <Icon size={58} strokeWidth={1} aria-hidden="true" />
                  )}
                  <div>
                    <h3>{name}</h3>
                    <p>{industry}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.controls}>
              <button type="button" aria-label="Scroll to previous clients" aria-controls="work-cards" onClick={() => scrollProjects(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" aria-label="Scroll to next clients" aria-controls="work-cards" onClick={() => scrollProjects(1)}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </div>

        <div id="clients" className={styles.clients}>
          <p className={styles.eyebrow}>Trusted By</p>
          <h2>Brands That Believe <span>in Us</span></h2>
          <ul className={styles.clientList}>
            {clients.map(({ name, logo }) => (
              <li key={name}>
                {logo ? (
                  <div className={styles.logoTile}>
                    <Image src={`/images/logo/${encodeURIComponent(logo)}`} alt={name} width={160} height={160} unoptimized />
                  </div>
                ) : name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
