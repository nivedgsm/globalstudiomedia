// export default function WhatWeDo() {
//   return (
//     <section className="min-h-screen bg-black px-6 flex items-center">
//       <div className="max-w-7xl mx-auto w-full">

//         {/* Heading */}
//         <div className="mb-24 max-w-4xl">
//           <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
//             What We <span className="text-red-500">Do</span>
//           </h2>
//           <p className="mt-6 text-lg text-gray-400">
//             Global Studio Media is a media production and marketing company built to turn ideas into impact. We combine storytelling with a performance-driven approach to help brands across industries build meaningful connections.
//           </p>
//         </div>

//         {/* Pillars */}
//         <div className="space-y-20">

//           {/* Pillar 01 */}
//           <div className="grid md:grid-cols-12 gap-10 items-start">
//             <div className="md:col-span-2 text-red-500 text-5xl font-bold">
//               01
//             </div>
//             <div className="md:col-span-10">
//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 Media Production
//               </h3>
//               <p className="text-gray-400 text-lg max-w-3xl">
//                 Every edit is designed specifically for Instagram Reels —
//                 pacing, framing, hooks, and rhythm optimized for how people
//                 actually scroll.
//               </p>
//             </div>
//           </div>

//           {/* Pillar 02 */}
//           <div className="grid md:grid-cols-12 gap-10 items-start">
//             <div className="md:col-span-2 text-red-500 text-5xl font-bold">
//               02
//             </div>
//             <div className="md:col-span-10">
//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 Creative Storytelling
//               </h3>
//               <p className="text-gray-400 text-lg max-w-3xl">
//                 Hooks come first. Story beats are intentional. Nothing exists
//                 unless it earns attention within the first few seconds.
//               </p>
//             </div>
//           </div>

//           {/* Pillar 03 */}
//           <div className="grid md:grid-cols-12 gap-10 items-start">
//             <div className="md:col-span-2 text-red-500 text-5xl font-bold">
//               03
//             </div>
//             <div className="md:col-span-10">
//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 Performance Marketing
//               </h3>
//               <p className="text-gray-400 text-lg max-w-3xl">
//                 We don’t do one-off viral attempts. We build repeatable
//                 short-form systems that keep brands visible week after week.
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Statement */}
//         <div className="mt-28 border-t border-white/10 pt-12 max-w-4xl">
//           <p className="text-xl text-gray-300">
//             Global Studio Media handles the entire editing and production layer —
//             so creators and brands can focus on showing up, not burning out.
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  {
    num: "01",
    title: "Integrated Marketing Communication (IMC)",
    desc: "We align brand messaging, creative work and campaign channels around one strategy, then measure performance together.",
    tag: "Primary Service",
    metric: "One strategy across channels",
  },
  {
    num: "02",
    title: "Media Production",
    desc: "We produce video, photography, podcasts and digital content that bring brand ideas to life.",
    tag: "Production",
    metric: "Production from concept to delivery",
  },
  {
    num: "03",
    title: "Creative Storytelling",
    desc: "We develop stories and campaign creative that help brands connect with audiences across industries.",
    tag: "Creative",
    metric: "Stories that connect",
  },
  {
    num: "04",
    title: "Performance Marketing",
    desc: "We plan, run and measure campaigns, then use the results to improve how brands reach their audiences.",
    tag: "Marketing",
    metric: "Measure and improve",
  },
];

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700;900&family=Red+Hat+Text:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .wwd-section {
          font-family: 'Red Hat Display', sans-serif;
          background: #080808;
          color: #fff;
          padding: 120px 72px;
          position: relative;
          overflow: hidden;
        }

        /* subtle grid */
        .wwd-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }

        /* red left edge glow */
        .wwd-section::after {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #B72524, transparent);
          opacity: 0.6;
        }

        .wwd-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ── HEADER ── */
        .wwd-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 88px;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .wwd-header.show { opacity: 1; transform: translateY(0); }

        .wwd-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .eyebrow-line {
          width: 32px;
          height: 2px;
          background: #B72524;
          border-radius: 2px;
        }

        .eyebrow-text {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #B72524;
        }

        .wwd-title {
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -2px;
          color: #fff;
        }

        .wwd-title span { color: #B72524; }

        .wwd-subtitle {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 15px;
          font-weight: 400;
          color: rgba(255,255,255,0.4);
          max-width: 300px;
          line-height: 1.7;
          text-align: right;
        }

        /* ── MAIN LAYOUT ── */
        .wwd-layout {
          display: grid;
          grid-template-columns: 1fr 1px 1fr;
          gap: 0;
          min-height: 480px;
        }

        /* vertical divider */
        .wwd-divider {
          background: rgba(255,255,255,0.08);
          align-self: stretch;
          margin: 0 60px;
        }

        /* ── LEFT: number list ── */
        .wwd-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .wwd-item {
          display: flex;
          align-items: flex-start;
          gap: 28px;
          padding: 36px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          cursor: pointer;
          position: relative;
          opacity: 0;
          transform: translateX(-20px);
          transition:
            opacity 0.6s ease,
            transform 0.6s ease;
        }
        .wwd-item:first-child { border-top: 1px solid rgba(255,255,255,0.06); }
        .wwd-item.show { opacity: 1; transform: translateX(0); }
        .wwd-item.show:nth-child(2) { transition-delay: 0.1s; }
        .wwd-item.show:nth-child(3) { transition-delay: 0.2s; }
        .wwd-item.show:nth-child(4) { transition-delay: 0.3s; }

        /* active red left bar */
        .wwd-item::before {
          content: '';
          position: absolute;
          left: -24px;
          top: 0; bottom: 0;
          width: 3px;
          background: #B72524;
          border-radius: 2px;
          opacity: 0;
          transform: scaleY(0);
          transform-origin: top;
          transition: opacity 0.3s, transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .wwd-item.active::before { opacity: 1; transform: scaleY(1); }

        .item-num {
          font-size: 13px;
          font-weight: 900;
          color: #B72524;
          letter-spacing: 1px;
          min-width: 28px;
          padding-top: 3px;
          font-family: 'Red Hat Text', sans-serif;
          transition: color 0.2s;
        }

        .item-body { flex: 1; }

        .item-title {
          font-size: 20px;
          font-weight: 700;
          color: rgba(255,255,255,0.55);
          letter-spacing: -0.3px;
          margin-bottom: 10px;
          transition: color 0.3s;
          line-height: 1.2;
        }
        .wwd-item.active .item-title,
        .wwd-item:hover .item-title { color: #fff; }

        .item-desc {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.75;
          color: rgba(255,255,255,0);
          max-height: 0;
          overflow: hidden;
          transition: color 0.3s 0.1s, max-height 0.4s ease;
        }
        .wwd-item.active .item-desc {
          color: rgba(255,255,255,0.5);
          max-height: 120px;
        }

        .item-arrow {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
          transition: border-color 0.3s, background 0.3s, transform 0.3s;
        }
        .wwd-item.active .item-arrow,
        .wwd-item:hover .item-arrow {
          border-color: #B72524;
          background: rgba(183,37,36,0.12);
          transform: translateX(4px);
        }
        .item-arrow svg { width: 14px; height: 14px; }

        /* ── RIGHT: feature panel ── */
        .wwd-panel {
          padding-left: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          opacity: 0;
          transform: translateX(20px);
          transition: opacity 0.7s 0.3s ease, transform 0.7s 0.3s ease;
        }
        .wwd-panel.show { opacity: 1; transform: translateX(0); }

        .panel-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(183,37,36,0.12);
          border: 1px solid rgba(183,37,36,0.3);
          border-radius: 60px;
          padding: 6px 16px;
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #B72524;
          margin-bottom: 32px;
          width: fit-content;
          transition: all 0.4s ease;
        }

        .panel-num {
          font-size: clamp(96px, 12vw, 160px);
          font-weight: 900;
          line-height: 0.85;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.08);
          letter-spacing: -6px;
          margin-bottom: 24px;
          transition: all 0.4s ease;
          user-select: none;
        }

        .panel-title {
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -1px;
          color: #fff;
          margin-bottom: 20px;
          transition: all 0.4s ease;
        }

        .panel-desc {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.8;
          color: rgba(255,255,255,0.45);
          margin-bottom: 40px;
          max-width: 380px;
          transition: all 0.4s ease;
        }

        .panel-metric {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .metric-bar {
          flex: 1;
          height: 2px;
          background: rgba(255,255,255,0.08);
          border-radius: 2px;
          max-width: 120px;
          position: relative;
          overflow: hidden;
        }

        .metric-fill {
          position: absolute;
          left: 0; top: 0; bottom: 0;
          background: #B72524;
          border-radius: 2px;
          width: 0%;
          transition: width 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s;
        }
        .metric-fill.loaded { width: 100%; }

        .metric-label {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        /* ── BOTTOM STAT ROW ── */
        .wwd-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          margin-top: 80px;
          background: rgba(255,255,255,0.06);
          border-top: 1px solid rgba(255,255,255,0.06);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s 0.5s ease, transform 0.7s 0.5s ease;
        }
        .wwd-stats.show { opacity: 1; transform: translateY(0); }

        .stat-cell {
          background: #080808;
          padding: 36px 40px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .stat-num {
          font-size: 40px;
          font-weight: 900;
          letter-spacing: -2px;
          color: #fff;
          line-height: 1;
        }
        .stat-num em { color: #B72524; font-style: normal; }

        .stat-label {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .wwd-section { padding: 80px 32px; }
          .wwd-layout { grid-template-columns: 1fr; }
          .wwd-divider { display: none; }
          .wwd-panel { padding-left: 0; padding-top: 48px; }
          .wwd-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .wwd-subtitle { text-align: left; }
          .panel-num { font-size: 80px; }
          .wwd-stats { grid-template-columns: 1fr; }
        }

        @media (max-width: 480px) {
          .wwd-section { padding: 60px 20px; }
          .wwd-title { font-size: 36px; }
          .panel-num { font-size: 64px; }
        }
      `}</style>

      <section id="about" className="wwd-section" ref={sectionRef}>
        <div className="wwd-inner">

          {/* ── HEADER ── */}
          <div className={`wwd-header ${visible ? "show" : ""}`}>
            <div>
              <div className="wwd-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">About GSM</span>
              </div>
              <h2 className="wwd-title">
                Strategy, Creative <span>&amp; Production</span>
              </h2>
            </div>
            <p className="wwd-subtitle">
              Global Studio Media leads with integrated marketing communication. Our strategy, creative and production teams work from the same brief so each campaign stays consistent across channels.
            </p>
          </div>

          {/* ── MAIN ── */}
          <div className="wwd-layout">

            {/* LEFT — service list */}
            <div className="wwd-list">
              {services.map((s, i) => (
                <div
                  key={i}
                  className={`wwd-item ${visible ? "show" : ""} ${active === i ? "active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="item-num">{s.num}</span>
                  <div className="item-body">
                    <p className="item-title">{s.title}</p>
                    <p className="item-desc">{s.desc}</p>
                  </div>
                  <div className="item-arrow">
                    <svg viewBox="0 0 14 14" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 7h10M8 3l4 4-4 4"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* DIVIDER */}
            <div className="wwd-divider" />

            {/* RIGHT — detail panel */}
            <div className={`wwd-panel ${visible ? "show" : ""}`}>
              <div className="panel-tag">{services[active].tag}</div>
              <div className="panel-num">{services[active].num}</div>
              <h3 className="panel-title">{services[active].title}</h3>
              <p className="panel-desc">{services[active].desc}</p>
              <div className="panel-metric">
                <div className="metric-bar">
                  <div className={`metric-fill ${visible ? "loaded" : ""}`} />
                </div>
                <span className="metric-label">{services[active].metric}</span>
              </div>
            </div>

          </div>

          {/* ── STAT ROW ── */}
          <div className={`wwd-stats ${visible ? "show" : ""}`}>
            <div className="stat-cell">
              <span className="stat-num">6<em>+</em></span>
              <span className="stat-label">Years of Industry Experience</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">100<em>+</em></span>
              <span className="stat-label">Brands Served</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">Lakhs<em>+</em></span>
              <span className="stat-label">Reach Delivered</span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
