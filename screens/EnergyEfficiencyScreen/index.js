import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import GlassCard from '../../components/GlassCard';

const EnergyEfficiencyScreen = ({ navigation }) => {
    const [energyData, setEnergyData] = useState({
        todayUsage: 12.5,
        efficiency: 4.2,
        regenerated: 2.8,
        co2Saved: 15.2,
        costSaved: 245,
        range: 248,
    });

    const weeklyData = [
        { day: 'Mon', usage: 18, regen: 3.2 },
        { day: 'Tue', usage: 15, regen: 2.8 },
        { day: 'Wed', usage: 22, regen: 4.1 },
        { day: 'Thu', usage: 12, regen: 2.2 },
        { day: 'Fri', usage: 20, regen: 3.8 },
        { day: 'Sat', usage: 8, regen: 1.5 },
        { day: 'Sun', usage: 5, regen: 0.9 },
    ];

    const maxUsage = Math.max(...weeklyData.map(d => d.usage));

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>⚡ Energy</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.mainCard}>
                    <Text style={styles.mainLabel}>Today's Efficiency</Text>
                    <Text style={styles.mainValue}>{energyData.efficiency} km/kWh</Text>
                    <View style={styles.rangeRow}>
                        <Text style={styles.rangeIcon}>🔋</Text>
                        <Text style={styles.rangeText}>~{energyData.range} km remaining</Text>
                    </View>
                </GlassCard>

                <View style={styles.statsGrid}>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>⚡</Text>
                        <Text style={styles.statValue}>{energyData.todayUsage}</Text>
                        <Text style={styles.statLabel}>kWh Used</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>🔄</Text>
                        <Text style={[styles.statValue, { color: COLORS.success }]}>{energyData.regenerated}</Text>
                        <Text style={styles.statLabel}>kWh Regen</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>🌱</Text>
                        <Text style={[styles.statValue, { color: COLORS.accent }]}>{energyData.co2Saved}</Text>
                        <Text style={styles.statLabel}>kg CO₂</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>💰</Text>
                        <Text style={styles.statValue}>₹{energyData.costSaved}</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </GlassCard>
                </View>

                <Text style={styles.sectionTitle}>📊 Weekly Usage</Text>
                <GlassCard style={styles.chartCard}>
                    <View style={styles.chartContainer}>
                        {weeklyData.map((day, index) => (
                            <View key={index} style={styles.chartBar}>
                                <View style={styles.barContainer}>
                                    <View style={[styles.barFill, { height: `${(day.usage / maxUsage) * 100}%` }]} />
                                </View>
                                <Text style={styles.barLabel}>{day.day}</Text>
                                <Text style={styles.barValue}>{day.usage}</Text>
                            </View>
                        ))}
                    </View>
                    <View style={styles.chartLegend}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: COLORS.primary }]} />
                            <Text style={styles.legendText}>Energy Used (kWh)</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>💡 Efficiency Tips</Text>
                <GlassCard style={styles.tipsCard}>
                    <View style={styles.tipRow}>
                        <Text style={styles.tipIcon}>🌡️</Text>
                        <Text style={styles.tipText}>Pre-condition while plugged in to save 15% range</Text>
                    </View>
                    <View style={styles.tipRow}>
                        <Text style={styles.tipIcon}>🚗</Text>
                        <Text style={styles.tipText}>Maintain steady speed for optimal efficiency</Text>
                    </View>
                    <View style={styles.tipRow}>
                        <Text style={styles.tipIcon}>🔋</Text>
                        <Text style={styles.tipText}>Use regenerative braking - gained 2.8 kWh today!</Text>
                    </View>
                </GlassCard>

                <GlassCard style={styles.impactCard}>
                    <Text style={styles.impactTitle}>🌍 Environmental Impact</Text>
                    <View style={styles.impactRow}>
                        <View style={styles.impactItem}>
                            <Text style={styles.impactValue}>15.2 kg</Text>
                            <Text style={styles.impactLabel}>CO₂ Saved</Text>
                        </View>
                        <View style={styles.impactItem}>
                            <Text style={styles.impactValue}>2.5</Text>
                            <Text style={styles.impactLabel}>Trees Equivalent</Text>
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
    mainCard: { alignItems: 'center', padding: SPACING.xl, marginBottom: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    mainLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
    mainValue: { fontSize: FONTS.sizes.display, fontWeight: '800', color: COLORS.success },
    rangeRow: { flexDirection: 'row', alignItems: 'center', marginTop: SPACING.md },
    rangeIcon: { fontSize: 16, marginRight: SPACING.xs },
    rangeText: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: SPACING.xl },
    statCard: { width: '48%', alignItems: 'center', marginBottom: SPACING.md },
    statIcon: { fontSize: 24, marginBottom: SPACING.sm },
    statValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.primary },
    statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    chartCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    chartContainer: { flexDirection: 'row', justifyContent: 'space-around', height: 120, alignItems: 'flex-end' },
    chartBar: { alignItems: 'center', width: 35 },
    barContainer: { width: 20, height: 80, backgroundColor: COLORS.glass, borderRadius: RADIUS.sm, justifyContent: 'flex-end', overflow: 'hidden' },
    barFill: { width: '100%', backgroundColor: COLORS.primary, borderRadius: RADIUS.sm },
    barLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 4 },
    barValue: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, fontWeight: '600' },
    chartLegend: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.md },
    legendItem: { flexDirection: 'row', alignItems: 'center' },
    legendDot: { width: 8, height: 8, borderRadius: 4, marginRight: SPACING.xs },
    legendText: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    tipsCard: { marginBottom: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    tipRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: SPACING.md },
    tipIcon: { fontSize: 16, marginRight: SPACING.sm },
    tipText: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    impactCard: { backgroundColor: COLORS.success + '10' },
    impactTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md, textAlign: 'center' },
    impactRow: { flexDirection: 'row', justifyContent: 'space-around' },
    impactItem: { alignItems: 'center' },
    impactValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.success },
    impactLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    bottomSpacing: { height: 100 },
});

export default EnergyEfficiencyScreen;
