"use client";

import React from "react";
import { Sparkles, ShieldCheck, Cloud, RefreshCw, Headphones } from "lucide-react";
import styles from "./WhyChoose.module.css";

interface WhyChooseItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  styleClass: string;
}

export default function WhyChoose() {
  const items: WhyChooseItem[] = [
    {
      id: "user-friendly",
      title: "User Friendly",
      desc: "Simple, intuitive interface that anyone can learn and operate in minutes.",
      icon: <Sparkles size={26} />,
      styleClass: styles.userFriendly,
    },
    {
      id: "secure-data",
      title: "Secure Data",
      desc: "Bank-level security and local/cloud redundancy to keep your sales data safe.",
      icon: <ShieldCheck size={26} />,
      styleClass: styles.secureData,
    },
    {
      id: "cloud-based",
      title: "Cloud Based",
      desc: "Access your dashboard, check inventory, and monitor sales from anywhere, anytime.",
      icon: <Cloud size={26} />,
      styleClass: styles.cloudBased,
    },
    {
      id: "regular-updates",
      title: "Regular Updates",
      desc: "Continuous automatic updates bringing new features, reports, and improvements.",
      icon: <RefreshCw size={26} />,
      styleClass: styles.regularUpdates,
    },
    {
      id: "support",
      title: "24/7 Support",
      desc: "Dedicated support team available round-the-clock via call, chat, or email.",
      icon: <Headphones size={26} />,
      styleClass: styles.support,
    },
  ];

  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.headerText}>
          <div style={{ display: 'inline-block', height: '2px', width: '30px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginRight: '10px' }}></div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-purple)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Why Choose Us</span>
          <div style={{ display: 'inline-block', height: '2px', width: '30px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginLeft: '10px' }}></div>
          
          <h2 className={styles.title}>
            Why Choose <span className={styles.titleHighlight}>LEKA?</span>
          </h2>
        </div>

        <div className={styles.row}>
          {items.map((item) => (
            <div key={item.id} className={`${styles.item} ${item.styleClass}`}>
              <div className={styles.iconCircle}>
                {item.icon}
              </div>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
