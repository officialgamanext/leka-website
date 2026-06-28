import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BillingSolutions from "@/components/BillingSolutions";
import ManagementSolutions from "@/components/ManagementSolutions";
import WhyChoose from "@/components/WhyChoose";
import StatsBar from "@/components/StatsBar";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh" }}>
        <Hero />
        <BillingSolutions />
        <ManagementSolutions />
        <WhyChoose />
        <StatsBar />
        <Features />
        <Testimonials />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

