"use client";

import React from "react";
import { Coffee, Cake, ShoppingCart, Utensils, Building, Package, Bed } from "lucide-react";
import styles from "./BillingSolutions.module.css";

interface SolutionItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  styleClass: string;
}

export default function BillingSolutions() {
  const solutions: SolutionItem[] = [
    {
      id: "cafes",
      title: "Cafes",
      desc: "Perfect billing solution for cafes and coffee shops. Track sales and manage tables.",
      icon: <Coffee size={28} />,
      styleClass: styles.cafe,
    },
    {
      id: "bakeries",
      title: "Bakeries",
      desc: "Manage bakery sales, expiry tracking, recipes and customer orders easily.",
      icon: <Cake size={28} />,
      styleClass: styles.bakery,
    },
    {
      id: "retail",
      title: "Retail Shops",
      desc: "Complete retail management, barcode scanning, and quick billing solution.",
      icon: <ShoppingCart size={28} />,
      styleClass: styles.retail,
    },
    {
      id: "restaurants",
      title: "Restaurants",
      desc: "Restaurant billing with table layout, KOT generation & menu management.",
      icon: <Utensils size={28} />,
      styleClass: styles.restaurant,
    },
    {
      id: "hotels",
      title: "Hotels",
      desc: "Hotel management with room bookings, room service, and integrated billing.",
      icon: <Building size={28} />,
      styleClass: styles.hotel,
    },
    {
      id: "tiffin",
      title: "Tiffin Shops",
      desc: "Tiffin order management, monthly subscriptions & billing made easy.",
      icon: <Package size={28} />,
      styleClass: styles.tiffin,
    },
    {
      id: "staying-hotels",
      title: "Staying Hotels",
      desc: "Guest check-in/check-out, room status, guest history, and billing for staying hotels.",
      icon: <Bed size={28} />,
      styleClass: styles.stayingHotel,
    },
  ];

  return (
    <section id="products" className={`section-padding ${styles.section}`}>
      <div className={`glow-bg glow-purple ${styles.bgGlow}`} />
      
      <div className="container">
        <div className={styles.headerText}>
          <div style={{ display: 'inline-block', height: '2px', width: '40px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginRight: '10px' }}></div>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-purple)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Billing Software</span>
          <div style={{ display: 'inline-block', height: '2px', width: '40px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginLeft: '10px' }}></div>
          
          <h2 className={styles.title}>
            Billing Solutions for <span className={styles.titleHighlight}>Every Business</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {solutions.map((item) => (
            <div key={item.id} id={item.id} className={`${styles.card} ${item.styleClass}`}>
              <div className={styles.iconWrapper}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
