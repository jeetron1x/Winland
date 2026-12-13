import React from 'react';
import { Cpu, Zap, Lock, Shield, Gamepad2, Layers } from 'lucide-react';

export const PerformanceGrid: React.FC = () => {
  const specs = [
    {
      icon: <Layers className="w-5 h-5 text-primary" />,
      title: 'Self-Contained Specular Glass',
      desc: 'Glassmorphism rendered with pure XAML refraction gradients over transparent composition — never locking desktop DWM Acrylic behind games or apps.'
    },
    {
      icon: <Cpu className="w-5 h-5 text-primary" />,
      title: 'Off-UI-Thread & WASAPI Engine',
      desc: 'WMI, COM, and registry polling run asynchronously off the UI thread with cached Win32 hit bounds and a native 64-band WASAPI audio loopback.'
    },
    {
      icon: <Gamepad2 className="w-5 h-5 text-primary" />,
      title: 'Zero-Hook Gaming Safety',
      desc: 'Uses zero global keyboard hooks (Alt+R, Alt+F9, Alt+Z safe) and automatically pauses idle background loops when fullscreen games launch.'
    },
    {
      icon: <Lock className="w-5 h-5 text-primary" />,
      title: 'Local-First & Private',
      desc: 'Zero analytics or telemetry. Transient memory clipboard history, local LAN phone QR file sharing, and on-device audio processing stay on your network.'
    },
    {
      icon: <Shield className="w-5 h-5 text-primary" />,
      title: 'Authenticode Certified',
      desc: 'Compiled with ReadyToRun native code, debug symbols stripped, and digitally signed by Jeetron1x with SHA-256 & RFC3161 DigiCert timestamping.'
    },
    {
      icon: <Zap className="w-5 h-5 text-primary" />,
      title: 'Damped Spring & Clean Setup',
      desc: 'Smooth damped spring tab transitions without GDI flicker. One-click installer with Start Menu shortcuts and full Windows Settings uninstall.'
    }
  ];

  return (
    <section id="performance" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-caption font-mono uppercase tracking-widest text-primary mb-3 inline-block">
          System Architecture
        </span>
        <h2 className="font-display font-extrabold text-headline-lg tracking-tight text-secondary mb-4">
          Engineered for native speed.
        </h2>
        <p className="text-body-md text-tertiary">
          No Electron bloat. Built natively for Windows 10 and 11 with WinUI 3, Win2D, and DirectX composition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specs.map((spec, idx) => (
          <div
            key={idx}
            className="liquid-glass-card border border-border-subtle hover:border-border-strong rounded-3xl p-6 transition-all hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-20 border border-primary/20 flex items-center justify-center mb-4">
              {spec.icon}
            </div>
            <h3 className="font-bold text-base text-secondary mb-2">{spec.title}</h3>
            <p className="text-body-sm text-tertiary leading-relaxed">{spec.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
