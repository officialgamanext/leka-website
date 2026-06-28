"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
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
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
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
