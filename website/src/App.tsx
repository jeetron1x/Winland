import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { DEFAULT_THEME_ID, WINLAND_THEMES, WinlandThemeId } from './theme';
import { ParticleCloak } from './components/ParticleCloak';
import { TopBanner } from './components/TopBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IslandShowcase } from './components/IslandShowcase';
import { V11Showcase } from './components/V11Showcase';
import { WidgetsShowcase } from './components/WidgetsShowcase';
import { TaskbarShowcase } from './components/TaskbarShowcase';
import { PerformanceGrid } from './components/PerformanceGrid';
import { FaqAccordion } from './components/FaqAccordion';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = backgroundRef.current;
    if (!node) return;
    node.inert = isDownloadOpen;
  }, [isDownloadOpen]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis || !isDownloadOpen) return;

    const wasStopped = lenis.isStopped;
    lenis.stop();
    return () => {
      if (!wasStopped && lenisRef.current === lenis) {
        lenis.start();
      }
    };
  }, [isDownloadOpen]);
  const [activeThemeId, setActiveThemeId] = useState<WinlandThemeId>(() => {
    try {
      const saved = localStorage.getItem('winland_theme') as WinlandThemeId | null;
      if (saved && WINLAND_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access failures
    }
    return DEFAULT_THEME_ID;
  });

  const activeTheme =
    WINLAND_THEMES.find((t) => t.id === activeThemeId) || WINLAND_THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(activeTheme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    try {
      localStorage.setItem('winland_theme', activeTheme.id);
    } catch {
      // Ignore storage write failures
    }
  }, [activeTheme]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenisRef.current = null;
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-neutral text-secondary font-sans selection:bg-primary-20 selection:text-primary-80 flex flex-col relative overflow-x-hidden">
      <div ref={backgroundRef} className="flex flex-col flex-1 relative">
      {/* Ambient Liquid Glass Atmosphere */}
      <div className="theme-atmosphere" aria-hidden="true" />

      {/* Interactive Particle Cloak Fullscreen Background */}
      <ParticleCloak particleRgb={activeTheme.particleRgb} />

      {/* Subtle Noise Texture */}
      <div className="noise-overlay" />

      {/* 0. Top Announcement Banner */}
      <TopBanner onOpenDownload={() => setIsDownloadOpen(true)} />

      {/* 1. Glass Navbar with Live Surface Theme Switcher */}
      <Navbar
        onOpenDownload={() => setIsDownloadOpen(true)}
        activeThemeId={activeThemeId}
        onSelectTheme={setActiveThemeId}
      />

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        {/* 2. Hero with Real Desktop & Interactive Theme Selector */}
        <Hero
          onOpenDownload={() => setIsDownloadOpen(true)}
          activeThemeId={activeThemeId}
          onSelectTheme={setActiveThemeId}
        />

        {/* 3. Dynamic Island Showcase & Surface Presets */}
        <IslandShowcase />

        {/* 4. New in v1.1.0: Live Hardware HUDs, Companion Pets & Modules */}
        <V11Showcase />

        {/* 5. Desktop Widgets Showcase */}
        <WidgetsShowcase />

        {/* 6. Modern Taskbar Showcase */}
        <TaskbarShowcase />

        {/* 7. Architecture & Performance Specs */}
        <PerformanceGrid />

        {/* 8. Common FAQs */}
        <FaqAccordion />

        {/* 9. Conversion CTAs */}
        <FinalCta onOpenDownload={() => setIsDownloadOpen(true)} />
      </main>

      {/* 10. Minimalist Footer */}
      <Footer />
      </div>

      {/* 11. Direct Download Modal */}
      <DownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />
    </div>
  );
};
