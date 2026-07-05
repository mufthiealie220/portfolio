// components/Contact.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Mail, User, MessageSquare, MapPin, Phone } from "lucide-react";

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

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

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit dengan SMTP
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setSubmitStatus("idle");
        }, 5000);
      } else {
        throw new Error(data.message || 'Failed to send email');
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setSubmitStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Unknown error occurred");
      setTimeout(() => {
        setSubmitStatus("idle");
        setErrorMessage("");
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Contact info items
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "mufthiealie01@gmail.com",
      link: "mailto:mufthiealie01@gmail.com",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Purwokerto, Indonesia",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+62 812 3456 7890",
      link: "tel:+6281234567890",
    },
  ];

  // Doodle patterns
  const doodlePatterns = ["✧", "✦", "◇", "○", "□", "△", "☆", "♢", "♤", "♡", "♧"];

  return (
    <section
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
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            Let's{" "}
            <span className="relative">
              Connect
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-black/20 to-transparent rounded-full"></span>
            </span>
          </h2>
          <p className="text-black/60 mt-4 max-w-2xl mx-auto">
            Have a project in mind? Let's work together to create something amazing.
          </p>
        </div>

        {/* Main Content */}
        <div
          className={`grid lg:grid-cols-5 gap-8 transition-all duration-700 ease-out ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
        >
          {/* Left - Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white/20 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-lg border border-white/30">
              <h3 className="text-xl font-bold text-black mb-6">
                Contact Information
              </h3>
              <p className="text-black/60 text-sm mb-6">
                Feel free to reach out through any of these channels. I'll get back to you as soon as possible.
              </p>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-4 p-4 rounded-xl bg-black/5 border border-black/5 transition-all duration-300 hover:bg-black/10 ${
                      showContent
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-full opacity-0"
                    }`}
                    style={{
                      transitionDelay: showContent ? `${index * 150 + 200}ms` : "0ms",
                    }}
                  >
                    <div className="p-2 bg-black/10 rounded-lg text-black/40">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-black/40 font-medium">
                        {item.label}
                      </p>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-sm font-medium text-black/80 hover:text-black transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-black/80">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-black/5 flex justify-center gap-2 text-black/20">
                <span className="text-xs animate-float-slow">{doodlePatterns[7]}</span>
                <span className="text-xs animate-float-medium">{doodlePatterns[8]}</span>
                <span className="text-xs animate-float-fast">{doodlePatterns[9]}</span>
                <span className="text-xs animate-float-slow">{doodlePatterns[10]}</span>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white/20 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-lg border border-white/30">
              <h3 className="text-xl font-bold text-black mb-2">
                Send a Message
              </h3>
              <p className="text-black/60 text-sm mb-6">
                I'm always open to new opportunities and collaborations.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Name Field */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30 group-focus-within:text-black/50 transition-colors">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full pl-11 pr-4 py-3 bg-black/5 border border-black/10 rounded-xl text-black placeholder:text-black/30 focus:outline-none focus:border-black/30 focus:bg-black/10 transition-all duration-300"
                  />
                </div>

                {/* Email Field */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30 group-focus-within:text-black/50 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your Email"
                    className="w-full pl-11 pr-4 py-3 bg-black/5 border border-black/10 rounded-xl text-black placeholder:text-black/30 focus:outline-none focus:border-black/30 focus:bg-black/10 transition-all duration-300"
                  />
                </div>

                {/* Message Field */}
                <div className="relative group">
                  <div className="absolute left-4 top-4 text-black/30 group-focus-within:text-black/50 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Your Message"
                    className="w-full pl-11 pr-4 py-3 bg-black/5 border border-black/10 rounded-xl text-black placeholder:text-black/30 focus:outline-none focus:border-black/30 focus:bg-black/10 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`
                    group relative w-full py-3 px-6 rounded-xl font-semibold text-white
                    transition-all duration-300 overflow-hidden
                    ${isSubmitting 
                      ? 'bg-black/40 cursor-not-allowed' 
                      : 'bg-black hover:bg-black/80 hover:scale-[1.02] active:scale-95'
                    }
                  `}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </button>

                {/* Success/Error Message */}
                {submitStatus === "success" && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-600 text-sm animate-fade-in">
                    ✨ Message sent successfully! I'll get back to you soon.
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 text-sm animate-fade-in">
                    ⚠️ {errorMessage || "Oops! Something went wrong. Please try again or email me directly."}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(10deg); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(-8deg); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(15deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 3s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 2.5s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Contact;