import React from 'react';
import { Cloud, Cpu, Clock, Gamepad2 } from 'lucide-react';

export const WidgetsShowcase: React.FC = () => {
  return (
    <section id="widgets" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-caption font-mono uppercase tracking-widest text-primary mb-3 inline-block">
          Desktop Canvas
        </span>
        <h2 className="font-display font-extrabold text-headline-lg tracking-tight text-secondary mb-4">
          Widgets that live on your glass.
        </h2>
        <p className="text-body-md text-tertiary">
          Draggable, modular, and native. Pull live weather, system stats, typography clocks, or zero-hook gaming telemetry onto your desktop.
        </p>
      </div>

      <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left: Pristine Close-Up Screenshot of Both Widgets */}
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
            <div className="relative p-3 rounded-2xl bg-black border border-white/10 shadow-halo-pink">
              <img
                src="/images/desktop-widgets.jpg"
                alt="Winland Weather and Hardware Widgets"
                className="w-full max-w-md h-auto rounded-xl"
              />
            </div>
            <div className="mt-3 text-caption font-mono text-tertiary/70 text-center">
              Actual capture: Live Weather & Hardware Telemetry Widgets
            </div>
          </div>

          {/* Right: Technical Details */}
          <div className="w-full lg:w-1/2 flex flex-col gap-5">
            {/* Weather */}
            <div className="p-4 rounded-2xl bg-surface-2 border border-border-subtle">
              <div className="flex items-center gap-2.5 mb-2">
                <Cloud className="w-4 h-4 text-primary" />
                <h4 className="font-bold text-base text-secondary">Live Weather Widget</h4>
                <span className="text-caption font-mono text-tertiary/70 ml-auto">OPEN-METEO</span>
              </div>
              <p className="text-body-sm text-tertiary leading-relaxed">
                Real-time temperature, conditions, high/low ranges, and live weather visuals on a frosted glass surface.
              </p>
            </div>

            {/* Hardware Telemetry */}
            <div className="p-4 rounded-2xl bg-surface-2 border border-border-subtle">
              <div className="flex items-center gap-2.5 mb-2">
                <Cpu className="w-4 h-4 text-primary" />
                <h4 className="font-bold text-base text-secondary">Hardware Monitor & Throughput</h4>
                <span className="text-caption font-mono text-emerald-400 ml-auto">Off-UI Polling</span>
              </div>
              <p className="text-body-sm text-tertiary leading-relaxed">
                Tracks live CPU utilization, memory allocation, network throughput (Mb/s), and battery percentage with WMI/COM polling offloaded from the UI thread.
              </p>
            </div>

            {/* Clock & Gaming Telemetry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-surface-2 border border-border-subtle">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-sm text-secondary">Typography Day Clock</h4>
                </div>
                <p className="text-caption text-tertiary leading-relaxed">
                  Customizable day, date, and time typography with color wheel presets.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-2 border border-border-subtle">
                <div className="flex items-center gap-2 mb-2">
                  <Gamepad2 className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-sm text-secondary">Zero-Hook Gaming Strip</h4>
                </div>
                <p className="text-caption text-tertiary leading-relaxed">
                  Alt+R, Alt+F9, and Alt+Z safe telemetry strip that yields background work during fullscreen games.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
