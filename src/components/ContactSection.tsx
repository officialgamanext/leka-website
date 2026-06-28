"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, Send, Loader2 } from "lucide-react";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "cafe",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          businessType: "cafe",
          message: "",
        });
        setTimeout(() => setSubmitted(false), 7000);
      } else {
        const data = await response.json();
        setErrorMsg(data.error || "Failed to submit inquiry.");
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={`section-padding ${styles.section}`}>
      <div className={`glow-bg glow-purple ${styles.bgGlow}`} />

      <div className="container">
        <div className={styles.grid}>
          {/* Left Column: Info panels */}
          <div className={styles.info}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-purple)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Connect With Us</span>
              </div>
              <h2 className={styles.title}>
                Get in Touch & Book a <span className={styles.titleHighlight}>Live Demo</span>
              </h2>
            </div>
            
            <p className={styles.desc}>
              Have questions about our billing software, or need a custom build? Contact our team. We&apos;ll show you a live personalized walkthrough of LEKA.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <Phone size={18} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Call Us</span>
                  <a href="tel:+916281288314" className={styles.infoVal}>+91 62812 88314</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <Mail size={18} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Email Support</span>
                  <a href="mailto:official.gamanext@gmail.com" className={styles.infoVal}>official.gamanext@gmail.com</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={18} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Office Location</span>
                  <span className={styles.infoVal}>Chandramouli nagar, opp to nippo factory, Nellore, Andhra Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact/Booking Form */}
          <div className={styles.formCard}>
            <form onSubmit={handleSubmit} className={styles.form}>
              {errorMsg && (
                <div style={{ color: "#d63031", fontSize: "0.85rem", fontWeight: 600, padding: "0.5rem", textAlign: "center" }}>
                  {errorMsg}
                </div>
              )}

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name" className={styles.label}>Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="phone" className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="e.g. 6281288314"
                    required
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="email" className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="name@business.com"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="businessType" className={styles.label}>Business / System Type</label>
                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="cafe">Cafe / Bakery Billing</option>
                    <option value="retail">Retail Shop Billing</option>
                    <option value="restaurant">Restaurant Billing</option>
                    <option value="hotel">Hotel / Staying Hotel Billing</option>
                    <option value="tiffin">Tiffin Shop Billing</option>
                    <option value="school">School / College Management</option>
                    <option value="pharmacy">Pharmacy Management</option>
                    <option value="hospital">Hospital Management</option>
                    <option value="stock">Stock Management</option>
                    <option value="custom">Custom Software Development</option>
                  </select>
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message" className={styles.label}>How can we help you?</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textarea}
                  placeholder="Tell us about your business or software requirements..."
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? (
                  <>
                    <span>Sending...</span>
                    <Loader2 size={16} className="animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Send Message / Book Demo</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {submitted && (
                <div className={styles.successMsg}>
                  <CheckCircle size={18} />
                  <span>Thank you! Your request was sent successfully. We&apos;ll contact you shortly.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
