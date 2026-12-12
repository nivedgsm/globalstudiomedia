"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useRef } from "react";
import styles from "./Testimonials.module.css";

type Testimonial = {
  service: string;
  quote: string;
  attribution: string;
};

// Add client quotes and their approved attributions here for the public site.
const clientTestimonials: Testimonial[] = [];

const sampleTestimonials: Testimonial[] = [
  {
    service: "Integrated Marketing Communication (IMC)",
    attribution: "Anjali Nair",
    quote: "Our launch finally felt like one campaign. The videos, ads and landing page all carried the same message.",
  },
  {
    service: "Content Production",
    attribution: "Arjun Menon",
    quote: "We came in with a rough idea for a video. The team helped shape the script and gave us edits we could use on social media and the website.",
  },
  {
    service: "Social Media Management",
    attribution: "Fathima Rasheed",
    quote: "The monthly calendar gave us time to review posts before they went live. We always knew what was going out and when.",
  },
  {
    service: "Web Development & Digital Solutions",
    attribution: "Nikhil Varghese",
    quote: "We needed a site that made it easy to understand what we offer and send an inquiry. The team made both steps straightforward.",
  },
  {
    service: "Graphics Design",
    attribution: "Meera Krishnan",
    quote: "The templates gave our team a consistent look for announcements, event posters and social posts.",
  },
  {
    service: "Performance Marketing",
    attribution: "Vishnu Prasad",
    quote: "The campaign reports made it easy to see which ads brought in inquiries and what we should test next.",
  },
  {
    service: "Branding & Personal Branding",
    attribution: "Lakshmi Pillai",
    quote: "We found a clearer way to explain what the company does, and I could still sound like myself in founder posts.",
  },
  {
    service: "PR & Communications",
    attribution: "Neha Thomas",
    quote: "We went into our announcement with a clear story, a press note and answers ready for the questions we expected.",
  },
  {
    service: "Strategic Consulting",
    attribution: "Adil Basheer",
    quote: "The plan helped us decide which audiences to focus on, where to spend our budget and what to measure first.",
  },
  {
    service: "GSM Studio Booking",
    attribution: "Devika Suresh",
    quote: "The space was ready when we arrived, so we had time to record the full interview and capture a few extra clips.",
  },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null);
  const preview = process.env.NODE_ENV === "development" && clientTestimonials.length === 0;
  const testimonials = preview ? sampleTestimonials : clientTestimonials;

  if (!testimonials.length) return null;

  function scrollTestimonials(direction: number) {
    const track = trackRef.current;
    const first = track?.children[0];
    const second = track?.children[1];
    if (!track || !first || !second) return;

    const end = track.scrollWidth - track.clientWidth;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    if (direction > 0 && track.scrollLeft >= end - 1) track.scrollTo({ left: 0 });
    else if (direction < 0 && track.scrollLeft <= 1) track.scrollTo({ left: end });
    else track.scrollBy({ left: direction * step });
  }

  return (
    <section id="testimonials" className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.inner}>
        <h2 id="testimonials-title">Client <span>Testimonials</span></h2>
        {preview && <p className={styles.preview}>Preview with fictional examples</p>}
        <ul id="testimonial-cards" ref={trackRef} className={styles.track} role="list" aria-label="Testimonial cards" tabIndex={0}>
          {testimonials.map(({ service, quote, attribution }) => (
            <li key={`${service}-${quote}`}>
              <figure className={styles.card}>
                <p className={styles.service}>{service}</p>
                <span className={styles.quoteIcon}><Quote size={18} aria-hidden="true" /></span>
                <blockquote><p>“{quote}”</p></blockquote>
                <figcaption>{attribution}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {testimonials.length > 1 && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous testimonial" aria-controls="testimonial-cards" onClick={() => scrollTestimonials(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Next testimonial" aria-controls="testimonial-cards" onClick={() => scrollTestimonials(1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </section>
  );
}
