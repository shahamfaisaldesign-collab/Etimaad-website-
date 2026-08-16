'use client';

import React from 'react';

export default function ProductAssemblyVideo() {
  return (
    <section className="relative w-full bg-slate-950 overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-auto block"
      >
        <source src="/product-assembly.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
