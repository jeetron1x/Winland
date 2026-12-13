export type WinlandThemeId =
  | 'liquidglass'
  | 'frosted'
  | 'iceglass'
  | 'roseglass'
  | 'pureblack';

export interface WinlandThemePreset {
  id: WinlandThemeId;
  label: string;
  swatch: string;
  description: string;
  vars: Record<string, string>;
  particleRgb: string;
}

export const WINLAND_THEMES: WinlandThemePreset[] = [
  {
    id: 'liquidglass',
    label: 'Liquid glass',
    swatch: '#93c5fd',
    description: 'v1.1.0 default specular refraction chrome',
    particleRgb: '220, 232, 250',
    vars: {
      '--neutral': '#06080d',
      '--surface': 'rgba(17, 19, 25, 0.64)',
      '--surface-2': 'rgba(28, 32, 44, 0.56)',
      '--primary': '#93c5fd',
      '--primary-80': '#bae6fd',
      '--primary-60': '#e0f2fe',
      '--primary-20': 'rgba(147, 197, 253, 0.14)',
      '--accent-rgb': '147, 197, 253',
      '--secondary': '#f2f5fa',
      '--on-surface': '#f2f5fa',
      '--tertiary': '#b8c2d4',
      '--border-subtle': 'rgba(236, 240, 250, 0.10)',
      '--border-strong': 'rgba(236, 240, 250, 0.22)',
      '--specular-line': 'rgba(255, 255, 255, 0.28)',
      '--ambient-top': 'rgba(147, 197, 253, 0.14)',
      '--ambient-bottom': 'rgba(125, 211, 252, 0.08)',
      '--halo-shadow': '0 0 36px -4px rgba(147, 197, 253, 0.34)',
    },
  },
  {
    id: 'frosted',
    label: 'Frosted glass',
    swatch: '#cbd5e1',
    description: 'High-blur platinum minimal monochrome',
    particleRgb: '230, 236, 248',
    vars: {
      '--neutral': '#0a0c11',
      '--surface': 'rgba(26, 30, 40, 0.72)',
      '--surface-2': 'rgba(38, 44, 58, 0.62)',
      '--primary': '#e2e8f0',
      '--primary-80': '#f1f5f9',
      '--primary-60': '#ffffff',
      '--primary-20': 'rgba(226, 232, 240, 0.14)',
      '--accent-rgb': '226, 232, 240',
      '--secondary': '#f8fafc',
      '--on-surface': '#f8fafc',
      '--tertiary': '#cbd5e1',
      '--border-subtle': 'rgba(230, 236, 248, 0.12)',
      '--border-strong': 'rgba(230, 236, 248, 0.24)',
      '--specular-line': 'rgba(255, 255, 255, 0.30)',
      '--ambient-top': 'rgba(226, 232, 240, 0.11)',
      '--ambient-bottom': 'rgba(148, 163, 184, 0.08)',
      '--halo-shadow': '0 0 36px -4px rgba(226, 232, 240, 0.28)',
    },
  },
  {
    id: 'iceglass',
    label: 'Ice glass',
    swatch: '#7dd3fc',
    description: 'Cool arctic glass tint with crisp rim sheen',
    particleRgb: '210, 228, 245',
    vars: {
      '--neutral': '#050a12',
      '--surface': 'rgba(20, 30, 44, 0.64)',
      '--surface-2': 'rgba(26, 42, 62, 0.56)',
      '--primary': '#7dd3fc',
      '--primary-80': '#bae6fd',
      '--primary-60': '#e0f2fe',
      '--primary-20': 'rgba(125, 211, 252, 0.15)',
      '--accent-rgb': '125, 211, 252',
      '--secondary': '#eef6ff',
      '--on-surface': '#eef6ff',
      '--tertiary': '#b4cce4',
      '--border-subtle': 'rgba(210, 228, 245, 0.12)',
      '--border-strong': 'rgba(210, 228, 245, 0.25)',
      '--specular-line': 'rgba(186, 230, 253, 0.34)',
      '--ambient-top': 'rgba(125, 211, 252, 0.16)',
      '--ambient-bottom': 'rgba(56, 189, 248, 0.09)',
      '--halo-shadow': '0 0 38px -4px rgba(125, 211, 252, 0.38)',
    },
  },
  {
    id: 'roseglass',
    label: 'Rose glass',
    swatch: '#fb6e90',
    description: 'Signature Winland rose refraction tint',
    particleRgb: '249, 180, 204',
    vars: {
      '--neutral': '#0a0508',
      '--surface': 'rgba(34, 14, 24, 0.68)',
      '--surface-2': 'rgba(48, 20, 34, 0.58)',
      '--primary': '#fb6e90',
      '--primary-80': '#f99ab0',
      '--primary-60': '#fbc0cf',
      '--primary-20': 'rgba(251, 110, 144, 0.16)',
      '--accent-rgb': '251, 110, 144',
      '--secondary': '#fdf2f6',
      '--on-surface': '#fdf2f6',
      '--tertiary': '#e2c4d0',
      '--border-subtle': 'rgba(245, 184, 208, 0.12)',
      '--border-strong': 'rgba(245, 184, 208, 0.24)',
      '--specular-line': 'rgba(255, 195, 214, 0.30)',
      '--ambient-top': 'rgba(251, 110, 144, 0.15)',
      '--ambient-bottom': 'rgba(244, 114, 182, 0.08)',
      '--halo-shadow': '0 0 38px -4px rgba(251, 110, 144, 0.38)',
    },
  },
  {
    id: 'pureblack',
    label: 'Pure black',
    swatch: '#27272a',
    description: 'Zero-glare OLED Pure Black with monochrome chrome',
    particleRgb: '255, 255, 255',
    vars: {
      '--neutral': '#000000',
      '--surface': 'rgba(10, 10, 12, 0.84)',
      '--surface-2': 'rgba(22, 22, 26, 0.78)',
      '--primary': '#f4f4f5',
      '--primary-80': '#e4e4e7',
      '--primary-60': '#ffffff',
      '--primary-20': 'rgba(255, 255, 255, 0.10)',
      '--accent-rgb': '244, 244, 245',
      '--secondary': '#ffffff',
      '--on-surface': '#ffffff',
      '--tertiary': '#a1a1aa',
      '--border-subtle': 'rgba(255, 255, 255, 0.09)',
      '--border-strong': 'rgba(255, 255, 255, 0.20)',
      '--specular-line': 'rgba(255, 255, 255, 0.16)',
      '--ambient-top': 'rgba(255, 255, 255, 0.04)',
      '--ambient-bottom': 'rgba(255, 255, 255, 0.02)',
      '--halo-shadow': '0 0 32px -4px rgba(255, 255, 255, 0.22)',
    },
  },
];

export const DEFAULT_THEME_ID: WinlandThemeId = 'liquidglass';
