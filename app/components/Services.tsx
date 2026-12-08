// const services = [
//   {
//     title: "Content Production",
//     desc: "Scripting, presenter-led and faceless reels, podcast clips, long-form video and graphics for campaigns.",
//     tag: "Graphics Design",
//   },
//   {
//     title: "Social Media Management",
//     desc: "Platform strategy, content calendars, publishing and reporting, plus paid social, creative testing and lead generation.",
//     tag: "Performance Marketing",
//   },
//   {
//     title: "Branding & Personal Branding",
//     desc: "Talking-head reels with clean cuts, subtitles, and pacing optimized for retention.",
//     tag: "PR & Communications",
//   },
//   {
//     title: "Web Development & Digital Solutions",
//     desc: "Custom-coded websites, landing pages, SEO foundations and integrations, guided by your audience and business goals.",
//     tag: "Strategic Consulting",
//   },
// ];

// export default function Services() {
//   return (
//     <section
//   id="services"
//   className="min-h-screen flex items-center bg-black px-6 pt-32"
// >
//       <div className="max-w-6xl mx-auto w-full">

//         {/* Heading */}
//         <div className="mb-20 max-w-3xl">
//           <h2 className="text-4xl md:text-5xl font-bold text-white">
//             What We <span className="text-red-500">Create</span>
//           </h2>
//           <p className="mt-6 text-gray-400 text-lg">
//             Specialized short-form formats engineered for Instagram Reels performance.
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid md:grid-cols-2 gap-12">
//           {services.map((s, i) => (
//             <div
//               key={i}
//               className="group relative p-10 rounded-2xl border border-white/10
//                          bg-gradient-to-br from-white/[0.03] to-transparent
//                          transition-all duration-300
//                          hover:-translate-y-1 hover:border-red-500/40
//                          hover:shadow-xl hover:shadow-red-600/10"
//             >
//               {/* Tag */}
//               <span className="inline-block mb-6 px-3 py-1 text-xs rounded-full
//                                bg-red-500/10 text-red-400 tracking-wide">
//                 {s.tag}
//               </span>

//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 {s.title}
//               </h3>

//               <p className="text-gray-400 leading-relaxed max-w-md">
//                 {s.desc}
//               </p>

//               {/* Accent Line */}
//               <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-500 transition-all duration-300 group-hover:w-full rounded-b-2xl" />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const creations = [
  {
    tag: "Graphics Design",
    title: "Content Production",
    desc: "Scripting, presenter-led and faceless reels, podcast clips, long-form video and graphics for campaigns.",
    num: "01",
    metric: "Video, podcasts and design",
  },
  {
    tag: "Performance Marketing",
    title: "Social Media Management",
    desc: "Platform strategy, content calendars, publishing and reporting, plus paid social, creative testing and lead generation.",
    num: "02",
    metric: "Organic and paid media",
  },
  {
    tag: "PR & Communications",
    title: "Branding & Personal Branding",
    desc: "Brand positioning, messaging, founder thought leadership and media-facing materials. PR scope is agreed per project.",
    num: "03",
    metric: "Brand and founder visibility",
  },
  {
    tag: "Strategic Consulting",
    title: "Web Development & Digital Solutions",
    desc: "Custom-coded websites, landing pages, SEO foundations and integrations, guided by your audience and business goals.",
    num: "04",
    metric: "Digital strategy and execution",
  },
];

export default function WhatWeCreate() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700;900&family=Red+Hat+Text:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .wwc-section {
          font-family: 'Red Hat Display', sans-serif;
          background: #050505;
          color: #fff;
          padding: 120px 72px;
          position: relative;
          overflow: hidden;
        }

        .wwc-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }

        /* right edge red glow */
        .wwc-section::after {
          content: '';
          position: absolute;
          right: 0; top: 20%; bottom: 20%;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #B72524, transparent);
          opacity: 0.5;
        }

        .wwc-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ── HEADER ── */
        .wwc-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 72px;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .wwc-header.show { opacity: 1; transform: translateY(0); }

        .wwc-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .eyebrow-line { width: 32px; height: 2px; background: #B72524; border-radius: 2px; }
        .eyebrow-text {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #B72524;
        }

        .wwc-title {
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -2px;
          color: #fff;
        }
        .wwc-title span { color: #B72524; }

        .wwc-subtitle {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 15px;
          font-weight: 400;
          color: rgba(255,255,255,0.4);
          max-width: 300px;
          line-height: 1.7;
          text-align: right;
        }

        .wwc-featured {
          margin-bottom: 48px;
          padding: clamp(22px, 4.2vw, 52px);
          border: 1px solid #2b2b2b;
          border-radius: 18px;
          background: radial-gradient(ellipse at 20% 0%, #141414, transparent 70%), #0b0b0b;
        }

        .wwc-featured-label {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: clamp(18px, 2.1vw, 26px);
          color: #ff5458;
          font-family: 'Red Hat Text', sans-serif;
          font-size: clamp(11px, 1.3vw, 17px);
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .wwc-featured-label::before {
          content: '';
          flex: 0 0 auto;
          width: 0.55em;
          height: 0.55em;
          border-radius: 50%;
          background: currentColor;
        }

        .wwc-featured-title {
          color: #ebebeb;
          font-size: clamp(26px, 4.4vw, 54px);
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.04;
          overflow-wrap: anywhere;
        }
        .wwc-featured-title span { display: block; }

        .wwc-featured-description {
          max-width: 58ch;
          margin-block: clamp(20px, 3vw, 30px) clamp(22px, 4vw, 40px);
          color: #b3b3b3;
          font-family: 'Red Hat Text', sans-serif;
          font-size: clamp(15px, 1.6vw, 20px);
          line-height: 1.5;
        }

        .wwc-featured-link {
          display: inline-flex;
          align-items: center;
          gap: clamp(10px, 1.7vw, 20px);
          border-bottom: 2px solid #e53238;
          padding-block: 7px 10px;
          color: #fff;
          font-size: clamp(15px, 1.8vw, 22px);
          font-weight: 700;
          line-height: 1.2;
        }
        .wwc-featured-link svg { flex-shrink: 0; width: 1.15em; height: 1.15em; }
        .wwc-featured-link:hover { color: #ff787b; }

        .wwc-capabilities {
          margin-bottom: 16px;
          color: #fff;
          font-size: clamp(20px, 2.5vw, 26px);
          font-weight: 700;
        }

        /* ── GRID ── */
        .wwc-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          overflow: hidden;
        }

        /* ── CARD ── */
        .wwc-card {
          background: #0d0d0d;
          padding: 48px 44px;
          position: relative;
          cursor: pointer;
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity 0.65s ease,
            transform 0.65s ease,
            background 0.3s ease;
        }
        .wwc-card.show { opacity: 1; transform: translateY(0); }
        .wwc-card.show:nth-child(2) { transition-delay: 0.08s; }
        .wwc-card.show:nth-child(3) { transition-delay: 0.16s; }
        .wwc-card.show:nth-child(4) { transition-delay: 0.24s; }

        .wwc-card:hover { background: #131313; }
        .wwc-card.active { background: #111111; }

        /* red bottom border reveal on hover/active */
        .wwc-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 44px; right: 44px;
          height: 2px;
          background: #B72524;
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .wwc-card:hover::after,
        .wwc-card.active::after { transform: scaleX(1); }

        /* ghost number backdrop */
        .card-ghost {
          position: absolute;
          top: -10px;
          right: 24px;
          font-size: 120px;
          font-weight: 900;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.04);
          letter-spacing: -4px;
          line-height: 1;
          user-select: none;
          pointer-events: none;
          transition: -webkit-text-stroke-color 0.3s;
        }
        .wwc-card:hover .card-ghost,
        .wwc-card.active .card-ghost {
          -webkit-text-stroke-color: rgba(183,37,36,0.12);
        }

        .card-tag {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #B72524;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .card-tag::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #B72524;
          flex-shrink: 0;
        }

        .card-title {
          font-size: clamp(22px, 2.2vw, 30px);
          font-weight: 900;
          letter-spacing: -0.5px;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 16px;
          transition: color 0.2s;
        }

        .card-desc {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.8;
          color: rgba(255,255,255,0.4);
          max-width: 380px;
          margin-bottom: 32px;
          transition: color 0.3s;
        }
        .wwc-card:hover .card-desc,
        .wwc-card.active .card-desc { color: rgba(255,255,255,0.55); }

        /* metric row */
        .card-metric {
          display: flex;
          align-items: center;
          gap: 12px;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.3s, transform 0.3s;
        }
        .wwc-card:hover .card-metric,
        .wwc-card.active .card-metric { opacity: 1; transform: translateY(0); }

        .metric-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #B72524;
          flex-shrink: 0;
        }

        .metric-text {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }

        .card-arrow {
          position: absolute;
          bottom: 44px;
          right: 44px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.3);
          transition: border-color 0.3s, background 0.3s, transform 0.3s, color 0.3s;
        }
        .wwc-card:hover .card-arrow,
        .wwc-card.active .card-arrow {
          border-color: #B72524;
          background: rgba(183,37,36,0.1);
          color: #B72524;
          transform: translate(3px, -3px);
        }

        /* ── BOTTOM BAR ── */
        .wwc-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 48px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.06);
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.7s 0.4s ease, transform 0.7s 0.4s ease;
        }
        .wwc-bottom.show { opacity: 1; transform: translateY(0); }

        .bottom-label {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.5px;
        }

        .bottom-cta {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #B72524;
          color: #fff;
          border: none;
          padding: 14px 32px;
          font-family: 'Red Hat Display', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 60px;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .bottom-cta:hover {
          background: #9e1f1e;
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(183,37,36,0.4);
        }
        .bottom-cta svg { width: 14px; height: 14px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 860px) {
          .wwc-section { padding: 80px 32px; }
          .wwc-grid { grid-template-columns: 1fr; }
          .wwc-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .wwc-subtitle { text-align: left; }
          .wwc-bottom { flex-direction: column; gap: 20px; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .wwc-section { padding: 60px 20px; }
          .wwc-title { font-size: 36px; }
          .wwc-card { padding: 36px 28px; }
          .card-ghost { font-size: 80px; }
        }
      `}</style>

      <section id="services" className="wwc-section" ref={sectionRef} aria-labelledby="services-title">
        <div className="wwc-inner">

          {/* ── HEADER ── */}
          <div className={`wwc-header ${visible ? "show" : ""}`}>
            <div>
              <div className="wwc-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">Our Services</span>
              </div>
              <h2 id="services-title" className="wwc-title">
                End-to-End <span>Marketing Solutions</span>
              </h2>
            </div>
            <p className="wwc-subtitle">
              Start with a shared strategy, then choose the capabilities your campaign needs.
            </p>
          </div>

          <article className="wwc-featured">
            <p className="wwc-featured-label">Primary Service</p>
            <h3 className="wwc-featured-title">
              <span>Integrated Marketing</span>{" "}<span>Communication (IMC)</span>
            </h3>
            <p className="wwc-featured-description">
              We develop one message for your audience and carry it through content, social media, paid campaigns, PR and digital experiences. We measure how the channels work together and use the results to plan what comes next.
            </p>
            <a href="#imc" className="wwc-featured-link">
              See How IMC Works <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
            </a>
          </article>

          <h3 className="wwc-capabilities">Supporting Services</h3>
          {/* ── GRID ── */}
          <div className="wwc-grid">
            {creations.map((c, i) => (
              <div
                key={i}
                className={`wwc-card ${visible ? "show" : ""} ${active === i ? "active" : ""}`}
                onClick={() => setActive(active === i ? null : i)}
              >
                {/* Ghost number */}
                <span className="card-ghost">{c.num}</span>

                <p className="card-tag">{c.tag}</p>
                <h4 className="card-title">{c.title}</h4>
                <p className="card-desc">{c.desc}</p>

                <div className="card-metric">
                  <div className="metric-dot" />
                  <span className="metric-text">{c.metric}</span>
                </div>

                {/* Arrow */}
                <div className="card-arrow">
                  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12L12 2M12 2H5M12 2v7"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* ── BOTTOM BAR ── */}
          <div className={`wwc-bottom ${visible ? "show" : ""}`}>
            <span className="bottom-label">We tailor each engagement to your goals, audience, timeline and budget.</span>
            {/* <button className="bottom-cta">
              See Our Work
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 7h10M8 3l4 4-4 4"/>
              </svg>
            </button> */}
          </div>

        </div>
      </section>
    </>
  );
}
