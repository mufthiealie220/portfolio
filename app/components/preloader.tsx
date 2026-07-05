"use client";

import { useEffect, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
  const timer = setTimeout(() => {
    setIsClosing(true);

    setTimeout(() => {
      window.dispatchEvent(new Event("preloader-finished"));
      setIsVisible(false);
    }, 500);
  }, 2500);

  return () => clearTimeout(timer);
}, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-white transition-all duration-500 ${
        isClosing
          ? "opacity-0 scale-110 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      <div className="w-[50vw] h-[50vh] max-w-[400px] max-h-[400px]">
        <DotLottieReact
          src="/astronot.json"
          autoplay
          loop
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
