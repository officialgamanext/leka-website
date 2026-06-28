"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { X, CheckCircle, ArrowRight } from "lucide-react";
import styles from "./BookDemoModal.module.css";

interface DemoModalContextType {
  openModal: (service?: string) => void;
  closeModal: () => void;
  isOpen: boolean;
}

const DemoModalContext = createContext<DemoModalContextType | undefined>(undefined);

export function useDemoModal() {
  const context = useContext(DemoModalContext);
  if (!context) {
    throw new Error("useDemoModal must be used within a DemoModalProvider");
  }
  return context;
}

interface ProviderProps {
  children: React.ReactNode;
}

export function DemoModalProvider({ children }: ProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const services = [
    // Products
    { label: "Cafes Billing Software", value: "Cafes Billing" },
    { label: "Bakeries Billing Software", value: "Bakeries Billing" },
    { label: "Retail Billing Software", value: "Retail Billing" },
    { label: "Restaurants Billing Software", value: "Restaurants Billing" },
    { label: "Hotels Management Software", value: "Hotels Management" },
    { label: "Tiffin Shop Billing Software", value: "Tiffin Shop Billing" },
    { label: "Staying Hotels Billing Software", value: "Staying Hotels" },
    // Solutions
    { label: "School Management System", value: "School Management" },
    { label: "College Management System", value: "College Management" },
    { label: "Pharmacy Management System", value: "Pharmacy Management" },
    { label: "Hospital Management System", value: "Hospital Management" },
    { label: "Stock Management System", value: "Stock Management" },
    { label: "Custom Software Development", value: "Custom Software" },
  ];

  const openModal = (serviceName?: string) => {
    if (serviceName) {
      // Try to find matching value or set direct
      const matched = services.find(
        s => s.value.toLowerCase().includes(serviceName.toLowerCase()) || 
             s.label.toLowerCase().includes(serviceName.toLowerCase())
      );
      setService(matched ? matched.value : serviceName);
      setDefaultService(matched ? matched.value : serviceName);
    } else {
      setService(services[0].value);
      setDefaultService("");
    }
    setIsOpen(true);
    setSuccess(false);
    setErrorMsg("");
    setName("");
    setPhone("");
    setCity("");
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  // Close on Escape Key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !service || !city) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, service, city }),
      });

      if (response.ok) {
        setSuccess(true);
      } else {
        const data = await response.json();
        setErrorMsg(data.error || "Failed to submit demo request.");
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DemoModalContext.Provider value={{ openModal, closeModal, isOpen }}>
      {children}

      {/* Modal Overlay */}
      {isOpen && (
        <div className={styles.backdrop} onClick={closeModal}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal} aria-label="Close modal">
              <X size={20} />
            </button>

            {!success ? (
              <>
                <div className={styles.header}>
                  <h2 className={styles.title}>Book a Free Demo</h2>
                  <p className={styles.subtitle}>
                    Fill out the form below and our software experts will contact you for a personalized walkthrough.
                  </p>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                  {errorMsg && (
                    <div style={{ color: "#d63031", fontSize: "0.85rem", fontWeight: 600, textAlign: "center" }}>
                      {errorMsg}
                    </div>
                  )}

                  <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="demo-name">Full Name</label>
                    <input
                      className={styles.input}
                      id="demo-name"
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="demo-phone">Mobile Number</label>
                    <input
                      className={styles.input}
                      id="demo-phone"
                      type="tel"
                      placeholder="e.g. 6281288314"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="demo-service">Selected Software / Solution</label>
                    <select
                      className={styles.select}
                      id="demo-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      required
                    >
                      {services.map((item, idx) => (
                        <option key={idx} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="demo-city">City / Location</label>
                    <input
                      className={styles.input}
                      id="demo-city"
                      type="text"
                      placeholder="e.g. Nellore"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </div>

                  <button className={styles.submitBtn} type="submit" disabled={loading}>
                    {loading ? (
                      <span className={styles.spinner} />
                    ) : (
                      <>
                        <span>Submit Booking</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className={styles.successContainer}>
                <div className={styles.successIcon}>
                  <CheckCircle size={36} />
                </div>
                <h2 className={styles.successTitle}>Demo Booked!</h2>
                <p className={styles.successDesc}>
                  Thank you, <strong>{name}</strong>. We have received your booking for <strong>{service}</strong>. Our team will reach out to you shortly.
                </p>
                <button className={styles.successCloseBtn} onClick={closeModal}>
                  Got It
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </DemoModalContext.Provider>
  );
}
