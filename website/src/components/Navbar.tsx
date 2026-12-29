import React, { useState, useEffect, useRef } from 'react';
import { Download, Menu, X, Palette, Check } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { WINLAND_THEMES, WinlandThemeId } from '../theme';
import { useGitHubStars } from '../hooks/useGitHubStars';

interface NavbarProps {
  onOpenDownload: () => void;
  activeThemeId: WinlandThemeId;
  onSelectTheme: (id: WinlandThemeId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDownload,
  activeThemeId,
  onSelectTheme,
}) => {
  const stars = useGitHubStars();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const themeTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const activeTheme = WINLAND_THEMES.find((t) => t.id === activeThemeId) || WINLAND_THEMES[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const active = document.activeElement;
        if (popoverRef.current?.contains(active)) {
          setThemeOpen(false);
          themeTriggerRef.current?.focus();
        } else {
          setThemeOpen(false);
        }
        if (mobileDrawerRef.current?.contains(active)) {
          setMobileMenuOpen(false);
          mobileTriggerRef.current?.focus();
        } else {
          setMobileMenuOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-4 z-40 w-full max-w-6xl mx-auto px-4">
      <nav className="liquid-glass-pill border border-border-strong rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between transition-all">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-6 h-3 rounded-full bg-primary shadow-halo-pink inline-block transition-transform group-hover:scale-105" />
          <span className="font-display font-bold text-lg tracking-tight text-secondary">
            Winland
          </span>
        </a>

        {/* Desktop Anchor Links */}
        <div className="hidden lg:flex items-center gap-6 text-label-md text-tertiary">
          <a href="#island" className="hover:text-secondary transition-colors">Island</a>
          <a href="#huds" className="hover:text-secondary transition-colors">HUDs & Pets</a>
          <a href="#widgets" className="hover:text-secondary transition-colors">Widgets</a>
          <a href="#taskbar" className="hover:text-secondary transition-colors">Taskbar</a>
          <a href="#performance" className="hover:text-secondary transition-colors">Architecture</a>
          <a href="#faq" className="hover:text-secondary transition-colors">FAQ</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Live Surface Theme Selector */}
          <div className="relative" ref={popoverRef}>
            <button
              ref={themeTriggerRef}
              type="button"
              onClick={() => setThemeOpen(!themeOpen)}
              aria-expanded={themeOpen}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-2 border border-border-subtle hover:border-border-strong text-secondary text-label-sm font-medium transition-all cursor-pointer"
              title="Switch Winland surface theme"
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/40"
                style={{ backgroundColor: activeTheme.swatch }}
              />
              <span className="hidden sm:inline">{activeTheme.label}</span>
              <Palette className="w-3.5 h-3.5 text-tertiary sm:hidden" />
            </button>

            {themeOpen && (
              <div className="absolute right-0 mt-2.5 w-64 liquid-glass-card border border-border-strong rounded-2xl p-2 shadow-2xl z-50">
                <div className="px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-tertiary">
                  Surface Theme
                </div>
                <div className="flex flex-col gap-1">
                  {WINLAND_THEMES.map((preset) => {
                    const selected = preset.id === activeThemeId;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => {
                          onSelectTheme(preset.id);
                          setThemeOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-primary-20 text-secondary border border-primary/30'
                            : 'hover:bg-white/5 text-tertiary hover:text-secondary border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/30"
                            style={{ backgroundColor: preset.swatch }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-secondary truncate">
                              {preset.label}
                            </div>
                            <div className="text-[10px] text-tertiary truncate">
                              {preset.description}
                            </div>
                          </div>
                        </div>
                        {selected && <Check className="w-3.5 h-3.5 text-primary shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* GitHub Star Button */}
          <a
            href="https://github.com/jeetron1x/Winland"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-2 border border-border-subtle hover:border-border-strong text-secondary text-label-sm font-semibold transition-all hover:-translate-y-0.5"
            title="Star Winland on GitHub"
          >
            <GithubIcon className="w-4 h-4 text-tertiary" />
            <span>Star</span>
            <span className="px-1.5 py-0.5 rounded-full bg-white/10 text-primary font-mono text-[11px]">
              ★ {stars}
            </span>
          </a>

          {/* Download Installer Button */}
          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-black hover:bg-white text-label-sm font-bold shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>

          {/* Mobile hamburger */}
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-1.5 text-tertiary hover:text-secondary rounded-lg cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          ref={mobileDrawerRef}
          className="lg:hidden mt-2 liquid-glass-card border border-border-strong rounded-2xl p-4 flex flex-col gap-2.5 shadow-2xl"
        >
          <a
            href="#island"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-tertiary hover:text-secondary text-label-md rounded-lg"
          >
            Island
          </a>
          <a
            href="#huds"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-tertiary hover:text-secondary text-label-md rounded-lg"
          >
            HUDs & Pets
          </a>
          <a
            href="#widgets"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-tertiary hover:text-secondary text-label-md rounded-lg"
          >
            Widgets
          </a>
          <a
            href="#taskbar"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-tertiary hover:text-secondary text-label-md rounded-lg"
          >
            Taskbar
          </a>
          <a
            href="#performance"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-tertiary hover:text-secondary text-label-md rounded-lg"
          >
            Architecture
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-tertiary hover:text-secondary text-label-md rounded-lg"
          >
            FAQ
          </a>
          <a
            href="https://github.com/jeetron1x/Winland"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 text-secondary bg-surface-2 rounded-lg text-label-md"
          >
            <span className="flex items-center gap-2">
              <GithubIcon className="w-4 h-4" />
              <span>Star on GitHub</span>
            </span>
            <span className="text-primary font-mono text-caption">★ {stars}</span>
          </a>
        </div>
      )}
    </header>
  );
};
