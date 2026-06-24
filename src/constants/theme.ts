export const TOKENS = {
  colors: {
    background: '#050816',
    surface: '#0B1120',
    card: '#111827',
    accent: '#7C3AED',
    accent2: '#06B6D4',
    accent3: '#F472B6',
    textPrimary: '#F8FAFC',
    textMuted: '#94A3B8',
    border: 'rgba(255,255,255,0.08)'
  },
  gradients: {
    accent: 'linear-gradient(to right, #7C3AED, #06B6D4)',
    accent2: 'linear-gradient(to right, #7C3AED, #F472B6)'
  },
  shadows: {
    glowAccent: '0 0 20px rgba(124, 58, 237, 0.5)',
    glowAccent2: '0 0 20px rgba(6, 182, 212, 0.5)',
    glowAccent3: '0 0 20px rgba(244, 114, 182, 0.5)'
  },
  typography: {
    sizes: {
      '9xl': '8rem',
      '10xl': '10rem',
      hero: 'clamp(3rem, 8vw, 6rem)'
    },
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700
    }
  },
  spacing: {
    sectionPadding: 'py-20 md:py-32',
    container: 'max-w-7xl mx-auto px-6 md:px-12'
  },
  animation: {
    duration: {
      fast: '0.2s',
      normal: '0.3s',
      slow: '0.5s'
    },
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  }
};
