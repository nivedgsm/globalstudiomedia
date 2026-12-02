// export default function WhoItsFor() {
//   return (
//     <section className="min-h-screen flex items-center bg-black px-6 pt-32">
//       <div className="max-w-6xl mx-auto w-full">

//         {/* Heading */}
//         <div className="mb-20 max-w-3xl">
//           <h2 className="text-4xl md:text-5xl font-bold text-white">
//             Who This Is <span className="text-red-500">For</span>
//           </h2>
//           <p className="mt-6 text-lg text-gray-400">
//             We partner with people and brands who take short-form seriously —
//             consistency, speed, and intent matter here.
//           </p>
//         </div>

//         {/* Audience Grid */}
//         <div className="grid md:grid-cols-3 gap-12 mb-20">

//           {[
//             {
//               title: "Brands",
//               desc: "Businesses that want an external partner to coordinate strategy, campaigns, creative and production alongside their team.",
//             },
//             {
//               title: "Founders",
//               desc: "Founders developing their public voice through positioning, thought leadership, profile messaging and founder-led video.",
//             },
//             {
//               title: "Production Teams",
//               desc: "Teams planning podcasts, photo and video shoots or product shoots. GSM Studio has two podcast rooms in Trivandrum.",
//             },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="group relative p-10 rounded-2xl
//                          bg-gradient-to-b from-white/[0.04] to-transparent
//                          transition-all duration-300
//                          hover:-translate-y-1 hover:bg-white/[0.06]"
//             >
//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 {item.title}
//               </h3>

//               <p className="text-gray-400 leading-relaxed">
//                 {item.desc}
//               </p>

//               {/* Accent Line */}
//               <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-500 transition-all duration-300 group-hover:w-full rounded-b-2xl" />
//             </div>
//           ))}
//         </div>

//         {/* Qualifier Row */}
//         <div className="grid md:grid-cols-3 gap-10 text-sm text-gray-500">
//           {[
//             "✔ Works alongside your team",
//             "✔ Direct collaboration",
//             "✔ Studio and shoot support",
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

const audiences = [
  {
    num: "01",
    title: "Brands",
    desc: "Businesses that want an external partner to coordinate strategy, campaigns, creative and production alongside their team.",
    check: "Works alongside your team",
    metric: "Company-to-company",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="22" height="16" rx="2"/>
        <path d="M9 8V6a5 5 0 0 1 10 0v2"/>
        <path d="M14 14v4"/>
        <circle cx="14" cy="13" r="1" fill="#B72524" stroke="none"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Founders",
    desc: "Founders developing their public voice through positioning, thought leadership, profile messaging and founder-led video.",
    check: "Direct collaboration",
    metric: "Founder-to-founder",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="10" r="5"/>
        <path d="M4 24c0-5.5 4.5-9 10-9s10 3.5 10 9"/>
        <path d="M20 6l2 2"/>
        <path d="M22 4l-2 2 2 2"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Production Teams",
    desc: "Teams planning podcasts, photo and video shoots or product shoots. GSM Studio has two podcast rooms in Trivandrum.",
    check: "Studio and shoot support",
    metric: "GSM Studio",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="2" width="8" height="14" rx="4"/>
        <path d="M6 14a8 8 0 0 0 16 0"/>
        <line x1="14" y1="22" x2="14" y2="26"/>
        <line x1="10" y1="26" x2="18" y2="26"/>
      </svg>
    ),
  },
];

export default function WhoThisIsFor() {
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

        .wtif-section {
          font-family: 'Red Hat Display', sans-serif;
          background: #080808;
          color: #fff;
          padding: 120px 72px;
          position: relative;
          overflow: hidden;
        }

        .wtif-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }

        /* left edge glow */
        .wtif-section::after {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #B72524, transparent);
          opacity: 0.5;
        }

        .wtif-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ── HEADER ── */
        .wtif-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 88px;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .wtif-header.show { opacity: 1; transform: translateY(0); }

        .wtif-eyebrow {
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

        .wtif-title {
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -2px;
          color: #fff;
        }
        .wtif-title span { color: #B72524; }

        .wtif-subtitle {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 15px;
          color: rgba(255,255,255,0.4);
          max-width: 300px;
          line-height: 1.7;
          text-align: right;
        }

        /* ── CARDS ── */
        .wtif-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          overflow: hidden;
        }

        .wtif-card {
          background: #0d0d0d;
          padding: 52px 44px 48px;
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
        .wtif-card.show { opacity: 1; transform: translateY(0); }
        .wtif-card.show:nth-child(2) { transition-delay: 0.1s; }
        .wtif-card.show:nth-child(3) { transition-delay: 0.2s; }
        .wtif-card:hover { background: #111; }
        .wtif-card.active { background: #101010; }

        /* top red sweep */
        .wtif-card::before {
          content: '';
          position: absolute;
          top: 0; left: 44px; right: 44px;
          height: 2px;
          background: #B72524;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
          border-radius: 0 0 2px 2px;
        }
        .wtif-card.active::before,
        .wtif-card:hover::before { transform: scaleX(1); }

        /* ghost number */
        .card-ghost {
          position: absolute;
          bottom: -10px;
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
        .wtif-card.active .card-ghost,
        .wtif-card:hover .card-ghost {
          -webkit-text-stroke-color: rgba(183,37,36,0.1);
        }

        /* step tag */
        .card-step {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #B72524;
          margin-bottom: 24px;
        }

        /* icon */
        .card-icon {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          border: 1px solid rgba(183,37,36,0.2);
          background: rgba(183,37,36,0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 32px;
          transition: border-color 0.3s, background 0.3s;
        }
        .wtif-card.active .card-icon,
        .wtif-card:hover .card-icon {
          border-color: rgba(183,37,36,0.45);
          background: rgba(183,37,36,0.13);
        }

        .card-title {
          font-size: clamp(22px, 2.2vw, 28px);
          font-weight: 900;
          letter-spacing: -0.5px;
          color: rgba(255,255,255,0.65);
          line-height: 1.15;
          margin-bottom: 16px;
          transition: color 0.3s;
        }
        .wtif-card.active .card-title,
        .wtif-card:hover .card-title { color: #fff; }

        .card-desc {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.85;
          color: rgba(255,255,255,0.35);
          margin-bottom: 28px;
          transition: color 0.3s;
        }
        .wtif-card.active .card-desc,
        .wtif-card:hover .card-desc { color: rgba(255,255,255,0.55); }

        /* divider */
        .card-divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin-bottom: 24px;
          transition: background 0.3s;
        }
        .wtif-card.active .card-divider,
        .wtif-card:hover .card-divider { background: rgba(183,37,36,0.2); }

        /* check + metric row */
        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .card-check {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Red Hat Text', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: rgba(255,255,255,0.25);
          transition: color 0.3s;
        }
        .wtif-card.active .card-check,
        .wtif-card:hover .card-check { color: rgba(255,255,255,0.5); }

        .check-icon {
          width: 20px; height: 20px;
          border-radius: 50%;
          border: 1px solid rgba(183,37,36,0.3);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: border-color 0.3s, background 0.3s;
        }
        .wtif-card.active .check-icon,
        .wtif-card:hover .check-icon {
          border-color: #B72524;
          background: rgba(183,37,36,0.1);
        }

        .card-metric {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(183,37,36,0.3);
          white-space: nowrap;
          transition: color 0.3s;
        }
        .wtif-card.active .card-metric,
        .wtif-card:hover .card-metric { color: #B72524; }

        /* ── BOTTOM STRIP ── */
        .wtif-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 56px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.06);
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.7s 0.45s ease, transform 0.7s 0.45s ease;
        }
        .wtif-bottom.show { opacity: 1; transform: translateY(0); }

        .bottom-text {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: rgba(255,255,255,0.3);
          max-width: 420px;
          line-height: 1.6;
        }
        .bottom-text strong { color: rgba(255,255,255,0.6); font-weight: 500; }

        .wtif-cta {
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
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .wtif-cta:hover {
          background: #9e1f1e;
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(183,37,36,0.4);
        }
        .wtif-cta svg { width: 14px; height: 14px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .wtif-section { padding: 80px 32px; }
          .wtif-cards { grid-template-columns: 1fr; }
          .wtif-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .wtif-subtitle { text-align: left; }
          .wtif-bottom { flex-direction: column; gap: 24px; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .wtif-section { padding: 60px 20px; }
          .wtif-title { font-size: 36px; }
          .wtif-card { padding: 36px 28px; }
          .card-ghost { font-size: 80px; }
        }
      `}</style>

      <section className="wtif-section" ref={sectionRef}>
        <div className="wtif-inner">

          {/* ── HEADER ── */}
          <div className={`wtif-header ${visible ? "show" : ""}`}>
            <div>
              <div className="wtif-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">Our Partnership Model</span>
              </div>
              <h2 className="wtif-title">
                Who This Is <span>For</span>
              </h2>
            </div>
            <p className="wtif-subtitle">
              We work with brands, founders and production teams across industries. Each partnership starts with your goals and the support you need.
            </p>
          </div>

          {/* ── CARDS ── */}
          <div className="wtif-cards">
            {audiences.map((a, i) => (
              <div
                key={i}
                className={`wtif-card ${visible ? "show" : ""} ${active === i ? "active" : ""}`}
                onClick={() => setActive(active === i ? null : i)}
              >
                <span className="card-ghost">{a.num}</span>

                <p className="card-step">Type {a.num}</p>

                <div className="card-icon">{a.icon}</div>

                <h3 className="card-title">{a.title}</h3>
                <p className="card-desc">{a.desc}</p>

                <div className="card-divider" />

                <div className="card-footer">
                  <div className="card-check">
                    <div className="check-icon">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#B72524" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 5l2 2 4-4"/>
                      </svg>
                    </div>
                    {a.check}
                  </div>
                  <span className="card-metric">{a.metric}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ── BOTTOM ── */}
          <div className={`wtif-bottom ${visible ? "show" : ""}`}>
            <p className="bottom-text">
              Need a different mix of support? <strong>We tailor the scope to your audience, timeline and budget.</strong>
            </p>
            {/* <button className="wtif-cta">
              Work With Us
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