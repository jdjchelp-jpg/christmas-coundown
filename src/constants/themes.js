export const THEMES = {
  classic: {
    id: 'classic',
    name: 'Classic Red/Green',
    colors: {
      background: ['#D42426', '#2E8B57'], // Red to Green
      text: '#FFFFFF',
      card: 'rgba(255, 255, 255, 0.2)',
      accent: '#FFD700', // Gold
      progress: ['#FFD700', '#FFA500'],
    },
  },
  winter: {
    id: 'winter',
    name: 'Winter Blue/White',
    colors: {
      background: ['#1E3C72', '#2A5298'], // Deep Blue to Lighter Blue
      text: '#E0F7FA',
      card: 'rgba(224, 247, 250, 0.15)',
      accent: '#81D4FA',
      progress: ['#81D4FA', '#B3E5FC'],
    },
  },
  royal: {
    id: 'royal',
    name: 'Royal Purple/Gold',
    colors: {
      background: ['#4A00E0', '#8E2DE2'], // Purple gradient
      text: '#FFD700',
      card: 'rgba(74, 0, 224, 0.2)',
      accent: '#FFD700',
      progress: ['#FFD700', '#FDB931'],
    },
  },
  candy: {
    id: 'candy',
    name: 'Candy Pink/Red',
    colors: {
      background: ['#FF9A9E', '#FECFEF'], // Pink gradient
      text: '#D32F2F',
      card: 'rgba(255, 255, 255, 0.4)',
      accent: '#FF4081',
      progress: ['#FF4081', '#FF80AB'],
    },
  },
  golden: {
    id: 'golden',
    name: 'Golden Amber/Gold',
    colors: {
      background: ['#BF953F', '#FCF6BA'], // Gold gradient
      text: '#3E2723',
      card: 'rgba(255, 255, 255, 0.3)',
      accent: '#8D6E63',
      progress: ['#FFD700', '#FFECB3'],
    },
  },
  icy: {
    id: 'icy',
    name: 'Icy Slate/Sky',
    colors: {
      background: ['#2C3E50', '#BDC3C7'], // Slate to Grey
      text: '#FFFFFF',
      card: 'rgba(255, 255, 255, 0.1)',
      accent: '#00BCD4',
      progress: ['#00BCD4', '#4DD0E1'],
    },
  },
  forest: {
    id: 'forest',
    name: 'Forest Emerald/Teal',
    colors: {
      background: ['#134E5E', '#71B280'], // Emerald to Teal
      text: '#E8F5E9',
      card: 'rgba(0, 0, 0, 0.2)',
      accent: '#66BB6A',
      progress: ['#66BB6A', '#A5D6A7'],
    },
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Orange/Rose',
    colors: {
      background: ['#FF512F', '#DD2476'], // Orange to Rose
      text: '#FFFFFF',
      card: 'rgba(255, 255, 255, 0.2)',
      accent: '#FFAB91',
      progress: ['#FFAB91', '#FFCCBC'],
    },
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora Indigo/Fuchsia',
    colors: {
      background: ['#4776E6', '#8E54E9'], // Indigo to Purple
      text: '#FFFFFF',
      card: 'rgba(255, 255, 255, 0.15)',
      accent: '#E040FB',
      progress: ['#E040FB', '#EA80FC'],
    },
  },
};

export const DEFAULT_THEME = THEMES.classic;
