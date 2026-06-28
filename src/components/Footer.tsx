"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Send, Heart, Check } from "lucide-react";
import styles from "./Footer.module.css";

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Column 1: Logo & Info */}
          <div className={styles.logoCol}>
            <Link href="/">
              <Image 
                src="/logo.png" 
                alt="LEKA Logo" 
                width={100} 
                height={31} 
                style={{ display: 'block', height: '28px', width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
              />
            </Link>
            <p className={styles.slogan}>
              Billing made simple. Business made smart. Software solutions for modern enterprise.
            </p>
            <div className={styles.socialRow}>
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <TwitterIcon />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Products</h4>
            <ul className={styles.linkList}>
              <li><Link href="/products/cafes">Cafes Billing</Link></li>
              <li><Link href="/products/bakeries">Bakeries Billing</Link></li>
              <li><Link href="/products/retail">Retail Billing</Link></li>
              <li><Link href="/products/restaurants">Restaurants Billing</Link></li>
              <li><Link href="/products/hotels">Hotels Management</Link></li>
              <li><Link href="/products/tiffin">Tiffin Shop Billing</Link></li>
              <li><Link href="/products/staying-hotels">Staying Hotels</Link></li>
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Solutions</h4>
            <ul className={styles.linkList}>
              <li><Link href="/solutions/school">School Management</Link></li>
              <li><Link href="/solutions/college">College Management</Link></li>
              <li><Link href="/solutions/pharmacy">Pharmacy Management</Link></li>
              <li><Link href="/solutions/hospital">Hospital Management</Link></li>
              <li><Link href="/solutions/stock">Stock Management</Link></li>
              <li><Link href="/solutions/custom-software">Custom Software</Link></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Company</h4>
            <ul className={styles.linkList}>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#features">Features</Link></li>
              <li><Link href="/#careers">Careers</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Column 5: Support */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Support</h4>
            <ul className={styles.linkList}>
              <li><Link href="/help">Help Center</Link></li>
              <li><Link href="/docs">Documentation</Link></li>
              <li><Link href="/tutorials">Video Tutorials</Link></li>
              <li><Link href="/support">24/7 Support</Link></li>
              <li><Link href="/contact">Request a Demo</Link></li>
            </ul>
          </div>

          {/* Column 6: Newsletter */}
          <div className={styles.newsletterCol}>
            <h4 className={styles.colTitle}>Newsletter</h4>
            <p className={styles.newsletterText}>
              Subscribe to get the latest updates, tips, and promotional offers.
            </p>
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="email"
                placeholder={subscribed ? "Subscribed!" : "Enter your email"}
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                required
              />
              <button type="submit" className={styles.submitBtn} disabled={subscribed}>
                {subscribed ? <Check size={16} /> : <Send size={16} />}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className={styles.bottomBar}>
          <span>© 2026 LEKA. All Rights Reserved.</span>
          <div className={styles.bottomRight}>
            <span>Made with</span>
            <Heart size={14} fill="currentColor" className={styles.heartIcon} />
            <span>for Businesses</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
