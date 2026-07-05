"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Award,
  Calendar,
  ExternalLink,
  CheckCircle,
  Sparkles,
  X,
  User,
  Hash,
  Building2,
  BookOpen,
} from "lucide-react";
import Image from "next/image";

// ========== CERTIFICATE DATA ==========
interface CertificateItem {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills: string[];
  image?: string;
  link?: string;
  category: "Professional" | "Academic" | "Technical";
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 1,
    title: "Coding Camp Introduction JavaScript",
    issuer: "Harisenin",
    date: "May 2024",
    credentialId: "HRS-2024-001",
    skills: ["JavaScript", "Programming Basics", "Web Development"],
    image: "/certificate/CertificateCodingCamp.jpg",
    link: "https://drive.google.com/file/d/1RtYv3ft5m9GltnzUliAJAHGj_CC5lbxt/view?usp=sharing",
    category: "Professional",
  },
  {
    id: 2,
    title: "SINAR USOED: Mengukur Jejak Sains untuk Ketahanan Pangan",
    issuer: "Universitas Jenderal Soedirman",
    date: "December 2025",
    credentialId: "UNSOED-2025-003",
    skills: ["Sains", "Ketahanan Pangan", "Penelitian"],
    image: "/certificate/CertifacateSinarUnsoed.png",
    link: "https://drive.google.com/file/d/1IxTc6m_ZcNWMluQJR1Ra_sIj8SjzUY4X/view?usp=sharing",
    category: "Academic",
  },
];

// Warna untuk setiap kategori
const CATEGORY_COLORS: Record<string, string> = {
  All: "bg-gray-900 text-white hover:bg-gray-800",
  Professional: "bg-blue-600 text-white hover:bg-blue-700",
  Academic: "bg-purple-600 text-white hover:bg-purple-700",
  Technical: "bg-green-600 text-white hover:bg-green-700",
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Professional: <Award className="w-5 h-5" />,
  Academic: <BookOpen className="w-5 h-5" />,
  Technical: <ExternalLink className="w-5 h-5" />,
};

const Certificates: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const filters = ["All", "Professional", "Academic", "Technical"];

  // Filter certificates berdasarkan kategori
  const filteredCertificates =
    activeFilter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === activeFilter);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setTimeout(() => {
              setShowContent(true);
            }, 1000);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Lock scroll ketika modal terbuka
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const openModal = (cert: CertificateItem) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCert(null), 300);
  };

  // Mendapatkan warna badge kategori
  const getCategoryBadgeColor = (category: string) => {
    const colors: Record<string, string> = {
      Professional: "bg-blue-500/90 text-white",
      Academic: "bg-purple-500/90 text-white",
      Technical: "bg-green-500/90 text-white",
    };
    return colors[category] || "bg-gray-500/90 text-white";
  };

  const getCategoryBgColor = (category: string) => {
    const colors: Record<string, string> = {
      Professional: "bg-blue-50 border-blue-200",
      Academic: "bg-purple-50 border-purple-200",
      Technical: "bg-green-50 border-green-200",
    };
    return colors[category] || "bg-gray-50 border-gray-200";
  };

  return (
    <>
      <section
        ref={sectionRef}
        className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white/50 to-white/20"
      >
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          {/* Header */}
          <div
            className={`text-center mb-10 sm:mb-12 md:mb-16 transition-all duration-1000 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-[50vh] opacity-0"
            }`}
          >
            <span className="inline-block px-4 py-1 bg-black/5 rounded-full text-sm font-mono uppercase tracking-widest text-black/50 mb-4">
              Certificates
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
              My{" "}
              <span className="relative">
                Achievements
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-black/20 to-transparent rounded-full"></span>
              </span>
            </h2>
            <p className="text-black/60 mt-4 max-w-2xl mx-auto">
              Professional certifications and courses I've completed
            </p>
          </div>

          {/* Filter Buttons */}
          <div
            className={`transition-all duration-700 ease-out mb-8 ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: showContent ? "200ms" : "0ms" }}
          >
            <div className="w-full overflow-x-auto md:overflow-visible scrollbar-hide">
              <div className="flex w-max md:w-full md:flex-wrap justify-center gap-3 px-1 py-1">
                {filters.map((filter) => {
                  const isActive = activeFilter === filter;
                  const colorClass =
                    CATEGORY_COLORS[filter] || CATEGORY_COLORS.All;

                  return (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`
                        shrink-0 lg:shrink
                        relative px-5 py-2 rounded-full text-sm font-semibold tracking-wide
                        transition-all duration-300 ease-out
                        ${
                          isActive
                            ? colorClass
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }
                        ${
                          isActive
                            ? "shadow-lg shadow-black/20 scale-105"
                            : "hover:scale-105"
                        }
                        border-2 border-transparent
                        ${isActive ? "border-white/20" : ""}
                      `}
                    >
                      <Award className="w-4 h-4 mr-2 inline-block" />
                      {filter}

                      {isActive && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-black"></span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Certificate Cards Grid */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ease-out ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            {filteredCertificates.map((cert, index) => (
              <div
                key={cert.id}
                onClick={() => openModal(cert)}
                className="group bg-white/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                style={{
                  transitionDelay: showContent
                    ? `${index * 150 + 300}ms`
                    : "0ms",
                }}
              >
                {/* Image Container */}
                <div className="relative w-full h-40 bg-gradient-to-br from-black/5 to-black/10 overflow-hidden">
                  {cert.image ? (
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                      <Award className="w-12 h-12 text-black/20" />
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-3 py-1 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-md border border-white/20 ${getCategoryBadgeColor(cert.category)}`}
                    >
                      {cert.category}
                    </span>
                  </div>

                  {/* View Detail Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-sm font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      View Details
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-black mb-1 group-hover:text-black/70 transition-colors line-clamp-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-black/60 font-medium mb-1">
                    {cert.issuer}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-black/40 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                    {cert.credentialId && (
                      <>
                        <span className="w-px h-3 bg-black/10"></span>
                        <span className="font-mono">
                          ID: {cert.credentialId}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-black/5 text-black/70 border border-black/10"
                      >
                        <CheckCircle className="w-2.5 h-2.5 text-black/30" />
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="text-[10px] text-black/40 font-medium px-2">
                        +{cert.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredCertificates.length === 0 && (
            <div className="text-center text-black/50 py-12">
              <Sparkles className="w-8 h-8 mx-auto mb-3 text-black/30" />
              <p className="text-black/60">
                No certificates found in{" "}
                <span className="font-semibold text-black/70">
                  {activeFilter}
                </span>{" "}
                category
              </p>
              <button
                onClick={() => setActiveFilter("All")}
                className="mt-2 text-sm text-black/60 hover:text-black underline underline-offset-2 transition-colors"
              >
                Show all certificates
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========== MODAL ========== */}
      {isModalOpen && selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={closeModal}
        >
          <div
            className={`relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 ${getCategoryBgColor(selectedCert.category)}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-black/70" />
            </button>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              {/* Category Badge Large */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-3 rounded-full ${getCategoryBadgeColor(selectedCert.category)} bg-opacity-100`}
                >
                  {CATEGORY_ICONS[selectedCert.category]}
                </div>
                <div>
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryBadgeColor(selectedCert.category)}`}
                  >
                    {selectedCert.category}
                  </span>
                </div>
              </div>

              {/* Image */}
              {selectedCert.image && (
                <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden mb-6 border-2 border-white shadow-lg">
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    fill
                    className="object-contain bg-white/50"
                  />
                </div>
              )}

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-2">
                {selectedCert.title}
              </h2>

              {/* Issuer */}
              <div className="flex items-center gap-2 text-black/60 mb-4">
                <Building2 className="w-4 h-4" />
                <span className="font-medium">{selectedCert.issuer}</span>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-black/10 mb-4"></div>

              {/* Detail Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Date */}
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-black/40 mt-0.5" />
                  <div>
                    <p className="text-xs text-black/40 font-medium uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-sm font-medium text-black">
                      {selectedCert.date}
                    </p>
                  </div>
                </div>

                {/* Credential ID */}
                {selectedCert.credentialId && (
                  <div className="flex items-start gap-3">
                    <Hash className="w-5 h-5 text-black/40 mt-0.5" />
                    <div>
                      <p className="text-xs text-black/40 font-medium uppercase tracking-wider">
                        Credential ID
                      </p>
                      <p className="text-sm font-mono text-black">
                        {selectedCert.credentialId}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Skills */}
              <div className="mb-4">
                <p className="text-xs text-black/40 font-medium uppercase tracking-wider mb-2">
                  Skills & Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full bg-white/70 text-black/80 border border-black/10 shadow-sm"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-black/30" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              {/* Credential Link */}
              {selectedCert.link && (
                <div className="mt-6">
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded-full shadow-lg hover:bg-black/90 transition-colors"
                  > 
                    <ExternalLink className="w-4 h-4" />
                    View Credential
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Certificates;
