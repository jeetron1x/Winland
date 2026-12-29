import React, { useState } from 'react';
import {
  BatteryCharging,
  BatteryWarning,
  Bluetooth,
  Headphones,
  Usb,
  Wifi,
  Volume2,
  Keyboard,
  Heart,
  Music,
  FolderUp,
  QrCode,
  Globe,
  Sliders,
  CheckSquare,
  Timer,
  Sparkles,
} from 'lucide-react';

type HudEventId =
  | 'charging'
  | 'lowbattery'
  | 'bluetooth'
  | 'headset'
  | 'usb'
  | 'wifi'
  | 'volume'
  | 'capslock';

interface HudEventPreset {
  id: HudEventId;
  label: string;
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  icon: React.ReactNode;
}

const HUD_EVENTS: HudEventPreset[] = [
  {
    id: 'charging',
    label: 'Charging',
    title: 'Power Connected',
    subtitle: 'Battery 84% · Fast charging',
    badge: '84%',
    color: '#34d399',
    icon: <BatteryCharging className="w-4 h-4 text-emerald-400" />,
  },
  {
    id: 'lowbattery',
    label: 'Low Battery',
    title: 'Battery Low',
    subtitle: '18% remaining · Connect charger',
    badge: '18%',
    color: '#fb923c',
    icon: <BatteryWarning className="w-4 h-4 text-amber-400" />,
  },
  {
    id: 'bluetooth',
    label: 'Bluetooth',
    title: 'WH-1000XM5',
    subtitle: 'Bluetooth audio connected',
    badge: 'BLE',
    color: '#60a5fa',
    icon: <Bluetooth className="w-4 h-4 text-sky-400" />,
  },
  {
    id: 'headset',
    label: 'Headset',
    title: 'Audio Output Switched',
    subtitle: 'USB-C DAC Headphones active',
    badge: 'WASAPI',
    color: '#a78bfa',
    icon: <Headphones className="w-4 h-4 text-violet-400" />,
  },
  {
    id: 'usb',
    label: 'USB Drive',
    title: 'USB Storage Mounted',
    subtitle: 'SanDisk Extreme (E:) ready',
    badge: 'E:',
    color: '#38bdf8',
    icon: <Usb className="w-4 h-4 text-cyan-400" />,
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    title: 'Wi-Fi Connected',
    subtitle: 'SSID: Studio-5GHz',
    badge: '5G',
    color: '#34d399',
    icon: <Wifi className="w-4 h-4 text-emerald-400" />,
  },
  {
    id: 'volume',
    label: 'Volume OSD',
    title: 'Master Volume',
    subtitle: 'Speakers · Realtek Audio',
    badge: '64%',
    color: '#f4f4f5',
    icon: <Volume2 className="w-4 h-4 text-secondary" />,
  },
  {
    id: 'capslock',
    label: 'Caps Lock',
    title: 'Caps Lock On',
    subtitle: 'Uppercase input active',
    badge: 'A',
    color: '#fbbf24',
    icon: <Keyboard className="w-4 h-4 text-amber-300" />,
  },
];

type PetSpecies = 'cat' | 'dog' | 'bunny';

export const V11Showcase: React.FC = () => {
  const [activeHud, setActiveHud] = useState<HudEventId>('charging');
  const [pet, setPet] = useState<PetSpecies>('cat');
  const [petDancing, setPetDancing] = useState<boolean>(true);
  const [petHeartCount, setPetHeartCount] = useState<number>(0);

  const hud = HUD_EVENTS.find((h) => h.id === activeHud) || HUD_EVENTS[0];

  return (
    <section id="huds" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-caption font-mono uppercase tracking-widest text-primary mb-3 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>New in v1.1.0</span>
        </span>
        <h2 className="font-display font-extrabold text-headline-lg tracking-tight text-secondary mb-4">
          Live Hardware HUDs, Companions & Tools.
        </h2>
        <p className="text-body-md text-tertiary">
          Real-time device alerts with isolated theme colors, sculpted desktop companions beside the Pin icon, and a full suite of built-in productivity mini-apps.
        </p>
      </div>

      {/* Interactive Split: Live Hardware HUD Preview + Companion Pets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Card 1: Live Hardware & Connection HUDs */}
        <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-20 border border-primary/25 text-primary text-caption font-semibold">
                <BatteryCharging className="w-3.5 h-3.5" />
                <span>Hardware & Connection HUDs</span>
              </span>
              <span className="text-[11px] font-mono text-tertiary">Zero Keyboard Hooks</span>
            </div>

            <h3 className="font-display font-bold text-2xl text-secondary mb-2">
              Instant System Alerts.
            </h3>
            <p className="text-body-sm text-tertiary mb-6 leading-relaxed">
              Winland listens cleanly to Windows power, Bluetooth Classic/BLE, WASAPI audio endpoints, USB storage, Wi-Fi SSIDs, and lock keys — rendering compact island animations that strictly preserve your chosen surface theme.
            </p>
          </div>

          {/* Interactive HUD Pill Simulator */}
          <div className="rounded-2xl bg-black/65 border border-border-subtle p-5 mb-5 flex flex-col items-center justify-center">
            <div
              key={hud.id}
              className="w-full max-w-sm rounded-full bg-black/95 border border-white/15 px-4 py-2.5 flex items-center justify-between gap-3 shadow-2xl transition-all duration-300"
              style={{
                boxShadow: `0 12px 35px -8px ${hud.color}40, inset 0 1px 0 rgba(255,255,255,0.12)`,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/10"
                  style={{ backgroundColor: `${hud.color}20` }}
                >
                  {hud.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{hud.title}</div>
                  <div className="text-[11px] text-zinc-400 truncate">{hud.subtitle}</div>
                </div>
              </div>
              <span
                className="px-2 py-0.5 rounded-full font-mono text-[11px] font-bold shrink-0"
                style={{ backgroundColor: `${hud.color}22`, color: hud.color }}
              >
                {hud.badge}
              </span>
            </div>
            <div className="mt-3 text-[11px] font-mono text-zinc-500">
              Preview trigger — also testable in Settings → HUDs & Gaming
            </div>
          </div>

          {/* Trigger Chips */}
          <div className="flex flex-wrap gap-2">
            {HUD_EVENTS.map((item) => {
              const active = item.id === activeHud;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveHud(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-primary text-black font-bold border-transparent shadow-halo-pink'
                      : 'bg-surface-2 text-tertiary border-border-subtle hover:text-secondary hover:border-border-strong'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card 2: Companion Pets */}
        <div className="liquid-glass-card border border-border-strong rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-20 border border-primary/25 text-primary text-caption font-semibold">
                <Heart className="w-3.5 h-3.5" />
                <span>Sculpted Companion Pets</span>
              </span>
              <span className="text-[11px] font-mono text-tertiary">Cat · Dog · Bunny</span>
            </div>

            <h3 className="font-display font-bold text-2xl text-secondary mb-2">
              A companion right beside the Pin icon.
            </h3>
            <p className="text-body-sm text-tertiary mb-6 leading-relaxed">
              Rendered smoothly with Win2D vector silhouettes, inner-ear tints, and glossy eyes. Click or hover when idle for playful jumps, hearts, and waves — or watch them dance in sync with live audio bass when music plays.
            </p>
          </div>

          {/* Interactive Pet Pill Demo */}
          <div className="rounded-2xl bg-black/65 border border-border-subtle p-5 mb-5 flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => setPetHeartCount((c) => c + 1)}
              className="group relative inline-flex items-center gap-4 px-6 py-3.5 rounded-full bg-black/95 border border-white/15 hover:border-white/30 transition-all cursor-pointer shadow-2xl"
              title="Click pet to trigger reaction"
            >
              {/* Minimal sculpted SVG pet matching PetRenderer.cs palette */}
              <div
                className={`relative w-10 h-10 flex items-center justify-center transition-transform duration-200 ${
                  petDancing ? 'animate-bounce' : 'group-hover:scale-110'
                }`}
              >
                {pet === 'cat' && (
                  <svg viewBox="0 0 36 36" className="w-9 h-9">
                    <polygon points="7,15 11,4 16,12" fill="#fafafe" />
                    <polygon points="29,15 25,4 20,12" fill="#fafafe" />
                    <polygon points="9,13 11.5,7 14,12" fill="#ffa5b9" opacity="0.7" />
                    <polygon points="27,13 24.5,7 22,12" fill="#ffa5b9" opacity="0.7" />
                    <ellipse cx="18" cy="20" rx="11" ry="9.5" fill="#fafafe" />
                    <circle cx="13.5" cy="19" r="1.7" fill="#14141a" />
                    <circle cx="22.5" cy="19" r="1.7" fill="#14141a" />
                    <circle cx="14" cy="18.3" r="0.6" fill="#ffffff" />
                    <circle cx="23" cy="18.3" r="0.6" fill="#ffffff" />
                    <ellipse cx="11.5" cy="22" rx="1.8" ry="1" fill="#ff96af" opacity="0.55" />
                    <ellipse cx="24.5" cy="22" rx="1.8" ry="1" fill="#ff96af" opacity="0.55" />
                    <polygon points="18,22.5 16.7,21 19.3,21" fill="#ff96af" />
                  </svg>
                )}
                {pet === 'dog' && (
                  <svg viewBox="0 0 36 36" className="w-9 h-9">
                    <ellipse cx="8" cy="18" rx="4" ry="7.5" transform="rotate(14 8 18)" fill="#e0e2ec" />
                    <ellipse cx="28" cy="18" rx="4" ry="7.5" transform="rotate(-14 28 18)" fill="#e0e2ec" />
                    <ellipse cx="18" cy="19" rx="10.5" ry="9.5" fill="#fafafe" />
                    <circle cx="14" cy="18" r="1.7" fill="#14141a" />
                    <circle cx="22" cy="18" r="1.7" fill="#14141a" />
                    <circle cx="14.5" cy="17.3" r="0.6" fill="#ffffff" />
                    <circle cx="22.5" cy="17.3" r="0.6" fill="#ffffff" />
                    <ellipse cx="18" cy="21.5" rx="2.3" ry="1.5" fill="#14141a" />
                    <ellipse cx="12" cy="21.5" rx="1.6" ry="0.9" fill="#ff96af" opacity="0.5" />
                    <ellipse cx="24" cy="21.5" rx="1.6" ry="0.9" fill="#ff96af" opacity="0.5" />
                  </svg>
                )}
                {pet === 'bunny' && (
                  <svg viewBox="0 0 36 36" className="w-9 h-9">
                    <ellipse cx="13" cy="9" rx="3" ry="8" transform="rotate(-8 13 9)" fill="#fafafe" />
                    <ellipse cx="23" cy="9" rx="3" ry="8" transform="rotate(8 23 9)" fill="#fafafe" />
                    <ellipse cx="13" cy="9.5" rx="1.4" ry="5.5" transform="rotate(-8 13 9.5)" fill="#ffa5b9" opacity="0.7" />
                    <ellipse cx="23" cy="9.5" rx="1.4" ry="5.5" transform="rotate(8 23 9.5)" fill="#ffa5b9" opacity="0.7" />
                    <ellipse cx="18" cy="22" rx="10" ry="8.5" fill="#fafafe" />
                    <circle cx="14" cy="21" r="1.6" fill="#14141a" />
                    <circle cx="22" cy="21" r="1.6" fill="#14141a" />
                    <circle cx="14.5" cy="20.4" r="0.55" fill="#ffffff" />
                    <circle cx="22.5" cy="20.4" r="0.55" fill="#ffffff" />
                    <ellipse cx="18" cy="23.5" rx="1.4" ry="1" fill="#ff96af" />
                  </svg>
                )}

                {petHeartCount > 0 && (
                  <span
                    key={petHeartCount}
                    className="absolute -top-2 -right-2 text-[11px] text-rose-400 animate-ping"
                  >
                    ♥
                  </span>
                )}
              </div>

              <div className="text-left">
                <div className="text-xs font-semibold text-white capitalize">
                  {pet} Companion {petDancing ? '· Beat Dancing' : '· Idle Sit'}
                </div>
                <div className="text-[11px] text-zinc-400">
                  {petHeartCount > 0
                    ? `Loved (${petHeartCount}) · Right-click in app to switch`
                    : 'Click pet to react · Tracks audio bass & beats'}
                </div>
              </div>
            </button>
          </div>

          {/* Species + Mood Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {(['cat', 'dog', 'bunny'] as PetSpecies[]).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  aria-pressed={pet === sp}
                  onClick={() => setPet(sp)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer border ${
                    pet === sp
                      ? 'bg-primary text-black font-bold border-transparent shadow-halo-pink'
                      : 'bg-surface-2 text-tertiary border-border-subtle hover:text-secondary'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={petDancing}
              onClick={() => setPetDancing(!petDancing)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                petDancing
                  ? 'bg-primary-20 text-primary border-primary/35'
                  : 'bg-surface-2 text-tertiary border-border-subtle hover:text-secondary'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>{petDancing ? 'Music Beat Sync: On' : 'Idle Mode'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Built-in Productivity Modules Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="liquid-glass-card border border-border-subtle hover:border-border-strong rounded-2xl p-5 transition-all">
          <div className="w-9 h-9 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-3.5">
            <Sliders className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-secondary mb-1.5">Quick Controls Capsules</h4>
          <p className="text-caption text-tertiary leading-relaxed">
            Frosted vertical glass capsule sliders for Brightness & Volume, Wi-Fi/Bluetooth toggles, and Windows Power Mode switcher.
          </p>
        </div>

        <div className="liquid-glass-card border border-border-subtle hover:border-border-strong rounded-2xl p-5 transition-all">
          <div className="w-9 h-9 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-3.5">
            <div className="flex items-center gap-0.5">
              <FolderUp className="w-3.5 h-3.5" />
              <QrCode className="w-3.5 h-3.5" />
            </div>
          </div>
          <h4 className="font-bold text-sm text-secondary mb-1.5">File Shelf & Phone QR Share</h4>
          <p className="text-caption text-tertiary leading-relaxed">
            Drop files into the top staging tray and scan an instant LAN QR code to transfer them directly to your phone.
          </p>
        </div>

        <div className="liquid-glass-card border border-border-subtle hover:border-border-strong rounded-2xl p-5 transition-all">
          <div className="w-9 h-9 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-3.5">
            <Globe className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-secondary mb-1.5">Web Drawer & Clipboard</h4>
          <p className="text-caption text-tertiary leading-relaxed">
            Embedded WebView2 drawer for quick lookups, transient in-memory clipboard history, sticky notes, and cursor Color Picker.
          </p>
        </div>

        <div className="liquid-glass-card border border-border-subtle hover:border-border-strong rounded-2xl p-5 transition-all">
          <div className="w-9 h-9 rounded-xl bg-primary-20 text-primary flex items-center justify-center mb-3.5">
            <div className="flex items-center gap-0.5">
              <CheckSquare className="w-3.5 h-3.5" />
              <Timer className="w-3.5 h-3.5" />
            </div>
          </div>
          <h4 className="font-bold text-sm text-secondary mb-1.5">Focus & Mini-Apps</h4>
          <p className="text-caption text-tertiary leading-relaxed">
            Built-in Pomodoro timer, To-Do tasks, Calculator, Reminders, and ICS Calendar meeting countdown without leaving your flow.
          </p>
        </div>
      </div>
    </section>
  );
};
