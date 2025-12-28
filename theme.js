export const COLORS = {
    primary: '#00D9FF',
    secondary: '#FF6B35',
    accent: '#10B981',
    background: '#0A0E1A',
    surface: '#141B2D',
    surfaceLight: '#1E2A45',
    glass: 'rgba(0, 217, 255, 0.08)',
    glassBorder: 'rgba(0, 217, 255, 0.2)',
    text: '#FFFFFF',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    critical: '#DC2626',
    online: '#10B981',
    offline: '#EF4444',
    healing: '#3B82F6',
    gradient: {
        primary: ['#00D9FF', '#0095FF'],
        secondary: ['#FF6B35', '#FF8C42'],
        accent: ['#10B981', '#059669'],
        dark: ['#1E2A45', '#0A0E1A'],
        glass: ['rgba(0,217,255,0.15)', 'rgba(0,217,255,0.05)'],
        cyber: ['#00D9FF', '#8B5CF6'],
        danger: ['#EF4444', '#DC2626'],
        success: ['#10B981', '#059669'],
    }
};

export const FONTS = {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    sizes: {
        xs: 10,
        sm: 12,
        md: 14,
        lg: 16,
        xl: 18,
        xxl: 24,
        xxxl: 32,
        display: 48,
    }
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
};

export const RADIUS = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
};

export const SHADOWS = {
    small: {
        shadowColor: '#00D9FF',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3.84,
        elevation: 2,
    },
    medium: {
        shadowColor: '#00D9FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4.65,
        elevation: 4,
    },
    large: {
        shadowColor: '#00D9FF',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 7.49,
        elevation: 8,
    },
    glow: (color) => ({
        shadowColor: color,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
        elevation: 10,
    }),
};
