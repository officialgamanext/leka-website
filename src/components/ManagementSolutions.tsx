"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, BookOpen, Pill, Activity, Layers, ArrowRight } from "lucide-react";
import styles from "./ManagementSolutions.module.css";

interface ManagementItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  styleClass: string;
}

export default function ManagementSolutions() {
  const managementList: ManagementItem[] = [
    {
      id: "school",
      title: "School Management System",
      desc: "Complete solution for schools, student records, fee collection & exam management.",
      icon: <GraduationCap size={24} />,
      styleClass: styles.school,
    },
    {
      id: "college",
      title: "College Management System",
      desc: "Manage colleges, courses, faculty records, student portals & admissions.",
      icon: <BookOpen size={24} />,
      styleClass: styles.college,
    },
    {
      id: "pharmacy",
      title: "Pharmacy Management System",
      desc: "Pharmacy billing, inventory control, batch-wise expiry tracking & stock alerts.",
      icon: <Pill size={24} />,
      styleClass: styles.pharmacy,
    },
    {
      id: "hospital",
      title: "Hospital Management System",
      desc: "Hospital administration, patient OPD/IPD billing, doctor scheduling & pharmacy integration.",
      icon: <Activity size={24} />,
      styleClass: styles.hospital,
    },
    {
      id: "stock",
      title: "Stock Management System",
      desc: "Track warehouse inventory, supply chain management, purchase orders & stock adjustments.",
      icon: <Layers size={24} />,
      styleClass: styles.stock,
    },
  ];

  return (
    <section id="solutions" className={`section-padding ${styles.section}`}>
      <div className={`glow-bg glow-purple ${styles.bgGlow}`} />

      <div className="container">
        <div className={styles.headerText}>
          <div style={{ display: 'inline-block', height: '2px', width: '40px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginRight: '10px' }}></div>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-purple)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Management Software</span>
          <div style={{ display: 'inline-block', height: '2px', width: '40px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginLeft: '10px' }}></div>

          <h2 className={styles.title}>
            Management Software <span className={styles.titleHighlight}>Solutions</span>
          </h2>
        </div>

        <div className={styles.splitLayout}>
          {/* Left Side: 5 Management Software Cards */}
          <div className={styles.leftGrid}>
            {managementList.map((item) => (
              <div key={item.id} id={item.id} className={`${styles.card} ${item.styleClass}`}>
                <div className={styles.iconWrapper}>
                  {item.icon}
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Side: Custom Software Development Banner */}
          <div id="custom-software" className={styles.promoCard}>
            <div className={styles.promoBgGlow} />
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '10px', marginBottom: '1.5rem' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M16 18l6-6-6-6M8 6L2 12l6 6"/></svg>
              </div>
              <h3 className={styles.promoTitle}>Custom Software Development</h3>
              <p className={styles.promoDesc}>
                Have unique business requirements? We build custom, scalable software solutions tailor-made for your workflow, operations, and goals.
              </p>
            </div>

            <Link href="#contact" className={styles.promoBtn}>
              <span>Get in Touch</span>
              <ArrowRight size={18} />
            </Link>

            {/* Custom SVG Illustration */}
            <div className={styles.promoVisual}>
              <svg className={styles.promoIllustration} viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Desktop Monitor */}
                <rect x="35" y="10" width="130" height="80" rx="6" fill="#1E293B" stroke="white" strokeWidth="3" />
                {/* Screen panel */}
                <rect x="42" y="17" width="116" height="56" rx="3" fill="#0F172A" />
                {/* Stand */}
                <path d="M90 90H110L115 105H85L90 90Z" fill="white" />
                <rect x="75" y="105" width="50" height="4" rx="2" fill="white" />
                
                {/* Visual design elements on screen */}
                <rect x="50" y="25" width="40" height="6" rx="2" fill="#5F27CD" />
                <rect x="50" y="36" width="60" height="4" rx="2" fill="#E2E8F0" opacity="0.4" />
                <rect x="50" y="44" width="30" height="4" rx="2" fill="#E2E8F0" opacity="0.4" />
                
                {/* Code symbols */}
                <path d="M125 25L132 30L125 35" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M140 25L133 30L140 35" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M131 23L134 37" stroke="#FF7A00" strokeWidth="2" />
                
                {/* Gear vector */}
                <circle cx="120" cy="50" r="10" stroke="white" strokeWidth="2" strokeDasharray="4 2" />
                <circle cx="120" cy="50" r="6" fill="white" />

                {/* Dashboard bar chart visual */}
                <rect x="50" y="55" width="8" height="12" rx="1" fill="#2E86DE" />
                <rect x="62" y="52" width="8" height="15" rx="1" fill="#FF7A00" />
                <rect x="74" y="58" width="8" height="9" rx="1" fill="#10AC84" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
