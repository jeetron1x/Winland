import React from 'react';
import { Music, Bell, Layers, Sparkles } from 'lucide-react';

const SURFACE_PRESETS = [
  'Liquid glass',
  'Frosted glass',
  'Clear glass',
  'Pure glass',
  'Full glass',
  'Smoke glass',
  'Ice glass',
  'Rose glass',
  'Album cover',
  'Pure black',
];

export const IslandShowcase: React.FC = () => {
  return (
    <section id="island" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-caption font-mono uppercase tracking-widest text-primary mb-3 inline-block">
          Dynamic Island · Glassmorphism
        </span>
        <h2 className="font-display font-extrabold text-headline-lg tracking-tight text-secondary mb-4">
          Hang it from the top edge.
        </h2>
        <p className="text-body-md text-tertiary">
          Your music, synced lyrics, clipboard, shelf, and hardware alerts in a self-contained Liquid Glass capsule that adapts to your desktop without blocking underlying apps or games.
        </p>
      </div>

      {/* Main Expanded Island Showcase */}
      <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-10 mb-10">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left: Pristine Screenshot of Expanded Island */}
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
            <div className="relative p-2 sm:p-4 rounded-2xl bg-black border border-white/10 shadow-halo-pink">
              <img
                src="/images/expanded-island-music.png"
                alt="Winland Expanded Media Island"
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="mt-3 text-caption font-mono text-tertiary/70 text-center">
              Actual capture: The Weeknd · "Cry For Me" (Hurry Up Tomorrow)
            </div>
          </div>

          {/* Right: Feature Breakdown */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-20 border border-primary/25 text-primary text-caption font-semibold mb-3">
                <Music className="w-3.5 h-3.5" />
                <span>Audio Engine, Lyrics & Visualizers</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-secondary mb-2">
                Real-Time WASAPI Spectrum & Synced Lyrics
              </h3>
              <p className="text-body-sm text-tertiary leading-relaxed">
                Connects directly to Windows SMTC for Spotify, Apple Music, YouTube Music, Chrome, Edge, and Lyriic with live LRCLIB synced lyrics. Decodes WebP/AVIF/PNG/JPEG artwork and runs 12-hue-bucket palette extraction to adapt surfaces, comet/wave/glass scrubbers, and toggleable beat-synced underglow.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border-subtle">
              <div>
                <h4 className="font-bold text-sm text-secondary mb-1">4 Visualizer Modes</h4>
                <p className="text-caption text-tertiary">
                  Switch between 64-band WASAPI Spectrum, Orb, Dot Matrix, or Pixel equalizers synced to system audio.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-sm text-secondary mb-1">Interactive Pill Toolbar</h4>
                <p className="text-caption text-tertiary">
                  Minimal monochrome chrome for Pin, Companion Pet, Notifications, Clipboard, Notes, File Shelf, Web Drawer, and Quick Controls.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glassmorphic Surface Presets Strip */}
      <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-caption font-mono uppercase tracking-wider text-primary mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>Self-Contained Specular Glass</span>
            </div>
            <h3 className="font-display font-bold text-xl text-secondary">
              Ten native surface presets — zero DWM Acrylic blocking.
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-2 border border-border-subtle text-caption text-tertiary font-mono self-start md:self-auto">
            <Sparkles className="w-3 h-3 text-primary" />
            <span>Isolated Alert Theming</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {SURFACE_PRESETS.map((name) => (
            <span
              key={name}
              className="px-3.5 py-1.5 rounded-full bg-surface-2 border border-border-subtle text-xs font-medium text-secondary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Secondary Notification Showcase */}
      <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-10">
          {/* Right: Pristine Snipping Tool Pill Screenshot */}
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
            <div className="relative p-2 sm:p-4 rounded-full bg-black border border-white/10 shadow-halo-pink">
              <img
                src="/images/snipping-tool-island.png"
                alt="Winland Snipping Tool Notification"
                className="w-full max-w-md h-auto rounded-full"
              />
            </div>
            <div className="mt-3 text-caption font-mono text-tertiary/70 text-center">
              Actual capture: Snipping Tool Screenshot Notification HUD
            </div>
          </div>

          {/* Left: Feature Breakdown */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border-subtle text-secondary text-caption font-semibold self-start">
              <Bell className="w-3.5 h-3.5 text-primary" />
              <span>Passive Notification & Hardware HUDs</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-secondary">
              Alerts that respect your theme and flow.
            </h3>
            <p className="text-body-sm text-tertiary leading-relaxed">
              When Snipping Tool captures a screenshot, a download completes, a charger is plugged in, or Bluetooth connects, the island pulses smoothly at the top edge. Non-music alerts strictly keep your chosen Winland surface theme so album cover tints never bleed into system notifications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
