import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import { DRIVER_METRICS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const DriverAnalysisScreen = ({ navigation }) => {
    const getScoreColor = (score) => {
        if (score >= 90) return COLORS.success;
        if (score >= 80) return COLORS.warning;
        return COLORS.error;
    };

    const metrics = [
        { key: 'acceleration', label: 'Acceleration', icon: '🚀' },
        { key: 'braking', label: 'Braking', icon: '🛑' },
        { key: 'cornering', label: 'Cornering', icon: '🔄' },
        { key: 'speed', label: 'Speed Limit', icon: '🚗' },
        { key: 'efficiency', label: 'Efficiency', icon: '⚡' },
    ];

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>👤 Driver Analysis</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.scoreCard}>
                    <Text style={styles.scoreLabel}>Overall Driving Score</Text>
                    <View style={styles.scoreCircle}>
                        <Text style={[styles.scoreValue, { color: getScoreColor(DRIVER_METRICS.overallScore) }]}>
                            {DRIVER_METRICS.overallScore}
                        </Text>
                    </View>
                    <Text style={styles.scoreRating}>Good Driver</Text>
                    <Text style={styles.scoreSubtext}>Top 25% in your area</Text>
                </GlassCard>

                <Text style={styles.sectionTitle}>📊 Detailed Metrics</Text>

                {metrics.map((metric) => (
                    <GlassCard key={metric.key} style={styles.metricCard}>
                        <View style={styles.metricRow}>
                            <View style={styles.metricLeft}>
                                <Text style={styles.metricIcon}>{metric.icon}</Text>
                                <Text style={styles.metricLabel}>{metric.label}</Text>
                            </View>
                            <Text style={[styles.metricValue, { color: getScoreColor(DRIVER_METRICS[metric.key]) }]}>
                                {DRIVER_METRICS[metric.key]}
                            </Text>
                        </View>
                        <View style={styles.metricBar}>
                            <View style={[styles.metricFill, {
                                width: `${DRIVER_METRICS[metric.key]}%`,
                                backgroundColor: getScoreColor(DRIVER_METRICS[metric.key])
                            }]} />
                        </View>
                    </GlassCard>
                ))}

                <Text style={styles.sectionTitle}>💡 Improvement Tips</Text>
                <GlassCard style={styles.tipsCard}>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipIcon}>🎯</Text>
                        <Text style={styles.tipText}>Smoother acceleration can improve efficiency by 12%</Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipIcon}>🛑</Text>
                        <Text style={styles.tipText}>Anticipate stops to enable regenerative braking</Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipIcon}>🔄</Text>
                        <Text style={styles.tipText}>Reduce speed before corners, accelerate through</Text>
                    </View>
                </GlassCard>

                <GlassCard style={styles.achievementCard}>
                    <Text style={styles.achievementTitle}>🏆 Achievements</Text>
                    <View style={styles.achievementRow}>
                        <View style={styles.achievement}>
                            <Text style={styles.achievementIcon}>🌟</Text>
                            <Text style={styles.achievementLabel}>Eco Driver</Text>
                        </View>
                        <View style={styles.achievement}>
                            <Text style={styles.achievementIcon}>🛡️</Text>
                            <Text style={styles.achievementLabel}>Safe Driver</Text>
                        </View>
                        <View style={styles.achievement}>
                            <Text style={styles.achievementIcon}>⚡</Text>
                            <Text style={styles.achievementLabel}>100 km</Text>
                        </View>
                    </View>
                </GlassCard>

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingHorizontal: SPACING.lg, paddingBottom: SPACING.md },
    backButton: { padding: SPACING.sm },
    backText: { fontSize: 24, color: COLORS.text },
    headerTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    scoreCard: { alignItems: 'center', padding: SPACING.xl, marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    scoreLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.md },
    scoreCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: COLORS.glass, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: COLORS.success },
    scoreValue: { fontSize: 48, fontWeight: '800' },
    scoreRating: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.success, marginTop: SPACING.md },
    scoreSubtext: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    metricCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    metricRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
    metricLeft: { flexDirection: 'row', alignItems: 'center' },
    metricIcon: { fontSize: 20, marginRight: SPACING.sm },
    metricLabel: { fontSize: FONTS.sizes.md, color: COLORS.text, fontWeight: '500' },
    metricValue: { fontSize: FONTS.sizes.xl, fontWeight: '700' },
    metricBar: { height: 6, backgroundColor: COLORS.glass, borderRadius: 3, overflow: 'hidden' },
    metricFill: { height: '100%', borderRadius: 3 },
    tipsCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    tipItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: SPACING.md },
    tipIcon: { fontSize: 16, marginRight: SPACING.sm },
    tipText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, flex: 1 },
    achievementCard: { backgroundColor: COLORS.surfaceLight },
    achievementTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md, textAlign: 'center' },
    achievementRow: { flexDirection: 'row', justifyContent: 'space-around' },
    achievement: { alignItems: 'center' },
    achievementIcon: { fontSize: 32, marginBottom: SPACING.xs },
    achievementLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    bottomSpacing: { height: 100 },
});

export default DriverAnalysisScreen;
