"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import styles from "./Testimonials.module.css";

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  initials: string;
  styleClass: string;
}

export default function Testimonials() {
  const [activeDot, setActiveDot] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      text: "LEKA has completely transformed our restaurant billing. It's easy to use, lightning fast, and the customer support team is always helpful whenever we need customization!",
      name: "Ramesh Kumar",
      role: "Restaurant Owner",
      initials: "RK",
      styleClass: styles.avatar,
    },
    {
      id: 2,
      text: "Perfect solution for our bakery! Inventory management and batch-wise expiry tracking are now so simple to manage with LEKA. Highly recommended!",
      name: "Priya Sharma",
      role: "Bakery Owner",
      initials: "PS",
      styleClass: styles.avatarBakery,
    },
    {
      id: 3,
      text: "We use LEKA for our school management system. It has dramatically reduced our manual record keeping, streamlined fee payments, and improved overall academic operations.",
      name: "Anil Verma",
      role: "School Administrator",
      initials: "AV",
      styleClass: styles.avatarSchool,
    },
  ];

  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        
        <div className={styles.headerText}>
          <div style={{ display: 'inline-block', height: '2px', width: '30px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginRight: '10px' }}></div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-purple)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Testimonials</span>
          <div style={{ display: 'inline-block', height: '2px', width: '30px', backgroundColor: 'var(--brand-purple)', verticalAlign: 'middle', marginLeft: '10px' }}></div>
          
          <h2 className={styles.title}>
            What Our <span className={styles.titleHighlight}>Customers Say</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <div key={item.id} className={styles.card} onClick={() => setActiveDot(index)}>
              <div className={styles.starsRow}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" stroke="none" />
                ))}
              </div>
              <p className={styles.text}>&ldquo;{item.text}&rdquo;</p>
              <div className={styles.authorRow}>
                <div className={`${styles.avatar} ${item.styleClass}`}>
                  {item.initials}
                </div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{item.name}</span>
                  <span className={styles.authorRole}>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.dotsRow}>
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={`${styles.dot} ${activeDot === index ? styles.dotActive : ""}`}
              onClick={() => setActiveDot(index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
