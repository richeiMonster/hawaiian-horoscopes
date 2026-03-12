import React from 'react';
import { Bodoni_Moda } from 'next/font/google';

// Initialize the Bodoni Moda font
const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic']
});

export default function Page() {
  return (
    <div className="bg-[url('/hero-bg.jpg')] bg-cover bg-center text-[#F8F9FA] antialiased overflow-x-hidden selection:bg-white/20 min-h-screen flex flex-col">
      {/* MainHeader */}
      <header className="w-full px-6 py-8 md:px-12 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent backdrop-blur-[2px]">
        {/* Brand Logo */}
        <div className={`text-xl tracking-[0.2em] uppercase ${bodoni.className}`} data-purpose="branding">
          Hawaiian Horoscopes
        </div>
        {/* Minimalist Navigation */}
        <nav className="hidden md:flex space-x-12 text-[11px] uppercase tracking-[0.3em] font-light opacity-80" data-purpose="main-navigation">
          <a className="hover:opacity-100 transition-opacity" href="#">Readings</a>
          <a className="hover:opacity-100 transition-opacity" href="#">The Moon</a>
          <a className="hover:opacity-100 transition-opacity" href="#">Lineage</a>
          <a className="hover:opacity-100 transition-opacity" href="#">Journal</a>
        </nav>
        {/* Mobile Menu Toggle (Simplified) */}
        <div className="md:hidden">
          <button aria-label="Menu" className="p-2">
            <div className="w-6 h-[1px] bg-[#F8F9FA] mb-2"></div>
            <div className="w-6 h-[1px] bg-[#F8F9FA]"></div>
          </button>
        </div>
      </header>

      {/* HeroSection */}
      <main className="flex-grow flex flex-col justify-center items-center text-center px-4 md:px-0 py-12">
        {/* Hero Content Container */}
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center gap-8 animate-fade-in" data-purpose="hero-content">
          {/* Ornamental Element */}
          <div className="flex justify-center items-center opacity-40">
            <div className="h-[1px] w-12 bg-[#F8F9FA] mx-4"></div>
            <div className="w-2 h-2 border border-[#F8F9FA] rotate-45"></div>
            <div className="h-[1px] w-12 bg-[#F8F9FA] mx-4"></div>
          </div>

          {/* Headline */}
          <h1 className={`text-5xl md:text-8xl glow-text leading-tight md:leading-tight ${bodoni.className}`} data-purpose="primary-headline">
            Discover Your<br />
            <span className="italic">Soul's Purpose</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-sm md:text-lg tracking-[0.15em] font-light opacity-70 max-w-xl mx-auto leading-relaxed" data-purpose="sub-headline">
            Shamanic Astrology &amp; The Kaulana Mahina. <br className="hidden md:block" />
            Alignment with the sacred rhythms of the Big Island.
          </p>

          {/* Primary CTA */}
          <div data-purpose="call-to-action">
            <a className="inline-block px-12 py-5 bg-[#F8F9FA] text-[#050505] text-xs uppercase tracking-[0.4em] font-bold hover:bg-white hover:scale-105 transition-all duration-300 rounded-sm shadow-[0_0_30px_rgba(255,255,255,0.1)]" href="#start">
              Start Here
            </a>
          </div>
        </div>
      </main>

      {/* Decorative Scroll Indicator & Footer */}
      <div className="flex flex-col items-center pb-6 opacity-40 gap-6">
        <div className="flex flex-col items-center" data-purpose="scroll-indicator">
          <span className="text-[9px] uppercase tracking-[0.4em] mb-4">Explore</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#F8F9FA] to-transparent"></div>
        </div>
        <footer className="text-center pointer-events-none">
          <p className="text-[10px] uppercase tracking-[0.5em] font-light">
            Ancient Wisdom • Modern Spirit
          </p>
        </footer>
      </div>
    </div>
  );
}