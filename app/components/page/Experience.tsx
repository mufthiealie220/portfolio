"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Briefcase,
  Users,
  ChevronDown,
  ChevronUp,
  ImageIcon,
} from "lucide-react";

interface ExperienceItem {
  id: number;
  title: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  achievements?: string[];
  side: "left" | "right";
  thumbnail?: string;
  thumbnailAlt?: string;
}

const Experience: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      title: "Chief Organizer - GSP Anniversary Event",
      organization: "Garut Selatan Peduli (GSP)",
      location: "Garut, Indonesia",
      period: "2023",
      type: "Organization",
      side: "left",
      thumbnail: "/thumbnail/garutsp.jpg",
      thumbnailAlt: "GSP Anniversary Event",
      description: [
        "Led planning and execution of GSP anniversary event as Chief Organizer",
        "Coordinated volunteer teams, logistics, and event rundown to ensure smooth execution",
        "Managed end-to-end event operations including scheduling, task distribution, and supervision",
        "Collaborated with stakeholders to ensure successful community engagement activities",
      ],
      achievements: [
        "Successfully organized anniversary event with high community participation",
      ],
    },
    {
      id: 2,
      title: "Public Relations Staff",
      organization: "HMIF (Himpunan Mahasiswa Informatika) Universitas Jenderal Soedirman",
      location: "Purbalingga, Indonesia",
      period: "March 2024 - December 2024",
      type: "Organization",
      side: "right",
      thumbnail: "/thumbnail/humas.jpeg",
      thumbnailAlt: "HMIF UNSOED Public Relations",
      description: [
        "Led planning and execution of Informatics Graduation Ceremony as Chief Organizer.",
        "Coordinated committees and managed event operations end-to-end",
        "Supervised POST 2024 supporters and ensured smooth event performance",
        "Handled scheduling, task distribution, and problem-solving during preparation and execution",
      ],
      achievements: [
        "Organized and executed a successful graduation ceremony for 200+ attendees",
        "Awarded Best Supporter at POST 2024 for outstanding contribution, engagement, and team spirit during the event",
      ],
    },
    {
      id: 3,
      title: "Software Engineering internship",
      organization: "PT. Cakrawala Global Yaksa",
      location: "Bandung, Indonesia",
      period: "Juli 2025 - Aug 2025",
      type: "Internship",
      side: "left",
      thumbnail: "/thumbnail/lampiran4.jpg",
      thumbnailAlt: "Software Engineering Team Working",
      description: [
        "Assisted in developing and maintaining web application features using modern web technologies",
        "Participated in debugging and optimizing existing codebase to improve system performance",
        "Collaborated with development team in daily task planning and sprint execution",
        "Supported testing and deployment processes for production-ready applications",
      ],
      achievements: [
        "Improved application performance through code optimization and bug fixing",
      ],
    },
];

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

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, React.ReactNode> = {
      Organization: <Users className="w-4 h-4 sm:w-5 sm:h-5" />,
      Academic: <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />,
      Internship: <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />,
    };
    return icons[type] || <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />;
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center px-3 sm:px-4 md:px-8 py-12 sm:py-16 md:py-20"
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
          <span className="inline-block px-3 sm:px-4 py-1 bg-black/5 rounded-full text-xs sm:text-sm font-mono uppercase tracking-widest text-black/50 mb-3 sm:mb-4">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            My{" "}
            <span className="relative">
              Journey
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-black/20 to-transparent rounded-full"></span>
            </span>
          </h2>
          <p className="text-black/60 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base px-4">
            A timeline of my professional growth and experiences
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-black/20 via-black/40 to-black/20" />

          {/* Mobile Vertical Line - left side */}
          <div className="md:hidden absolute left-6 top-0 w-0.5 h-full bg-gradient-to-b from-black/20 via-black/40 to-black/20" />

          {/* Experience Items */}
          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative transition-all duration-700 ease-out ${
                  showContent
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
                style={{
                  transitionDelay: showContent ? `${index * 200}ms` : "0ms",
                }}
              >
                {/* Dot - Mobile: left, Desktop: center */}
                <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 top-8">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 bg-black rounded-full border-2 sm:border-4 border-white shadow-lg" />
                </div>

                {/* Card - Mobile: full width, Desktop: alternating */}
                <div
                  className={`flex flex-col ${exp.side === "left" ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Card Content - Mobile: full width */}
                  <div className="w-full md:w-5/12 md:px-0">
                    <div
                      className={`ml-12 md:ml-0 ${
                        exp.side === "left" ? "md:pr-8" : "md:pl-8"
                      }`}
                    >
                      <div
                        className="bg-white/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/30 p-4 sm:p-5 md:p-6 cursor-pointer hover:shadow-xl transition-all duration-300 group"
                        onClick={() => toggleExpand(exp.id)}
                      >
                        {/* Thumbnail Image */}
                        <div className="relative w-full h-40 sm:h-44 md:h-48 mb-3 sm:mb-4 rounded-xl overflow-hidden">
                          {exp.thumbnail ? (
                            <img
                              src={exp.thumbnail}
                              alt={exp.thumbnailAlt || exp.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-black/5 to-black/10 flex items-center justify-center">
                              <ImageIcon className="w-10 h-10 sm:w-12 sm:h-12 text-black/20" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        {/* Header Info */}
                        <div
                          className={`flex items-center gap-2 sm:gap-3 mb-2 ${
                            exp.side === "left" ? " md:justify-end" : "flex-row"
                          }`}
                        >
                          <div
                            className={`flex items-center gap-2 sm:gap-3 ${
                              exp.side === "right"
                                ? "md:flex-row-reverse"
                                : "flex-row"
                            }`}
                          >
                            <span className="text-xs sm:text-sm font-mono text-black/40 ">
                              {exp.period}
                            </span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3
                          className={`text-lg sm:text-xl font-bold text-black mb-1 group-hover:text-black/70 transition-colors ${
                            exp.side === "left" ? "md:text-right" : "text-left"
                          }`}
                        >
                          {exp.title}
                        </h3>

                        {/* Organization */}
                        <p
                          className={`text-xs sm:text-sm text-black/60 font-medium mb-2 ${
                            exp.side === "left" ? "md:text-right" : "text-left"
                          }`}
                        >
                          {exp.organization}
                        </p>

                        {/* Location & Period */}
                        <div
                          className={`flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-black/40 ${
                            exp.side === "left"
                              ? "md:justify-end"
                              : "justify-start"
                          }`}
                        >
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span className="truncate">{exp.location}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="hidden xs:inline">
                              {exp.period}
                            </span>
                          </span>
                        </div>

                        {/* Badge & Toggle */}
                        <div
                          className={`flex items-center justify-between mt-3 pt-3 border-t border-black/5 ${
                            exp.side === "left"
                              ? "md:flex-row-reverse"
                              : "flex-row"
                          }`}
                        >
                          <span className="inline-block px-2.5 sm:px-3 py-1 bg-black/5 text-black/60 text-[10px] sm:text-xs rounded-full border border-black/10 whitespace-nowrap">
                            {exp.type}
                          </span>
                          <div
                            className={`flex items-center gap-2 ${
                              exp.side === "left"
                                ? "md:flex-row-reverse"
                                : "flex-row"
                            }`}
                          >
                            <span className="text-[10px] sm:text-xs text-black/40 md:hidden">
                              {expandedId === exp.id ? "Hide" : "Details"}
                            </span>
                            <div
                              className={`transition-transform duration-300 ${
                                expandedId === exp.id ? "rotate-180" : ""
                              }`}
                            >
                              {expandedId === exp.id ? (
                                <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-black/40" />
                              ) : (
                                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-black/40" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expanded Detail */}
                      <div className="mt-3 sm:mt-4 overflow-hidden">
                        <div
                          className={`bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-500 ease-in-out transform origin-top
                            ${
                              expandedId === exp.id
                                ? "max-h-[800px] opacity-100 scale-y-100 translate-y-0 p-4 sm:p-5 md:p-6"
                                : "max-h-0 opacity-0 scale-y-95 -translate-y-4 p-0 border-0"
                            }`}
                        >
                          <div
                            className={
                              expandedId === exp.id
                                ? "opacity-100 transition-opacity duration-300 delay-200"
                                : "opacity-0"
                            }
                          >
                            <h4 className="text-xs sm:text-sm font-semibold text-black/70 mb-2 sm:mb-3">
                              Key Responsibilities
                            </h4>
                            <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                              {exp.description.map((item, idx) => (
                                <li
                                  key={idx}
                                  className={`flex items-start gap-2 text-black/60 transition-all duration-300
                                    ${expandedId === exp.id ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
                                  style={{
                                    transitionDelay:
                                      expandedId === exp.id
                                        ? `${idx * 50}ms`
                                        : "0ms",
                                  }}
                                >
                                  <span className="text-black/30 mt-1 text-xs sm:text-sm">
                                    ▸
                                  </span>
                                  <span className="text-xs sm:text-sm leading-relaxed">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            {exp.achievements &&
                              exp.achievements.length > 0 && (
                                <>
                                  <h4 className="text-xs sm:text-sm font-semibold text-black/70 mb-2 sm:mb-3">
                                    Key Achievements
                                  </h4>
                                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {exp.achievements.map((item, idx) => (
                                      <span
                                        key={idx}
                                        className={`px-2 sm:px-3 py-0.5 sm:py-1 bg-black/5 text-black/60 text-[10px] sm:text-xs rounded-full border border-black/10 transition-all duration-300
                                        ${expandedId === exp.id ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                                        style={{
                                          transitionDelay:
                                            expandedId === exp.id
                                              ? `${(idx + exp.description.length) * 50}ms`
                                              : "0ms",
                                        }}
                                      >
                                        ✦ {item}
                                      </span>
                                    ))}
                                  </div>
                                </>
                              )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Empty space for desktop layout */}
                  <div className="hidden md:block w-7/12" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {experiences.length === 0 && (
          <div className="text-center text-black/50 py-12">
            No experiences found
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
