"use client";

import React from "react";
import { Users, LayoutGrid, Cloud, Clock } from "lucide-react";
import styles from "./StatsBar.module.css";

export default function StatsBar() {
  return (
    <section className={styles.section}>
      <div className={styles.bgPattern} />
      <div className="container">
        <div className={styles.row}>
          
          {/* Stat 1 */}
          <div className={styles.statItem}>
            <div className={styles.iconWrapper}>
              <Users size={24} />
            </div>
            <div className={styles.textWrapper}>
              <span className={styles.number}>1000+</span>
              <span className={styles.label}>Happy Businesses</span>
            </div>
          </div>

          {/* Stat 2 */}
          <div className={styles.statItem}>
            <div className={styles.iconWrapper}>
              <LayoutGrid size={24} />
            </div>
            <div className={styles.textWrapper}>
              <span className={styles.number}>50+</span>
              <span className={styles.label}>Software Solutions</span>
            </div>
          </div>

          {/* Stat 3 */}
          <div className={styles.statItem}>
            <div className={styles.iconWrapper}>
              <Cloud size={24} />
            </div>
            <div className={styles.textWrapper}>
              <span className={styles.number}>99.9%</span>
              <span className={styles.label}>Uptime & Reliability</span>
            </div>
          </div>

          {/* Stat 4 */}
          <div className={styles.statItem}>
            <div className={styles.iconWrapper}>
              <Clock size={24} />
            </div>
            <div className={styles.textWrapper}>
              <span className={styles.number}>24/7</span>
              <span className={styles.label}>Customer Support</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
