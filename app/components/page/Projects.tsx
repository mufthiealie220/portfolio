"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Globe,
  Sparkles,
  Smartphone,
  Monitor,
  Box,
  X,
  Calendar,
  User,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
} from "lucide-react";
import { FaGithub, FaFigma } from "react-icons/fa";

// ========== CONSTANTS ==========
// Warna untuk setiap kategori filter
const FILTER_COLORS: Record<string, string> = {
  All: "bg-gray-900 text-white hover:bg-gray-800",
  Web: "bg-blue-600 text-white hover:bg-blue-700",
  Mobile: "bg-green-600 text-white hover:bg-green-700",
  Other: "bg-purple-600 text-white hover:bg-purple-700",
};

// Ikon untuk setiap kategori
const FILTER_ICONS: Record<string, React.ReactNode> = {
  All: <Monitor className="w-4 h-4" />,
  Web: <Globe className="w-4 h-4" />,
  Mobile: <Smartphone className="w-4 h-4" />,
  Other: <Box className="w-4 h-4" />,
};

// ========== PROJECT DATA ==========
const PROJECTS = [
  {
    id: 1,
    title: "Digiyok Berlatih",
    category: "Web",
    description:
      "Developed a company profile website for Digiyok Berlatih, an educational technology company offering online learning platforms and digital training solutions. Worked as a Fullstack Developer responsible for end-to-end development, including backend and frontend implementation, code debugging, and performance optimization to ensure efficient and stable system performance.",
    image: "/thumbnail/image3.png",
    gallery: ["/thumbnail/image3.png"],
    tags: ["Laravel", "PHP", "MySQL", "Tailwind", "Git"],
    links: {
      demo: "https://berlatih.digiyok.com/",
      github: "#",
    },
    role: "Fullstack Developer",
    month: "March",
    year: "2025",
  },
  {
    id: 2,
    title: "Media Naraya Cipta Company Profile",
    category: "Web",
    description:
      "Developed a company profile website for an IT support company specializing in web applications, computer procurement, and networking solutions. Worked as a Fullstack Developer responsible for end-to-end development, including backend and frontend implementation, code debugging, and performance optimization to ensure efficient and stable system performance.",
    image: "/thumbnail/image2.png",
    gallery: ["/thumbnail/image2.png"],
    tags: ["React.js", "TypeScript", "MySQL", "Tailwind", "Git"],
    links: {
      demo: "https://mncid.com",
      github: "https://github.com/mufthiealie220/kerja-praktik.git",
    },
    role: "Fullstack Developer",
    month: "July",
    year: "2025",
  },

  {
    id: 3,
    title: "Mavitech Company Profile",
    category: "Web",
    description:
      "Built a company profile website for Mavitech, a technology rental service company offering IT equipment rental, procurement, and technical support solutions. Responsible as a Fullstack Developer handling full development lifecycle, including backend, frontend, debugging, and performance optimization.",
    image: "/thumbnail/image.png",
    gallery: ["/thumbnail/image.png"],
    tags: ["React.js", "TypeScript", "MySQL", "Tailwind", "Git"],
    links: {
      demo: "https://mavitech.id",
      github: "https://github.com/mufthiealie220/mavitech.git",
    },
    role: "Fullstack Developer",
    month: "July",
    year: "2026",
  },
];

const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof PROJECTS)[0] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Daftar filter kategori
  const filters = ["All", "Web", "Mobile", "Other"];

  // Filter projects berdasarkan kategori
  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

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

  // Handle modal open
  const openModal = (project: (typeof PROJECTS)[0]) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  // Handle modal close
  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "unset";
    setTimeout(() => {
      setSelectedProject(null);
    }, 300);
  };

  // Handle click outside modal
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isModalOpen) {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener("keydown", handleEscKey);
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isModalOpen]);

  // Navigasi slider
  const nextImage = () => {
    if (selectedProject && selectedProject.gallery) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.gallery!.length - 1 ? 0 : prev + 1,
      );
    }
  };

  const prevImage = () => {
    if (selectedProject && selectedProject.gallery) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.gallery!.length - 1 : prev - 1,
      );
    }
  };

  // Keyboard navigation untuk slider
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, selectedProject]);

  // Warna untuk tags di card
  // Warna untuk tags di card - SEMUA HITAM PUTIH
  const getTagColor = (tag: string) => {
    const colors: Record<string, string> = {
      "React.js": "bg-black text-white",
      "Next.js": "bg-black text-white",
      TypeScript: "bg-black text-white",
      Supabase: "bg-black text-white",
      PostgreSQL: "bg-black text-white",
      MySQL: "bg-black text-white",
      Tailwind: "bg-black text-white",
      Git: "bg-black text-white",
      WordPress: "bg-black text-white",
      Figma: "bg-black text-white",
      Laravel: "bg-black text-white",
      "React Native": "bg-black text-white",
      Firebase: "bg-black text-white",
      Storybook: "bg-black text-white",
      React: "bg-black text-white",
      PHP: "bg-black text-white",
    };
    return colors[tag] || "bg-gray-200 text-gray-700";
  };

  // Ikon untuk tags
  const getTagIcon = (tag: string) => {
    if (tag === "Figma") return <FaFigma className="w-3 h-3" />;
    if (tag === "WordPress") return <Globe className="w-3 h-3" />;
    return null;
  };

  // Mendapatkan warna badge kategori
  const getCategoryBadgeColor = (category: string) => {
    const colors: Record<string, string> = {
      Web: "bg-blue-500/90 text-white",
      Mobile: "bg-green-500/90 text-white",
      Other: "bg-purple-500/90 text-white",
    };
    return colors[category] || "bg-gray-500/90 text-white";
  };

  // Fungsi untuk mengecek apakah link valid
  const isValidLink = (url: string | boolean | null | undefined): boolean => {
    if (typeof url === "boolean") {
      return url === true;
    }
    if (typeof url === "string") {
      return url !== "#" && url.trim() !== "";
    }
    return false;
  };

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-8 py-12 sm:py-16 md:py-20"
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
              Projects
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
              Featured{" "}
              <span className="relative">
                Projects
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-black/20 to-transparent rounded-full"></span>
              </span>
            </h2>
            <p className="text-black/60 mt-4 max-w-2xl mx-auto">
              A selection of my latest work and projects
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
                  const colorClass = FILTER_COLORS[filter] || FILTER_COLORS.All;
                  const icon = FILTER_ICONS[filter];

                  return (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`
                        shrink-0 lg:shrink
                        relative px-5 py-2 rounded-full text-sm font-semibold tracking-wide
                        transition-all duration-300 ease-out
                        flex items-center gap-2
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
                      {icon}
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

          {/* Project Cards Grid */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ease-out ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="group bg-white/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                style={{
                  transitionDelay: showContent
                    ? `${index * 150 + 300}ms`
                    : "0ms",
                }}
              >
                {/* Image Container */}
                <div className="relative w-full h-48 bg-gradient-to-br from-black/5 to-black/10 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-3 py-1 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-md border border-white/20 ${getCategoryBadgeColor(project.category)}`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center">
                      <ExternalLink className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-sm font-medium">View Details</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-black mb-1 group-hover:text-black/70 transition-colors">
                    {project.title}
                  </h3>

                  {/* Role + Year */}
                  <div className="flex items-center gap-3 text-xs text-black/50 mb-4">
                    {project.role && (
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {project.role}
                      </span>
                    )}

                    {project.year && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {project.year} {project.month && `(${project.month})`}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-black/60 line-clamp-2 mb-5">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-black/5 text-black/70 border border-black/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center text-black/50 py-12">
              <Sparkles className="w-8 h-8 mx-auto mb-3 text-black/30" />
              <p className="text-black/60">
                No projects found in{" "}
                <span className="font-semibold text-black/70">
                  {activeFilter}
                </span>{" "}
                category
              </p>
              <button
                onClick={() => setActiveFilter("All")}
                className="mt-2 text-sm text-black/60 hover:text-black underline underline-offset-2 transition-colors"
              >
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            ref={modalRef}
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom-4 duration-300"
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-md"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-black/60" />
            </button>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              {/* Image Gallery Section */}
              <div className="mb-6">
                {/* Main Image */}
                <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden bg-black/5">
                  <Image
                    src={
                      selectedProject.gallery?.[currentImageIndex] ||
                      selectedProject.image
                    }
                    alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                    fill
                    className="object-cover"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-md border border-white/20 ${getCategoryBadgeColor(selectedProject.category)}`}
                    >
                      {selectedProject.category}
                    </span>
                  </div>

                  {/* Image Counter */}
                  {selectedProject.gallery &&
                    selectedProject.gallery.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                        {currentImageIndex + 1} /{" "}
                        {selectedProject.gallery.length}
                      </div>
                    )}

                  {/* Navigation Buttons */}
                  {selectedProject.gallery &&
                    selectedProject.gallery.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-md"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-5 h-5 text-black/60" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-md"
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-5 h-5 text-black/60" />
                        </button>
                      </>
                    )}
                </div>
              </div>

              {/* Title & Meta Info */}
              <div className="mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-black mb-2">
                  {selectedProject.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-black/50">
                  {selectedProject.role && (
                    <span className="flex items-center gap-1.5">
                      <User className="w-4 h-4" />
                      {selectedProject.role}
                    </span>
                  )}
                  {selectedProject.year && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {selectedProject.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Full Description - menggunakan description */}
              <div className="mb-6">
                <p className="text-black/70 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-black/80 uppercase tracking-wider mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tech) => (
                    <span
                      key={tech}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-full ${getTagColor(tech)}`}
                    >
                      {getTagIcon(tech)}
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-black/5">
                {isValidLink(selectedProject.links.demo) && (
                  <a
                    href={
                      typeof selectedProject.links.demo === "string"
                        ? selectedProject.links.demo
                        : "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-full hover:bg-black/80 transition-colors text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}

                {isValidLink(selectedProject.links.github) && (
                  <a
                    href={
                      typeof selectedProject.links.github === "string"
                        ? selectedProject.links.github
                        : "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-black rounded-full hover:bg-gray-200 transition-colors text-sm font-medium"
                  >
                    <FaGithub className="w-4 h-4" />
                    Source Code
                  </a>
                )}

                {!isValidLink(selectedProject.links.demo) &&
                  !isValidLink(selectedProject.links.github) && (
                    <p className="text-sm text-black/40 italic">
                      No external links available for this project
                    </p>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
