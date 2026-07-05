"use client";

import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { IoChevronDownOutline } from "react-icons/io5";
import Image from "next/image";

const HeroSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const fullText = "Building futuristic digital experiences with clean code";

  useEffect(() => {
    // Listen untuk event dari preloader
    const handlePreloaderFinish = () => {
      setIsVisible(true);

      // Setelah animasi container selesai (1000ms), tampilkan buttons
      setTimeout(() => {
        setShowButtons(true);
      }, 1000);

      // Setelah buttons selesai (1000ms + 700ms), mulai typing effect
      setTimeout(() => {
        setShowSubtitle(true);
      }, 1700);
    };

    window.addEventListener("preloader-finished", handlePreloaderFinish);

    // Fallback: jika preloader tidak mengirim event
    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => {
        setShowButtons(true);
      }, 1000);
      setTimeout(() => {
        setShowSubtitle(true);
      }, 1700);
    }, 3000);

    return () => {
      window.removeEventListener("preloader-finished", handlePreloaderFinish);
      clearTimeout(fallbackTimer);
    };
  }, []);

  // Typing effect
  useEffect(() => {
    if (!showSubtitle) return;

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.substring(0, index + 1));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);
      }
    }, 50); // Kecepatan mengetik

    return () => clearInterval(typingInterval);
  }, [showSubtitle]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 overflow-hidden"
    >
      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Container dengan animasi slide from bottom */}
        <div
          className={`relative inline-block transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-[100vh] opacity-0"
          }`}
        >
          {/* Image Container */}
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 2xl:w-[420px] 2xl:h-[420px]">
            <Image
              src="/ma.png"
              alt="Profile"
              fill
              className="object-contain -mt-1"
              priority
              sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, (max-width: 1024px) 288px, (max-width: 1280px) 320px, 384px"
            />

            {/* Efek Blur Opacity di bagian bawah gambar */}
            <div
              className="absolute bottom-0 left-0 w-full h-2/5 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"
              style={{
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                maskImage:
                  "linear-gradient(to top, black 30%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to top, black 30%, transparent 100%)",
              }}
            />

            {/* GARIS */}
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-black/30" />
          </div>

          {/* Teks */}
          <div
            className="absolute left-1/2 -translate-x-1/2 text-center"
            style={{ bottom: "4px" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold tracking-tight text-black leading-[1.1] whitespace-nowrap">
             Fullstack Developer
            </h1>
          </div>
        </div>

        {/* Subtitle dengan animasi mengetik */}
        <div className="mt-6 sm:mt-7 md:mt-8 min-h-[2rem] sm:min-h-[2.5rem] flex items-center justify-center">
          {showSubtitle && (
            <p className="text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl text-black/60 max-w-2xl mx-auto font-light tracking-wide px-4">
              {displayText}
              {!isTypingComplete && (
                <span className="inline-block ml-1 w-[2px] h-5 sm:h-6 bg-black/60 animate-pulse" />
              )}
              {isTypingComplete && (
                <span className="inline-block ml-2 animate-pulse">✦</span>
              )}
            </p>
          )}
        </div>

        {/* CTA Buttons dengan animasi slide dari kiri dan kanan */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 overflow-hidden">
          {/* Button View Projects - slide from left */}
          <div
            className={`transition-all duration-700 ease-out ${
              showButtons
                ? "translate-x-0 opacity-100"
                : "-translate-x-full opacity-0"
            }`}
          >
            <a
              href="#projects"
              className="group relative px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white text-sm sm:text-base font-medium tracking-wide transition-all duration-300 hover:bg-white hover:text-black border border-black overflow-hidden block"
            >
              <span className="relative z-10">View Projects</span>
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          </div>

          {/* Button Download CV - slide from right */}
          <div
            className={`transition-all duration-700 ease-out ${
              showButtons
                ? "translate-x-0 opacity-100"
                : "translate-x-full opacity-0"
            }`}
          >
            <a
              href="/cv.pdf"
              download
              className="group relative px-6 sm:px-8 py-2.5 sm:py-3 bg-transparent text-black text-sm sm:text-base font-medium tracking-wide transition-all duration-300 hover:bg-black hover:text-white border border-black/50 overflow-hidden block"
            >
              <span className="relative z-10">Download CV</span>
              <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          </div>
        </div>

        {/* Social Icons - muncul setelah buttons */}
        <div
          className={`mt-10 sm:mt-12 flex items-center justify-center gap-4 sm:gap-6 transition-all duration-700 ease-out ${
            showButtons
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: showButtons ? "300ms" : "0ms" }}
        >
          <a
            href="#"
            className="p-2 border border-black/20 rounded-full hover:bg-black hover:text-white transition-all duration-300 group"
            aria-label="GitHub"
          >
            <FaGithub className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
          </a>
          <a
            href="#"
            className="p-2 border border-black/20 rounded-full hover:bg-black hover:text-white transition-all duration-300 group"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
          </a>
          <a
            href="#"
            className="p-2 border border-black/20 rounded-full hover:bg-black hover:text-white transition-all duration-300 group"
            aria-label="Email"
          >
            <FaEnvelope className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
