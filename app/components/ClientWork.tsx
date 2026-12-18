"use client";

import { ArrowLeft, ArrowRight, BriefcaseBusiness, GraduationCap, HeartPulse, Pause, Plane, Play, School } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./ClientWork.module.css";

const clients = [
  { name: "Nizamia Public School", industry: "Education", icon: School, image: "school.webp" },
  { name: "Inspirit Solutions", industry: "Education", icon: BriefcaseBusiness, image: "inspirit.webp" },
  { name: "Rewaq Hospital", industry: "Healthcare", icon: HeartPulse, image: "hospital.webp" },
  { name: "Godzone Foreign Studies", industry: "Education", icon: GraduationCap, image: null },
  { name: "Akhurath Aviation", industry: "Aviation", icon: Plane, image: null },
];

const logos = [
  { name: "GVS Cargo & Logistics", file: "logo-1.png", width: 662, height: 377, tone: "slate" },
  { name: "Kerala Transport", file: "logo-2.png", width: 2172, height: 724, scale: 1.08 },
  { name: "Global Vision Solutions", file: "logo-3.png", width: 1916, height: 821, scale: 1.08 },
  { name: "Saffary", file: "logo-4.jpeg", width: 1280, height: 426 },
  { name: "Shaheen Express", file: "logo-5.png", width: 1920, height: 987, tone: "dark", scale: 1.17 },
  { name: "Al Shaheen Manpower", file: "logo-6.jpg", width: 492, height: 359 },
  { name: "Company logo with a double-F monogram", file: "logo-7.png", width: 1386, height: 1135, scale: 1.24 },
  { name: "Hero", file: "logo-8.png", width: 2172, height: 724, scale: 1.08 },
  { name: "Akhurath Aviation", file: "logo-9.png", width: 2000, height: 2000, scale: 1.18 },
  { name: "Godzone Foreign Studies", file: "logo-10.webp", width: 480, height: 480, scale: 2.9 },
  { name: "Nizamia Public School", file: "logo-11.png", width: 2000, height: 2000, scale: 2.55 },
  { name: "Rewaq Hospital", file: "logo-12.png", width: 2000, height: 2000, tone: "dark", scale: 3.05 },
];

export default function ClientWork({ showGallery = true }: { showGallery?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [logosPaused, setLogosPaused] = useState(false);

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
  }, [showGallery]);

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
    <section id="our-work" className={styles.section} aria-labelledby={showGallery ? "work-title" : "clients-title"}>
      <div className={styles.inner}>
        {showGallery && <div className={styles.work}>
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
        </div>}

        <section id="clients" className={styles.clients} aria-labelledby="clients-title">
          <div className={styles.clientsHeader}>
            <h2 id="clients-title">Our <span>Clients</span></h2>
            {/* <button
              type="button"
              className={styles.marqueeToggle}
              aria-label={logosPaused ? "Play logo marquee" : "Pause logo marquee"}
              aria-controls="client-logo-marquee"
              onClick={() => setLogosPaused((paused) => !paused)}
            >
              {logosPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              {logosPaused ? "Play" : "Pause"}
            </button> */}
          </div>
          <div id="client-logo-marquee" className={styles.marquee}>
            <div className={styles.logoTrack} data-paused={logosPaused}>
              {[false, true].map((copy) => (
                <ul key={copy ? "copy" : "original"} className={styles.logoList} role="list" aria-hidden={copy || undefined}>
                  {logos.map(({ file, name, width, height, tone, scale }) => (
                    <li key={file} className={styles.logoTile} data-tone={tone}>
                      <Image
                        src={`/images/logo/${file}`}
                        alt={copy ? "" : name}
                        width={width}
                        height={height}
                        unoptimized
                        className={styles.logoImage}
                        style={{ scale }}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
