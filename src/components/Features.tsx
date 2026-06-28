"use client";

import React from "react";
import { ReceiptText, ClipboardList, UsersRound, BarChart3, MonitorSmartphone, RotateCcw } from "lucide-react";
import styles from "./Features.module.css";

interface FeatureItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  styleClass: string;
}

export default function Features() {
  const features: FeatureItem[] = [
    {
      id: "sales",
      title: "Sales & Billing",
      desc: "Create professional GST invoices, manage sales logs, track payment modes, and checkout instantly.",
      icon: <ReceiptText size={24} />,
      styleClass: styles.sales,
    },
    {
      id: "inventory",
      title: "Inventory Management",
      desc: "Track real-time stock levels, record products with barcode, and receive auto-alerts on low stock levels.",
      icon: <ClipboardList size={24} />,
      styleClass: styles.inventory,
    },
    {
      id: "customer",
      title: "Customer Management",
      desc: "Store customer purchase histories, track loyalty reward points, and send personalized promotions.",
      icon: <UsersRound size={24} />,
      styleClass: styles.customer,
    },
    {
      id: "reports",
      title: "Reports & Analytics",
      desc: "Generate comprehensive profit-loss graphs, sales summaries, and tax reports to make informed decisions.",
      icon: <BarChart3 size={24} />,
      styleClass: styles.reports,
    },
    {
      id: "multiDevice",
      title: "Multi-device Access",
      desc: "Use LEKA seamlessly across desktop systems, POS machines, Android tablets, and mobile devices.",
      icon: <MonitorSmartphone size={24} />,
      styleClass: styles.multiDevice,
    },
    {
      id: "backup",
      title: "Backup & Restore",
      desc: "Experience automated cloud backup that securely encrypts your database with easy one-click restore.",
      icon: <RotateCcw size={24} />,
      styleClass: styles.backup,
    },
  ];

  return (
    <section id="features" className={`section-padding ${styles.section}`}>
      <div className="container">
        
        <div className={styles.headerText}>
          <div style={{ display: 'inline-block', height: '2px', width: '30px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginRight: '10px' }}></div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-purple)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Core Capabilities</span>
          <div style={{ display: 'inline-block', height: '2px', width: '30px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginLeft: '10px' }}></div>
          
          <h2 className={styles.title}>
            What&apos;s in <span className={styles.titleHighlight}>LEKA?</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {features.map((feat) => (
            <div key={feat.id} className={`${styles.card} ${feat.styleClass}`}>
              <div className={styles.iconWrapper}>
                {feat.icon}
              </div>
              <div className={styles.textGroup}>
                <h3 className={styles.cardTitle}>{feat.title}</h3>
                <p className={styles.cardDesc}>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
