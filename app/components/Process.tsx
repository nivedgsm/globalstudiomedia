// export default function Process() {
//   return (
//     <section
//       id="process"
//       className="min-h-screen flex items-center bg-black px-6 pt-32"
//     >
//       <div className="max-w-6xl mx-auto w-full">

//         {/* Heading */}
//         <div className="mb-20 max-w-3xl">
//           <h2 className="text-4xl md:text-5xl font-bold text-white">
//             How It <span className="text-red-500">Works</span>
//           </h2>
//           <p className="mt-6 text-lg text-gray-400">
//             We work with founders and in-house teams from the first brief through delivery and measurement.
//           </p>
//         </div>

//         {/* Steps */}
//         <div className="relative grid md:grid-cols-3 gap-12 mb-20">

//           {[
//             {
//               step: "01",
//               title: "Discover & Plan",
//               desc: "We define your goals, audience and budget, then agree on a strategy and scope with your team.",
//             },
//             {
//               step: "02",
//               title: "Edit & Optimize",
//               desc: "We apply platform-native pacing, hooks, subtitles, and structure optimized for reach and retention.",
//             },
//             {
//               step: "03",
//               title: "Measure & Improve",
//               desc: "We review performance against your goals and use the results to improve creative, targeting and distribution.",
//             },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="relative p-10 rounded-2xl
//                          bg-gradient-to-b from-white/[0.04] to-transparent
//                          transition-all duration-300
//                          hover:-translate-y-1 hover:bg-white/[0.06]"
//             >
//               {/* Step Label */}
//               <span className="inline-block mb-6 text-xs uppercase tracking-wider text-red-500">
//                 Step {item.step}
//               </span>

//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 {item.title}
//               </h3>

//               <p className="text-gray-400 leading-relaxed">
//                 {item.desc}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Supporting Points */}
//         <div className="grid md:grid-cols-3 gap-10 text-sm text-gray-500">
//           {[
//             "✔ Tailored strategy",
//             "✔ Coordinated execution",
//             "✔ Reporting and optimisation",
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="transition hover:text-white hover:translate-x-1"
//             >
//               {item}
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "Discover & Plan",
    desc: "We define your goals, audience and budget, then agree on a strategy and scope with your team.",
    check: "Tailored strategy",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="10" r="5"/>
        <path d="M4 24c0-5.5 4.5-9 10-9s10 3.5 10 9"/>
        <path d="M19 7l2 2 4-4" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Create & Distribute",
    desc: "We develop messaging and creative assets, produce content and coordinate distribution across the agreed channels.",
    check: "Coordinated execution",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="22" height="16" rx="2"/>
        <path d="M9 21v2M19 21v2M6 23h16"/>
        <path d="M11 11l2 2 4-4"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Measure & Improve",
    desc: "We review performance against your goals and use the results to improve creative, targeting and distribution.",
    check: "Reporting and optimisation",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14h20M18 8l6 6-6 6"/>
        <path d="M4 8v12"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // auto-advance
  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setActive(i => (i + 1) % steps.length), 3500);
    return () => clearInterval(t);
  }, [visible]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700;900&family=Red+Hat+Text:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .hiw-section {
          font-family: 'Red Hat Display', sans-serif;
          background: #050505;
          color: #fff;
          padding: 120px 72px;
          position: relative;
          overflow: hidden;
        }

        .hiw-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }

        /* top edge glow */
        .hiw-section::after {
          content: '';
          position: absolute;
          top: 0; left: 15%; right: 15%;
          height: 2px;
          background: linear-gradient(to right, transparent, #B72524, transparent);
          opacity: 0.5;
        }

        .hiw-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ── HEADER ── */
        .hiw-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 88px;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .hiw-header.show { opacity: 1; transform: translateY(0); }

        .hiw-eyebrow {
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

        .hiw-title {
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -2px;
          color: #fff;
        }
        .hiw-title span { color: #B72524; }

        .hiw-subtitle {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 15px;
          color: rgba(255,255,255,0.4);
          max-width: 300px;
          line-height: 1.7;
          text-align: right;
        }

        /* ── CONNECTOR TRACK ── */
        .hiw-track {
          display: flex;
          align-items: center;
          gap: 0;
          margin-bottom: 0;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease;
        }
        .hiw-track.show { opacity: 1; transform: translateY(0); }

        .track-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .node-circle {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,0.12);
          background: #0d0d0d;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 900;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.5px;
          transition: all 0.35s ease;
          position: relative;
          z-index: 1;
        }
        .track-node.active .node-circle {
          border-color: #B72524;
          background: rgba(183,37,36,0.12);
          color: #B72524;
          box-shadow: 0 0 0 6px rgba(183,37,36,0.08);
        }
        .track-node:hover .node-circle {
          border-color: rgba(183,37,36,0.5);
          color: rgba(183,37,36,0.7);
        }

        .node-label {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          transition: color 0.3s;
          white-space: nowrap;
        }
        .track-node.active .node-label { color: #B72524; }

        /* connector line */
        .track-line {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.07);
          position: relative;
          margin-bottom: 22px;
          overflow: hidden;
        }
        .track-line-fill {
          position: absolute;
          left: 0; top: 0; bottom: 0;
          background: linear-gradient(to right, #B72524, rgba(183,37,36,0.3));
          width: 0%;
          transition: width 0.6s ease;
        }
        .track-line.filled .track-line-fill { width: 100%; }

        /* ── CARDS ── */
        .hiw-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          overflow: hidden;
          margin-top: 48px;
        }

        .hiw-card {
          background: #0d0d0d;
          padding: 48px 40px 44px;
          position: relative;
          cursor: pointer;
          overflow: hidden;
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.65s ease,
            transform 0.65s ease,
            background 0.3s;
        }
        .hiw-card.show { opacity: 1; transform: translateY(0); }
        .hiw-card.show:nth-child(2) { transition-delay: 0.1s; }
        .hiw-card.show:nth-child(3) { transition-delay: 0.2s; }

        .hiw-card:hover { background: #111; }
        .hiw-card.active { background: #101010; }

        /* top red sweep */
        .hiw-card::before {
          content: '';
          position: absolute;
          top: 0; left: 40px; right: 40px;
          height: 2px;
          background: #B72524;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
          border-radius: 0 0 2px 2px;
        }
        .hiw-card.active::before,
        .hiw-card:hover::before { transform: scaleX(1); }

        /* ghost step number */
        .card-ghost {
          position: absolute;
          bottom: -16px;
          right: 20px;
          font-size: 128px;
          font-weight: 900;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.03);
          letter-spacing: -4px;
          line-height: 1;
          user-select: none;
          pointer-events: none;
          transition: -webkit-text-stroke-color 0.3s;
        }
        .hiw-card.active .card-ghost,
        .hiw-card:hover .card-ghost {
          -webkit-text-stroke-color: rgba(183,37,36,0.1);
        }

        .card-step {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #B72524;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .card-icon {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          border: 1px solid rgba(183,37,36,0.2);
          background: rgba(183,37,36,0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 28px;
          transition: border-color 0.3s, background 0.3s;
        }
        .hiw-card.active .card-icon,
        .hiw-card:hover .card-icon {
          border-color: rgba(183,37,36,0.4);
          background: rgba(183,37,36,0.12);
        }

        .card-title {
          font-size: clamp(20px, 2vw, 26px);
          font-weight: 900;
          letter-spacing: -0.5px;
          color: rgba(255,255,255,0.7);
          line-height: 1.2;
          margin-bottom: 16px;
          transition: color 0.3s;
        }
        .hiw-card.active .card-title,
        .hiw-card:hover .card-title { color: #fff; }

        .card-desc {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.8;
          color: rgba(255,255,255,0.35);
          margin-bottom: 32px;
          transition: color 0.3s;
        }
        .hiw-card.active .card-desc,
        .hiw-card:hover .card-desc { color: rgba(255,255,255,0.55); }

        .card-check {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Red Hat Text', sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.5px;
          color: rgba(255,255,255,0.25);
          transition: color 0.3s;
        }
        .hiw-card.active .card-check,
        .hiw-card:hover .card-check { color: rgba(255,255,255,0.5); }

        .check-icon {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid rgba(183,37,36,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: border-color 0.3s, background 0.3s;
        }
        .hiw-card.active .check-icon,
        .hiw-card:hover .check-icon {
          border-color: #B72524;
          background: rgba(183,37,36,0.1);
        }

        /* progress bar per card */
        .card-progress {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: rgba(255,255,255,0.04);
          overflow: hidden;
        }
        .card-progress-fill {
          height: 100%;
          background: #B72524;
          width: 0%;
          transition: none;
        }
        .hiw-card.active .card-progress-fill {
          width: 100%;
          transition: width 3.5s linear;
        }

        /* ── BOTTOM CTA ── */
        .hiw-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 56px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.06);
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.7s 0.5s ease, transform 0.7s 0.5s ease;
        }
        .hiw-bottom.show { opacity: 1; transform: translateY(0); }

        .bottom-steps {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .step-pip {
          width: 24px;
          height: 3px;
          border-radius: 3px;
          background: rgba(255,255,255,0.1);
          cursor: pointer;
          transition: background 0.3s, width 0.3s;
        }
        .step-pip.active {
          background: #B72524;
          width: 40px;
        }

        .hiw-cta {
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
        .hiw-cta:hover {
          background: #9e1f1e;
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(183,37,36,0.4);
        }
        .hiw-cta svg { width: 14px; height: 14px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hiw-section { padding: 80px 32px; }
          .hiw-cards { grid-template-columns: 1fr; }
          .hiw-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .hiw-subtitle { text-align: left; }
          .hiw-bottom { flex-direction: column; gap: 24px; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .hiw-section { padding: 60px 20px; }
          .hiw-title { font-size: 36px; }
          .hiw-card { padding: 36px 28px; }
          .card-ghost { font-size: 80px; }
        }
      `}</style>

      <section id="process" className="hiw-section" ref={sectionRef}>
        <div className="hiw-inner">

          {/* ── HEADER ── */}
          <div className={`hiw-header ${visible ? "show" : ""}`}>
            <div>
              <div className="hiw-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">The Process</span>
              </div>
              <h2 className="hiw-title">
                How It <span>Works</span>
              </h2>
            </div>
            <p className="hiw-subtitle">
              We work with founders and in-house teams from the first brief through delivery and measurement.
            </p>
          </div>

          {/* ── CONNECTOR TRACK ── */}
          <div className={`hiw-track ${visible ? "show" : ""}`}>
            <div
              className={`track-node ${active === 0 ? "active" : ""}`}
              onClick={() => setActive(0)}
            >
              <div className="node-circle">01</div>
              <span className="node-label">Plan</span>
            </div>

            <div className={`track-line ${active >= 1 ? "filled" : ""}`}>
              <div className="track-line-fill" />
            </div>

            <div
              className={`track-node ${active === 1 ? "active" : ""}`}
              onClick={() => setActive(1)}
            >
              <div className="node-circle">02</div>
              <span className="node-label">Create</span>
            </div>

            <div className={`track-line ${active >= 2 ? "filled" : ""}`}>
              <div className="track-line-fill" />
            </div>

            <div
              className={`track-node ${active === 2 ? "active" : ""}`}
              onClick={() => setActive(2)}
            >
              <div className="node-circle">03</div>
              <span className="node-label">Measure</span>
            </div>
          </div>

          {/* ── CARDS ── */}
          <div className="hiw-cards">
            {steps.map((s, i) => (
              <div
                key={i}
                className={`hiw-card ${visible ? "show" : ""} ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="card-ghost">{s.num}</span>

                <p className="card-step">Step {s.num}</p>

                <div className="card-icon">{s.icon}</div>

                <h3 className="card-title">{s.title}</h3>
                <p className="card-desc">{s.desc}</p>

                <div className="card-check">
                  <div className="check-icon">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 5l2 2 4-4"/>
                    </svg>
                  </div>
                  {s.check}
                </div>

                <div className="card-progress">
                  <div className="card-progress-fill" key={`${i}-${active}`} />
                </div>
              </div>
            ))}
          </div>

          {/* ── BOTTOM ── */}
          <div className={`hiw-bottom ${visible ? "show" : ""}`}>
            <div className="bottom-steps">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`step-pip ${active === i ? "active" : ""}`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            {/* <button className="hiw-cta">
              Start the Process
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
