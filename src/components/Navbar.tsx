"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Phone, ArrowRight } from "lucide-react";
import { useDemoModal } from "@/components/DemoModalContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { openModal } = useDemoModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdowns, setMobileDropdowns] = useState<{ [key: string]: boolean }>({});

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Track page scroll to style navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const productsList = [
    { name: "Cafes Billing", href: "/products/cafes" },
    { name: "Bakeries Billing", href: "/products/bakeries" },
    { name: "Retail Billing", href: "/products/retail" },
    { name: "Restaurants Billing", href: "/products/restaurants" },
    { name: "Hotels Management & Billing", href: "/products/hotels" },
    { name: "Tiffin Shops Billing", href: "/products/tiffin" },
    { name: "Staying Hotels Billing", href: "/products/staying-hotels" },
  ];

  const solutionsList = [
    { name: "School Management", href: "/solutions/school" },
    { name: "College Management", href: "/solutions/college" },
    { name: "Pharmacy Management", href: "/solutions/pharmacy" },
    { name: "Hospital Management", href: "/solutions/hospital" },
    { name: "Stock Management", href: "/solutions/stock" },
    { name: "Custom Software", href: "/solutions/custom-software" },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.container}`} ref={dropdownRef}>
        {/* Logo */}
        <Link href="/" className={styles.logoContainer} onClick={() => setMobileMenuOpen(false)}>
          <Image 
            src="/logo.png" 
            alt="LEKA Logo" 
            width={110} 
            height={34} 
            style={{ display: 'block', height: '32px', width: 'auto', objectFit: 'contain' }}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav>
          <ul className={styles.navMenu}>
            <li>
              <Link href="/" className={styles.navLink}>
                Home
              </Link>
            </li>
            <li className={styles.navItem}>
              <a
                href="#"
                onClick={(e) => toggleDropdown("products", e)}
                className={`${styles.navLink} ${activeDropdown === "products" ? styles.activeLink : ""}`}
              >
                Products <ChevronDown size={16} className={styles.arrowIcon} />
              </a>
              <div className={`${styles.dropdown} ${activeDropdown === "products" ? styles.dropdownActive : ""}`}>
                <ul className={styles.dropdownList}>
                  {productsList.map((product) => (
                    <li key={product.name} className={styles.dropdownItem}>
                      <Link href={product.href} onClick={() => setActiveDropdown(null)}>
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li className={styles.navItem}>
              <a
                href="#"
                onClick={(e) => toggleDropdown("solutions", e)}
                className={`${styles.navLink} ${activeDropdown === "solutions" ? styles.activeLink : ""}`}
              >
                Solutions <ChevronDown size={16} className={styles.arrowIcon} />
              </a>
              <div className={`${styles.dropdown} ${activeDropdown === "solutions" ? styles.dropdownActive : ""}`}>
                <ul className={styles.dropdownList}>
                  {solutionsList.map((sol) => (
                    <li key={sol.name} className={styles.dropdownItem}>
                      <Link href={sol.href} onClick={() => setActiveDropdown(null)}>
                        {sol.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li>
              <Link href="/#features" className={styles.navLink}>
                Features
              </Link>
            </li>
            <li>
              <Link href="/about" className={styles.navLink}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className={styles.navLink}>
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        {/* Desktop CTA actions */}
        <div className={styles.navActions}>
          <a href="tel:+916281288314" className={styles.phoneBtn}>
            <Phone size={16} fill="currentColor" />
            <span>+91 62812 88314</span>
          </a>
          <Link href="#" onClick={(e) => { e.preventDefault(); openModal(); }} className={styles.demoBtn}>
            <span>Book a Demo</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className={`${styles.mobileToggle} ${mobileMenuOpen ? styles.mobileToggleActive : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Navigation Panel */}
        <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileMenuActive : ""}`}>
          <ul className={styles.mobileNavList}>
            <li>
              <Link
                href="/"
                className={styles.mobileNavLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li className={styles.mobileNavItem}>
              <div
                className={styles.mobileNavLink}
                onClick={() => toggleMobileDropdown("products")}
              >
                Products <ChevronDown size={18} />
              </div>
              {mobileDropdowns["products"] && (
                <div className={styles.mobileDropdown}>
                  {productsList.map((product) => (
                    <Link
                      key={product.name}
                      href={product.href}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li className={styles.mobileNavItem}>
              <div
                className={styles.mobileNavLink}
                onClick={() => toggleMobileDropdown("solutions")}
              >
                Solutions <ChevronDown size={18} />
              </div>
              {mobileDropdowns["solutions"] && (
                <div className={styles.mobileDropdown}>
                  {solutionsList.map((sol) => (
                    <Link
                      key={sol.name}
                      href={sol.href}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {sol.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li className={styles.mobileNavItem}>
              <Link
                href="/#features"
                className={styles.mobileNavLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                Features
              </Link>
            </li>
            <li className={styles.mobileNavItem}>
              <Link
                href="/about"
                className={styles.mobileNavLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
            </li>
            <li className={styles.mobileNavItem}>
              <Link
                href="/contact"
                className={styles.mobileNavLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <div className={styles.mobileActions}>
            <a href="tel:+916281288314" className={styles.phoneBtn}>
              <Phone size={16} fill="currentColor" />
              <span>+91 62812 88314</span>
            </a>
            <Link
              href="#"
              className={styles.demoBtn}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                openModal();
              }}
            >
              <span>Book a Demo</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
