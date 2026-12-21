# Winland

A Dynamic Island and modern taskbar for Windows 10 and Windows 11, built by [Jeetron1x](https://github.com/jeetron1x).

[![Website](https://img.shields.io/badge/Website-winland.cc.cd-00f2fe?style=flat-square)](https://winland.cc.cd)
[![Release](https://img.shields.io/github/v/release/jeetron1x/Winland?color=00f2fe&style=flat-square)](https://github.com/jeetron1x/Winland/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011-blue?style=flat-square)](https://github.com/jeetron1x/Winland)
[![Publisher](https://img.shields.io/badge/Publisher-Jeetron1x-informational?style=flat-square)](https://github.com/jeetron1x)
[![Architecture](https://img.shields.io/badge/Arch-x64-success?style=flat-square)](https://github.com/jeetron1x/Winland)

---

## Overview

Winland adds a compact, expandable top island, a customizable desktop dock and taskbar, and interactive desktop widgets to Windows. It is built with WinUI 3, Win2D, and DirectX composition to stay responsive during everyday desktop work and fullscreen applications.

---

## Features

### Dynamic Island & Appearance
- **Expandable Island:** Damped spring open/close transitions, frosted pill navigation toolbar, pinning support, and configurable island or notch placement (left, center, or right).
- **Themes & Surfaces:** Glassmorphic presets (`Liquid glass`, `Frosted glass`, `Clear glass`, `Pure glass`, `Full glass`, `Smoke glass`, `Ice glass`, `Rose glass`), `Pure black`, and dynamic `Album cover` tinting with adjustable transparency.
- **Isolated Alert Theming:** System and hardware alerts keep your selected surface theme without bleeding album artwork colors.
- **Toggleable Underglow:** Centered ambient glow around the island that responds to active audio and can be turned on or off in Settings.
- **Updated Brand Icon:** Transparent circular icon packaged across the app, taskbar, and installer for clean display on both light and dark backgrounds.

### Zerode AI & Circle-to-Search
- **Zerode AI Companion:** Built-in AI assistant tab integrated directly inside the expanded island.
- **Circle-to-Search Overlay:** Draw a freehand lasso or drag a rectangle anywhere on screen to trigger quick actions including Ask AI, Google Search, Copy Text, Translate, Pick Color, Copy Image, and Save PNG.
- **Companion Pets:** Interactive **Zerode**, Cat, Dog, and Bunny companions in both the resting pill and expanded header, with hover/click reactions when idle and beat-synced movement during playback.

### Media Player, Synced Lyrics & Audio Visualizers
- **Broad Player Support:** Integrates with Spotify, Apple Music, YouTube Music, Chrome, Edge, and [Lyriic](https://github.com/jeetron1x/lyriic) (with background LevelDB metadata polling off the UI thread).
- **GPU-Composited Visualizers:** Native `Microsoft.UI.Composition` `SpriteVisual` rendering with shared alpha-mask surfaces for both minimized and expanded visualizers (`Bar`, `Dot Matrix`, `Pixels`, and mini `Spectrum` orb), with a transparent Win2D `CanvasControl` for the expanded 3D `Spectrum` orb. Blends directly over album-art gradients and glass surfaces without opaque backgrounds or swap-chain clipping, and pauses automatically when hidden.
- **Low-Latency Audio Analysis:** 32-band spectrum, transient, and spectral-flux onset analysis backed by low-latency WASAPI loopback capture.
- **Synced Lyrics & Artwork Engine:** Live LRCLIB lyrics, asynchronous WebP/AVIF/PNG/JPEG artwork decoding, dominant palette extraction, and reliable cache resets on track changes.
- **Interactive Seek Bar:** Choose between `Comet`, `Wave`, and `Glass` progress styles with accurate drag-to-seek scrubbing and floating timestamp tooltips.

### Live Hardware & Connection HUDs
- **Power & Battery:** Animated alerts for charging, unplugged state, and low/critical battery thresholds.
- **Devices & Network:** Connect/disconnect notifications for Classic and BLE Bluetooth devices, audio headsets/output switching, portable USB storage, and Wi-Fi SSID changes.
- **System Indicators:** Volume and mute OSD, Caps Lock and Num Lock state notices, Downloads folder notifications, and microphone-in-use privacy indicator.
- **Settings Previews:** On-demand preview buttons under **Settings -> HUDs & Gaming** to test each animation.

### Productivity Modules
- **Quick Controls:** Frosted vertical glass capsule sliders for brightness and volume, device/network toggles, and power mode switching.
- **File Shelf & LAN Share:** Drag-and-drop staging shelf with local Wi-Fi QR sharing to mobile devices.
- **Embedded Web Drawer:** Integrated WebView2 panel with pinned sites.
- **Built-in Utilities:** Transient in-memory clipboard history, sticky notes, To-Do list, calculator, reminders, ICS calendar meeting countdown, Pomodoro focus timer, and color picker.

### Modern Taskbar, Start Menu & Widgets
- **Custom Taskbar & Start Menu:** Configurable glass dock with hover animations, utility icons, quick settings flyout, an optional custom Start Menu / Launchpad override, and a live Phone Link companion card beneath Quick Access (device preview, connection/battery status, quick links for Messages/Calls/Photos/Send files, and recent activity synced from Windows Phone Link).
- **Safe Native Taskbar Integration:** Optional native Windows taskbar hiding with automatic restoration on exit, uninstall, or crash.
- **Desktop Widgets & Gaming Strip:** Movable clock, weather, and system-stats widgets, plus a minimal fullscreen telemetry strip and automatic suspension of idle background work in fullscreen apps.

### Installer & Quality-of-Life Improvements (v1.2.0)
- **Clean Upgrade Installer:** `Winland-Setup.exe` closes running Winland instances, removes legacy executables, updates Start Menu and Desktop shortcuts, and launches the updated build automatically.
- **Predictable Single-Instance Behavior:** Launching Winland while it is already running opens Settings rather than toggling the Start Menu (`--start-menu` remains supported).
- **Streamlined Settings:** Updated sidebar layout and improved stability across animation springs and layout transitions.

---

## Installation

Download the latest release from [GitHub Releases](https://github.com/jeetron1x/Winland/releases/latest):

1. [Download Winland-Setup.exe](https://github.com/jeetron1x/Winland/releases/latest/download/Winland-Setup.exe)
2. Run `Winland-Setup.exe`.
3. Wait for the installer to complete. Winland installs to `%LOCALAPPDATA%\Programs\Winland` (no administrator privileges required), creates Desktop and Start Menu shortcuts, and starts automatically.

---

## Verification & Uninstall

- **Publisher:** `Jeetron1x`
- **Signing:** Authenticode SHA-256 with DigiCert RFC 3161 timestamping (`Jeetron1x.cer` is included with each release)
- **Uninstall:** Remove Winland via Windows **Settings -> Apps -> Installed apps** or by running `%LOCALAPPDATA%\Programs\Winland\Uninstall.exe --uninstall`.

---

## Author

**Jeet Kumar Sarkar (Jeetron1x)**
- GitHub: [@jeetron1x](https://github.com/jeetron1x)
- Website: [winland.cc.cd](https://winland.cc.cd)

---

*Copyright 2026 Jeetron1x. All rights reserved.*
