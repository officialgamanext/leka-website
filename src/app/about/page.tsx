"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Target, Eye, Award, Users, LayoutGrid, Cloud, Clock, Lightbulb, Shield, User, TrendingUp, Heart, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useDemoModal } from "@/components/DemoModalContext";
import styles from "./AboutPage.module.css";

// Inline Custom SVGs for Social Icons (since brand icons are deprecated in Lucide v1.x)
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

export default function AboutPage() {
  const { openModal } = useDemoModal();
  const coreValues = [
    {
      title: "Innovation",
      desc: "We embrace new ideas and technologies to deliver smarter solutions.",
      icon: <Lightbulb size={24} />,
      styleClass: styles.statPurple,
    },
    {
      title: "Reliability",
      desc: "Our software is built to be secure, stable, and always available.",
      icon: <Shield size={24} />,
      styleClass: styles.statPink,
    },
    {
      title: "Customer First",
      desc: "Our customers' success is our top priority. We listen, care, and support.",
      icon: <User size={24} />,
      styleClass: styles.statBlue,
    },
    {
      title: "Growth",
      desc: "We grow together with our clients by helping them achieve more.",
      icon: <TrendingUp size={24} />,
      styleClass: styles.statGreen,
    },
    {
      title: "Integrity",
      desc: "We believe in transparency, honesty, and building long-term trust.",
      icon: <Heart size={24} />,
      styleClass: styles.statOrange,
    },
  ];

  const team = [
    {
      name: "Siva Krishna",
      role: "Founder & CEO",
      image: "/ceo.png",
      grad: "linear-gradient(135deg, #2e86de 0%, #0abde3 100%)",
    },
    {
      name: "Priya Sharma",
      role: "CTO",
      image: "/cto.png",
      grad: "linear-gradient(135deg, #5f27cd 0%, #fd79a8 100%)",
    },
    {
      name: "Ramesh Kumar",
      role: "Head of Operations",
      image: "/ops.png",
      grad: "linear-gradient(135deg, #ff7a00 0%, #ff9f43 100%)",
    },
    {
      name: "Anita Verma",
      role: "Customer Success Manager",
      image: "/csm.png",
      grad: "linear-gradient(135deg, #10ac84 0%, #1dd1a1 100%)",
    },
  ];

  return (
    <div className={styles.page}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={`container ${styles.heroGrid}`}>
          {/* Left Column: Text & 3 Sub-Blocks */}
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <Star size={12} fill="currentColor" />
              <span>ABOUT LEKA</span>
            </div>
            <h1 className={styles.heroTitle}>
              Empowering Businesses<br />
              with <span className={styles.heroTitleHighlight}>Smart Solutions</span>
            </h1>
            <p className={styles.heroDesc}>
              LEKA is a leading provider of billing and management software solutions designed to simplify operations, increase efficiency, and help businesses grow.
            </p>

            {/* Three columns: Mission, Vision, Values */}
            <div className={styles.heroBlocks}>
              <div className={styles.heroBlockItem}>
                <div className={styles.heroBlockIcon} style={{ backgroundColor: "#5f27cd" }}>
                  <Target size={18} />
                </div>
                <h3 className={styles.heroBlockTitle}>Our Mission</h3>
                <p className={styles.heroBlockDesc}>To simplify business operations with smart and affordable software.</p>
              </div>

              <div className={styles.heroBlockItem}>
                <div className={styles.heroBlockIcon} style={{ backgroundColor: "#fd79a8" }}>
                  <Eye size={18} />
                </div>
                <h3 className={styles.heroBlockTitle}>Our Vision</h3>
                <p className={styles.heroBlockDesc}>To be the most trusted technology partner for businesses worldwide.</p>
              </div>

              <div className={styles.heroBlockItem}>
                <div className={styles.heroBlockIcon} style={{ backgroundColor: "#ff7a00" }}>
                  <Award size={18} />
                </div>
                <h3 className={styles.heroBlockTitle}>Our Values</h3>
                <p className={styles.heroBlockDesc}>Innovation, integrity, customer success and continuous improvement.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Building facade visual */}
          <div className={styles.heroVisual}>
            <div className={styles.buildingCircleFrame}>
              <Image 
                src="/office_building.png" 
                alt="LEKA Office Headquarters" 
                width={400} 
                height={400} 
                className={styles.buildingImage}
                priority
              />
              
              {/* Floating Badge 1 (Growth) */}
              <div className={styles.floatingBadgeGrowth}>
                <span className={styles.badgeLabel}>Business Growth</span>
                <span className={styles.badgeValue}>
                  <span style={{ color: '#10b981' }}>+45%</span>
                  <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
                    <path d="M2 10 Q6 2, 10 7 T18 2 T22 4" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </div>

              {/* Floating Badge 2 (Customers) */}
              <div className={styles.floatingBadgeCustomers}>
                <span className={styles.badgeLabel}>Happy Customers</span>
                <span className={styles.badgeValue}>
                  <Users size={16} style={{ color: '#5f27cd' }} />
                  <span>1000+</span>
                </span>
                <div className={styles.badgeStars}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" stroke="none" />)}
                </div>
                <div className={styles.badgeAvatars}>
                  <div className={styles.badgeAvatarCircle} style={{ backgroundColor: '#ff9f43' }}>RK</div>
                  <div className={styles.badgeAvatarCircle} style={{ backgroundColor: '#fd79a8' }}>PS</div>
                  <div className={styles.badgeAvatarCircle} style={{ backgroundColor: '#2e86de' }}>AV</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className={`section-padding ${styles.storySection}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            {/* Left Column: Mockup Image */}
            <div className={styles.storyVisualFrame}>
              <Image 
                src="/story_mockup.png" 
                alt="LEKA Billing Software Mockup" 
                width={500} 
                height={375} 
                className={styles.storyImage}
              />
            </div>

            {/* Right Column: Story Text */}
            <div className={styles.storyContent}>
              <span className={styles.sectionSubtitle}>
                <div style={{ width: '15px', height: '2px', backgroundColor: 'var(--brand-purple)' }} />
                <span>Our Story</span>
              </span>
              <h2 className={styles.storyTitle}>Built to Solve Real Business Problems</h2>
              <p className={styles.storyDesc}>
                LEKA was born from a simple idea – every business deserves software that is powerful yet easy to use.
              </p>
              <p className={styles.storyDesc}>
                We noticed that many businesses struggle with complex systems, high costs, and poor support. So, we built LEKA – a complete suite of billing and management solutions that are intuitive, reliable, and affordable.
              </p>
              <Link href="/contact" className={styles.journeyBtn}>
                <span>Our Journey</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Panel Section */}
      <section className={styles.statsPanelSection}>
        <div className="container">
          <div className={styles.statsPanel}>
            <div className={`${styles.statPanelItem} ${styles.statPurple}`}>
              <div className={styles.statPanelIcon}>
                <Users size={20} />
              </div>
              <span className={styles.statPanelNum}>1000+</span>
              <span className={styles.statPanelLabel}>Happy Businesses</span>
            </div>

            <div className={`${styles.statPanelItem} ${styles.statPink}`}>
              <div className={styles.statPanelIcon}>
                <LayoutGrid size={20} />
              </div>
              <span className={styles.statPanelNum}>50+</span>
              <span className={styles.statPanelLabel}>Software Solutions</span>
            </div>

            <div className={`${styles.statPanelItem} ${styles.statBlue}`}>
              <div className={styles.statPanelIcon}>
                <Cloud size={20} />
              </div>
              <span className={styles.statPanelNum}>99.9%</span>
              <span className={styles.statPanelLabel}>Uptime & Reliability</span>
            </div>

            <div className={`${styles.statPanelItem} ${styles.statGreen}`}>
              <div className={styles.statPanelIcon}>
                <Clock size={20} />
              </div>
              <span className={styles.statPanelNum}>24/7</span>
              <span className={styles.statPanelLabel}>Customer Support</span>
            </div>

            <div className={`${styles.statPanelItem} ${styles.statOrange}`}>
              <div className={styles.statPanelIcon}>
                <Award size={20} />
              </div>
              <span className={styles.statPanelNum}>4+</span>
              <span className={styles.statPanelLabel}>Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className={`section-padding ${styles.valuesSection}`}>
        <div className="container">
          <span className={styles.sectionSubtitle} style={{ justifyContent: 'center', marginBottom: '0.75rem' }}>
            <div style={{ width: '15px', height: '2px', backgroundColor: 'var(--brand-purple)' }} />
            <span>What Makes Us Different</span>
            <div style={{ width: '15px', height: '2px', backgroundColor: 'var(--brand-purple)' }} />
          </span>
          <h2 className={styles.sectionTitle}>Our Core Values</h2>
          
          <div className={styles.valuesGrid}>
            {coreValues.map((value, index) => (
              <div key={index} className={`${styles.valueCard} ${value.styleClass}`}>
                <div className={styles.valueIcon}>
                  {value.icon}
                </div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDesc}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className={`section-padding ${styles.teamSection}`}>
        <div className="container">
          <span className={styles.sectionSubtitle} style={{ justifyContent: 'center', marginBottom: '0.75rem' }}>
            <div style={{ width: '15px', height: '2px', backgroundColor: 'var(--brand-purple)' }} />
            <span>Meet Our Team</span>
            <div style={{ width: '15px', height: '2px', backgroundColor: 'var(--brand-purple)' }} />
          </span>
          <h2 className={styles.sectionTitle}>The People Behind LEKA</h2>

          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.teamAvatarFrame} style={{ "--avatar-grad": member.grad } as React.CSSProperties}>
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    width={110} 
                    height={110} 
                    className={styles.teamAvatar}
                  />
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <span className={styles.teamRole}>{member.role}</span>
                <div className={styles.teamSocials}>
                  <a href="#" className={styles.teamSocialLink} aria-label="LinkedIn"><LinkedInIcon /></a>
                  <a href="#" className={styles.teamSocialLink} aria-label="Twitter"><TwitterIcon /></a>
                  <a href="#" className={styles.teamSocialLink} aria-label="Email"><MailIcon /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Bottom CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.contactBanner}>
            <div className={styles.bannerContent}>
              <h2 className={styles.bannerTitle}>Let&apos;s Build Success Together</h2>
              <p className={styles.bannerDesc}>
                Join thousands of businesses that trust LEKA for their billing and management needs.
              </p>
              <div className={styles.bannerActions}>
                <Link href="#" onClick={(e) => { e.preventDefault(); openModal(); }} className={styles.demoBtn}>
                  <span>Book a Demo</span>
                  <ArrowRight size={18} />
                </Link>
                <Link href="/contact" className={styles.phoneBtn}>
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
            {/* Visual right side */}
            <div className={styles.bannerVisual}>
              <Image 
                src="/story_mockup.png" 
                alt="LEKA Billing Platform Screens" 
                width={320} 
                height={240} 
                className={styles.bannerScreens}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
