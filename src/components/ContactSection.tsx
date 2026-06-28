"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, Send } from "lucide-react";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "cafe",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      businessType: "cafe",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 5000);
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
                  <a href="mailto:support@leka.io" className={styles.infoVal}>support@leka.io</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={18} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Office Location</span>
                  <span className={styles.infoVal}>Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact/Booking Form */}
          <div className={styles.formCard}>
            <form onSubmit={handleSubmit} className={styles.form}>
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
                    placeholder="Enter phone number"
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

              <button type="submit" className={styles.submitBtn}>
                <span>Send Message / Book Demo</span>
                <Send size={16} />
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
