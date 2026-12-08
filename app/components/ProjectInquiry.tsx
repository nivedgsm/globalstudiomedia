"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import styles from "./ProjectInquiry.module.css";
import { gsmWhatsAppLink } from "./whatsapp";

const services = [
  "Integrated Marketing Communication (IMC)",
  "Content Production",
  "Social Media Management",
  "Web Development & Digital Solutions",
  "Graphics Design",
  "Performance Marketing",
  "Branding & Personal Branding",
  "PR & Communications",
  "Strategic Consulting",
  "GSM Studio Booking",
  "Other",
];

const budgets = ["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1 lakh", "₹1 lakh–₹3 lakhs", "₹3 lakhs and above", "Still deciding"];

export default function ProjectInquiry() {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const budget = value("budget");
    const body = [
      "Hi GSM, I would like to discuss a project.",
      "",
      `Full name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Email: ${value("email")}`,
      `Project type: ${value("service")}`,
      ...(budget ? [`Budget: ${budget}`] : []),
      "",
      "Project details:",
      value("details"),
    ].join("\r\n");

    const link = gsmWhatsAppLink(body);
    setDraft(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="project-inquiry" className={styles.section} aria-labelledby="inquiry-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Project Inquiry</p>
        <h2 id="inquiry-title">Start a Project<br />with Global Studio Media</h2>
        <p className={styles.intro}>Tell us about your project. WhatsApp will open with your inquiry ready to review and send.</p>

        <form method="post" className={styles.form} onSubmit={sendInquiry} onInvalidCapture={() => setError("Check the highlighted field and complete all required information.")}
          onChange={() => { setDraft(""); setError(""); }}>
          <div className={styles.fields}>
            <label>Full Name <b aria-hidden="true">*</b>
              <input required name="name" autoComplete="name" pattern=".*\S.*" maxLength={100} />
            </label>
            <label>Phone Number <b aria-hidden="true">*</b>
              <input required name="phone" type="tel" autoComplete="tel" pattern="\+?[0-9][0-9 .\(\)\-]{5,23}" title="Enter a phone number with at least six characters" maxLength={25} />
            </label>
            <label>Email Address <b aria-hidden="true">*</b>
              <input required name="email" type="email" autoComplete="email" maxLength={160} />
            </label>
            <label>Project Budget <span>(Optional)</span>
              <select name="budget" defaultValue="">
                <option value="">Select a budget range</option>
                {budgets.map((budget) => <option key={budget}>{budget}</option>)}
              </select>
            </label>
            <label>Project Type <b aria-hidden="true">*</b>
              <select name="service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                {services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>
            <label>Project Details <b aria-hidden="true">*</b>
              <textarea required name="details" rows={3} maxLength={1200} onChange={(event) => {
                const field = event.currentTarget;
                field.setCustomValidity(field.value && !field.value.trim() ? "Enter your project details." : "");
              }} />
            </label>
          </div>
          <button type="submit" className={styles.submit}>Continue to WhatsApp <ArrowRight size={19} aria-hidden="true" /></button>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <div aria-live="polite">
            {draft && <p className={styles.status}>Your inquiry is ready. Review and send it in WhatsApp. <a href={draft} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a></p>}
          </div>
        </form>
      </div>
    </section>
  );
}
