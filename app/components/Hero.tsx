// import FloatingNavbar from "./FloatingNavbar";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen bg-black px-4 sm:px-6 overflow-hidden">

//       {/* Floating Navbar */}
//       <FloatingNavbar />

//       {/* Subtle Ambient Glow */}
//       <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-red-600/10 blur-[120px] rounded-full" />

//       {/* Content */}
//       <div className="relative z-10 min-h-screen max-w-6xl mx-auto flex flex-col justify-center text-left">

//         <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-white max-w-4xl">
//           We build
//           <span className="block text-red-500">short-form content</span>
//           that earns attention.
//         </h1>

//         <p className="mt-6 md:mt-8 text-lg md:text-xl text-gray-400 max-w-2xl">
//           High-retention Instagram Reels engineered for visibility, speed,
//           and consistency — without burning creators out.
//         </p>

//         <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6">
//           <button className="w-full sm:w-auto px-8 md:px-10 py-4 bg-red-600 hover:bg-red-700 active:scale-95 transition rounded-full font-semibold text-white text-sm md:text-base">
//             Work With Us
//           </button>

//           <button className="w-full sm:w-auto px-8 md:px-10 py-4 border border-white/20 hover:border-white/40 active:scale-95 transition rounded-full font-medium text-white text-sm md:text-base">
//             View Work
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// components/Hero.tsx
"use client";

import { useRef } from "react";

export default function Hero() {
  return (
    <section className="hero-wrapper">
      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="logo">
          {/* GSM Globe SVG */}
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="22" r="20" stroke="#B72524" strokeWidth="1.8" fill="none"/>
            {/* Latitude lines */}
            <ellipse cx="22" cy="22" rx="20" ry="8" stroke="#B72524" strokeWidth="1.2" fill="none"/>
            <line x1="2" y1="22" x2="42" y2="22" stroke="#B72524" strokeWidth="1.2"/>
            <line x1="22" y1="2" x2="22" y2="42" stroke="#B72524" strokeWidth="1.2"/>
            {/* Longitude curves */}
            <path d="M22 2 Q34 22 22 42" stroke="#B72524" strokeWidth="1.2" fill="none"/>
            <path d="M22 2 Q10 22 22 42" stroke="#B72524" strokeWidth="1.2" fill="none"/>
            <text x="22" y="26" textAnchor="middle" fill="#B72524" fontSize="11" fontWeight="900" fontFamily="'Red Hat Display', sans-serif" letterSpacing="0.5">GSM</text>
          </svg>
          <div className="logo-text">
            <span className="logo-global">Global</span>
            <span className="logo-studio">Studio Media<span className="logo-dot">.</span></span>
          </div>
        </div>

        <ul className="nav-links">
          {["Home", "About Us", "Our Services", "Portfolio", "Pages", "Contact Us"].map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>

        <div className="nav-cta">
          <div className="phone-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#B72524"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
          </div>
          <div>
            <p className="phone-label">PHONE NUMBER</p>
            <p className="phone-number">+1 679 9473 9876</p>
          </div>
        </div>
      </nav>

      {/* ── HERO MAIN ── */}
      <div className="hero-main">
        {/* Left stats */}
        <div className="hero-left">
          <div className="team-avatars">
            <div className="avatar-stack">
              <img src="https://i.pravatar.cc/40?img=5" alt="team" className="avatar" />
              <img src="https://i.pravatar.cc/40?img=8" alt="team" className="avatar avatar2" />
            </div>
            <p className="team-label">The expert team behind &amp; dedicated to every project.</p>
          </div>

          <div className="stats">
            {[
              { num: "500+", label: "Happy Client" },
              { num: "125+", label: "Project Done" },
              { num: "450+", label: "Media Featured" },
            ].map(({ num, label }) => (
              <div key={label} className="stat-item">
                <span className="stat-num">{num}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Center — big title */}
        <div className="hero-center">
          <h1 className="hero-title">
            <span className="title-row">
              CRE
              <span className="title-img-slot" />
              TIVE
            </span>
            <span className="title-row row2">AGENCY</span>
          </h1>
        </div>

        {/* Right column */}
        <div className="hero-right">
          <p className="hero-body">
            Global stories told with precision. We craft high-impact media, branding, and digital experiences for studios and creators worldwide.
          </p>
          <button className="cta-btn">
            GET STARTED
            <span className="btn-arrow">→</span>
          </button>
          <button className="play-btn" aria-label="Play showreel">
            <span>▶</span>
          </button>
        </div>
      </div>

      {/* ── TICKER ── */}
      <div className="ticker-bar">
        <div className="ticker-track">
          {["BRANDING", "GRAPHIC DESIGN", "WEB DESIGN", "DIGITAL MARKETING", "BRANDING", "GRAPHIC DESIGN", "WEB DESIGN", "DIGITAL MARKETING"].map((t, i) => (
            <span key={i} className="ticker-group">
              <span className="ticker-item">{t}</span>
              <span className="ticker-dot">✦</span>
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700;900&family=Red+Hat+Text:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-wrapper {
          font-family: 'Red Hat Display', sans-serif;
          background: #000;
          color: #fff;
          overflow: hidden;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* ── NAVBAR ── */
        .navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 52px;
          background: #000;
          border-bottom: 1px solid rgba(183,37,36,0.2);
          position: relative;
          z-index: 10;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.15;
        }

        .logo-global {
          font-size: 18px;
          font-weight: 700;
          color: #B72524;
          letter-spacing: 0.5px;
        }

        .logo-studio {
          font-size: 15px;
          font-weight: 500;
          color: #4D4A49;
          letter-spacing: 0.5px;
        }

        .logo-dot { color: #B72524; }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 28px;
        }

        .nav-links a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          font-family: 'Red Hat Text', sans-serif;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: #B72524; }

        .nav-cta {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(183,37,36,0.1);
          border: 1px solid rgba(183,37,36,0.3);
          border-radius: 50px;
          padding: 10px 18px;
        }

        .phone-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #B72524;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .phone-label {
          font-size: 9px;
          letter-spacing: 2px;
          color: #4D4A49;
          font-family: 'Red Hat Text', sans-serif;
        }

        .phone-number {
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.5px;
        }

        /* ── HERO MAIN ── */
        .hero-main {
          display: flex;
          align-items: center;
          flex: 1;
          padding: 48px 52px 0;
          gap: 0;
          position: relative;
          min-height: 460px;
        }

        /* LEFT */
        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 44px;
          z-index: 2;
          min-width: 160px;
        }

        .team-avatars {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar-stack { position: relative; width: 64px; height: 40px; }

        .avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 2px solid #B72524;
          object-fit: cover;
          position: absolute;
          top: 0;
        }

        .avatar2 { left: 20px; }

        .team-label {
          font-size: 10px;
          font-family: 'Red Hat Text', sans-serif;
          line-height: 1.6;
          color: #4D4A49;
          max-width: 110px;
          font-weight: 400;
        }

        .stats { display: flex; flex-direction: column; gap: 20px; }

        .stat-item { display: flex; flex-direction: column; gap: 2px; }

        .stat-num {
          font-size: 38px;
          font-weight: 900;
          color: #B72524;
          line-height: 1;
          letter-spacing: -1px;
        }

        .stat-label {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #4D4A49;
          font-family: 'Red Hat Text', sans-serif;
        }

        /* CENTER — title */
        .hero-center {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-title {
          display: flex;
          flex-direction: column;
          line-height: 0.88;
          text-align: center;
        }

        .title-row {
          font-size: clamp(72px, 11vw, 138px);
          font-weight: 900;
          color: #B72524;
          letter-spacing: -3px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeUp 0.7s ease both;
        }

        .row2 { animation-delay: 0.15s; }

        .title-img-slot {
          display: inline-block;
          width: clamp(56px, 7.5vw, 96px);
          height: clamp(72px, 9.5vw, 116px);
          background: url('https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80') center/cover no-repeat;
          border-radius: 60px;
          margin: 0 10px;
          vertical-align: middle;
          transform: translateY(-4px);
          border: 2px solid #B72524;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* RIGHT */
        .hero-right {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 24px;
          z-index: 2;
          min-width: 210px;
          max-width: 250px;
          animation: fadeUp 0.7s 0.28s ease both;
        }

        .hero-body {
          font-size: 13px;
          font-family: 'Red Hat Text', sans-serif;
          line-height: 1.75;
          color: #4D4A49;
          font-weight: 400;
        }

        .cta-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #B72524;
          color: #fff;
          border: none;
          border-radius: 50px;
          padding: 14px 28px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          text-transform: uppercase;
          font-family: 'Red Hat Display', sans-serif;
          transition: transform 0.18s, box-shadow 0.18s, background 0.18s;
        }
        .cta-btn:hover {
          background: #9e1f1e;
          transform: scale(1.04);
          box-shadow: 0 8px 28px rgba(183,37,36,0.4);
        }
        .btn-arrow { font-size: 16px; }

        .play-btn {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: transparent;
          border: 2px solid rgba(183,37,36,0.5);
          color: #B72524;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, border-color 0.2s;
        }
        .play-btn:hover {
          background: rgba(183,37,36,0.12);
          border-color: #B72524;
        }

        /* ── TICKER ── */
        .ticker-bar {
          background: #B72524;
          overflow: hidden;
          padding: 14px 0;
          margin-top: 40px;
        }

        .ticker-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: ticker 20s linear infinite;
        }

        .ticker-group {
          display: flex;
          align-items: center;
        }

        .ticker-item {
          font-size: 15px;
          font-weight: 900;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 0 28px;
          color: #fff;
          white-space: nowrap;
        }

        .ticker-dot {
          color: rgba(0,0,0,0.4);
          font-size: 13px;
        }

        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .hero-main { flex-direction: column; padding: 28px 24px 0; gap: 28px; align-items: flex-start; }
          .hero-left { flex-direction: row; flex-wrap: wrap; gap: 24px; }
          .stats { flex-direction: row; gap: 24px; }
          .hero-right { max-width: 100%; }
          .title-row { font-size: clamp(48px, 14vw, 90px); letter-spacing: -2px; }
          .navbar { padding: 14px 20px; flex-wrap: wrap; gap: 12px; }
          .nav-links { display: none; }
        }

        @media (max-width: 480px) {
          .hero-main { padding: 16px 16px 0; }
          .title-row { font-size: 44px; letter-spacing: -1px; }
          .ticker-item { font-size: 12px; padding: 0 18px; }
          .stat-num { font-size: 28px; }
        }
      `}</style>
    </section>
  );
}