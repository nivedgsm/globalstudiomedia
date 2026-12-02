// export default function WhyShortForm() {
//   return (
// <section className="min-h-screen flex items-center bg-black px-6 pt-32">
//       <div className="max-w-6xl mx-auto w-full">

//         {/* Heading */}
//         <div className="mb-24 max-w-4xl">
//           <h2 className="text-4xl md:text-5xl font-bold text-white">
//             Why <span className="text-red-500">Short-Form</span> Content Works
//           </h2>
//           <p className="mt-6 text-lg text-gray-400">
//             The platforms didn’t change by accident. The system rewards speed,
//             frequency, and retention.
//           </p>
//         </div>

//         {/* Data Blocks */}
//         <div className="space-y-20">

//           <div className="flex flex-col md:flex-row md:items-center gap-10">
//             <div className="text-6xl md:text-7xl font-bold text-red-500">
//               3s
//             </div>
//             <p className="text-xl text-gray-300 max-w-3xl">
//               That’s how long most users take to decide whether to keep watching.
//               Short-form earns attention before it’s gone.
//             </p>
//           </div>

//           <div className="flex flex-col md:flex-row md:items-center gap-10">
//             <div className="text-6xl md:text-7xl font-bold text-red-500">
//               Daily
//             </div>
//             <p className="text-xl text-gray-300 max-w-3xl">
//               Platforms reward creators who publish consistently — not perfectly.
//               Reels create more chances for discovery.
//             </p>
//           </div>

//           <div className="flex flex-col md:flex-row md:items-center gap-10">
//             <div className="text-6xl md:text-7xl font-bold text-red-500">
//               10×
//             </div>
//             <p className="text-xl text-gray-300 max-w-3xl">
//               Short-form content compounds reach faster than long-form alone by
//               feeding the algorithm repeatedly.
//             </p>
//           </div>

//           <div className="flex flex-col md:flex-row md:items-center gap-10">
//             <div className="text-6xl md:text-7xl font-bold text-red-500">
//               Now
//             </div>
//             <p className="text-xl text-gray-300 max-w-3xl">
//               Track the results that matter to your business and use what you learn to refine the next campaign.
//             </p>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: "01",
    label: "Brand & Communication",
    desc: "Define your positioning and messaging so audiences hear a consistent story across channels.",
  },
  {
    value: "02",
    label: "Content & Creative",
    desc: "Turn the strategy into video, graphics and campaign assets for the channels your audience uses.",
  },
  {
    value: "03",
    label: "Media & Distribution",
    desc: "Choose the right mix of organic, paid and partner media to reach the people you want to connect with.",
  },
  {
    value: "04",
    label: "Performance & Growth",
    desc: "Track the results that matter to your business and use what you learn to refine the next campaign.",
  },
];

export default function WhyShortForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // auto-cycle
  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setActiveIdx(i => (i + 1) % stats.length), 3200);
    return () => clearInterval(t);
  }, [visible]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700;900&family=Red+Hat+Text:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .wsf-section {
          font-family: 'Red Hat Display', sans-serif;
          background: #080808;
          color: #fff;
          padding: 120px 72px;
          position: relative;
          overflow: hidden;
        }

        /* grid bg */
        .wsf-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }

        /* bottom edge glow */
        .wsf-section::after {
          content: '';
          position: absolute;
          bottom: 0; left: 15%; right: 15%;
          height: 2px;
          background: linear-gradient(to right, transparent, #B72524, transparent);
          opacity: 0.6;
        }

        .wsf-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ── HEADER ── */
        .wsf-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 88px;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .wsf-header.show { opacity: 1; transform: translateY(0); }

        .wsf-eyebrow {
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

        .wsf-title {
          font-size: clamp(38px, 4.8vw, 68px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -2px;
          color: #fff;
        }
        .wsf-title span { color: #B72524; }

        .wsf-subtitle {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 15px;
          color: rgba(255,255,255,0.4);
          max-width: 300px;
          line-height: 1.7;
          text-align: right;
        }

        /* ── BODY LAYOUT ── */
        .wsf-layout {
          display: grid;
          grid-template-columns: 380px 1px 1fr;
          gap: 0;
          align-items: stretch;
          min-height: 440px;
        }

        /* divider */
        .wsf-divider {
          background: rgba(255,255,255,0.07);
          align-self: stretch;
          margin: 0 64px;
        }

        /* ── LEFT: giant stat stack ── */
        .wsf-stats {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-right: 0;
        }

        .wsf-stat {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          cursor: pointer;
          position: relative;
          opacity: 0;
          transform: translateX(-16px);
          transition:
            opacity 0.6s ease,
            transform 0.6s ease;
        }
        .wsf-stat:first-child { border-top: 1px solid rgba(255,255,255,0.05); }
        .wsf-stat.show { opacity: 1; transform: translateX(0); }
        .wsf-stat.show:nth-child(2) { transition-delay: 0.08s; }
        .wsf-stat.show:nth-child(3) { transition-delay: 0.16s; }
        .wsf-stat.show:nth-child(4) { transition-delay: 0.24s; }

        /* active indicator */
        .wsf-stat::before {
          content: '';
          position: absolute;
          left: -24px; top: 0; bottom: 0;
          width: 3px;
          background: #B72524;
          border-radius: 2px;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1);
        }
        .wsf-stat.active::before { transform: scaleY(1); }

        .stat-value {
          font-size: clamp(52px, 6vw, 80px);
          font-weight: 900;
          letter-spacing: -3px;
          line-height: 1;
          color: rgba(183,37,36,0.25);
          min-width: 160px;
          transition: color 0.35s ease;
          user-select: none;
        }
        .wsf-stat.active .stat-value,
        .wsf-stat:hover .stat-value { color: #B72524; }

        .stat-meta { display: flex; flex-direction: column; gap: 4px; }

        .stat-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          font-family: 'Red Hat Text', sans-serif;
          transition: color 0.3s;
        }
        .wsf-stat.active .stat-label,
        .wsf-stat:hover .stat-label { color: rgba(255,255,255,0.5); }

        /* progress bar under active */
        .stat-progress {
          height: 2px;
          background: rgba(255,255,255,0.06);
          border-radius: 2px;
          margin-top: 6px;
          width: 80px;
          overflow: hidden;
        }
        .stat-progress-fill {
          height: 100%;
          background: #B72524;
          border-radius: 2px;
          width: 0%;
          transition: none;
        }
        .wsf-stat.active .stat-progress-fill {
          width: 100%;
          transition: width 3.2s linear;
        }

        /* ── RIGHT: detail panel ── */
        .wsf-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-left: 0;
          opacity: 0;
          transform: translateX(20px);
          transition: opacity 0.7s 0.3s ease, transform 0.7s 0.3s ease;
        }
        .wsf-panel.show { opacity: 1; transform: translateX(0); }

        .panel-index {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 3px;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .panel-index::before {
          content: '';
          width: 24px; height: 1px;
          background: rgba(255,255,255,0.2);
        }

        .panel-big-val {
          font-size: clamp(80px, 11vw, 148px);
          font-weight: 900;
          letter-spacing: -6px;
          line-height: 0.85;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(183,37,36,0.18);
          margin-bottom: 32px;
          transition: all 0.4s ease;
          user-select: none;
        }

        .panel-label {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #B72524;
          margin-bottom: 20px;
          transition: all 0.4s ease;
        }

        .panel-desc {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.8;
          color: rgba(255,255,255,0.55);
          max-width: 460px;
          transition: all 0.4s ease;
        }

        .panel-desc strong {
          color: #fff;
          font-weight: 500;
        }

        /* ── BOTTOM STRIP ── */
        .wsf-bottom {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          overflow: hidden;
          margin-top: 72px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s 0.5s ease, transform 0.7s 0.5s ease;
        }
        .wsf-bottom.show { opacity: 1; transform: translateY(0); }

        .bottom-cell {
          background: #0d0d0d;
          padding: 28px 32px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s;
          position: relative;
          overflow: hidden;
        }
        .bottom-cell::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: #B72524;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1);
        }
        .bottom-cell:hover { background: #111; }
        .bottom-cell:hover::after { transform: scaleX(1); }

        .bc-val {
          font-size: 28px;
          font-weight: 900;
          color: #B72524;
          letter-spacing: -1px;
          line-height: 1;
        }
        .bc-label {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .wsf-layout { grid-template-columns: 1fr; min-height: auto; }
          .wsf-divider { display: none; }
          .wsf-panel { padding: 48px 0 0; transform: none; }
          .wsf-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .wsf-subtitle { text-align: left; }
          .wsf-bottom { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 560px) {
          .wsf-section { padding: 60px 20px; }
          .wsf-title { font-size: 36px; }
          .stat-value { font-size: 48px; min-width: 120px; }
          .wsf-bottom { grid-template-columns: 1fr 1fr; }
          .panel-big-val { font-size: 72px; letter-spacing: -3px; }
        }
      `}</style>

      <section id="imc" className="wsf-section" ref={sectionRef}>
        <div className="wsf-inner">

          {/* ── HEADER ── */}
          <div className={`wsf-header ${visible ? "show" : ""}`}>
            <div>
              <div className="wsf-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">The Bigger Picture</span>
              </div>
              <h2 className="wsf-title">
                How <span>IMC</span><br />Works
              </h2>
            </div>
            <p className="wsf-subtitle">
              Integrated Marketing Communication connects your message, creative work, media and measurement around one strategy.
            </p>
          </div>

          {/* ── BODY ── */}
          <div className="wsf-layout">

            {/* LEFT — stat list */}
            <div className="wsf-stats">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className={`wsf-stat ${visible ? "show" : ""} ${activeIdx === i ? "active" : ""}`}
                  onClick={() => setActiveIdx(i)}
                >
                  <span className="stat-value">{s.value}</span>
                  <div className="stat-meta">
                    <span className="stat-label">{s.label}</span>
                    <div className="stat-progress">
                      <div
                        className="stat-progress-fill"
                        key={`${i}-${activeIdx}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* DIVIDER */}
            <div className="wsf-divider" />

            {/* RIGHT — detail */}
            <div className={`wsf-panel ${visible ? "show" : ""}`}>
              <p className="panel-index">{String(activeIdx + 1).padStart(2, "0")} of {stats.length}</p>
              <div className="panel-big-val">{stats[activeIdx].value}</div>
              <p className="panel-label">{stats[activeIdx].label}</p>
              <p className="panel-desc">{stats[activeIdx].desc}</p>
            </div>

          </div>

          {/* ── BOTTOM STRIP ── */}
          <div className={`wsf-bottom ${visible ? "show" : ""}`}>
            <div className="bottom-cell">
              <span className="bc-val">Plan</span>
              <span className="bc-label">Audience & Objectives</span>
            </div>
            <div className="bottom-cell">
              <span className="bc-val">Create</span>
              <span className="bc-label">Content & Campaigns</span>
            </div>
            <div className="bottom-cell">
              <span className="bc-val">Share</span>
              <span className="bc-label">Channels & Distribution</span>
            </div>
            <div className="bottom-cell">
              <span className="bc-val">Learn</span>
              <span className="bc-label">Measure & Improve</span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}