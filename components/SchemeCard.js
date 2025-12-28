import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme';
import { truncateText } from '../utils/helpers';

const SchemeCard = ({ scheme, onPress }) => {
    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress(scheme);
    };

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={handlePress}
            activeOpacity={0.85}
        >
            <LinearGradient
                colors={[`${scheme.color}20`, `${scheme.color}05`]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
            >
                <View style={styles.header}>
                    <View style={[styles.iconContainer, { backgroundColor: `${scheme.color}30` }]}>
                        <Text style={styles.icon}>{scheme.icon}</Text>
                    </View>
                    <View style={styles.headerText}>
                        <Text style={styles.name}>{scheme.name}</Text>
                        <View style={[styles.badge, { backgroundColor: `${scheme.color}30` }]}>
                            <Text style={[styles.badgeText, { color: scheme.color }]}>{scheme.category}</Text>
                        </View>
                    </View>
                </View>
                <Text style={styles.description}>{truncateText(scheme.description, 80)}</Text>
                <View style={styles.footer}>
                    <Text style={styles.learnMore}>Learn More →</Text>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.md,
        ...SHADOWS.medium,
    },
    card: {
        padding: SPACING.lg,
        borderRadius: RADIUS.xl,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.md,
    },
    icon: {
        fontSize: 24,
    },
    headerText: {
        flex: 1,
    },
    name: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.full,
    },
    badgeText: {
        fontSize: FONTS.sizes.xs,
        fontWeight: '600',
    },
    description: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 20,
        marginBottom: SPACING.md,
    },
    footer: {
        alignItems: 'flex-end',
    },
    learnMore: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.primary,
        fontWeight: '600',
    },
});

export default SchemeCard;
