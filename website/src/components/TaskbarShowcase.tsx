import React from 'react';
import { ShieldCheck, RotateCcw, Zap, Layers } from 'lucide-react';

export const TaskbarShowcase: React.FC = () => {
  const materials = [
    { name: 'Transparent', desc: 'Clear floating dock' },
    { name: 'Glass', desc: 'Mica specular sheen' },
    { name: 'Translucent', desc: 'Frosted acrylic blend' },
    { name: 'Opaque', desc: 'Solid dark slate' },
  ];

  return (
    <section id="taskbar" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-caption font-mono uppercase tracking-widest text-primary mb-3 inline-block">
          Desktop Integration
        </span>
        <h2 className="font-display font-extrabold text-headline-lg tracking-tight text-secondary mb-4">
          Interactive Modern Taskbar.
        </h2>
        <p className="text-body-md text-tertiary">
          A floating glass dock with Start orb animations, native Wi-Fi & Quick Settings flyouts, and four switchable surface materials. Zero registry tampering.
        </p>
      </div>

      {/* Taskbar Screenshot Display */}
      <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-10 mb-10">
        <div className="p-3 sm:p-6 rounded-2xl bg-black border border-white/10 shadow-halo-pink flex flex-col items-center">
          <img
            src="/images/taskbar-dock.png"
            alt="Winland Modern Taskbar Dock"
            className="w-full max-w-4xl h-auto rounded-xl"
          />
          <div className="mt-3 text-caption font-mono text-tertiary/70 text-center">
            Actual capture: Winland Glass Taskbar with Start Orb, System Tray, and Running App Indicators
          </div>
        </div>

        {/* 4 Real Taskbar Material Presets */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {materials.map((m) => (
            <div
              key={m.name}
              className="px-4 py-3 rounded-2xl bg-surface-2 border border-border-subtle flex items-center gap-2.5"
            >
              <Layers className="w-4 h-4 text-primary shrink-0" />
              <div>
                <div className="text-xs font-bold text-secondary">{m.name}</div>
                <div className="text-[11px] text-tertiary">{m.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="liquid-glass-card border border-border-subtle rounded-2xl p-6">
          <div className="w-10 h-10 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-base text-secondary mb-2">Zero Registry Modifications</h4>
          <p className="text-body-sm text-tertiary leading-relaxed">
            Hides the native Windows taskbar cleanly using standard Win32 window-state calls (<code className="text-primary font-mono text-xs">SW_HIDE</code>). Never patches DLLs or alters Explorer registry hives.
          </p>
        </div>

        <div className="liquid-glass-card border border-border-subtle rounded-2xl p-6">
          <div className="w-10 h-10 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-4">
            <RotateCcw className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-base text-secondary mb-2">Instant Fail-Safe Restoration</h4>
          <p className="text-body-sm text-tertiary leading-relaxed">
            Backed by a standalone guardian script: if Winland closes, exits, or is toggled off, your original Windows taskbar instantly restores with pinned apps and system tray icons intact.
          </p>
        </div>

        <div className="liquid-glass-card border border-border-subtle rounded-2xl p-6">
          <div className="w-10 h-10 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-4">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-base text-secondary mb-2">Auto-Yield Gaming Mode</h4>
          <p className="text-body-sm text-tertiary leading-relaxed">
            Detects full-screen 3D games and maximized windows automatically, sliding the dock away to leave 100% of your display unobstructed.
          </p>
        </div>
      </div>
    </section>
  );
};
