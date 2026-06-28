import React from "react";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: "calc(var(--header-height) + 1rem)" }}>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
