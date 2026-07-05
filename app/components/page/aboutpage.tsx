"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { GraduationCap } from "lucide-react";

// ========== CONSTANTS ==========
const QUICK_INFO = [
  {
    id: "role",
    icon: (
      <svg
        className="w-6 h-6 text-black/30"
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
          clipRule="evenodd"
        />
        <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
      </svg>
    ),
    label: "Current Role",
    value: "Fullstack Developer",
  },
  {
    id: "education",
    icon: <GraduationCap className="w-6 h-6 text-black/30" />,
    label: "Education",
    value: "Informatics",
  },
  {
    id: "achievements",
    icon: (
      <svg
        className="w-6 h-6 text-black/30"
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
          clipRule="evenodd"
        />
      </svg>
    ),
    label: "Projects",
    value: "3+ Completed",
  },
];

// Warna untuk setiap kategori filter
const FILTER_COLORS: Record<string, string> = {
  All: "bg-gray-900 text-white hover:bg-gray-800",
  Frontend: "bg-blue-600 text-white hover:bg-blue-700",
  Backend: "bg-green-600 text-white hover:bg-green-700",
  Database: "bg-yellow-600 text-white hover:bg-yellow-700",
  Tools: "bg-purple-600 text-white hover:bg-purple-700",
  Mobile: "bg-orange-600 text-white hover:bg-orange-700",
  Language: "bg-red-600 text-white hover:bg-red-700",
};

const AboutMe: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const filters = [
    "All",
    "Frontend",
    "Backend",
    "Database",
    "Tools",
    "Mobile",
    "Language",
  ];

  const skills = [
    // ========== FRONTEND ==========
    {
      name: "HTML",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      category: "Frontend",
    },
    {
      name: "CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      category: "Frontend",
    },
    {
      name: "Bootstrap",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      category: "Frontend",
    },
    {
      name: "Tailwind",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      category: "Frontend",
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      category: "Frontend",
    },
    {
      name: "Next.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      category: "Frontend",
    },
    {
      name: "Vue.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
      category: "Frontend",
    },

    // ========== BACKEND ==========
    {
      name: "Node.js",  
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      category: "Backend",
    },
    {
      name: "Express.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      category: "Backend",
    },
    {
      name: "Laravel",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
      category: "Backend",
    },
    {
      name: "CodeIgniter",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg",
      category: "Backend",
    },

    // ========== DATABASE ==========
    {
      name: "Firebase",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      category: "Database",
    },
    {
      name: "MySQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      category: "Database",
    },
    {
      name: "PostgreSQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      category: "Database",
    },
    {
      name: "Supabase",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
      category: "Database",
    },

    // ========== TOOLS ==========
    {
      name: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      category: "Tools",
    },
    {
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      category: "Tools",
    },
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      category: "Tools",
    },
    {
      name: "GitHub",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      category: "Tools",
    },
    {
      name: "Postman",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      category: "Tools",
    },
    {
      name: "Visual Studio Code",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      category: "Tools",
    },

    // ========== MOBILE ==========
    {
      name: "React Native",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      category: "Mobile",
    },
    {
      name: "Flutter",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      category: "Mobile",
    },
    {
      name : "Kotlin",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      category: "Mobile",
    },
    {
      name: "Ionic",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg",
      category: "Mobile",
    },

    // ========== LANGUAGE ==========
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      category: "Language",
    },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      category: "Language",
    },
    {
      name: "PHP",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      category: "Language",
    },
    {
      name: "C",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      category: "Language",
    },
    {
      name: "C++",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      category: "Language",
    },
    {
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      category: "Language",
    },
  ];

  // Filter skills berdasarkan kategori
  const filteredSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  // Intersection Observer untuk mendeteksi ketika section masuk ke viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Setelah animasi container selesai (1000ms), tampilkan content
            setTimeout(() => {
              setShowContent(true);
            }, 1000);
            // Setelah content selesai (1000ms + 500ms), tampilkan skills
            setTimeout(() => {
              setShowSkills(true);
            }, 1500);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px",
      }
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Header - animasi slide from bottom seperti Hero */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-[50vh] opacity-0"
          }`}
        >
          <span className="inline-block px-4 py-1 bg-black/5 rounded-full text-sm font-mono uppercase tracking-widest text-black/50 mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            Get to know me{" "}
            <span className="relative">
              better
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-black/20 to-transparent rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Main Content - animasi muncul dengan delay */}
        <div
          className={`grid lg:grid-cols-5 gap-8 transition-all duration-700 ease-out ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
        >
          {/* Left - Profile */}
          <div className="lg:col-span-3">
            <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/30">
              <div className="flex items-center gap-4 mb-6">
                <Image
                  src="/mufthiealie.png"
                  alt="Mufthie Alie"
                  width={300}
                  height={300}
                  className="object-cover relative w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-black/10 to-black/5"
                  priority
                />

                <div>
                  <h3 className="text-2xl font-bold text-black">
                    Mufthie Alie
                  </h3>
                  <p className="text-black/60">
                    Red errors are my best friends.
                  </p>
                </div>
              </div>

              <p className="text-black/70 leading-relaxed mb-4">
                Hello! I have a strong passion for technology, especially web
                development. To me, learning is a lifelong journey, and every
                project is an opportunity to sharpen my skills while discovering
                better solutions. I enjoy turning ideas into digital products
                that are functional, visually appealing, and easy to use. Driven
                by curiosity and a desire to keep improving, I continuously
                explore new technologies to create meaningful and engaging
                digital experiences.
              </p>
            </div>
          </div>

          {/* Right - Quick Info */}
          <div className="lg:col-span-2 space-y-4">
            {QUICK_INFO.map((item, index) => (
              <div
                key={item.id}
                className={`bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  showContent
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                }`}
                style={{
                  transitionDelay: showContent ? `${index * 150}ms` : "0ms",
                }}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <div>
                    <p className="text-sm text-black/50">{item.label}</p>
                    <p className="font-semibold text-black">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack dengan Filter - animasi muncul setelah content */}
        <div
          className={`mt-12 transition-all duration-700 ease-out ${
            showSkills
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: showSkills ? "200ms" : "0ms" }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-black mb-4">Tech Stack</h3>

            <div className="w-full overflow-x-auto md:overflow-visible scrollbar-hide">
              <div className="flex w-max md:w-full md:flex-wrap justify-center gap-3 px-1 py-1">
                {filters.map((filter) => {
                  const isActive = activeFilter === filter;
                  const colorClass = FILTER_COLORS[filter] || FILTER_COLORS.All;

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

          {/* Skills Grid - 10 items per row with responsive design */}
          <div className="relative">
            <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-10 gap-4">
              {filteredSkills.map((skill, index) => (
                <div
                  key={index}
                  className={`group relative p-4 rounded-2xl transition-all duration-500 ease-out cursor-pointer text-center
                    ${showSkills ? "opacity-100" : "opacity-0"}
                  `}
                  style={{
                    transitionDelay: showSkills ? `${index * 50}ms` : "0ms",
                    transform: showSkills ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  {/* Tooltip di Atas - White Elegant */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/95 backdrop-blur-sm text-gray-800 text-sm font-medium rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none z-50 shadow-lg border border-gray-100/50">
                    {skill.name}
                    {/* Segitiga kecil di bawah tooltip */}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white/95 rotate-45 border-r border-b border-gray-100/50"></div>
                  </div>

                  {/* Konten - icon dengan efek hover scale */}
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-lg">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain"
                        style={{ filter: "brightness(0.9)" }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Empty state jika tidak ada skill */}
          {filteredSkills.length === 0 && (
            <div className="text-center text-black/50 py-8">
              No skills found for this category
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;