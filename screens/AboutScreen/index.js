import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { SYSTEM_COMPONENTS, VEHICLE_METRICS, COMPLIANCE_STANDARDS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const AboutScreen = ({ navigation }) => {
    const handleOpenDrive = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        Linking.openURL('https://drive.google.com/drive/folders/1VK7dps0dxJS0EqStnNo8FFBIuwziTzJD');
    };

    return (
        <LinearGradient
            colors={[COLORS.background, '#0D1526', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>ℹ️ About</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.logoSection}>
                    <View style={styles.logoContainer}>
                        <Text style={styles.logoEmoji}>🧠</Text>
                    </View>
                    <Text style={styles.appName}>NeuroDrive</Text>
                    <Text style={styles.tagline}>Self-Healing Edge AI for Smart Vehicles</Text>
                </View>

                <GlassCard style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>🚀 Overview</Text>
                    <Text style={styles.summaryText}>
                        NeuroDrive is an on-edge self-healing AI module that continuously monitors vehicle sensors,
                        isolates root-cause faults within milliseconds, and applies automated recovery actions.
                        Operating entirely on-vehicle with zero cloud dependency.
                    </Text>
                </GlassCard>

                <Text style={styles.sectionTitle}>📊 Key Achievements</Text>
                <View style={styles.metricsGrid}>
                    <GlassCard style={styles.metricCard}>
                        <Text style={styles.metricValue}>{VEHICLE_METRICS.faultDetectionLatency}</Text>
                        <Text style={styles.metricLabel}>Detection Latency</Text>
                    </GlassCard>
                    <GlassCard style={styles.metricCard}>
                        <Text style={styles.metricValue}>{VEHICLE_METRICS.isolationAccuracy}</Text>
                        <Text style={styles.metricLabel}>Isolation Accuracy</Text>
                    </GlassCard>
                    <GlassCard style={styles.metricCard}>
                        <Text style={styles.metricValue}>{VEHICLE_METRICS.selfHealingSuccess}</Text>
                        <Text style={styles.metricLabel}>Self-Healing Rate</Text>
                    </GlassCard>
                    <GlassCard style={styles.metricCard}>
                        <Text style={styles.metricValue}>{VEHICLE_METRICS.downtimeReduction}</Text>
                        <Text style={styles.metricLabel}>Downtime Reduction</Text>
                    </GlassCard>
                </View>

                <Text style={styles.sectionTitle}>🧠 System Architecture</Text>
                <GlassCard style={styles.archCard}>
                    <Text style={styles.archSubtitle}>135 kB Total Memory Footprint</Text>
                    {SYSTEM_COMPONENTS.map((comp) => (
                        <View key={comp.id} style={styles.compRow}>
                            <Text style={styles.compIcon}>{comp.icon}</Text>
                            <Text style={styles.compName}>{comp.name}</Text>
                            <Text style={styles.compMemory}>{comp.memory}</Text>
                        </View>
                    ))}
                </GlassCard>

                <Text style={styles.sectionTitle}>✅ Key Differentiators</Text>
                <GlassCard style={styles.diffCard}>
                    <View style={styles.diffItem}>
                        <Text style={styles.diffIcon}>🌐</Text>
                        <Text style={styles.diffText}>Zero Connectivity Dependency - Operates entirely on-edge</Text>
                    </View>
                    <View style={styles.diffItem}>
                        <Text style={styles.diffIcon}>🧠</Text>
                        <Text style={styles.diffText}>Hybrid Neuro-Symbolic AI - Explainable decision traces</Text>
                    </View>
                    <View style={styles.diffItem}>
                        <Text style={styles.diffIcon}>🔒</Text>
                        <Text style={styles.diffText}>Privacy-First - No raw data leaves the vehicle</Text>
                    </View>
                    <View style={styles.diffItem}>
                        <Text style={styles.diffIcon}>⚡</Text>
                        <Text style={styles.diffText}>Hardware Flexible - 0.5 TOPS to 275 TOPS scalability</Text>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>📜 Certifications</Text>
                <View style={styles.certGrid}>
                    {COMPLIANCE_STANDARDS.map((cert) => (
                        <View key={cert.id} style={styles.certBadge}>
                            <Text style={styles.certName}>{cert.name}</Text>
                            <Text style={styles.certLevel}>{cert.level}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity style={styles.driveButton} onPress={handleOpenDrive}>
                    <LinearGradient
                        colors={COLORS.gradient.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.driveGradient}
                    >
                        <Text style={styles.driveIcon}>📁</Text>
                        <Text style={styles.driveText}>View Full Documentation</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.footerTitle}>NeuroDrive</Text>
                    <Text style={styles.footerTagline}>Resilient, Self-Healing Mobility</Text>
                    <Text style={styles.footerText}>for the Software-Defined Vehicle Era</Text>
                </View>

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
    logoSection: { alignItems: 'center', marginBottom: SPACING.xxl },
    logoContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.glass, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.glassBorder, ...SHADOWS.glow(COLORS.primary) },
    logoEmoji: { fontSize: 45 },
    appName: { fontSize: FONTS.sizes.xxxl, fontWeight: '800', color: COLORS.text, letterSpacing: 2 },
    tagline: { fontSize: FONTS.sizes.md, color: COLORS.primary, marginBottom: SPACING.md },
    summaryCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    summaryTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
    summaryText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, lineHeight: 22 },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: SPACING.xl },
    metricCard: { width: '48%', marginBottom: SPACING.md, alignItems: 'center' },
    metricValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.primary },
    metricLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, textAlign: 'center', marginTop: 4 },
    archCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    archSubtitle: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600', marginBottom: SPACING.md, textAlign: 'center' },
    compRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    compIcon: { fontSize: 18, marginRight: SPACING.md },
    compName: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.text },
    compMemory: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    diffCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    diffItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: SPACING.md },
    diffIcon: { fontSize: 18, marginRight: SPACING.md },
    diffText: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, lineHeight: 20 },
    certGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: SPACING.xl },
    certBadge: { backgroundColor: COLORS.surfaceLight, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.md, marginRight: SPACING.sm, marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.glassBorder },
    certName: { fontSize: FONTS.sizes.xs, color: COLORS.text, fontWeight: '600' },
    certLevel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    driveButton: { marginBottom: SPACING.xxl, ...SHADOWS.medium },
    driveGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: SPACING.lg, borderRadius: RADIUS.lg },
    driveIcon: { fontSize: 18, marginRight: SPACING.sm },
    driveText: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.background },
    footer: { alignItems: 'center', paddingTop: SPACING.xl, borderTopWidth: 1, borderTopColor: COLORS.glassBorder },
    footerTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '800', color: COLORS.text },
    footerTagline: { fontSize: FONTS.sizes.md, color: COLORS.primary },
    footerText: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    bottomSpacing: { height: 100 },
});

export default AboutScreen;
