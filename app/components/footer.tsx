"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaInstagram,
  FaTwitter,
  FaArrowUp,
} from "react-icons/fa";
import { IoChevronUpOutline } from "react-icons/io5";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  // Current year for copyright
  const currentYear = new Date().getFullYear();

  // Navigation links
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  // Social media links
  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: "https://github.com",
      color: "hover:text-black",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: "https://linkedin.com",
      color: "hover:text-blue-600",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "https://instagram.com",
      color: "hover:text-pink-600",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: "https://twitter.com",
      color: "hover:text-blue-400",
    },
    {
      name: "Email",
      icon: FaEnvelope,
      href: "mailto:hello@example.com",
      color: "hover:text-red-500",
    },
  ];

  // Contact info
  const contactInfo = [
    { icon: MapPin, text: "Purwokerto, Indonesia" },
    { icon: Mail, text: "hello@example.com" },
    { icon: Phone, text: "+62 812 3456 7890" },
  ];

  // Intersection Observer untuk animasi muncul
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setTimeout(() => {
              setShowContent(true);
            }, 500);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current);
      }
    };
  }, []);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-white border-t border-black/5"
    >
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-[30px] opacity-0"
          }`}
        >
          {/* Bottom Bar */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-between gap-4 text-sm transition-all duration-700 ${
              showContent ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: showContent ? "700ms" : "0ms" }}
          >
            {/* Copyright */}
            <div className="text-black/40 text-center sm:text-left">
              &copy; {currentYear} Mufthie Alie. All rights reserved.
            </div>

            {/* Made with love */}
            <div className="text-black/30 text-xs flex items-center gap-1.5">
              <span>Made with</span>
              <span className="text-red-400">❤️</span>
              <span>and</span>
              <span className="font-mono text-black/40">Next.js</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
