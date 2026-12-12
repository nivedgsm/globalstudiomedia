import Link from "next/link";
import { gsmWhatsAppLink } from "./whatsapp";

const WHATSAPP_URL = gsmWhatsAppLink("Hi GSM, I’d like to discuss a project.");

export default function FooterCTA() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700;900&family=Red+Hat+Text:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .gsm-footer-wrap {
          font-family: 'Red Hat Display', sans-serif;
          background: #050505;
          color: #fff;
          position: relative;
          overflow: hidden;
        }

        /* ══ CTA BAND ══ */
        .cta-band {
          position: relative;
          padding: 120px 72px 100px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
        }
        .cta-band::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }
        .cta-bg-text {
          position: absolute;
          bottom: -20px; left: -10px;
          font-size: clamp(100px, 16vw, 220px);
          font-weight: 900;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.03);
          letter-spacing: -8px; line-height: 1;
          user-select: none; pointer-events: none; white-space: nowrap;
        }
        .cta-inner {
          max-width: 1200px; margin: 0 auto;
          position: relative; z-index: 2;
          display: grid; grid-template-columns: 1fr auto;
          gap: 64px; align-items: center;
        }
        .cta-eyebrow { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
        .eyebrow-line { width: 32px; height: 2px; background: #B72524; border-radius: 2px; }
        .eyebrow-text {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 11px; font-weight: 500; letter-spacing: 3px;
          text-transform: uppercase; color: #B72524;
        }
        .cta-headline {
          font-size: clamp(44px, 6vw, 88px);
          font-weight: 900; line-height: 0.95; letter-spacing: -3px;
          color: #fff; margin-bottom: 28px;
        }
        .cta-headline span { color: #B72524; }
        .cta-sub {
          font-family: 'Red Hat Text', sans-serif;
          font-size: 16px; color: rgba(255,255,255,0.4);
          max-width: 440px; line-height: 1.75;
        }
        .cta-right { display: flex; flex-direction: column; align-items: flex-end; gap: 20px; flex-shrink: 0; }

        .cta-btn-primary {
          display: inline-flex; align-items: center; gap: 12px;
          background: #B72524; color: #fff; border: none;
          padding: 18px 40px;
          font-family: 'Red Hat Display', sans-serif;
          font-size: 13px; font-weight: 700; letter-spacing: 2px;
          text-transform: uppercase; cursor: pointer; border-radius: 60px;
          white-space: nowrap;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .cta-btn-primary:hover {
          background: #9e1f1e; transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(183,37,36,0.45);
        }
        .cta-btn-secondary {
          display: inline-flex; align-items: center; gap: 10px;
          background: transparent; color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.12);
          padding: 14px 32px;
          font-family: 'Red Hat Display', sans-serif;
          font-size: 12px; font-weight: 600; letter-spacing: 1.5px;
          text-transform: uppercase; cursor: pointer; border-radius: 60px;
          white-space: nowrap; text-decoration: none;
          transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .cta-btn-secondary:hover { border-color: rgba(255,255,255,0.3); color: #fff; transform: translateY(-1px); }

        /* ══ FOOTER ══ */
        .footer-main { padding: 72px 72px 0; }
        .footer-grid {
          max-width: 1200px; margin: 0 auto;
          display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr;
          gap: 48px; padding-bottom: 64px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .footer-logo { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; text-decoration: none; }
        .footer-logo-text { display: flex; flex-direction: column; line-height: 1.2; }
        .footer-logo-text span { font-size: 13px; font-weight: 900; letter-spacing: 2.5px; color: #fff; text-transform: uppercase; }
        .brand-desc { font-family: 'Red Hat Text', sans-serif; font-size: 13px; color: rgba(255,255,255,0.35); line-height: 1.8; margin-bottom: 32px; max-width: 280px; }
        .socials { display: flex; gap: 10px; }
        .social-btn {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.04);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.4); text-decoration: none;
          transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.2s;
        }
        .social-btn:hover { border-color: #B72524; background: rgba(183,37,36,0.1); color: #B72524; transform: translateY(-2px); }
        .social-btn svg { width: 16px; height: 16px; }
        .col-heading { font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.25); margin-bottom: 24px; font-family: 'Red Hat Text', sans-serif; }
        .col-links { list-style: none; display: flex; flex-direction: column; gap: 14px; }
        .col-links a { font-family: 'Red Hat Text', sans-serif; font-size: 14px; color: rgba(255,255,255,0.45); text-decoration: none; display: flex; align-items: center; gap: 8px; transition: color 0.2s, gap 0.2s; }
        .col-links a:hover { color: #fff; gap: 12px; }
        .col-links a::before { content: ''; width: 4px; height: 4px; border-radius: 50%; background: rgba(183,37,36,0.4); flex-shrink: 0; transition: background 0.2s; }
        .col-links a:hover::before { background: #B72524; }
        .contact-item { display: flex; flex-direction: column; gap: 4px; margin-bottom: 20px; }
        .contact-label { font-family: 'Red Hat Text', sans-serif; font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.2); }
        .contact-link { overflow-wrap: anywhere; min-width: 0; font-family: 'Red Hat Text', sans-serif; font-size: 14px; color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.2s; display: flex; align-items: center; gap: 6px; }
        .contact-link:hover { color: #B72524; }
        .contact-link svg { width: 13px; height: 13px; flex-shrink: 0; opacity: 0.6; }
        .footer-bottom { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 28px 0 40px; gap: 24px; flex-wrap: wrap; }
        .footer-copy { font-family: 'Red Hat Text', sans-serif; font-size: 12px; color: rgba(255,255,255,0.2); letter-spacing: 0.3px; }
        .footer-copy span { color: #B72524; }

        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; } }
        @media (max-width: 860px) {
          .cta-band { padding: 80px 32px; }
          .cta-inner { grid-template-columns: 1fr; gap: 40px; }
          .cta-right { align-items: flex-start; }
          .footer-main { padding: 56px 32px 0; }
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .cta-band { padding: 64px 20px; }
          .cta-headline { font-size: 36px; letter-spacing: -1px; }
          .footer-main { padding: 48px 20px 0; }
          .footer-grid { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; align-items: flex-start; gap: 16px; }
        }
      `}</style>

      <footer id="contact" className="gsm-footer-wrap">

        {/* ══ CTA BAND ══ */}
        <div className="cta-band">
          <div className="cta-bg-text">TOGETHER.</div>
          <div className="cta-inner">
            <div>
              <div className="cta-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">Get Started</span>
              </div>
              <h2 className="cta-headline">
                Let’s Build<br />Your Brand<br /><span>Together.</span>
              </h2>
              <p className="cta-sub">
                From strategy to execution, we bring the right media and marketing capabilities around your goals.
              </p>
            </div>
            <div className="cta-right">

              <a href="/contact/#project-inquiry" className="cta-btn-primary">
                Start a Conversation
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M8 3l4 4-4 4"/>
                </svg>
              </a>
              {/* Opens WhatsApp with pre-filled message */}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cta-btn-secondary">
                Send Us a Message
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12L12 2M12 2H5M12 2v7"/>
                </svg>
              </a>
              <a href="/pdf/GSM%20_Brand%20Portfolio.pdf" download="GSM Brand Portfolio.pdf" className="cta-btn-secondary">
                Download Brand Portfolio (PDF)
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 2v7m-3-3 3 3 3-3M2 10v2h10v-2" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ══ FOOTER MAIN ══ */}
        <div className="footer-main">
          <div className="footer-grid">

            {/* Brand */}
            <div className="footer-brand">
              <a href="/" className="footer-logo">
                <img src="/logo.webp" alt="Global Studio Media" style={{ width: 64, height: 64, objectFit: "contain" }} />
                <div className="footer-logo-text">
                  <span>Global</span>
                  <span>Studio</span>
                  <span>Media</span>
                </div>
              </a>
              <p className="brand-desc">
                An integrated marketing communication partner for brands and founders in Trivandrum, Kerala.
              </p>
              <div className="socials">
                <a href="https://instagram.com/globalstudiomedia" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <circle cx="12" cy="12" r="4.5"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
                <a href="https://linkedin.com/company/globalstudiomedia" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="3"/>
                    <path d="M7 10v7M7 7v.5"/><path d="M11 17v-4c0-1.5 1-2 2-2s2 .5 2 2v4"/><path d="M11 10v7"/>
                  </svg>
                </a>
                <a href="https://tiktok.com/@globalstudiomedia" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                  </svg>
                </a>
                <a href="https://youtube.com/@globalstudiomedia" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="4"/>
                    <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="footer-col">
              <p className="col-heading">Navigation</p>
              <ul className="col-links">
                <li><a href="/">Home</a></li>
                <li><a href="/services/">Services</a></li>
                <li><a href="/services/#process">Process</a></li>
                <li><a href="/our-work/">Portfolio</a></li>
                <li><a href="/about/">About Us</a></li>
                <li><a href="/team/">Team</a></li>
                <li><a href="/contact/">Contact</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <p className="col-heading">Services</p>
              <ul className="col-links">
                <li><Link href="/services/#imc">Integrated Marketing Communication (IMC)</Link></li>
                <li><a href="/services/">Content Production</a></li>
                <li><a href="/services/">Social Media Management</a></li>
                <li><a href="/services/">Web & Digital Solutions</a></li>
                <li><a href="/services/">Performance Marketing</a></li>
                <li><a href="/services/">Branding & Communication</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <p className="col-heading">Contact</p>
              <div className="contact-item">
                <span className="contact-label">Email</span>
                <a href="mailto:hello@globalstudiomedia.com" className="contact-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8l10 6 10-6"/></svg>
                  hello@globalstudiomedia.com
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-label">Business</span>
                <a href="mailto:contact@globalstudiomedia.com" className="contact-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8l10 6 10-6"/></svg>
                  contact@globalstudiomedia.com
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-label">Phone</span>
                <a href="tel:+917559974470" className="contact-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
                  +91 7559974470
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-label">WhatsApp</span>
                {/* Same WhatsApp deep link — opens chat with pre-filled "Hi GSM, I’d like to discuss a project." */}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/>
                    <path d="M8 12c0 2.2 1.8 4 4 4 .7 0 1.4-.2 2-.5l2.5.5-.5-2.5c.3-.6.5-1.3.5-2a4 4 0 0 0-4-4"/>
                  </svg>
                  Message on WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="footer-bottom">
            <p className="footer-copy">
              © {new Date().getFullYear()} <span>Global Studio Media</span>. All rights reserved.
            </p>

          </div>
        </div>

      </footer>
    </>
  );
}
