import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Which media players and features work with the Music Island?',
      a: 'Winland connects directly to Windows System Media Transport Controls (SMTC) and WASAPI loopback. It supports Spotify, Apple Music, YouTube Music, Chrome, Edge, and Lyriic with live LRCLIB synced lyrics, WebP/AVIF/PNG/JPEG artwork decoding, 12-hue palette extraction, and 64-band Spectrum / Orb / Dot / Pixel visualizers.'
    },
    {
      q: 'Will Winland affect gaming performance or anti-cheat hotkeys?',
      a: 'No. Winland uses self-contained specular glass without DWM Acrylic background hooks, runs WMI/COM polling off the UI thread, uses zero global keyboard hooks (keeping Alt+R, Alt+F9, and Alt+Z safe), and automatically pauses idle background animations when a fullscreen game is active.'
    },
    {
      q: 'What are the minimum system requirements?',
      a: 'Windows 10 (version 2004 or later) or Windows 11 on 64-bit (x64) hardware with DirectX-capable graphics composition.'
    },
    {
      q: 'What is included in the v1.1.0 Companion Pets and Hardware HUDs?',
      a: 'You can pick a sculpted Cat, Dog, or Bunny companion beside the Pin icon and in the resting pill — they react on hover/click and dance to live audio beats. Hardware HUDs animate charging/unplugged states, low battery warnings (<=20% / <=10%), Bluetooth Classic/BLE connections, audio headset switches, USB drives, Wi-Fi SSIDs, Volume OSD, and Caps/Num Lock using your isolated surface theme.'
    },
    {
      q: 'How do Taskbar auto-hiding and SmartScreen certification work?',
      a: 'Winland hides the Windows taskbar cleanly using Win32 window-state calls (SW_HIDE) with fail-safe restoration on exit or crash — zero registry edits. Binaries are ReadyToRun compiled and signed by Jeetron1x with Authenticode SHA-256 & RFC3161 DigiCert timestamping; if SmartScreen prompts on first run, click More info -> Run anyway or trust Jeetron1x.cer.'
    }
  ];

  return (
    <section id="faq" className="py-24 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-caption font-mono uppercase tracking-widest text-primary mb-3 inline-block">
          Frequently Answered
        </span>
        <h2 className="font-display font-extrabold text-headline-lg tracking-tight text-secondary mb-4">
          Common questions.
        </h2>
        <p className="text-body-md text-tertiary">
          Real answers about glassmorphism, hardware HUDs, gaming safety, and verification.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const buttonId = `winland-faq-trigger-${idx}`;
          const panelId = `winland-faq-panel-${idx}`;
          return (
            <div
              key={faq.q}
              className="liquid-glass-card border border-border-subtle hover:border-border-strong rounded-2xl transition-all"
            >
              <h4>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center gap-4 p-6 text-left cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="font-bold text-base text-secondary">{faq.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h4>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-6 pb-6"
                >
                  <p className="text-body-sm text-tertiary leading-relaxed pt-2 border-t border-border-subtle">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
