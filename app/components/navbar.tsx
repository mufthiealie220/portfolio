"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const isAutoScrollingRef = useRef(false);
  const autoScrollTimeoutRef = useRef<number | null>(null);

  // Navigation items
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show navbar after scrolling down 100px
      if (currentScrollY > 100) {
        setIsVisible(true);
        setIsScrolled(true);
      } else {
        setIsVisible(false);
        setIsScrolled(false);
      }

      // Detect active section based on scroll position (skip during programmatic scroll)
      if (!isAutoScrollingRef.current) {
        const sections = document.querySelectorAll("[data-section]");
        sections.forEach((section) => {
          const sectionId = section.getAttribute("data-section");
          const sectionTop = (section as HTMLElement).offsetTop;
          const sectionHeight = (section as HTMLElement).offsetHeight;

          if (
            currentScrollY >= sectionTop - 200 &&
            currentScrollY < sectionTop + sectionHeight - 200
          ) {
            setActiveSection(sectionId || "home");
          }
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (autoScrollTimeoutRef.current) {
        clearTimeout(autoScrollTimeoutRef.current);
        autoScrollTimeoutRef.current = null;
      }
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-sm border-b border-black/5 transition-all duration-500 ease-in-out ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      } ${isScrolled ? "shadow-sm" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-sm font-medium tracking-wider text-black/80 hidden sm:block">
              ALMUPISHERE
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const section = document.getElementById(sectionId);
                    const nav = document.querySelector("nav");
                    const navHeight = nav ? (nav as HTMLElement).offsetHeight : 80;
                    if (section) {
                      // mark as programmatic scroll to avoid interim active changes
                      isAutoScrollingRef.current = true;
                      if (autoScrollTimeoutRef.current) {
                        clearTimeout(autoScrollTimeoutRef.current);
                        autoScrollTimeoutRef.current = null;
                      }
                      autoScrollTimeoutRef.current = window.setTimeout(() => {
                        isAutoScrollingRef.current = false;
                        autoScrollTimeoutRef.current = null;
                      }, 800) as unknown as number;

                      const top = (section as HTMLElement).offsetTop - navHeight - 10;
                      window.scrollTo({ top, behavior: "smooth" });
                      setActiveSection(sectionId);
                      setIsMenuOpen(false);
                    }
                  }}
                  className={`text-sm font-medium transition-colors duration-300 relative group ${
                    isActive
                      ? "text-black font-semibold"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-black transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Desktop - Empty div for spacing */}
          <div className="hidden md:block w-[100px]"></div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 border border-black/20 rounded-lg hover:bg-black/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <FaTimes className="w-5 h-5" />
            ) : (
              <FaBars className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-16 left-0 right-0 bg-white/98 backdrop-blur-sm border-b border-black/5 transition-all duration-300 overflow-hidden ${
          isMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-6 space-y-4">
          {navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`block text-base font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-black font-semibold border-l-2 border-black pl-2"
                    : "text-black/60 hover:text-black"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  const section = document.getElementById(sectionId);
                  const nav = document.querySelector("nav");
                  const navHeight = nav ? (nav as HTMLElement).offsetHeight : 80;
                  if (section) {
                    // mark as programmatic scroll to avoid interim active changes
                    isAutoScrollingRef.current = true;
                    if (autoScrollTimeoutRef.current) {
                      clearTimeout(autoScrollTimeoutRef.current);
                      autoScrollTimeoutRef.current = null;
                    }
                    autoScrollTimeoutRef.current = window.setTimeout(() => {
                      isAutoScrollingRef.current = false;
                      autoScrollTimeoutRef.current = null;
                    }, 800) as unknown as number;

                    const top = (section as HTMLElement).offsetTop - navHeight - 10;
                    window.scrollTo({ top, behavior: "smooth" });
                    setActiveSection(sectionId);
                  }
                  setIsMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;