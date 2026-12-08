import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ClientWork from "../components/ClientWork";
import Footer from "../components/Footer";
import Process from "../components/Process";
import ProjectInquiry from "../components/ProjectInquiry";
import Services from "../components/Services";
import SiteNav from "../components/SiteNav";
import Testimonials from "../components/Testimonials";
import WhatWeDo from "../components/WhatWeDo";
import WhoItsFor from "../components/WhoItsFor";
import WhyShortForm from "../components/WhyShortForm";
import styles from "./page.module.css";

const sections = {
  services: {
    title: "Integrated Marketing Communication & Services", label: "Our Services", heading: "Integrated Marketing", emphasis: "Communication",
    description: "Our primary service brings brand strategy, creative production, social media, paid campaigns and digital solutions together around your business goals.",
  },
  "our-work": {
    title: "Our Work", label: "Portfolio", heading: "Our", emphasis: "Work",
    description: "Meet the brands and institutions we’ve worked with across education, healthcare and aviation.",
  },
  about: {
    title: "About Us", label: "Global Studio Media", heading: "Your Media & Production", emphasis: "Partner",
    description: "Based in Trivandrum, we work with founders and in-house teams to build a media and marketing plan around what their business needs.",
  },
  team: {
    title: "Our Team", label: "How We Work", heading: "The GSM", emphasis: "Team",
    description: "Strategy, creative, production and digital specialists work together around a shared brief.",
  },
  blog: {
    title: "Media & Marketing Blog", label: "GSM Blog", heading: "Media & Marketing", emphasis: "Insights",
    description: "Practical guidance for planning campaigns and briefing creative production.",
  },
  contact: {
    title: "Contact & Project Inquiries", label: "Get in Touch", heading: "Let’s Talk About", emphasis: "Your Project",
    description: "Share what you want to achieve, and we’ll discuss the right media, marketing or production support for your project.",
  },
} as const;

type Section = keyof typeof sections;
type PageProps = { params: Promise<{ section: string }> };

const disciplines = [
  ["Strategy & Communication", "Audience research, positioning and campaign planning that connect your message across channels."],
  ["Creative & Production", "Campaign design, scripting, photography, video and podcast production, with shoot support scoped to the project."],
  ["Digital & Performance", "Web development, digital integrations, paid media and reporting to improve how campaigns perform."],
] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

function findSection(section: string): Section {
  if (!Object.hasOwn(sections, section)) notFound();
  return section as Section;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const section = findSection((await params).section);
  const page = sections[section];
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: `${page.title} | Global Studio Media`,
      description: page.description,
      url: `/${section}/`,
      siteName: "Global Studio Media",
      images: ["/hero-studio.webp"],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: ["/hero-studio.webp"] },
    alternates: { canonical: `/${section}/` },
  };
}

export default async function SectionPage({ params }: PageProps) {
  const section = findSection((await params).section);
  const page = sections[section];

  return (
    <div className={styles.page}>
      <main>
        <div className={styles.grid}>
          <header className={styles.header}><SiteNav current={`/${section}`} /></header>
          <section className={styles.banner} aria-labelledby="page-title">
            <div className={styles.inner}>
              <p className={styles.eyebrow}>{page.label}</p>
              <h1 id="page-title">{page.heading} <span>{page.emphasis}</span></h1>
              <p className={styles.description}>{page.description}</p>
            </div>
          </section>
        </div>
        {section === "services" && <><Services /><WhyShortForm /><Process /><Testimonials /></>}
        {section === "our-work" && <ClientWork />}
        {section === "about" && <><WhatWeDo /><WhoItsFor /></>}
        {section === "team" && (
          <section className={styles.grid} aria-labelledby="disciplines-title">
            <div className={styles.inner}>
              <h2 id="disciplines-title">How the Team Works Together</h2>
              <div className={styles.cards}>
                {disciplines.map(([title, description]) => (
                  <article className={styles.card} key={title}><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
              <Link href="/services" className={styles.link}>Explore Our Services <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </section>
        )}
        {section === "blog" && (
          <section className={styles.grid} aria-labelledby="blog-title">
            <div className={styles.inner}>
              <h2 id="blog-title">From the Studio</h2>
              <div className={styles.cards}>
                <article className={styles.card}>
                  <h3>How to Write a Production Brief</h3>
                  <p>Start with the audience, the action you want them to take, and where the work will run. List the formats you need, from vertical clips to a longer edit, and note who will approve the script and final delivery. Share your launch date and budget so the production team can scope the shoot.</p>
                </article>
                <article className={styles.card}>
                  <h3>Give Every Campaign Channel a Job</h3>
                  <p>Choose a shared message, then decide what each channel should do. Social content can introduce the idea, a landing page can explain the offer, and paid media can reach a defined audience. Pick a measure for each job and review the results together before planning the next campaign.</p>
                </article>
              </div>
            </div>
          </section>
        )}
        {section === "contact" && <ProjectInquiry />}
      </main>
      <Footer />
    </div>
  );
}
