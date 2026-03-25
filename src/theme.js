// Theme configuration for light and dark modes
export const themes = {
  light: {
    name: 'light',
    colors: {
      primary: '#0066CC',
      secondary: '#6366F1',
      accent: '#00DC82',
      background: '#FFFFFF',
      surface: '#F5F7FA',
      surfaceAlt: '#EEF2F7',
      text: {
        primary: '#1F2937',
        secondary: '#6B7280',
        muted: '#9CA3AF',
      },
      border: '#E5E7EB',
      borderLight: '#F3F4F6',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      divider: '#E5E7EB',
    },
    shadows: {
      sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    },
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '#3B82F6',
      secondary: '#7C3AED',
      accent: '#10B981',
      background: '#0F172A',
      surface: '#1E293B',
      surfaceAlt: '#334155',
      text: {
        primary: '#F1F5F9',
        secondary: '#CBD5E1',
        muted: '#94A3B8',
      },
      border: '#475569',
      borderLight: '#334155',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      divider: '#475569',
    },
    shadows: {
      sm: '0 1px 2px 0 rgba(0, 0, 0, 0.5)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
    },
  },
};

// CSS variables for theming
export const generateThemeCSS = (themeName) => {
  const theme = themes[themeName];
  const colors = theme.colors;
  
  return `
    :root[data-theme="${themeName}"] {
      --color-primary: ${colors.primary};
      --color-secondary: ${colors.secondary};
      --color-accent: ${colors.accent};
      --color-background: ${colors.background};
      --color-surface: ${colors.surface};
      --color-surface-alt: ${colors.surfaceAlt};
      --color-text-primary: ${colors.text.primary};
      --color-text-secondary: ${colors.text.secondary};
      --color-text-muted: ${colors.text.muted};
      --color-border: ${colors.border};
      --color-border-light: ${colors.borderLight};
      --color-success: ${colors.success};
      --color-warning: ${colors.warning};
      --color-error: ${colors.error};
      --color-divider: ${colors.divider};
      
      --shadow-sm: ${theme.shadows.sm};
      --shadow-md: ${theme.shadows.md};
      --shadow-lg: ${theme.shadows.lg};
      --shadow-xl: ${theme.shadows.xl};
    }
  `;
};

export default themes;
