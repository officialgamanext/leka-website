"use client";

import React from "react";
import Link from "next/link";
import { Star, ArrowRight, Play, Smile, Shield, Headphones, Cloud, TrendingUp } from "lucide-react";
import { useDemoModal } from "@/components/DemoModalContext";
import styles from "./Hero.module.css";

export default function Hero() {
  const { openModal } = useDemoModal();
  return (
    <section className={styles.hero}>
      {/* Background glowing decorations */}
      <div className={`glow-bg glow-purple ${styles.bgGlow1}`} />
      <div className={`glow-bg glow-blue ${styles.bgGlow2}`} />

      <div className={`container ${styles.container}`}>
        {/* Left Column: Heading and description */}
        <div className={styles.content}>
          <div className="badge">
            <Star size={14} fill="currentColor" />
            <span>ALL-IN-ONE BUSINESS SOLUTIONS</span>
          </div>

          <h1 className={styles.title}>
            Smart Billing &<br />
            Management Solutions<br />
            for <span className={styles.highlightText}>Every Business</span>
          </h1>

          <p className={styles.description}>
            LEKA provides powerful, easy-to-use billing and management software for businesses of all sizes. Save time, reduce errors, and grow your business with confidence.
          </p>

          <div className={styles.actions}>
            <Link href="#solutions" className={styles.exploreBtn}>
              <span>Explore Solutions</span>
              <ArrowRight size={18} />
            </Link>
            <Link href="#" onClick={(e) => { e.preventDefault(); openModal(); }} className={styles.demoBtn}>
              <Play size={16} fill="currentColor" />
              <span>Book a Demo</span>
            </Link>
          </div>

          {/* Value props badges */}
          <div className={styles.valueRow}>
            <div className={styles.valueCard}>
              <div className={styles.iconCircle} style={{ backgroundColor: "#FF9F43" }}>
                <Smile size={12} />
              </div>
              <span>Easy to Use</span>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.iconCircle} style={{ backgroundColor: "#5F27CD" }}>
                <Shield size={12} />
              </div>
              <span>Secure & Reliable</span>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.iconCircle} style={{ backgroundColor: "#2E86DE" }}>
                <Headphones size={12} />
              </div>
              <span>24/7 Support</span>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.iconCircle} style={{ backgroundColor: "#00D2D3" }}>
                <Cloud size={12} />
              </div>
              <span>Cloud Based</span>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.iconCircle} style={{ backgroundColor: "#FF9FF3" }}>
                <TrendingUp size={12} />
              </div>
              <span>Scalable</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Mockups */}
        <div className={styles.visual}>
          {/* Laptop Mockup */}
          <div className={styles.laptopFrame}>
            <div className={styles.screenContent}>
              {/* Sidebar */}
              <div className={styles.sidebar}>
                <div className={styles.sidebarLogo} />
                <div className={`${styles.sidebarIcon} ${styles.sidebarIconActive}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
                </div>
                <div className={styles.sidebarIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                </div>
                <div className={styles.sidebarIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div className={styles.sidebarIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <div className={styles.sidebarIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                </div>
              </div>

              {/* Main Dashboard body */}
              <div className={styles.dashboardBody}>
                <div className={styles.dashHeader}>
                  <span className={styles.dashTitle}>Dashboard Overview</span>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <span style={{ width: '6px', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '50%' }}></span>
                    <span style={{ width: '6px', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '50%' }}></span>
                    <span style={{ width: '12px', height: '6px', backgroundColor: '#5f27cd', borderRadius: '100px' }}></span>
                  </div>
                </div>

                {/* mini stats */}
                <div className={styles.dashStats}>
                  <div className={styles.dashCard}>
                    <div className={styles.dashCardLabel}>Total Sales</div>
                    <div className={styles.dashCardVal}>₹1,45,230</div>
                    <div className={styles.dashCardChange}>+12% ↑</div>
                  </div>
                  <div className={styles.dashCard}>
                    <div className={styles.dashCardLabel}>Total Orders</div>
                    <div className={styles.dashCardVal}>1,245</div>
                    <div className={styles.dashCardChange}>+8.5% ↑</div>
                  </div>
                  <div className={styles.dashCard}>
                    <div className={styles.dashCardLabel}>Customers</div>
                    <div className={styles.dashCardVal}>856</div>
                    <div className={styles.dashCardChange} style={{ color: '#10b981' }}>+10.1% ↑</div>
                  </div>
                  <div className={styles.dashCard}>
                    <div className={styles.dashCardLabel}>Profit</div>
                    <div className={styles.dashCardVal}>₹42,350</div>
                    <div className={styles.dashCardChange}>+15% ↑</div>
                  </div>
                </div>

                {/* chart + recent orders */}
                <div className={styles.dashMain}>
                  <div className={styles.chartCard}>
                    <div className={styles.chartCardHeader}>
                      <span className={styles.chartCardTitle}>Sales Overview</span>
                      <span style={{ fontSize: '0.45rem', color: '#64748b' }}>Weekly</span>
                    </div>
                    <div className={styles.chartMock}>
                      <div className={styles.chartDot} />
                      <div className={styles.chartMockTooltip}>₹1,45,230</div>
                    </div>
                  </div>

                  <div className={styles.recentOrders}>
                    <div style={{ fontSize: '0.6rem', fontWeight: '700', marginBottom: '2px' }}>Recent Orders</div>
                    <div className={styles.orderRow}>
                      <span className={styles.orderId}>#1210</span>
                      <span className={styles.orderPrice}>₹350</span>
                      <span className={styles.orderStatus}>Paid</span>
                    </div>
                    <div className={styles.orderRow}>
                      <span className={styles.orderId}>#1209</span>
                      <span className={styles.orderPrice}>₹1,200</span>
                      <span className={styles.orderStatus}>Paid</span>
                    </div>
                    <div className={styles.orderRow}>
                      <span className={styles.orderId}>#1208</span>
                      <span className={styles.orderPrice}>₹150</span>
                      <span className={styles.orderStatus}>Paid</span>
                    </div>
                    <div className={styles.orderRow}>
                      <span className={styles.orderId}>#1207</span>
                      <span className={styles.orderPrice}>₹450</span>
                      <span className={styles.orderStatus}>Paid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.laptopBase} />

          {/* Thermal Receipt Printer Mock */}
          <div className={styles.printer}>
            <div className={styles.printerTop}>
              <span className={styles.printerLogo}>LEKA PRINTER</span>
              <div className={styles.paperSlot} />
            </div>
            <div className={styles.printerBody}>
              <div className={styles.printerButton} />
              <div className={styles.paper}>
                <div className={styles.receiptHeading}>LEKA BILLING</div>
                <div className={styles.receiptText} style={{ textAlign: 'center', marginBottom: '2px' }}>TRIP #1042</div>
                <div className={styles.receiptText}>1x Sweet Pastry ... ₹120</div>
                <div className={styles.receiptText}>1x Coffee Latte .. ₹150</div>
                <div className={styles.receiptText}>2x Donuts ........ ₹160</div>
                <div className={styles.receiptText} style={{ borderTop: '1px dashed #cbd5e1', fontWeight: 700, marginTop: '2px', paddingTop: '2px' }}>TOTAL: ₹430</div>
                <div className={styles.receiptText} style={{ textAlign: 'center', color: '#10b981', fontWeight: 700 }}>PAID SUCCESS</div>
              </div>
            </div>
          </div>

          {/* Tablet/Mobile Overlay */}
          <div className={styles.mobileMocks}>
            <div className={styles.mobileScreen}>
              <div className={styles.mobileHeader}>
                <span className={styles.mobileHeaderTitle}>Sales Mobile</span>
                <span style={{ fontSize: '0.4rem', color: '#64748b' }}>9:41 AM</span>
              </div>
              <div className={styles.mobileValue}>
                <span style={{ fontSize: '0.45rem', color: '#64748b' }}>Today&apos;s Revenue</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-purple)' }}>₹24,530</span>
              </div>
              <div className={styles.mobileBarChart}>
                <div className={styles.mobileBar} style={{ height: '40px' }} />
                <div className={styles.mobileBar} style={{ height: '55px' }} />
                <div className={styles.mobileBar} style={{ height: '30px' }} />
                <div className={styles.mobileBar} style={{ height: '45px' }} />
                <div className={styles.mobileBar} style={{ height: '60px' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
