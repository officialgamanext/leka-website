import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Coffee, Cake, ShoppingCart, Utensils, Building, Package, Bed, ArrowLeft, Check, Phone, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookDemoTrigger from "@/components/BookDemoTrigger";
import { productsData } from "@/data";
import styles from "./ProductPage.module.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [
    { id: "cafes" },
    { id: "bakeries" },
    { id: "retail" },
    { id: "restaurants" },
    { id: "hotels" },
    { id: "tiffin" },
    { id: "staying-hotels" },
  ];
}

const IconComponent = ({ name, size }: { name: string; size: number }) => {
  switch (name) {
    case "Coffee": return <Coffee size={size} />;
    case "Cake": return <Cake size={size} />;
    case "ShoppingCart": return <ShoppingCart size={size} />;
    case "Utensils": return <Utensils size={size} />;
    case "Building": return <Building size={size} />;
    case "Package": return <Package size={size} />;
    case "Bed": return <Bed size={size} />;
    default: return <Coffee size={size} />;
  }
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = productsData[id];

  if (!product) {
    notFound();
  }

  // Set the custom color properties as inline styles for the main container
  const customStyles = {
    "--accent-color": product.accentColor,
    "--accent-color-rgb": product.accentColorRgb,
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
            <IconComponent name={product.iconName} size={36} />
          </div>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.description}>{product.longDescription}</p>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className={`section-padding ${styles.featuresSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Key Software Features</h2>
          <div className={styles.grid}>
            {product.features.map((feat, index) => (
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
              <h2 className={styles.benefitsTitle}>Why Choose LEKA for Your Business Operations?</h2>
              <p className={styles.benefitsDesc}>
                Our software is built to tackle real operational hurdles, reduce errors, and save administrative hours so you can focus entirely on customer satisfaction.
              </p>
            </div>
            <div className={styles.benefitsList}>
              {product.benefits.map((benefit, index) => (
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
            <h2 className={styles.bannerTitle}>Ready to Experience {product.title}?</h2>
            <p className={styles.bannerDesc}>
              Let us demonstrate how LEKA fits into your exact daily setup. Speak with an expert and book a live demo today.
            </p>
            <div className={styles.bannerActions}>
              <a href="tel:+916281288314" className={styles.phoneBtn}>
                <Phone size={18} fill="currentColor" />
                <span>Call +91 62812 88314</span>
              </a>
              <BookDemoTrigger serviceName={product.title} className={styles.demoBtn}>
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
