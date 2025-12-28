import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme';

const QuickActionGrid = ({ actions, onActionPress }) => {
    const handlePress = (action) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onActionPress(action);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Quick Actions</Text>
            <View style={styles.grid}>
                {actions.map((action) => (
                    <TouchableOpacity
                        key={action.id}
                        style={styles.actionItem}
                        onPress={() => handlePress(action)}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={[`${action.color}30`, `${action.color}10`]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.actionCard}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: `${action.color}20` }]}>
                                <Text style={styles.icon}>{action.icon}</Text>
                            </View>
                            <Text style={styles.actionLabel}>{action.label}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.xl,
    },
    title: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    actionItem: {
        width: '31%',
        marginBottom: SPACING.md,
    },
    actionCard: {
        alignItems: 'center',
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
        ...SHADOWS.small,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.sm,
    },
    icon: {
        fontSize: 24,
    },
    actionLabel: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.text,
        textAlign: 'center',
        fontWeight: '500',
    },
});

export default QuickActionGrid;
