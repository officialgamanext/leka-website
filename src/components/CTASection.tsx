"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useDemoModal } from "@/components/DemoModalContext";
import styles from "./CTASection.module.css";

export default function CTASection() {
  const { openModal } = useDemoModal();
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.bgGlow} />

          {/* Left Column: Text Content */}
          <div className={styles.content}>
            <h2 className={styles.title}>Ready to Grow Your Business?</h2>
            <p className={styles.desc}>
              Join thousands of businesses that trust LEKA for their billing, stock tracking, and management needs. Get started today with a free demo customized for your industry.
            </p>
            <div className={styles.actions}>
              <Link href="#" onClick={(e) => { e.preventDefault(); openModal(); }} className={styles.demoBtn}>
                <span>Book a Demo</span>
                <ArrowRight size={18} />
              </Link>
              <Link href="#contact" className={styles.contactBtn}>
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Devices */}
          <div className={styles.visual}>
            {/* Mock Laptop */}
            <div className={styles.laptopMock}>
              <div className={styles.laptopScreen}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ width: '24px', height: '4px', backgroundColor: 'var(--brand-purple)', borderRadius: '2px' }} />
                  <div style={{ display: 'flex', gap: '3px' }}>
                    <div style={{ width: '4px', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '50%' }} />
                    <div style={{ width: '4px', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '50%' }} />
                  </div>
                </div>

                {/* Dashboard layout */}
                <div className={styles.dashRow}>
                  <div className={styles.dashCol}>
                    <div style={{ width: '80%', height: '3px', backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
                    <div style={{ width: '100%', height: '8px', background: 'linear-gradient(90deg, #5F27CD 0%, #2E86DE 100%)', borderRadius: '2px', marginTop: '4px' }} />
                  </div>
                  <div className={styles.dashCol}>
                    <div style={{ width: '60%', height: '3px', backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
                    <div style={{ width: '100%', height: '8px', background: 'linear-gradient(90deg, #FF7A00 0%, #FF9F43 100%)', borderRadius: '2px', marginTop: '4px' }} />
                  </div>
                  <div className={styles.dashCol}>
                    <div style={{ width: '70%', height: '3px', backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
                    <div style={{ width: '100%', height: '8px', background: 'linear-gradient(90deg, #10AC84 0%, #1DD1A1 100%)', borderRadius: '2px', marginTop: '4px' }} />
                  </div>
                </div>

                {/* Lower grid chart */}
                <div style={{ display: 'flex', gap: '4px', flex: 1, marginTop: '4px' }}>
                  <div style={{ flex: 2, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '4px', padding: '3px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ width: '30%', height: '3px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '1.5px' }} />
                    <div style={{ width: '100%', height: '18px', borderBottom: '1px solid #5F27CD', position: 'relative', marginTop: '4px' }}>
                      {/* SVG wavy line graph */}
                      <svg width="100%" height="100%" viewBox="0 0 100 20" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0 }}>
                        <path d="M0 15 Q20 5, 40 12 T80 4 T100 8" fill="none" stroke="#5F27CD" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                  <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '4px', padding: '3px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <div style={{ width: '80%', height: '2px', backgroundColor: 'rgba(255,255,255,0.3)' }} />
                    <div style={{ width: '60%', height: '2px', backgroundColor: 'rgba(255,255,255,0.2)' }} />
                    <div style={{ width: '90%', height: '2px', backgroundColor: 'rgba(255,255,255,0.2)' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Mock Mobile */}
            <div className={styles.mobileMock}>
              <div className={styles.mobileScreen}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ width: '12px', height: '3px', backgroundColor: '#e2e8f0', borderRadius: '1px' }} />
                  <div style={{ width: '4px', height: '4px', backgroundColor: '#5f27cd', borderRadius: '50%' }} />
                </div>
                
                {/* Dashboard metric card */}
                <div style={{ backgroundColor: 'rgba(95,39,205,0.05)', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '4px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.4rem', color: 'var(--text-muted)' }}>Revenue Today</span>
                  <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--brand-purple)' }}>₹14,240</span>
                </div>

                {/* Graph representation */}
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '40px', padding: '0 4px' }}>
                  <div style={{ width: '6px', height: '15px', backgroundColor: '#5f27cd', borderRadius: '1px 1px 0 0' }} />
                  <div style={{ width: '6px', height: '28px', backgroundColor: '#2e86de', borderRadius: '1px 1px 0 0' }} />
                  <div style={{ width: '6px', height: '10px', backgroundColor: '#ff7a00', borderRadius: '1px 1px 0 0' }} />
                  <div style={{ width: '6px', height: '35px', backgroundColor: '#10ac84', borderRadius: '1px 1px 0 0' }} />
                  <div style={{ width: '6px', height: '20px', backgroundColor: '#fd79a8', borderRadius: '1px 1px 0 0' }} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
