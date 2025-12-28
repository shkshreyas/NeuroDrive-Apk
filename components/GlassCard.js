import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';

const GlassCard = ({
    children,
    style = {},
    gradient = false,
    gradientColors = COLORS.gradient.glass,
    padding = SPACING.lg,
    borderRadius = RADIUS.xl,
    blur = false,
    blurIntensity = 20,
    glowColor = null,
    elevated = false,
}) => {
    const cardStyles = [
        styles.card,
        { padding, borderRadius },
        elevated && styles.elevated,
        glowColor && {
            shadowColor: glowColor,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 6,
        },
        style,
    ];

    // Gradient card
    if (gradient) {
        return (
            <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={cardStyles}
            >
                {children}
            </LinearGradient>
        );
    }

    // Blur card (iOS only, fallback to regular on Android)
    if (blur && Platform.OS === 'ios') {
        return (
            <View style={[styles.blurWrapper, { borderRadius }, elevated && styles.elevated]}>
                <BlurView
                    intensity={blurIntensity}
                    tint="dark"
                    style={[styles.blurCard, { padding, borderRadius }, style]}
                >
                    {children}
                </BlurView>
            </View>
        );
    }

    // Regular glass card
    return (
        <View style={cardStyles}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.glass,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
        overflow: 'hidden',
    },
    elevated: {
        ...SHADOWS.medium,
    },
    blurWrapper: {
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    blurCard: {
        overflow: 'hidden',
    },
});

export default GlassCard;

