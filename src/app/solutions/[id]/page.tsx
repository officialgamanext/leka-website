import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GraduationCap, BookOpen, Pill, Activity, Layers, Code, ArrowLeft, Check, Phone, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookDemoTrigger from "@/components/BookDemoTrigger";
import { solutionsData } from "@/data";
import styles from "./SolutionPage.module.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [
    { id: "school" },
    { id: "college" },
    { id: "pharmacy" },
    { id: "hospital" },
    { id: "stock" },
    { id: "custom-software" },
  ];
}

const IconComponent = ({ name, size }: { name: string; size: number }) => {
  switch (name) {
    case "GraduationCap": return <GraduationCap size={size} />;
    case "BookOpen": return <BookOpen size={size} />;
    case "Pill": return <Pill size={size} />;
    case "Activity": return <Activity size={size} />;
    case "Layers": return <Layers size={size} />;
    case "Code": return <Code size={size} />;
    default: return <Code size={size} />;
  }
};

export default async function SolutionDetailPage({ params }: PageProps) {
  const { id } = await params;
  const solution = solutionsData[id];

  if (!solution) {
    notFound();
  }

  // Set the custom color properties as inline styles for the main container
  const customStyles = {
    "--accent-color": solution.accentColor,
    "--accent-color-rgb": solution.accentColorRgb,
  } as React.CSSProperties;

  return (
    <div className={styles.page} style={customStyles}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.bgGlow} />
        <div className={`container ${styles.heroContainer}`}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
          <div className={styles.iconWrapper}>
            <IconComponent name={solution.iconName} size={36} />
          </div>
          <span className={styles.category}>{solution.category}</span>
          <h1 className={styles.title}>{solution.title}</h1>
          <p className={styles.description}>{solution.longDescription}</p>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className={`section-padding ${styles.featuresSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Key System Features</h2>
          <div className={styles.grid}>
            {solution.features.map((feat, index) => (
              <div key={index} className={styles.card}>
                <div className={styles.cardIconCircle}>
                  <Check size={20} />
                </div>
                <div className={styles.cardText}>
                  <h3 className={styles.cardTitle}>{feat.title}</h3>
                  <p className={styles.cardDesc}>{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={`section-padding ${styles.benefitsSection}`}>
        <div className="container">
          <div className={styles.benefitsContainer}>
            <div className={styles.benefitsLeft}>
              <h2 className={styles.benefitsTitle}>Why Choose LEKA Management Solutions?</h2>
              <p className={styles.benefitsDesc}>
                We build enterprise-grade, reliable administration panels and databases that optimize staff coordination, increase transparency, and secure transaction histories.
              </p>
            </div>
            <div className={styles.benefitsList}>
              {solution.benefits.map((benefit, index) => (
                <div key={index} className={styles.benefitItem}>
                  <div className={styles.benefitNum}>{index + 1}</div>
                  <div className={styles.benefitTextGroup}>
                    <h3 className={styles.benefitItemTitle}>{benefit.title}</h3>
                    <p className={styles.benefitItemDesc}>{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Bottom Contact Card */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container">
          <div className={styles.contactBanner}>
            <h2 className={styles.bannerTitle}>Ready to Onboard {solution.title}?</h2>
            <p className={styles.bannerDesc}>
              Let us demonstrate how LEKA fits into your exact daily setup. Speak with an expert and book a live demo today.
            </p>
            <div className={styles.bannerActions}>
              <a href="tel:+916281288314" className={styles.phoneBtn}>
                <Phone size={18} fill="currentColor" />
                <span>Call +91 62812 88314</span>
              </a>
              <BookDemoTrigger serviceName={solution.title} className={styles.demoBtn}>
                <span>Book a Demo</span>
                <ArrowRight size={18} />
              </BookDemoTrigger>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
