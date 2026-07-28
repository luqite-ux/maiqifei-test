'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { COMPANY_WHATSAPP_LINK } from '@/lib/constants';

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handleScroll = () => {
      const scrolled = window.scrollY;
      el.style.transform = `translateY(${scrolled * 0.22}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-[#faf7f2]"
      aria-label="Hero — Build Your Signature Fragrance"
    >
      {/* Parallax background */}
      <div
        ref={heroRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        {/* Warm ivory gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#faf7f2] via-[#f2ede4] to-[#e8dfd0]" />
        {/* Gold light bloom — top right */}
        <div
          className="absolute -top-20 right-0 w-[60vw] h-[70vh] rounded-full opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at top right, #d4af7130 0%, #b8975a18 45%, transparent 75%)',
          }}
        />
        {/* Soft shadow bloom — bottom left */}
        <div
          className="absolute bottom-0 left-0 w-[50vw] h-[50vh] opacity-20"
          style={{
            background:
              'radial-gradient(ellipse at bottom left, #1a120812 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Fine grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(#1a1208 1px, transparent 1px), linear-gradient(to right, #1a1208 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-[#b8975a]" aria-hidden="true" />
              <span className="eyebrow">Private Label Perfume · OEM / ODM</span>
            </div>

            <h1 className="font-serif text-[clamp(2.8rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight text-[#1a1208] mb-6 text-balance">
              Build Your<br />
              <em className="text-[#b8975a] not-italic" style={{ fontStyle: 'italic' }}>Signature</em>{' '}
              Fragrance
            </h1>

            <p className="font-sans text-base leading-relaxed text-[#2d2010]/70 max-w-lg mb-10">
              From initial scent direction to final packaged product — EVA&apos;S TEMPT combines an established perfume collection with end-to-end supply-chain services. Create the fragrance your brand deserves.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/products" className="btn-gold">
                Explore Perfumes
              </Link>
              <Link href="/contact" className="btn-outline-gold">
                Start Your Project
              </Link>
            </div>

            {/* Capability pills */}
            <div className="mt-12 flex flex-wrap gap-3">
              {[
                'Fragrance Development',
                'Bottle Customization',
                'Private Label',
                'Mass Production',
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#e0d5c4] bg-white/60 text-[11px] font-semibold tracking-widest uppercase text-[#8a7d6b] font-sans"
                >
                  <span className="w-1 h-1 rounded-full bg-[#b8975a]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: hero composition */}
          <div className="relative flex items-center justify-center">
            {/* Decorative circle */}
            <div
              className="absolute inset-0 m-auto rounded-full border border-[#b8975a]/15"
              style={{ width: '90%', height: '90%', maxWidth: 480, maxHeight: 480 }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 m-auto rounded-full border border-[#b8975a]/08"
              style={{ width: '110%', height: '110%', maxWidth: 560, maxHeight: 560 }}
              aria-hidden="true"
            />

            {/* Product composition */}
            <div className="relative z-10 flex flex-col items-center gap-4">
              {/* Primary bottle */}
              <div className="relative group">
                <div
                  className="w-[200px] sm:w-[260px] h-[340px] sm:h-[420px] bg-gradient-to-b from-[#e8dfd0] to-[#d4c8b0] flex items-center justify-center shadow-2xl"
                  style={{
                    boxShadow:
                      '0 30px 80px rgba(26,18,8,0.18), inset 0 1px 0 rgba(255,253,249,0.8), inset -4px 0 20px rgba(184,151,90,0.12)',
                  }}
                  role="img"
                  aria-label="EVA'S TEMPT signature perfume bottle"
                >
                  <div className="text-center">
                    <span
                      className="font-serif text-4xl text-[#b8975a] block"
                      style={{ fontStyle: 'italic' }}
                    >
                      Eva
                    </span>
                    <div className="mt-2 w-16 h-px mx-auto bg-[#b8975a]/40" />
                    <span className="mt-2 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#8a7d6b] block font-sans">
                      EVA&apos;S TEMPT
                    </span>
                  </div>
                </div>
                {/* Reflection */}
                <div
                  className="absolute inset-x-0 -bottom-3 h-6 blur-sm opacity-30"
                  style={{ background: 'linear-gradient(to bottom, #d4c8b0, transparent)' }}
                  aria-hidden="true"
                />
              </div>

              {/* Secondary accent bottles */}
              <div className="absolute -left-8 sm:-left-16 top-16 w-[80px] sm:w-[100px] h-[160px] sm:h-[200px] bg-gradient-to-b from-[#2d2010] to-[#1a1208] opacity-85 shadow-xl flex items-end pb-4 justify-center"
                aria-hidden="true">
                <span className="font-serif text-xs text-[#b8975a]" style={{ fontStyle: 'italic' }}>Noir</span>
              </div>
              <div className="absolute -right-8 sm:-right-12 top-24 w-[60px] sm:w-[80px] h-[130px] sm:h-[160px] bg-gradient-to-b from-[#e8d9b8] to-[#d4c0a0] opacity-70 shadow-lg flex items-end pb-3 justify-center"
                aria-hidden="true">
                <span className="font-serif text-[10px] text-[#8a7d6b]" style={{ fontStyle: 'italic' }}>Or</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-[#8a7d6b] font-sans">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#b8975a] to-transparent" />
        </div>
      </div>
    </section>
  );
}
