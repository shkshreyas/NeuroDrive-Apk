import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import { TRIP_HISTORY } from '../../constants';
import GlassCard from '../../components/GlassCard';

const TripHistoryScreen = ({ navigation }) => {
    const totalDistance = TRIP_HISTORY.reduce((sum, t) => sum + t.distance, 0);
    const avgEfficiency = (TRIP_HISTORY.reduce((sum, t) => sum + t.efficiency, 0) / TRIP_HISTORY.length).toFixed(1);
    const avgScore = Math.round(TRIP_HISTORY.reduce((sum, t) => sum + t.score, 0) / TRIP_HISTORY.length);

    const getScoreColor = (score) => {
        if (score >= 90) return COLORS.success;
        if (score >= 80) return COLORS.warning;
        return COLORS.error;
    };

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🗺️ Trip History</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                        <View style={styles.summaryItem}>
                            <Text style={styles.summaryValue}>{totalDistance.toFixed(1)}</Text>
                            <Text style={styles.summaryLabel}>Total KM</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={styles.summaryValue}>{avgEfficiency}</Text>
                            <Text style={styles.summaryLabel}>Avg km/kWh</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: getScoreColor(avgScore) }]}>{avgScore}</Text>
                            <Text style={styles.summaryLabel}>Avg Score</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Recent Trips</Text>

                {TRIP_HISTORY.map((trip) => (
                    <TouchableOpacity
                        key={trip.id}
                        onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        activeOpacity={0.8}
                    >
                        <GlassCard style={styles.tripCard}>
                            <View style={styles.tripHeader}>
                                <View>
                                    <Text style={styles.tripDate}>{trip.date}</Text>
                                    <Text style={styles.tripDuration}>{trip.duration}</Text>
                                </View>
                                <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(trip.score) + '20' }]}>
                                    <Text style={[styles.scoreText, { color: getScoreColor(trip.score) }]}>{trip.score}</Text>
                                </View>
                            </View>

                            <View style={styles.tripStats}>
                                <View style={styles.tripStat}>
                                    <Text style={styles.tripStatIcon}>📏</Text>
                                    <Text style={styles.tripStatValue}>{trip.distance} km</Text>
                                </View>
                                <View style={styles.tripStat}>
                                    <Text style={styles.tripStatIcon}>⚡</Text>
                                    <Text style={styles.tripStatValue}>{trip.efficiency} km/kWh</Text>
                                </View>
                            </View>

                            <View style={styles.tripChart}>
                                <View style={[styles.tripChartFill, { width: `${trip.score}%`, backgroundColor: getScoreColor(trip.score) }]} />
                            </View>
                        </GlassCard>
                    </TouchableOpacity>
                ))}

                <GlassCard style={styles.insightCard}>
                    <Text style={styles.insightTitle}>💡 Trip Insights</Text>
                    <Text style={styles.insightText}>
                        Your driving efficiency has improved by 8% this week.
                        Best trip was on Dec 26 with 95 score.
                    </Text>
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
    summaryCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
    summaryItem: { alignItems: 'center' },
    summaryValue: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.primary },
    summaryLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    tripCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    tripHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
    tripDate: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
    tripDuration: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    scoreBadge: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    scoreText: { fontSize: FONTS.sizes.lg, fontWeight: '700' },
    tripStats: { flexDirection: 'row', marginBottom: SPACING.md },
    tripStat: { flexDirection: 'row', alignItems: 'center', marginRight: SPACING.xl },
    tripStatIcon: { fontSize: 14, marginRight: SPACING.xs },
    tripStatValue: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    tripChart: { height: 6, backgroundColor: COLORS.glass, borderRadius: 3, overflow: 'hidden' },
    tripChartFill: { height: '100%', borderRadius: 3 },
    insightCard: { marginTop: SPACING.lg, backgroundColor: COLORS.primary + '10', borderColor: COLORS.primary + '30' },
    insightTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
    insightText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, lineHeight: 20 },
    bottomSpacing: { height: 100 },
});

export default TripHistoryScreen;
