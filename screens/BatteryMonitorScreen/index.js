import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import GlassCard from '../../components/GlassCard';

const BatteryMonitorScreen = ({ navigation }) => {
    const [batteryData, setBatteryData] = useState({
        level: 87,
        health: 96,
        temperature: 28,
        voltage: 396.5,
        current: 12.3,
        range: 245,
        chargingStatus: 'Not Charging',
        cycleCount: 342,
    });

    const [cells, setCells] = useState(
        Array.from({ length: 12 }, (_, i) => ({
            id: i + 1,
            voltage: 3.3 + Math.random() * 0.2,
            temp: 26 + Math.random() * 5,
            health: 94 + Math.random() * 6,
        }))
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setBatteryData(prev => ({
                ...prev,
                temperature: Math.max(20, Math.min(45, prev.temperature + (Math.random() - 0.5) * 2)),
                current: Math.max(0, Math.min(50, prev.current + (Math.random() - 0.5) * 5)),
            }));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const getTempColor = (temp) => {
        if (temp > 40) return COLORS.error;
        if (temp > 35) return COLORS.warning;
        return COLORS.success;
    };

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🔋 Battery Monitor</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.mainCard}>
                    <View style={styles.batteryVisual}>
                        <View style={styles.batteryOuter}>
                            <View style={[styles.batteryFill, { width: `${batteryData.level}%` }]} />
                        </View>
                        <Text style={styles.batteryPercent}>{batteryData.level}%</Text>
                    </View>
                    <Text style={styles.rangeText}>~{batteryData.range} km range</Text>
                    <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>{batteryData.chargingStatus}</Text>
                    </View>
                </GlassCard>

                <View style={styles.statsGrid}>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>❤️</Text>
                        <Text style={styles.statValue}>{batteryData.health}%</Text>
                        <Text style={styles.statLabel}>Health</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>🌡️</Text>
                        <Text style={[styles.statValue, { color: getTempColor(batteryData.temperature) }]}>
                            {batteryData.temperature.toFixed(1)}°C
                        </Text>
                        <Text style={styles.statLabel}>Temp</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>⚡</Text>
                        <Text style={styles.statValue}>{batteryData.voltage}V</Text>
                        <Text style={styles.statLabel}>Voltage</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>🔄</Text>
                        <Text style={styles.statValue}>{batteryData.cycleCount}</Text>
                        <Text style={styles.statLabel}>Cycles</Text>
                    </GlassCard>
                </View>

                <Text style={styles.sectionTitle}>🔬 Cell Status</Text>
                <View style={styles.cellGrid}>
                    {cells.map((cell) => (
                        <View key={cell.id} style={styles.cellCard}>
                            <Text style={styles.cellId}>#{cell.id}</Text>
                            <Text style={styles.cellVoltage}>{cell.voltage.toFixed(2)}V</Text>
                            <Text style={[styles.cellTemp, { color: getTempColor(cell.temp) }]}>{cell.temp.toFixed(0)}°</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>📊 Charging History</Text>
                <GlassCard style={styles.historyCard}>
                    <View style={styles.historyRow}>
                        <Text style={styles.historyLabel}>Last Full Charge</Text>
                        <Text style={styles.historyValue}>Today, 6:30 AM</Text>
                    </View>
                    <View style={styles.historyRow}>
                        <Text style={styles.historyLabel}>Avg Daily Usage</Text>
                        <Text style={styles.historyValue}>45 km / 18%</Text>
                    </View>
                    <View style={styles.historyRow}>
                        <Text style={styles.historyLabel}>Charging Time (0-100%)</Text>
                        <Text style={styles.historyValue}>~4h 30m</Text>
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
    batteryVisual: { alignItems: 'center', marginBottom: SPACING.md },
    batteryOuter: { width: 200, height: 60, backgroundColor: COLORS.glass, borderRadius: RADIUS.lg, borderWidth: 2, borderColor: COLORS.primary, overflow: 'hidden', marginBottom: SPACING.sm },
    batteryFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: RADIUS.md },
    batteryPercent: { fontSize: FONTS.sizes.xxxl, fontWeight: '800', color: COLORS.text },
    rangeText: { fontSize: FONTS.sizes.lg, color: COLORS.textSecondary },
    statusBadge: { marginTop: SPACING.md, backgroundColor: COLORS.glass, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: RADIUS.full },
    statusText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: SPACING.xl },
    statCard: { width: '48%', alignItems: 'center', marginBottom: SPACING.md },
    statIcon: { fontSize: 24, marginBottom: SPACING.sm },
    statValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.primary },
    statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    cellGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: SPACING.xl },
    cellCard: { width: '23%', backgroundColor: COLORS.surfaceLight, borderRadius: RADIUS.md, padding: SPACING.sm, marginBottom: SPACING.sm, alignItems: 'center', borderWidth: 1, borderColor: COLORS.glassBorder },
    cellId: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    cellVoltage: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.primary },
    cellTemp: { fontSize: FONTS.sizes.xs },
    historyCard: { backgroundColor: COLORS.surfaceLight },
    historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    historyLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    historyValue: { fontSize: FONTS.sizes.sm, color: COLORS.text, fontWeight: '500' },
    bottomSpacing: { height: 100 },
});

export default BatteryMonitorScreen;
