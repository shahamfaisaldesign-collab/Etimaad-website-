'use client';

import React, { useState, useEffect } from 'react';

export default function VideoHero() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setScrollProgress(Math.min(scrolled / 1000, 1));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-animation.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content Overlay */}
      <div className="relative w-full h-full flex flex-col items-center justify-center px-6 text-center">
        {/* Main Headline */}
        <div
          className="transition-all duration-500"
          style={{
            opacity: Math.max(1 - scrollProgress * 2, 0),
            transform: `translateY(${scrollProgress * 20}px)`,
          }}
        >
          <h1 className="text-5xl sm:text-7xl font-light tracking-tight text-white mb-6">
            Money moves fast.
          </h1>
          <p className="text-xl sm:text-2xl font-light text-blue-200 mb-8">
            Trust needs to move faster.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center pointer-events-none">
        <div className="text-xs text-white/60 animate-pulse">
          Scroll to explore →
        </div>
      </div>

      {/* Hidden scroll anchor spacer */}
      <div className="h-screen flex items-center justify-center bg-slate-950 opacity-0 pointer-events-none" />
    </div>
  );
}
